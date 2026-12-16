import type { EmployeeRole, EmployeeSalaryType } from "./employee.type";

export interface IRegisterEmployeerForm {
  fullName: string;
  email: string;
  phone_number: string;
  role: EmployeeRole;
  position: string;
  specialization: string;
  hireDate: string;
  salaryType: EmployeeSalaryType;
  baseSalary: string;
  percentageRate: string;
  avatar: FileList;
  bio: string;
}
