/** Save the team lineup to localStorage and encode it in share links (#s=). */
import type { Row } from "./rules";

const KEY = "team-planner";

/** Links use indexes instead of names; pass in each list in CSV row order. */
export type Dict = { chars: string[]; classes: string[]; emblems: string[] };

/** A locally saved team lineup. */
export function load(ids: Set<string>): Row[] {
  try {
    return normalize(JSON.parse(localStorage.getItem(KEY) ?? "[]"), ids);
  } catch {
    return [];
  }
}

export function save(rows: Row[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(rows));
  } catch {}
}

/**
 * Share links store each row as [character, role, class, [emblems...], [engraves...]].
 * Character, class, emblem, and engraving values are CSV indexes (-1 = empty).
 * The data is serialized as JSON, compressed with the browser's built-in deflate, then encoded as URL-safe base64.
 * Note: Indexes depend on CSV row order. Appending rows does not affect existing links, but inserting or reordering rows can
 * shift indexes and break them. For stable links, add short-code columns to the CSV.
 */
export async function shareLink(rows: Row[], d: Dict) {
  const packed = rows.map((r) => [
    d.chars.indexOf(r.id),
    r.role,
    d.classes.indexOf(r.cls),
    r.emblems.map((e) => d.emblems.indexOf(e)),
    r.weapons.map((w) => d.emblems.indexOf(w.engrave)),
  ]);
  return `${location.origin}${location.pathname}#s=${await zip(JSON.stringify(packed))}`;
}

/** Read the lineup from the link (return null if absent), then remove the hash so refreshes won't overwrite local changes. */
export async function loadLink(d: Dict): Promise<Row[] | null> {
  const hash = location.hash;
  if (!hash.startsWith("#s=")) return null;
  history.replaceState(null, "", location.pathname);
  try {
    const packed: unknown = JSON.parse(await unzip(hash.slice(3)));
    if (!Array.isArray(packed)) return null;
    const rows = packed.map((a: any) => ({
      id: d.chars[a?.[0]] ?? "",
      role: a?.[1],
      cls: d.classes[a?.[2]] ?? "",
      emblems: Array.isArray(a?.[3]) ? a[3].map((i: number) => d.emblems[i]) : [],
      weapons: Array.isArray(a?.[4]) ? a[4].map((i: number) => ({ engrave: d.emblems[i] ?? "" })) : [],
    }));
    return normalize(rows, new Set(d.chars));
  } catch {
    return null;
  }
}

/** Normalize data from shared links or older versions: discard unknown or duplicate characters and clear fields with invalid types. */
function normalize(rows: unknown, ids: Set<string>): Row[] {
  if (!Array.isArray(rows)) return [];
  const strs = (a: unknown) => (Array.isArray(a) ? a.filter((x) => typeof x === "string") : []);
  return rows
    .filter((r, i) => r?.id === "" || (ids.has(r?.id) && rows.findIndex((x) => x?.id === r.id) === i))
    .map((r) => ({
      id: r.id,
      role: typeof r.role === "string" ? r.role : "",
      cls: typeof r.cls === "string" ? r.cls : "",
      emblems: strs(r.emblems),
      weapons: (Array.isArray(r.weapons) ? r.weapons : []).map((w: any) => ({
        engrave: typeof w?.engrave === "string" ? w.engrave : "",
      })),
    }));
}

const pipe = (data: BlobPart, stream: CompressionStream | DecompressionStream) =>
  new Response(new Blob([data]).stream().pipeThrough(stream));

async function zip(text: string) {
  const bytes = new Uint8Array(await pipe(text, new CompressionStream("deflate-raw")).arrayBuffer());
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function unzip(b64: string) {
  const bytes = Uint8Array.from(atob(b64.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  return pipe(bytes, new DecompressionStream("deflate-raw")).text();
}
