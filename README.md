# Music Player

A feature-rich music player mobile application built with React Native and Expo, featuring song search, queue management, and offline playback capabilities.

## Features

- **Song Search**: Search for millions of songs using the JioSaavn API
- **Music Playback**: Play songs with controls for play/pause, next, previous, and seek
- **Queue Management**: Manage your music queue with add, remove, and reorder functionality
- **Mini Player**: Quick access to now-playing song information
- **Shuffle & Repeat**: Control playback modes (off, one, all)
- **Offline Downloads**: Download songs for offline listening
- **Persistent Storage**: Queue and download history are saved locally

## Tech Stack

- **Frontend**: React Native with Expo
- **State Management**: Zustand
- **API**: Axios with JioSaavn API
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **Audio**: Expo AV
- **Storage**: AsyncStorage
- **Language**: TypeScript

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── MiniPlayer.tsx
│   ├── SearchBar.tsx
│   └── SongItem.tsx
├── navigation/          # Navigation setup
│   └── AppNavigator.tsx
├── screens/            # Screen components
│   ├── HomeScreen.tsx
│   ├── PlayerScreen.tsx
│   └── QueueScreen.tsx
├── services/           # API and audio services
│   ├── api.ts
│   └── audioService.ts
├── store/              # State management
│   └── musicStore.ts
├── types/              # TypeScript interfaces
│   └── index.ts
└── utils/              # Utility functions
    └── storage.ts
```

## Installation

1. **Clone the repository** (after pushing to GitHub):
   ```bash
   git clone https://github.com/YOUR_USERNAME/MusicPlayer.git
   cd MusicPlayer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

## Usage

### Running on Different Platforms

- **Android Emulator**:
  ```bash
  npm run android
  ```

- **iOS Simulator** (macOS only):
  ```bash
  npm run ios
  ```

- **Web**:
  ```bash
  npm run web
  ```

### Using the App

1. **Search Songs**: Use the search bar on the home screen to find songs
2. **Play a Song**: Tap on any song from the search results
3. **Control Playback**: Use the player screen controls
4. **Manage Queue**: Access the queue tab to see and manage upcoming songs
5. **Download Songs**: Tap the "+" button to download songs for offline listening

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## Dependencies

### Main Dependencies
- `react`: 19.1.0
- `react-native`: 0.81.5
- `expo`: ~54.0.31
- `@react-navigation/native`: ^7.1.26
- `@react-navigation/bottom-tabs`: ^7.9.0
- `@react-navigation/native-stack`: ^7.9.0
- `expo-av`: ~16.0.8
- `axios`: ^1.13.2
- `zustand`: ^5.0.10
- `@react-native-async-storage/async-storage`: ^2.2.0
- `@react-native-community/slider`: ^4.5.0

### Dev Dependencies
- `typescript`: ~5.9.2
- `@types/react`: ~19.1.0

## API

This app uses the [JioSaavn API](https://saavn.sumit.co) for fetching song data.

### Endpoints Used
- `GET /api/search/songs` - Search for songs
- `GET /api/songs/{id}` - Get song details with download URLs
- `GET /api/songs/{id}/suggestions` - Get song suggestions
- `GET /api/artists/{artistId}/songs` - Get artist songs

## Notes

- **Expo AV Deprecation**: `expo-av` will be deprecated in Expo SDK 54. Consider migrating to `expo-audio` and `expo-video` in future updates.
- **Audio URLs**: Songs are fetched from the JioSaavn API, which requires full song details to access download URLs.

## Development

### Requirements
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (installed globally)
- Android Studio (for Android development) or Xcode (for iOS development)

### Getting Started with Development

1. Install Expo CLI globally:
   ```bash
   npm install -g expo-cli
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with Expo Go app or press the respective key for emulator

## Future Enhancements

- [ ] Migrate from expo-av to expo-audio and expo-video
- [ ] Add user authentication
- [ ] Implement social features (share playlists, recommendations)
- [ ] Add equalizer controls
- [ ] Improve offline download management
- [ ] Add dark/light theme toggle

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## Contact

For questions or suggestions, please open an issue in the repository.
