using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class TrainerController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
