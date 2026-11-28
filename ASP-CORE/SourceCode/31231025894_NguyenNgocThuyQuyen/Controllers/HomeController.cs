using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using _31231025894_NguyenNgocThuyQuyen.Models;

namespace _31231025894_NguyenNgocThuyQuyen.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult Privacy()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
