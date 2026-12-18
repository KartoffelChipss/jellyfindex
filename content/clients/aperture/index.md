Apertúre is a free, open-source Jellyfin web client built with Next.js, designed for speed, simplicity and a polished look. It started from Finetic (now [Navigator](/clients/navigator)) and adds its own features and design choices on top.

You can use the hosted version in your browser or run it yourself with Docker. A hero section at the top of the home screen highlights your content, and details pages support video backdrops and theme songs.

## Features

- **Rich media:** Video backdrops, theme songs and trickplay thumbnails.
- **Playback:** A rebuilt player with automatic direct play or transcoding, and a mini player to keep watching while you browse.
- **Intro and outro skipping:** Requires the Intro Skipper plugin on your server.
- **Collections:** Support for box sets. Live TV is in progress.
- **Seerr integration:** Connect Jellyseerr or Overseerr and request titles from the discover page or search.
- **Quick Connect** sign-in.
- **Themes:** Light, dark and several color variants, such as Cinematic Theatre Black.

## Compatibility

Requires a Jellyfin server. The hosted version runs over HTTPS, so browsers block it from reaching public servers that only use HTTP. Add HTTPS to your server or self-host Apertúre. Servers on a local network usually still work over HTTP.
