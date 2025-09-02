class Course {
  subject: string;
  grade: number;

  constructor(subject: string, grade: number) {
    this.subject = subject;
    this.grade = grade;
  }
}

class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID;
    this.name = name;
    this.courses = courses;
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
    return total / this.courses.length;
  }

  printInfo(): void {
    console.log(`\nStudent: ${this.name} (ID: ${this.studentID})`);
    this.courses.forEach(c =>
      console.log(`- ${c.subject}: ${c.grade}`)
    );
    console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
  }
}

const s1 = new Student(1, "Alice", [
  new Course("Math", 3.5),
  new Course("Science", 3.0),
  new Course("History", 2.8),
  new Course("English", 3.7),
]);

const s2 = new Student(2, "Bob", [
  new Course("Math", 2.5),
  new Course("Science", 3.2),
  new Course("History", 2.9),
  new Course("English", 3.1),
]);

const s3 = new Student(3, "Charlie", [
  new Course("Math", 3.9),
  new Course("Science", 3.8),
  new Course("History", 3.7),
  new Course("English", 3.5),
]);

const students: Student[] = [s1, s2, s3];

console.log("=== Student Information ===");
students.forEach(s => s.printInfo());

s1.addCourse(new Course("Art", 3.2));
s2.addCourse(new Course("Art", 2.7));
s3.addCourse(new Course("Art", 3.9));

console.log("\n=== After Adding New Course ===");
students.forEach(s => s.printInfo());
