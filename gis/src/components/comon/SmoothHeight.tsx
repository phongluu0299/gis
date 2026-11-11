import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export function SmoothHeight({ children }: { children: ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const updateHeight = () => {
      setHeight(content.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="overflow-hidden transition-[height] ease-out motion-reduce:transition-none"
      style={{ height: height ?? "auto", overflow: "hidden",
    transition: "height 300ms ease", }}
    >
      <div ref={contentRef} className="flow-root">
        {children}
      </div>
    </div>
  );
}