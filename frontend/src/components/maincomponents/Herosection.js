import { CiSearch } from "react-icons/ci";
import imge from "../../assets/images/Home/herosection.webp";
import "../../styles/mainscss/herosection.scss";
const Herosection = ({ title, description }) => {
  return (
    <>
      <div className="hs-container">
        <div className="hs-main">
          <div className="hs-title">
            <div>Ứng dụng đặt khám</div>
            <div>
              Đặt khám với hơn 600 bác sĩ, 25 bệnh viện, 100 phòng khám trên
              Youmed để có số thứ tự và khung giờ khám trước.
            </div>
          </div>
          <div className="search">
            <input
              type="text"
              placeholder="Triệu chứng, bác sĩ, bệnh viện..."
            ></input>
            <CiSearch className="icon-search" />
          </div>
        </div>
        <div className="hs-image">
          <img src={imge}></img>
        </div>
      </div>
    </>
  );
};
export default Herosection;
