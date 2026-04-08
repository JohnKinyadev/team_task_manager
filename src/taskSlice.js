import { createSlice } from "@reduxjs/toolkit";

const starterTasks = [
  {
    id: "task-follow-up-client",
    title: "Follow up on client feedback",
    description: "Review the latest notes and confirm the next action items.",
    status: "Pending",
    dueDate: "",
    ownerId: "user-alex",
    ownerName: "Alex Morgan",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "task-send-weekly-update",
    title: "Send weekly status update",
    description: "Share completed work, current priorities, and any blockers.",
    status: "Completed",
    dueDate: "",
    ownerId: "user-alex",
    ownerName: "Alex Morgan",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const initialState = {
  items: starterTasks,
};

const taskSlice = createSlice({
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

export const { addTask, updateTask, deleteTask } = taskSlice.actions;

export const selectTasks = (state) => state.tasks.items;

export default taskSlice.reducer;
