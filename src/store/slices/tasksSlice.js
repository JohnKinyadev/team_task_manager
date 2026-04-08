import { createSlice } from "@reduxjs/toolkit";

const starterTasks = [
  {
    id: "task-design-board",
    title: "Set up the project board",
    description: "Create the initial workflow for backlog, in progress, and done.",
    status: "Pending",
    dueDate: "",
    ownerId: "user-demo",
    ownerName: "Demo User",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "task-review-pr",
    title: "Review teammate pull request",
    description: "Leave feedback on component structure and route protection.",
    status: "Completed",
    dueDate: "",
    ownerId: "user-demo",
    ownerName: "Demo User",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const initialState = {
  items: starterTasks,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.items.unshift({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...action.payload,
      });
    },
    updateTask: (state, action) => {
      const { id, changes } = action.payload;
      const task = state.items.find((item) => item.id === id);

      if (!task) {
        return;
      }

      Object.assign(task, changes, {
        updatedAt: new Date().toISOString(),
      });
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addTask, updateTask, deleteTask } = tasksSlice.actions;

export const selectTasks = (state) => state.tasks.items;

export default tasksSlice.reducer;
