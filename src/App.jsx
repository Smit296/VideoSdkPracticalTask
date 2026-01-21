import { useState } from "react";
import { MeetingProvider } from "@videosdk.live/react-sdk";
import { authToken } from "./api";
import JoinScreen from "./components/JoinScreen";
import MeetingView from "./components/MeetingView";
import "./index.css";

function App() {
  const [meetingId, setMeetingId] = useState(null);
  const [participantName, setParticipantName] = useState("");
  const [roomAId, setRoomAId] = useState(null);
  const [roomBId, setRoomBId] = useState(null);

  const handleJoinRoom = (roomId, name) => {
    setMeetingId(roomId);
    setParticipantName(name);
  };

  const handleMeetingLeave = () => {
    setMeetingId(null);
  };

  if (!authToken) {
    return (
      <div className="error-screen">
        <div className="error-container">
          <h1>Configuration Required</h1>
          <p>VideoSDK API token is not configured.</p>
          <div className="setup-instructions">
            <h3>Setup Instructions:</h3>
            <ol>
              <li>Go to <a href="https://app.videosdk.live/api-keys" target="_blank" rel="noopener noreferrer">VideoSDK Dashboard</a></li>
              <li>Create or copy your API token</li>
              <li>Create a <code>.env</code> file in the project root</li>
              <li>Add: <code>VITE_VIDEOSDK_TOKEN=your_token_here</code></li>
              <li>Restart the development server</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {meetingId ? (
        <MeetingProvider
          config={{
            meetingId,
            micEnabled: true,
            webcamEnabled: true,
            name: participantName || "Guest",
            reInitialiseMeetingOnConfigChange: true, 
          }}
          token={authToken}
        >
          <MeetingView
            meetingId={meetingId}
            onMeetingLeave={handleMeetingLeave}
            roomBId={roomBId}
            setRoomBId={setRoomBId}
          />
        </MeetingProvider>
      ) : (
        <JoinScreen
          onJoinRoom={handleJoinRoom}
          roomAId={roomAId}
          setRoomAId={setRoomAId}
          roomBId={roomBId}
          setRoomBId={setRoomBId}
        />
      )}
    </div>
  );
}

export default App;
