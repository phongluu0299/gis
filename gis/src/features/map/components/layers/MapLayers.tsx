import { appDate } from "@/lib/date-time";
import { useState } from "react";
import RanhGioiLayer from "./RanhGioiLayer";
import PineLineLayer from "./PipeLineLayer";
import WaterSupplyStationLayer from "./WaterSupplyStationLayer";
import MapSidebar from "../MapSidebar";
import type { BaseMapProps } from "../BaseMap";
import type { Info } from "../../types/map.types";
import MapInFo from "../MapInFo";
import { useMap, useMapEvents } from "react-leaflet";
import { useQuery } from "@tanstack/react-query";
import { mapService } from "../../services/map.service";
import WaterMeterLayer from "./WaterMeterLayer";
import MapMonthSearch from "../MapMonthSearch";
import BillingPeriodLayer from "./BillingPeriodLayer";

const ShowLayers= {
    "RanhGioiLayer": 1,
    "WaterMeterLayer": 2,
    "WaterSupplyStationLayer": 3,
    "BillingPeriodLayer": 4,
    "PineLineLayer": 5,
}
const currentMonth = appDate().format("YYYY-MM");

type HideMarkers = {
  [key: number]: boolean;
};

const checkLayerVisibility = (legendID: number, mapZoom: number, hideMarkers: HideMarkers, data: any) => {
  const minZoom = data?.data.find((item: any) => item.legendID === legendID)?.minZoom ?? 1;
  return mapZoom >= minZoom && !hideMarkers[legendID];
};

const MapLayers = ({ baseMap, setBaseMap }: BaseMapProps) => {
  const [infoData, setInfoData] = useState<Info[] | null>(null);
  const map = useMap();
  const [mapZoom, setMapZoom] = useState(() => map.getZoom());
  const [mapBounds, setMapBounds] = useState(() => map.getBounds());

  const [period, setPeriod] = useState(() => { return currentMonth;  }); 
  const [hideMarkers, setHideMarkers] = useState<HideMarkers>({});
  console.log({hideMarkers});
const { data, isPending, isError } = useQuery({
    queryKey: ["map", "legend"],
    queryFn: mapService.getAllLegend,
    staleTime: 60 * 60 * 1000,
  });


  useMapEvents({
    zoomend: () => {
      setMapZoom(map.getZoom());
      setMapBounds(map.getBounds());
    },
    moveend: () => {
      setMapBounds(map.getBounds());
    }
  });
  return (
    <>
      {checkLayerVisibility(ShowLayers["RanhGioiLayer"], mapZoom, hideMarkers, data) && <RanhGioiLayer setInfoData={setInfoData} />} {/* Layer ranh giới */}

      {checkLayerVisibility(ShowLayers["PineLineLayer"], mapZoom, hideMarkers, data) && <PineLineLayer setInfoData={setInfoData} />} {/* Layer đường ống */}

      {checkLayerVisibility(ShowLayers["WaterSupplyStationLayer"], mapZoom, hideMarkers, data) && <WaterSupplyStationLayer setInfoData={setInfoData} />}    {/* Layer trạm cấp nước */}

      {checkLayerVisibility(ShowLayers["WaterMeterLayer"], mapZoom, hideMarkers, data) && <WaterMeterLayer mapBounds={mapBounds} />}    {/* Layer đồng hồ nước */}

      {checkLayerVisibility(ShowLayers["BillingPeriodLayer"], mapZoom, hideMarkers, data) && <BillingPeriodLayer key={period} period={period} mapBounds={mapBounds} />}
      <MapSidebar mapZoom={mapZoom} map={map} data={data} isPending={isPending} isError={isError} baseMap={baseMap} setBaseMap={setBaseMap} hideMarkers={hideMarkers} setHideMarkers={setHideMarkers} />
      <MapInFo infoData={infoData} setInfoData={setInfoData} /> {/* Thông tin chi tiết */}
      <MapMonthSearch period={period} setPeriod={setPeriod} />
    </>
  );
};

export default MapLayers;
