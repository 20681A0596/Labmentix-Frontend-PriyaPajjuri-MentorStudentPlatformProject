import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="bg-indigo-600 text-white p-4">

            <div className="max-w-6xl mx-auto flex justify-between items-center">

                <Link
                    to="/"
                    className="text-2xl font-bold"
                >
                    MentorBridge
                </Link>

                <div className="flex gap-4 items-center">

                    <Link to="/">
                        Home
                    </Link>

                    {user ? (

                        <>

              <span>
                {user.name}
              </span>

                            <button
                                onClick={handleLogout}
                                className="bg-white text-indigo-600 px-4 py-2 rounded"
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <>

                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>

                        </>

                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;