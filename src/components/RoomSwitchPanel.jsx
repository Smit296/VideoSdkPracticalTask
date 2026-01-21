import { useState } from "react";
import { useMeeting } from "@videosdk.live/react-sdk";
import { authToken } from "../api";

function RoomSwitchPanel({ isOpen, onClose, roomBId, setRoomBId }) {
    const [destinationRoomId, setDestinationRoomId] = useState(roomBId || "");
    const [isSwitching, setIsSwitching] = useState(false);
    const [error, setError] = useState("");

    const { switchTo, meetingId } = useMeeting();

    const handleSwitch = async () => {
        if (!destinationRoomId.trim()) {
            setError("Please enter a destination room ID");
            return;
        }

        if (destinationRoomId === meetingId) {
            setError("You are already in this room");
            return;
        }

        setError("");
        setIsSwitching(true);

        try {
            if (setRoomBId) {
                setRoomBId(destinationRoomId);
            }

            await switchTo({
                meetingId: destinationRoomId,
                token: authToken,
            });

            onClose();
        } catch (err) {
            console.error("Switch failed:", err);
            setError("Failed to switch rooms. Please check the room ID.");
        } finally {
            setIsSwitching(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>🔄 Switch Room</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <p className="modal-description">
                        Switch seamlessly to another room without disconnecting. Your media
                        settings will be preserved during the transition.
                    </p>

                    <div className="current-room-info">
                        <label>Current Room:</label>
                        <span className="room-id">{meetingId}</span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="destinationRoom">Destination Room ID:</label>
                        <input
                            id="destinationRoom"
                            type="text"
                            value={destinationRoomId}
                            onChange={(e) => setDestinationRoomId(e.target.value)}
                            placeholder="Enter room ID to switch to"
                            className="input-field"
                            disabled={isSwitching}
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <div className="info-box">
                        <strong>ℹ️ How it works:</strong>
                        <ul>
                            <li>You will leave the current room</li>
                            <li>Automatically join the destination room</li>
                            <li>No page reload required</li>
                            <li>Brief transition delay may occur</li>
                        </ul>
                    </div>
                </div>

                <div className="modal-footer">
                    <button
                        className="btn btn-secondary"
                        onClick={onClose}
                        disabled={isSwitching}
                    >
                        Cancel
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={handleSwitch}
                        disabled={isSwitching || !destinationRoomId.trim()}
                    >
                        {isSwitching ? "Switching..." : "Switch Room"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RoomSwitchPanel;
