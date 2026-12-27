# Epoch · Earth through time

Explore Earth, Life and Human history in English and Persian. This repository begins with the public Epoch v39 release, with three links in the coverage and people pages adjusted to work on any host.

## Deployment for Affectionate Alien

From a clean checkout, run `python3 prepare.py` once before each build. This restores the 2,716 media assets from the checked-in ZIP files under `media/` and verifies their checksums. The script uses Python 3's standard library and needs no network access. The media files are generated locally and ignored by Git. Keep changes to original assets in the corresponding archives and update media/SHA256SUMS. For a static host, use `python3 prepare.py` as the build command and `dist` as the output directory.

Serve the contents of `dist/` at `https://affectionatealien.ai/epoch/`. The entry point is `dist/index.html`. The app is plain HTML, JavaScript, CSS and static media. No API key is required. Keep all files, credits and licenses under `dist/` together.

Use the website's normal publishing process to copy the contents of `dist/` into its static `epoch/` directory. Preserve the root website. Redirect `/epoch` to `/epoch/` while retaining the query string. Serve the directory before any catch-all application routes. Allow audio byte ranges and use appropriate content types. Keep private repository credentials in the deployment service.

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
