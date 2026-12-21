import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { getSessions } from "../services/sessionService";

import SessionCard from "../components/SessionCard";

function StudentDashboard() {

    const { user } = useAuth();

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchSessions = async () => {

            try {

                const data = await getSessions();

                console.log("Sessions API Response:", data);

                if (!Array.isArray(data)) {
                    throw new Error(
                        "Sessions API did not return an array"
                    );
                }

                const studentSessions = data.filter(
                    (session) =>
                        session.studentId === user.id ||
                        session.studentName === user.name
                );

                setSessions(studentSessions);

            } catch (err) {

                console.error("Sessions Error:", err);

                setError(
                    err.message || "Unable to load sessions"
                );

                setSessions([]);

            } finally {

                setLoading(false);

            }

        };

        if (user?.id) {
            fetchSessions();
        } else {
            setLoading(false);
        }

    }, [user?.id, user?.name]);

    if (loading) {

        return (
            <p className="text-center mt-10">
                Loading sessions...
            </p>
        );

    }

    return (

        <div className="max-w-6xl mx-auto py-10 px-5">

            <h1 className="text-3xl font-bold">
                Student Dashboard
            </h1>

            <p className="my-4">
                Welcome, {user?.name}
            </p>

            <Link
                to="/mentors"
                className="inline-block bg-indigo-600 text-white px-5 py-3 rounded"
            >
                Find Mentors
            </Link>

            <h2 className="text-2xl font-bold mt-10 mb-5">
                My Sessions
            </h2>

            {error && (
                <p className="text-red-600 mb-4">
                    {error}
                </p>
            )}

            {!error && sessions.length === 0 && (
                <p>No sessions booked yet.</p>
            )}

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

export default StudentDashboard;