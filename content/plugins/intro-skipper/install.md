1. Add `https://intro-skipper.org/manifest.json` as a plugin repository in **Dashboard → Plugins → Repositories**. Jellyfin is automatically offered a release that matches its version.
2. Find **Intro Skipper** in the catalogue and install it.
3. Restart Jellyfin.
4. Go to **Dashboard → Scheduled Tasks** and run **Detect and Analyze Media Segments** to start the first analysis.

The current release requires Jellyfin 12.4.0 or newer and Jellyfin's own `ffmpeg` build (7.1.3-1 or newer). The official and LinuxServer.io Docker images already include it. See the [installation guide](https://github.com/intro-skipper/intro-skipper/wiki/Installation) for other setups.
