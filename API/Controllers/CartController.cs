using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using API.Data;
using API.Entity;
using API.DTO;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CartController : ControllerBase
{
    private readonly DataContext _context;
    
    public CartController(DataContext context)
    {
        _context = context;
    }
    
    [HttpGet]
    public async Task<ActionResult<CartDTO>> GetCart()
    {
        var cart = await GetOrCreateCart();
        return MapCartToDto(cart);
    }
    
    [HttpPost]
    public async Task<ActionResult<CartDTO>> AddItemToCart(int productId, int quantity)
    {
        var cart = await GetOrCreateCart();
        var product = await _context.Products.FirstOrDefaultAsync(i => i.Id == productId);
        
        if (product == null)
            return NotFound("The product is not in database");
            
        cart.AddItem(product, quantity);
        var result = await _context.SaveChangesAsync() > 0;
        
        if (result) return MapCartToDto(cart);
        return BadRequest(new ProblemDetails { Title = "Problem saving item to cart" });
    }
    
    [HttpDelete]
    public async Task<ActionResult<CartDTO>> DeleteItemFromCart(int productId, int quantity)
    {
        var cart = await GetOrCreateCart();
        cart.DeleteItem(productId, quantity);
        var result = await _context.SaveChangesAsync() > 0;
        
        if (result) return MapCartToDto(cart);
        return BadRequest(new ProblemDetails { Title = "Problem deleting item from cart" });
    }
    
    private async Task<Cart> GetOrCreateCart()
    {
        var cart = await _context.Carts
                    .Include(i => i.CartItem)
                    .ThenInclude(i => i.Product)
                    .Where(i => i.CustomerId == Request.Cookies["customerId"])
                    .FirstOrDefaultAsync();
                    
        if (cart == null)
        {
            var customerId = Guid.NewGuid().ToString();
            var cookiesOptions = new CookieOptions
            {
                Expires = DateTime.Now.AddMonths(1),
                IsEssential = true
            };
            Response.Cookies.Append("customerId", customerId, cookiesOptions);
            cart = new Cart { CustomerId = customerId };
            _context.Carts.Add(cart);
            await _context.SaveChangesAsync();
        }
        return cart;
    }
    
    private CartDTO MapCartToDto(Cart cart)
    {
        return new CartDTO
        {
            CartId = cart.CarId,
            CustomerId = cart.CustomerId,
            CartItems = cart.CartItem.Select(item => new CartItemDTO
            {
                ProductId = item.ProductId,
                Name = item.Product?.Name ?? "",
                Price = item.Product?.Price ?? 0,
                ImageUrl = item.Product?.ImageUrl ?? "",
                Quantity = item.Quantity
            }).ToList()
        };
    }
}