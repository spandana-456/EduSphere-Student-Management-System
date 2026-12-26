
export interface Student {
  id: number;
  fullName: string;
  email: string;
  course: string;
  age: number;
  attendanceStatus: 'Present' | 'Absent' | 'Not Marked';
}
