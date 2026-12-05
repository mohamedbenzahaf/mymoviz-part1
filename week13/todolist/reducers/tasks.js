import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: [],
};

export const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.value.push(action.payload);
    },
    removeTask: (state, action) => {
      state.value = state.value.filter(task => task.id !== action.payload);
    },
    toggleTask: (state, action) => {
      const task = state.value.find(task => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
  },
});

export const { addTask, removeTask, toggleTask } = tasksSlice.actions;
export default tasksSlice.reducer;