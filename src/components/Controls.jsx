import { useMeeting } from "@videosdk.live/react-sdk";

function Controls({ onSwitchClick, onRelayClick }) {
    const { leave, toggleMic, toggleWebcam, localMicOn, localWebcamOn } = useMeeting();

    return (
        <div className="controls-container">
            <div className="controls-group">
                <button
                    onClick={() => toggleMic()}
                    className={`control-btn ${localMicOn ? "active" : "inactive"}`}
                    title={localMicOn ? "Mute Mic" : "Unmute Mic"}
                >
                    {localMicOn ? "🎤 Mic On" : "🔇 Mic Off"}
                </button>

                <button
                    onClick={() => toggleWebcam()}
                    className={`control-btn ${localWebcamOn ? "active" : "inactive"}`}
                    title={localWebcamOn ? "Turn Off Camera" : "Turn On Camera"}
                >
                    {localWebcamOn ? "📹 Cam On" : "📷 Cam Off"}
                </button>

                <button
                    onClick={() => leave()}
                    className="control-btn leave-btn"
                    title="Leave Meeting"
                >
                    🚪 Leave
                </button>
            </div>

            <div className="controls-group special-controls">
                <button
                    onClick={onSwitchClick}
                    className="control-btn switch-btn"
                    title="Switch to Another Room"
                >
                    🔄 Switch Room
                </button>

                <button
                    onClick={onRelayClick}
                    className="control-btn relay-btn"
                    title="Media Relay Settings"
                >
                    📡 Media Relay
                </button>
            </div>
        </div>
    );
}

export default Controls;
