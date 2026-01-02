import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import NotificationBar from "../Components/NotificationBar/NotificationBar";
import Breadcrumbs from "../Components/Breadcrumbs/Breadcrumbs";

export default function Layout() {
  return (
    <>
      <NotificationBar />
      <Navbar />
      <div className="text-center">
              <Breadcrumbs/>

      </div>
      
      <Outlet />   

      <Footer />
    </>
  );
}
