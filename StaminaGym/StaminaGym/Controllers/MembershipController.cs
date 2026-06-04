using Microsoft.AspNetCore.Mvc;

namespace StaminaGym.Controllers
{
    public class MembershipController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
