
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  isEditMode = false;
  studentId: number | null = null;

  student = {
    fullName: '',
    email: '',
    course: '',
    age: null as number | null
  };

  courses = [
    'Full Stack Software Development',
    'Data Science',
    'Artificial Intelligence'
  ];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const existingStudent = this.studentService.getStudents()
        .find(s => s.id === Number(id));

      if (existingStudent) {
        this.isEditMode = true;
        this.studentId = existingStudent.id;

        this.student = {
          fullName: existingStudent.fullName,
          email: existingStudent.email,
          course: existingStudent.course,
          age: existingStudent.age
        };
      }
    }
  }

  onSubmit(): void {
    if (
      !this.student.fullName.trim() ||
      !this.student.email.trim() ||
      !this.student.course ||
      this.student.age === null
    ) {
      return;
    }

    if (
      this.student.age < 15 ||
      this.student.age > 100
    ) {
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.student.email)) {
      return;
    }

    if (this.isEditMode && this.studentId !== null) {
      const updatedStudent: Student = {
        id: this.studentId,
        fullName: this.student.fullName.trim(),
        email: this.student.email.trim(),
        course: this.student.course,
        age: this.student.age,
        attendanceStatus: 'Not Marked'
      };

      const existingStudent = this.studentService.getStudents()
        .find(s => s.id === this.studentId);

      if (existingStudent) {
        updatedStudent.attendanceStatus =
          existingStudent.attendanceStatus;
      }

      this.studentService.updateStudent(updatedStudent);
    } else {
      this.studentService.addStudent({
        fullName: this.student.fullName.trim(),
        email: this.student.email.trim(),
        course: this.student.course,
        age: this.student.age,
        attendanceStatus: 'Not Marked'
      });
    }

    this.router.navigate(['/students']);
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}
