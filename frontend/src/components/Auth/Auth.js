import { useState } from "react";
import logo from "../../assets/images/auth/Login.png";
import { FaEye } from "react-icons/fa6";
import "../../styles/auth/auth.scss";
import { FaEyeSlash } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Login from "./Login";
import Logout from "./Logout";
const Emailform = ({ email, setEmail }) => {
  // const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    !emailRegex.test(e.target.value)
      ? setError("Email không hợp lệ")
      : setError("");
  };

  return (
    <>
      <div className="email-title">Email</div>
      <input
        type="text"
        value={email}
        onChange={(e) => handleInputChange(e)}
        placeholder="Nhập email của bạn"
        className="email"
      />
      {error && <p className="email-error">{error}</p>}
    </>
  );
};
const Passwordform = ({ password, setPassword }) => {
  // const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showpassword, setshowpassword] = useState(false);

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleInputChange = (e) => {
    setPassword(e.target.value);
    !passwordRegex.test(e.target.value)
      ? setError("Mật khẩu không hợp lệ")
      : setError("");
  };

  return (
    <>
      <div className="password-title">Mật khẩu</div>
      <input
        type="password"
        onChange={(e) => handleInputChange(e)}
        className="password"
        placeholder="Nhập mật khẩu"
      />
      {/* <FaEye className="icon-password" /> */}
      {error && <p className="password-error">{error}</p>}
    </>
  );
};

const Auth = () => {
  const [show, setshow] = useState(0);
  const [save, setsave] = useState(0);
  const handelclick = (e) => {
    setshow(!show);
  };
  return (
    <>
      <div className="Auth">
        <div className="image">
          <img src={logo}></img>
        </div>
        <div className="form">
          <div className="header-auth">
            <div
              onClick={(e) => handelclick(e)}
              className={show == 0 ? "convert-color" : ""}
            >
              Đăng nhập
            </div>
            <div
              onClick={(e) => handelclick(e)}
              className={show == 1 ? "convert-color" : ""}
            >
              Đăng ký
            </div>
          </div>
          <div className="body">
            {show == 0 ? (
              // <div className="login">
              //   <form>
              //     <Emailform></Emailform>
              //     <Passwordform></Passwordform>
              //     <div className="login-footer">
              //       <div>
              //         <input type="checkbox"></input>
              //         <label htmlFor="myCheckbox">Ghi nhớ mật khẩu</label>
              //       </div>
              //       <div className="color-blue">Quên mật khẩu ?</div>
              //     </div>
              //     <button className="btn-login">Đăng nhập</button>
              //   </form>
              //   <div className="login-social">
              //     or
              //     <div className="social-icon">
              //       <FaFacebook />
              //       <FcGoogle />
              //     </div>
              //   </div>
              // </div>
              <Login Emailform={Emailform} Passwordform={Passwordform}></Login>
            ) : (
              // <div className="register">
              //   <form>
              //     <Emailform></Emailform>
              //     <Passwordform></Passwordform>
              //     <Passwordform></Passwordform>
              //     <div className="otp">
              //       <div> Nhập mã xác thực</div>
              //       <input type="text"></input>
              //     </div>
              //     <button className="btn-register">Đăng ký</button>
              //   </form>
              // </div>
              <Logout
                Emailform={Emailform}
                Passwordform={Passwordform}
                Passwordform2={Passwordform}
              ></Logout>
            )}
          </div>
          <div className="footer">
            {show == 0 ? (
              <div>
                {" "}
                Chưa có tài khoản ?
                <span className="color-blue">Đăng ký ngay</span>
              </div>
            ) : (
              <div>
                Đã có tài khoản ?
                <span className="color-blue">Đăng nhập ngay</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default Auth;
