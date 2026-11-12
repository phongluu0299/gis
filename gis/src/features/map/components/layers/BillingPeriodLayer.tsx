import { usePopupDirection } from "./usePopupDirection";
import { useQuery } from "@tanstack/react-query";
import { mapService } from "../../services/map.service";
import { Marker, Popup, useMap } from "react-leaflet";
import type {
  Info,
  BillingPeriod,
  BillingPeriodByBound,
} from "../../types/map.types";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { X, ReceiptText, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
type BillingPeriodLayerProps = {
  period: string;
  mapBounds: L.LatLngBounds;
};

const iconMarker = L.icon({
  iconUrl: "/iconmap/record-payment.png",
  iconSize: [21, 21],
  iconAnchor: [10, 16], // Giữa đáy ảnh nằm đúng tọa độ
});

const toInfo = (BillingPeriod: BillingPeriod | null): Info[] => {
  const info: Info[] = [];

  info.push(
   {
    title: "Tên khách hàng",
    description: `${BillingPeriod?.hoTenKH || ""}`,
  },
  {
    title: "Mã danh bộ",
    description: `${BillingPeriod?.maDB || ""}`,
  },
  {
    title: "Chỉ số cũ",
    description: `${BillingPeriod?.chiSoCu?.toLocaleString("vi-VN") || ""}`,
  },
  {
    title: "Chỉ số mới",
    description: `${BillingPeriod?.chiSoMoi?.toLocaleString("vi-VN") || ""}`,
  },
  {
    title: "Lượng tiêu thụ",
    description: `${BillingPeriod?.luongTieuThu?.toLocaleString("vi-VN") || ""}`,
  },
  {
    title: "Thành tiền",
    description: `${BillingPeriod?.thanhTien?.toLocaleString("vi-VN") || ""} VND`,
  },
  {
    title: "Mã nhân viên",
    description: `${BillingPeriod?.maNV || ""}`,
  },
  {
    title: "Tên nhân viên",
    description: `${BillingPeriod?.tenNV || ""}`,
  },
  {
    title: "Ngày ghi",
    description: `${BillingPeriod?.ngayGhi || ""}`,
  }

);

  return info;
};
function BillingPeriodDetails({ id }: { id: number }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["BillingPeriod", "detail", id],
    queryFn: () => mapService.getBillingPeriodById(id),
    staleTime: 5 * 60 * 1000,
  });
  if (isLoading) return <div>Đang tải thông tin...</div>;
  if (isError) return <div>Không xem được chi tiết kỳ ghi thu</div>;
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
const SELECTION_RADIUS_PX = 20;

function BillingPeriodMarker({
  billingPeriod,
  billingPeriods,
}: {
  billingPeriod: BillingPeriodByBound;
  billingPeriods: BillingPeriodByBound[];
}) {
  const map = useMap();
  const [nearbyRecords, setNearbyRecords] = useState<BillingPeriodByBound[]>([
    billingPeriod,
  ]);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectNearby = (event: L.LeafletMouseEvent) => {
    const center =
      event.originalEvent instanceof MouseEvent
        ? map.mouseEventToContainerPoint(event.originalEvent)
        : map.latLngToContainerPoint(event.latlng);
    const seen = new Set<number>();
    const nearby = billingPeriods
      .map((meter) => {
        const [longitude, latitude] = meter.location.coordinates;
        const point = map.latLngToContainerPoint([latitude, longitude]);
        return { meter, distance: center.distanceTo(point) };
      })
      .filter(
        ({ meter, distance }) =>
          meter.id === billingPeriod.id || distance <= SELECTION_RADIUS_PX,
      )
      .sort((a, b) => a.distance - b.distance || a.meter.id - b.meter.id)
      .filter(({ meter }) => {
        if (seen.has(meter.id)) return false;
        seen.add(meter.id);
        return true;
      })
      .map(({ meter }) => meter);
    setNearbyRecords(nearby.length ? nearby : [billingPeriod]);
    setActiveIndex(0);
  };
  const [isOpen, setIsOpen] = useState(false);
  const markerRef = useRef<L.Marker>(null);
  const popupRef = useRef<L.Popup>(null);
  const [activeLng, activeLat] = nearbyRecords[activeIndex].location.coordinates;

  usePopupDirection(popupRef, isOpen, activeLat, activeLng);

  // Move the existing popup without closing it or changing the selected group.
  useEffect(() => {
    if (isOpen) {
      popupRef.current?.setLatLng([activeLat, activeLng]);
    }
  }, [isOpen, activeLat, activeLng]);
  const [lng, lat] = billingPeriod.location.coordinates;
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
              <ReceiptText className="size-5 shrink-0" aria-hidden="true" />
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
          {nearbyRecords.length > 1 && (
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex === 0}
                aria-label="Bản ghi trước"
                onClick={() =>
                  setActiveIndex((index) => Math.max(0, index - 1))
                }
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <span className="text-sm font-medium" aria-live="polite">
                Bản ghi {activeIndex + 1} / {nearbyRecords.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex >= nearbyRecords.length - 1}
                aria-label="Bản ghi tiếp theo"
                onClick={() =>
                  setActiveIndex((index) =>
                    Math.min(nearbyRecords.length - 1, index + 1),
                  )
                }
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
          <CardContent
            key={nearbyRecords[activeIndex].id}
            className="max-h-[min(320px,45vh)] overflow-y-auto overscroll-contain px-4 py-2 wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            tabIndex={0}
            role="region"
            aria-label="Chi tiết kỳ ghi thu"
          >
            {isOpen && <BillingPeriodDetails id={nearbyRecords[activeIndex].id} />}
          </CardContent>
        </Card>
      </Popup>
    </Marker>
  );
}

export default function BillingPeriodLayer({ mapBounds, period }: BillingPeriodLayerProps) {
  const { data } = useQuery({
    queryKey: ["BillingPeriod", "getBillingPeriodByBound", mapBounds, period],
    queryFn: () => mapService.getBillingPeriodByBound(mapBounds, period),
    staleTime: 5 * 60 * 1000,
  });
  return (
    <>
      {data?.data.map((billingPeriod) => (
        <BillingPeriodMarker
          key={`${period}:${billingPeriod.id}`}
          billingPeriod={billingPeriod}
          billingPeriods={data.data}
        />
      ))}
    </>
  );
}
