**Catalog (recommended):** Dashboard → Plugins → Repositories, add:

    https://raw.githubusercontent.com/thatsage/jellyfin-archive-on-delete/main/manifest.json

Install **Archive on Delete** from the catalog and restart Jellyfin.

**Manual:** download the zip from the [latest release](https://github.com/thatsage/jellyfin-archive-on-delete/releases/latest)
and extract the entire release ZIP — including the license files — into a folder
of your choice under `<data dir>/plugins/` (e.g. `ArchiveOnDelete`; it contains
`Jellyfin.Plugin.ArchiveOnDelete.dll`, `meta.json` and both licenses), then
restart Jellyfin. On Windows the plugin folder must stay writable by the
service account (`NT AUTHORITY\NETWORK SERVICE`); the catalog installer handles
this for you.
