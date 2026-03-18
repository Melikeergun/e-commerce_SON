namespace API.DTO;

public class CreatePaymentDto
{
    public required string CustomerId { get; set; }
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "TRY";
    public int? OrderId { get; set; }
}

public class PaymentDto
{
    public int Id { get; set; }
    public required string PaymentIntentId { get; set; }
    public required string CustomerId { get; set; }
    public decimal Amount { get; set; }
    public required string Currency { get; set; }
    public string Status { get; set; } = "Pending";
    public DateTime CreatedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public string? ErrorMessage { get; set; }
    public int? OrderId { get; set; }
    public string? ClientSecret { get; set; }
}

public class CardPaymentDto
{
    public required string CardNumber { get; set; }
    public required string ExpiryMonth { get; set; }
    public required string ExpiryYear { get; set; }
    public required string Cvc { get; set; }
    public required string CardHolderName { get; set; }
}