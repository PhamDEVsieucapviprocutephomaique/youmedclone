import React, { useState, useRef } from "react";
import Carouselbooking from "./Carouselbooking";
import "../../styles/booking/bookingdoctor.scss";
import imgfooterbooking from "../../assets/images/Booking/Feature2.webp";
const Bookingdoctor = () => {
  return (
    <>
      <Carouselbooking></Carouselbooking>
      <div className="bkdoctor-footer">
        <div className="title">
          <div>An tâm tìm và đặt bác sĩ</div>
          <div>Hơn 600 bác sĩ chính thức từ youmed</div>
        </div>
        <div className="body">
          <div className="img">
            <img src={imgfooterbooking}></img>
          </div>
          <div className="section">
            <div className="item">
              <div> Đội ngũ bac sĩ </div>
              <div>
                Tất cả các bã sĩ đều có liên kết chính thức với youmed để đảm
                bảo lịch đặt khám của bạn được xác nhận
              </div>
            </div>
            <div className="item">
              <div> Đặt khám dễ dàng nhanh chóng,chủ động</div>
              <div>
                Chỉ với 1 phút bạn có thể đặt khám thành công với bác sĩ , phiếu
                khám bao gồm số thứ tự và khung thời gian dự kiến{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Bookingdoctor;
