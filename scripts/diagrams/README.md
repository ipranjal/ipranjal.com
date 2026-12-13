# Architecture diagram generator

Makes the layered "Midnight Blueprint" diagrams used in case studies and notes, so every diagram on the site looks the same.

```sh
cd scripts/diagrams
python3 gen.py ../../src/illustrations   # writes arch-<key>.svg for every entry in specs.py, prints heights
```

- Add a diagram: add an entry to `SPECS` in `specs.py` with `lanes`, `cols`, `nodes` (`lane`, `col`, optional `span`, `title`, `sub`, `hl`), `edges` (`(from, to, {hl, label, ox, tx, myo})`) and optional `groups` (dashed boundaries such as "AWS account").
- `hl: True` marks the one key path (violet). Keep one highlighted path per diagram.
- Width is always 1120. After generating, update `src/components/ArchitectureDiagram.astro` with the printed height.
- Check it renders: `python3 -c "import cairosvg; cairosvg.svg2png(url='x.svg', write_to='x.png', background_color='#111827')"` (pip install cairosvg).
- Rules: titles short (they wrap at about 22 characters), no claims that aren't true, lane names describe layers (Clients, Edge, Core, Data, AI, Ops).
