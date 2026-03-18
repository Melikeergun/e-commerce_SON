using API.DTO;
using API.Entity;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AccountController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    private readonly TokenService _tokenService;

    public AccountController(UserManager<User> userManager, TokenService tokenService)
    {
        _userManager = userManager;
        _tokenService = tokenService;
    }

    // Giriş yap - JWT token döner
    [HttpPost("login")]
    public async Task<ActionResult<UserDto>> Login(LoginDto loginDto)
    {
        var user = await _userManager.FindByNameAsync(loginDto.Username);

        if (user == null || !await _userManager.CheckPasswordAsync(user, loginDto.Password))
            return Unauthorized();

        var token = await _tokenService.GenerateToken(user);

        return new UserDto
        {
            Username = user.UserName!,
            Email = user.Email!,
            Token = token
        };
    }

    // Kayıt ol - yeni kullanıcı oluşturur
    [HttpPost("register")]
    public async Task<ActionResult> Register(RegisterDto registerDto)
    {
        var user = new User
        {
            UserName = registerDto.Username,
            Email = registerDto.Email
        };

        var result = await _userManager.CreateAsync(user, registerDto.Password);

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
                ModelState.AddModelError(error.Code, error.Description);

            return ValidationProblem();
        }

        // Yeni kullanıcıya Member rolü ata
        await _userManager.AddToRoleAsync(user, "Member");

        return StatusCode(201);
    }

    // Mevcut kullanıcı bilgisi - sadece giriş yapmış kullanıcılar erişebilir
    [Authorize]
    [HttpGet("currentUser")]
    public async Task<ActionResult<UserDto>> GetCurrentUser()
    {
        var user = await _userManager.FindByNameAsync(User.Identity!.Name!);

        var token = await _tokenService.GenerateToken(user!);

        return new UserDto
        {
            Username = user!.UserName!,
            Email = user.Email!,
            Token = token
        };
    }
}
