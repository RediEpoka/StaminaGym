using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace StaminaGym.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddBookings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "GymClassId",
                table: "Bookings",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Bookings_GymClassId",
                table: "Bookings",
                column: "GymClassId");

            migrationBuilder.AddForeignKey(
                name: "FK_Bookings_GymClasses_GymClassId",
                table: "Bookings",
                column: "GymClassId",
                principalTable: "GymClasses",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Bookings_GymClasses_GymClassId",
                table: "Bookings");

            migrationBuilder.DropIndex(
                name: "IX_Bookings_GymClassId",
                table: "Bookings");

            migrationBuilder.DropColumn(
                name: "GymClassId",
                table: "Bookings");
        }
    }
}
