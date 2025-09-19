import React from "react";
import { Outlet, Link } from "react-router-dom";
import facebook from "../../assets/images/footer/facebook.svg";
import youtube from "../../assets/images/footer/youtube.svg";
import zalo from "../../assets/images/footer/zalo.svg";
import linkedin from "../../assets/images/footer/linkedin.svg";
import dadangky from "../../assets/images/footer/dadangky.svg";
import chungnhan from "../../assets/images/footer/dmca-badge-w100-2x1-04.png";
import "../../styles/mainscss/footer.scss";

export default function Footer() {
  return (
    <>
      <div className="background-color">
        <div className="footer">
          <div className="main-footer">
            <div className="company">
              <div>CÔNG TY TNHH YOUMED VIỆT NAM</div>
              <div>
                <span>VPĐD</span>: 523 Tô Hiến Thành, P.14, Q.10, TP. HCM
              </div>
              <div>
                <span>Hotline</span>: 1900-2805 (8:30 - 20:30 từ T2 đến T7)
              </div>
              <div>
                Số ĐKKD 0315268642 do Sở Kế hoạch và Đầu tư TP. Hồ Chí Minh cấp
                lần đầu ngày 14/09/2018.
              </div>
              <div>
                Chịu trách nhiệm nội dung:
                <Link className="link">
                  <span>Dược sĩ Dương Anh Hoàng.</span>
                </Link>
              </div>
            </div>
            <div className="about-youmed">
              <div className="title">Về YouMed</div>
              <Link>Giới thiệu về YouMed</Link>
              <Link>Ban điều hành</Link>
              <Link>Nhân sự & Tuyển dụng</Link>
              <Link>Liên Hệ</Link>
            </div>
            <div className="services">
              <div className="title">Dịch vụ</div>
              <Link>Đặt khám bác sĩ</Link>
              <Link>Đặt khám bệnh viện</Link>
              <Link>Đặt khám phòng khám</Link>
              <Link>Youmed Store</Link>
              <Link>Y360</Link>
              <Link>Youmed Clinics</Link>
            </div>
            <div className="support">
              <div className="title">Hỗ trợ</div>
              <Link>Câu hỏi thường gặp</Link>
              <Link>Điều khoản sử dụng</Link>
              <Link>Chính sách bảo mật</Link>
              <Link>Chính sách giải quyết khiếu lại</Link>
              <Link>Hỗ trợ khách hàng: cskh@youmed.vn</Link>
            </div>
          </div>
          <div className="connect">
            <div class="social">
              <div>Kết nối với chúng tôi</div>
              <div>
                <Link>
                  <img src={facebook}></img>
                </Link>
                <Link>
                  <img src={youtube}></img>
                </Link>
                <Link>
                  <img src={linkedin}></img>
                </Link>
                <Link>
                  <img src={zalo}></img>
                </Link>
              </div>
            </div>
            <div className="certification">
              <Link>
                <img src={dadangky}></img>
              </Link>
              <Link>
                <img src={chungnhan}></img>
              </Link>
            </div>
          </div>
          <div className="note-footer">
            <div>
              Các thông tin trên YouMed chỉ dành cho mục đích tham khảo, tra cứu
              và không thay thế cho việc chẩn đoán hoặc điều trị y khoa.
            </div>
            <div>
              Cần tuyệt đối tuân theo hướng dẫn của Bác sĩ và Nhân viên y tế.
            </div>

            <div>Copyright © 2018 - 2024 Công ty TNHH YouMed Việt Nam.</div>
          </div>
        </div>
      </div>
    </>
  );
}
