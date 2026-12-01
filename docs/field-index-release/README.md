# Illustrated footer release

Published November 30, 2026 on the seven main pages of TreyHarnden.com. The Field Index replaces the green contact sections on Home and Links, and keeps booking, Now, GitHub and the public journal one click away. The static panorama and navigation come from the approved local study at `109ab63`.

- Source commit `80de736` on `codex/field-index-footer`.
- Cloudflare Pages production deployment `ce6997ef-7327-4421-9080-04cd234567cb`, project `treyharndencom-linktree`, production branch `main`. [Immutable release](https://ce6997ef.treyharndencom-linktree.pages.dev/)
- Previous production deployment `aa645073-74d1-4924-976a-2deb0f9badc9` is the rollback point. It includes the November 29 workout refresh. [Previous release](https://aa645073.treyharndencom-linktree.pages.dev/)
- All 42 public files matched the release on the apex. Focused checks on `www` and the immutable deployment also matched. `/work` still routes to Projects. The workout API matched the November 29 release byte for byte. [HTTP checks](live.json)
- WebKit verified the live footer at 1440 and 390 pixels, including artwork, ten links, focus and keyboard activation. The existing Reclaim booking page returned 200. [Desktop](desktop.webp) · [Phone](phone.webp)

Build the static export with `WORKOUTS_USE_STATIC_SNAPSHOT=true uv run --locked python scripts/export_static.py`.

## Archivo Black update

Published November 30, 2026 from `67f0658`. Archivo Black is self-hosted and replaces the shared display font on the seven main pages. The homepage name scales to its available width. The footer and narrower section headings keep readable word breaks.

- Cloudflare Pages production deployment `2f5d4979-9211-4bd0-bf0f-c16d055fb9c1`. The rollback point is `ce6997ef-7327-4421-9080-04cd234567cb`. [Immutable release](https://2f5d4979.treyharndencom-linktree.pages.dev/)
- WebKit loaded Archivo Black on all seven local pages at 320, 390 and 1440 pixels. The live Home and Links pages passed desktop and phone checks. Seventy-two HTTP comparisons matched the release across the apex, `www`, and immutable deployment. The workout API and footer art matched the prior release.
- [Archivo Black source and license](https://github.com/google/fonts/tree/main/ofl/archivoblack)

## Micro-interactions update

Published November 30, 2026 from `6641646`. Field Index links trace a line, Atlas controls show labels, and the main homepage button gives its arrow a short press animation. The compass turns the existing terrain. The training page uses one selector for its three existing periods.

- Cloudflare Pages production deployment `e18d6d19-b4b9-4ed1-b261-9fc17d5992a8`. Rollback point `2f5d4979-9211-4bd0-bf0f-c16d055fb9c1`. [Immutable release](https://e18d6d19.treyharndencom-linktree.pages.dev/)
- Seventy-six HTTP comparisons matched across the apex, `www`, and immutable deployment. Workout data and the terrain, poster and footer artwork matched the previous release byte for byte.
- Desktop and phone WebKit checks covered compass rotation, reset, tooltip timing and dismissal, arrow press and training period selection. Real keyboard input changed the compass and training period. A simulated reduced-motion preference left the Atlas paused and skipped the press animation. The original static Atlas fallback still passed.
