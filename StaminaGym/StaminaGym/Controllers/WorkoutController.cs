using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class WorkoutController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
