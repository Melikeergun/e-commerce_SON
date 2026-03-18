using API.Data;
using API.DTO;
using API.Entity;
using Microsoft.EntityFrameworkCore;
using Stripe;

namespace API.Services;

public class PaymentService
{
    private readonly DataContext _context;
    private readonly IConfiguration _config;

    public PaymentService(DataContext context, IConfiguration config)
    {
        _context = context;
        _config = config;
    }

    public async Task<PaymentDto> CreatePaymentIntentAsync(CreatePaymentDto createPaymentDto)
    {
        StripeConfiguration.ApiKey = _config["StripeSettings:SecretKey"];
        var service = new PaymentIntentService();

        var cart = await _context.Carts.FirstOrDefaultAsync(c => c.CustomerId == createPaymentDto.CustomerId);
        
        PaymentIntent intent;

        if (cart != null && !string.IsNullOrEmpty(cart.PaymentIntentId))
        {
            var updateOptions = new PaymentIntentUpdateOptions
            {
                Amount = (long)(createPaymentDto.Amount * 100)
            };
            intent = await service.UpdateAsync(cart.PaymentIntentId, updateOptions);
        }
        else
        {
            var options = new PaymentIntentCreateOptions
            {
                Amount = (long)(createPaymentDto.Amount * 100),
                Currency = createPaymentDto.Currency.ToLower(),
                PaymentMethodTypes = new List<string> { "card" }
            };
            intent = await service.CreateAsync(options);
        }

        var payment = await _context.Payments.FirstOrDefaultAsync(p => p.PaymentIntentId == intent.Id);
        
        if (payment == null)
        {
            payment = new API.Entity.Payment
            {
                PaymentIntentId = intent.Id,
                CustomerId = createPaymentDto.CustomerId,
                Amount = createPaymentDto.Amount,
                Currency = createPaymentDto.Currency,
                OrderId = createPaymentDto.OrderId,
                Status = PaymentStatus.Pending
            };
            _context.Payments.Add(payment);
        }
        else
        {
            payment.Amount = createPaymentDto.Amount;
        }

        if (cart != null)
        {
            cart.PaymentIntentId = intent.Id;
            cart.ClientSecret = intent.ClientSecret;
        }

        await _context.SaveChangesAsync();

        var dto = MapToDto(payment);
        dto.ClientSecret = intent.ClientSecret;
        return dto;
    }

    public async Task<PaymentDto?> ProcessPaymentAsync(string paymentIntentId, CardPaymentDto cardDto)
    {
        // In a real application, the frontend uses Stripe Elements to confirm the payment
        // We can just verify the status using the intent ID or via webhooks.
        var payment = await _context.Payments
            .FirstOrDefaultAsync(p => p.PaymentIntentId == paymentIntentId);

        if (payment == null) return null;

        StripeConfiguration.ApiKey = _config["StripeSettings:SecretKey"];
        var service = new PaymentIntentService();
        var intent = await service.GetAsync(paymentIntentId);

        if (intent.Status == "succeeded")
        {
            payment.Status = PaymentStatus.Succeeded;
            payment.CompletedAt = DateTime.Now;
        }
        else
        {
            payment.Status = PaymentStatus.Failed;
            payment.ErrorMessage = "Payment was not successful.";
        }

        await _context.SaveChangesAsync();
        return MapToDto(payment);
    }

    public async Task<PaymentDto?> GetPaymentAsync(string paymentIntentId)
    {
        var payment = await _context.Payments
            .FirstOrDefaultAsync(p => p.PaymentIntentId == paymentIntentId);

        if (payment != null)
        {
            // Sync status with Stripe
            StripeConfiguration.ApiKey = _config["StripeSettings:SecretKey"];
            var service = new PaymentIntentService();
            var intent = await service.GetAsync(paymentIntentId);

            if (intent.Status == "succeeded" && payment.Status != PaymentStatus.Succeeded)
            {
                payment.Status = PaymentStatus.Succeeded;
                payment.CompletedAt = DateTime.Now;
                await _context.SaveChangesAsync();
            }
        }

        return payment == null ? null : MapToDto(payment);
    }

    private static PaymentDto MapToDto(API.Entity.Payment payment)
    {
        return new PaymentDto
        {
            Id = payment.Id,
            PaymentIntentId = payment.PaymentIntentId,
            CustomerId = payment.CustomerId,
            Amount = payment.Amount,
            Currency = payment.Currency,
            Status = payment.Status.ToString(),
            CreatedAt = payment.CreatedAt,
            CompletedAt = payment.CompletedAt,
            ErrorMessage = payment.ErrorMessage,
            OrderId = payment.OrderId
        };
    }
}