// student.ts
export type Gender = "male" | "female" | "other";

export interface StudentT {
  id: string;
  schoolId: string;
  classId: string; // Reference to a specific ClassArm
  armName?: string; // e.g. A, B
  firstName: string;
  lastName: string;
  middleName?: string;
  gender: Gender;
  dateOfBirth: string;
  admissionNumber: string;
  email?: string;
  phone?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  profileImageUrl?: string;
  status: "active" | "inactive";
  createdAt?: string;
  updatedAt?: string;
}

export const students: StudentT[] = [
  {
    id: "std_001",
    schoolId: "sch_001",
    classId: "ghs_jss1a",
    armName: "A",
    firstName: "Chinedu",
    lastName: "Okoro",
    gender: "male",
    dateOfBirth: "2010-03-15",
    admissionNumber: "GHS-ADM-001",
    email: "chinedu.okoro@example.com",
    phone: "+234 801 111 2222",
    address: "12 Freedom Street, Lagos",
    guardianName: "Mr. and Mrs. Okoro",
    guardianPhone: "+234 801 111 3333",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-05-01T09:00:00Z",
    updatedAt: "2023-08-01T12:00:00Z",
  },
  {
    id: "std_002",
    schoolId: "sch_001",
    classId: "ghs_jss1b",
    armName: "B",
    firstName: "Amaka",
    lastName: "Nwosu",
    gender: "female",
    dateOfBirth: "2010-07-22",
    admissionNumber: "GHS-ADM-002",
    email: "amaka.nwosu@example.com",
    phone: "+234 802 444 5555",
    address: "45 Unity Avenue, Lagos",
    guardianName: "Mr. Nwosu",
    guardianPhone: "+234 802 444 6666",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-05-02T09:00:00Z",
    updatedAt: "2023-08-02T12:00:00Z",
  },
  {
    id: "std_003",
    schoolId: "sch_002",
    classId: "sra_sss1a",
    armName: "A",
    firstName: "Emeka",
    lastName: "Udo",
    gender: "male",
    dateOfBirth: "2009-11-10",
    admissionNumber: "SRA-ADM-001",
    email: "emeka.udo@example.com",
    phone: "+234 803 777 8888",
    address: "78 Sunrise Road, Abuja",
    guardianName: "Mrs. Udo",
    guardianPhone: "+234 803 777 9999",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-06-01T09:00:00Z",
    updatedAt: "2023-08-05T12:00:00Z",
  },
  {
    id: "std_004",
    schoolId: "sch_003",
    classId: "kwc_jss2a",
    armName: "A",
    firstName: "Fatima",
    lastName: "Abdullahi",
    gender: "female",
    dateOfBirth: "2010-01-30",
    admissionNumber: "KWC-ADM-001",
    email: "fatima.abdullahi@example.com",
    phone: "+234 804 111 2222",
    address: "90 Kingsway Street, Ibadan",
    guardianName: "Mr. Abdullahi",
    guardianPhone: "+234 804 111 3333",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-07-01T09:00:00Z",
    updatedAt: "2023-08-07T12:00:00Z",
  },
  // ==========================
  // NEW STUDENTS — GHS JSS 1 (2023/2024)
  // classId: ghs_jss1_2324
  // schoolId: sch_001
  // ==========================
  {
    id: "std_010",
    schoolId: "sch_001",
    classId: "ghs_jss1_2324",
    armName: "A",
    firstName: "Samuel",
    lastName: "Adebayo",
    gender: "male",
    dateOfBirth: "2010-05-12",
    admissionNumber: "GHS-JSS1-2324-010",
    email: "samuel.adebayo@example.com",
    phone: "+234 805 123 4567",
    address: "18 College Road, Lagos",
    guardianName: "Mr. Adebayo",
    guardianPhone: "+234 805 123 4568",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-09-05T09:00:00Z",
    updatedAt: "2023-09-05T09:00:00Z",
  },
  {
    id: "std_011",
    schoolId: "sch_001",
    classId: "ghs_jss1_2324",
    armName: "B",
    firstName: "Zainab",
    lastName: "Sule",
    gender: "female",
    dateOfBirth: "2010-08-19",
    admissionNumber: "GHS-JSS1-2324-011",
    email: "zainab.sule@example.com",
    phone: "+234 806 234 5678",
    address: "22 Market Street, Lagos",
    guardianName: "Mrs. Sule",
    guardianPhone: "+234 806 234 5679",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-09-05T09:10:00Z",
    updatedAt: "2023-09-05T09:10:00Z",
  },
  {
    id: "std_012",
    schoolId: "sch_001",
    classId: "ghs_jss1_2324",
    armName: "A",
    firstName: "Daniel",
    lastName: "Eze",
    gender: "male",
    dateOfBirth: "2010-01-27",
    admissionNumber: "GHS-JSS1-2324-012",
    email: "daniel.eze@example.com",
    phone: "+234 807 345 6789",
    address: "7 Palm Avenue, Lagos",
    guardianName: "Mr. & Mrs. Eze",
    guardianPhone: "+234 807 345 6790",
    profileImageUrl: "/images/student.png",
    status: "active",
    createdAt: "2023-09-05T09:20:00Z",
    updatedAt: "2023-09-05T09:20:00Z",
  },
];

export default students;
