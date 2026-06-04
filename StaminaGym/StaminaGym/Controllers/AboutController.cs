using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class AboutController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
