using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StaminaGym.Data;
using StaminaGym.Models;

[Route("api")]
[ApiController]
[Authorize]
public class ApiController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly UserManager<IdentityUser> _userManager;

    public ApiController(ApplicationDbContext db, UserManager<IdentityUser> userManager)
    {
        _db = db;
        _userManager = userManager;
    }

    // GET /api/auth/me
    [HttpGet("auth/me")]
    public async Task<IActionResult> Me()
    {
        var user = await _userManager.GetUserAsync(User);
        if (user == null) return Unauthorized();
        return Ok(new { email = user.Email, name = user.Email });
    }

    // GET /api/bookings
    [HttpGet("bookings")]
    public async Task<IActionResult> GetBookings()
    {
        var userId = _userManager.GetUserId(User);
        var bookings = await _db.Bookings
            .Where(b => b.UserId == userId)
            .ToListAsync();
        return Ok(bookings);
    }

    // POST /api/bookings
    [HttpPost("bookings")]
    public async Task<IActionResult> AddBooking([FromBody] Booking booking)
    {
        booking.UserId = _userManager.GetUserId(User);
        booking.BookedAt = DateTime.Now;
        _db.Bookings.Add(booking);
        await _db.SaveChangesAsync();
        return Ok();
    }

    // GET /api/purchases
    [HttpGet("purchases")]
    public async Task<IActionResult> GetPurchases()
    {
        var userId = _userManager.GetUserId(User);
        var purchases = await _db.Purchases
            .Where(p => p.UserId == userId)
            .ToListAsync();
        return Ok(purchases);
    }

    // POST /api/purchases
    [HttpPost("purchases")]
    public async Task<IActionResult> AddPurchase([FromBody] Purchase purchase)
    {
        purchase.UserId = _userManager.GetUserId(User);
        purchase.PurchasedAt = DateTime.Now;
        _db.Purchases.Add(purchase);
        await _db.SaveChangesAsync();
        return Ok();
    }
}