namespace TicketMicroservice.Models;

public class FolioRequest
{
    public string EstimatedDeliveryDate { get; set; } = string.Empty;
}

public class FolioResponse
{
    public string Folio { get; set; } = string.Empty;
    public int DaysRemaining { get; set; }
    public string GeneratedAt { get; set; } = string.Empty;
}
