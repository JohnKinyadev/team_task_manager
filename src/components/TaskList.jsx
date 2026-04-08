import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  activeFilter,
  onDeleteTask,
  onEditTask,
  onToggleStatus,
}) {
  return (
    <section className="panel list-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Tasks</p>
          <h2>{activeFilter} Tasks</h2>
        </div>
        <span className="task-count">{tasks.length} item(s)</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks here yet.</h3>
          <p>Add a task or switch filters to see more items.</p>
        </div>
      ) : (
        <div className="task-stack">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
