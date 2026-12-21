import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="text-center py-20">

            <h1 className="text-5xl font-bold">

                404

            </h1>

            <p className="mt-5 mb-8">

                Page Not Found

            </p>

            <Link
                to="/"
                className="bg-indigo-600 text-white px-5 py-3 rounded"
            >

                Back to Home

            </Link>

        </div>

    );
}

export default NotFound;