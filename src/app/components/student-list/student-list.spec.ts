
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentList } from './student-list';
import { StudentService } from '../../services/student';

describe('StudentList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentList],
      providers: [
        StudentService,
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create student list', () => {
    const fixture = TestBed.createComponent(StudentList);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initially have no students', () => {
    const fixture = TestBed.createComponent(StudentList);

    expect(fixture.componentInstance.students.length).toBe(0);
  });
});
