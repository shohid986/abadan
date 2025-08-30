import DashboardCard from "../../components/DashboardCard/DashboardCard";


function DashboardCards() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <DashboardCard title="Today's Meals" value="9 served" icon="🍽️" />
      <DashboardCard title="Total Users" value="26 members" icon="👥" />
      <DashboardCard title="Pending Confirmations" value="3" icon="⏳" />
    </div>
  );
}

export default DashboardCards;
