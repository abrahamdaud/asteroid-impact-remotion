# Jika Asteroid Menghantam Bumi

Cinematic Remotion video based on the provided voice-over and storyboard.

## Duration
~114 seconds (synced to the VO audio)

## Resolution
1920×1080 @ 30fps

## Scenes
1. Dunia yang tenang (Earth from space)
2. Ancaman asteroid
3. Ilmuwan menyadari
4. Kepanikan global
5. Memasuki atmosfer
6. Detik-detik sebelum tabrakan
7. Tabrakan dahsyat
8. Gelombang kejut
9. Bumi memasuki kegelapan
10. Ending / refleksi

## Local development

```bash
npm install
npm run dev
```

## Render locally

```bash
npm run render
# or
npx remotion render src/index.ts AsteroidImpact out/video.mp4
```

## Render via GitHub Actions

1. Go to the **Actions** tab
2. Select **Render Asteroid Impact Video**
3. Click **Run workflow**
4. Download the artifact `asteroid-impact-video` after it finishes

## Notes
- Voice-over is included (`public/voiceover.mp3`)
- Visuals are pure React + CSS for deterministic, lightweight rendering
- Film grain + vignette applied globally for cinematic feel
