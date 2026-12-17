JavaScript Injector lets server admins add their own scripts to the Jellyfin web client. You can manage any number of snippets from one settings page, turn each one on or off without deleting it, and limit scripts to logged-in users. Changes take effect after a browser refresh, and Jellyfin's web files aren't modified.

Scripts can be pasted in directly, or loaded from a URL or as an ES module. Other plugins can also use it to register their own scripts. Projects such as [KefinTweaks](/plugins/kefintweaks) rely on it to run.

Custom scripts have full access to the web client of everyone who uses your server, so only add code that you trust. The plugin builds on the original [Custom JavaScript plugin](https://github.com/johnpc/jellyfin-plugin-custom-javascript) by johnpc.
