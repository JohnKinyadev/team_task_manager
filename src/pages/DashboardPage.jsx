import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";

function DashboardPage() {
  return (
    <div className="dashboard-shell">
      <Navbar />
      <Dashboard />
    </div>
  );
}

export default DashboardPage;
