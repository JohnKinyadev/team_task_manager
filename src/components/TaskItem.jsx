function TaskItem({ task, onDelete, onEdit, onToggleStatus }) {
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
          {task.status === "Completed" ? "Mark as Pending" : "Mark as Completed"}
        </button>
      </div>

      {task.description ? <p className="task-description">{task.description}</p> : null}

      <div className="task-meta">
        <span>Assigned to: {task.ownerName}</span>
        <span>Due date: {task.dueDate || "Not set"}</span>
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
}

export default TaskItem;
