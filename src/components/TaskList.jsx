import { memo } from "react";
import TaskItem from "./TaskItem";

const TaskList = memo(function TaskList({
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
          <p className="eyebrow">Task List</p>
          <h2>{activeFilter} tasks</h2>
        </div>
        <span className="task-count">{tasks.length} item(s)</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks in this view yet.</h3>
          <p>Create one above or change the active filter to see more work.</p>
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
});

export default TaskList;
