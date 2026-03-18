using API.Data;
using API.DTO;
using API.Entity;
using API.Entity.OrderAggregate;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly DataContext _context;

    public OrdersController(DataContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<OrderDto>>> GetOrders()
    {
        var orders = await _context.Orders
            .Include(o => o.OrderItems)
            .Where(x => x.BuyerId == "test-user")
            .ToListAsync();

        return orders.Select(o => MapOrderToDto(o)).ToList();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OrderDto>> GetOrder(int id)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .Where(x => x.BuyerId == "test-user" && x.Id == id)
            .FirstOrDefaultAsync();

        if (order == null) return NotFound();

        return MapOrderToDto(order);
    }

    [HttpPost]
    public async Task<ActionResult<int>> CreateOrder(CreateOrderDto orderDto)
    {
        // Sepeti bul
        var cart = await _context.Carts
            .Include(c => c.CartItem)
            .ThenInclude(p => p.Product)
            .FirstOrDefaultAsync(x => x.CustomerId == "test-user");

        if (cart == null) return BadRequest(new ProblemDetails { Title = "Sepet bulunamadı" });

        var items = new List<OrderItem>();

        // Sepetteki ürünlerden OrderItem'ları oluştur
        foreach (var item in cart.CartItem)
        {
            var productItem = await _context.Products.FindAsync(item.ProductId);
            if (productItem == null) continue;
            
            var itemOrdered = new ItemOrdered
            {
                ProductId = productItem.Id,
                Name = productItem.Name,
                PictureUrl = productItem.ImageUrl ?? ""
            };

            var orderItem = new OrderItem
            {
                ItemOrdered = itemOrdered,
                Price = (long)productItem.Price,
                Quantity = item.Quantity
            };
            
            items.Add(orderItem);
            
            // Ürün stoğunu düş
            productItem.Stock -= item.Quantity;
        }

        var subtotal = items.Sum(item => (long)(item.Price * item.Quantity));
        var deliveryFee = subtotal > 100000 ? 0L : 5000L;

        var order = new Order
        {
            OrderItems = items,
            BuyerId = "test-user",
            ShippingAddress = orderDto.ShippingAddress,
            Subtotal = subtotal,
            DeliveryFee = deliveryFee,
            PaymentIntentId = cart.PaymentIntentId ?? ""
        };

        _context.Orders.Add(order);
        _context.Carts.Remove(cart); // Sipariş verildiğinde sepeti temizle

        if (orderDto.ShippingAddress != null)
        {
            // İsterseniz burada kullanıcının default adresini güncelleyebilirsiniz.
        }

        var result = await _context.SaveChangesAsync() > 0;

        if (result) return CreatedAtAction(nameof(GetOrder), new { id = order.Id }, order.Id);

        return BadRequest("Problem creating order");
    }

    private OrderDto MapOrderToDto(Order order)
    {
        return new OrderDto
        {
            Id = order.Id,
            BuyerId = order.BuyerId,
            OrderDate = order.OrderDate,
            ShippingAddress = order.ShippingAddress,
            DeliveryFee = (long)order.DeliveryFee,
            Subtotal = order.Subtotal,
            OrderStatus = order.OrderStatus.ToString(),
            Total = order.GetTotal(),
            OrderItems = order.OrderItems.Select(item => new OrderItemDto
            {
                ProductId = item.ItemOrdered.ProductId,
                Name = item.ItemOrdered.Name,
                PictureUrl = item.ItemOrdered.PictureUrl,
                Price = (long)item.Price,
                Quantity = item.Quantity
            }).ToList()
        };
    }
}
