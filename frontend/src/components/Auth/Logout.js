import "../../styles/auth/auth.scss";
import { useState } from "react";

const Logout = ({ Emailform, Passwordform, Passwordform2 }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const handelsubmit = (e) => {
    e.preventDefault();
    console.log(email + " " + password + " " + password2);
  };

  return (
    <>
      <div className="register">
        <form onSubmit={(e) => handelsubmit(e)}>
          <Emailform email={email} setEmail={setEmail}></Emailform>
          <Passwordform
            password={password}
            setPassword={setPassword}
          ></Passwordform>
          <Passwordform2
            password={password2}
            setPassword={setPassword2}
          ></Passwordform2>
          {/* <checkPasswordform></checkPasswordform> */}
          <div className="otp">
            <div> Nhập mã xác thực</div>
            <input type="text"></input>
          </div>
          <button className="btn-register">Đăng ký</button>
        </form>
      </div>
    </>
  );
};
export default Logout;
