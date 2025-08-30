import { useState } from "react";
import Topbar from "./components/Topbar/Topbar";
import Dashboard from "./pages/DashboardCards/DashboardCards";
import Sidebar from "./components/Sidebar/Sidebar";

function App() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="drawer lg:drawer-open">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" checked={isDrawerOpen} onChange={() => setDrawerOpen(!isDrawerOpen)} />
      <div className="drawer-content flex flex-col">
        <Topbar onMenuClick={() => setDrawerOpen(!isDrawerOpen)} />
        <Dashboard />
      </div>
      <Sidebar />
    </div>
  );
}

export default App;
