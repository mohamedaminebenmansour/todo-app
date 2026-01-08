import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectTasks } from '../../../store/selectors';
import { logout, addTask, updateTask, deleteTask, completeTask } from '../../../store/actions';
import { Task } from '../../../shared/model';
import { v4 as uuidv4 } from 'uuid';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {
  tasks$: Observable<Task[]>;
  taskForm: FormGroup;
  editingTask = signal<Task | null>(null);

  constructor(private store: Store, private fb: FormBuilder, private router: Router) {
    this.tasks$ = this.store.select(selectTasks);

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [1, [Validators.min(1), Validators.max(5)]],
      dueDate: [null]
    });
  }

  onAddOrUpdate() {
    if (this.taskForm.valid) {
      const task: Task = {
        ...this.taskForm.value,
        id: this.editingTask()?.id || uuidv4(),
        completed: this.editingTask()?.completed || false,
        dueDate: this.taskForm.value.dueDate ? new Date(this.taskForm.value.dueDate) : null
      };
      if (this.editingTask()) {
        this.store.dispatch(updateTask({ task }));
      } else {
        this.store.dispatch(addTask({ task }));
      }
      this.resetForm();
    }
  }

  editTask(task: Task) {
    this.editingTask.set(task);
    this.taskForm.patchValue(task);
  }

  deleteTask(id: string) {
    this.store.dispatch(deleteTask({ id }));
  }

  completeTask(id: string) {
    this.store.dispatch(completeTask({ id }));
  }

  logout() {
    this.store.dispatch(logout());
    this.router.navigate(['/login']);
  }

  private resetForm() {
    this.taskForm.reset({ priority: 1 });
    this.editingTask.set(null);
  }
}
