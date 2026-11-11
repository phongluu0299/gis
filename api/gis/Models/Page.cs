using System.ComponentModel.DataAnnotations;

namespace gis.Models
{
    public class Page
    {
        public int PageID { get; set; }

        public int? Parent { get; set; }

        public string Display { get; set; }

        public string Symbol { get; set; }

        public string? Param { get; set; }

        public bool? Hidden { get; set; }

        public int? Sort { get; set; }

        public bool IsNav { get; set; }
        public string? Api { get; set; }
        public string? Role { get; set; }
        public string? Type { get; set; }
    }
}
