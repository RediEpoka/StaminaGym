using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StaminaGym.Data;
using StaminaGym.Models;

namespace StaminaGym.Controllers
{
    [Authorize]
    public class PurchaseController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<IdentityUser> _userManager;

        public PurchaseController(ApplicationDbContext context, UserManager<IdentityUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        // GET: /Purchase
        public async Task<IActionResult> Index()
        {
            var userId = _userManager.GetUserId(User);
            var purchases = await _context.Purchases
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.PurchasedAt)
                .ToListAsync();
            return View(purchases);
        }

        // GET: /Purchase/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: /Purchase/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Purchase purchase)
        {
            if (ModelState.IsValid)
            {
                purchase.UserId = _userManager.GetUserId(User);
                purchase.PurchasedAt = DateTime.Now;
                _context.Purchases.Add(purchase);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(purchase);
        }
    }
}
