# sounds

This directory is for sound assets (click, correct, incorrect, success, optional background music).

How to add local sounds:
1. Put your audio files in this directory, e.g. `assets/sounds/click.ogg`.
2. Edit `assets/js/init-audio.js` and change the `soundFiles` URLs to point to local files.
3. Commit and push; the site will use local files and work offline.

Notes:
- Recommended formats: .ogg or .mp3. Keep files short (<200KB) for quick loading.
- Ensure you have the right to include the audio (public domain, CC0, or your own recordings).
