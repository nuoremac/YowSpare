# YowSpare product demo

Place the final video in this directory, for example:

```text
public/videos/yowspare-demo.mp4
```

Then add this variable to the frontend environment file used for the build:

```bash
NEXT_PUBLIC_YOWSPARE_DEMO_VIDEO_URL=/videos/yowspare-demo.mp4
```

An externally hosted HTTPS video URL can be used instead. Rebuild or restart the frontend after changing the variable.
