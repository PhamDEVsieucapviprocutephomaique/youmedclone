import "../../styles/Auxiliary/securytibadge.scss";
import { CiStar } from "react-icons/ci";
import { MdOutlineSecurity } from "react-icons/md";
import { IoIosContact } from "react-icons/io";
import { FaShieldAlt } from "react-icons/fa";

const SecurityBadge = () => {
  return (
    <>
      <div className="securitybadge">
        <div className="title">
          <div>Bảo mật dữ liệu</div>
          <div> An toàn dữ liệu của bạn là ưu tiên hàng đầu của chúng tôi</div>
        </div>
        <div className="body">
          <div className="item">
            <div className="img-container">
              <CiStar className="img" />
            </div>
            <div>
              <div>Hạ tầng đạt tiêu chuẩn ISO 27001:2013</div>
            </div>
          </div>
          <div className="item">
            <div className="img-container">
              <MdOutlineSecurity className="img" />
            </div>
            <div>
              <div>Thông tin sức khỏe được bảo mật theo quy chuẩn HIPAA</div>
            </div>
          </div>
          <div className="item">
            <div className="img-container">
              <IoIosContact className="img" />
            </div>
            <div>
              <div>Thành viên VNISA </div>
            </div>
          </div>
          <div className="item">
            <div className="img-container">
              <FaShieldAlt className="img" />
            </div>
            <div>
              <div>Pentest định kì hằng năm</div>
            </div>
          </div>
        </div>
        <div className="footer">
          Với nhiều năm kinh nghiệm trong lĩnh vực Y tế, chúng tôi hiểu rằng, dữ
          liệu sức khỏe của bạn chỉ thuộc về bạn, YouMed tuân thủ các chính sách
          bảo mật dữ liệu cao nhất trên thế giới.
        </div>
      </div>
    </>
  );
};
export default SecurityBadge;
