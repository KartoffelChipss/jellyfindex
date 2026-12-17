Media Bar adds a fullscreen slideshow to the top of the Jellyfin home screen. Each slide features a movie or show from your library with its artwork, ratings, genres, and plot, along with buttons to play it or open its details. Slides can also play trailers.

By default, the bar shows a random selection. Server admins can feature specific titles instead by choosing a playlist or providing a list of items, and can change settings such as the number of slides, how long each one is shown, and whether trailers and animations are enabled.

The slideshow itself is made by [MakD](https://github.com/MakD/Jellyfin-Media-Bar). This plugin packages it so it can be installed and configured from the dashboard, without editing Jellyfin's web files by hand. It requires the [File Transformation](/plugins/file-transformation) plugin.
