using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class CheckoutController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
