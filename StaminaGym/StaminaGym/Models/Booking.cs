namespace StaminaGym.Models
{
    public class Booking
    {
        public int Id { get; set; }
        public string UserId { get; set; } = "";
        public string ClassName { get; set; } = "";
        public string TrainerName { get; set; } = "";
        public string Date { get; set; } = "";
        public string Time { get; set; } = "";
        public DateTime BookedAt { get; set; }
    }
}