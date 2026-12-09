"""Build the KWK-10H plates locally from the untouched, registered reference."""
from hashlib import sha256
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

SOURCE = Path("public/branding/Mascot Reference.png")
ROOT = Path("public/shared/mascot/characters/KWK-CH-001/v02")
SIZE = 1024
REFERENCE_SHA256 = "6f17a87a528750a62b2f6718ae4e9c1296e61c7e2033caaaeb0927a1b6590ef2"
source = Image.open(SOURCE).convert("RGB")
pixels = np.array(source)

# Paths begin at one point, followed by line endpoints or cubic control points.
def mask(*segments):
    points = [segments[0]]
    for segment in segments[1:]:
        if len(segment) == 2:
            points.append(segment)
            continue
        x, y = points[-1]
        a, b, c, d, e, f = segment
        for i in range(1, 41):
            t = i / 40
            s = 1 - t
            points.append((s**3*x + 3*s*s*t*a + 3*s*t*t*c + t**3*e,
                           s**3*y + 3*s*s*t*b + 3*s*t*t*d + t**3*f))
    matte = Image.new("L", (SIZE*4, SIZE*4))
    ImageDraw.Draw(matte).polygon([(round(x*4), round(y*4)) for x, y in points], fill=255)
    return matte.resize((SIZE, SIZE), Image.Resampling.LANCZOS)


def limit(matte, top, bottom):
    inset = Image.new("L", matte.size)
    inset.paste(matte.crop((0, top, SIZE, bottom)), (0, top))
    return inset


def combine(a, b, operation):
    return Image.fromarray(operation(np.asarray(a), np.asarray(b)).astype("uint8"))


def cut(a, b):
    return combine(a, b, lambda x, y: np.maximum(x.astype("int16") - y, 0))


# The upper back edge visible on either side of the nested tumbler.
back = mask((354, 500), (331, 501, 291, 510, 279, 523),
            (267, 535, 278, 544, 301, 553), (351, 582), (680, 582),
            (722, 558, 762, 546, 749, 525), (739, 513, 701, 501, 672, 498))
front = mask((277, 542), (304, 561, 404, 574, 512, 573),
             (619, 574, 716, 563, 747, 542), (740, 552, 721, 560, 706, 565),
             (698, 608, 693, 682, 680, 726), (674, 757, 611, 777, 512, 778),
             (443, 778, 368, 765, 350, 739), (334, 718, 324, 623, 320, 567),
             (299, 561, 283, 553, 277, 542))
vessel = mask((304, 341), (300, 308, 420, 307, 510, 308),
              (602, 307, 716, 313, 719, 342), (723, 354, 709, 361, 698, 365),
              (687, 397, 677, 492, 671, 552), (654, 565, 584, 573, 512, 575),
              (438, 573, 385, 567, 353, 556), (349, 501, 339, 410, 329, 364),
              (316, 360, 301, 353, 304, 341))
coffee = mask((324, 342), (354, 334, 414, 327, 510, 326),
              (608, 326, 673, 334, 702, 340), (686, 349, 613, 356, 511, 357),
              (418, 357, 352, 353, 324, 342))
arms = {
    "left": mask((324, 563), (288, 585, 261, 618, 249, 653),
                 (238, 691, 239, 754, 247, 774), (252, 790, 270, 803, 287, 785),
                 (313, 769, 314, 754, 291, 738), (298, 731, 309, 754, 318, 742),
                 (328, 725, 292, 705, 279, 698), (261, 685, 278, 617, 327, 585)),
    "right": mask((701, 562), (744, 580, 765, 631, 780, 679),
                  (788, 715, 792, 751, 781, 767), (775, 779, 760, 783, 744, 772),
                  (722, 758, 731, 746, 738, 731), (734, 721, 724, 739, 719, 728),
                  (711, 713, 730, 695, 744, 685), (760, 659, 728, 601, 698, 584)),
}
legs = {
    "left": mask((431, 766), (446, 769), (466, 767), (468, 812),
                 (465, 827, 482, 838, 475, 859), (468, 882, 426, 892, 404, 885),
                 (389, 881, 404, 859, 416, 846), (425, 838, 439, 833, 437, 821)),
    "right": mask((553, 766), (590, 766), (585, 809), (579, 822, 584, 828, 601, 833),
                  (628, 840, 644, 857, 639, 872), (638, 886, 602, 879, 582, 875),
                  (559, 869, 545, 852, 543, 836), (544, 821, 556, 806, 553, 772)),
}

# Retain the metal of the nose and red pottu as fixed, independently registered
# detail plates. Restore clean brass below the animated features using adjacent
# rows sampled above and below the active facial area.
markers = {
    "brow-left": mask((401, 435), (412, 414, 438, 401, 467, 405),
                       (480, 406, 481, 416, 476, 424), (473, 430, 456, 424, 443, 426),
                       (424, 426, 414, 434, 405, 438), (402, 439, 400, 438, 401, 435)),
    "brow-right": mask((543, 419), (541, 411, 548, 404, 561, 405),
                        (586, 404, 609, 413, 619, 432), (625, 442, 614, 435, 611, 434),
                        (595, 426, 573, 423, 554, 426), (547, 427, 543, 424, 543, 419)),
    "pottu": mask((499, 415), (500, 402, 519, 401, 523, 414),
                   (527, 427, 506, 433, 499, 420)).filter(ImageFilter.GaussianBlur(0.9)),
    "nose": mask((505, 448), (521, 453, 524, 469, 531, 481),
                  (541, 487, 548, 495, 543, 507), (537, 520, 494, 526, 480, 508),
                  (472, 498, 486, 489, 490, 480), (496, 472, 494, 453, 505, 448)).filter(ImageFilter.GaussianBlur(4)),
}
face_clean = pixels.astype(float)
face_mask = mask((378, 432), (384, 405, 423, 390, 481, 391),
                 (542, 388, 610, 386, 631, 421), (653, 462, 644, 504, 620, 521),
                 (600, 547, 576, 561, 560, 562), (508, 569, 454, 567, 425, 544),
                 (391, 520, 372, 471, 378, 432)).filter(ImageFilter.GaussianBlur(10))
# The original lips cast red onto the brass below them. Interpolate that
# narrow reflection out of the lower reference row, then remove its residual
# color throughout the active mouth area so the red moves with the lips.
mouth_area = mask((466, 512), (481, 505, 546, 507, 557, 516),
                  (564, 541, 566, 564, 549, 584), (530, 585, 474, 587, 464, 573),
                  (455, 556, 458, 528, 466, 512)).filter(ImageFilter.GaussianBlur(7))
face_matte = np.maximum(np.asarray(face_mask), np.asarray(mouth_area)) / 255
soft = np.array(source.filter(ImageFilter.GaussianBlur(2.8))).astype(float)
lower_color = soft[560].copy()
fraction = np.linspace(0, 1, 68)[:, None]
fraction = fraction * fraction * (3 - 2 * fraction)
lower_color[477:545] = (1 - fraction) * lower_color[477] + fraction * lower_color[544]
for y in range(362, 574):
    # Follow the broad brass lighting while rebuilding the anatomical relief
    # with the independent nose and face contours.
    mix = np.clip((y - 389) / 171, 0, 1)
    column = (1 - mix) * soft[389] + mix * lower_color
    blend = face_matte[y, :, None]
    face_clean[y] = (1 - blend) * face_clean[y] + blend * column
clean_image = Image.fromarray(np.uint8(np.clip(face_clean, 0, 255)))

# The normally hidden centre of the back davara must not expose a second
# face as the cup drops. Interpolate the dark brass from its visible sides.
back_pixels = pixels.copy()
for y in range(497, 574):
    for x in range(353, 674):
        fraction = (x - 353) / 321
        mix = min(1, (x - 353) / 8, (673 - x) / 8)
        shade = 1 - 0.35 * np.sin(np.pi * fraction)
        rgb = shade * ((1 - fraction) * soft[y, 348] + fraction * soft[y, 675])
        back_pixels[y, x] = (1 - mix) * pixels[y, x] + mix * rgb
back_image = Image.fromarray(back_pixels)

parts = {
    "tumbler": (cut(vessel, coffee), clean_image, "rimCenter", 30, True),
    "coffee": (coffee, source, "rimCenter", 32, False),
    "davara-back": (back, back_image, "davaraCenter", 10, True),
    "davara-front": (front.filter(ImageFilter.MinFilter(3)), source, "davaraCenter", 70, False),
    "brow-left": (markers["brow-left"], source, "browL", 67, False),
    "brow-right": (markers["brow-right"], source, "browR", 67, False),
    "nose": (markers["nose"], source, "nose", 66, False),
    "pottu": (markers["pottu"], source, "pottu", 66, False),
}
for side, suffix, wrist_y, ankle_y in (("left", "L", 702, 829), ("right", "R", 692, 828)):
    parts[f"arm-{side}"] = (limit(arms[side].filter(ImageFilter.MinFilter(3)), 0, wrist_y), source, "shoulder" + suffix, 80, False)
    parts[f"hand-{side}"] = (limit(arms[side].filter(ImageFilter.MinFilter(3)), wrist_y, SIZE), source, "hand" + suffix, 81, False)
    parts[f"leg-{side}"] = (limit(legs[side].filter(ImageFilter.MinFilter(3)), 0, ankle_y + 2), source, "hip" + suffix, 20, False)
    parts[f"foot-{side}"] = (limit(legs[side].filter(ImageFilter.MinFilter(3)), ankle_y - 1, SIZE), source, "foot" + suffix, 21, False)


def prepare_face_textures():
    """Unwrap the visible lip and lid surfaces and recover the shaded irises."""
    texture_root = ROOT / "face-r1"
    texture_root.mkdir(exist_ok=True)
    u, v = np.meshgrid(np.linspace(0, 1, 128), np.linspace(0, 1, 32))
    control = [0, 0.10, 0.25, 0.50, 0.75, 0.90, 1]

    def sample(x, y):
        x0, y0 = np.floor(x).astype(int), np.floor(y).astype(int)
        dx, dy = (x - x0)[..., None], (y - y0)[..., None]
        return ((1 - dy) * ((1 - dx) * pixels[y0, x0] + dx * pixels[y0, x0 + 1])
                + dy * ((1 - dx) * pixels[y0 + 1, x0] + dx * pixels[y0 + 1, x0 + 1]))

    def strip(start_x, end_x, upper, lower, outside, knots=control):
        x = start_x + (end_x - start_x) * u
        y0, y1 = np.interp(u, knots, upper), np.interp(u, knots, lower)
        rgb = sample(x, y0 + (y1 - y0) * v)
        edge = v if outside == "top" else 1 - v
        alpha = np.clip(edge * 3, 0, 1) * np.clip(np.minimum(u, 1 - u) * 23, 0, 1)
        return np.dstack((rgb, alpha * 255)).astype("uint8")

    lip_top = [524, 527.5, 530, 531.5, 529.5, 526.5, 523]
    lip_join = [524, 531.5, 538, 542.2, 538.3, 531.5, 523]
    lip_bottom = [524, 534, 549, 555, 547.5, 534, 523]
    left_top = np.array([476, 459, 450, 446.5, 452, 463, 481])
    left_bottom = np.array([476, 482, 487, 489.5, 489, 486, 481])
    right_top = np.array([480, 463, 452, 446, 449.5, 457.5, 474])
    right_bottom = np.array([480, 485, 488, 489.5, 486.5, 481.5, 474])
    bands = [strip(457, 562, lip_top, lip_join, "top"),
             strip(457, 562, lip_join, lip_bottom, "bottom")]
    for x0, x1, top, bottom in ((409, 478, left_top, left_bottom), (543, 613, right_top, right_bottom)):
        # Keep the eye-facing edges opaque and feather the bronze into the face.
        bands.extend((strip(x0, x1, top - 9, top + 1.25, "top"),
                      strip(x0, x1, bottom - 0.8, bottom + 7.5, "bottom")))
    Image.fromarray(np.vstack(bands), "RGBA").save(texture_root / "lip-lid-bands.png", optimize=True)

    for name, x, y, radius, edge_x0, edge_x1, top, bottom in (
        ("iris-left", 451.5, 466.5, 20.7, 409, 478, left_top, left_bottom),
        ("iris-right", 566.5, 466.5, 21.2, 543, 613, right_top, right_bottom),
    ):
        dx, dy = np.meshgrid(np.linspace(-1, 1, 80), np.linspace(-1, 1, 80))
        distance = np.hypot(dx, dy)
        angle = np.arctan2(dy, dx)
        # Where the reference lid occludes the iris, reflect the visible lower
        # fibers. Reconstruct the hidden centre for independent pupil scaling.
        radial = np.clip(distance, 0.59, 0.97)
        sx = x + np.cos(angle) * radial * radius
        sy = y + np.sin(angle) * radial * radius * 1.07
        t = (sx - edge_x0) / (edge_x1 - edge_x0)
        hidden = (sy < np.interp(t, control, top) + 2.0) | (sy > np.interp(t, control, bottom) - 1)
        glint = (sy < y - 4) & (sx > x + 5)
        sy = np.where(hidden | glint, y + np.minimum(abs(sy - y), 16), sy)
        rgb = sample(sx, sy)
        # The outside limbal ring and recessed pupil seam darken gradually.
        shade = (1 - 0.5 * np.clip((distance - 0.82) / 0.18, 0, 1))
        shade *= 1 - 0.36 * np.clip((0.65 - distance) / 0.28, 0, 1)
        alpha = np.clip((1 - distance) * 35, 0, 1)
        Image.fromarray(np.dstack((rgb * shade[..., None], alpha * 255)).astype("uint8"), "RGBA").save(
            texture_root / f"{name}.png", optimize=True)
    # Preserve reference cheek relief where the animated eye and lip silhouettes
    # cannot expose old contours. Leave the full nose and active mouth area alone.
    left_cheek = mask((391, 486), (408, 488, 411, 502, 431, 503),
                      (451, 503, 450, 514, 442, 535), (434, 544, 408, 543, 397, 531))
    right_cheek = mask((571, 502), (583, 501, 607, 497, 621, 485),
                       (643, 479, 645, 515, 625, 529), (610, 554, 582, 553, 570, 540))
    cheeks = combine(left_cheek, right_cheek, np.maximum).filter(ImageFilter.GaussianBlur(6))
    cheek_image = source.copy()
    cheek_image.putalpha(cheeks)
    cheek_image.crop((366, 463, 662, 566)).save(texture_root / "cheek-relief.png", optimize=True)
    mouth_reference = Path("src/mascot/mascot-mouth-reference.json")
    mouth = json.loads(mouth_reference.read_text(encoding="utf-8-sig"))
    landmarks = mouth["mouth"]["landmarks"]
    start, end = landmarks[0]["x"], landmarks[-1]["x"]
    knots = [(point["x"] - start) / (end - start) for point in landmarks]
    upper, seam, lower = ([point[key] for point in landmarks] for key in ("upper", "seam", "lower"))
    r2_root = ROOT / "face-r2"
    r2_root.mkdir(exist_ok=True)
    Image.fromarray(np.vstack([
        strip(start, end, upper, seam, "top", knots),
        strip(start, end, seam, lower, "bottom", knots),
    ]), "RGBA").save(r2_root / "lip-bands.png", optimize=True)
    return {file.name: sha256(file.read_bytes()).hexdigest() for file in sorted(texture_root.glob("*.png"))}


def build():
    digest = sha256(SOURCE.read_bytes()).hexdigest()
    if digest != REFERENCE_SHA256 or source.size != (SIZE, SIZE):
        raise ValueError("Reference does not match the approved KWK-10H source")
    ROOT.mkdir(parents=True, exist_ok=True)
    files = {}
    for name, (alpha, image, anchor, z_order, reconstructed) in parts.items():
        rgba = image.copy()
        rgba.putalpha(alpha)
        transparent = Image.new("RGBA", rgba.size)
        transparent.paste(rgba, mask=alpha.point(lambda value: 255 if value else 0))
        path = ROOT / f"{name}.png"
        transparent.save(path, optimize=True)
        files[name] = {
            "sha256": sha256(path.read_bytes()).hexdigest(),
            "anchor": anchor,
            "zOrder": z_order,
            "bounds": list(alpha.getbbox()),
            "alphaExtrema": list(alpha.getextrema()),
            "transparentFraction": round(alpha.histogram()[0] / SIZE**2, 6),
            "maskId": name,
            "reconstructed": reconstructed,
        }
    registry = json.loads(Path("src/mascot/mascot-registry.json").read_text(encoding="utf-8"))
    design = registry["designs"]["v02"]
    manifest = {
        "productionVersion": design["productionVersion"],
        "visualApproval": design["visualApproval"],
        "faceFinish": design["faceFinish"],
        "sourceReference": {"path": SOURCE.as_posix(), "sha256": digest, "role": "visual-reference-only"},
        "canvas": {"width": SIZE, "height": SIZE},
        "extractionTransform": {"scale": 1, "translate": [0, 0], "rotation": 0},
        "plates": files,
        "faceRealismReview": {
            "path": "face-r1",
            "files": prepare_face_textures(),
            "bandOrder": ["upper lip", "lower lip", "left upper lid", "left lower lid", "right upper lid", "right lower lid"],
            "method": "Reference-aligned resampling with reconstruction only where the source lids or pupils hide iris texture."
        },
        "canonicalMouthReview": {
            "path": "face-r2/lip-bands.png",
            "sha256": sha256((ROOT / "face-r2/lip-bands.png").read_bytes()).hexdigest(),
            "landmarks": "src/mascot/mascot-mouth-reference.json",
            "bandOrder": ["upper lip", "lower lip"],
        },
    }
    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    build()
