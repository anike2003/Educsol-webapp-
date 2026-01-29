"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClassLevel } from "@/app/constants/classes";

interface ClassArmInput {
  name: string;
  capacity: number | "";
}

interface AddClassUIProps {
  schoolId: string;
}

export default function AddClassUI({ schoolId }: AddClassUIProps) {
  const router = useRouter();

  const [level, setLevel] = useState<ClassLevel>("JSS 1");
  const [session, setSession] = useState("2023/2024");
  const [arms, setArms] = useState<ClassArmInput[]>([
    { name: "A", capacity: "" },
  ]);

  const handleClose = () => router.back();

  const handleAddArm = () => setArms([...arms, { name: "", capacity: "" }]);
  const handleRemoveArm = (index: number) => {
    setArms(arms.filter((_, i) => i !== index));
  };
  const handleArmChange = (index: number, field: keyof ClassArmInput, value: string) => {
    const newArms = [...arms];
    if (field === "capacity") {
      newArms[index][field] = value === "" ? "" : parseInt(value);
    } else {
      newArms[index][field] = value;
    }
    setArms(newArms);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload = {
      schoolId,
      level,
      session,
      arms: arms.map((arm, i) => ({
        id: `${level}-${arm.name}-${i}`,
        name: arm.name,
        classCode: `${level.replace(/\s/g, "")}${arm.name}`,
        capacity: arm.capacity,
        totalStudents: 0,
        status: "active",
      })),
    };

    try {
      console.log("Payload ready to send:", payload);
      alert("Class added successfully!");
      router.push(`/dashboard/schools/${schoolId}/classes?refresh=true`);
    } catch (err) {
      console.error(err);
      alert("Failed to add class");
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white max-w-2xl w-full max-h-screen overflow-y-auto rounded-lg shadow-lg p-6 sm:p-8"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-green-600 font-bold text-lg">ADD CLASS</h2>
          <button onClick={handleClose} className="text-red-600 text-3xl font-bold">
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Class Level */}
          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
            <label className="text-sm font-medium text-gray-700 min-w-[140px]">
              Class Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as ClassLevel)}
              required
              className="flex-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              {["JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"].map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Session */}
          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
            <label className="text-sm font-medium text-gray-700 min-w-[140px]">Session</label>
            <input
              type="text"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              required
              className="flex-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>

          {/* Arms */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Arms</label>
            {arms.map((arm, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Arm Name (A, B, ...)"
                  value={arm.name}
                  onChange={(e) => handleArmChange(index, "name", e.target.value)}
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
                <input
                  type="number"
                  placeholder="Capacity"
                  min={1}
                  value={arm.capacity}
                  onChange={(e) => handleArmChange(index, "capacity", e.target.value)}
                  required
                  className="w-32 px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
                {arms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveArm(index)}
                    className="text-red-600 font-bold px-2"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddArm}
              className="self-start bg-green-600 text-white px-4 py-1 rounded-md font-bold hover:bg-green-700 transition"
            >
              Add Arm
            </button>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={handleClose}
              className="bg-red-600 text-white px-6 py-2 rounded-md font-bold hover:bg-red-800 transition"
            >
              CLOSE
            </button>

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-md font-bold hover:bg-green-700 transition"
            >
              SAVE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
