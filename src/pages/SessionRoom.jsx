import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import VideoMentorshipRoom from "../components/VideoMentorshipRoom";

import CodeEditor from "../components/CodeEditor";

import ChatBox from "../components/ChatBox";


import {
    startSession,
    endSession,
    getSessionById,
    approveSession,
    rejectSession
} from "../services/sessionService";

import {
    getCode,
    saveCode
} from "../services/editorService";

import toast from "react-hot-toast";

function SessionRoom() {

    const { id } = useParams();

    const { user } = useAuth();

    const [code, setCode] = useState(
        "// Start writing Java code"
    );
    const [session,setSession]=useState(null);

   const [actionLoading,setActionLoading]=useState(false);

    useEffect(() => {
        if(!id) return;

        getSessionById(id)
            .then((data) => {
                setSession(data);
            })
            .catch((error) => {
                console.error("Failed to load session:", error);
                toast.error("Unable to load session details");
            });

    }, [id]);

    useEffect(() => {

        getCode(id)

            .then((savedCode) => {

                if (savedCode) {
                    setCode(savedCode);
                }

            })

            .catch(console.error);

    }, [id]);

    const handleSave = async () => {

        try {

            await saveCode(id, code);

            toast.success("Code Saved Successfully");

        } catch (error) {

            toast.error("Failed to save code");

        }
    };
    const handleStartSession = async () => {

        try {
            const updated = await startSession(id);
            setSession(updated);
            toast.success("Session Started");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to start session"
            );
        }
    };

    const handleEndSession = async () => {

        try {
            const updated = await endSession(id);
            setSession(updated);
            toast.success("Session Completed");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to end session"
            );
        }
    };
    // REJECT SESSION
    const handleRejectSession = async () => {

        setActionLoading(true);

        try {

            const updated = await rejectSession(id);

            setSession(updated);

            toast.success("Session Rejected Successfully");

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to reject session"
            );

        } finally {

            setActionLoading(false);
        }
    };
    const handleApproveSession = async () => {

        setActionLoading(true);

        try {

            const updated = await approveSession(id);

            setSession(updated);

            toast.success("Session Accepted Successfully");

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to accept session"
            );

        } finally {

            setActionLoading(false);
        }
    };
    // Check whether logged-in user is assigned mentor
    const isAssignedMentor =
        user?.role === "MENTOR" &&
        session?.mentorId != null &&
        Number(session.mentorId) === Number(user?.id);

    return (

        <div className="max-w-7xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold mb-6">

                Mentorship Session #{id}

            </h1>

            <div className="grid lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2">

                    <h2 className="text-xl font-bold mb-4">

                        Shared Code Editor

                    </h2>

                    <CodeEditor
                        code={code}
                        onChange={setCode}
                    />

                    <button
                        onClick={handleSave}
                        className="bg-indigo-600 text-white px-5 py-3 rounded mt-4"
                    >

                        Save Code

                    </button>

                </div>

                <ChatBox
                    sessionId={id}
                    senderId={user.id}
                />

            </div>


            <div className="mt-8">

                <VideoMentorshipRoom
                    sessionId={id}
                    sessionData={session}
                />

            </div>
            {user?.role === "MENTOR" &&
                session?.status === "APPROVED" && (

                    <button
                        onClick={handleStartSession}
                        className="bg-green-600 text-white px-5 py-3 rounded"
                    >
                        Start Session
                    </button>
                )}

            {user?.role === "MENTOR" &&
                session?.status === "IN_PROGRESS" && (

                    <button
                        onClick={handleEndSession}
                        className="bg-red-600 text-white px-5 py-3 rounded"
                    >
                        End Session
                    </button>
                )}

            {/* ACCEPT AND REJECT BUTTONS */}

            {isAssignedMentor &&
                session?.status === "PENDING" && (

                    <div className="flex gap-4 mt-5">

                        <button
                            onClick={handleApproveSession}
                            disabled={actionLoading}
                            className="bg-green-600 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                        >
                            Accept Session
                        </button>

                        <button
                            onClick={handleRejectSession}
                            disabled={actionLoading}
                            className="bg-red-600 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                        >
                            Reject Session
                        </button>

                    </div>
                )}

            {/* STUDENT BOOKING STATUS */}

            {user?.role === "STUDENT" &&
                session?.status === "PENDING" && (

                    <p className="text-orange-600 mt-4">
                        Waiting for mentor approval.
                    </p>
                )}

            {user?.role === "STUDENT" &&
                session?.status === "APPROVED" && (

                    <p className="text-green-600 mt-4">
                        Your mentor has accepted this session.
                    </p>
                )}

            {user?.role === "STUDENT" &&
                session?.status === "REJECTED" && (

                    <p className="text-red-600 mt-4">
                        Your mentorship request was rejected.
                    </p>
                )}
        </div>
    );
}

export default SessionRoom;
