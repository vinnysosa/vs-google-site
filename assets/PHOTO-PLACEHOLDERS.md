# MAICON photos — processed Dec 8, 2026

**Originals (committed for safekeeping):** `assets/source/`

| File | Role |
|------|------|
| `vsosa-speaking-maicon2.jpeg` | Hero source (full resolution) |
| `vsosa-speaking-maicon.jpeg` | Speaking & Press source (full resolution) |

Legacy 1024px JPEGs (`*-closeup.jpg`, `*-wide.jpg`) are kept for reference only.

**Site assets:**

| Output | Processing |
|--------|------------|
| `hero-maicon.jpg` / `.webp` | Bottom ~20% cropped to remove MAICON watermark; max width 2400, quality ~82 |
| `speaking-maicon.jpg` / `.webp` | Full frame, MAICON branding kept; max width 1600, quality ~80 |
| `og-image.jpg` | 1200×630 center crop from processed hero |

Re-run processing from `assets/source/*.jpeg` when originals change (see repo `scripts/reprocess-maicon.py` if present).