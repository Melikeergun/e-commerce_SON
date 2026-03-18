using API.Entity.OrderAggregate;

namespace API.DTO;

public class OrderDto
{
    public int Id { get; set; }
    public required string BuyerId { get; set; }
    public required ShippingAddress ShippingAddress { get; set; }
    public DateTime OrderDate { get; set; }
    public List<OrderItemDto> OrderItems { get; set; } = new();
    public long Subtotal { get; set; }
    public long DeliveryFee { get; set; }
    public string OrderStatus { get; set; } = "Pending";
    public long Total { get; set; }
}

public class OrderItemDto
{
    public int ProductId { get; set; }
    public required string Name { get; set; }
    public required string PictureUrl { get; set; }
    public long Price { get; set; }
    public int Quantity { get; set; }
}

public class CreateOrderDto
{
    public required ShippingAddress ShippingAddress { get; set; }
}
