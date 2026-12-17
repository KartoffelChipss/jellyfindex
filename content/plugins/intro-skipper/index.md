Intro Skipper analyzes the media in your library to find intros and credits. It compares audio fingerprints between episodes of a season to spot the parts they share, and can also use chapter information and black frames. All analysis runs locally on your own server.

The results are stored as Jellyfin media segments, so any client that supports them can offer a skip button or skip automatically, depending on each user's playback settings. A dashboard page lets you review the detected timestamps, correct them by hand, or turn off automatic detection for individual items.

Some optional web client tweaks, such as changing how long the skip button stays visible, need the [File Transformation](/plugins/file-transformation) plugin. Everything else works without it.
