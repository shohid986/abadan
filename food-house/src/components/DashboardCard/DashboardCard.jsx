function DashboardCard({ title, value, icon }) {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
      <div className="card-body">
        <h2 className="card-title">{icon} {title}</h2>
        <p className="text-lg font-semibold">{value}</p>
      </div>
    </div>
  );
}

export default DashboardCard;
