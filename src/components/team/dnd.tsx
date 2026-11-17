/**
 * This file handles the components that interact with dnd-kit: draggable items (Draggable), drop zones (Zone), and collision detection.
 */
import { createContext, createElement, useContext, type ReactNode } from "react";
import { pointerWithin, useDraggable, useDroppable, type CollisionDetection } from "@dnd-kit/core";
import { accepts, type Drag, type Target } from "./rules";

const dragId = (d: Drag) => `${d.kind}:${d.value}:${d.row ?? ""}:${d.slot ?? ""}`;
export const zoneId = (t: Target) => (typeof t === "string" ? t : `${t.row}.${t.cell ?? ""}.${t.slot ?? ""}`);

/**
 * Collision detection: only considers the droppable targets that accept this drag, and finds the one under the pointer.
 */
export const collision: CollisionDetection = (args) => {
  const d = args.active.data.current as Drag;
  const droppableContainers = args.droppableContainers.filter((c) => accepts(d, c.data.current!.target));
  return pointerWithin({ ...args, droppableContainers });
};


/** 
 * When Ghost is true (in the drag preview), draggable items and drop zones only render their appearance and do not register with dnd-kit. 
 **/
export const Ghost = createContext(false);

type DraggableProps = { d: Drag; className: string; onClick?: () => void; label?: string; children: ReactNode };

export function Draggable(props: DraggableProps) {
  return useContext(Ghost) ? (
    <span className={`cursor-grab select-none touch-manipulation ${props.className}`}>{props.children}</span>
  ) : (
    <LiveDraggable {...props} />
  );
}
function LiveDraggable({ d, className, onClick, label, children }: DraggableProps) {
  const { setNodeRef, listeners, attributes, isDragging } = useDraggable({ id: dragId(d), data: d });
  return (
    <span
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`cursor-grab select-none touch-manipulation ${className} ${isDragging ? " opacity-40" : ""}`}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      {children}
    </span>
  );
}

type ZoneProps = { as: "tr" | "td" | "span" | "div"; t: Target; className: string; children: ReactNode };

export function Zone(props: ZoneProps) {
  return useContext(Ghost) ? createElement(props.as, { className: props.className }, props.children) : <LiveZone {...props} />;
}
function LiveZone({ as, t, className, children }: ZoneProps) {
  const { setNodeRef } = useDroppable({ id: zoneId(t), data: { target: t } });
  return createElement(as, { ref: setNodeRef, className }, children);
}
