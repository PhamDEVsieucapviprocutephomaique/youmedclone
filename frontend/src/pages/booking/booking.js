import Herosection from "../../components/maincomponents/Herosection";
import "../../styles/booking/booking.scss";
import iconhospital from "../../assets/images/Booking/business-outline.svg";
import iconmedical from "../../assets/images/Booking/medical-outline.svg";
import iconcmedkit from "../../assets/images/Booking/medkit-outline.svg";
import iconstethoscop from "../../assets/images/Booking/stethoscope.svg";
import SecurityBadge from "../../components/Auxiliary/SecurityBadge";
import Dowload from "../../components/Auxiliary/Dowload";
import Carouselbooking from "../../components/Booking/Carouselbooking";
export default function Booking() {
  return (
    <>
      <div>
        <Herosection></Herosection>
        <div className="booking-summary">
          <div className="summary-item">
            <div className="summary-title">
              <div> 25+</div>
              <div>Bệnh viện kết nối</div>
            </div>
            <div className="summary-icon">
              <img src={iconhospital}></img>
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-title">
              <div> 600+</div>
              <div>Bác sĩ hoạt động</div>
            </div>
            <div className="summary-icon">
              <img src={iconmedical}></img>
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-title">
              <div> 100+</div>
              <div>Phòng khám đa khoa</div>
            </div>
            <div className="summary-icon">
              <img src={iconcmedkit}></img>
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-title">
              <div> 40+</div>
              <div>Chuyên khoa</div>
            </div>
            <div className="summary-icon">
              <img src={iconstethoscop}></img>
            </div>
          </div>
        </div>
        <Carouselbooking></Carouselbooking>
        <Carouselbooking></Carouselbooking>
        <Carouselbooking></Carouselbooking>
        <Dowload></Dowload>
        <SecurityBadge></SecurityBadge>
      </div>
    </>
  );
}
