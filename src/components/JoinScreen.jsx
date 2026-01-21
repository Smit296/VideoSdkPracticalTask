import { useState } from "react";
import { createMeeting, authToken } from "../api";

function JoinScreen({ onJoinRoom, roomAId, setRoomAId, roomBId, setRoomBId }) {
    const [joinRoomId, setJoinRoomId] = useState("");
    const [name, setName] = useState("");
    const [isCreatingA, setIsCreatingA] = useState(false);
    const [isCreatingB, setIsCreatingB] = useState(false);
    const [error, setError] = useState("");

    const handleCreateRoomA = async () => {
        if (!name.trim()) {
            setError("Please enter your name");
            return;
        }
        setIsCreatingA(true);
        setError("");
        try {
            const roomId = await createMeeting({ token: authToken });
            setRoomAId(roomId);
        } catch (err) {
            setError("Failed to create Room A. Check your API token.");
        }
        setIsCreatingA(false);
    };

    const handleCreateRoomB = async () => {
        setIsCreatingB(true);
        setError("");
        try {
            const roomId = await createMeeting({ token: authToken });
            setRoomBId(roomId);
        } catch (err) {
            setError("Failed to create Room B. Check your API token.");
        }
        setIsCreatingB(false);
    };

    const handleJoinRoomA = () => {
        if (!name.trim()) {
            setError("Please enter your name");
            return;
        }
        if (!roomAId) {
            setError("Please create Room A first");
            return;
        }
        onJoinRoom(roomAId, name);
    };

    const handleJoinRoomB = () => {
        if (!name.trim()) {
            setError("Please enter your name");
            return;
        }
        if (!roomBId) {
            setError("Please create Room B first");
            return;
        }
        onJoinRoom(roomBId, name);
    };

    const handleJoinCustomRoom = () => {
        if (!name.trim()) {
            setError("Please enter your name");
            return;
        }
        if (!joinRoomId.trim()) {
            setError("Please enter a room ID");
            return;
        }
        onJoinRoom(joinRoomId, name);
    };

    return (
        <div className="join-screen">
            <div className="join-container">
                <div className="logo-section">
                    <div className="logo">
                        <h1>VideoSDK Room Switch</h1>
                    </div>
                </div>

                {/* Name Input */}
                <div className="form-section">
                    <div className="form-group">
                        <label htmlFor="userName">Your Name</label>
                        <input
                            id="userName"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="input-field"
                        />
                    </div>
                </div>

                {error && <div className="error-message">{error}</div>}

                {/* Room A Section */}
                <div className="room-section room-a">
                    <h3>
                        <span className="room-badge badge-a">A</span>
                        Room A
                    </h3>

                    {roomAId ? (
                        <div className="room-created">
                            <div className="room-id-display">
                                <span className="label">Room ID:</span>
                                <code className="room-code">{roomAId}</code>
                                <button
                                    className="copy-btn"
                                    onClick={() => navigator.clipboard.writeText(roomAId)}
                                    title="Copy Room ID"
                                >
                                    📋
                                </button>
                            </div>
                            <button className="btn btn-primary" onClick={handleJoinRoomA}>
                                Join Room A
                            </button>
                        </div>
                    ) : (
                        <button
                            className="btn btn-create"
                            onClick={handleCreateRoomA}
                            disabled={isCreatingA}
                        >
                            {isCreatingA ? "Creating..." : "Create Room A"}
                        </button>
                    )}
                </div>

                {/* Room B Section */}
                <div className="room-section room-b">
                    <h3>
                        <span className="room-badge badge-b">B</span>
                        Room B
                    </h3>

                    {roomBId ? (
                        <div className="room-created">
                            <div className="room-id-display">
                                <span className="label">Room ID:</span>
                                <code className="room-code">{roomBId}</code>
                                <button
                                    className="copy-btn"
                                    onClick={() => navigator.clipboard.writeText(roomBId)}
                                    title="Copy Room ID"
                                >
                                    📋
                                </button>
                            </div>
                            <button className="btn btn-primary" onClick={handleJoinRoomB}>
                                Join Room B
                            </button>
                        </div>
                    ) : (
                        <button
                            className="btn btn-create"
                            onClick={handleCreateRoomB}
                            disabled={isCreatingB}
                        >
                            {isCreatingB ? "Creating..." : "Create Room B"}
                        </button>
                    )}
                </div>

                {/* Custom Room Join */}
                <div className="room-section room-custom">
                    <h3>
                        <span className="room-badge badge-custom">?</span>
                        Join Existing Room
                    </h3>

                    <div className="custom-join-form">
                        <input
                            type="text"
                            value={joinRoomId}
                            onChange={(e) => setJoinRoomId(e.target.value)}
                            placeholder="Enter Room ID"
                            className="input-field"
                        />
                        <button
                            className="btn btn-secondary"
                            onClick={handleJoinCustomRoom}
                            disabled={!joinRoomId.trim() || !name.trim()}
                        >
                            Join
                        </button>
                    </div>
                </div>

            
            </div>
        </div>
    );
}

export default JoinScreen;
