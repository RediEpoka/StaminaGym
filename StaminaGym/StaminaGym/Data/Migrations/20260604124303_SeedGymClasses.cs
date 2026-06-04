using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace StaminaGym.Data.Migrations
{
    /// <inheritdoc />
    public partial class SeedGymClasses : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Image",
                table: "GymClasses",
                newName: "ImageUrl");

            migrationBuilder.InsertData(
                table: "GymClasses",
                columns: new[] { "Id", "Booked", "Bring", "Capacity", "Category", "Day", "Description", "Difficulty", "Duration", "Equipment", "ImageUrl", "Name", "Popularity", "Time", "Trainer", "TrainerBio" },
                values: new object[,]
                {
                    { 1, 17, "Water bottle, towel, training shoes", 24, "strength", "Monday", "A full-body strength class focused on building muscle, improving form, and increasing total-body power.", "intermediate", 60, "Barbells, dumbbells, benches", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80", "Power Lift", 92, "08:00", "John Doe", "John Doe is a strength specialist with 5 years of experience helping members improve performance and confidence." },
                    { 2, 11, "Comfortable clothes, water bottle", 20, "yoga", "Monday", "A calming yoga class designed to improve flexibility, posture, breathing, and mental focus.", "beginner", 45, "Yoga mats, blocks", "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80", "Morning Flow Yoga", 81, "10:00", "Jane Smith", "Jane Smith brings 8 years of yoga teaching experience with a focus on balance, flexibility, and mindful movement." },
                    { 3, 15, "Water bottle, towel, running shoes", 18, "hiit", "Tuesday", "A high-intensity interval session that combines speed, cardio, and bodyweight exercises for maximum burn.", "advanced", 30, "Kettlebells, battle ropes, mats", "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80", "HIIT Blast", 97, "18:00", "Mike Johnson", "Mike Johnson is known for energetic cardio and HIIT sessions that push endurance and stamina." },
                    { 4, 9, "Hand wraps, water bottle", 16, "boxing", "Wednesday", "Learn boxing fundamentals including stance, punches, footwork, and conditioning drills.", "beginner", 50, "Gloves, pads, jump ropes", "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=80", "Boxing Basics", 74, "17:00", "Emma Wilson", "Emma Wilson combines strength training with combat conditioning to create fun and disciplined classes." },
                    { 5, 19, "Water bottle, gym shoes", 22, "cardio", "Thursday", "An energizing cardio class using fast-paced drills to improve stamina, agility, and endurance.", "intermediate", 40, "Step platforms, light dumbbells, mats", "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80", "Cardio Burn", 88, "07:30", "Seo Min-jun", "Seo Min-jun leads dynamic cardio sessions focused on movement quality, heart health, and performance." },
                    { 6, 16, "Training shoes, towel, water bottle", 20, "crossfit", "Friday", "A challenging CrossFit class mixing strength, explosive movement, and intense conditioning circuits.", "advanced", 55, "Barbells, kettlebells, pull-up bars", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80", "CrossFit Challenge", 95, "19:00", "Pirro Meta", "Pirro Meta focuses on strength-based athletic training and functional movement performance." },
                    { 7, 8, "Water bottle, small towel", 18, "strength", "Saturday", "A beginner-friendly class focused on strengthening the abs, lower back, and core stability.", "beginner", 35, "Mats, medicine balls, resistance bands", "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80", "Core Builder", 69, "11:00", "John Doe", "John Doe helps members build a stronger foundation with safe and effective strength techniques." },
                    { 8, 13, "Water bottle, comfortable clothing", 20, "yoga", "Thursday", "A recovery-focused yoga class with stretching, mobility work, and mindful breathing techniques.", "intermediate", 50, "Yoga mats, straps, blocks", "https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&w=900&q=80", "Yoga Restore", 77, "18:30", "Sum Tin-wong", "Sum Tin-wong helps members improve flexibility, relaxation, and control through guided yoga practice." },
                    { 9, 7, "Water bottle, notebook", 15, "nutrition", "Wednesday", "A guided wellness session covering healthy eating habits, balanced meal planning, and fitness nutrition basics.", "beginner", 30, "Notebook, presentation screen", "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80", "Nutrition Essentials", 65, "14:00", "Pedro", "Pedro supports gym members with practical nutrition advice that complements their training goals." }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "GymClasses",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.RenameColumn(
                name: "ImageUrl",
                table: "GymClasses",
                newName: "Image");
        }
    }
}
