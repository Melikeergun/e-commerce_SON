using Microsoft.EntityFrameworkCore;

// Owned entity, ayrı bir tablo yerine Order tablosunun kolonları olur
[Owned]
public class ShippingAddress
{
    public required string FullName { get; set; }
    public required string Address1 { get; set; }
    public string? Address2 { get; set; }
    public required string City { get; set; }
    public required string State { get; set; }
    public required string Zip { get; set; }
    public required string Country { get; set; }
}
