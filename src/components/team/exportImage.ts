/**
 * Renders a team table as a PNG (data URL). Elements with the "no-export" class (handles, delete buttons) are excluded from the image.
 */
import { toCanvas } from "html-to-image";

export async function renderImage(table: HTMLTableElement): Promise<string> {
  // High resolution screens (125%/150% scaling) cause the bottom border to be rounded to device pixels, making each row slightly taller in the screenshot than on the page.
  // Last row might get cut off, so we add extra height for each row and trim the bottom later.
  const canvas = await toCanvas(table, {
    backgroundColor: "#fff",
    height: table.offsetHeight + table.rows.length,
    style: { height: "auto" },
    filter: (n) => !(n instanceof HTMLElement && n.classList.contains("no-export")),
  });
  return trimBottom(canvas).toDataURL("image/png");
}

/** Trims the blank (white) rows at the bottom of the canvas. */
function trimBottom(c: HTMLCanvasElement): HTMLCanvasElement {
  const { data } = c.getContext("2d")!.getImageData(0, 0, c.width, c.height);
  const blank = (y: number) => {
    for (let i = y * c.width * 4; i < (y + 1) * c.width * 4; i += 4)
      if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) return false;
    return true;
  };
  let h = c.height;
  while (h > 1 && blank(h - 1)) h--;
  const out = document.createElement("canvas");
  out.width = c.width;
  out.height = h;
  out.getContext("2d")!.drawImage(c, 0, 0);
  return out;
}
