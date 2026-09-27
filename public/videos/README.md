# YowSpare product demo

The bundled product demonstration is available at:

```text
public/videos/yowspare-demo.webm
```

It is used automatically. To override it, add this variable to the frontend environment file used for the build:

```bash
NEXT_PUBLIC_YOWSPARE_DEMO_VIDEO_URL=/videos/another-demo.webm
```

An externally hosted HTTPS video URL can be used instead. Rebuild or restart the frontend after changing the variable.
