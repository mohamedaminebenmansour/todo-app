import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from '../shared/model';

const selectAppState = createFeatureSelector<AppState>('app');

export const selectCurrentUser = createSelector(selectAppState, (state) => state.currentUser);

export const selectTasks = createSelector(selectAppState, (state) =>
  state.currentUser ? state.usersTasks[state.currentUser] || [] : []
);
