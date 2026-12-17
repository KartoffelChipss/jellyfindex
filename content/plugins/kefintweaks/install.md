KefinTweaks isn't installed from the plugin catalogue. It is added as a script to the JavaScript Injector plugin.

1. Install the [JavaScript Injector](/plugins/javascript-injector) plugin. KefinTweaks also recommends [File Transformation](/plugins/file-transformation) to avoid file permission issues, but current versions of JavaScript Injector work without it.
2. Add a new script in the JavaScript Injector settings, paste the following code, and save:
    ```javascript
    const script = document.createElement('script');
    script.src = `https://cdn.jsdelivr.net/gh/ranaldsgift/KefinTweaks@latest/kefinTweaks-plugin.js`;
    script.async = true;
    document.head.appendChild(script);
    ```
3. Refresh the page, then open the plugins page in the dashboard and select **KefinTweaks**.
4. Choose a version and click **Install**.

The script is loaded from the jsDelivr CDN and `@latest` always follows the newest release. See the [README](https://github.com/ranaldsgift/KefinTweaks#installation) if you would rather host it yourself.
