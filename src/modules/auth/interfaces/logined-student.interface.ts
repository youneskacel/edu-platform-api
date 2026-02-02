import { Student } from "../../tenanted/student/student.entity";

export interface LoginedStudent {
  student: Student;
  access_token: string;
}
