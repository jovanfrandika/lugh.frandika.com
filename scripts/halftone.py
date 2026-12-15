#!/usr/bin/env python3
"""Render a photograph as a 45-degree halftone, ink on paper (needs Pillow and numpy).

Source: "The Open Door", William Henry Fox Talbot, 1844. The Met, 2005.100.498, CC0.
https://commons.wikimedia.org/wiki/File:The_Open_Door_MET_DP148629.jpg

Usage: scripts/halftone.py <photo.jpg>
"""
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps

INK, PAPER = np.array([17, 17, 16.0]), np.array([243, 242, 238.0])


def halftone(photo, crop, size, pitch, out):
    img = photo.crop(crop).resize(size, Image.LANCZOS)
    img = ImageOps.autocontrast(img, cutoff=(1, 2)).filter(ImageFilter.UnsharpMask(pitch, 90, 0))
    dark = 1 - np.asarray(img.filter(ImageFilter.GaussianBlur(pitch * 0.22)), float) / 255
    dark = np.clip((dark - 0.10) / 0.82, 0, 1) ** 1.05
    y, x = np.mgrid[0 : size[1], 0 : size[0]].astype(float)
    k = 2 * np.pi / pitch
    u, v = (x + y) / 2**0.5 * k, (x - y) / 2**0.5 * k
    spot = (2 - np.cos(u) - np.cos(v)) / 4  # 0 at a dot's centre, 1 between dots
    # Turn the spot function into a uniform threshold so dot area equals darkness.
    grid = np.linspace(0, 1, 1025)
    cdf = np.interp(spot, grid, np.searchsorted(np.sort(spot[:400, :400].ravel()), grid) / 160000)
    cover = np.clip((dark - cdf) * pitch * 0.9 + 0.5, 0, 1)
    cover[dark < 0.015] = 0
    cover = np.round(cover * 3) / 3  # four ink levels keep the file small
    rgb = PAPER + (INK - PAPER) * cover[..., None]
    Image.fromarray(rgb.round().astype("uint8")).save(out, lossless=True, quality=100, method=6)


photo = Image.open(sys.argv[1]).convert("L")
halftone(photo, (25, 470, 2955, 2118), (2160, 1215), 9, "static/img/open-door-wide.webp")
halftone(photo, (480, 40, 2180, 2165), (1120, 1400), 8, "static/img/open-door-tall.webp")
