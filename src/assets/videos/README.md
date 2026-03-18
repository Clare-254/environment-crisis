# Videos Folder

This folder is for storing video files used in the EcoWeather environmental awareness project.

## Supported Video Formats:
- MP4 (recommended)
- WebM
- OGG

## Usage:

Import videos in your React components like this:

```jsx
import videoFile from '../assets/videos/your-video.mp4';

// Then use in JSX:
<video src={videoFile} controls className="w-full h-auto" />
```

Or use with require():

```jsx
url: require('../assets/videos/your-video.mp4')
```

## Video Optimization Tips:
- Compress videos to reduce file size
- Use appropriate resolution (720p-1080p for web)
- Consider video formats for browser compatibility
- Add poster images for better UX

## Current Videos:

Add your video files here and update the imports in your components accordingly.
