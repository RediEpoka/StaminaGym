using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StaminaGym.Models;
using System.Security.Claims;

public class GymClassesController : Controller
{
    private readonly ApplicationDbContext _context;

    public GymClassesController(ApplicationDbContext context)
    {
        _context = context;
    }

    // Show all classes
    public async Task<IActionResult> Index()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var bookedIds = await _context.Bookings
            .Where(b => b.UserId == userId)
            .Select(b => b.GymClassId)
            .ToListAsync();

        ViewBag.BookedIds = bookedIds;
        var classes = await _context.GymClasses.ToListAsync();
        return View(classes);
    }

    // Book a class
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Book(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var alreadyBooked = await _context.Bookings
            .AnyAsync(b => b.UserId == userId && b.GymClassId == id);

        if (!alreadyBooked)
        {
            _context.Bookings.Add(new Booking { UserId = userId, GymClassId = id });
            await _context.SaveChangesAsync();
        }

        return RedirectToAction("Index");
    }
}