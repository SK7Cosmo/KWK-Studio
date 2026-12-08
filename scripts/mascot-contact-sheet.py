"""Arrange selected stills and motion samples into one labelled review image."""

from argparse import ArgumentParser
from math import ceil
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

parser = ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("stills", type=Path, nargs="+")
args = parser.parse_args()

tiles = []
for path in args.stills:
    with Image.open(path) as still:
        tiles.append((path.stem, ImageOps.contain(still.convert("RGB"), (480, 400))))

columns = min(3, len(tiles))
tile_width = max(tile.width for _, tile in tiles) + 12
tile_height = max(tile.height for _, tile in tiles) + 30
sheet = Image.new("RGB", (columns * tile_width, ceil(len(tiles) / columns) * tile_height), "#181a1d")
labels = ImageDraw.Draw(sheet)
for index, (name, tile) in enumerate(tiles):
    left, top = index % columns * tile_width, index // columns * tile_height
    sheet.paste(tile, (left + (tile_width - tile.width) // 2, top + 6))
    labels.text((left + 8, top + tile_height - 19), name, fill="#f4eee5")

args.output.parent.mkdir(parents=True, exist_ok=True)
sheet.save(args.output)
