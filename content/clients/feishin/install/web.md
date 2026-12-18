Use the hosted version at [feishin.vercel.app](https://feishin.vercel.app), or run it yourself with Docker:

```bash
docker run --name feishin -p 9180:9180 ghcr.io/jeffvli/feishin:latest
```

Set `SERVER_TYPE=jellyfin`, `SERVER_NAME` and `SERVER_URL` (plus `SERVER_LOCK=true`) to pre-configure and lock the server. See the [README](https://github.com/jeffvli/feishin#web-and-docker) for all options.
