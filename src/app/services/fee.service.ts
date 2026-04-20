import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class FeeService {
  private students: Student[] = [
    { id: 1, name: 'Rahul Kumar', rollNo: 'CS101', totalFee: 5000, paidAmount: 5000, status: 'Paid' },
    { id: 2, name: 'Sneha Roy', rollNo: 'CS102', totalFee: 5000, paidAmount: 2000, status: 'Pending' }
  ];

  getStudents() {
    return this.students;
  }

  addStudent(student: Student) {
    this.students.push(student);
  }
}
