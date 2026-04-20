import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeeService } from '../../services/fee.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html' // Changed to match your sidebar
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];

  constructor(private feeService: FeeService) { }

  ngOnInit(): void {
    this.students = this.feeService.getStudents();
  }
}
