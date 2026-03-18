using System.ComponentModel.DataAnnotations;
using API.Entity.OrderAggregate;

namespace API.Entity;

public class Payment
{
    [Key]
    public int Id { get; set; }
    public required string PaymentIntentId { get; set; } // Stripe/Iyzico payment ID
    public required string CustomerId { get; set; }
    public decimal Amount { get; set; }
    public required string Currency { get; set; } = "TRY";
    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;
    public DateTime CreatedAt { get; set; } = DateTime.Now;
    public DateTime? CompletedAt { get; set; }
    public string? ErrorMessage { get; set; }
    
    // Order ile ilişki
    public int? OrderId { get; set; }
    public Order? Order { get; set; }
}

public enum PaymentStatus
{
    Pending,
    Processing,
    Succeeded,
    Failed,
    Cancelled,
    Refunded
}