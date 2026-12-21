import { Link } from "react-router-dom";

function MentorCard({ mentor }) {

    return (

        <div className="bg-white shadow-md p-6 rounded-xl">

            <h3 className="text-xl font-bold mb-2">

                {mentor.name}

            </h3>

            <p className="text-gray-600 mb-4">

                {mentor.email}

            </p>

            <Link
                to={`/book/${mentor.id}`}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
            >

                Book Session

            </Link>

        </div>

    );
}

export default MentorCard;