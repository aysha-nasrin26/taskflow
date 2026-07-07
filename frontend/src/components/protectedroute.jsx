import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("token");

    if (!token) {//if no token redirect to login pg
        return <Navigate to="/login" />;
    }

    return children;//token gets open dashboard
}

export default ProtectedRoute;