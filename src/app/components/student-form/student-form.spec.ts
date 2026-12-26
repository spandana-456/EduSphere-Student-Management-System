
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentForm } from './student-form';
import { StudentService } from '../../services/student';

describe('StudentForm', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentForm],
      providers: [
        StudentService,
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create the student form', () => {
    const fixture = TestBed.createComponent(StudentForm);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have three available courses', () => {
    const fixture = TestBed.createComponent(StudentForm);

    expect(fixture.componentInstance.courses.length).toBe(3);
  });
});
