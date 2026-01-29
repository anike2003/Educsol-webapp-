"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import classesData, { SchoolClass, ClassArm } from "@/app/constants/classes";
import studentsData, { StudentT } from "@/app/constants/students";
import Link from "next/link";
import DeleteClassModal from "./modals/delete-class-modal";

type Props = {
  schoolId: string;
  classId: string;
};

export default function ClassDetailsInfo({ schoolId, classId }: Props) {
  const router = useRouter();
  const [classData, setClassData] = useState<SchoolClass | null>(null);
  const [studentList, setStudentList] = useState<StudentT[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArm, setSelectedArm] = useState<string>("all"); // For dropdown

  // Modals
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    // Find the class details using schoolId and classId
    const cls = classesData.find((c) => c.schoolId === schoolId && c.id === classId);
    setClassData(cls || null);

    // Filter students by schoolId and classId
    const studentsInClass = studentsData.filter(
      (s) => s.schoolId === schoolId && s.classId === classId
    );
    setStudentList(studentsInClass);

    setSelectedArm("all"); // reset dropdown when class changes
  }, [schoolId, classId]);

  const getTeacherName = (arm: ClassArm) => arm.classTeacherName || "Not Assigned";
  const getClassLevel = () => classData?.level || "Unknown";

  if (!classData) return <div className="text-center py-8">Class not found</div>;

  const totalStudents = classData.arms.reduce((sum, arm) => sum + arm.totalStudents, 0);

  // Filter students by search and selected arm
  const filteredStudents = studentList.filter((s) => {
  const matchesSearch =
    s.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.admissionNumber.toLowerCase().includes(searchQuery.toLowerCase());

  const matchesArm =
    selectedArm === "all" || s.armName === selectedArm;

  return matchesSearch && matchesArm;
});


  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-[#1AA939] px-8 py-6 rounded-2xl shadow-lg text-white flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{classData.level}</h1>
          <p className="text-white/80">Session: {classData.session}</p>
          <p className="text-white/80">{getClassLevel()} Level</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{totalStudents}</div>
          <div className="text-white/80">Students</div>
        </div>
      </div>

      {/* Class Arms Info */}
      <div className="bg-green-50 p-6 rounded-xl border border-green-100 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Class Arms</h3>
        {classData.arms.map((arm) => (
          <div
            key={arm.id}
            className="flex justify-between items-center border-b border-gray-200 py-2 last:border-b-0"
          >
            <div className="flex items-center space-x-3">
              <Image
                src="/images/teacher.png"
                width={32}
                height={32}
                alt="Teacher photo"
                className="rounded-full"
              />
              <div>
                <span className="font-medium">Arm: {arm.name}</span>
                <p className="text-sm text-gray-600">Teacher: {getTeacherName(arm)}</p>
                <p className="text-sm text-gray-500">Status: {arm.status}</p>
              </div>
            </div>
            <div>{arm.totalStudents}/{arm.capacity} students</div>
          </div>
        ))}
      </div>

      {/* Student List */}
      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Students in Class</h3>

        {/* Filters: Search + Arm Dropdown */}
        <div className="flex space-x-3 items-center mb-4">
          <input
            type="text"
            placeholder="Enter student ID or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            value={selectedArm}
            onChange={(e) => setSelectedArm(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="all">All Arms</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>
        </div>

        {/* Student Table */}
        <div className="w-full overflow-x-auto bg-gray-50 p-4 rounded-xl border border-gray-200">
          <table className="min-w-[700px] w-full table-auto text-sm text-gray-600">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Admission No.</th>
                <th className="px-4 py-2 text-left">Gender</th>
                <th className="px-4 py-2 text-left">Arm</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-gray-200">
                  <td className="px-4 py-2">{student.firstName} {student.lastName}</td>
                  <td className="px-4 py-2">{student.admissionNumber}</td>
                  <td className="px-4 py-2">{student.gender}</td>
                  <td className="px-4 py-2">{student.armName || "-"}</td>
                  <td className="px-4 py-2">{student.status}</td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center px-4 py-2 text-gray-400">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Class Settings */}
<div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
  <h3 className="text-lg font-semibold text-gray-800 mb-2">Manage Class Settings</h3>
  <div className="flex justify-between items-center">
    {/* Edit Class Button */}
    <Link href={`/dashboard/schools/${schoolId}/classes/${classData.id}/edit`}>
      <button className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-medium">
        Edit Class Info
      </button>
    </Link>

    {/* Delete Class Button */}
    <button
      onClick={() => setIsDeleteModalOpen(true)}
      className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
    >
      Delete Class
    </button>
  </div>

  {/* Delete Class Modal */}
  {classData && (
    <DeleteClassModal
      classData={classData}
      isOpen={isDeleteModalOpen}
      onClose={() => setIsDeleteModalOpen(false)}
      onSuccess={() => router.push(`/dashboard/schools/${schoolId}/classes?refresh=true`)}
    />
  )}
</div>

    </div>
  );
}
