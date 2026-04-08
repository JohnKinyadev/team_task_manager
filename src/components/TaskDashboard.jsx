import { useCallback, useMemo, useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function TaskDashboard({
  currentUser,
  tasks,
  onCreateTask,
  onDeleteTask,
  onUpdateTask,
}) {
  const [filter, setFilter] = useState("All");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const userTasks = useMemo(
    () => tasks.filter((task) => task.ownerId === currentUser?.id),
    [currentUser?.id, tasks],
  );

  const filteredTasks = useMemo(() => {
    if (filter === "All") {
      return userTasks;
    }

    return userTasks.filter((task) => task.status === filter);
  }, [filter, userTasks]);

  const taskSummary = useMemo(
    () => [
      { label: "All Tasks", value: userTasks.length },
      {
        label: "Pending",
        value: userTasks.filter((task) => task.status === "Pending").length,
      },
      {
        label: "Completed",
        value: userTasks.filter((task) => task.status === "Completed").length,
      },
    ],
    [userTasks],
  );

  const taskBeingEdited =
    userTasks.find((task) => task.id === editingTaskId) ?? null;

  const handleCreateTask = useCallback(
    (taskData) => {
      onCreateTask({
        ...taskData,
        ownerId: currentUser.id,
        ownerName: currentUser.name,
      });
    },
    [currentUser.id, currentUser.name, onCreateTask],
  );

  const handleUpdateTask = useCallback(
    (taskData) => {
      if (!editingTaskId) {
        return;
      }

      onUpdateTask(editingTaskId, taskData);
      setEditingTaskId(null);
    },
    [editingTaskId, onUpdateTask],
  );

  const handleDeleteTask = useCallback(
    (taskId) => {
      onDeleteTask(taskId);
      if (editingTaskId === taskId) {
        setEditingTaskId(null);
      }
    },
    [editingTaskId, onDeleteTask],
  );

  const handleEditTask = useCallback((taskId) => {
    setEditingTaskId(taskId);
  }, []);

  const handleStatusToggle = useCallback(
    (task) => {
      onUpdateTask(task.id, {
        status: task.status === "Completed" ? "Pending" : "Completed",
      });
    },
    [onUpdateTask],
  );

  const handleCancelEdit = useCallback(() => {
    setEditingTaskId(null);
  }, []);

  return (
    <main className="dashboard-grid">
      <section className="panel summary-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Overview</p>
            <h2>Track the team's momentum</h2>
          </div>
          <div className="filter-group">
            {["All", "Pending", "Completed"].map((option) => (
              <button
                key={option}
                type="button"
                className={filter === option ? "filter-pill active" : "filter-pill"}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="summary-grid">
          {taskSummary.map((item) => (
            <article key={item.label} className="stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <TaskForm
        key={taskBeingEdited?.id ?? "new-task"}
        task={taskBeingEdited}
        onSubmit={taskBeingEdited ? handleUpdateTask : handleCreateTask}
        onCancel={taskBeingEdited ? handleCancelEdit : null}
      />

      <TaskList
        tasks={filteredTasks}
        activeFilter={filter}
        onDeleteTask={handleDeleteTask}
        onEditTask={handleEditTask}
        onToggleStatus={handleStatusToggle}
      />
    </main>
  );
}

export default TaskDashboard;
