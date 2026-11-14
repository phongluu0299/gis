import { usePopupDirection } from "./usePopupDirection";
import { useQuery } from "@tanstack/react-query";
import { mapService } from "../../services/map.service";
import { Marker, Popup, useMap } from "react-leaflet";
import type {
  Info,
  WaterMeter,
  WaterMeterByBound,
} from "../../types/map.types";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { X, Droplets, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatDateToString } from "@/lib/date-time";
type WaterMeterLayerProps = {
  mapBounds: L.LatLngBounds;
};

const iconMarker = L.icon({
  iconUrl: "/iconmap/water-meter.png",
  iconSize: [21, 21],
  iconAnchor: [10, 16], // Giữa đáy ảnh nằm đúng tọa độ
});

const toInfo = (WaterMeter: WaterMeter | null): Info[] => {
  const info: Info[] = [];

  info.push(
    {
      title: "Mã khách hàng",
      description: `${WaterMeter?.maKH || ""}`,
    },
    {
      title: "Tên khách hàng",
      description: `${WaterMeter?.tenKH || ""}`,
    },
    {
      title: "Mã danh bộ",
      description: `${WaterMeter?.maDB || ""}`,
    },
    {
      title: "Địa chỉ",
      description: `${WaterMeter?.diaChi || ""}`,
    },
    {
      title: "Trạng thái đồng hồ",
      description: `${WaterMeter?.trangThaiDongHo || ""}`,
    },
    {
      title: "Ngày sản xuất",
      description: `${WaterMeter?.nsx ? formatDateToString(WaterMeter?.nsx) : ""}`,
    },
    {
      title: "Thời hạn sử dụng",
      description: `${WaterMeter?.thoiHanSuDung ? formatDateToString(WaterMeter?.thoiHanSuDung) : ""}`,
    },
  );

  return info;
};
function WaterMeterDetails({ id }: { id: number }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["WaterMeter", "detail", id],
    queryFn: () => mapService.getWaterMeterById(id),
    staleTime: 5 * 60 * 1000,
  });
  if (isLoading) return <div>Đang tải thông tin...</div>;
  if (isError) return <div>Không xem được chi tiết đồng hồ khách hàng</div>;
  return (
    <div>
      {toInfo(data?.data ?? null).map((item) => (
        <div
          key={item.title}
          className="border-b border-border py-2.5 last:border-0"
        >
          <strong className="font-semibold text-foreground">
            {item.title}:{" "}
          </strong>
          <span className="text-muted-foreground">
            {item.description || "—"}
          </span>
        </div>
      ))}
    </div>
  );
}

// Match overlapping icons on screen: about 12 metres at zoom 18 here.
const SELECTION_RADIUS_PX = 8;

function WaterMeterMarker({
  waterMeter,
  waterMeters,
}: {
  waterMeter: WaterMeterByBound;
  waterMeters: WaterMeterByBound[];
}) {
  const map = useMap();
  const [nearbyMeters, setNearbyMeters] = useState<WaterMeterByBound[]>([
    waterMeter,
  ]);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectNearby = (event: L.LeafletMouseEvent) => {
    const center =
      event.originalEvent instanceof MouseEvent
        ? map.mouseEventToContainerPoint(event.originalEvent)
        : map.latLngToContainerPoint(event.latlng);
    const seen = new Set<number>();
    const nearby = waterMeters
      .map((meter) => {
        const [longitude, latitude] = meter.location.coordinates;
        const point = map.latLngToContainerPoint([latitude, longitude]);
        return { meter, distance: center.distanceTo(point) };
      })
      .filter(
        ({ meter, distance }) =>
          meter.id === waterMeter.id || distance <= SELECTION_RADIUS_PX,
      )
      .sort((a, b) => a.distance - b.distance || a.meter.id - b.meter.id)
      .filter(({ meter }) => {
        if (seen.has(meter.id)) return false;
        seen.add(meter.id);
        return true;
      })
      .map(({ meter }) => meter);
    setNearbyMeters(nearby.length ? nearby : [waterMeter]);
    setActiveIndex(0);
  };
  const [isOpen, setIsOpen] = useState(false);
  const markerRef = useRef<L.Marker>(null);
  const popupRef = useRef<L.Popup>(null);
  const [activeLng, activeLat] = nearbyMeters[activeIndex].location.coordinates;

  usePopupDirection(popupRef, isOpen, activeLat, activeLng);

  // Move the existing popup without closing it or changing the selected group.
  useEffect(() => {
    if (isOpen) {
      popupRef.current?.setLatLng([activeLat, activeLng]);
    }
  }, [isOpen, activeLat, activeLng]);
  const [lng, lat] = waterMeter.location.coordinates;
  return (
    <Marker
      ref={markerRef}
      position={[lat, lng]}
      icon={iconMarker}
      eventHandlers={{
        click: (event: L.LeafletMouseEvent) => {
          selectNearby(event);
          // Leaflet toggles a bound popup on marker clicks; keep it open.
          markerRef.current?.openPopup();
        },
        popupopen: () => setIsOpen(true),
        popupclose: () => setIsOpen(false),
      }}
    >
      <Popup
        ref={popupRef}
        autoPan={false}
        minWidth={400}
        maxWidth={400}
        closeButton={false}
        closeOnClick={false}
        closeOnEscapeKey={false}
        className="water-meter-popup"
      >
        <Card className="gap-0 py-0 ring-0">
          <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border bg-accent px-4 py-3">
            <CardTitle className="flex items-center gap-2 font-bold text-accent-foreground">
              <Droplets className="size-5 shrink-0" aria-hidden="true" />
              Thông tin chi tiết
            </CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="size-8 shrink-0 rounded-lg p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Đóng thông tin chi tiết"
              onClick={() => markerRef.current?.closePopup()}
            >
              <X className="size-4" aria-hidden="true" />
            </Button>
          </CardHeader>
          {nearbyMeters.length > 1 && (
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex === 0}
                aria-label="Đồng hồ trước"
                onClick={() =>
                  setActiveIndex((index) => Math.max(0, index - 1))
                }
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <span className="text-sm font-medium" aria-live="polite">
                Đồng hồ {activeIndex + 1} / {nearbyMeters.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex >= nearbyMeters.length - 1}
                aria-label="Đồng hồ tiếp theo"
                onClick={() =>
                  setActiveIndex((index) =>
                    Math.min(nearbyMeters.length - 1, index + 1),
                  )
                }
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
          <CardContent
            key={nearbyMeters[activeIndex].id}
            className="max-h-[min(320px,45vh)] overflow-y-auto overscroll-contain px-4 py-2 wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            tabIndex={0}
            role="region"
            aria-label="Chi tiết đồng hồ"
          >
            {isOpen && <WaterMeterDetails id={nearbyMeters[activeIndex].id} />}
          </CardContent>
        </Card>
      </Popup>
    </Marker>
  );
}

export default function WaterMeterLayer({ mapBounds }: WaterMeterLayerProps) {
  const { data } = useQuery({
    queryKey: ["WaterMeter", "getWaterMeterByBound", mapBounds],
    queryFn: () => mapService.getWaterMeterByBound(mapBounds),
    staleTime: 5 * 60 * 1000,
  });
  return (
    <>
      {data?.data.map((waterMeter) => (
        <WaterMeterMarker
          key={waterMeter.id}
          waterMeter={waterMeter}
          waterMeters={data.data}
        />
      ))}
    </>
  );
}
