1. Add `https://raw.githubusercontent.com/jyourstone/jellyfin-plugin-manifest/main/manifest.json` as a plugin repository in **Dashboard → Plugins → Repositories**.
2. Find **SmartLists** in the catalogue and install it.
3. Restart Jellyfin.
4. Open **Dashboard → My Plugins → SmartLists** and create your first list in the **Create List** tab.

New releases require Jellyfin 12. Servers on Jellyfin 10.11 are offered version 12.0.1.0, which keeps working but doesn't get new features. If the plugin shows as not supported after upgrading to Jellyfin 12, update it to the latest version.

To give regular users access, also install [File Transformation](/plugins/file-transformation) and then [Plugin Pages](/plugins/plugin-pages) (version 3.0.0.0 or newer), and restart Jellyfin.
