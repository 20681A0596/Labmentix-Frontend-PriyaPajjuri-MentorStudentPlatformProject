import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

function ProtectedRoute({ role }) {

    const { user } = useAuth();

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    if (role && user.role !== role) {

        return (

            <div className="p-10 text-center">

                Access denied. You do not have permission
                to view this page.

            </div>

        );
    }

    return <Outlet />;
}

export default ProtectedRoute;