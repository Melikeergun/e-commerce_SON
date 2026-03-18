using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace API.Entity;
public class Cart
{
    [Key]
    public int CarId{ get; set;}
    public string CustomerId{ get; set;}=null!;
    public string? PaymentIntentId { get; set; }
    public string? ClientSecret { get; set; }
    public List<CartItem>CartItem { get; set; } = new ();
    public void AddItem(Product product, int quantity)
    {
        var item = CartItem.Where(x => x.ProductId == product.Id).FirstOrDefault();
        if(item is null)
        {
            CartItem.Add(new CartItem{Product = product, ProductId = product.Id, Quantity = quantity});
        }
        else
        {
            item.Quantity += quantity;
        }
    }
    
    public void DeleteItem(int productId, int quantity) 
    {
        var item = CartItem.Where(x => x.ProductId == productId).FirstOrDefault();
        if(item == null) return;
        item.Quantity -= quantity;
        if(item.Quantity == 0)
        {
            CartItem.Remove(item);
        }
    }

}
public class CartItem
{
    [Key]
    public int CartItemId{ get; set;}
    public int ProductId{ get; set;}
    public Product Product { get; set; } = null!;
    public int CarId { get; set;}
    [JsonIgnore]
    public Cart Cart { get; set; } = null!;
    public int Quantity { get; set; }


}