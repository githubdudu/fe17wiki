/**
 * Team data and drag-and-drop rules (pure functions, no React dependency):
 * "accepts" checks whether an item can be dropped, "take" removes an item from the table,
 * and "drop" returns the updated team.
 */

// An empty id marks a row without a character; role is a manually entered position.
// Weapon data is not available yet, so weapon slots store only engravings.
export type Row = { id: string; role: string; cls: string; emblems: string[]; weapons: { engrave: string }[] };
export const EMPTY: Row = { id: "", role: "", cls: "", emblems: [], weapons: [] };

export type Tab = "character" | "class" | "emblem" | "weapon" | "engrave";
/** row means dragging the whole row by its handle; other kinds correspond to tabs. */
export type Kind = Tab | "row";
/** The item being dragged. row is its source table row index; slot is its weapon slot index. A weapon's value is its engraving. */
export type Drag = { kind: Kind; value: string; row?: number; slot?: number };
/**
 * Drop target: a cell in a row, a weapon slot (cell = engrave + slot),
 * a whole row (no cell, used only for row sorting), or a tab below the table (to clear the item).
 */
export type Target = { row: number; cell?: Tab; slot?: number } | "pool";

/** Check whether this target accepts the current drag. */
export function accepts(d: Drag, t: Target): boolean {
  if (t === "pool") return d.row !== undefined && d.kind !== "row"; // Drag a table item back to the pool to clear it; use × to delete a row.
  return t.cell === undefined ? d.kind === "row" : d.kind === t.cell; // Items can only be dropped into the matching column.
}

/** Remove the dragged item from the table; items dragged from below the table need no removal. */
export function take(rows: Row[], d: Drag): Row[] {
  if (d.row === undefined) return rows;
  const r = rows[d.row];
  switch (d.kind) {
    case "row":
      return rows.toSpliced(d.row, 1);
    case "character":
      return rows.with(d.row, { ...r, id: "" });
    case "class":
      return rows.with(d.row, { ...r, cls: "" });
    case "emblem":
      return rows.with(d.row, { ...r, emblems: r.emblems.filter((x) => x !== d.value) });
    case "weapon":
      return rows.with(d.row, { ...r, weapons: r.weapons.toSpliced(d.slot!, 1) });
    case "engrave":
      return rows.with(d.row, { ...r, weapons: r.weapons.with(d.slot!, { engrave: "" }) });
  }
}

/** Return the updated team after checking accepts; if a uniqueness rule is violated, return the original team. */
export function drop(rows: Row[], d: Drag, t: Target): Row[] {
  if (t === "pool") return take(rows, d);
  const at = t.row;

  if (d.kind === "row") return take(rows, d).toSpliced(at, 0, rows[d.row!]);
  // Dragging a character or class to another row swaps the two rows; dropping onto an empty row moves the item.
  if ((d.kind === "character" || d.kind === "class") && d.row !== undefined) {
    const f = d.kind === "character" ? "id" : "cls";
    return rows.with(d.row, { ...rows[d.row], [f]: rows[at][f] }).with(at, { ...rows[at], [f]: d.value });
  }
  // A character dragged from below the table fills or replaces the character in this row.
  if (d.kind === "character") return rows.some((r) => r.id === d.value) ? rows : rows.with(at, { ...rows[at], id: d.value });

  const base = take(rows, d); // A table item is moved; an item dragged from below the table needs no removal.
  if (d.kind === "emblem" && base.some((r) => r.emblems.includes(d.value))) return rows;
  if (d.kind === "engrave" && base.some((r) => r.weapons.some((w) => w.engrave === d.value))) return rows;
  const r = base[at];
  switch (d.kind) {
    case "class":
      return base.with(at, { ...r, cls: d.value });
    case "emblem":
      return base.with(at, { ...r, emblems: [...r.emblems, d.value] });
    case "weapon":
      return base.with(at, { ...r, weapons: [...r.weapons, { engrave: d.value }] });
    case "engrave": // accepts guarantees that the target is a weapon slot.
      return base.with(at, { ...r, weapons: r.weapons.with(t.slot!, { engrave: d.value }) });
  }
}
