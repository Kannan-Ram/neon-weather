# Audio Loops Directory

This directory contains ambient audio loops for different weather conditions in the Hello Weather Neon app.

## Required Audio Files

Place the following `.ogg` audio loop files in this directory:

1. **clear.ogg** - Soft synth pad for clear weather
2. **wind.ogg** - Wind ambience for cloudy/foggy weather
3. **rain.ogg** - Rain loop for rainy weather
4. **thunder.ogg** - Thunder and heavy rain for storms

## Audio Specifications

- **Format:** OGG Vorbis (recommended for web)
- **Duration:** 10-30 seconds (seamlessly looping)
- **Sample Rate:** 44.1 kHz
- **Bit Rate:** 128-192 kbps
- **Channels:** Stereo

## Where to Find Audio

### Free Resources:

1. **Freesound.org** - https://freesound.org/
   - Search for: "rain loop", "wind ambience", "thunder loop", "ambient pad"
   - Filter by: CC0 or Creative Commons licenses

2. **OpenGameArt.org** - https://opengameart.org/
   - Browse audio section for ambient loops

3. **Zapsplat.com** - https://www.zapsplat.com/
   - Free sound effects library

4. **BBC Sound Effects** - https://sound-effects.bbcrewind.co.uk/
   - Free for personal/educational use

### Paid Resources:

1. **AudioJungle** - https://audiojungle.net/
2. **Epidemic Sound** - https://www.epidemicsound.com/
3. **Artlist** - https://artlist.io/

## How to Create Looping Audio

If your audio doesn't loop seamlessly:

1. Use **Audacity** (free):
   - Open the audio file
   - Use Effect > Crossfade Loop to create seamless loops
   - Export as OGG Vorbis

2. Use **Logic Pro** or **Ableton Live**:
   - Enable loop mode
   - Adjust start/end points for seamless looping
   - Export as OGG

## Converting to OGG Format

If you have audio in other formats (MP3, WAV):

### Using FFmpeg:
```bash
ffmpeg -i input.mp3 -c:a libvorbis -q:a 5 output.ogg
```

### Using Audacity:
1. Open audio file
2. File > Export > Export as OGG Vorbis
3. Choose quality: 5-7

## Testing Your Audio

After adding audio files:

1. Start the development server: `npm run dev`
2. Open the app in your browser
3. Grant location permission or search for a city
4. The audio should start playing based on the weather condition
5. Use the audio toggle button (bottom-right) to mute/unmute

## Fallback Behavior

If audio files are not found:
- The app will work normally without audio
- A warning will appear in the browser console
- The audio toggle will show as inactive (grayed out)

## Audio Attribution

If using Creative Commons audio, please add attribution in your project:

```markdown
## Audio Credits

- Rain Loop: [Artist Name] - CC BY 3.0
- Wind Ambience: [Artist Name] - CC0
- Thunder Loop: [Artist Name] - CC BY-SA 4.0
- Clear Pad: [Artist Name] - CC BY 3.0
```

## Need Help?

If you're having trouble with audio:

1. Check browser console for errors
2. Ensure files are named exactly: `clear.ogg`, `wind.ogg`, `rain.ogg`, `thunder.ogg`
3. Verify files are in `public/audio/loops/` directory
4. Test audio files can play in browser directly by navigating to:
   - `http://localhost:5173/audio/loops/rain.ogg`
