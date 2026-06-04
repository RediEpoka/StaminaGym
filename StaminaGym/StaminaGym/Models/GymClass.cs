using StaminaGym.Models;

public class GymClass
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Category { get; set; }
    public string Difficulty { get; set; }
    public int Duration { get; set; }
    public string Trainer { get; set; }
    public string TrainerBio { get; set; }
    public string Day { get; set; }
    public string Time { get; set; }
    public int Capacity { get; set; }
    public int Booked { get; set; }
    public int Popularity { get; set; }
    public string ImageUrl { get; set; }
    public string Description { get; set; }
    public string Equipment { get; set; }
    public string Bring { get; set; }

    // 👇 Add this at the bottom
    public ICollection<Booking> Bookings { get; set; }
}