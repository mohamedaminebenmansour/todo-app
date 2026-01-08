import { createReducer, on } from '@ngrx/store';
import { AppState } from '../shared/model';
import * as actions from './actions';

const initialState: AppState = {
  currentUser: null,
  usersTasks: {}
};

export const appReducer = createReducer(
  initialState,
  on(actions.login, (state, { user }) => {
    const updatedTasks = { ...state.usersTasks };
    if (!updatedTasks[user]) {
      updatedTasks[user] = [];  // Initialize for new user
    }
    return { ...state, currentUser: user, usersTasks: updatedTasks };
  }),
  on(actions.logout, (state) => {
    if (!state.currentUser) return { ...state, currentUser: null };
    const updatedTasks = { ...state.usersTasks };
    delete updatedTasks[state.currentUser];
    return { ...state, currentUser: null, usersTasks: updatedTasks };
  }),
  on(actions.addTask, (state, { task }) => {
    if (!state.currentUser) return state;
    const userTasks = [...(state.usersTasks[state.currentUser] || [])];
    userTasks.push(task);
    return {
      ...state,
      usersTasks: { ...state.usersTasks, [state.currentUser]: userTasks }
    };
  }),
  on(actions.updateTask, (state, { task }) => {
    if (!state.currentUser) return state;
    const userTasks = (state.usersTasks[state.currentUser] || []).map(t =>
      t.id === task.id ? task : t
    );
    return {
      ...state,
      usersTasks: { ...state.usersTasks, [state.currentUser]: userTasks }
    };
  }),
  on(actions.deleteTask, (state, { id }) => {
    if (!state.currentUser) return state;
    const userTasks = (state.usersTasks[state.currentUser] || []).filter(t => t.id !== id);
    return {
      ...state,
      usersTasks: { ...state.usersTasks, [state.currentUser]: userTasks }
    };
  }),
  on(actions.completeTask, (state, { id }) => {
    if (!state.currentUser) return state;
    const userTasks = (state.usersTasks[state.currentUser] || []).map(t =>
      t.id === id ? { ...t, completed: true } : t
    );
    return {
      ...state,
      usersTasks: { ...state.usersTasks, [state.currentUser]: userTasks }
    };
  })
);
