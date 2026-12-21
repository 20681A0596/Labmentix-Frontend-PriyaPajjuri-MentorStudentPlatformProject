import { Link } from "react-router-dom";


function SessionCard({ session }) {

    return (

        <div className="bg-white shadow-md rounded-xl p-6">

            <h3 className="text-xl font-bold">

                {session.title}

            </h3>

            <p className="mt-2">

                Mentor: {session.mentorName}

            </p>

            <p>

                Student: {session.studentName}

            </p>

            <p>

                Status: {session.status}

            </p>

            <p className="mb-4">

                Time: {session.scheduledTime}

            </p>

            <Link
                to={`/session/${session.id}`}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
            >

                Open Session

            </Link>



        </div>

    );
}

export default SessionCard;