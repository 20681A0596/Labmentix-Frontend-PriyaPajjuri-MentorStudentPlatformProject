/*function VideoRoom() {

    return (

        <div className="bg-white shadow-md p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-3">

                Video Mentorship Room

            </h2>

            <p className="text-gray-600">

                Video calling will be available after
                WebRTC signalling and secure session
                connections are implemented.

            </p>

        </div>

    );
}

export default VideoRoom;*/
import { useEffect, useRef, useState } from "react";
import {getSessionById} from "../services/sessionService";

function VideoRoom() {

    const videoRef = useRef(null);

    const streamRef = useRef(null);

    const [isCameraOn, setIsCameraOn] = useState(false);

    const [error, setError] = useState("");

    const startCamera = async () => {

        try {

            setError("");

            const stream =
                await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: true
                });

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }

            setIsCameraOn(true);

        } catch (err) {

            console.error(err);

            setError("Unable to access camera or microphone");

        }
    };

    const stopCamera = () => {

        if (streamRef.current) {

            streamRef.current.getTracks().forEach(
                track => track.stop()
            );

            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setIsCameraOn(false);
    };

    useEffect(() => {

        return () => {

            if (streamRef.current) {
                streamRef.current.getTracks().forEach(
                    track => track.stop()
                );
            }

        };

    }, []);

    return (

        <div className="bg-white shadow-md p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-4">
                Video Mentorship Room
            </h2>

            <div className="bg-black rounded-xl overflow-hidden max-w-xl">

                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full aspect-video object-cover"
                />

            </div>

            {error && (
                <p className="text-red-600 mt-3">
                    {error}
                </p>
            )}

            <div className="mt-5">

                {!isCameraOn ? (

                    <button
                        onClick={startCamera}
                        className="bg-indigo-600 text-white px-5 py-3 rounded"
                    >
                        Start Camera
                    </button>

                ) : (

                    <button
                        onClick={stopCamera}
                        className="bg-red-600 text-white px-5 py-3 rounded"
                    >
                        Stop Camera
                    </button>

                )}

            </div>

        </div>
    );
}

export default VideoRoom;/*
import { useEffect, useState } from "react";
import { getSessionById } from "../services/sessionService";

function VideoRoom({ sessionId }) {

    const [session, setSession] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadSession = async () => {

            try {
                const data = await getSessionById(sessionId);
                setSession(data);
                setError("");
            } catch (err) {
                console.error("Session loading failed:", err);
                setError("Unable to load session details");
            }
        };

        if (sessionId) {
            loadSession();
        }

    }, [sessionId]);

    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
                Video Mentorship Room
            </h2>

            {error && (
                <p className="text-red-600">{error}</p>
            )}

            {session && (
                <div>
                    <p>Session: {session.title}</p>
                    <p>Mentor: {session.mentorName}</p>
                    <p>Status: {session.status}</p>

                    {session.status === "PENDING" && (
                        <p className="text-orange-600 mt-3">
                            Waiting for mentor approval.
                        </p>
                    )}
                </div>
            )}

        </div>
    );
}

export default VideoRoom;*/