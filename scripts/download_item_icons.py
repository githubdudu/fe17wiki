#!/usr/bin/env python3
"""Download item icons listed in scripts/items.csv."""

from __future__ import annotations

import argparse
import csv
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen


DEFAULT_CSV = Path("scripts/items.csv")
DEFAULT_OUTPUT_DIR = Path("src/assets/items")
DEFAULT_BASE_URL = "https://serenesforest.net/wp-content/uploads"
DEFAULT_MONTHS = ("2023/01", "2023/03")
USER_AGENT = "fe17wiki-item-icon-downloader/1.0"


def read_icon_names(csv_path: Path) -> list[str]:
    with csv_path.open(newline="", encoding="utf-8-sig") as file:
        rows = csv.DictReader(file)
        icons = {row.get("icon", "").strip() for row in rows}
    return sorted(icon for icon in icons if icon)


def image_urls(icon: str, base_url: str, months: tuple[str, ...]) -> list[str]:
    encoded_icon = quote(icon, safe="")
    return [f"{base_url.rstrip('/')}/{month}/{encoded_icon}.png" for month in months]


def download(urls: list[str], destination: Path) -> str:
    last_error: Exception | None = None
    count = 0
    for url in urls:
        request = Request(url, headers={"User-Agent": USER_AGENT})
        try:
            with urlopen(request, timeout=30) as response:
                destination.write_bytes(response.read())
            return url
        except (HTTPError, URLError) as error:
            last_error = error

    assert last_error is not None
    raise last_error


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--csv", type=Path, default=DEFAULT_CSV)
    parser.add_argument("-o", "--output-dir", type=Path, default=DEFAULT_OUTPUT_DIR)
    parser.add_argument(
        "--base-url",
        default=DEFAULT_BASE_URL,
        help=f"Image host/path prefix (default: {DEFAULT_BASE_URL})",
    )
    parser.add_argument(
        "--month",
        action="append",
        dest="months",
        help="Upload month to try, in order; may be repeated",
    )
    parser.add_argument("--delay", type=float, default=0.25)
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    months = tuple(args.months or DEFAULT_MONTHS)
    icons = read_icon_names(args.csv)
    if not icons:
        raise ValueError(f"No non-empty Icon values found in {args.csv}")

    print(f"Found {len(icons)} unique icons")
    for icon in icons:
        destination = args.output_dir / f"{icon}.png"
        urls = image_urls(icon, args.base_url, months)
        if destination.exists():
            print(f"Skipping existing file: {destination}")
            continue
        if args.dry_run:
            print(f"Would download: {urls[0]} -> {destination}")
            continue

        try:
            selected_url = download(urls, destination)
            print(f"Downloaded: {selected_url} -> {destination}")
        except (HTTPError, URLError) as error:
            print(f"Failed: {icon}: {error}")
        time.sleep(max(0, args.delay))


if __name__ == "__main__":
    main()
