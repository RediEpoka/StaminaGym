using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
