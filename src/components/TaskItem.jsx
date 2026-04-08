import { memo } from "react";

const TaskItem = memo(function TaskItem({ task, onDelete, onEdit, onToggleStatus }) {
  return (
    <article className="task-card">
      <div className="task-top-row">
        <div>
          <span
            className={
              task.status === "Completed" ? "status-badge done" : "status-badge"
            }
          >
            {task.status}
          </span>
          <h3>{task.title}</h3>
        </div>
        <button
          type="button"
          className="ghost-button"
          onClick={() => onToggleStatus(task)}
        >
          {task.status === "Completed" ? "Mark Pending" : "Mark Complete"}
        </button>
      </div>

      {task.description ? <p className="task-description">{task.description}</p> : null}

      <div className="task-meta">
        <span>Owner: {task.ownerName}</span>
        <span>Due: {task.dueDate || "No due date"}</span>
      </div>

      <div className="button-row">
        <button
          type="button"
          className="secondary-button"
          onClick={() => onEdit(task.id)}
        >
          Edit
        </button>
        <button
          type="button"
          className="danger-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
});

export default TaskItem;
