import { IStudent } from "./student";
import { ITeacher } from "./teacher";

export interface IDepartment {
    id: string;
    name: string;
    code: string;

    headId?: string | null;
    morningCiId?: string | null;
    dayCiId?: string | null;

    createdAt: string;
    updatedAt: string;

    students?: IStudent[];
    teachers?: ITeacher[];

    head?: ITeacher | null;
    morningCi?: ITeacher | null;
    dayCi?: ITeacher | null;

    _count?: {
        students: number;
        teachers: number;
    };
}