import { useEffect, useRef, useState } from "react";
import { Move, X } from "lucide-react";
import { Button } from "./ui";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function DesmosModal({ open, onClose }: Props) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const dragHandleRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: 120, y: 120 });
  const dragRef = useRef({ active: false, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!dragRef.current.active) {
        return;
      }

      setPosition({
        x: event.clientX - dragRef.current.offsetX,
        y: event.clientY - dragRef.current.offsetY,
      });
    };

    const handleMouseUp = () => {
      dragRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      ref={modalRef}
      className="fixed z-50 h-[420px] min-h-[280px] min-w-[320px] resize overflow-auto rounded-[1.75rem] border border-slate-300 bg-white shadow-2xl"
      style={{ left: position.x, top: position.y, width: 520 }}
    >
      <div
        ref={dragHandleRef}
        onMouseDown={(event) => {
          const rect = modalRef.current?.getBoundingClientRect();
          dragRef.current = {
            active: true,
            offsetX: rect ? event.clientX - rect.left : 0,
            offsetY: rect ? event.clientY - rect.top : 0,
          };
        }}
        className="flex cursor-move items-center justify-between rounded-t-[1.75rem] bg-slate-950 px-4 py-3 text-white"
      >
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Move className="h-4 w-4" />
          Desmos Graphing Calculator
        </div>
        <Button onClick={onClose} className="rounded-xl bg-white/10 px-3 py-2 text-xs hover:bg-white/20">
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="h-[calc(100%-56px)]">
        <iframe
          title="Desmos Graphing Calculator"
          src="https://www.desmos.com/calculator"
          className="h-full w-full rounded-b-[1.75rem]"
        />
      </div>
    </div>
  );
}
