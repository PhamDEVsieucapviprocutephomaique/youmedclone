import { Link } from "react-router-dom";
import "../../styles/Auxiliary/dowload.scss";
import { FaGooglePlay } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import icondowload from "../../assets/images/Auxiliary/ip13.webp";
import iconrouded from "../../assets/images/Auxiliary/rounded_full.svg";

const Dowload = () => {
  return (
    <>
      <div className="dowload">
        <div className="title">
          <div>Tải Ứng Dụng YouMed</div>
          <div>Đặt lịch khám bệnh viện, phòng khám, bác sĩ</div>
          <div>Tư vấn sức khỏe trực tuyến với bác sĩ </div>
          <div>Nhận và lưu trữ kết quả xét nghiệm, toa thuốc</div>
          <div>Đọc tin y tế, sức khoẻ được viết bởi bác sĩ, dược sĩ</div>
          <div className="link-dowload">
            <Link
              className="app"
              to="https://play.google.com/store/apps/details?id=com.youmed.info"
              target="_blank"
            >
              <FaGooglePlay className="icon-app" />
              <div className="name-app">
                <div>GET IT ON</div>
                <div className="name">GOOGLE PLAY</div>
              </div>
            </Link>
            <Link
              className="app"
              to="https://apps.apple.com/gb/app/youmed-%E1%BB%A9ng-d%E1%BB%A5ng-%C4%91%E1%BA%B7t-kh%C3%A1m/id1466077723"
              target="_blank"
            >
              <FaApple className="icon-app" />
              <div className="name-app">
                <div>Dowload on the</div>
                <div className="name">APP STORE</div>
              </div>
            </Link>
          </div>
        </div>
        <div className="img">
          <img src={icondowload}></img>
          <img src={iconrouded} className="img-background"></img>
        </div>
      </div>
    </>
  );
};
export default Dowload;
