import { Navigate, useLocation } from "react-router-dom";
import { getToken } from "../../services/auth/authService.js";

const PrivateRoute = ({ children }) => {
  const location = useLocation(); // lưu trang hiện tại
  return getToken() ? (
    children
  ) : (
    <Navigate to="/auth" state={{ from: location }} replace />
  );
};

export default PrivateRoute;
