
import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';
import { Student } from '../models/student';

describe('StudentService', () => {

  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all students', () => {
    const students = service.getStudents();

    expect(students.length).toBe(2);
  });

  it('should add a new student', () => {
    const newStudent: Omit<Student, 'id'> = {
      fullName: 'Kiran Kumar',
      email: 'kiran@example.com',
      course: 'Full Stack Software Development',
      age: 22,
      attendanceStatus: 'Not Marked'
    };

    service.addStudent(newStudent);

    expect(service.getStudents().length).toBe(3);
  });

  it('should delete a student', () => {
    service.deleteStudent(1);

    expect(service.getStudents().length).toBe(1);
  });

});
