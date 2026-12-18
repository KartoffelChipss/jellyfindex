Download the Linux build from the [latest release](https://github.com/jellyflix-app/jellyflix/releases/latest) (built for Ubuntu 24.04) and extract it. Then install the runtime dependencies:

```bash
sudo apt install libjsoncpp-dev libsecret-1-0 libmpv-dev mpv
```

Jellyflix stores your credentials in the system keyring, so you need a keyring service such as GNOME Keyring or KWallet. If it can't find `libmpv`, see the [README](https://github.com/jellyflix-app/jellyflix#linux) for a workaround.
