// import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import Booking from "./pages/booking/booking";
import Consult from "./pages/consult/consult";
import News from "./pages/news/news";
import Store from "./pages/store/store";
import Y360 from "./pages/y360/y360";
import Clinics from "./pages/youmed_clinics/clinics";
import Doctors from "./pages/youmed_doctors/doctors";
import Mainlayout from "./layouts/Mainlayout/mainlayout";
import Auth from "./components/Auth/Auth";
import Bookingdoctor from "./components/Booking/Bookingdoctor";
import Layoutbooking from "./layouts/Mainlayout/Layoutbooking";
import Bookingclinic from "./components/Booking/Bookingclinic";
import Bookinghospital from "./components/Booking/Bookinghospital";
import Apicall from "./components/Apicall";
import Doctorwed from "./pages/Doctor/Doctorwed.js";
import Infouser from "./layouts/Infouser.js";
import Account from "./components/Booking/Account.js";
import History from "./components/Booking/History.js";
import Historypayment from "./components/Booking/Historypayment.js";
import Profileuser from "./components/Booking/Profileuser.js";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainlayout></Mainlayout>}>
          <Route index element={<Home></Home>}></Route>
          <Route path="dat-kham">
            <Route index element={<Booking></Booking>}></Route>
            <Route element={<Layoutbooking></Layoutbooking>}>
              <Route
                path="bac-si"
                element={<Bookingdoctor></Bookingdoctor>}
              ></Route>
              <Route
                path="benh-vien"
                element={<Bookinghospital></Bookinghospital>}
              ></Route>
              <Route
                path="phong-kham"
                element={<Bookingclinic></Bookingclinic>}
              ></Route>
            </Route>
          </Route>
          <Route element={<Infouser></Infouser>}>
            <Route
              path="dat-kham/lich-kham"
              element={<History></History>}
            ></Route>
            <Route
              path="dat-kham/lich-su-thanh-toan"
              element={<Historypayment></Historypayment>}
            ></Route>
            <Route
              path="dat-kham/ho-so"
              element={<Profileuser></Profileuser>}
            ></Route>
            <Route
              path="dat-kham/tai-khoan"
              element={<Account></Account>}
            ></Route>
          </Route>
          <Route path="tu-van-truc-tuyen" element={<Consult></Consult>}></Route>
          <Route path="y360" element={<Y360></Y360>}></Route>
          <Route path="youmed-clinics" element={<Clinics></Clinics>}></Route>
          <Route path="hcp" element={<Doctors></Doctors>}></Route>
          <Route path="auth" element={<Auth></Auth>}></Route>
        </Route>
        <Route path="tin-tuc" element={<News></News>}></Route>
        <Route path="store" element={<Store></Store>}></Route>
        <Route path="apicall" element={<Apicall></Apicall>}></Route>
        <Route path="manager-doctor" element={<Doctorwed></Doctorwed>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
