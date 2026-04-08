import Navbar from "../components/Navbar";
import TaskDashboard from "../components/TaskDashboard";

function DashboardPage() {
  return (
    <div className="dashboard-shell">
      <Navbar />
      <TaskDashboard />
    </div>
  );
}

export default DashboardPage;
