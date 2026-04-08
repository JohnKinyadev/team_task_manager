import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import {
  addTask,
  deleteTask,
  selectTasks,
  updateTask,
} from "../taskSlice.js";
import { selectCurrentUser } from "../authSlice.js";

function TaskDashboard() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const tasks = useSelector(selectTasks);
  const [filter, setFilter] = useState("All");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const userTasks = tasks.filter((task) => task.ownerId === currentUser?.id);

  const filteredTasks =
    filter === "All"
      ? userTasks
      : userTasks.filter((task) => task.status === filter);

  const taskSummary = [
    { label: "All Tasks", value: userTasks.length },
    {
      label: "Pending",
      value: userTasks.filter((task) => task.status === "Pending").length,
    },
    {
      label: "Completed",
      value: userTasks.filter((task) => task.status === "Completed").length,
    },
  ];

  const taskBeingEdited =
    userTasks.find((task) => task.id === editingTaskId) ?? null;

  function handleCreateTask(taskData) {
    dispatch(
      addTask({
        ...taskData,
        ownerId: currentUser.id,
        ownerName: currentUser.name,
      }),
    );
  }

  function handleUpdateTask(taskData) {
    if (!editingTaskId) {
      return;
    }

    dispatch(
      updateTask({
        id: editingTaskId,
        changes: taskData,
      }),
    );
    setEditingTaskId(null);
  }

  function handleDeleteTask(taskId) {
    dispatch(deleteTask(taskId));

    if (editingTaskId === taskId) {
      setEditingTaskId(null);
    }
  }

  function handleEditTask(taskId) {
    setEditingTaskId(taskId);
  }

  function handleStatusToggle(task) {
    dispatch(
      updateTask({
        id: task.id,
        changes: {
          status: task.status === "Completed" ? "Pending" : "Completed",
        },
      }),
    );
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
  }

  return (
    <main className="dashboard-grid">
      <section className="panel summary-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Overview</p>
            <h2>Keep your work moving</h2>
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
