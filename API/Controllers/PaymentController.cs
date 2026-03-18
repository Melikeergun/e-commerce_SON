using API.DTO;
using API.Services;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentController : ControllerBase
{
    private readonly PaymentService _paymentService;

    public PaymentController(PaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [HttpPost("create-payment-intent")]
    public async Task<ActionResult<PaymentDto>> CreatePaymentIntent(CreatePaymentDto createPaymentDto)
    {
        try
        {
            var payment = await _paymentService.CreatePaymentIntentAsync(createPaymentDto);
            return Ok(payment);
        }
        catch (Exception ex)
        {
            return BadRequest(new ProblemDetails 
            { 
                Title = "Ödeme intent'i oluşturulamadı",
                Detail = ex.Message
            });
        }
    }

    [HttpPost("process-payment/{paymentIntentId}")]
    public async Task<ActionResult<PaymentDto>> ProcessPayment(string paymentIntentId, CardPaymentDto cardDto)
    {
        try
        {
            var payment = await _paymentService.ProcessPaymentAsync(paymentIntentId, cardDto);
            
            if (payment == null)
                return NotFound("Ödeme bulunamadı");

            return Ok(payment);
        }
        catch (Exception ex)
        {
            return BadRequest(new ProblemDetails 
            { 
                Title = "Ödeme işlenemedi",
                Detail = ex.Message
            });
        }
    }

    [HttpGet("{paymentIntentId}")]
    public async Task<ActionResult<PaymentDto>> GetPayment(string paymentIntentId)
    {
        var payment = await _paymentService.GetPaymentAsync(paymentIntentId);
        
        if (payment == null)
            return NotFound("Ödeme bulunamadı");

        return Ok(payment);
    }
}