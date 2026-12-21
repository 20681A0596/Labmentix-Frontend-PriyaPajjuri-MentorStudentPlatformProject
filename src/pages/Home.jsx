import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="text-center py-20 px-5">

            <h1 className="text-5xl font-bold text-indigo-700">

                Welcome to MentorBridge

            </h1>

            <p className="text-xl text-gray-600 mt-6">

                Learn from experienced mentors through
                personalised one-on-one sessions.

            </p>

            <div className="mt-10 flex justify-center gap-4">

                <Link
                    to="/register"
                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
                >

                    Get Started

                </Link>

                <Link
                    to="/mentors"
                    className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg"
                >

                    Explore Mentors

                </Link>

            </div>

        </div>

    );
}

export default Home;