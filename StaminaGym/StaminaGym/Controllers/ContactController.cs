using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class ContactController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
