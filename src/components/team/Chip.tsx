import { Draggable } from "./dnd";
import type { Drag, Kind } from "./rules";

function Avatar({ src, size }: { src?: string; size: number }) {
  return (
    src && (
      <img
        className="block shrink-0 rounded-md bg-brand-gray object-cover"
        src={src}
        alt=""
        width={size}
        height={size}
        draggable={false}
      />
    )
  );
}

// Tailwind could only parse a complete class name, not this one `border-kind-${kind}`
const COLOR_CLASSES: Record<Kind, string> = {
  character:
    "border-kind-character/55 bg-kind-character/8 hover:bg-kind-character/22",
  class: "border-kind-class/55 bg-kind-class/8 hover:bg-kind-class/22",
  emblem: "border-kind-emblem/55 bg-kind-emblem/8 hover:bg-kind-emblem/22",
  weapon: "border-kind-weapon/55 bg-kind-weapon/8 hover:bg-kind-weapon/22",
  engrave: "border-kind-weapon/55 bg-kind-weapon/22 hover:bg-kind-weapon/40",
  row: "",
};

/**
 * A draggable capsule.
 * For character, class, emblem, weapon, and engrave types. label is optional, defaults to d.value
 */

export function Chip({
  d,
  img,
  label,
}: {
  d: Drag;
  img?: string;
  label?: string;
}) {
  return (
    <Draggable
      d={d}
      className={`inline-flex max-w-full items-center gap-1 py-px pr-2 pl-px align-middle rounded-md border text-base whitespace-nowrap ${COLOR_CLASSES[d.kind]}`}
    >
      <Avatar src={img} size={22} />
      {label ?? d.value}
    </Draggable>
  );
}
