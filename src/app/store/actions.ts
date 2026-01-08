import { createAction, props } from '@ngrx/store';
import { Task } from '../shared/model';

export const login = createAction('[Auth] Login', props<{ user: string }>());
export const logout = createAction('[Auth] Logout');

export const addTask = createAction('[Tasks] Add Task', props<{ task: Task }>());
export const updateTask = createAction('[Tasks] Update Task', props<{ task: Task }>());
export const deleteTask = createAction('[Tasks] Delete Task', props<{ id: string }>());
export const completeTask = createAction('[Tasks] Complete Task', props<{ id: string }>());
