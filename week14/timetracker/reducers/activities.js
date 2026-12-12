import { createSlice } from '@reduxjs/toolkit';

const initialState = { value: [] };

export const activitiesSlice = createSlice({
  name: 'activities',
  initialState,
  reducers: {
    addActivity: (state, action) => {
      state.value.push({ id: Date.now(), name: action.payload, seconds: 0, isRunning: false });
    },
    removeActivity: (state, action) => {
      state.value = state.value.filter(activity => activity.id !== action.payload);
    },
    startTimer: (state, action) => {
      const activity = state.value.find(a => a.id === action.payload);
      if (activity) activity.isRunning = true;
    },
    stopTimer: (state, action) => {
      const activity = state.value.find(a => a.id === action.payload);
      if (activity) activity.isRunning = false;
    },
    tick: (state, action) => {
      const activity = state.value.find(a => a.id === action.payload);
      if (activity) activity.seconds += 1;
    },
  },
});

export const { addActivity, removeActivity, startTimer, stopTimer, tick } = activitiesSlice.actions;
export default activitiesSlice.reducer;