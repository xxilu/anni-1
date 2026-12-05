"""Create the JavaScript file list for the static anniversary album."""
import json
from pathlib import Path

ASSET_ROOT = Path(__file__).resolve().parents[1] / "assets" / "y1"
SCRIPT_OUTPUT = ASSET_ROOT / "manifest.js"

manifest = {}
for month in range(1, 13):
    folder = ASSET_ROOT / str(month)
    manifest[str(month)] = sorted(
        (file.name for file in folder.iterdir() if file.is_file() and file.suffix.lower() == ".jpg"),
        key=str.casefold,
    ) if folder.is_dir() else []

manifest_json = json.dumps(manifest, ensure_ascii=False, indent=2)
SCRIPT_OUTPUT.write_text(f"window.ANNIVERSARY_ALBUM = {manifest_json};\n", encoding="utf-8")
print(f"Wrote {SCRIPT_OUTPUT.relative_to(ASSET_ROOT.parent.parent)}")
