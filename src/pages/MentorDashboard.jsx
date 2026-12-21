/*import { useEffect, useState } from "react";

import { useAuth } from "../hooks/useAuth";

import { getSessions } from "../services/sessionService";

import SessionCard from "../components/SessionCard";

function MentorDashboard() {

    const { user } = useAuth();

    const [sessions, setSessions] = useState([]);

    useEffect(() => {

        getSessions()

            .then((data) => {

                setSessions(
                    data.filter(
                        session =>
                            session.mentorId === user.id ||
                            session.mentorName === user.name
                    )
                );

            })

            .catch(console.error);

    }, [user]);

    return (

        <div className="max-w-6xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold mb-4">

                Mentor Dashboard

            </h1>

            <p className="mb-6">

                Welcome, {user.name}

            </p>

            <h2 className="text-2xl font-bold mb-5">

                My Mentorship Sessions

            </h2>

            <div className="grid md:grid-cols-2 gap-5">

                {sessions.map((session) => (

                    <SessionCard
                        key={session.id}
                        session={session}
                    />

                ))}

            </div>

        </div>
    );
}

export default MentorDashboard;*/

/*

import { useEffect, useState } from "react";

import { useAuth } from "../hooks/useAuth";
import {getMentorSessions} from "../services/sessionService";

import { getSessions } from "../services/sessionService";

import SessionCard from "../components/SessionCard";

function MentorDashboard() {

    const { user } = useAuth();

    const [sessions, setSessions] = useState([]);

    const[loading,setLoading]=useState(true);

    useEffect(() => {

        getSessions()

            .then((data) => {

                setSessions(
                    data.filter(
                        session =>
                            session.mentorId === user.id ||
                            session.mentorName === user.name
                    )
                );

            })

            .catch(console.error);

    }, [user]);

    return (

        <div className="max-w-6xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold mb-4">

                Mentor Dashboard

            </h1>

            <p className="mb-6">

                Welcome, {user.name}

            </p>

            <h2 className="text-2xl font-bold mb-5">

                My Mentorship Sessions

            </h2>

            <div className="grid md:grid-cols-2 gap-5">

                {sessions.map((session) => (

                    <SessionCard
                        key={session.id}
                        session={session}
                    />

                ))}

            </div>

        </div>
    );
}

export default MentorDashboard;
import { useEffect, useState } from "react";

import { useAuth } from "../hooks/useAuth";

import { getMentorSessions } from "../services/sessionService";

import SessionCard from "../components/SessionCard";

function MentorDashboard() {

    const { user } = useAuth();

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!user?.id) return;

        setLoading(true);

        getMentorSessions(user.id)

            .then((data) => {
                setSessions(data || []);
            })

            .catch((error) => {
                console.error(
                    "Error fetching mentor sessions:",
                    error
                );
            })

            .finally(() => {
                setLoading(false);
            });

    }, [user?.id]);

    if (!user) {
        return <p>Please login to continue.</p>;
    }

    return (

        <div className="max-w-6xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold mb-4">
                Mentor Dashboard
            </h1>

            <p className="mb-6">
                Welcome, {user.name}
            </p>

            <h2 className="text-2xl font-bold mb-5">
                My Mentorship Sessions
            </h2>

            {loading ? (

                <p>Loading sessions...</p>

            ) : sessions.length === 0 ? (

                <p>No students have booked sessions yet.</p>

            ) : (

                <div className="grid md:grid-cols-2 gap-5">

                    {sessions.map((session) => (

                        <SessionCard
                            key={session.id}
                            session={session}
                        />

                    ))}

                </div>

            )}

        </div>
    );
}

export default MentorDashboard;*/

// REJECT SESSION
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../hooks/useAuth";

import {
    getSessions,
    approveSession,
    rejectSession
} from "../services/sessionService";

function MentorDashboard() {

    const { user } = useAuth();

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [error, setError] = useState("");

    // LOAD MENTOR SESSIONS
    const loadSessions = async () => {

        try {

            const data = await getSessions();

            if (!Array.isArray(data)) {
                throw new Error("Invalid sessions response");
            }

            const mentorSessions = data.filter(
                session =>
                    Number(session.mentorId) === Number(user.id)
            );

            setSessions(mentorSessions);
            setError("");

        } catch (err) {

            console.error("Session loading error:", err);

            setError("Unable to load mentorship sessions");

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        if (user?.id) {
            loadSessions();
        }

    }, [user?.id]);

    // ACCEPT SESSION
    const handleAccept = async (sessionId) => {

        setActionLoading(sessionId);

        try {

            await approveSession(sessionId);

            toast.success("Session Accepted Successfully");

            await loadSessions();

        } catch (err) {

            console.error(err);

            toast.error(
                err.response?.data?.message ||
                "Unable to accept session"
            );

        } finally {

            setActionLoading(null);
        }
    };

    // REJECT SESSION
    const handleReject = async (sessionId) => {

        setActionLoading(sessionId);

        try {

            await rejectSession(sessionId);

            toast.success("Session Rejected Successfully");

            await loadSessions();

        } catch (err) {

            console.error(err);

            toast.error(
                err.response?.data?.message ||
                "Unable to reject session"
            );

        } finally {

            setActionLoading(null);
        }
    };

    if (loading) {

        return (
            <div className="text-center py-20">
                Loading mentor dashboard...
            </div>
        );
    }

    return (

        <div className="max-w-7xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold mb-4">
                Mentor Dashboard
            </h1>

            <p className="text-gray-600 mb-8">
                Welcome, {user?.name}
            </p>

            <h2 className="text-2xl font-bold mb-6">
                Student Mentorship Requests
            </h2>

            {error && (
                <p className="text-red-600 mb-5">
                    {error}
                </p>
            )}

            {!error && sessions.length === 0 && (
                <p>No mentorship requests available.</p>
            )}

            <div className="grid md:grid-cols-2 gap-6">

                {sessions.map(session => (

                    <div
                        key={session.id}
                        className="bg-white shadow-md rounded-xl p-6"
                    >

                        <h3 className="text-xl font-bold mb-3">
                            {session.title}
                        </h3>

                        <p>
                            <strong>Student:</strong>{" "}
                            {session.studentName}
                        </p>

                        <p>
                            <strong>Mentor:</strong>{" "}
                            {session.mentorName}
                        </p>

                        <p className="mt-2">
                            <strong>Description:</strong>{" "}
                            {session.description}
                        </p>

                        <p className="mt-2">
                            <strong>Scheduled:</strong>{" "}
                            {session.scheduledTime
                                ? new Date(
                                    session.scheduledTime
                                ).toLocaleString("en-IN")
                                : "Not scheduled"}
                        </p>

                        <p className="mt-3">
                            <strong>Status:</strong>{" "}

                            <span className="font-semibold text-indigo-600">
                                {session.status}
                            </span>
                        </p>

                        {/* ACCEPT AND REJECT */}

                        {session.status === "PENDING" && (

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() =>
                                        handleAccept(session.id)
                                    }
                                    disabled={
                                        actionLoading === session.id
                                    }
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                                >
                                    Accept Session
                                </button>

                                <button
                                    onClick={() =>
                                        handleReject(session.id)
                                    }
                                    disabled={
                                        actionLoading === session.id
                                    }
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                                >
                                    Reject Session
                                </button>

                            </div>
                        )}

                        {/* OPEN SESSION */}

                        <div className="mt-5">

                            <Link
                                to={`/session/${session.id}`}
                                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg"
                            >
                                Open Session
                            </Link>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default MentorDashboard;