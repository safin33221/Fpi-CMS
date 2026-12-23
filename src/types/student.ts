import { IDepartment } from "./department";
import { ISemester } from "./semester";
import { IUser } from "./user";

export interface IStudent {
  id: string;

  userId?: string | null;
  user?: IUser

  name: string;
  roll: string | null;
  registrationNo: string | null;

  shift?: "MORNING" | "DAY";
  isTransferredIn?: boolean;
  joinedSemester?: number;
  transferDate?: string | null;
  tcNumber?: string | null;

  session?: string | null;
  batch?: string | null;

  phone?: string | null;
  dob?: string | null;

  departmentId: string;
  semesterId: string;

  department: IDepartment;
  semester: ISemester;
  status: string
  createdAt: string;
  updatedAt: string;
}