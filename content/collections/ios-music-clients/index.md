Jellyfin's general-purpose iOS apps can play music, but they're built around movies and shows. If your server is mostly a music library, a dedicated music client gives you a proper queue, offline downloads, and a player that works from the lock screen and in the car.

There are only a handful of music-first Jellyfin clients that you can actually install on an iPhone, and they make very different trade-offs. One feels like a premium, native app. One lets you change almost everything. One sits in between. Which one is right depends on what you care about more: polish, control, or keeping things free and open source.

## How we tested

We installed each app on an iPhone, connected it to the same Jellyfin music library, and used it for everyday listening: browsing, building and playing playlists, discovering music in the library, and downloading albums for offline listening. We paid particular attention to how each app copes with things that commonly go wrong with Jellyfin libraries, like playlists that contain videos or are empty.

All three apps say they support CarPlay, but we didn't test it in a car, so we can't vouch for how well it works.

## What we left out

[**Coppelia**](/clients/coppelia) lists iOS as a platform, but it isn't on the App Store or TestFlight, and we couldn't build it ourselves with our own signing certificates. It also doesn't support CarPlay. For now, iOS support looks like a side effect of it being built with Flutter rather than something the project fully supports, so we can't recommend it on iPhone.

Video-first apps that also play music, like Infuse or Plezy, are left out on purpose. They work, but they aren't the best way to listen to a music library.
