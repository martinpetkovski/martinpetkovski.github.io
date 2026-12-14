#!/usr/bin/env python3
"""Rebuild hdr.svg, the mosaic that fades the header and the section bars to white.

The artwork is a grid of flat cells on whole pixels, so that it stays sharp
wherever it is drawn:

* The header is 80px tall and shows the file at its own size: 12 by 5 cells
  of 16px.
* The section bars are 24px tall and show it at half size (96px by 40px):
  cells of 8px, of which three rows are visible.
* The scanline wash that the stylesheets lay over it repeats every 4px, so a
  cell always holds a whole number of scanlines.

16, 8 and 4 remain whole numbers of device pixels at 125%, 150%, 175% and
200% display scaling, which is why the header must not be given a height
that is not a multiple of 16.

Every cell is one flat tint; the fade to white is part of the tints in CELLS
and not a gradient laid over the cells, which used to shade a cell unevenly.
The grid lines keep a width of 1px at every scale. Each is a 2px stroke centred
on a cell edge, of which a clip path keeps the half that lies inside the cell
before the edge, so a line is always the last pixel row or column of its cell.

Run this only if the artwork needs regenerating; hdr.svg is committed.
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
CELL = 16

# White tint of every cell, in percent. One row per line, left to right.
CELLS = """
 0  0  4  6 16 22 40 34 66 16 84 100
 0  0  4  6 16 22 40 50 50 50 84  84
 0  0  4 12 16 34 40 50 66 34 84  84
 0  0  4  6 16 22 28 66 66 66 66  84
 0  0  4 12 16 22 28 50 66 50 66 100
"""


def trim(value):
    text = ("%.2f" % value).rstrip("0").rstrip(".")
    return text[1:] if text.startswith("0.") else text


def mosaic_paths(rows):
    grouped = {}
    for y, row in enumerate(rows):
        for x, tint in enumerate(row):
            if tint:
                grouped.setdefault(tint, []).append((x, y))

    out = []
    for tint in sorted(grouped):
        moves = "".join(
            "M%d %dh%dv%dh-%dz" % (x * CELL, y * CELL, CELL, CELL, CELL)
            for x, y in sorted(grouped[tint])
        )
        opacity = "" if tint == 100 else " opacity='%s'" % trim(tint / 100)
        out.append("<path%s d='%s'/>" % (opacity, moves))
    return "".join(out)


def grid(columns, rows):
    width, height, half = columns * CELL, rows * CELL, CELL // 2
    verticals = range(CELL, width, CELL)
    horizontals = range(CELL, height, CELL)
    return (
        "<clipPath id='v'><path d='%s'/></clipPath>"
        "<clipPath id='h'><path d='%s'/></clipPath>"
        "<g fill='none' stroke='url(#g)' stroke-width='2'>"
        "<path clip-path='url(#v)' vector-effect='non-scaling-stroke' d='%s'/>"
        "<path clip-path='url(#h)' vector-effect='non-scaling-stroke' d='%s'/></g>"
    ) % (
        "".join("M%d 0h%dv%dh-%dz" % (x - half, half, height, half) for x in verticals),
        "".join("M0 %dh%dv%dh-%dz" % (y - half, width, half, width) for y in horizontals),
        "".join("M%d 0V%d" % (x, height) for x in verticals),
        "".join("M0 %dH%d" % (y, width) for y in horizontals),
    )


def build(name):
    rows = [[int(value) for value in line.split()] for line in CELLS.strip().splitlines()]
    columns = len(rows[0])
    assert all(len(row) == columns for row in rows)
    width, height = columns * CELL, len(rows) * CELL

    svg = (
        "<svg xmlns='http://www.w3.org/2000/svg' width='%d' height='%d' "
        "viewBox='0 0 %d %d' shape-rendering='crispEdges'>"
        "<linearGradient id='g' gradientUnits='userSpaceOnUse' x2='%d'>"
        "<stop stop-color='#fff' stop-opacity='0'/>"
        "<stop offset='1' stop-color='#fff'/></linearGradient>"
        "<g fill='#fff'>%s</g>%s</svg>"
    ) % (width, height, width, height, width,
         mosaic_paths(rows), grid(columns, len(rows)))

    target = ROOT / name
    before = target.stat().st_size if target.exists() else 0
    target.write_text(svg, encoding="utf-8")
    print("%s %d -> %d bytes" % (name, before, len(svg.encode("utf-8"))))


if __name__ == "__main__":
    build("hdr.svg")
