import { useState, useEffect } from "react";
import { useMeeting } from "@videosdk.live/react-sdk";
import ParticipantView from "./ParticipantView";
import Controls from "./Controls";
import RoomSwitchPanel from "./RoomSwitchPanel";
import MediaRelayPanel from "./MediaRelayPanel";

function MeetingView({ meetingId, onMeetingLeave, roomBId, setRoomBId }) {
    const [showSwitchPanel, setShowSwitchPanel] = useState(false);
    const [showRelayPanel, setShowRelayPanel] = useState(false);
    const [joined, setJoined] = useState(null);

    const { join, participants, localParticipant } = useMeeting({
        onMeetingJoined: () => {
            setJoined("JOINED");
        },
        onMeetingLeft: () => {
            onMeetingLeave();
        },
        onSwitchMeeting: ({ meetingId, token }) => {
            console.log("Switch meeting event received:", meetingId);
        },
        onError: (error) => {
            console.error("Meeting error:", error);
        },
    });

    useEffect(() => {
        if (joined === null) {
            setJoined("JOINING");
            join();
        }
    }, []);

    const participantIds = [...participants.keys()];

    if (joined === "JOINING") {
        return (
            <div className="meeting-view loading-state">
                <div className="loader">
                    <div className="spinner"></div>
                    <p>Joining meeting...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="meeting-view">
            <header className="meeting-header">
                <div className="header-left">
                    <span className="logo-icon-small">🎥</span>
                    <h2>VideoSDK Room</h2>
                </div>
                <div className="header-center">
                    <div className="room-info">
                        <span className="room-label">Room ID:</span>
                        <code className="room-id-header">{meetingId}</code>
                        <button
                            className="copy-btn-small"
                            onClick={() => navigator.clipboard.writeText(meetingId)}
                            title="Copy Room ID"
                        >
                            📋
                        </button>
                    </div>
                </div>
                <div className="header-right">
                    <span className="participant-count">
                        👥 {participantIds.length} participant{participantIds.length !== 1 ? 's' : ''}
                    </span>
                </div>
            </header>

            {/* Participants Grid */}
            <div className="participants-container">
                {participantIds.length === 0 ? (
                    <div className="no-participants">
                        <p>Waiting for participants...</p>
                    </div>
                ) : (
                    <div className={`participants-grid grid-${Math.min(participantIds.length, 4)}`}>
                        {participantIds.map((participantId) => (
                            <ParticipantView
                                key={participantId}
                                participantId={participantId}
                                isLocal={participantId === localParticipant?.id}
                            />
                        ))}
                    </div>
                )}
            </div>

            <Controls
                onSwitchClick={() => setShowSwitchPanel(true)}
                onRelayClick={() => setShowRelayPanel(true)}
            />

            <RoomSwitchPanel
                isOpen={showSwitchPanel}
                onClose={() => setShowSwitchPanel(false)}
                roomBId={roomBId}
                setRoomBId={setRoomBId}
            />

            <MediaRelayPanel
                isOpen={showRelayPanel}
                onClose={() => setShowRelayPanel(false)}
                roomBId={roomBId}
            />
        </div>
    );
}

export default MeetingView;
