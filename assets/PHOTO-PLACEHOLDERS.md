# Photo placeholders (replace before launch)

Source files were **not** available in the build environment at:

- `~/workspace/user/media_library/image/vsosa-speaking-maicon2.jpg` (hero)
- `~/workspace/user/media_library/image/vsosa-speaking-maicon.jpeg` (speaking section)

Current `hero-maicon.*` and `speaking-maicon.*` are solid-color stand-ins generated at build time.

**After upload, reprocess:**

1. Hero: crop bottom to remove MAICON watermark; max width 2400px WebP ~82 quality + JPEG fallback → `hero-maicon.webp` / `hero-maicon.jpg`; refresh `og-image.jpg` (1200×630 crop).
2. Speaking: max width 1600px WebP ~80 + JPEG → `speaking-maicon.webp` / `speaking-maicon.jpg`.

Do not use either photo elsewhere on the page. No filters on the speaking wide shot (watermark may remain).