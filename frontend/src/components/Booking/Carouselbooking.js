import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "../../styles/booking/Carouselbooking.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CiUser } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";
import { MdArrowForwardIos } from "react-icons/md";

const Carouselbooking = () => {
  const settings = {
    // dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 3,
  };
  const [listuse] = useState([
    { id: 1, name: "use1", age: "18" },
    { id: 2, name: "use2", age: "19" },
    { id: 3, name: "use3", age: "20" },
    { id: 4, name: "use4", age: "21" },
    { id: 5, name: "use5", age: "22" },
    { id: 6, name: "use6", age: "18" },
    { id: 7, name: "use7", age: "18" },
    { id: 8, name: "use8", age: "18" },
  ]);

  return (
    <div className="slick-doctor">
      <div className="header-slick">
        <div className="title">Đặt khám bác sĩ</div>
        <div>
          <div>Xem tất cả</div>
          <MdArrowForwardIos className="header-icon" />
        </div>
      </div>
      <div className="slider-container">
        <Slider {...settings} className="slide">
          {listuse.map((item, index) => {
            return (
              <div className="item" key={index}>
                <div className="item-content">
                  <CiUser className="avatar" />
                  <div className="name">
                    <div className="name-user">{item.name}</div>
                    <div className="name-specialty">{item.age}</div>
                  </div>
                  <div className="booknow">
                    <div>Đặt lịch ngay</div>
                    <FaArrowRight className="icon" />
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default Carouselbooking;
