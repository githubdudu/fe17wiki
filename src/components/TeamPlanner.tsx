/**
 * Team planner: use the "+" below the table to add an empty row; dragging is for filling the table:
 * Drag items from the Character / Class / Emblem / Weapon / Engraving tabs into the matching column; drag engravings into weapon slots.
 * Table items can also be dragged to the same column in another row to move them (characters swap rows), or back to the pool below to clear them.
 * Drag the handle at the start of a row to sort it; use × to delete a row.
 * Characters, emblems, and engravings can each be used only once per team and are hidden from the pool when used; classes can be repeated.
 * State is saved in localStorage; shared team data is compressed into the #s= URL fragment (see ./team/storage.ts).
 *
 * Drag-and-drop uses @dnd-kit/core (mouse and touch with long press). This file handles the interface; supporting logic is in ./team/:
 * rules.ts (data and drag-and-drop rules), dnd.tsx (dnd-kit wiring), storage.ts (saving and share links), exportImage.ts (image export).
 */
import { useEffect, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  EMPTY,
  accepts,
  drop,
  type Drag,
  type Row,
  type Tab,
  type Target,
} from "./team/rules";
import { Ghost, collision, zoneId } from "./team/dnd";
import { load, loadLink, save, type Dict } from "./team/storage";
import { TeamToolbar } from "./team/TeamToolbar";
import { Pool } from "./team/Pool";
import { DragGhost, TeamTable } from "./team/TeamTable";
import type { Character, Named } from "./team/types";

export default function TeamPlanner({
  characters,
  classes,
  emblems,
}: {
  characters: Character[];
  classes: Named[];
  emblems: Named[];
}) {
  const byId = new Map(characters.map((c) => [c.id, c]));
  const classImg = new Map(classes.map((c) => [c.name, c.img]));
  const emblemImg = new Map(emblems.map((e) => [e.name, e.img]));
  const [rows, setRows] = useState<Row[]>(() => load(new Set(byId.keys())));
  // Track the dragged item and current target; when dragging a row, also record column widths so the overlay keeps the original layout.
  const [dnd, setDnd] = useState<{
    drag: Drag;
    over: string;
    widths?: number[];
  } | null>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  // Start a mouse drag after 5px of movement so clicks still work; start a touch drag after a 200ms long press without interfering with scrolling.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
  );

  useEffect(() => save(rows), [rows]);
  // Indices in share links correspond to ids and names in CSV row order.
  const dict: Dict = {
    chars: characters.map((c) => c.id),
    classes: classes.map((c) => c.name),
    emblems: emblems.map((e) => e.name),
  };
  // When opening a share link, decompress it asynchronously: show locally saved data first, then replace it with the linked team when ready.
  useEffect(() => {
    loadLink(dict).then((r) => r && setRows(r));
  }, []);

  const DROP_HINT_STYLE: Record<string, string> = {
    "character-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-character/55 bg-kind-character/8",
    "character-drop-over":
      "outline-2 outline-kind-character bg-kind-character/22",
    "class-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-class/55 bg-kind-class/8",
    "class-drop-over": "outline-2 outline-kind-class bg-kind-class/22",
    "emblem-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-emblem/55 bg-kind-emblem/8",
    "emblem-drop-over": "outline-2 outline-kind-emblem bg-kind-emblem/22",
    "weapon-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-weapon/55 bg-kind-weapon/8",
    "weapon-drop-over": "outline-2 outline-kind-weapon bg-kind-weapon/22",
    "engrave-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-engrave/55 bg-kind-engrave/8",
    "engrave-drop-over": "outline-2 outline-kind-engrave bg-kind-engrave/22",
    "row-drop-can":
      "outline-2 -outline-offset-2 outline-dashed outline-kind-row/55 bg-kind-row/8",
    "row-drop-over": "outline-2 outline-kind-row bg-kind-row/22",
  };
  /** Highlight drop targets: can-drop means the item can be placed there; over means the pointer is over the target. */
  const hint = (t: Target) => {
    if (!dnd || !accepts(dnd.drag, t)) return "";
    const can_drop = dnd.over === zoneId(t) ? "drop-over" : "drop-can";

    const drop_hint_style_key = `${dnd.drag.kind}-${can_drop}`;
    return DROP_HINT_STYLE[drop_hint_style_key] ?? "";
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collision}
      onDragStart={({ active }) => {
        const drag = active.data.current as Drag;
        const tr =
          drag.kind === "row"
            ? tableRef.current?.tBodies[0].rows[drag.row!]
            : undefined;
        setDnd({
          drag,
          over: "",
          widths: tr && [...tr.cells].map((td) => td.offsetWidth),
        });
      }}
      onDragOver={({ over }) =>
        setDnd((s) => s && { ...s, over: String(over?.id ?? "") })
      }
      onDragEnd={({ active, over }) => {
        if (over)
          setRows((rows) =>
            drop(rows, active.data.current as Drag, over.data.current!.target),
          );
        setDnd(null);
      }}
      onDragCancel={() => setDnd(null)}
    >
      <div data-description="Team Planner">
        <h1 className="my-4 text-2xl font-medium">阵容搭配</h1>
        <TeamToolbar
          rows={rows}
          dict={dict}
          tableRef={tableRef}
          onClear={() => setRows([])}
        />

        <TeamTable
          rows={rows}
          tableRef={tableRef}
          byId={byId}
          classImg={classImg}
          emblemImg={emblemImg}
          hint={hint}
          draggingRow={dnd?.drag.kind === "row" ? dnd.drag.row : undefined}
          onRowsChange={setRows}
        />

        <Pool
          characters={characters}
          classes={classes}
          emblems={emblems}
          rows={rows}
          hint={hint("pool")}
        />

        {/* The dragged item often disappears after dropping (for example, when leaving a tab or moving elsewhere), so disable the return animation. */}
        <DragOverlay dropAnimation={null}>
          {dnd && (
            <Ghost.Provider value={true}>
              <DragGhost
                drag={dnd.drag}
                widths={dnd.widths}
                rows={rows}
                byId={byId}
                classImg={classImg}
                emblemImg={emblemImg}
                hint={hint}
              />
            </Ghost.Provider>
          )}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
