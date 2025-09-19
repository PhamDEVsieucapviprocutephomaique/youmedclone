import Herosection from "../../components/maincomponents/Herosection";
import Dowload from "../../components/Auxiliary/Dowload";
import { Outlet, Link, useLocation } from "react-router-dom";
import "../../styles/booking/layoutbooking.scss";
import { IoMdSnow } from "react-icons/io";
import { CiHospital1 } from "react-icons/ci";
import { FaClinicMedical } from "react-icons/fa";
import { useState } from "react";

const Layoutbooking = () => {
  const location = useLocation();

  const handelclick = (value) => {};
  return (
    <>
      <Herosection></Herosection>
      <div className="menu-booking">
        <Link
          to="/dat-kham/bac-si"
          className={
            location.pathname == "/dat-kham/bac-si"
              ? "item color-border"
              : "item"
          }
        >
          <div className="img">
            <IoMdSnow />
          </div>
          <div className="name">Đặt khám bác sĩ </div>
        </Link>
        <Link
          to="/dat-kham/benh-vien"
          className={
            location.pathname == "/dat-kham/benh-vien"
              ? "item color-border"
              : "item"
          }
        >
          <div className="img">
            <CiHospital1 />
          </div>
          <div className="name">Đặt khám bệnh viện</div>
        </Link>
        <Link
          to="/dat-kham/phong-kham"
          className={
            location.pathname == "/dat-kham/phong-kham"
              ? "item color-border"
              : "item"
          }
        >
          <div className="img">
            <FaClinicMedical />
          </div>
          <div className="name">Đặt khám phòng khám</div>
        </Link>
      </div>
      <Outlet></Outlet>
      <Dowload></Dowload>
    </>
  );
};

export default Layoutbooking;
