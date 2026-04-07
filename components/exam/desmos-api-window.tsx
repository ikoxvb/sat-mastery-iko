"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { Move, X } from "lucide-react";

declare global {
  interface Window {
    Desmos?: {
      GraphingCalculator: (
        element: HTMLElement,
        options?: Record<string, unknown>,
      ) => {
        destroy: () => void;
        resize: () => void;
      };
    };
  }
}

export function DesmosApiWindow({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const calculatorRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<{ destroy: () => void; resize: () => void } | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [position, setPosition] = useState({ x: 120, y: 120 });
  const drag = useRef({ active: false, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    if (!open || !loaded || !calculatorRef.current || !window.Desmos) {
      return;
    }

    if (instanceRef.current) {
      instanceRef.current.resize();
      return;
    }

    instanceRef.current = window.Desmos.GraphingCalculator(calculatorRef.current, {
      expressions: true,
      keypad: true,
      settingsMenu: true,
      expressionsCollapsed: false,
      border: false,
    });

    return () => {
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [loaded, open]);

  useEffect(() => {
    if (!open) return;

    const move = (event: MouseEvent) => {
      if (!drag.current.active) return;
      setPosition({ x: event.clientX - drag.current.offsetX, y: event.clientY - drag.current.offsetY });
    };
    const up = () => {
      drag.current.active = false;
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [open]);

  return (
    <>
      <Script
        src={`https://www.desmos.com/api/v1.11/calculator.js?apiKey=${process.env.NEXT_PUBLIC_DESMOS_API_KEY ?? "dcb31709b452b1cf9dc26972add0fda6"}`}
        strategy="afterInteractive"
        onLoad={() => setLoaded(true)}
      />

      {open && (
        <div
          className="fixed z-50 h-[420px] min-h-[280px] min-w-[340px] resize overflow-auto rounded-[1.75rem] border border-slate-300 bg-white shadow-2xl"
          style={{ left: position.x, top: position.y, width: 560, resize: "both" as const }}
        >
          <div
            onMouseDown={(event) => {
              drag.current = {
                active: true,
                offsetX: event.clientX - position.x,
                offsetY: event.clientY - position.y,
              };
            }}
            className="flex cursor-move items-center justify-between rounded-t-[1.75rem] bg-slate-950 px-4 py-3 text-white"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Move className="h-4 w-4" />
              Desmos Graphing Calculator
            </div>
            <button
              onClick={onClose}
              className="rounded-xl bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={calculatorRef} className="h-[calc(100%-56px)] w-full rounded-b-[1.75rem]" />
        </div>
      )}
    </>
  );
}
