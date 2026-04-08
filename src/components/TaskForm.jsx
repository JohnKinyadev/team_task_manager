import { useEffect, useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "Pending",
  dueDate: "",
};

function TaskForm({ task, onSubmit, onCancel }) {
  const [formValues, setFormValues] = useState(task || emptyTask);

  useEffect(() => {
    setFormValues(task || emptyTask);
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formValues);

    if (!task) {
      setFormValues(emptyTask);
    }
  };

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{task ? "Edit Task" : "Create Task"}</p>
          <h2>{task ? "Update task details" : "Add a new item to the board"}</h2>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            name="title"
            type="text"
            value={formValues.title}
            onChange={handleChange}
            placeholder="Prepare sprint demo"
            required
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            name="description"
            rows="4"
            value={formValues.description}
            onChange={handleChange}
            placeholder="Add any extra context for the team"
          />
        </label>

        <div className="split-fields">
          <label className="field">
            <span>Status</span>
            <select
              name="status"
              value={formValues.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </label>

          <label className="field">
            <span>Due Date</span>
            <input
              name="dueDate"
              type="date"
              value={formValues.dueDate}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="button-row">
          <button className="primary-button" type="submit">
            {task ? "Save Changes" : "Create Task"}
          </button>
          {onCancel ? (
            <button
              className="secondary-button"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
