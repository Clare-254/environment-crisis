# Audio Folder

This folder is for storing audio files used in the EcoWeather environmental awareness project.

## Supported Audio Formats:
- MP3 (recommended)
- WAV
- OGG
- M4A

## Usage:

Import audio files in your React components like this:

```jsx
import audioFile from '../assets/audio/your-audio.mp3';

// For audio elements:
<audio src={audioFile} controls className="w-full" />

// Or use with require():
url: require('../assets/audio/your-audio.mp3')
```

## Audio Optimization Tips:
- Use MP3 format for best browser compatibility
- Compress audio to reduce file size
- Consider audio quality vs file size trade-off
- Add transcripts for accessibility

## Current Audio Files:

Add your audio files here and update the imports in your components accordingly.
