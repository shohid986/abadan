import { useState } from "react";
import Topbar from "../../components/Topbar/Topbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import DashboardCards from "../../pages/DashboardCards/DashboardCards";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
    const [isDrawerOpen, setDrawerOpen] = useState(false);
    return (
      <div className="flex">
       <div className="drawer lg:drawer-open">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" checked={isDrawerOpen} onChange={() => setDrawerOpen(!isDrawerOpen)} />
      <div className="drawer-content">
        <Topbar onMenuClick={() => setDrawerOpen(!isDrawerOpen)} />
          
      <Outlet></Outlet>
      </div>
      <Sidebar />
    <div className="flex">
    </div>
    </div>
    </div>
    );
};

export default Dashboard;