export type ClassLevel =
  | "JSS 1"
  | "JSS 2"
  | "JSS 3"
  | "SSS 1"
  | "SSS 2"
  | "SSS 3";

export interface ClassArm {
  id: string;
  name: string; // A, B, C
  classCode: string; // e.g. SSS1A
  capacity: number;
  totalStudents: number;
  classTeacherId?: string;
  classTeacherName?: string;
  status: "active" | "inactive";
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SchoolClass {
  id: string;
  schoolId: string;
  session: string;
  level: ClassLevel;
  arms: ClassArm[];
}

const classesData: SchoolClass[] = [
  // ==========================
  // GREENWOOD HIGH SCHOOL
  // ==========================
  {
    id: "ghs_jss1_2324",
    schoolId: "sch_001",
    session: "2023/2024",
    level: "JSS 1",
    arms: [
      {
        id: "ghs_jss1a",
        name: "A",
        classCode: "JSS1A",
        capacity: 35,
        totalStudents: 33,
        classTeacherId: "tch_001",
        classTeacherName: "Mr. Ade",
        status: "active",
        createdBy: "admin_001",
        createdAt: "2023-05-01T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
      {
        id: "ghs_jss1b",
        name: "B",
        classCode: "JSS1B",
        capacity: 35,
        totalStudents: 31,
        classTeacherId: "tch_002",
        classTeacherName: "Mrs. Bello",
        status: "active",
        createdBy: "admin_001",
        createdAt: "2023-05-01T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
    ],
  },
  {
    id: "ghs_jss1_2425",
    schoolId: "sch_001",
    session: "2024/2025",
    level: "JSS 1",
    arms: [
      {
        id: "ghs_jss1a_2425",
        name: "A",
        classCode: "JSS1A",
        capacity: 36,
        totalStudents: 34,
        classTeacherId: "tch_004",
        classTeacherName: "Mr. Chike",
        status: "active",
        createdBy: "admin_010",
        createdAt: "2024-05-01T09:00:00Z",
        updatedAt: "2024-08-01T12:00:00Z",
      },
      {
        id: "ghs_jss1b_2425",
        name: "B",
        classCode: "JSS1B",
        capacity: 36,
        totalStudents: 35,
        classTeacherId: "tch_005",
        classTeacherName: "Mrs. Funke",
        status: "active",
        createdBy: "admin_010",
        createdAt: "2024-05-01T09:00:00Z",
        updatedAt: "2024-08-01T12:00:00Z",
      },
    ],
  },

  {
    id: "ghs_jss2_2324",
    schoolId: "sch_001",
    session: "2023/2024",
    level: "JSS 2",
    arms: [
      {
        id: "ghs_jss2a",
        name: "A",
        classCode: "JSS2A",
        capacity: 40,
        totalStudents: 38,
        classTeacherId: "tch_001",
        classTeacherName: "Mr. Ade",
        status: "active",
        createdBy: "admin_002",
        createdAt: "2023-05-05T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
      {
        id: "ghs_jss2b",
        name: "B",
        classCode: "JSS2B",
        capacity: 40,
        totalStudents: 36,
        classTeacherId: "tch_003",
        classTeacherName: "Mr. Okafor",
        status: "active",
        createdBy: "admin_002",
        createdAt: "2023-05-05T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
    ],
  },
  {
    id: "ghs_jss2_2425",
    schoolId: "sch_001",
    session: "2024/2025",
    level: "JSS 2",
    arms: [
      {
        id: "ghs_jss2a_2425",
        name: "A",
        classCode: "JSS2A",
        capacity: 42,
        totalStudents: 39,
        classTeacherId: "tch_006",
        classTeacherName: "Mrs. Nneka",
        status: "active",
        createdBy: "admin_011",
        createdAt: "2024-05-05T09:00:00Z",
        updatedAt: "2024-08-01T12:00:00Z",
      },
      {
        id: "ghs_jss2b_2425",
        name: "B",
        classCode: "JSS2B",
        capacity: 42,
        totalStudents: 40,
        classTeacherId: "tch_007",
        classTeacherName: "Mr. Emeka",
        status: "active",
        createdBy: "admin_011",
        createdAt: "2024-05-05T09:00:00Z",
        updatedAt: "2024-08-01T12:00:00Z",
      },
    ],
  },

  {
    id: "ghs_sss1_2324",
    schoolId: "sch_001",
    session: "2023/2024",
    level: "SSS 1",
    arms: [
      {
        id: "ghs_sss1a",
        name: "A",
        classCode: "SSS1A",
        capacity: 45,
        totalStudents: 42,
        classTeacherId: "tch_001",
        classTeacherName: "Mr. Ade",
        status: "active",
        createdBy: "admin_003",
        createdAt: "2023-06-01T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
      {
        id: "ghs_sss1b",
        name: "B",
        classCode: "SSS1B",
        capacity: 45,
        totalStudents: 39,
        classTeacherId: "tch_002",
        classTeacherName: "Mrs. Bello",
        status: "active",
        createdBy: "admin_003",
        createdAt: "2023-06-01T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
      {
        id: "ghs_sss1c",
        name: "C",
        classCode: "SSS1C",
        capacity: 45,
        totalStudents: 40,
        classTeacherId: "tch_003",
        classTeacherName: "Mr. Okafor",
        status: "active",
        createdBy: "admin_003",
        createdAt: "2023-06-01T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
    ],
  },

  // ==========================
  // SUNRISE ACADEMY
  // ==========================
  {
    id: "sra_sss1_2324",
    schoolId: "sch_002",
    session: "2023/2024",
    level: "SSS 1",
    arms: [
      {
        id: "sra_sss1a",
        name: "A",
        classCode: "SSS1A",
        capacity: 30,
        totalStudents: 28,
        classTeacherId: "tch_002",
        classTeacherName: "Mrs. Bello",
        status: "active",
        createdBy: "admin_005",
        createdAt: "2023-05-10T09:00:00Z",
        updatedAt: "2023-08-01T12:00:00Z",
      },
    ],
  },
];

export default classesData;
