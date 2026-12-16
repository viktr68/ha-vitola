"""Make frontend/test/qr-fixtures.json: known-good QR codes from the Python `qrcode` library.

Run with qrcode installed (pip install qrcode), from frontend/:
    python test/make_qr_fixtures.py
The panel's own encoder (src/qr.ts) must produce the same modules (test/qr.test.ts).
(segno was tried first: it writes a zero byte after the terminator, so its padding differs
from the standard's even though both scan.)
"""

import json
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_H, ERROR_CORRECT_L, ERROR_CORRECT_M, ERROR_CORRECT_Q

LEVELS = {"L": ERROR_CORRECT_L, "M": ERROR_CORRECT_M, "Q": ERROR_CORRECT_Q, "H": ERROR_CORRECT_H}

# (text, level, mask); the version is the smallest that fits.
CASES = [
    ("hello", "M", 0),
    ("hello", "L", 5),
    ("homeassistant://navigate/vitola/cigar/0123456789abcdef0123456789abcdef", "M", 3),
    ("https://ha.example.org:8123/vitola/humidors/0123456789abcdef0123456789abcdef/shelf/Upper%20left", "M", 6),
    ("https://ha.example.org/vitola/box/0123456789abcdef0123456789abcdef/smoke", "Q", 2),
    ("Vitola — Padrón 1964 Añejo", "H", 7),
    ("x" * 300, "M", 4),  # version 10+: 16-bit length, many blocks
    ("y" * 1200, "L", 1),  # version info blocks
    ("z" * 1200, "H", 6),  # near the top
    ("w" * 500, "Q", 5),
]


def main() -> None:
    out = []
    for text, ecc, mask in CASES:
        code = qrcode.QRCode(error_correction=LEVELS[ecc], mask_pattern=mask, border=0)
        code.add_data(text.encode("utf-8"), optimize=0)
        code.make(fit=True)
        rows = ["".join("1" if m else "0" for m in row) for row in code.get_matrix()]
        out.append({"text": text, "ecc": ecc, "version": code.version, "mask": mask, "rows": rows})
    Path(__file__).with_name("qr-fixtures.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n")


if __name__ == "__main__":
    main()
