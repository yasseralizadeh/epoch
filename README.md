# Epoch · Earth through time

Explore Earth, Life and Human history in English and Persian. This repository begins with the public Epoch v39 release, with three links in the coverage and people pages adjusted to work on any host.

## Deployment

Deployed automatically from `main` to [affectionatealien.ai/epoch/](https://affectionatealien.ai/epoch/) via the repo's Dockerfile. Railway runs `python3 -I prepare.py`, then Caddy serves only `dist/`. The website forwards requests under `/epoch/`. Keep asset paths relative and preserve query strings on redirects.

From a clean checkout, run `python3 prepare.py` to restore the media files and verify their checksums. It requires only the Python standard library. Keep each asset in one archive under `media/` and update `media/SHA256SUMS` when media changes. Change the URL version or filename when replacing a cached recording. Keep all files, credits and licenses under `dist/` together.

Before publishing, test the English and Persian versions on a staging host. Open `/epoch/?lang=fa&scene=217` to check Ibn Sina, then switch to English. Check the timeline, globe, Library, stories, audio controls and Details. Bookmarks are browser-local and tied to the host.

## Development

After preparing the media, for a local preview run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8080/.

Run the following checks from the repository root using Node.js.

```sh
node render/test-datelines.cjs
node render/test-persian.cjs
node render/test-opening.cjs
```

The render directory contains maintenance scripts and review notes. Keep it outside the public document root. Original recording sessions, continuation files and credentials are excluded. Publish only reviewed audio. The original hosted release and this repository do not update each other automatically.
