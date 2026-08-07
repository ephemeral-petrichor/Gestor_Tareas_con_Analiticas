using Microsoft.AspNetCore.Mvc;
using TicketMicroservice.Models;

namespace TicketMicroservice.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FolioController : ControllerBase
{
    [HttpPost]
    public IActionResult GenerateFolio([FromBody] FolioRequest request)
    {
        // 1. Generar número de folio único basado en fecha actual y un número aleatorio/secuencial
        string datePart = DateTime.Now.ToString("yyyyMMdd");
        string randomPart = Guid.NewGuid().ToString().Substring(0, 4).ToUpper();
        string folio = $"TICK-{datePart}-{randomPart}";

        // 2. Calcular días restantes basados en la fecha de entrega estimada
        int daysRemaining = 0;
        if (DateTime.TryParse(request.EstimatedDeliveryDate, out DateTime deliveryDate))
        {
            TimeSpan difference = deliveryDate.Date - DateTime.Now.Date;
            daysRemaining = Math.Max(0, (int)difference.TotalDays);
        }

        var response = new FolioResponse
        {
            Folio = folio,
            DaysRemaining = daysRemaining,
            GeneratedAt = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")
        };

        return Ok(response);
    }
}
