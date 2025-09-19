import React, { useState, useEffect } from "react";
import logo from "../../assets/images/header/logo.svg";
import "../../styles/mainscss/header.scss";
import { Link, useLocation } from "react-router-dom";
import { getCurrentUser, isAuthenticated } from "../../util/auth";
import { logout } from "../../services/auth/authService";

<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
  rel="stylesheet"
></link>;

export default function Header() {
  const [loggin, setlogin] = useState(isAuthenticated());

  const location = useLocation();

  useEffect(() => {
    setlogin(isAuthenticated());
  }, [location]);

  //
  const handleLogout = () => {
    logout();
    setlogin(false);
  };

  return (
    <>
      {console.log(loggin)}
      <div className="header">
        <Link to="/" className="header-logo">
          <div>
            <img src={logo}></img>
          </div>
        </Link>
        <div className="header-options">
          <Link to="/dat-kham" className="options-child choose-dat-kham">
            <div className="choose">Đặt Khám</div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 0 24 24"
                width="24px"
                fill="#5f6368"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </div>
            <div className="menu-dat-kham">
              <div className="options">
                <Link to="/dat-kham/bac-si" className="option-meunu">
                  <div>Đặt khám bác sĩ</div>
                  <div className="note-options">
                    Đặt lịch khám không chờ đợi
                  </div>
                </Link>
                <Link to="/dat-kham/benh-vien" className="option-meunu">
                  <div>Đặt khám bệnh viện</div>
                  <div className="note-options">
                    Đặt khám, thanh toán, nhận kết quả
                  </div>
                </Link>
                <Link to="/dat-kham/phong-kham" className="option-meunu">
                  <div>Đặt khám phòng khám</div>
                  <div className="note-options">
                    Đa dạng chuyên khoa và dịch vụ
                  </div>
                </Link>
                <div className="option-meunu">
                  <div>Đặt lịch tiêm chủng</div>
                  <div className="note-options">
                    Trung tâm tiêm chủng uy tín
                  </div>
                </div>
                <div className="option-meunu">
                  <div>Đặt lịch xét nghiệm</div>
                  <div className="note-options">
                    Trung tâm xét nghiệm uy tín
                  </div>
                </div>
              </div>
              <div className="support">
                Bạn cần hỗ trợ? Gọi cho chúng tôi 1900-2805
              </div>
            </div>
          </Link>
          <Link to="/tu-van-truc-tuyen" className="options-child">
            <div className="choose">Tư vấn trực tuyến</div>
          </Link>
          <Link to="/store" className="options-child">
            <div className="choose">Store</div>
          </Link>
          <Link to="/tin-tuc" className="options-child">
            <div className="choose">Tin Y Tế</div>
          </Link>
          <div className="options-child choose-staff">
            <div className="y-te choose">Dành cho nhân viên Y tế</div>
            <div className="staff-menu">
              <div className="choose-menu-staff">
                <Link to="/hcp">Youmed Doctor</Link>
              </div>
              <div className="choose-menu-staff">
                <Link to="/youmed-clinics">Youm Clinic</Link>
              </div>
              <div className="choose-menu-staff">
                <Link to="/y360">Y360</Link>
              </div>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 0 24 24"
                width="24px"
                fill="#5f6368"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </div>
          </div>
        </div>
        {!loggin ? (
          <Link to="/auth" className="login">
            <button>Đăng nhập</button>
          </Link>
        ) : (
          //

          <div className="user-dropdown-container">
            <div className="user-dropdown-trigger">
              <div className="user-id">phamminhduc</div>
              <span className="dropdown-arrow"></span>

              <div className="user-dropdown-menu">
                <Link to="/dat-kham/lich-kham" className="dropdown-item">
                  Lịch khám
                </Link>
                <Link
                  to="/dat-kham/lich-su-thanh-toan"
                  className="dropdown-item"
                >
                  Lịch sử thanh toán
                </Link>
                <Link to="/dat-kham/ho-so" className="dropdown-item">
                  Hồ sơ
                </Link>
                <div onClick={handleLogout} className="dropdown-item">
                  Thoát
                </div>
              </div>
            </div>
          </div>

          //
        )}
      </div>
    </>
  );
}
