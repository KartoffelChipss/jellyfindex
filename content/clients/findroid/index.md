Findroid is a third-party Android client for Jellyfin with a completely native interface for browsing and playing movies and series. It is developed by Jarne Demeulemeester in his spare time and is still in an early stage, so expect some rough edges.

Playback is direct play only (no transcoding) and can use either ExoPlayer or mpv. ExoPlayer covers the common video, audio and subtitle formats, with support depending on your device, while mpv adds broader container and codec coverage and can optionally be forced to software decoding when hardware decoding causes issues.

## Features

- **Native interface:** Browse movies, series, seasons and episodes in a fully native Android UI.
- **Offline downloads:** Download media to watch without a connection.
- **Two player engines:** ExoPlayer with FFmpeg audio extension, or mpv with optional software decoding.
- **Subtitles:** SRT, VTT, SSA/ASS and PGS support, plus DVDSUB when using mpv. SSA/ASS styling is limited in ExoPlayer.
- **Picture-in-picture mode** for watching while using other apps.
- **Chapters:** Timeline markers and chapter navigation gestures.
- **Trickplay:** Video previews while seeking.
- **Media segments:** Skip button and optional auto skip for intros and outros.

## Planned

Android TV support, SyncPlay and Chromecast are on the roadmap but not available yet.

## Compatibility

Requires a recent Jellyfin server (the project lists version 12.0 or higher). Music is not supported.
