import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
// Ensure these match your filenames exactly (no .ts extension)
import { StudentListComponent } from './components/student-list/student-list'; 
import { AddStudentComponent } from './components/add-student/add-student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, StudentListComponent, AddStudentComponent],
  templateUrl: './app.html'
})
export class App { } // Must be 'App' for your main.server.ts
export { App as AppComponent }; // Must be 'AppComponent' for your main.ts
