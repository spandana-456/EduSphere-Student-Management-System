
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getTotalStudents();
  }

  get presentStudents(): number {
    return this.studentService.getPresentStudents();
  }

  get absentStudents(): number {
    return this.studentService.getAbsentStudents();
  }

  get fullStackStudents(): number {
    return this.studentService.getStudents().filter(
      student => student.course === 'Full Stack Software Development'
    ).length;
  }

  get dataScienceStudents(): number {
    return this.studentService.getStudents().filter(
      student => student.course === 'Data Science'
    ).length;
  }

  get aiStudents(): number {
    return this.studentService.getStudents().filter(
      student => student.course === 'Artificial Intelligence'
    ).length;
  }

  get todayDate(): string {
    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
