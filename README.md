# Video Upload & Player UI

A modern web application for uploading videos and previewing them with a fully functional custom video player. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Video Upload Form**: Upload video files with title and description
- **Custom Video Player**: Modern, responsive video player with intuitive controls
- **Playback Controls**: Play/pause button with visual feedback
- **Progress Bar**: Seek through video with real-time progress tracking
- **Time Display**: Current time and total duration indicators
- **Volume Control**: Adjust volume with slider and mute/unmute button
- **Fullscreen Support**: View videos in fullscreen mode
- **Supported Formats**: MP4, WebM, OGG
- **Dark Theme UI**: Modern dark theme with gradient background
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: ARIA labels for all interactive controls

## Project Structure

```
├── index.html      # Main HTML structure
├── script.js       # JavaScript functionality and event handlers
├── styles.css      # Styling and layout
└── README.md       # This file
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. No build process or dependencies required - it's ready to use!

## Usage

1. **Upload a Video**:
   - Enter a video title in the "Title" field
   - Add a description in the "Description" field
   - Click "Choose File" and select a video file from your computer
   - Click "Upload and Preview" to load the video

2. **Control Playback**:
   - **Play/Pause**: Click the play button to start/stop playback
   - **Seek**: Click or drag on the progress bar to jump to a specific time
   - **Volume**: Use the volume slider to adjust audio level
   - **Mute**: Click the speaker icon to mute/unmute audio
   - **Fullscreen**: Click the fullscreen button to expand to full screen

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technical Details

### HTML (`index.html`)
- Semantic HTML5 structure
- Video element for media playback
- Form inputs for video metadata
- Interactive control buttons and sliders

### JavaScript (`script.js`)
- Event listeners for form submission and user interactions
- Time formatting utility function
- Video metadata management
- Player state tracking and control synchronization
- URL object management for file uploads

### CSS (`styles.css`)
- CSS custom properties (variables) for theming
- Flexbox and CSS Grid layouts
- Responsive design with `clamp()` function
- Dark theme with gradient background
- Accessible focus states for keyboard navigation

## Key Functionality

- **File Upload Handling**: Uses Blob URL API to handle local file uploads
- **Time Synchronization**: Automatically updates progress bar and time displays
- **Overlay Management**: Shows placeholder overlay until video is uploaded
- **Control State**: Disables/enables controls based on video load state
- **Memory Management**: Properly revokes object URLs to prevent memory leaks

## Notes

- Videos are loaded into memory as Blob URLs from local file selection
- No backend server is required - everything runs client-side
- Maximum file size depends on your browser's memory capabilities
- Video metadata is not persisted - refresh to reset

## Future Enhancement Ideas

- Save video library to localStorage
- Support for drag-and-drop uploads
- Subtitle/caption support
- Video quality selector
- Playback speed control
- Keyboard shortcuts
- Share functionality
- Video thumbnail generation

## License

This project is open source and available for personal and educational use.
