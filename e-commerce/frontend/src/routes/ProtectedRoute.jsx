import { useAuth } from "../context/AuthContext.jsx";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const [state] = useAuth();
  if (!state.user) return <Navigate to={"/login"} />;
  return children
};
export default ProtectedRoute