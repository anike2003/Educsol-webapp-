"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import classesData, { SchoolClass } from "@/app/constants/classes";

interface ClassesListProps {
  schoolId: string;
}

export default function ClassesList({ schoolId }: ClassesListProps) {
  const router = useRouter();

  // State
  const [data, setData] = useState<SchoolClass[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [minStudents, setMinStudents] = useState<number | "">("");
  const [minArms, setMinArms] = useState<number | "">("");
  const [currentSession, setCurrentSession] = useState<string>(""); // "" = All sessions

  const pageSize = 5;

  // Extract unique sessions for this school
  const sessions = Array.from(
    new Set(classesData.filter(c => c.schoolId === schoolId).map(c => c.session))
  );

  // Load classes for this school and current session
  useEffect(() => {
    const schoolClasses = classesData.filter(
      (cls) =>
        cls.schoolId === schoolId &&
        (currentSession === "" || cls.session === currentSession)
    );
    setData(schoolClasses);
    setCurrentPage(1); // reset page on data change
  }, [schoolId, currentSession]);


  // Filtered data
  const filteredData = data.filter((cls) => {
    const totalStudents = cls.arms.reduce((sum, arm) => sum + arm.totalStudents, 0);
    const matchesSearch = cls.level.toLowerCase().includes(search.toLowerCase());
    const matchesStudents = minStudents === "" || totalStudents >= minStudents;
    const matchesArms = minArms === "" || cls.arms.length >= minArms;
    return matchesSearch && matchesStudents && matchesArms;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = filteredData.slice(startIndex, endIndex);

  const handleClassClick = (cls: SchoolClass) => {
    router.push(`/dashboard/schools/${schoolId}/classes/${cls.id}`);
  };

  const handleManageClick = (e: React.MouseEvent, cls: SchoolClass) => {
    e.stopPropagation();
    router.push(`/dashboard/schools/${schoolId}/classes/${cls.id}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Classes</h1>
          <p className="text-sm text-gray-500">Manage classes for this school</p>
        </div>

        {/* Add Class Button */}
        <Link href={`/dashboard/schools/${schoolId}/classes/add`}>
          <button className="flex items-center gap-2 sm:gap-3 bg-white px-3 sm:px-4 py-2 rounded-lg border border-white shadow-sm hover:shadow-md transition-shadow">
            <span className="w-6 sm:w-7 h-6 sm:h-7">
              <Image src="/images/plus.png" width={30} height={30} alt="plus icon" />
            </span>
            <span className="text-[16px] sm:text-[18px] md:text-[20px] text-[#2eb24c] font-semibold tracking-wide">
              Add Class
            </span>
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
        {/* Session Filter */}
        <select
          value={currentSession}
          onChange={(e) => setCurrentSession(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm sm:w-40 w-full"
        >
          <option value="">All Sections</option>

          {sessions.map((session) => (
            <option key={session} value={session}>
              {session}
            </option>
          ))}
        </select>

        {/* Search */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm min-w-0">
          <Image src="/images/file.svg" width={20} height={20} alt="Search" />
          <input
            type="text"
            placeholder="Search class"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-none outline-none text-sm bg-transparent w-full"
          />
        </div>

        {/* Min Students */}
        <input
          type="number"
          min={0}
          placeholder="Min Students"
          value={minStudents}
          onChange={(e) =>
            setMinStudents(e.target.value === "" ? "" : parseInt(e.target.value))
          }
          className="px-3 py-2 border rounded-lg text-sm sm:w-32 w-full"
        />

        {/* Min Arms */}
        <input
          type="number"
          min={0}
          placeholder="Min Arms"
          value={minArms}
          onChange={(e) =>
            setMinArms(e.target.value === "" ? "" : parseInt(e.target.value))
          }
          className="px-3 py-2 border rounded-lg text-sm sm:w-32 w-full"
        />
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm mt-4">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Session</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Students</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No. Arms</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {currentData.length > 0 ? (
              currentData.map((cls) => {
                const totalStudents = cls.arms.reduce((sum, arm) => sum + arm.totalStudents, 0);
                return (
                  <tr
                    key={cls.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleClassClick(cls)}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{cls.level}</td>
                    <td className="px-6 py-4 text-gray-600">{cls.session}</td>
                    <td className="px-6 py-4 text-gray-600">{totalStudents}</td>
                    <td className="px-6 py-4 text-gray-600">{cls.arms.length}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {cls.arms.map(arm => arm.classTeacherName || "—").join(", ")}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium">
                      <button
                        onClick={(e) => handleManageClick(e, cls)}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Manage
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                  No classes match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4 mt-4">
        {currentData.map((cls) => {
          const totalStudents = cls.arms.reduce((sum, arm) => sum + arm.totalStudents, 0);
          return (
            <div
              key={cls.id}
              className="p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md cursor-pointer"
              onClick={() => handleClassClick(cls)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-gray-900">{cls.level}</div>
                  {/* Adding the Session Info */}
                  <div className="text-sm text-gray-500">
                    Session: {cls.session}
                  </div>
                  <div className="text-sm text-gray-500">
                    {totalStudents} Students • {cls.arms.length} Arms • Teachers: {cls.arms.map(a => a.classTeacherName).join(", ")}
                  </div>
                </div>
                <button
                  onClick={(e) => handleManageClick(e, cls)}
                  className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Manage
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded-md text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded-md text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
