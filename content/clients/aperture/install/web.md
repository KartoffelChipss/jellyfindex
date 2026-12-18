Open the [hosted web app](https://aperture-client.vercel.app/), or self-host it with Docker:

```bash
docker run -d -p 3000:3000 --name aperture-web --restart unless-stopped akhilmulpuri/aperture-web:latest
```

Set `DEFAULT_SERVER_URL` to pre-fill your Jellyfin server's address.
