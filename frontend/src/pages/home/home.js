import Herosection from "../../components/maincomponents/Herosection";
import SecurityBadge from "../../components/Auxiliary/SecurityBadge";
import Dowload from "../../components/Auxiliary/Dowload";
import Tutorial from "../../components/Auxiliary/Tutorial";
import Carouselbooking from "../../components/Booking/Carouselbooking";
import "../../styles/mainscss/home.scss";
export default function Home() {
  return (
    <>
      <Herosection></Herosection>
      <div className="title-booking">
        <div> Đặt lịch khám trực tuyến</div>
        <div>Tìm bác sĩ chính xác - đặt lịch khám dễ dàng</div>
      </div>
      <Carouselbooking></Carouselbooking>
      <Carouselbooking></Carouselbooking>
      <Carouselbooking></Carouselbooking>
      <Tutorial></Tutorial>
      <Dowload></Dowload>
      <SecurityBadge></SecurityBadge>
    </>
  );
}
