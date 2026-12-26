
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  // Initial student records
  private students: Student[] = [

    'Kilari Naveen',
    'Spandana Gadipi',
    'Snehitha Gattepally',
    'Bitla Shruthi',
    'Bhukya Akhila',
    'Jangili Vamshi',
    'Bolla Rohith',
    'BALAKRISHNA MALOTH',
    'Ponnala Ranadeep',
    'Ravula Soumya',
    'Kalluri Ashok',
    'Kuncham Venu',
    'Adlamidhi Vijay Kumar',
    'Ganaparapu Vignesh',
    'AISHWARYA BORELLY',
    'Duvva Anandsai',
    'Vadluri Bindu Sri',
    'Gottimukula Pravalika',
    'Meesala Divya',
    'Chikkela Pranitha',
    'Goskula Kiriti',
    'Bhukya Revanth',
    'Syed Zakriya',
    'Geetha Sri Mamilla',
    'Dhatrika Sai Harshitha',
    'THATI SAI KIRAN',
    'Gudala Sanjay',
    'Palagani Anil',
    'Prerana Barahalikar',
    'Lahari Cherukuri',
    'Vanaja Dasari',
    'ShivaKumar Billapati',
    'Godugunuru Praveen',
    'Lanka Swathi',
    'Archith Thatipamula',
    'Naragudam Sanjana',
    'KUKATLA AJAY',
    'Sai Kumar Lingala',
    'Boyapati Mounika',
    'Shahistha Tahniyath',
    'Adepu Rishitha',
    'Mohammed Masoom Baba',
    'Parpatakam Lakshman',
    'Saikumar Jangiti',
    'Chinnayagari Nagesh',
    'Vinakonda Swapnika',
    'Jegurupati Gayathri Niharika',
    'Muvva Meghana',
    'Udthyavath Bhargav Naik',
    'Padilam Tharun',
    'Akula Pranathi',
    'Akula Harshitha',
    'Shaik Shoaib',
    'Karipe Uday',
    'Patel Mahalaxmi',
    'Archana Puli',
    'Anupriya Dodla',
    'Goud Sunitha',
    'Inturu Yugandhar',
    'Pandula Srikanth',
    'Karvala Anand',
    'RAYAPU SUDHEER REDDY',
    'RAPAKA VINAY KUMAR',
    'Shubham Kumar',
    'Boda Bhanu Chander',
    'Akshitha Kasam',
    'KORE NIHARIKA',
    'SUNKAM SATHWIKA',
    'Alamgiri Sowmya',
    'YELLU NANDINI',
    'Kolagani Alankrutha',
    'Kata Prasanna',
    'Dommati Srilekha',
    'G Srilatha',
    'MARDHAL HEMIMA',
    'SURA VENKATA SAI KALYAN',
    'Mahajan Ashok',
    'Thotla Ashwith',
    'Amaragonda Sai Ram',
    'Soradu Simhadri',
    'Sumanth Reddy Guduru',
    'Motupalli Sai Venkata Hemalatha',
    'Maddela Partha Saradhi',
    'Kaparaboina Shashidhar',
    'Bale Sharwani',
    'Neethu Yadav',
    'Tekulapally Srilatha',
    'Thanniru Sampoorna',
    'Enjam Sai Priya',
    'Merugu Roshan',
    'JUTTU VIJAY KUMAR',
    'Valdas Hasini',
    'Talakokkula Chandrakanth',
    'Errabelli Karthik',
    'V.Sreedhar',
    'Basani Sricharan',
    'PRANAY MAKTHALA',
    'Neha Vippari',
    'Kommoju Gnana Prasuna',
    'Nikhitha Kyatham',
    'Manasa Sirangi',
    'Kandula Sravani',
    'Bingi Shruthi',
    'Amtul Jameel',
    'Maheshwari Arroju',
    'Chinthakindi Teja',
    'Rachakonda Sushma',
    'Banda Prashanth Reddy',
    'Ram Rohith Buhyavarapu',
    'Rathakanti Rohith',
    'GANGISHETTY VARUN',
    'Chennappagari Navitha',
    'Kanneboina Vaishnavi Yadav',
    'Kosuri Harshitha',
    'Boga Sudharshini Sree',
    'Roshni Kumari',
    'Yada Aakankshs',
    'VEERAGANTI RENUKA',
    'Gudipati Vikram',
    'GARIGANTI VINAY VARDHAN',
    'M Archith Goud',
    'KATIKOLA KARTHIK',
    'Shiva Ramakrishna',
    'Kavati Raju',
    'Keerthi Laxmi Prasad',
    'MD RAHEEM UDDIN',
    'C Nikhil'

  ].map((fullName, index) => ({
    id: index + 1,
    fullName,
    email: `student${index + 1}@gmail.com`,
    course: 'Not provided',
    age: 21,
    attendanceStatus: 'Not Marked' as const
  }));

  // Automatically generate next ID
  private nextId = this.students.length + 1;

  // Get all students
  getStudents(): Student[] {
    return this.students;
  }

  // Get student by ID
  getStudentById(id: number): Student | undefined {
    return this.students.find(student => student.id === id);
  }

  // Get total students
  getTotalStudents(): number {
    return this.students.length;
  }

  // Get present students
  getPresentStudents(): number {
    return this.students.filter(
      student => student.attendanceStatus === 'Present'
    ).length;
  }

  // Get absent students
  getAbsentStudents(): number {
    return this.students.filter(
      student => student.attendanceStatus === 'Absent'
    ).length;
  }

  // Get not marked students
  getNotMarkedStudents(): number {
    return this.students.filter(
      student => student.attendanceStatus === 'Not Marked'
    ).length;
  }

  // Add new student
  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({
      ...student,
      id: this.nextId++
    });
  }

  // Update student
  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = student;
    }
  }

  // Delete student
  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  // Mark attendance
  markAttendance(
    id: number,
    status: 'Present' | 'Absent' | 'Not Marked'
  ): void {
    const student = this.getStudentById(id);

    if (student) {
      student.attendanceStatus = status;
    }
  }

  // Search students
  searchStudents(keyword: string): Student[] {
    const search = keyword.trim().toLowerCase();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }
}
