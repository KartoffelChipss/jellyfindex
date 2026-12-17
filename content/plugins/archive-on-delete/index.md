Archive on Delete frees up disk space without losing your Jellyfin collection.
Deleting a title replaces its media file with a tiny (~3 kB) stub — the library
item, metadata and watch history stay. Delete an archived title again to remove
the stub and entry for good; a deletion record remains, so it can still be
re-requested.

Press Play to request the title back through Radarr, Sonarr or Seerr (all
optional), or drop the real file back at its recorded path — restoration is
recognized during Jellyfin's library scans (no additional scheduled task).
Movies, TV, anime, seasons and series; standard Jellyfin clients work as-is.
Markers clean up on verified restore. Standalone: nothing required unless you
configure a provider.

Not a backup: the original media file is removed. Source is MIT; compiled
binaries are GPL-3.0 (they link against Jellyfin's GPLv3 assemblies).
