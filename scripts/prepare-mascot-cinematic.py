from __future__ import annotations

"""Prepare the approved KWK-CH-001 cinematic artwork from immutable intake PNGs."""

import argparse
import hashlib
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, PngImagePlugin

ROOT = Path(__file__).resolve().parents[1]
BODY = ROOT / "public/shared/mascot/characters/KWK-CH-001/v02"
PACK = BODY / "cinematic-v1"
ARCHIVE = ROOT / "artwork-inbox/kwk11b3c"
REVIEW = ROOT / "renders/kwk11b3c1"
CHECKPOINT = "KWK-11B.3C.1"
PAD = 8
# Fingerprint allowlist for this specific human-approved intake.
SOURCES = {
    "vanakkam-contact": ("HP-V1-01", "55fadefdd969f4b896c2ab290d2f0ad3b3177f847b64d318fc622932c1848a26"),
    "vanakkam-approach-left": ("HP-V1-02L", "6505775952d7f839fc76afe4dd83ee19e97e09c03336d362d53e0e2efa68b06b"),
    "vanakkam-approach-right": ("HP-V1-02R", "a28af5d5fcf08b29750d9a5e0126dbe87eea3e1cca7e2352c8ebea109105bc12"),
    "discovery-bulb": ("EX-V1-03", "d0ecf89f6b171ef200d8c3617988da223283c0fd774f0060e5999698b8a80ba4"),
    "celebration-confetti-atlas": ("EX-V1-04", "c5157d667abd53f555badeaaa14d5393608fd3dae8813a60b28799fc63a33c3a"),
    "curiosity-question-mark": ("EX-V1-01", "a8668662c499352cb7fb97eced2f084a4b5018049c6f63588166170596f86bae"),
    "investigation-magnifier": ("EX-V1-07", "a297e9dac337b8564fb0f0632c3d5e2d1b96a8b30f1e5cf731c1bff4fe0adf8a"),
    "knowledge-book": ("EX-V1-09", "e40890dc0357635d121528c276efdf086af6a94bd419d28fb922f435f5112972"),
    "affection-heart": ("EX-V1-10", "504628c58f970fc2a6a19389d9cd7021401c4cfa297c97abbe550214ceb96d52"),
    "surprise-exclamation-mark": ("EX-V1-05", "0aa7e0c45ee90f36784e7c2c08d33ce1fd48b4ecf8b52c4e66b9d52b3c7311f0"),
    "thinking-spheres-atlas": ("EX-V1-02", "063b0760a35c770c9c8db74c2f69889bec0cb56ff4969fd6bdcb9fe2f1c89918"),
}
VISIBLE_MARKS = {"discovery-bulb", "investigation-magnifier"}
MARK_BOX = (870, 870, 937, 938)
BACKDROPS = {
    "cream": "#f6ecd6", "coffee": "#322017", "teal": "#52746e", "checker": None,
}
# Windows bound from the approved atlas silhouettes. Real crop bounds are computed from alpha.
CONFETTI_COLUMNS = [(55, 246), (372, 536), (674, 827), (940, 1165)]
CONFETTI_ROWS = [(39, 263), (336, 560), (626, 852)]
SPHERE_REGIONS = [(115, 330, 313, 522), (465, 262, 795, 587), (870, 235, 1244, 610)]
WRISTS = {"L": ((213, 806), (0.951, -0.309)), "R": ((811, 806), (-0.951, -0.309))}
BULB_OUTLINE = [
    (511, 145), (592, 159), (655, 201), (700, 261), (723, 327), (721, 397),
    (700, 470), (662, 532), (636, 593), (625, 664), (608, 695), (587, 709),
    (425, 709), (407, 696), (391, 662), (383, 593), (361, 537), (326, 477),
    (303, 410), (296, 349), (306, 282), (333, 230), (379, 185), (442, 156),
]
BULB_BASE_RIGHT = [
    (611, 703), (607, 718), (607, 730), (602, 741), (609, 752),
    (605, 761), (600, 768), (608, 777), (608, 784), (602, 792),
    (608, 802), (607, 811), (602, 817), (608, 827), (607, 835),
    (602, 841), (592, 851), (582, 861), (569, 870), (554, 881),
    (542, 891), (535, 898), (518, 901),
]
BULB_BASE_LEFT = [
    (496, 901), (486, 898), (480, 891), (469, 881), (454, 870),
    (440, 861), (430, 851), (422, 841), (420, 834), (421, 828),
    (415, 820), (415, 815), (422, 805), (420, 800), (414, 792),
    (420, 782), (420, 775), (414, 770), (415, 764), (423, 755),
    (420, 750), (416, 744), (416, 731), (415, 719), (412, 706),
]
HANDLE = [(488, 527), (537, 527), (537, 563), (549, 568), (558, 583),
          (558, 872), (553, 893), (536, 899), (489, 899), (472, 892), (466, 875),
          (466, 585), (472, 573), (487, 567)]
APERTURE_CENTER = (512, 346)
APERTURE_RADII = (156, 155)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def gray_image(values):
    return Image.fromarray(np.rint(np.clip(values, 0, 1) * 255).astype(np.uint8))


def rgba(rgb, alpha):
    result = np.empty((*alpha.shape, 4), dtype=np.uint8)
    result[..., :3] = np.rint(np.clip(rgb, 0, 255)).astype(np.uint8)
    result[..., 3] = np.asarray(gray_image(alpha))
    result[result[..., 3] == 0, :3] = 0
    return Image.fromarray(result)


def white_matte(rgb, threshold, through_holes=()):
    """Find a closed opaque core and solve coverage only in its narrow edge band."""
    # Estimate the near-white studio colour within this asset's working region.
    near_white = rgb.min(axis=2) >= 243
    white = np.median(rgb[near_white], axis=0)
    distance = np.max(white - rgb, axis=2)
    seed = Image.fromarray((distance >= threshold).astype(np.uint8) * 255)
    seed = seed.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    # Keep disconnected artwork and through-holes. Open gaps remain part of the exterior.
    exterior = seed.copy()
    ImageDraw.floodfill(exterior, (0, 0), 128)
    for point in through_holes:
        if exterior.getpixel(point) == 0:
            ImageDraw.floodfill(exterior, point, 128)
    solid = Image.fromarray((np.asarray(exterior) != 128).astype(np.uint8) * 255)
    core = np.asarray(solid.filter(ImageFilter.MinFilter(5))) != 0
    band = np.asarray(solid.filter(ImageFilter.MaxFilter(7))) != 0
    sampled = rgb.copy()
    reached = core.copy()
    # Propagate nearby fully covered colours into the edge band for a straight-alpha solve.
    padded = np.zeros_like(reached)
    for _ in range(6):
        previous = reached.copy()
        for dy, dx in ((0, -1), (0, 1), (-1, 0), (1, 0), (-1, -1), (-1, 1), (1, -1), (1, 1)):
            padded[:] = np.roll(previous, (dy, dx), axis=(0, 1))
            edge = band & ~reached & padded
            sampled[edge] = np.roll(sampled, (dy, dx), axis=(0, 1))[edge]
            reached[edge] = True
    ray = white - sampled
    coverage = np.sum((white - rgb) * ray, axis=2) / np.maximum(np.sum(ray * ray, axis=2), 1)
    coverage = np.where(core, 1, np.where(band & reached, np.clip((coverage - .018) / .982, 0, 1), 0))
    return rgba(np.where(core[..., None], rgb, sampled), coverage)


def curve_mask(size, points):
    """Sample a closed Catmull–Rom curve and rasterize at 4x coverage."""
    high = Image.new("L", (size[0] * 4, size[1] * 4))
    curve = []
    for index, point in enumerate(points):
        a, b, c, d = map(np.array, (points[index - 1], point, points[(index + 1) % len(points)],
                                   points[(index + 2) % len(points)]))
        for t in np.arange(0, 1, 1 / 32):
            xy = .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t**2
                       + (-a + 3 * b - 3 * c + d) * t**3)
            curve.append(tuple(xy * 4))
    ImageDraw.Draw(high).polygon(curve, fill=255)
    return np.asarray(high.resize(size, Image.Resampling.BOX), dtype=np.float32) / 255


def ellipse_mask(size, center, radii):
    x, y = center
    rx, ry = radii
    points = [(x + rx * math.cos(a), y + ry * math.sin(a)) for a in np.arange(24) * math.tau / 24]
    return curve_mask(size, points)


def gray_background(rgb):
    samples = np.concatenate((rgb[:, 210:275], rgb[:, 749:814]), axis=1)
    row_color = np.median(samples, axis=1)
    return np.asarray(Image.fromarray(row_color.astype(np.uint8)[None, ...]).filter(
        ImageFilter.GaussianBlur(16)), dtype=np.float32).reshape(-1, 1, 3)


def unmatte(rgb, background, alpha):
    return background + (rgb - background) / np.maximum(alpha[..., None], .04)


def magnifier(rgb, size):
    # The rim is near elliptical. The shaft's independent trace is supersampled as well.
    outer = ellipse_mask(size, (512.5, 345.3), (195.2, 197.5))
    # Handle has straight walls. Use a rounded box plus a small collar instead of
    # interpolating across the long straight segment with a cubic spline.
    hi = Image.new("L", (size[0] * 4, size[1] * 4))
    draw = ImageDraw.Draw(hi)
    draw.rounded_rectangle(tuple(4 * n for n in (466, 565, 558, 899)), radius=83, fill=255)
    draw.polygon([tuple(4 * n for n in p) for p in HANDLE[:6] + HANDLE[-3:]], fill=255)
    handle = np.asarray(hi.resize(size, Image.Resampling.BOX), dtype=np.float32) / 255
    silhouette = np.maximum(outer, handle)
    aperture = ellipse_mask(size, APERTURE_CENTER, APERTURE_RADII)
    frame = rgba(unmatte(rgb, gray_background(rgb), silhouette), silhouette * (1 - aperture))
    return frame, gray_image(aperture)


def bulb(rgb, size):
    contour = curve_mask(size, BULB_OUTLINE)
    # Trace the actual collar boundary separately to retain the warm seam and keep
    # the underlying neutral studio field off the opaque screw base.
    base_points = [(437, 696), (482, 697), (535, 695), (583, 694), *BULB_BASE_RIGHT, *BULB_BASE_LEFT]
    base = curve_mask(size, base_points)
    background = gray_background(rgb)
    residual = rgb - background
    luma = residual @ np.array([.2126, .7152, .0722], dtype=np.float32)
    # Solve a high-transmission composite from one neutral matte. Bright
    # reflections contribute light, dark outlines/wires attenuate the live plate.
    neutral = background @ np.array([.2126, .7152, .0722], dtype=np.float32)
    strength = np.clip((np.abs(luma) - 5) / np.where(luma >= 0, 255 - neutral, neutral), 0, .85)
    glass_rgb = np.where(luma[..., None] >= 0, [250, 247, 238], [36, 31, 28])
    glass = rgba(glass_rgb, strength * contour * (1 - base))
    base_image = rgba(unmatte(rgb, background, base), base)
    # Separate, normally disabled emission matte traced over the visible filament.
    filament_hi = Image.new("L", (size[0] * 4, size[1] * 4))
    ImageDraw.Draw(filament_hi).line(
        [(4*x, 4*y) for x, y in [(421, 359), (437, 355), (454, 352), (469, 356),
                                 (485, 361), (504, 359), (519, 356), (539, 357),
                                 (550, 361), (564, 360), (584, 356), (597, 358)]],
        fill=255, width=10, joint="curve",
    )
    filament = filament_hi.resize(size, Image.Resampling.BOX).filter(ImageFilter.GaussianBlur(.7))
    return base_image, glass, filament


def archive_sources(source_dir):
    ARCHIVE.mkdir(parents=True, exist_ok=True)
    records = {}
    images = {}
    for name, (spec_id, sha) in SOURCES.items():
        filename = name + ".png"
        archived = ARCHIVE / filename
        source = (source_dir / filename) if source_dir else archived
        data = source.read_bytes()
        if digest(data) != sha:
            raise ValueError(f"Approved source checksum mismatch: {source}")
        if archived.exists() and digest(archived.read_bytes()) != sha:
            raise ValueError(f"Existing archive differs: {archived}")
        if not archived.exists():
            with archived.open("xb") as stream:
                stream.write(data)
        with Image.open(archived) as original:
            original.verify()
        with Image.open(archived) as original:
            if original.format != "PNG" or original.mode != "RGBA" or original.getchannel("A").getextrema() != (255, 255):
                raise ValueError(f"Unexpected intake format or alpha: {filename}")
            images[name] = original.copy()
        records[name] = {
            "specId": spec_id, "filename": filename,
            "phase": "KWK-11B.3B.1" if list(SOURCES).index(name) >= 6 else "KWK-11B.3B",
            "archivePath": archived.relative_to(ROOT).as_posix(),
            "sha256": sha, "bytes": len(data), "format": "PNG", "mode": "RGBA",
            "size": list(images[name].size), "embeddedColorProfile": False, "alphaRange": [255, 255],
            "c2paChunkPresent": b"caBX" in data and b"c2pa.actions" in data,
            "visibleProviderMarkBounds": list(MARK_BOX) if name in VISIBLE_MARKS else None,
            "derivatives": [],
        }
    return records, images


def local(point, crop):
    return [round(point[0] - crop[0], 2), round(point[1] - crop[1], 2)]


def opaque_region(image, box=None, threshold=22, through_holes=()):
    if box:
        image = image.crop(box)
    return white_matte(np.asarray(image, dtype=np.float32)[..., :3], threshold, through_holes)


def padded_bounds(images, origin=(0, 0)):
    boxes = [image.getbbox() for image in images]
    return (min(b[0] for b in boxes) + origin[0] - PAD, min(b[1] for b in boxes) + origin[1] - PAD,
            max(b[2] for b in boxes) + origin[0] + PAD, max(b[3] for b in boxes) + origin[1] + PAD)


def write_plate(pack, name, source, image, crop=None, origin=(0, 0), role="sprite", status="production-ready", **geometry):
    crop = crop or padded_bounds([image], origin)
    cut = image.crop((*local(crop[:2], origin), *local(crop[2:], origin)))
    path = PACK / f"{name}.png"
    sha = pack["sources"][source]["sha256"]
    provenance = PngImagePlugin.PngInfo()
    provenance.add_text("Software", "KWK Studio cinematic artwork intake")
    provenance.add_text("Source", f"Google Gemini / {source}.png / SHA-256 {sha}")
    provenance.add_text("Usage", "Internal review. Public-use clearance unresolved. See manifest.json.")
    if cut.mode == "RGBA":
        provenance.add(b"sRGB", b"\x00")
    cut.save(path, optimize=True, pnginfo=provenance)
    bounds = cut.getbbox()
    plate = {
        "file": path.name, "source": source, "sha256": digest(path.read_bytes()),
        "mode": cut.mode, "size": list(cut.size), "cropInSource": list(crop),
        "bounds": list(bounds), "role": role, "technicalStatus": status,
        "pivot": [round((bounds[0]+bounds[2])/2, 2), round((bounds[1]+bounds[3])/2, 2)],
        **geometry,
    }
    pack["plates"][name] = plate
    pack["sources"][source]["derivatives"].append(name)
    return cut, plate


def wrist_section(image, pivot, axis):
    normal = np.array([-axis[1], axis[0]])
    center = np.array(pivot)
    offsets = np.arange(-95, 96)
    xs, ys = np.rint(center + offsets[:, None] * normal).astype(int).T
    alpha = np.asarray(image.getchannel("A"))[ys, xs]
    inside = offsets[alpha >= 192]
    ends = [(center + offset * normal).round(2).tolist() for offset in (inside.min(), inside.max())]
    return {"pivotInSource": list(pivot), "inwardAxis": list(axis), "sectionInSource": ends,
            "widthSourcePx": int(inside.max() - inside.min() + 1)}


def register_hands(pack, images, prepared):
    names = ["vanakkam-contact", "vanakkam-approach-left", "vanakkam-approach-right"]
    origin = (130, 125)
    full = {name: opaque_region(images[name], (*origin, 895, 920), threshold=23,
                               through_holes=((381, 187), (382, 292)) if name == names[0] else ())
            for name in names}
    scale = .22
    translate = [399.86, 534.68]  # source (512, 806) -> body (512.5, 712)
    seam = [[511, 174], [508, 344], [510, 484], [511, 676]]
    hand_data = {"bodyCanvas": [1024, 1024], "contactPlaneToBody": {"scale": scale, "translate": translate},
                 "contactSeamInSource": seam, "sides": {},
                 "layerOrder": ["body", "textured forearms", "approach hands or bilateral contact"],
                 "shoulderOccluder": "davara front over shoulder roots",
                 "status": "static registration; front reach and moving seam require runtime review"}
    for name in names:
        prepared[name], _ = write_plate(pack, name, name, full[name], origin=origin)
    contact_alpha = np.asarray(full[names[0]].getchannel("A"))
    for side, name, half in zip(("L", "R"), names[1:], (slice(None, 382), slice(382, None)), strict=True):
        point, axis = WRISTS[side]
        contact = wrist_section(full[names[0]], local(point, origin), axis)
        approach = wrist_section(full[name], local(point, origin), axis)
        for data, plate_name in [(contact, names[0]), (approach, name)]:
            crop = pack["plates"][plate_name]["cropInSource"]
            data["pivotInSource"] = list(point)
            data["sectionInSource"] = [[round(x+origin[0], 2), round(y+origin[1], 2)]
                                       for x, y in data["sectionInSource"]]
            data["pivot"] = local(point, crop)
            data["section"] = [local(p, crop) for p in data["sectionInSource"]]
            data["normalizedPivot"] = [round(p/d, 5) for p, d in zip(data["pivot"], prepared[plate_name].size)]
        visible = np.asarray(full[name].getchannel("A"))[:, half] >= 128
        target = contact_alpha[:, half] >= 128
        common = (np.asarray(full[name])[:, half, 3] >= 250) & (contact_alpha[:, half] >= 250)
        diff = np.asarray(full[name], dtype=float)[:, half, :3] - np.asarray(full[names[0]], dtype=float)[:, half, :3]
        hand_data["sides"][side] = {
            "approachPlate": name, "contactWrist": contact, "approachWrist": approach,
            "approachToContact": {"scale": 1, "rotationDegrees": 0, "mirrored": False,
                                  "translate": [c - a for c, a in zip(pack["plates"][name]["cropInSource"][:2],
                                                                    pack["plates"][names[0]]["cropInSource"][:2])]},
            "wristInBody": [round(p*scale+t, 2) for p, t in zip(point, translate)],
            "projectedWidthInBody": round(contact["widthSourcePx"] * scale, 2),
            "overlapInBody": 11,
            "halfSilhouetteIoU": round(np.count_nonzero(visible & target) / np.count_nonzero(visible | target), 4),
            "meanAbsoluteRgbDelta": round(np.abs(diff[common]).mean(), 2),
        }
    pack["vanakkam"] = hand_data


def prepare(pack, images):
    prepared = {}
    register_hands(pack, images, prepared)
    for name, region in {
        "curiosity-question-mark": (160, 115, 865, 915),
        "surprise-exclamation-mark": (325, 110, 704, 915),
        "affection-heart": (170, 180, 910, 850),
        "knowledge-book": (90, 285, 935, 745),
    }.items():
        image = opaque_region(images[name], region)
        crop = padded_bounds([image], region[:2])
        geometry = {}
        if name == "knowledge-book":
            geometry["pivot"] = local((512, 653), crop)
        prepared[name], _ = write_plate(pack, name, name, image, crop, region[:2], **geometry)

    source = "celebration-confetti-atlas"
    for material, (y0, y1) in zip(("gold", "teal", "cream"), CONFETTI_ROWS, strict=True):
        for index, (x0, x1) in enumerate(CONFETTI_COLUMNS, 1):
            name = f"confetti-{material}-{index}"
            region = (x0, y0, x1, y1)
            sprite = opaque_region(images[source], region, threshold=15 if material == "cream" else 22)
            prepared[name], _ = write_plate(pack, name, source, sprite, origin=region[:2],
                                            material=material, atlasWindow=list(region))
    source = "thinking-spheres-atlas"
    for index, region in enumerate(SPHERE_REGIONS, 1):
        name = f"thought-sphere-{index}"
        prepared[name], plate = write_plate(pack, name, source, opaque_region(images[source], region),
                                            origin=region[:2], atlasWindow=list(region))
        bounds = plate["bounds"]
        plate["displayScaleFor100PxDiameter"] = round(100 / max(bounds[2]-bounds[0], bounds[3]-bounds[1]), 6)

    source = "investigation-magnifier"
    frame, aperture = magnifier(np.asarray(images[source], dtype=np.float32)[..., :3], images[source].size)
    crop = padded_bounds([frame])
    grip = local((512, 791), crop)
    prepared["magnifier-frame"], _ = write_plate(
        pack, "magnifier-frame", source, frame, crop, pivot=grip)
    prepared["magnifier-aperture"], _ = write_plate(
        pack, "magnifier-aperture", source, aperture, crop, role="mask", pivot=local(APERTURE_CENTER, crop))
    pack["magnifier"] = {
        "frame": "magnifier-frame", "apertureMask": "magnifier-aperture",
        "apertureCenter": local(APERTURE_CENTER, crop), "apertureRadii": list(APERTURE_RADII),
        "grip": grip, "gripAxis": [0, -1], "handleWidthSourcePx": 92,
        "referenceLongAxisInBody": 205,
        "layerOrder": ["live scene or clipped magnified eye copy", "rear hand", "brass frame and handle",
                       "deformed foreground fingers"],
        "v02GripContactsInBody": {"L": [283, 730], "R": [745, 721]},
        "fingerMask": "Use deformed v02 grips/fingers from the existing ArmRig.",
    }

    source = "discovery-bulb"
    base, glass, filament = bulb(np.asarray(images[source], dtype=np.float32)[..., :3], images[source].size)
    crop = padded_bounds([base, glass, filament])
    for name, image, role, status in [
        ("bulb-base", base, "sprite", "production-ready"),
        ("bulb-glass", glass, "glass-overlay", "diagnostic-only"),
        ("bulb-filament-mask", filament, "mask", "diagnostic-only"),
    ]:
        prepared[name], _ = write_plate(pack, name, source, image, crop, role=role, status=status,
                                        pivot=local((511, 519), crop))
    pack["bulb"] = {
        "base": "bulb-base", "glass": "bulb-glass", "emissionMask": "bulb-filament-mask",
        "filamentCenter": local((509, 357), crop), "baseContact": local((510, 894), crop),
        "layerOrder": ["live background transmitted through alpha", "glass reflection and wire overlay",
                       "screw base", "optional filament emission"],
        "defaultEmission": 0,
        "glassLimit": "Single opaque matte. Transmission and refraction are underdetermined.",
    }
    book = pack["plates"]["knowledge-book"]
    crop = book["cropInSource"]
    pack["book"] = {
        "plate": "knowledge-book",
        "proposedSupports": {side: local(point, crop) for side, point in {"L": (206, 654), "R": (818, 654)}.items()},
        "supportInwardAxes": {"L": [.96, -.28], "R": [-.96, -.28]},
        "layerOrder": ["supporting palms", "book cover and pages", "local front fingers over lower cover corners"],
        "heldApproval": "deferred", "requires": "two-contact pose and new local finger occlusion checks",
    }
    return prepared
def background(size, style):
    color = BACKDROPS[style]
    base = Image.new("RGBA", size, color or "#d4d0c9")
    if not color:
        draw = ImageDraw.Draw(base)
        side = 20
        for y in range(0, size[1], side):
            for x in range((y//side % 2) * side, size[0], side * 2):
                draw.rectangle((x, y, x+side-1, y+side-1), fill="#a19d96")
    return base


def caption(draw, text, point, fill="white", size=16):
    draw.text(point, text, fill=fill, font=ImageFont.load_default(size=size))


def place(tile, art, extent):
    thumb = art.copy()
    thumb.thumbnail(extent, Image.Resampling.LANCZOS)
    tile.alpha_composite(thumb, ((tile.width-thumb.width)//2, (tile.height-thumb.height)//2))


def proof_sheets(prepared):
    shown = list(prepared)
    shown.remove("magnifier-aperture")
    shown.remove("bulb-glass")
    shown.remove("bulb-filament-mask")
    rendered = {**prepared, "bulb-base": Image.alpha_composite(prepared["bulb-glass"], prepared["bulb-base"])}
    for style in BACKDROPS:
        width, height = 252, 208
        sheet = Image.new("RGBA", (5*width, 5*height+43), "#211a16")
        caption(ImageDraw.Draw(sheet), f"KWK-11B.3C.1   /   {style.upper()}   /   Gemini-derived internal review", (12, 10), size=21)
        for index, name in enumerate(shown):
            x, y = index % 5 * width, index // 5 * height + 43
            tile = background((width-4, height-28), style)
            place(tile, rendered[name], (width-27, height-43))
            sheet.alpha_composite(tile, (x+2, y))
            label = "bulb composite - diagnostic" if name == "bulb-base" else name
            caption(ImageDraw.Draw(sheet), label, (x+7, y+height-24), size=15)
        sheet.convert("RGB").save(REVIEW / f"composite-{style}.png", optimize=True)


def marked_point(draw, point, label, color="#ffe58f"):
    x, y = point
    draw.ellipse((x-4, y-4, x+4, y+4), fill=color, outline="#191918", width=1)
    if label:
        caption(draw, label, (x+6, y+3), color, 15)


def translated_plate(prepared, pack, name, plate_name):
    region = pack["plates"][plate_name]["cropInSource"]
    result = Image.new("RGBA", prepared[plate_name].size)
    plate = pack["plates"][name]["cropInSource"]
    result.alpha_composite(prepared[name], tuple(local(plate[:2], region)))
    return result


def bezier_points(start, a, b, end, count=65):
    t = np.linspace(0, 1, count)[:, None]
    return (1-t)**3 * start + 3*(1-t)**2*t*a + 3*(1-t)*t**2*b + t**3*end


def project_arm(texture, shoulder, elbow, wrist, axis, final_width):
    # Static proof of the texture source and taper. The runtime mesh is unchanged.
    shoulder, elbow, wrist, axis = map(np.array, [shoulder, elbow, wrist, axis])
    centerline = bezier_points(shoulder, elbow, wrist-axis*63, wrist+axis*8)
    pixels = np.asarray(texture)
    visible = pixels[..., 3] >= 32
    rows = np.flatnonzero(visible.any(axis=1))[5:-2]
    samples = np.linspace(rows[0], rows[-1], len(centerline))
    widths = np.linspace(49, final_width, len(centerline))
    x0, y0 = np.floor(centerline.min(axis=0) - 33).astype(int)
    x1, y1 = np.ceil(centerline.max(axis=0) + 33).astype(int)
    yy, xx = np.mgrid[y0:y1, x0:x1]
    coords = np.stack((xx, yy), axis=-1)
    nearest = np.argmin(np.sum((coords[..., None, :] - centerline)**2, axis=-1), axis=-1)
    tangent = np.gradient(centerline, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1)[:, None]
    normal = tangent[:, ::-1] * [-1, 1]
    offset = coords - centerline[nearest]
    across = np.sum(offset * normal[nearest], axis=-1) / widths[nearest] + .5
    along = np.sum(offset * tangent[nearest], axis=-1)
    src_y = np.rint(samples[nearest]).astype(int)
    row_left = np.argmax(visible, axis=1)
    row_right = texture.width - 1 - np.argmax(visible[:, ::-1], axis=1)
    # The established L/R arm images keep their original lighting and orientation.
    if axis[0] < 0:
        across = 1 - across
    src_x = row_left[src_y] + np.clip(across, 0, 1) * (row_right[src_y] - row_left[src_y])
    warped = pixels[src_y, np.rint(src_x).astype(int)].copy()
    coverage = np.minimum(across, 1-across)*widths[nearest] + .5
    coverage = np.where(nearest == 0, np.minimum(coverage, along+.5), coverage)
    coverage = np.where(nearest == len(centerline)-1, np.minimum(coverage, .5-along), coverage)
    warped[..., 3] = np.rint(warped[..., 3] * np.clip(coverage, 0, 1))
    return Image.fromarray(warped), (x0, y0), centerline


def hand_proof(pack, prepared):
    name = "vanakkam-contact"
    meta = pack["vanakkam"]
    plate = prepared[name]
    bounds = pack["plates"][name]["cropInSource"]
    width, height = 397, 500
    sheet = Image.new("RGBA", (width*3, height+265), "#22201c")
    captions = ["Independent plates in contact coordinates", "Bilateral plate and measured seams",
                "Outline comparison (L teal / R pink)"]
    panes = [background(plate.size, "teal") for _ in captions]
    for side, record in meta["sides"].items():
        approach = translated_plate(prepared, pack, record["approachPlate"], name)
        panes[0].alpha_composite(approach)
        a = approach.getchannel("A")
        edge = a.filter(ImageFilter.MaxFilter(5))
        line = np.asarray(edge, dtype=int) - np.asarray(a.filter(ImageFilter.MinFilter(5)), dtype=int)
        color = Image.new("RGBA", a.size, "#64d7ea" if side == "L" else "#ec84be")
        color.putalpha(Image.fromarray(np.clip(line, 0, 255).astype(np.uint8)))
        panes[2].alpha_composite(color)
    panes[1].alpha_composite(plate)
    contact_outline = np.asarray(plate.getchannel("A"), dtype=int)
    outline = (contact_outline > 220) & (np.asarray(plate.getchannel("A").filter(ImageFilter.MinFilter(5))) < 45)
    outlines = Image.new("RGBA", plate.size, "#fff4d6")
    outlines.putalpha(Image.fromarray(outline.astype(np.uint8)*210))
    panes[2].alpha_composite(outlines)
    for index, pane in enumerate(panes):
        draw = ImageDraw.Draw(pane)
        for side, record in meta["sides"].items():
            wrist = record["contactWrist"]
            p = wrist["pivot"]
            marked_point(draw, p, side)
            draw.line([tuple(v) for v in wrist["section"]], fill="#ffe58f", width=3)
            draw.line([tuple(p), tuple(np.array(p)+np.array(wrist["inwardAxis"])*46)], fill="#fff0aa", width=4)
        if index != 0:
            draw.line([tuple(local(p, bounds)) for p in meta["contactSeamInSource"]], fill="#e7bcc8", width=2)
        resized = pane.resize((365, round(pane.height*365/pane.width)), Image.Resampling.LANCZOS)
        sheet.alpha_composite(resized, (index*width + 16, 48))
        caption(ImageDraw.Draw(sheet), captions[index], (index*width+16, 17), size=17)

    rig = json.loads((ROOT/"src/mascot/mascot-registry.json").read_text())["designs"]["v02"]
    stage = background((1024, 1024), "cream")
    canonical = Image.open(ROOT/"public/branding/Mascot Reference.png").convert("RGBA")
    for name in ("davara-back", "tumbler", "coffee", "davara-front"):
        # Use the measured body mattes with the original face for this static probe.
        layer = canonical.copy()
        layer.putalpha(Image.open(BODY/f"{name}.png").getchannel("A"))
        stage.alpha_composite(layer)
    traces = {}
    for side, record in meta["sides"].items():
        arm = rig["arms"][side]
        shoulder, rest_elbow, rest_wrist = ([arm[key]["x"], arm[key]["y"]] for key in ("shoulder", "elbow", "wrist"))
        wrist = record["wristInBody"]
        texture = Image.open(BODY/("arm-left.png" if side == "L" else "arm-right.png")).convert("RGBA")
        patch, position, trace = project_arm(texture, shoulder, [285 if side == "L" else 735, 730], wrist,
                                             record["contactWrist"]["inwardAxis"], record["projectedWidthInBody"])
        stage.alpha_composite(patch, position)
        traces[side] = (shoulder, wrist, trace)
        rest_reach = math.dist(shoulder, rest_elbow) + math.dist(rest_elbow, rest_wrist)
        record["canonicalReachInBody"] = round(rest_reach, 2)
        record["targetDistanceInBody"] = round(math.dist(shoulder, wrist), 2)
    transform = meta["contactPlaneToBody"]
    scale, shift = transform["scale"], transform["translate"]
    hand_origin = tuple(round(p*scale+t) for p, t in zip(bounds[:2], shift))
    composite_hand = plate.resize(tuple(round(n*scale) for n in plate.size), Image.Resampling.LANCZOS)
    for window in ((278, 540, 350, 593), (675, 540, 745, 593)):
        rim = canonical.crop(window)
        rim.putalpha(Image.open(BODY/"davara-front.png").getchannel("A").crop(window))
        stage.alpha_composite(rim, window[:2])
    stage.alpha_composite(composite_hand, hand_origin)
    inset = stage.crop((225, 410, 800, 795))
    inset.thumbnail((361, 232), Image.Resampling.LANCZOS)
    sheet.alpha_composite(inset, (18, height+18))
    draw = ImageDraw.Draw(sheet)
    for shoulder, wrist, trace in traces.values():
        def to_inset(p):
            return 18+(p[0]-225)*inset.width/575, height+18+(p[1]-410)*inset.height/385
        draw.line([to_inset(p) for p in trace], fill="#5789c6", width=1)
        marked_point(draw, to_inset(shoulder), "", "#a4d8ff")
        marked_point(draw, to_inset(wrist), "", "#ffe58f")
    caption(draw, "1024 x 1024 body reference, cropped to the greeting", (414, height+21), size=23)
    caption(draw, "Static projection of the existing L/R brass arm textures. Blue marks the", (414, height+65), size=17)
    caption(draw, "proposed shoulder-to-wrist paths, gold marks the insertion points.", (414, height+93), size=17)
    caption(draw, "The new hands follow one body transform and remain above the projected arms.", (414, height+130), size=17)
    caption(draw, "The production mesh still needs front reach, shoulder occlusion and a moving seam check.", (414, height+159), size=17)
    sheet.convert("RGB").save(REVIEW/"vanakkam-alignment.png", optimize=True)


def glass_proofs(pack, images, prepared):
    lens = prepared["magnifier-frame"]
    aperture = prepared["magnifier-aperture"]
    lens_size = lens.size
    mag = pack["magnifier"]
    scene = background(lens_size, "teal")
    d = ImageDraw.Draw(scene)
    for i in range(0, lens.width+lens.height, 44):
        d.line((i, 0, i-lens.height, lens.height), fill="#b7d7cf", width=4)
    x, y = mag["apertureCenter"]
    d.ellipse((x-68, y-24, x+65, y+80), fill="#f5e7c5", outline="#fcf7e7", width=5)
    d.ellipse((x-21, y-17, x+31, y+75), fill="#5b3224")
    d.ellipse((x-47, y-5, x-30, y+12), fill="#ffffff")
    enlarged = scene.transform(lens_size, Image.Transform.AFFINE, (.72, 0, x*.28, 0, .72, y*.28),
                               Image.Resampling.BICUBIC)
    lens_view = Image.composite(enlarged, scene, aperture)
    lens_view.alpha_composite(lens)
    draw = ImageDraw.Draw(lens_view)
    marked_point(draw, mag["grip"], "handle grip")
    name = "investigation-magnifier"
    proof_glass(name, images[name], [
        ("Aperture alpha", aperture.convert("RGBA")),
        ("Live test target, 1.39x in aperture", lens_view),
    ], "magnifier-lens.png")

    base, glass, filament = [prepared[n] for n in ("bulb-base", "bulb-glass", "bulb-filament-mask")]
    bare = Image.alpha_composite(glass, base)
    diagnostic = background(bare.size, "coffee")
    diagnostic.alpha_composite(bare)
    emphasis = Image.new("RGBA", bare.size, "#ffcd60")
    emphasis.putalpha(filament.point(lambda value: min(value*2, 240)))
    diagnostic.alpha_composite(emphasis)
    marked_point(ImageDraw.Draw(diagnostic), pack["bulb"]["filamentCenter"], "filament center")
    proof_glass("discovery-bulb", images["discovery-bulb"], [
        ("Unlit composite, live teal underneath", Image.alpha_composite(background(bare.size, "teal"), bare)),
        ("Isolated filament mask, enabled for review", diagnostic),
    ], "bulb-glass-filament.png")


def proof_glass(source, original, panels, filename):
    sheet = Image.new("RGBA", (1110, 530), "#231d19")
    samples = [("Unaltered Gemini source with visible mark", original), *panels]
    for i, (label, sample) in enumerate(samples):
        tile = background((360, 414), "checker")
        place(tile, sample, (352, 402))
        sheet.alpha_composite(tile, (5+i*370, 44))
        caption(ImageDraw.Draw(sheet), label, (8+i*370, 16), size=17)
    caption(ImageDraw.Draw(sheet), f"{source}.png   /   Google Gemini   /   internal diagnostic", (10, 478), size=20)
    sheet.convert("RGB").save(REVIEW/filename, optimize=True)


def component_count(alpha):
    # Ignore isolated dust smaller than 12 opaque pixels at source scale.
    mask = gray_image(alpha >= 128).copy()
    count = 0
    while box := mask.getbbox():
        first = np.flatnonzero(np.asarray(mask)[box[1]])[0]
        before = mask.histogram()[255]
        ImageDraw.floodfill(mask, (int(first), box[1]), 0)
        count += before - mask.histogram()[255] >= 12
    return count


def verify(pack, records):
    def require(condition, description):
        if not condition:
            raise ValueError(description)

    alphas = {}
    for name, plate in pack["plates"].items():
        path = PACK / plate["file"]
        require(digest(path.read_bytes()) == plate["sha256"], f"{name}: derivative checksum")
        with Image.open(path) as image:
            require(image.format == "PNG" and list(image.size) == plate["size"], f"{name}: PNG dimensions")
            image.verify()
        with Image.open(path) as image:
            source = plate["source"]
            require(image.mode == plate["mode"], f"{name}: image mode")
            require(records[source]["sha256"] in image.info["Source"], f"{name}: embedded source checksum")
            alpha = image.getchannel("A") if image.mode == "RGBA" else image
            require(alpha.getextrema()[0] == 0 and list(alpha.getbbox()) == plate["bounds"],
                    f"{name}: content bounds and clear background")
            require(sum(alpha.histogram()[1:255]) > 0, f"{name}: antialias coverage")
            l, t, r, b = plate["bounds"]
            require(min(l, t, image.width-r, image.height-b) >= PAD, f"{name}: transparent padding")
            alphas[name] = np.array(alpha)
            if image.mode == "RGBA":
                require(image.info.get("srgb") == 0, f"{name}: sRGB colour intent")
                require(not np.any(np.asarray(image)[alphas[name] == 0, :3]), f"{name}: hidden matte RGB")
    for name, record in pack["sources"].items():
        require(record["sha256"] == records[name]["sha256"], f"{name}: archive checksum")
    for name in ["curiosity-question-mark", "surprise-exclamation-mark"]:
        require(component_count(alphas[name]) == 2, f"{name}: disconnected sculptural dot")
    for name in pack["sources"]["celebration-confetti-atlas"]["derivatives"] + pack["sources"]["thinking-spheres-atlas"]["derivatives"]:
        require(component_count(alphas[name]) == 1, f"{name}: one isolated atlas component")
    for side, wrist in pack["vanakkam"]["sides"].items():
        for name, anchor in (("vanakkam-contact", wrist["contactWrist"]),
                             (wrist["approachPlate"], wrist["approachWrist"])):
            x, y = anchor["pivot"]
            require(alphas[name][y, x] == 255, f"{side}: solid wrist insertion")
    hand_gap = local((512, 417), pack["plates"]["vanakkam-contact"]["cropInSource"])
    require(alphas["vanakkam-contact"][hand_gap[1], hand_gap[0]] == 0, "Bilateral palm gap reveals backdrop")
    lens = pack["magnifier"]
    frame, aperture = alphas[lens["frame"]], alphas[lens["apertureMask"]]
    x, y = lens["grip"]
    require(frame[y, x] == 255 and aperture[y, x] == 0, "Magnifier grip lies on opaque handle")
    require(np.max(frame[aperture >= 250]) <= 5, "Lens core is free of the baked environment")
    require(component_count(aperture) == 1 and np.count_nonzero(aperture == 255) > 74000,
            "Single correctly sized clear aperture")
    for x, y in pack["book"]["proposedSupports"].values():
        require(alphas["knowledge-book"][y, x] >= 230, "Book support lies on the lower cover")
    glass = alphas[pack["bulb"]["glass"]]
    filament = alphas[pack["bulb"]["emissionMask"]]
    require(15 < glass.max() < 230 and np.count_nonzero(glass == 0) > glass.size // 2,
            "Bulb glass overlay transmits backdrop")
    require(np.count_nonzero(filament) < 2200, "Filament emission stays local to the traced coil")
    print(f"{len(records)} archive hashes and {len(alphas)} PNGs verified, including alpha, apertures and contacts")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, help="Approved intake directory. Omit to use the verified local archive.")
    parser.add_argument("--verify", action="store_true", help="Verify the archived source and existing derivative pixels.")
    args = parser.parse_args()
    records, images = archive_sources(args.source)
    manifest = PACK / "manifest.json"
    if args.verify:
        verify(json.loads(manifest.read_text(encoding="utf-8")), records)
        return
    PACK.mkdir(parents=True, exist_ok=True)
    REVIEW.mkdir(parents=True, exist_ok=True)
    pack = {
        "schema": "kwk-mascot-cinematic-artwork/1",
        "id": "cinematic-v1", "checkpoint": CHECKPOINT, "design": "v02",
        "selection": "registered-review-only",
        "sourceVisualApproval": {"decision": "approved", "reviewer": "human project owner",
                                 "scope": "all 11 exact archived source PNGs; approval communicated in this intake request",
                                 "date": None},
        "derivativeHumanApproval": "pending",
        "usage": {
            "provider": "Google Gemini", "model": None, "generationDate": None, "generationSettings": None,
            "reportedReferences": ["canonical KWK-CH-001 V1.0 mascot", "related previously approved artwork"],
            "referenceMapping": "Exact per-file reference set was not supplied.",
            "publicUseClearance": "unresolved",
            "provenance": "Archived originals retain visible markings and embedded C2PA. Signatures and SynthID not verified. Derivatives carry explicit source attribution and checksum; original Content Credentials are not copied onto edited bytes.",
            "visibleMarks": "Visible on source bulb and magnifier, outside extracted objects. Full marked sources are included in review evidence. Public-use and visible-mark disposition are pending.",
        },
        "coordinates": "Top-left pixel space. Bounds are half-open [left, top, right, bottom]. Add cropInSource origin to plate-local points. Uniform eight-pixel padding around content or registered shared layer stack. Derivatives retain source pixel scale.",
        "accessorySources": {
            "bulb": "discovery-bulb", "confetti": "celebration-confetti-atlas",
            "question": "curiosity-question-mark", "magnifier": "investigation-magnifier",
            "book": "knowledge-book", "heart": "affection-heart",
            "exclamation": "surprise-exclamation-mark", "thought": "thinking-spheres-atlas",
        },
        "sources": records, "plates": {},
    }
    prepared = prepare(pack, images)
    proof_sheets(prepared)
    hand_proof(pack, prepared)
    glass_proofs(pack, images, prepared)
    manifest.write_text(json.dumps(pack, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    print(f"{len(records)} verified source files, {len(prepared)} checksummed derivatives")


if __name__ == "__main__":
    main()
