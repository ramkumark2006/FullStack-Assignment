import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeeService } from '../../services/fee.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-student.html' // Changed to match your sidebar
})
export class AddStudentComponent {
  newStudent: any = { name: '', rollNo: '', totalFee: 0, paidAmount: 0 };

  constructor(private feeService: FeeService) {}

  saveStudent() {
    const studentData: Student = { 
      ...this.newStudent, 
      id: Date.now(),
      status: this.newStudent.paidAmount >= this.newStudent.totalFee ? 'Paid' : 'Pending'
    };
    this.feeService.addStudent(studentData);
    this.newStudent = { name: '', rollNo: '', totalFee: 0, paidAmount: 0 };
    alert('Student Added!');
  }
}
