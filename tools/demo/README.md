# Demo instance and screenshots

One command builds a throwaway Home Assistant with a made-up cigar collection and retakes every screenshot in `docs/screenshots`:

```bash
.venv/bin/python tools/demo/make_screenshots.py
```

It takes about two minutes. It needs the test venv (`requirements_test.txt`), Node 22 or newer, and Google Chrome.

What it does:

1. Starts Home Assistant from the venv on `127.0.0.1:8125`, with its config in `tools/demo/.work` (git-ignored, wiped on every run).
2. Adds Vitola from this checkout and fills it: two humidors with sensors, ten cigars, eleven purchases, 32 reviews over a year, a wishlist, supplies and a year of humidity and temperature history.
3. Makes a dashboard with the seven cards.
4. Captures the screens with headless Chrome: nine phone-sized (750×1624), the dashboard (2880×1720) and the guest page on a TV (2560×1440).
5. Stops Home Assistant.

Options: `--out DIR` saves somewhere else, `--language CODE` shows everything in another language to check a translation (use it with `--out`, so the README's screenshots stay English), `--only NAME…` takes just those screenshots, `--port N` uses another port, `--keep` leaves the demo running until Ctrl+C.

To add or change a screen, edit the `shoot(...)` lists at the end of `make_screenshots.py`: a name, a path, and optionally a line of JavaScript to click or scroll first. To change the collection, edit the tables at the top.

Every brand, store, magazine and person in the demo is invented. So are the pictures of the cigars in `photos/`: `draw_cigars.py` draws them, bands and all (run it again only to change them).

## The video

`video/` is the source of `docs/vitola-demo.mp4`, a [HyperFrames](https://hyperframes.heygen.com) project: `index.html` and the demo screens it shows, in `assets/`. `docs/vitola-demo.gif` is made from the MP4 with ffmpeg (960 pixels wide, 15 frames a second).
