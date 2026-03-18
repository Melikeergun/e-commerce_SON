using API.Data;
using API.Entity;

namespace API.Services;

public class SeedService
{
    public static async Task SeedData(DataContext context)
    {
        // Ürün seed'i
        if (!context.Products.Any())
        {
            var products = new List<Product>
            {
                new Product { Name = "IPhone 15 Pro", Description = "Latest Apple smartphone with titanium body.", ImageUrl="1.jpg", Price = 160000, IsActive=true, Stock=100 },
                new Product { Name = "Samsung Galaxy S24 Ultra", Description = "Premium Android experience with advanced AI.", ImageUrl="2.jpg", Price = 75000, IsActive=true, Stock=100 },
                new Product { Name = "MacBook Pro 16", Description = "M3 Max chip, 36GB RAM, 1TB SSD.", ImageUrl="3.jpg", Price = 250000, IsActive=true, Stock=50 },
                new Product { Name = "Sony WH-1000XM5", Description = "Noise Cancelling Wireless Headphones.", ImageUrl="4.jpg", Price = 12000, IsActive=true, Stock=200 },
                new Product { Name = "Dell XPS 15", Description = "High performance developer laptop.", ImageUrl="5.jpg", Price = 95000, IsActive=true, Stock=100 },
                new Product { Name = "iPad Pro 12.9", Description = "M2 chip, mini-LED display.", ImageUrl="6.jpg", Price = 55000, IsActive=true, Stock=150 },
                new Product { Name = "Nintendo Switch OLED", Description = "Portable gaming console with vibrant screen.", ImageUrl="7.jpg", Price = 18000, IsActive=true, Stock=300 },
                new Product { Name = "LG C3 55\" OLED TV", Description = "4K Smart TV with perfect blacks.", ImageUrl="1.jpg", Price = 65000, IsActive=true, Stock=40 },
                new Product { Name = "DJI Mini 3 Pro", Description = "Lightweight drone with 4K camera.", ImageUrl="2.jpg", Price = 38000, IsActive=true, Stock=75 },
                new Product { Name = "Apple Watch Series 9", Description = "Advanced health tracking smartwatch.", ImageUrl="3.jpg", Price = 18500, IsActive=true, Stock=200 }
            };
            context.Products.AddRange(products);
            await context.SaveChangesAsync();
        }
    }
}