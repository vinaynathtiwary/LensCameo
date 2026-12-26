# Adding approved work

Only the static export in `out/` is website output. Keep originals, consent records, private details and unpublished media outside `public/`. The project list is source-controlled. Keep confidential text out of it even for drafts. Local input media under `portfolio/media/` is ignored by Git. Back it up separately and restore it before rebuilding on another machine.

1. Confirm that this is genuine studio work approved for public use, including the title, credits, location, faces, children, logos, music and footage. Check backgrounds, plates, documents, GPS and identifying details. Keep a separate permission record with the project ID. Never put restricted work in the public folder.
2. Choose a permanent lowercase ID with hyphens. Avoid `photo` and `film`. Make `portfolio/media/<id>/` and place only the intended files there. Use simple lowercase filenames with letters, numbers, underscores and hyphens. Use JPEG, PNG or WebP photographs. For films supply a web-ready MP4 or WebM, a matching poster and WebVTT captions when available. Remove sensitive metadata from film and caption files yourself. They are copied unchanged.
3. Edit [projects.json](projects.json). It starts as an empty array. Copy one or both draft shapes below into the array, replace all uppercase instructions and change the IDs. Array order sets project and photo order. The photo cover is a zero-based index. Omit location or duration when unknown. The optional film uploadDate should be a verified ISO date. Select featured only for work to show on Home.

```json
[
  {
    "id": "replace-photo-id",
    "status": "draft",
    "publicUseApproved": false,
    "category": "weddings-pre-weddings",
    "format": "photo",
    "title": "APPROVED TITLE",
    "summary": "SHORT APPROVED DESCRIPTION",
    "featured": true,
    "cover": 0,
    "photos": [
      {"file": "cover.jpg", "alt": "DESCRIBE THE FRAME"},
      {"file": "second.jpg", "alt": "DESCRIBE THE FRAME", "caption": "OPTIONAL CAPTION"}
    ]
  },
  {
    "id": "replace-film-id",
    "status": "draft",
    "publicUseApproved": false,
    "category": "brands",
    "format": "film",
    "title": "APPROVED TITLE",
    "summary": "SHORT APPROVED DESCRIPTION",
    "featured": false,
    "poster": {"file": "poster.jpg", "alt": "DESCRIBE THE POSTER"},
    "video": "film.mp4",
    "captions": "captions.vtt"
  }
]
```

Both formats support `weddings-pre-weddings`, `birthdays-family`, `automotive`, `documentaries` and `brands`. Use `portraits` for photo only and `social-videos` for film only. Remove the captions property if no file exists. Supply captions before releasing spoken content.

4. After approval set `status` to `published` and `publicUseApproved` to true. These flags select local export content. They do not upload anything. From the project root with the installed dependencies run

```powershell
npm.cmd run build
npm.cmd run check:static
```

The first command prepares ignored data/approved.json, prerenders pages and writes only selected media to out/portfolio. Sharp, already present with Next, creates orientation-corrected WebP derivatives without source metadata. Small images are up to 800 px wide and full images fit a 2048 px square. Inspect faces, framing, file sizes and colour. Aim for lightweight thumbnails and compressed films. Avoid editing media mid-build. Discard failed or interrupted output. Never share the source tree, .next or a partial build.

5. Review the local export at /work/<id>, its collection and Home if featured. A static preview tool must resolve /work to work.html and serve root-relative files. Double-clicking HTML does not reproduce site navigation. Check keyboard, swipe, Escape, sound, captions, fullscreen, Back, image descriptions and the enquiry draft without sending. Check film encoding and rights manually. Filename and file checks cannot establish playback or permission.
6. To withdraw, mark the item archived or revoke approval, rebuild and check the project HTML, media and sitemap entry are gone. Do not merge old exports into new ones. A local rebuild cannot recall previously distributed copies.

## Release handoff

Only after separate authorization, retain a known-good complete static snapshot and replace the site with the reviewed out/ tree. Verify clean URLs, 404.html, correct PNG type for extensionless /share files, film byte ranges, HTTPS and deep links with the hosting owner. Roll back by restoring the previous approved snapshot only if its content is still cleared for use. No runtime Next server or CMS is required.
