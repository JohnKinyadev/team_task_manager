import Navbar from "../components/Navbar";
import TaskDashboard from "../components/TaskDashboard";

function DashboardPage({
  currentUser,
  onLogout,
  tasks,
  onCreateTask,
  onDeleteTask,
  onUpdateTask,
}) {
  return (
    <div className="dashboard-shell">
      <Navbar currentUser={currentUser} onLogout={onLogout} />
      <TaskDashboard
        currentUser={currentUser}
        tasks={tasks}
        onCreateTask={onCreateTask}
        onDeleteTask={onDeleteTask}
        onUpdateTask={onUpdateTask}
      />
    </div>
  );
}

export default DashboardPage;
