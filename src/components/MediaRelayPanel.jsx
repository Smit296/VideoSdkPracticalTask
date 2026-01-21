import { useState } from "react";
import { useMeeting } from "@videosdk.live/react-sdk";
import { authToken } from "../api";

function MediaRelayPanel({ isOpen, onClose, roomBId }) {
    const [destinationRoomId, setDestinationRoomId] = useState(roomBId || "");
    const [relayKinds, setRelayKinds] = useState({
        audio: true,
        video: true,
        share: false,
        share_audio: false,
    });
    const [isRelaying, setIsRelaying] = useState(false);
    const [relayStatus, setRelayStatus] = useState("idle");
    const [error, setError] = useState("");

    const { requestMediaRelay, stopMediaRelay, meetingId } = useMeeting();

    const handleStartRelay = async () => {
        if (!destinationRoomId.trim()) {
            setError("Please enter a destination room ID");
            return;
        }

        if (destinationRoomId === meetingId) {
            setError("Cannot relay to the same room");
            return;
        }

        const selectedKinds = Object.entries(relayKinds)
            .filter(([_, enabled]) => enabled)
            .map(([kind]) => kind);

        if (selectedKinds.length === 0) {
            setError("Please select at least one media type to relay");
            return;
        }

        setError("");
        setIsRelaying(true);

        try {
            await requestMediaRelay({
                destinationMeetingId: destinationRoomId,
                token: authToken,
                kinds: selectedKinds,
            });

            setRelayStatus("active");
        } catch (err) {
            console.error("Media relay failed:", err);
            setError("Failed to start media relay. Please check the room ID.");
        } finally {
            setIsRelaying(false);
        }
    };

    const handleStopRelay = async () => {
        setRelayStatus("stopping");
        setIsRelaying(true);

        try {
            await stopMediaRelay({
                destinationMeetingId: destinationRoomId,
            });

            setRelayStatus("idle");
        } catch (err) {
            console.error("Stop relay failed:", err);
            setError("Failed to stop media relay.");
        } finally {
            setIsRelaying(false);
        }
    };

    const toggleKind = (kind) => {
        setRelayKinds((prev) => ({
            ...prev,
            [kind]: !prev[kind],
        }));
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content relay-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>📡 Media Relay</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <p className="modal-description">
                        Relay your audio and video to another room without leaving your current room.
                        Participants in the destination room will see and hear you.
                    </p>

                    {relayStatus === "active" && (
                        <div className="relay-active-banner">
                            <span className="pulse-dot"></span>
                            Relaying to: {destinationRoomId}
                        </div>
                    )}

                    <div className="current-room-info">
                        <label>Your Room:</label>
                        <span className="room-id">{meetingId}</span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="relayDestination">Relay To Room ID:</label>
                        <input
                            id="relayDestination"
                            type="text"
                            value={destinationRoomId}
                            onChange={(e) => setDestinationRoomId(e.target.value)}
                            placeholder="Enter destination room ID"
                            className="input-field"
                            disabled={isRelaying || relayStatus === "active"}
                        />
                    </div>

                    <div className="form-group">
                        <label>Media Types to Relay:</label>
                        <div className="checkbox-group">
                            <label className={`checkbox-item ${relayKinds.audio ? "checked" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={relayKinds.audio}
                                    onChange={() => toggleKind("audio")}
                                    disabled={relayStatus === "active"}
                                />
                                🎤 Audio (Microphone)
                            </label>
                            <label className={`checkbox-item ${relayKinds.video ? "checked" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={relayKinds.video}
                                    onChange={() => toggleKind("video")}
                                    disabled={relayStatus === "active"}
                                />
                                📹 Video (Camera)
                            </label>
                            <label className={`checkbox-item ${relayKinds.share ? "checked" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={relayKinds.share}
                                    onChange={() => toggleKind("share")}
                                    disabled={relayStatus === "active"}
                                />
                                🖥️ Screen Share Video
                            </label>
                            <label className={`checkbox-item ${relayKinds.share_audio ? "checked" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={relayKinds.share_audio}
                                    onChange={() => toggleKind("share_audio")}
                                    disabled={relayStatus === "active"}
                                />
                                🔊 Screen Share Audio
                            </label>
                        </div>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                </div>

                <div className="modal-footer">
                    <button
                        className="btn btn-secondary"
                        onClick={onClose}
                        disabled={isRelaying}
                    >
                        Close
                    </button>
                    {relayStatus === "active" ? (
                        <button
                            className="btn btn-danger"
                            onClick={handleStopRelay}
                            disabled={isRelaying}
                        >
                            {isRelaying ? "Stopping..." : "Stop Relay"}
                        </button>
                    ) : (
                        <button
                            className="btn btn-primary"
                            onClick={handleStartRelay}
                            disabled={isRelaying || !destinationRoomId.trim()}
                        >
                            {isRelaying ? "Starting..." : "Start Relay"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MediaRelayPanel;
