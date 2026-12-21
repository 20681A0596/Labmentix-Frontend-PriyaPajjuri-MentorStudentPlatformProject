import { useEffect, useState } from "react";

import { getMentors } from "../services/userService";

import MentorCard from "../components/MentorCard";

function Mentors() {

    const [mentors, setMentors] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchMentors = async () => {

            try {

                const data = await getMentors();

                console.log("Mentors API Response:", data);

                if (!Array.isArray(data)) {
                    throw new Error(
                        "Mentors API did not return an array"
                    );
                }

                setMentors(data);

            } catch (err) {

                console.error("Mentors Error:", err);

                setError(
                    err.message || "Unable to load mentors"
                );

                setMentors([]);

            } finally {

                setLoading(false);

            }

        };

        fetchMentors();

    }, []);

    if (loading) {

        return (
            <p className="text-center mt-10">
                Loading mentors...
            </p>
        );

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Available Mentors
            </h1>

            {error && (
                <p className="text-red-600 mb-4">
                    {error}
                </p>
            )}

            {!error && mentors.length === 0 && (
                <p>No mentors available.</p>
            )}

            <div className="grid md:grid-cols-3 gap-6">

                {mentors.map((mentor) => (

                    <MentorCard
                        key={mentor.id}
                        mentor={mentor}
                    />

                ))}

            </div>

        </div>
    );

}

export default Mentors;