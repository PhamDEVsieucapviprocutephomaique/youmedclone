import "../../styles/booking/Account.scss";
import { useState } from "react";
const Account = () => {
  const handelclick = () => {
    console.log("hihihi");
  };
  return (
    <div className="change-password">
      <h1 className="change-password-title">Thay đổi mật khẩu</h1>

      <div className="password-field">
        <label className="password-label">
          Mật khẩu hiện tại <span className="required">*</span>
        </label>
        <div className="password-input-container">
          <input
            type="password"
            className="password-input"
            placeholder="Mật khẩu hiện tại của bạn"
          />
          {/* <span className="password-icon">💷</span> */}
        </div>
      </div>

      <div className="password-field">
        <label className="password-label">
          Mật khẩu mới <span className="required">*</span>
        </label>
        <div className="password-input-container">
          <input
            type="password"
            className="password-input"
            placeholder="Nhập mật khẩu mới"
          />
          {/* <span className="password-icon">💷</span> */}
        </div>
      </div>

      <div className="divider"></div>

      <button className="change-button" onClick={() => handelclick()}>
        Thay đổi
      </button>
    </div>
  );
};
export default Account;
