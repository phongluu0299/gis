
using NetTopologySuite.Geometries;

namespace gis.DTOs.GISDongHoKhachHangDTO
{
    public class DongHoKHByBoundDTO
    {
        public decimal ID { get; set; }
        public Point? Location { get; set; }
      
    }
    
    public class ParamDHKHByBoundDTO
    {
        public double north { get; set; }
        public double south { get; set; }
        public double east { get; set; }
        public double west { get; set; }
    
    }
}
