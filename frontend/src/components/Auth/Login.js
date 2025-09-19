import "../../styles/auth/auth.scss";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import axios from "axios";
import { login } from "../../services/auth/authService.js";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const Admin_URL = process.env.REACT_APP_ADMIN_URL;

const Login = ({ Emailform, Passwordform }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handelsubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = await login(email, password);
      if (userData.is_superuser) {
        navigate(`${Admin_URL}/admin/`, { replace: true }); // admin trang này cần fix lại
      } else if (userData.is_staff) {
        navigate("/manager-doctor/", { replace: true }); // trang bac si
      } else {
        navigate("/dat-kham", { replace: true }); // Trang bệnh nhân
      }
    } catch (err) {
      setError("Email hoặc mật khẩu không đúng");
      console.error("Login error:", err.response?.data || err.message);
    }
  };

  return (
    <>
      <div className="login">
        <form onSubmit={(e) => handelsubmit(e)}>
          <Emailform email={email} setEmail={setEmail}></Emailform>
          <Passwordform
            password={password}
            setPassword={setPassword}
          ></Passwordform>
          <div className="login-footer">
            <div>
              <input type="checkbox"></input>
              <label htmlFor="myCheckbox">Ghi nhớ mật khẩu</label>
            </div>
            <div className="color-blue">Quên mật khẩu ?</div>
          </div>
          <button type="submit" className="btn-login">
            Đăng nhập
          </button>
        </form>
        <div className="login-social">
          or
          <div className="social-icon">
            <FaFacebook />
            <FcGoogle />
          </div>
        </div>
      </div>
    </>
  );
};
export default Login;
