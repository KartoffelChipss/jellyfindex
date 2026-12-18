Try the [hosted web build](https://donutware.github.io/Fladder/) (it only connects to `https` servers), or self-host it with Docker:

```bash
docker run -p 80:80 ghcr.io/donutware/fladder:latest
```

Set `BASE_URL` to your Jellyfin address to lock the web app to that server, and optionally `SEERR_BASE_URL` for Seerr. A rootless image is also available as `ghcr.io/donutware/fladder-rootless:latest`. See the [installation guide](https://github.com/DonutWare/Fladder/blob/develop/INSTALL.md#docker) for details.
