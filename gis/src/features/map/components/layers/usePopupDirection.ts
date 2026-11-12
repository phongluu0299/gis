import { useLayoutEffect, type RefObject } from "react";
import { useMap } from "react-leaflet";
import type L from "leaflet";

/** Keep the popup on the roomier side of its active marker. */
export function usePopupDirection(
  popupRef: RefObject<L.Popup | null>,
  isOpen: boolean,
  latitude: number,
  longitude: number,
) {
  const map = useMap();

  useLayoutEffect(() => {
    const popup = popupRef.current;
    const element = popup?.getElement();
    if (!isOpen || !popup || !element) return;

    let frame = 0;
    const update = () => {
      // Do not size from the temporary loading text or from cached content.
      const width = Math.max(160, Math.min(400, map.getSize().x - 32));
      if (popup.options.minWidth !== width || popup.options.maxWidth !== width) {
        popup.options.minWidth = width;
        popup.options.maxWidth = width;
        popup.update();
      }
      const point = map.latLngToContainerPoint([latitude, longitude]);
      const above = point.y - 24;
      const below = map.getSize().y - point.y - 24;
      const body = element.querySelector<HTMLElement>('[data-slot="card-content"]');
      const fixedHeight = element.offsetHeight - (body?.offsetHeight ?? 0);
      const preferredBody = body ? Math.min(body.scrollHeight, 320, window.innerHeight * 0.45) : 0;
      const required = fixedHeight + preferredBody;
      const down = above < required && below > above;
      element.classList.toggle("map-popup-below", down);
      if (body) {
        const available = Math.max(48, (down ? below : above) - fixedHeight);
        const maxHeight = Math.min(320, window.innerHeight * 0.45, available);
        body.style.maxHeight = maxHeight + "px";
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    const content = element.querySelector('[data-slot="card-content"] > div');
    if (content) observer.observe(content);
    // Details and navigation can render after the popup has opened.
    const mutations = new MutationObserver(schedule);
    mutations.observe(element, { childList: true, subtree: true, characterData: true });
    map.on("move zoom resize", schedule);
    popup.on("contentupdate", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      map.off("move zoom resize", schedule);
      popup.off("contentupdate", schedule);
      element.classList.remove("map-popup-below");
    };
  }, [map, popupRef, isOpen, latitude, longitude]);
}
