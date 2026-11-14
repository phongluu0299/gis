
import { useEffect, useId, useRef } from "react";
import L from "leaflet";
import {
  Info,
  ChartColumn,
  Minus,
  Plus,
  Map,
  EyeOff,
  Eye,
} from "lucide-react";

import type { Result } from "@/types/basetype";
import type { LegendItem } from "../types/map.types";
import BaseMap, { type BaseMapProps } from "./BaseMap";

type MapSidebarProps = BaseMapProps & {
  mapZoom: number;
  map: L.Map;
  data: Result<LegendItem[]> | undefined;
  isPending: boolean;
  isError: boolean;
  hideMarkers: { [key: string]: boolean };
  setHideMarkers: (hideMarkers: { [key: string]: boolean }) => void;
};
export default function MapSidebar({ mapZoom, map, data, isPending, isError, baseMap, setBaseMap, hideMarkers, setHideMarkers }: MapSidebarProps) {
  const panelGroup = useId();
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    // Stop native events before they reach Leaflet's map container.
    L.DomEvent.disableClickPropagation(sidebar);
    L.DomEvent.disableScrollPropagation(sidebar);
    return () => {
      L.DomEvent.off(sidebar, "mousedown touchstart dblclick contextmenu", L.DomEvent.stopPropagation);
      L.DomEvent.off(sidebar, "wheel", L.DomEvent.stopPropagation);
      delete (sidebar as HTMLElement & { _leaflet_disable_click?: boolean })._leaflet_disable_click;
    };
  }, []);

  const visibleItems = (data?.data ?? []).filter(
    (item) => mapZoom >= item.minZoom,
  );

  const buttonClass =
    "flex size-10 shrink-0 cursor-pointer items-center justify-center " +
    "rounded-lg text-gray-700 hover:bg-gray-100";

  return (
    <aside
      ref={sidebarRef}
      className="absolute left-3 top-3 z-1000 rounded-xl bg-white p-1 shadow-lg"
      onPointerDown={(event) => event.stopPropagation()}
      onDoubleClick={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
      onWheel={(event) => event.stopPropagation()}
    >
      <details name={panelGroup}>
        <summary
          aria-label="Chú thích"
          title="Chú thích"
          className={`${buttonClass} list-none [&::-webkit-details-marker]:hidden`}
        >
          <Info size={20} />
        </summary>

        <div className="absolute left-full top-0 ml-2 w-60 rounded-xl bg-white p-4 shadow-lg">
          <h3 className="mb-3 text-sm font-semibold">Chú thích</h3>

          {isPending ? (
            <p className="text-sm text-gray-500">Đang tải chú thích...</p>
          ) : isError ? (
            <p className="text-sm text-red-500">Không tải được chú thích.</p>
          ) : visibleItems.length === 0 ? (
            <p className="text-sm text-gray-500">
              Chưa có chú thích ở mức zoom hiện tại.
            </p>
          ) : (
            <ul className="space-y-3">
              {visibleItems.map((item) => (
                <li key={item.name} className="flex items-center gap-3 text-sm">
                  <img
                     src={`/iconmap/${item.icon}`}
                    alt=""
                    className="size-6 shrink-0 object-contain"
                  />
                  <span className="flex items-center gap-2">{item.name} 
                    <b className="cursor-pointer" onClick={() => setHideMarkers({ ...hideMarkers, [item.legendID]: !hideMarkers[item.legendID] })}>{hideMarkers[item.legendID] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </b>
                      </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>

      <details name={panelGroup}>
        <summary
          aria-label="Bản đồ nền"
          title="Bản đồ nền"
          className={`${buttonClass} list-none [&::-webkit-details-marker]:hidden`}
        >
          <Map size={20} />
        </summary>

        <div className="absolute left-full top-0 ml-2 w-60 rounded-xl bg-white p-4 shadow-lg">
          <h3 className="mb-3 text-sm font-semibold">Bản đồ nền</h3>
          <BaseMap baseMap={baseMap} setBaseMap={setBaseMap} />
        </div>
      </details>

      <details name={panelGroup}>
        <summary
          aria-label="Thống kê"
          title="Thống kê"
          className={buttonClass + " list-none [&::-webkit-details-marker]:hidden"}
        >
          <ChartColumn size={20} />
        </summary>
        <div className="absolute left-full top-0 ml-2 w-60 max-h-[60vh] overflow-y-auto rounded-xl bg-white p-4 shadow-lg">
          <section className="border-b border-gray-200 pb-4">
            <h3 className="mb-3 text-sm font-semibold">Thống kê đồng hồ</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div>thống kê a</div>
              <div>thống kê b</div>
            </div>
          </section>
          <section className="pt-4">
            <h3 className="mb-3 text-sm font-semibold">Thống kê kỳ ghi thu</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div>thống kê a</div>
              <div>thống kê b</div>
            </div>
          </section>
        </div>
      </details>

      <button
        type="button"
        aria-label="Phóng to"
        title="Phóng to"
        className={buttonClass}
        onClick={() => map.zoomIn()}
      >
        <Plus size={20} />
      </button>

      <button
        type="button"
        aria-label="Thu nhỏ"
        title="Thu nhỏ"
        className={buttonClass}
        onClick={() => map.zoomOut()}
      >
        <Minus size={20} />
      </button>
    </aside>
  );
}
