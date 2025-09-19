import { Link } from "react-router-dom";
import icon1 from "../../assets/images/Auxiliary/2_NERS.webp";
import icon2 from "../../assets/images/Auxiliary/1-1652672040175585266435.webp";
import icon3 from "../../assets/images/Auxiliary/bv-quan-y-175.webp";
import icon4 from "../../assets/images/Auxiliary/leaflet-01-e1634787653628.webp";
import "../../styles/Auxiliary/tutorial.scss";

const Tutorial = () => {
  return (
    <>
      <div className="tutorial">
        <div className="video">
          <iframe
            width="914"
            height="514"
            src="https://www.youtube.com/embed/om2M2ZHCiWw"
            title="Đặt khám Youmed chỉ với 3 bước đơn giản"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
          <div className="video-title">Hướng dẫn tải và sử dụng app Youmed</div>
        </div>
        <div className="new">
          <div className="item">
            <Link
              className="title"
              to="https://thanhnien.vn/ung-dung-smartphone-youmed-giup-dat-lich-kham-benh-185859083.htm"
              target="_blank"
            >
              Ứng dụng smartphone youmed giúp đặt lịch khám bệnh
            </Link>
            <div className="img">
              <img src={icon1}></img>
            </div>
          </div>
          <div className="item">
            <Link
              className="title"
              to="https://suckhoedoisong.vn/chuyen-doi-so-y-te-xu-huong-khong-the-di-nguoc-trong-thoi-dai-40-169220516103512466.htm"
              target="_blank"
            >
              Chuyển đổi số y tế - xu hướng không thể đi ngược trong thời đại
              4.0
            </Link>
            <div className="img">
              <img src={icon2}></img>
            </div>
          </div>
          <div className="item">
            <Link
              className="title"
              to="https://benhvien175.vn/benh-vien-quan-y-175-ra-mat-ung-dung-dat-kham-truc-tuyen/"
              target="_blank"
            >
              Bệnh viện quân y 175 ra mắt ứng dụng đặt khám trực tuyến
            </Link>
            <div className="img">
              <img src={icon3}></img>
            </div>
          </div>
          <div className="item">
            <Link
              className="title"
              to="https://www.yhct.vn/?_=424"
              target="_blank"
            >
              Bệnh viện y học cổ truyền có trên ứng dụng youmed
            </Link>
            <div className="img">
              <img src={icon4}></img>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Tutorial;
