# Seed Editor

A game editor that runs in the browser, modelled on Blender, Unreal and Unity. It has a viewport, an outliner, a details panel and a content browser, plus play mode, characters with a character creator (anime, realistic and chibi), scripting and prefabs.

## Put it on GitHub Pages

1. Create a new **public** repository on GitHub, for example `seed-editor`.
2. Choose **Add file → Upload files**, drag in **everything in this folder** (including `.nojekyll`), then click **Commit changes**.
3. Open **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**, then click **Save**.
4. After a minute or so it will be live at `https://YOUR-USERNAME.github.io/seed-editor/`.

## Install it like an app

- **Android / Chrome:** open the site, then use the ⋮ menu and choose **Add to Home screen** (or **Install app**).
- **iPhone / iPad:** open the site in Safari, then tap Share and choose **Add to Home Screen**.
- **Desktop Chrome / Edge:** click the install icon in the address bar.

Open it online once and the editor plus its 3D library are cached, so after that it works offline too.

## Updating

Replace `index.html` with the new version, then commit. If you have also changed `sw.js`, bump the `CACHE` name (for example `seed-editor-v2`) so installed copies pick up the update.

## Notes

- Your work autosaves in that browser's storage. Clearing browser data or uninstalling the app can wipe it, so back up with **File → Save project file…** (Ctrl Shift S).
- A project file (`.seed.json`) holds everything: scene, characters, prefabs, scripts and imported models. Open it on any device or copy (including the Claude artifact) with **File → Open project file…** (Ctrl O), or send it to someone else.
- **File → Export as .glb** downloads properly on the Pages version, which the artifact preview can't do.
