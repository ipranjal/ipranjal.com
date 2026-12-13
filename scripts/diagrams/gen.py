"""Generate consistent layered architecture diagrams (Midnight Blueprint style)."""
import math, os, sys, html

OUT = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/arch/out"
os.makedirs(OUT, exist_ok=True)

# palette
TEXT = "#D8ECF8"; MUTED = "#9DA7BA"; LINE = "#B6D9FC"; EDGE = "#6E809E"
ACCENT = "#8B6CFF"; NODE_FILL = "#0E1526"; LANE_FILL = "#0A101D"; GROUP = "#B6D9FC"
FONT = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace"

W = 1120
PAD = 28
LABEL_W = 136
NODE_W = 188
CH = 7.4        # px per char, 12px mono uppercase w/ tracking
SUB_CH = 6.4    # px per char, 11px mono
LINE_H = 16
SUB_H = 14
NODE_PAD_Y = 14
LANE_GAP = 46
LANE_PAD = 22


def wrap(text, width_px, ch):
    max_chars = max(4, int(width_px // ch))
    words, lines, cur = text.split(), [], ""
    for w in words:
        if len(cur) + len(w) + (1 if cur else 0) <= max_chars:
            cur = f"{cur} {w}".strip()
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def esc(s):
    return html.escape(s, quote=True)


def build(spec):
    lanes = spec["lanes"]; cols = spec["cols"]
    usable = W - PAD * 2 - LABEL_W
    col_w = usable / cols
    nodes = {}
    # measure nodes
    for n in spec["nodes"]:
        nid, lane, col = n["id"], n["lane"], n["col"]
        span = n.get("span", 1)
        w = min(col_w * span - 22, NODE_W + (col_w * (span - 1)))
        title = wrap(n["title"].upper(), w - 24, CH)
        sub = wrap(n.get("sub", ""), w - 24, SUB_CH) if n.get("sub") else []
        h = NODE_PAD_Y * 2 + len(title) * LINE_H + (len(sub) * SUB_H + 4 if sub else 0)
        nodes[nid] = dict(n, w=w, h=h, title_lines=title, sub_lines=sub, span=span)
    # lane heights
    lane_h = {}
    for li in range(len(lanes)):
        hs = [nd["h"] for nd in nodes.values() if nd["lane"] == li]
        lane_h[li] = (max(hs) if hs else 40) + LANE_PAD * 2
    top = PAD + (34 if spec.get("title") else 0)
    lane_y = {}
    y = top
    for li in range(len(lanes)):
        lane_y[li] = y
        y += lane_h[li] + LANE_GAP
    legend_y = y - LANE_GAP + 26
    H = int(legend_y + 30)
    # position nodes
    for nd in nodes.values():
        x0 = PAD + LABEL_W + nd["col"] * col_w
        cx = x0 + col_w * nd["span"] / 2
        nd["x"] = cx - nd["w"] / 2
        nd["y"] = lane_y[nd["lane"]] + (lane_h[nd["lane"]] - nd["h"]) / 2
        nd["cx"] = cx
        nd["cy"] = nd["y"] + nd["h"] / 2

    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t d">',
           f'<title id="t">{esc(spec["name"])} architecture</title>',
           f'<desc id="d">{esc(spec["desc"])}</desc>',
           '<defs>',
           f'<marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{EDGE}"/></marker>',
           f'<marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{ACCENT}"/></marker>',
           f'<pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="{LINE}" stroke-opacity=".05"/></pattern>',
           '</defs>',
           f'<rect width="{W}" height="{H}" fill="url(#g)"/>',
           f'<g font-family="{FONT}">']
    if spec.get("title"):
        out.append(f'<text x="{PAD}" y="{PAD + 10}" fill="{MUTED}" font-size="11" letter-spacing="1.6">{esc(spec["title"].upper())}</text>')
    # lanes
    for li, name in enumerate(lanes):
        ly = lane_y[li]
        out.append(f'<rect x="{PAD}" y="{ly}" width="{W - 2 * PAD}" height="{lane_h[li]}" rx="10" fill="{LANE_FILL}" stroke="{LINE}" stroke-opacity=".08"/>')
        out.append(f'<text x="{PAD + 16}" y="{ly + lane_h[li] / 2 + 4}" fill="{MUTED}" font-size="10.5" letter-spacing="1.4">{esc(name.upper())}</text>')
    # groups (boundaries)
    for g in spec.get("groups", []):
        members = [nodes[m] for m in g["nodes"]]
        gx = max(min(m["x"] for m in members) - 14, PAD + LABEL_W - 6)
        gy = min(m["y"] for m in members) - 26
        gx2 = max(m["x"] + m["w"] for m in members) + 14
        gy2 = max(m["y"] + m["h"] for m in members) + 12
        out.append(f'<rect x="{gx}" y="{gy}" width="{gx2 - gx}" height="{gy2 - gy}" rx="10" fill="none" stroke="{GROUP}" stroke-opacity=".45" stroke-dasharray="5 5"/>')
        out.append(f'<text x="{gx2 - 12}" y="{gy + 16}" text-anchor="end" fill="{LINE}" fill-opacity=".85" font-size="10" letter-spacing="1.3">{esc(g["label"].upper())}</text>')
    # edges
    edge_svg = []
    for e in spec["edges"]:
        a, b = nodes[e[0]], nodes[e[1]]
        opts = e[2] if len(e) > 2 else {}
        hl = opts.get("hl", False)
        color = ACCENT if hl else EDGE
        sw = 2 if hl else 1.4
        marker = "h" if hl else "a"
        dash = ' stroke-dasharray="4 4"' if opts.get("dashed") else ''
        both = ' marker-start="url(#%s)"' % marker if opts.get("both") else ''
        if a["lane"] == b["lane"]:
            if b["cx"] > a["cx"]:
                x1, x2 = a["x"] + a["w"], b["x"]
            else:
                x1, x2 = a["x"], b["x"] + b["w"]
            yy = (a["cy"] + b["cy"]) / 2 if abs(a["cy"] - b["cy"]) < 4 else a["cy"]
            d = f"M{x1:.1f} {yy:.1f}H{x2 - (2 if x2 > x1 else -2):.1f}"
            lx, ly = (x1 + x2) / 2, yy - 7
        else:
            down = b["lane"] > a["lane"]
            ox = opts.get("ox", 0); tx = opts.get("tx", 0)
            sx = a["cx"] + ox
            ex = b["cx"] + tx
            y1 = a["y"] + a["h"] if down else a["y"]
            y2 = b["y"] if down else b["y"] + b["h"]
            y2a = y2 - 2 if down else y2 + 2
            if abs(sx - ex) < 1:
                d = f"M{sx:.1f} {y1:.1f}V{y2a:.1f}"
                lx, ly = sx + 8, (y1 + y2) / 2
            else:
                my = (y1 + y2) / 2 + opts.get("myo", 0)
                d = f"M{sx:.1f} {y1:.1f}V{my:.1f}H{ex:.1f}V{y2a:.1f}"
                lx, ly = (sx + ex) / 2, my - 6
        edge_svg.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}"{dash} marker-end="url(#{marker})"{both}/>')
        if opts.get("label"):
            lab = opts["label"]
            tw = len(lab) * 6.1 + 10
            anchor_x = lx
            edge_svg.append(f'<rect x="{anchor_x - tw / 2:.1f}" y="{ly - 10:.1f}" width="{tw:.1f}" height="15" rx="3" fill="{LANE_FILL}"/>')
            edge_svg.append(f'<text x="{anchor_x:.1f}" y="{ly + 1:.1f}" text-anchor="middle" fill="{ACCENT if hl else MUTED}" font-size="10">{esc(lab)}</text>')
    out.extend(edge_svg)
    # nodes
    for nd in nodes.values():
        hl = nd.get("hl", False)
        stroke = ACCENT if hl else LINE
        so = "1" if hl else ".55"
        out.append(f'<rect x="{nd["x"]:.1f}" y="{nd["y"]:.1f}" width="{nd["w"]:.1f}" height="{nd["h"]}" rx="8" fill="{NODE_FILL}" stroke="{stroke}" stroke-opacity="{so}" stroke-width="{1.6 if hl else 1.2}"/>')
        ty = nd["y"] + NODE_PAD_Y + 11
        for line in nd["title_lines"]:
            out.append(f'<text x="{nd["cx"]:.1f}" y="{ty:.1f}" text-anchor="middle" fill="{TEXT}" font-size="12" font-weight="500" letter-spacing=".5">{esc(line)}</text>')
            ty += LINE_H
        if nd["sub_lines"]:
            ty += 2
            for line in nd["sub_lines"]:
                out.append(f'<text x="{nd["cx"]:.1f}" y="{ty:.1f}" text-anchor="middle" fill="{MUTED}" font-size="11">{esc(line)}</text>')
                ty += SUB_H
    # legend
    lx = PAD
    out.append(f'<path d="M{lx} {legend_y}h26" stroke="{EDGE}" stroke-width="1.4" marker-end="url(#a)"/>')
    out.append(f'<text x="{lx + 36}" y="{legend_y + 4}" fill="{MUTED}" font-size="10.5">flow</text>')
    out.append(f'<path d="M{lx + 92} {legend_y}h26" stroke="{ACCENT}" stroke-width="2" marker-end="url(#h)"/>')
    out.append(f'<text x="{lx + 128}" y="{legend_y + 4}" fill="{MUTED}" font-size="10.5">{esc(spec.get("key", "key path"))}</text>')
    if spec.get("groups"):
        gx = lx + 128 + len(spec.get("key", "key path")) * 6.4 + 30
        out.append(f'<rect x="{gx}" y="{legend_y - 6}" width="22" height="12" rx="3" fill="none" stroke="{GROUP}" stroke-opacity=".45" stroke-dasharray="4 3"/>')
        out.append(f'<text x="{gx + 32}" y="{legend_y + 4}" fill="{MUTED}" font-size="10.5">boundary</text>')
    out.append('</g></svg>')
    return "\n".join(out), H


if __name__ == "__main__":
    from specs import SPECS
    sizes = {}
    for slug, spec in SPECS.items():
        svg, h = build(spec)
        with open(os.path.join(OUT, f"arch-{slug}.svg"), "w") as f:
            f.write(svg)
        sizes[slug] = h
    print(sizes)
