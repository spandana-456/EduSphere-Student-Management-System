
import { TestBed } from '@angular/core/testing';
import { Dashboard } from './dashboard';
import { StudentService } from '../../services/student';

describe('Dashboard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [StudentService]
    }).compileComponents();
  });

  it('should create the dashboard', () => {
    const fixture = TestBed.createComponent(Dashboard);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();
  });

  it('should initially show zero students', () => {
    const fixture = TestBed.createComponent(Dashboard);
    const component = fixture.componentInstance;

    expect(component.totalStudents).toBe(0);
  });
});
