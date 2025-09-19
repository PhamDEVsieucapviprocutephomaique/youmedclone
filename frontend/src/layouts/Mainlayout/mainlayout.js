import { Outlet } from "react-router-dom";

import Header from "../../components/maincomponents/header";
import Footer from "../../components/maincomponents/footer";

const Mainlayout = () => {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
};
export default Mainlayout;
