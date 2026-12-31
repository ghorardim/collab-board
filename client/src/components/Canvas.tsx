import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect } from "react-konva";
import type Konva from "konva";
import type { Element } from "../types";

export default function Canvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [elements, setElements] = useState<Element[]>([]);
  const [drawing, setDrawing] = useState<Element | null>(null);

  // কনটেইনারের আকার ট্র্যাক করা (resize-এ ঠিক থাকতে)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      setSize({ width: el.clientWidth, height: el.clientHeight });
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function handleMouseDown(e: Konva.KonvaEventObject<MouseEvent>) {
    const stage = e.target.getStage();
    if (!stage) return;
    const pos = stage.getPointerPosition();
    if (!pos) return;

    setDrawing({
      id: crypto.randomUUID(),
      type: "rect",
      x: pos.x,
      y: pos.y,
      width: 0,
      height: 0,
      color: "#3b82f6",
    });
  }

  function handleMouseMove(e: Konva.KonvaEventObject<MouseEvent>) {
    if (!drawing) return;
    const stage = e.target.getStage();
    if (!stage) return;
    const pos = stage.getPointerPosition();
    if (!pos) return;

    setDrawing({
      ...drawing,
      x: Math.min(drawing.x, pos.x),
      y: Math.min(drawing.y, pos.y),
      width: Math.abs(pos.x - drawing.x),
      height: Math.abs(pos.y - drawing.y),
    });
  }

  function handleMouseUp() {
    if (!drawing) return;
    if (drawing.width > 2 && drawing.height > 2) {
      setElements((prev) => [...prev, drawing]);
    }
    setDrawing(null);
  }

  return (
    <div ref={containerRef} className="flex-1 relative overflow-hidden">
      {size.width > 0 && size.height > 0 && (
        <Stage
          width={size.width}
          height={size.height}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <Layer>
            {elements.map((el) => (
              <Rect
                key={el.id}
                x={el.x}
                y={el.y}
                width={el.width}
                height={el.height}
                fill={el.color}
                opacity={0.7}
              />
            ))}
            {drawing && (
              <Rect
                x={drawing.x}
                y={drawing.y}
                width={drawing.width}
                height={drawing.height}
                fill={drawing.color}
                opacity={0.4}
                stroke={drawing.color}
                strokeWidth={2}
              />
            )}
          </Layer>
        </Stage>
      )}
    </div>
  );
}