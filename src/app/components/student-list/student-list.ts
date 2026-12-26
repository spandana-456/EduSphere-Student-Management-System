
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  students: Student[] = [];
  searchText = '';
  selectedCourse = '';

  courses = [
    'Full Stack Software Development',
    'Data Science',
    'Artificial Intelligence'
  ];

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  get filteredStudents(): Student[] {
    let result = this.studentService.searchStudents(this.searchText);

    if (this.selectedCourse) {
      result = result.filter(
        student => student.course === this.selectedCourse
      );
    }

    return result;
  }

  editStudent(id: number): void {
    this.router.navigate(['/edit-student', id]);
  }

  deleteStudent(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }

  markAttendance(
    id: number,
    status: 'Present' | 'Absent'
  ): void {
    this.studentService.markAttendance(id, status);
    this.loadStudents();
  }

  clearSearch(): void {
    this.searchText = '';
    this.selectedCourse = '';
  }
}
