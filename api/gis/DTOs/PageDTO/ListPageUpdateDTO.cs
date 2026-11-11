namespace gis.DTOs.PageDTO
{

    public class ListPageUpdateDTO
    {
        public int PageID { get; set; }
        public int? Parent { get; set; }
        public string Display { get; set; }
    }

    public class MenuItemDTO
    {
        public string? Type { get; set; }
        public string? Label { get; set; }
        public string? Path { get; set; }
        public string? Icon { get; set; }
    }
}