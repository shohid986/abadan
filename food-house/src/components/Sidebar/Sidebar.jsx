import { NavLink, useNavigate } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import { TbReportSearch } from "react-icons/tb";
import { VscFeedback } from "react-icons/vsc";
import { MdOutlineMenuBook } from "react-icons/md";
import { MdOutlineFoodBank } from "react-icons/md";
import { MdNoMealsOuline } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import { useContext } from "react";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { AuthContext } from "../../providers/AuthProvider";

function Sidebar() {
  
  const {setUser, user} = useContext(AuthContext)
  const navigate=useNavigate()
  const handleLogOut =()=> {
    setUser(null)
    navigate("/login")
  }



  return (
    <div className="drawer-side">
      <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
      <aside className="menu p-4 h- w-64 bg-base-100 text-base-content">
        <h2 className="text-xl font-bold mb-4">Dashboard Menu</h2>
        <div className="flex flex-col items-center justify-center">
          <ul className="menu text-[#0D1C17] text-lg flex flex-col items-center space-y-4">
           
           <NavLink
              to="/dashboard/food-plan"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <MdOutlineFoodBank />
                <li>Food plan</li>
              </span>
            </NavLink>

              <NavLink
              to="/dashboard/meal-history"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <FaHistory />
                <li>History</li>
              </span>
            </NavLink>
           
            <NavLink
              to="/dashboard/users"
              className={({ isActive }) =>
                isActive
                  ? "font-bold bg-[#E5F5F0] px-14 py-0.5"
                  : ""
              }
            >
              <span className="flex items-center">
                <FaUsers />
                <li>Users</li>
              </span>
            </NavLink>
            <NavLink
              to="/dashboard/reports"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <TbReportSearch />
                <li>Meals Reports</li>
              </span>
            </NavLink>
            <NavLink
              to="/dashboard/confirm-payment"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <FaMoneyCheckAlt />
                <li>Payments</li>
              </span>
            </NavLink>
            <NavLink
              to="/dashboard/food-menu"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <MdOutlineMenuBook />
                <li>Food menu</li>
              </span>
            </NavLink>
            <NavLink
              to="/dashboard/feedback"
              className={({ isActive }) =>
                isActive ? "font-bold bg-[#E5F5F0] px-14 py-0.5" : ""
              }
            >
              <span className="flex items-center">
                <VscFeedback />
                <li>Feedback</li>
              </span>
            </NavLink>
            {
              user? <li><button  onClick={handleLogOut} className="btn btn-soft">Logout</button></li> : ""
            }
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
