using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class ShopController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
