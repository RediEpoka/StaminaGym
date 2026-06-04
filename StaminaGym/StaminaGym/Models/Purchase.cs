using System.ComponentModel.DataAnnotations.Schema;

namespace StaminaGym.Models
{
    public class Purchase
    {
        public int Id { get; set; }
        public string UserId { get; set; } = "";
        public string ProductName { get; set; } = "";

        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }

        public int Quantity { get; set; }
        public DateTime PurchasedAt { get; set; }
    }
}