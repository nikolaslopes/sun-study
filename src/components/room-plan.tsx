"use client";

import { useRef } from "react";

import { furniture, placeSpot, type Furniture } from "@/data/furniture";
import { room } from "@/data/room";
import { useI18n } from "@/i18n/provider";
import type { Opening, Vec } from "@/sun/geometry";

type RoomPlanProps = {
  opening: Opening;
  patch: Vec[];
  point: Vec;
  lit: boolean;
  onPoint: (point: Vec) => void;
};

function clampPoint(point: Vec): Vec {
  return placeSpot(point);
}

function openingSpan(opening: Opening): { start: number; end: number } {
  const length = opening.wall === "north" || opening.wall === "south" ? room.width : room.depth;
  const width = Math.min(opening.width, length);
  const start = (length - width) / 2;
  return { start, end: start + width };
}

function FurnitureMark({ item }: { item: Furniture }) {
  if (item.kind === "bed") {
    return (
      <g>
        <rect
          x={item.x}
          y={item.y}
          width={item.width}
          height={item.depth}
          fill="var(--color-linen)"
          stroke="var(--color-ink)"
          strokeWidth={0.02}
        />
        <rect
          x={item.x + 0.12}
          y={item.y + item.depth - 0.42}
          width={item.width - 0.24}
          height={0.28}
          fill="var(--color-pillow)"
        />
      </g>
    );
  }

  if (item.kind === "chair") {
    return (
      <g>
        <rect
          x={item.x}
          y={item.y}
          width={item.width}
          height={item.depth}
          fill="var(--color-wood)"
          stroke="var(--color-ink)"
          strokeWidth={0.02}
        />
        <rect
          x={item.x + 0.04}
          y={item.y}
          width={item.width - 0.08}
          height={0.08}
          fill="var(--color-wood-dark)"
        />
      </g>
    );
  }

  if (item.kind === "wardrobe" || item.kind === "shelf") {
    const fill = item.kind === "wardrobe" ? "var(--color-wood-dark)" : "var(--color-wood)";
    return (
      <g>
        <rect
          x={item.x}
          y={item.y}
          width={item.width}
          height={item.depth}
          fill={fill}
          stroke="var(--color-ink)"
          strokeWidth={0.02}
        />
        {item.kind === "wardrobe" ? (
          <line
            x1={item.x + item.width / 2}
            y1={item.y + 0.08}
            x2={item.x + item.width / 2}
            y2={item.y + item.depth - 0.08}
            stroke="var(--color-ink)"
            strokeWidth={0.015}
          />
        ) : (
          [0.3, 0.6, 0.9].map((offset) => (
            <line
              key={offset}
              x1={item.x + 0.04}
              y1={item.y + offset}
              x2={item.x + item.width - 0.04}
              y2={item.y + offset}
              stroke="var(--color-ink)"
              strokeWidth={0.012}
            />
          ))
        )}
      </g>
    );
  }

  return (
    <rect
      x={item.x}
      y={item.y}
      width={item.width}
      height={item.depth}
      fill="var(--color-wood)"
      stroke="var(--color-ink)"
      strokeWidth={0.02}
    />
  );
}

export function RoomPlan({ opening, patch, point, lit, onPoint }: RoomPlanProps) {
  const { messages } = useI18n();
  const svgRef = useRef<SVGSVGElement>(null);
  const { start, end } = openingSpan(opening);
  const padX = 0.55;
  const padY = 0.62;

  function pointFromEvent(event: React.PointerEvent<SVGElement>): Vec | null {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return null;
    const cursor = svg.createSVGPoint();
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    const local = cursor.matrixTransform(matrix.inverse());
    return clampPoint({ x: local.x, y: local.y });
  }

  function movePoint(event: React.PointerEvent<SVGElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const next = pointFromEvent(event);
    if (next) onPoint(next);
  }

  const polygon = patch.map((corner) => `${corner.x},${corner.y}`).join(" ");

  return (
    <svg
      ref={svgRef}
      viewBox={`${-padX} ${-padY} ${room.width + padX * 2} ${room.depth + padY * 2}`}
      className="h-full max-h-full w-full touch-none select-none"
      role="img"
      aria-label={messages.floorPlan}
    >
      <rect x={0} y={0} width={room.width} height={room.depth} fill="var(--color-floor)" />

      {Array.from({ length: room.width - 1 }, (_, index) => index + 1).map((x) => (
        <line
          key={`x-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={room.depth}
          stroke="var(--color-line)"
          strokeWidth={0.012}
        />
      ))}
      {Array.from({ length: room.depth - 1 }, (_, index) => index + 1).map((y) => (
        <line
          key={`y-${y}`}
          x1={0}
          y1={y}
          x2={room.width}
          y2={y}
          stroke="var(--color-line)"
          strokeWidth={0.012}
        />
      ))}

      {patch.length >= 3 ? (
        <polygon points={polygon} fill="var(--color-sun)" fillOpacity={0.78} />
      ) : null}

      {furniture.map((item) => (
        <FurnitureMark key={item.id} item={item} />
      ))}

      <g stroke="var(--color-ink)" strokeWidth={0.055} fill="none">
        {opening.wall === "north" ? (
          <>
            <line x1={0} y1={0} x2={start} y2={0} />
            <line x1={end} y1={0} x2={room.width} y2={0} />
          </>
        ) : (
          <line x1={0} y1={0} x2={room.width} y2={0} />
        )}
        {opening.wall === "south" ? (
          <>
            <line x1={0} y1={room.depth} x2={start} y2={room.depth} />
            <line x1={end} y1={room.depth} x2={room.width} y2={room.depth} />
          </>
        ) : (
          <line x1={0} y1={room.depth} x2={room.width} y2={room.depth} />
        )}
        {opening.wall === "west" ? (
          <>
            <line x1={0} y1={0} x2={0} y2={start} />
            <line x1={0} y1={end} x2={0} y2={room.depth} />
          </>
        ) : (
          <line x1={0} y1={0} x2={0} y2={room.depth} />
        )}
        {opening.wall === "east" ? (
          <>
            <line x1={room.width} y1={0} x2={room.width} y2={start} />
            <line x1={room.width} y1={end} x2={room.width} y2={room.depth} />
          </>
        ) : (
          <line x1={room.width} y1={0} x2={room.width} y2={room.depth} />
        )}
      </g>

      {opening.wall === "north" || opening.wall === "south" ? (
        <rect
          x={start}
          y={opening.wall === "north" ? -0.05 : room.depth - 0.05}
          width={end - start}
          height={0.1}
          fill="var(--color-glass)"
        />
      ) : (
        <rect
          x={opening.wall === "west" ? -0.05 : room.width - 0.05}
          y={start}
          width={0.1}
          height={end - start}
          fill="var(--color-glass)"
        />
      )}

      <text
        x={room.width / 2}
        y={-0.28}
        textAnchor="middle"
        fill="var(--color-muted)"
        fontSize={0.22}
      >
        {messages.northMark}
      </text>

      <g
        tabIndex={0}
        role="button"
        aria-label={messages.spotControl}
        className="cursor-grab outline-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const next = pointFromEvent(event);
          if (next) onPoint(next);
        }}
        onPointerMove={movePoint}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 0.5 : 0.1;
          const delta = {
            ArrowLeft: { x: -step, y: 0 },
            ArrowRight: { x: step, y: 0 },
            ArrowUp: { x: 0, y: -step },
            ArrowDown: { x: 0, y: step },
          }[event.key];
          if (!delta) return;
          event.preventDefault();
          onPoint(clampPoint({ x: point.x + delta.x, y: point.y + delta.y }));
        }}
      >
        <circle cx={point.x} cy={point.y} r={0.32} fill="transparent" />
        <circle
          cx={point.x}
          cy={point.y}
          r={0.11}
          fill={lit ? "var(--color-spot)" : "var(--color-floor)"}
          stroke="var(--color-spot)"
          strokeWidth={0.035}
        />
      </g>
    </svg>
  );
}
