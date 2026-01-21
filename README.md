# VideoSDK Room Switch & Media Relay Demo

## Overview

This application demonstrates two powerful VideoSDK features for managing participants across multiple rooms:

1. Normal Room Switching: Seamlessly move a participant from Room A to Room B without page reload
2. Media Relay: Broadcast your audio/video to another room while staying in your current room

---

## Features

- Seamless Room Switching - Switch between rooms without disconnecting
- Media Relay - Broadcast your media to multiple rooms simultaneously
- Audio/Video Controls - Toggle mic and camera
- Screen Share Relay - Relay screen share to other rooms

---

## Project Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- VideoSDK account ([Sign up here](https://app.videosdk.live/))

### Installation

1.Clone the repository

   ```bash
   git clone <repository-url>
   cd videosdk-room-switch
   ```

2.Install dependencies
   ```bash
   npm install
   ```

3.Configure environment variables
   
   Create a `.env` file in the project root:
   ```env
   VITE_VIDEOSDK_TOKEN=your_videosdk_token_here
   ```
   
  - Get your token from VideoSDK Dashboard (https://app.videosdk.live/api-keys)

4. Start the development server
   ```bash
   npm run dev
   ```

5. Open in browser
   
   Navigate to `http://localhost:5173`

---

## How Room Switching Works

### Technical Implementation

Room switching uses VideoSDK's `switchTo()` method with `reInitialiseMeetingOnConfigChange` enabled on the MeetingProvider.

```jsx
<MeetingProvider
  config={{
    meetingId,
    name: "Participant Name",
    micEnabled: true,
    webcamEnabled: true,
    reInitialiseMeetingOnConfigChange: true,
  }}
  token={authToken}
>
  <MeetingView />
</MeetingProvider>
```

### Using switchTo()

```jsx
import { useMeeting } from "@videosdk.live/react-sdk";

function RoomSwitch() {
  const { switchTo } = useMeeting();

  const handleSwitch = () => {
    switchTo({
      meetingId: "new-room-id",
      token: authToken,
    });
  };

  return <button onClick={handleSwitch}>Switch Room</button>;
}
```

### What Happens During Switch

1. VideoSDK internally leaves Room A
2. Automatically joins Room B with the same participant
3. Media settings (mic/cam state) are preserved
4. No page reload or manual reconnection required

---

## How Media Relay Works

### Technical Implementation

Media Relay uses `requestMediaRelay()` and `stopMediaRelay()` methods to broadcast your streams to another room.

```jsx
import { useMeeting } from "@videosdk.live/react-sdk";

function MediaRelay() {
  const { requestMediaRelay, stopMediaRelay } = useMeeting();

  const startRelay = () => {
    requestMediaRelay({
      destinationMeetingId: "room-b-id",
      token: authToken,
      kinds: ["audio", "video"], 
      "share_audio"
    });
  };

  const stopRelay = () => {
    stopMediaRelay({
      destinationMeetingId: "room-b-id",
    });
  };

  return (
    <>
      <button onClick={startRelay}>Start Relay</button>
      <button onClick={stopRelay}>Stop Relay</button>
    </>
  );
}
```

### When to Use What
Use Room Switching when:
- You want to physically move to another room
- You're leaving the original room permanently

Use Media Relay when:
- You need to stay in your original room
- You want seamless media without reconnection


# Challenges

1. Testing Complexity: Need multiple tabs/browsers to properly test
2. Token Management: Both source and destination may need valid tokens
3. State Synchronization: UI state needs careful management during switches
4. Error Handling: Network failures need graceful handling


## Resources

- [VideoSDK Documentation](https://docs.videosdk.live/)
- [VideoSDK React SDK](https://docs.videosdk.live/react/guide/video-and-audio-calling-api-sdk/quick-start)
- [Switch Participant Guide](https://docs.videosdk.live/react/guide/video-and-audio-calling-api-sdk/features/switch-participant)
- [VideoSDK Dashboard](https://app.videosdk.live/)


## License

MIT License - feel free to use this code for your projects!

Made with using [VideoSDK](https://www.videosdk.live/)
