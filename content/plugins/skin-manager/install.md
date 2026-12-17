1. Add `https://raw.githubusercontent.com/danieladov/JellyfinPluginManifest/master/manifest.json` as a plugin repository in **Dashboard → Plugins → Repositories**.
2. Find **Skin Manager** in the catalogue and install it.
3. Restart Jellyfin.
4. Open **Dashboard → Plugins → Skin Manager**, pick a theme under **Presets**, adjust it under **Customize**, and click **Apply Skin**.

Version 3 requires Jellyfin 12.0 or newer. Older servers are offered version 2, which doesn't have all of the features described here.

If your reverse proxy sets a strict `Content-Security-Policy`, you may need to allow the domains that themes load their files from, such as `cdn.jsdelivr.net`.
