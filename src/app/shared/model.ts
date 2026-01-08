export interface Task {
  id: string;
  title: string;
  description: string;
  priority: number;  
  dueDate: Date | null;
  completed: boolean;
}

export interface AppState {
  currentUser: string | null;
  usersTasks: { [user: string]: Task[] };
}
