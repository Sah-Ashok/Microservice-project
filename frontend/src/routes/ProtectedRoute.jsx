import { Navigate } from "react-router-dom";
import Loader from "../components/common/Loader";
import { useAuth } from "../contexts/AuthContext.jsx";
const ProtectedRoute = ({ children }) => {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }
  if (!isAuth) {
    return (
      <Navigate
        to="/Auth"
        replace
        state={{
          message: "You must be logged in to access this page",
          from: location.pathname,
        }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
