import { Outlet, useLocation } from "react-router-dom";
import Footer from "../pages/shared/Footer/Footer";
import Navbar from "../pages/shared/Navbar/Navbar";

const Main = () => {
    const location = useLocation();
    console.log(location)
    const noHeaderFooterLogin = location.pathname.includes("login");
    const noHeaderFooterSignup = location.pathname.includes("signup");
    return (
        <div>
            <Outlet></Outlet>
            {noHeaderFooterSignup || noHeaderFooterLogin || <Footer></Footer>}
            
        </div>
    );
};

export default Main;