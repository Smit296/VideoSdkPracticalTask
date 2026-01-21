import { useEffect, useRef } from "react";
import { useParticipant } from "@videosdk.live/react-sdk";

function ParticipantView({ participantId, isLocal }) {
    const micRef = useRef(null);
    const webcamRef = useRef(null);

    const {
        webcamStream,
        micStream,
        webcamOn,
        micOn,
        isLocal: isLocalParticipant,
        displayName,
    } = useParticipant(participantId);

    useEffect(() => {
        if (webcamRef.current) {
            if (webcamOn && webcamStream) {
                const mediaStream = new MediaStream();
                mediaStream.addTrack(webcamStream.track);
                webcamRef.current.srcObject = mediaStream;
                webcamRef.current
                    .play()
                    .catch((error) =>
                        console.error("webcamRef.current.play() failed", error)
                    );
            } else {
                webcamRef.current.srcObject = null;
            }
        }
    }, [webcamStream, webcamOn]);

    useEffect(() => {
        if (micRef.current) {
            if (micOn && micStream) {
                const mediaStream = new MediaStream();
                mediaStream.addTrack(micStream.track);
                micRef.current.srcObject = mediaStream;
                micRef.current
                    .play()
                    .catch((error) => console.error("micRef.current.play() failed", error));
            } else {
                micRef.current.srcObject = null;
            }
        }
    }, [micStream, micOn]);

    return (
        <div className={`participant-tile ${isLocalParticipant ? "local" : ""}`}>
            <div className="video-container">
                {webcamOn ? (
                    <video
                        ref={webcamRef}
                        autoPlay
                        playsInline
                        muted={isLocalParticipant}
                        className="video-stream"
                    />
                ) : (
                    <div className="video-placeholder">
                        <div className="avatar">
                            {displayName?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                    </div>
                )}

                {!isLocalParticipant && (
                    <audio ref={micRef} autoPlay playsInline />
                )}
            </div>

            <div className="participant-info">
                <span className="participant-name">
                    {displayName || "Participant"} {isLocalParticipant && "(You)"}
                </span>
                <div className="status-indicators">
                    <span className={`indicator ${micOn ? "on" : "off"}`}>
                        {micOn ? "🎤" : "🔇"}
                    </span>
                    <span className={`indicator ${webcamOn ? "on" : "off"}`}>
                        {webcamOn ? "📹" : "📷"}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ParticipantView;
