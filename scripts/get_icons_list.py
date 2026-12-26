#!/usr/bin/env python3
"""Download item icons from a Serenes Forest Engage weapons/items page."""

from __future__ import annotations

import argparse
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen


DEFAULT_URL = "https://serenesforest.net/engage/weapons-items/swords/"
DEFAULT_OUTPUT_DIR = Path("src/assets/items/")
USER_AGENT = "fe17wiki-icon-downloader/1.0"


class TableImageParser(HTMLParser):
    """Collect image URLs and alt text from images inside HTML tables."""

    def __init__(self) -> None:
        super().__init__()
        self.table_depth = 0
        self.images: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag == "table":
            self.table_depth += 1
        elif tag == "img" and self.table_depth:
            source = (
                attributes.get("src")
                or attributes.get("data-src")
                or attributes.get("data-lazy-src")
            )
            if source:
                self.images.append((source, attributes.get("alt", "") or ""))

    def handle_endtag(self, tag: str) -> None:
        if tag == "table":
            self.table_depth = max(0, self.table_depth - 1)


def fetch_page(url: str) -> str:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=30) as response:
        charset = response.headers.get_content_charset() or "utf-8"
        return response.read().decode(charset, errors="replace")


def safe_filename(text: str, fallback: str) -> str:
    name = re.sub(r"[^\w\s-]", "", text, flags=re.UNICODE)
    name = re.sub(r"[-\s]+", "-", name).strip("-_")
    return name or fallback


def extension_for_url(url: str) -> str:
    suffix = Path(urlparse(url).path).suffix.lower()
    return suffix if suffix in {".png", ".jpg", ".jpeg", ".gif", ".webp"} else ".png"


def find_images(page_url: str, html: str) -> list[tuple[str, str]]:
    parser = TableImageParser()
    parser.feed(html)

    found: list[tuple[str, str]] = []
    for source, alt in parser.images:
        image_url = urljoin(page_url, source)
        found.append((image_url, alt))
    return found


def download_image(url: str, destination: Path) -> None:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=30) as response:
        destination.write_bytes(response.read())


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default=DEFAULT_URL, help="Page containing the icons")

    parser.add_argument(
        "--csv",
        type=str,
        default="a",
        help="append or write mode for the CSV list file (default: a)",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    images = find_images(args.url, fetch_page(args.url))
    if not images:
        raise RuntimeError("No table images were found on the page")

    with open("scripts/Icon_list.csv", args.csv, encoding="utf-8-sig") as f:
        f.write("url, alt\n") # keep this as separator
        for url, alt in images:
            f.write(f"{url},{alt}\n")

    print(f"{"write" if args.csv=="w" else "append"} {len(images)} icons url to csv list")

if __name__ == "__main__":
    main()
