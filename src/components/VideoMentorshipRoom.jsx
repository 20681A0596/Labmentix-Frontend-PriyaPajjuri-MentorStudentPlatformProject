import React, { useEffect, useRef, useState } from "react";

import {
    FaMicrophone,
    FaMicrophoneSlash,
    FaVideo,
    FaVideoSlash,
    FaPhoneSlash
} from "react-icons/fa";

import { getSessionById } from "../services/sessionService";

// For local development.
// For production, configure this with your secure WebSocket URL.
const VIDEO_WS_URL =
    import.meta.env.VITE_WS_BASE_URL || "ws://localhost:8080";

export default function VideoMentorshipRoom({
                                                sessionId,
                                                sessionData
                                            }) {

    // ======================================
    // REFERENCES
    // ======================================

    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);

    const socketRef = useRef(null);
    const peerRef = useRef(null);
    const streamRef = useRef(null);

    const pendingIceRef = useRef([]);

    const mountedRef = useRef(false);
    const joiningRef = useRef(false);
    const inCallRef = useRef(false);
    const mediaLoadingRef = useRef(false);

    // ======================================
    // STATES
    // ======================================

    const [session, setSession] = useState(sessionData || null);

    const [status, setStatus] = useState(
        "Loading session details..."
    );

    const [inCall, setInCall] = useState(false);
    const [joining, setJoining] = useState(false);

    const [micEnabled, setMicEnabled] = useState(false);
    const [cameraEnabled, setCameraEnabled] = useState(false);

    const [mediaReady, setMediaReady] = useState(false);
    const [mediaLoading, setMediaLoading] = useState(false);

    const currentSession = session || sessionData;

    const sessionActive =
        currentSession?.status === "IN_PROGRESS";

    const terminalStatuses = [
        "COMPLETED",
        "REJECTED",
        "CANCELLED"
    ];

    // ======================================
    // ATTACH LOCAL VIDEO
    // ======================================

    async function attachLocalVideo(stream) {

        if (!localVideoRef.current || !stream) return;

        localVideoRef.current.srcObject = stream;
        localVideoRef.current.muted = true;
        localVideoRef.current.playsInline = true;

        try {
            await localVideoRef.current.play();
        } catch (error) {
            console.error("Local video playback error:", error);
        }
    }

    // ======================================
    // MEDIA PREVIEW INITIALIZATION
    // ======================================

    async function startMediaPreview() {

        // Prevent multiple simultaneous permission requests.
        if (mediaLoadingRef.current) {
            return streamRef.current;
        }

        if (!navigator.mediaDevices?.getUserMedia) {
            const error = new Error(
                "Camera and microphone require HTTPS or localhost. Check your browser connection."
            );

            setStatus(error.message);
            throw error;
        }

        mediaLoadingRef.current = true;

        if (mountedRef.current) {
            setMediaLoading(true);
            setStatus("Requesting camera and microphone permissions...");
        }

        let videoStream = null;
        let audioStream = null;

        try {

            const existingStream = streamRef.current;

            const existingVideo = existingStream
                ?.getVideoTracks()
                .some(track => track.readyState === "live");

            const existingAudio = existingStream
                ?.getAudioTracks()
                .some(track => track.readyState === "live");

            let cameraError = null;
            let microphoneError = null;

            // Request camera only when no live video track exists.
            if (!existingVideo) {

                try {
                    videoStream =
                        await navigator.mediaDevices.getUserMedia({
                            video: {
                                facingMode: "user"
                            },
                            audio: false
                        });

                } catch (error) {

                    cameraError = error;

                    console.error(
                        "Camera permission/device error:",
                        error
                    );
                }
            }

            // Request microphone only when no live audio track exists.
            if (!existingAudio) {

                try {
                    audioStream =
                        await navigator.mediaDevices.getUserMedia({
                            video: false,
                            audio: true
                        });

                } catch (error) {

                    microphoneError = error;

                    console.error(
                        "Microphone permission/device error:",
                        error
                    );
                }
            }

            if (!mountedRef.current) {

                videoStream?.getTracks().forEach(track => track.stop());
                audioStream?.getTracks().forEach(track => track.stop());

                return null;
            }

            // Reuse the existing stream whenever possible.
            const mediaStream =
                streamRef.current || new MediaStream();

            // Add newly acquired video track.
            videoStream?.getVideoTracks().forEach(track => {
                mediaStream.addTrack(track);
            });

            // Add newly acquired audio track.
            audioStream?.getAudioTracks().forEach(track => {
                mediaStream.addTrack(track);
            });

            const liveVideoTrack = mediaStream
                .getVideoTracks()
                .find(track => track.readyState === "live");

            const liveAudioTrack = mediaStream
                .getAudioTracks()
                .find(track => track.readyState === "live");

            if (!liveVideoTrack && !liveAudioTrack) {

                const message =
                    cameraError?.message ||
                    microphoneError?.message ||
                    "Camera and microphone are unavailable.";

                throw new Error(message);
            }

            streamRef.current = mediaStream;

            await attachLocalVideo(mediaStream);

            setCameraEnabled(
                !!liveVideoTrack && liveVideoTrack.enabled
            );

            setMicEnabled(
                !!liveAudioTrack && liveAudioTrack.enabled
            );

            setMediaReady(true);

            if (liveVideoTrack && liveAudioTrack) {

                setStatus(
                    "Camera and microphone are ready."
                );

            } else if (liveVideoTrack) {

                setStatus(
                    "Camera is ready. Microphone is unavailable."
                );

            } else {

                setStatus(
                    "Microphone is ready. Camera is unavailable. You can try enabling the camera using the camera button."
                );
            }

            return mediaStream;

        } catch (error) {

            console.error("Media initialization error:", error);

            videoStream?.getTracks().forEach(track => track.stop());
            audioStream?.getTracks().forEach(track => track.stop());

            setStatus(error.message);

            throw error;

        } finally {

            mediaLoadingRef.current = false;

            if (mountedRef.current) {
                setMediaLoading(false);
            }
        }
    }

    // ======================================
    // MICROPHONE ON / OFF
    // ======================================

    function toggleMic() {

        const audioTrack =
            streamRef.current?.getAudioTracks().find(
                track => track.readyState === "live"
            );

        if (!audioTrack) {

            setStatus(
                "Microphone is unavailable. Enable media and check microphone permissions."
            );

            return;
        }

        audioTrack.enabled = !audioTrack.enabled;

        setMicEnabled(audioTrack.enabled);

        setStatus(
            audioTrack.enabled
                ? "Microphone turned on."
                : "Microphone muted."
        );
    }

    // ======================================
    // GET VIDEO TRANSCEIVER
    // ======================================

    function getVideoTransceiver(peer) {

        return peer.getTransceivers().find(
            transceiver =>
                transceiver.receiver.track.kind === "video"
        );
    }

    // ======================================
    // CAMERA ON / OFF
    // ======================================

    async function toggleCamera() {

        try {

            let videoTrack =
                streamRef.current?.getVideoTracks().find(
                    track => track.readyState === "live"
                );

            // IMPORTANT:
            // If the camera track does not exist,
            // request a new camera track permanently.
            if (!videoTrack) {

                setStatus("Requesting camera permission...");

                const cameraStream =
                    await navigator.mediaDevices.getUserMedia({
                        video: {
                            facingMode: "user"
                        },
                        audio: false
                    });

                videoTrack = cameraStream.getVideoTracks()[0];

                if (!videoTrack) {
                    throw new Error(
                        "No camera video track was returned by the browser."
                    );
                }

                // Create a stream if one does not exist.
                if (!streamRef.current) {
                    streamRef.current = new MediaStream();
                }

                // Remove and stop any old dead video tracks.
                streamRef.current
                    .getVideoTracks()
                    .forEach(oldTrack => {

                        streamRef.current.removeTrack(oldTrack);

                        if (oldTrack.readyState !== "ended") {
                            oldTrack.stop();
                        }
                    });

                // Add the new camera track without removing audio.
                streamRef.current.addTrack(videoTrack);

                // If already in a call, attach the new camera
                // to the existing WebRTC video sender.
                if (peerRef.current) {

                    let videoTransceiver =
                        getVideoTransceiver(peerRef.current);

                    if (!videoTransceiver) {

                        videoTransceiver =
                            peerRef.current.addTransceiver(
                                "video",
                                { direction: "sendrecv" }
                            );
                    }

                    await videoTransceiver.sender.replaceTrack(
                        videoTrack
                    );
                }

                await attachLocalVideo(streamRef.current);

                setMediaReady(true);
                setCameraEnabled(true);

                setStatus("Camera turned on successfully.");

                return;
            }

            // Normal camera ON/OFF operation.
            videoTrack.enabled = !videoTrack.enabled;

            setCameraEnabled(videoTrack.enabled);

            setStatus(
                videoTrack.enabled
                    ? "Camera turned on."
                    : "Camera turned off."
            );

            if (streamRef.current) {
                await attachLocalVideo(streamRef.current);
            }

        } catch (error) {

            console.error("Camera activation error:", error);

            setCameraEnabled(false);

            setStatus(
                `Unable to enable camera: ${error.name || "Error"} - ${error.message}`
            );
        }
    }

    // ======================================
    // SEND SIGNAL
    // ======================================

    function sendSignal(type, payload) {

        const socket = socketRef.current;

        if (socket?.readyState === WebSocket.OPEN) {

            socket.send(
                JSON.stringify({
                    type,
                    payload
                })
            );
        }
    }

    // ======================================
    // CLOSE PEER CONNECTION
    // ======================================

    function closePeer() {

        if (peerRef.current) {

            peerRef.current.ontrack = null;
            peerRef.current.onicecandidate = null;
            peerRef.current.onconnectionstatechange = null;

            peerRef.current.close();

            peerRef.current = null;
        }

        pendingIceRef.current = [];

        if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = null;
        }
    }

    // ======================================
    // CLEANUP CALL
    // ======================================

    function cleanupCall(stopMedia = true) {

        joiningRef.current = false;
        inCallRef.current = false;

        const socket = socketRef.current;

        socketRef.current = null;

        if (socket) {

            socket.onopen = null;
            socket.onmessage = null;
            socket.onerror = null;
            socket.onclose = null;

            if (
                socket.readyState === WebSocket.OPEN ||
                socket.readyState === WebSocket.CONNECTING
            ) {
                socket.close();
            }
        }

        closePeer();

        if (stopMedia && streamRef.current) {

            streamRef.current
                .getTracks()
                .forEach(track => track.stop());

            streamRef.current = null;

            if (localVideoRef.current) {
                localVideoRef.current.srcObject = null;
            }
        }
    }

    // ======================================
    // RESET STATES
    // ======================================

    function resetMediaStates() {

        setMediaReady(false);
        setCameraEnabled(false);
        setMicEnabled(false);

        setInCall(false);
        setJoining(false);
        setMediaLoading(false);
    }

    // ======================================
    // END CALL
    // ======================================

    function endCall() {

        cleanupCall(true);

        if (mountedRef.current) {

            resetMediaStates();

            setStatus("Video call ended.");
        }
    }

    // ======================================
    // CREATE WEBRTC CONNECTION
    // ======================================

    function createPeer() {

        if (peerRef.current) {
            return peerRef.current;
        }

        const peer = new RTCPeerConnection({

            iceServers: [
                {
                    urls: "stun:stun.l.google.com:19302"
                }
            ]

        });

        peerRef.current = peer;

        // Add available local media tracks.
        if (streamRef.current) {

            streamRef.current
                .getTracks()
                .filter(track => track.readyState === "live")
                .forEach(track => {

                    peer.addTrack(
                        track,
                        streamRef.current
                    );
                });
        }

        // Create transceivers for missing media types.
        // This allows the camera to be added later using
        // replaceTrack without creating a second offer.
        const existingVideo = streamRef.current
            ?.getVideoTracks()
            .some(track => track.readyState === "live");

        const existingAudio = streamRef.current
            ?.getAudioTracks()
            .some(track => track.readyState === "live");

        if (!existingVideo) {
            peer.addTransceiver(
                "video",
                { direction: "sendrecv" }
            );
        }

        if (!existingAudio) {
            peer.addTransceiver(
                "audio",
                { direction: "sendrecv" }
            );
        }

        // Receive remote video/audio.
        peer.ontrack = event => {

            if (remoteVideoRef.current) {

                const remoteStream =
                    event.streams?.[0] || new MediaStream([event.track]);

                remoteVideoRef.current.srcObject = remoteStream;

                remoteVideoRef.current.play()
                    .catch(error => {
                        console.error(
                            "Remote video playback error:",
                            error
                        );
                    });
            }

            if (mountedRef.current) {
                setStatus("Receiving participant media...");
            }
        };

        // ICE candidates.
        peer.onicecandidate = event => {

            if (event.candidate) {
                sendSignal("ice", event.candidate);
            }
        };

        // Connection status.
        peer.onconnectionstatechange = () => {

            if (!mountedRef.current) return;

            if (peer.connectionState === "connected") {

                setStatus("Video call connected.");

            } else if (peer.connectionState === "failed") {

                setStatus(
                    "Video connection failed. Check network connectivity."
                );

            } else if (peer.connectionState === "disconnected") {

                setStatus("Connection interrupted.");

            } else if (peer.connectionState === "connecting") {

                setStatus("Connecting to participant...");
            }
        };

        return peer;
    }

    // ======================================
    // PROCESS PENDING ICE
    // ======================================

    async function flushPendingIce(peer) {

        for (const candidate of pendingIceRef.current) {
            await peer.addIceCandidate(candidate);
        }

        pendingIceRef.current = [];
    }

    // ======================================
    // HANDLE SIGNALS
    // ======================================

    async function handleSignal(message) {

        if (message.type === "ready") {

            const peer = createPeer();

            setStatus("Connecting to participant...");

            const offer = await peer.createOffer();

            await peer.setLocalDescription(offer);

            sendSignal(
                "offer",
                peer.localDescription
            );

        } else if (message.type === "offer") {

            const peer = createPeer();

            await peer.setRemoteDescription(
                message.payload
            );

            await flushPendingIce(peer);

            const answer = await peer.createAnswer();

            await peer.setLocalDescription(answer);

            sendSignal(
                "answer",
                peer.localDescription
            );

        } else if (message.type === "answer") {

            const peer = peerRef.current;

            if (!peer) return;

            await peer.setRemoteDescription(
                message.payload
            );

            await flushPendingIce(peer);

        } else if (message.type === "ice") {

            const peer = peerRef.current;

            if (peer?.remoteDescription) {

                await peer.addIceCandidate(
                    message.payload
                );

            } else {

                pendingIceRef.current.push(
                    message.payload
                );
            }

        } else if (message.type === "peer-left") {

            closePeer();

            setStatus(
                "Waiting for the other participant..."
            );
        }
    }

    // ======================================
    // JOIN VIDEO CALL
    // ======================================

    async function joinCall() {

        if (
            !sessionActive ||
            joiningRef.current ||
            inCallRef.current
        ) {
            return;
        }

        joiningRef.current = true;

        setJoining(true);
        setStatus("Preparing video call...");

        try {

            // Make sure media initialization has completed.
            let mediaStream = streamRef.current;

            if (!mediaStream) {
                mediaStream = await startMediaPreview();
            }

            if (
                !mediaStream ||
                !mountedRef.current ||
                !joiningRef.current
            ) {
                return;
            }

            const hasLiveTrack =
                mediaStream.getTracks().some(
                    track => track.readyState === "live"
                );

            if (!hasLiveTrack) {
                throw new Error(
                    "No active microphone or camera tracks."
                );
            }

            setStatus("Connecting to video server...");

            const socket = new WebSocket(
                `${VIDEO_WS_URL}/ws/video?sessionId=${encodeURIComponent(sessionId)}`
            );

            socketRef.current = socket;

            socket.onopen = () => {

                if (
                    !mountedRef.current ||
                    socketRef.current !== socket
                ) {
                    socket.close();
                    return;
                }

                joiningRef.current = false;
                inCallRef.current = true;

                setJoining(false);
                setInCall(true);

                setStatus(
                    "Waiting for the other participant..."
                );
            };

            socket.onmessage = async event => {

                try {

                    const message = JSON.parse(event.data);

                    await handleSignal(message);

                } catch (error) {

                    console.error(
                        "WebRTC signalling error:",
                        error
                    );

                    setStatus(
                        "Signalling error: " + error.message
                    );
                }
            };

            socket.onerror = error => {

                console.error("WebSocket error:", error);

                setStatus(
                    "Unable to connect to video server."
                );
            };

            socket.onclose = () => {

                if (socketRef.current === socket) {

                    cleanupCall(true);

                    if (mountedRef.current) {

                        resetMediaStates();

                        setStatus(
                            "Video connection closed."
                        );
                    }
                }
            };

        } catch (error) {

            console.error("Video call error:", error);

            cleanupCall(false);

            if (mountedRef.current) {

                setJoining(false);

                setStatus(
                    `Unable to start video: ${error.message}`
                );
            }

        } finally {

            joiningRef.current = false;

            if (mountedRef.current) {
                setJoining(false);
            }
        }
    }

    // ======================================
    // LOAD SESSION DETAILS
    // ======================================

    useEffect(() => {

        mountedRef.current = true;

        let active = true;

        async function checkSession() {

            if (!sessionId) {

                setStatus("Session ID is missing.");
                return;
            }

            try {

                const data = await getSessionById(sessionId);

                if (!active) return;

                setSession(data);

                if (
                    terminalStatuses.includes(data.status) &&
                    (socketRef.current || streamRef.current)
                ) {

                    cleanupCall(true);
                    resetMediaStates();
                }

                if (!inCallRef.current) {

                    if (data.status === "PENDING") {

                        setStatus(
                            "Waiting for mentor approval."
                        );

                    } else if (data.status === "APPROVED") {

                        setStatus(
                            "Session approved. Waiting for mentor to start."
                        );

                    } else if (data.status === "IN_PROGRESS") {

                        setStatus(
                            "Session is active. You can join the video call."
                        );

                    } else if (data.status === "COMPLETED") {

                        setStatus("Session completed.");

                    } else if (data.status === "REJECTED") {

                        setStatus("Session rejected.");

                    } else if (data.status === "CANCELLED") {

                        setStatus("Session cancelled.");
                    }
                }

            } catch (error) {

                console.error("Session loading error:", error);

                if (active && !inCallRef.current) {
                    setStatus(
                        "Unable to load session details."
                    );
                }
            }
        }

        checkSession();

        const timer = setInterval(
            checkSession,
            30000
        );

        return () => {

            active = false;

            clearInterval(timer);

            mountedRef.current = false;

            cleanupCall(true);
        };

    }, [sessionId]);

    // ======================================
    // JSX
    // ======================================

    return (

        <div className="bg-white shadow-md p-6 rounded-xl mt-6">

            <h2 className="text-2xl font-bold mb-4">
                Video Mentorship Room
            </h2>

            {/* SESSION DETAILS */}

            {currentSession && (

                <div className="mb-5 space-y-1">

                    <p>
                        <strong>Session:</strong>{" "}
                        {currentSession.title}
                    </p>

                    <p>
                        <strong>Mentor:</strong>{" "}
                        {currentSession.mentorName}
                    </p>

                    <p>
                        <strong>Student:</strong>{" "}
                        {currentSession.studentName}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {currentSession.status}
                    </p>

                    {currentSession.scheduledTime && (

                        <p>
                            <strong>Scheduled:</strong>{" "}
                            {new Date(
                                currentSession.scheduledTime
                            ).toLocaleString("en-IN")}
                        </p>
                    )}

                </div>
            )}

            {/* SESSION MESSAGE */}

            {!sessionActive && (

                <p className="text-orange-600 mb-4">

                    {currentSession?.status === "PENDING"
                        ? "Waiting for mentor approval."
                        : currentSession?.status === "APPROVED"
                            ? "Session approved. Waiting for mentor to start."
                            : currentSession?.status === "COMPLETED"
                                ? "Session completed."
                                : currentSession?.status === "REJECTED"
                                    ? "Session rejected."
                                    : currentSession?.status === "CANCELLED"
                                        ? "Session cancelled."
                                        : "Video call is not available."}

                </p>
            )}

            {sessionActive && (

                <p className="text-green-600 mb-4">
                    Session is active.
                </p>
            )}

            {/* VIDEO DISPLAYS */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* LOCAL VIDEO */}

                <div>

                    <h3 className="font-semibold mb-2">
                        Your Camera
                    </h3>

                    <div className="relative bg-black rounded-xl overflow-hidden">

                        <video
                            ref={localVideoRef}
                            autoPlay
                            muted
                            playsInline
                            className="w-full aspect-video object-cover"
                        />

                        {!cameraEnabled && (

                            <div className="absolute inset-0 flex items-center justify-center text-white">
                                Camera is off
                            </div>
                        )}

                        {/* MEDIA CONTROLS */}

                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-3">

                            <button
                                type="button"
                                onClick={toggleMic}
                                disabled={!mediaReady}
                                title={micEnabled ? "Mute" : "Unmute"}
                                className={`p-3 rounded-full text-white ${
                                    micEnabled
                                        ? "bg-gray-700"
                                        : "bg-red-600"
                                } disabled:opacity-50`}
                            >

                                {micEnabled
                                    ? <FaMicrophone />
                                    : <FaMicrophoneSlash />}

                            </button>

                            <button
                                type="button"
                                onClick={toggleCamera}
                                disabled={!mediaReady}
                                title={
                                    cameraEnabled
                                        ? "Turn camera off"
                                        : "Turn camera on"
                                }
                                className={`p-3 rounded-full text-white ${
                                    cameraEnabled
                                        ? "bg-gray-700"
                                        : "bg-red-600"
                                } disabled:opacity-50`}
                            >

                                {cameraEnabled
                                    ? <FaVideo />
                                    : <FaVideoSlash />}

                            </button>

                            {inCall && (

                                <button
                                    type="button"
                                    onClick={endCall}
                                    title="Leave call"
                                    className="p-3 rounded-full bg-red-600 text-white"
                                >
                                    <FaPhoneSlash />
                                </button>
                            )}

                        </div>

                    </div>

                </div>

                {/* REMOTE VIDEO */}

                <div>

                    <h3 className="font-semibold mb-2">
                        Other Participant
                    </h3>

                    <div className="relative bg-black rounded-xl overflow-hidden">

                        <video
                            ref={remoteVideoRef}
                            autoPlay
                            playsInline
                            className="w-full aspect-video object-cover"
                        />

                        <div className="absolute bottom-3 left-3">

                            <span className="bg-gray-800/80 text-white px-3 py-2 rounded-lg text-sm">
                                Other Participant
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* STATUS */}

            <p className="my-4 text-gray-700">
                {status}
            </p>

            {/* PREVIEW BUTTON */}

            {!mediaReady && !mediaLoading && (

                <button
                    type="button"
                    onClick={startMediaPreview}
                    className="bg-purple-600 text-white px-5 py-3 rounded mr-3"
                >
                    Enable Camera & Microphone
                </button>
            )}

            {mediaLoading && (

                <button
                    type="button"
                    disabled
                    className="bg-gray-400 text-white px-5 py-3 rounded"
                >
                    Starting Camera...
                </button>
            )}

            {/* JOIN BUTTON */}

            {!inCall && (

                <button
                    type="button"
                    onClick={joinCall}
                    disabled={!sessionActive || joining || mediaLoading}
                    className="bg-indigo-600 text-white px-5 py-3 rounded disabled:opacity-50"
                >

                    {joining
                        ? "Joining..."
                        : "Join Video Call"}

                </button>
            )}

        </div>
    );
}