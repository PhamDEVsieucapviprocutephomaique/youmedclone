import { Outlet, Link, useLocation } from "react-router-dom";
import "../styles/booking/Inforuserlayout.scss";
import { logout } from "../services/auth/authService";
import { useNavigate } from "react-router-dom";

const Infouser = () => {
  const navigate = useNavigate();
  const handelonlick = () => {
    logout();
    navigate("/", { replace: true });
  };
  const location = useLocation();
  return (
    <>
      <div className="profile-layer">
        <div className="profile-sidebar">
          <div className="sidebar-menu">
            <Link to="/dat-kham/lich-kham">
              <div
                className={
                  location.pathname == "/dat-kham/lich-kham"
                    ? "active menu-item"
                    : "menu-item"
                }
              >
                Lịch khám
              </div>
            </Link>
            <Link to="/dat-kham/lich-su-thanh-toan">
              <div
                className={
                  location.pathname == "/dat-kham/lich-su-thanh-toan"
                    ? "active menu-item"
                    : "menu-item"
                }
              >
                Lịch sử thanh toán
              </div>
            </Link>
            <Link to="/dat-kham/ho-so">
              <div
                className={
                  location.pathname == "/dat-kham/ho-so"
                    ? "active menu-item"
                    : "menu-item"
                }
              >
                Hồ sơ
              </div>
            </Link>
            <Link to="/dat-kham/tai-khoan">
              <div
                className={
                  location.pathname == "/dat-kham/tai-khoan"
                    ? "active menu-item"
                    : "menu-item"
                }
              >
                Tài khoản
              </div>
            </Link>
            <div className="menu-item" onClick={() => handelonlick()}>
              Đăng xuất
            </div>
          </div>
          <Outlet></Outlet>
        </div>
      </div>
    </>
  );
};
export default Infouser;
