"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SchoolClass, ClassLevel } from "@/app/constants/classes";

interface ClassArmInput {
  id: string;
  name: string;
  capacity: number | "";
}

interface EditClassUIProps {
  schoolId: string;
  classData: SchoolClass;
}

export default function EditClassUI({ schoolId, classData }: EditClassUIProps) {
  const router = useRouter();

  const [level] = useState<ClassLevel>(classData.level); // locked
  const [session, setSession] = useState(classData.session);
  const [arms, setArms] = useState<ClassArmInput[]>(
    classData.arms.map((arm) => ({
      id: arm.id,
      name: arm.name,
      capacity: arm.capacity,
    }))
  );

  const handleClose = () => router.back();

  const handleAddArm = () =>
    setArms([
      ...arms,
      { id: `new-${Date.now()}`, name: "", capacity: "" },
    ]);

  const handleRemoveArm = (index: number) => {
    setArms(arms.filter((_, i) => i !== index));
  };

  const handleArmChange = (
    index: number,
    field: keyof ClassArmInput,
    value: string
  ) => {
    const updated = [...arms];
    if (field === "capacity") {
      updated[index][field] = value === "" ? "" : parseInt(value);
    } else {
      updated[index][field] = value;
    }
    setArms(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: SchoolClass = {
      ...classData,
      session,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      arms: arms.map((arm, i) => ({
        id: arm.id,
        name: arm.name,
        classCode: `${level.replace(/\s/g, "")}${arm.name}`,
        capacity: Number(arm.capacity),
        totalStudents:
          classData.arms.find((a) => a.id === arm.id)?.totalStudents || 0,
        status: "active",
      })),
    };

    try {
      console.log("Updated payload:", payload);
      alert("Class updated successfully!");
      router.push(`/dashboard/schools/${schoolId}/classes?refresh=true`);
    } catch (err) {
      console.error(err);
      alert("Failed to update class");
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
          <h2 className="text-yellow-600 font-bold text-lg">
            EDIT CLASS
          </h2>
          <button onClick={handleClose} className="text-red-600 text-3xl font-bold">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Class Level (locked) */}
          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <label className="text-sm font-medium min-w-[140px]">
              Class Level
            </label>
            <input
              value={level}
              disabled
              className="flex-1 px-3 py-2 border rounded-md bg-gray-100 text-sm"
            />
          </div>

          {/* Session */}
          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <label className="text-sm font-medium min-w-[140px]">
              Session
            </label>
            <input
              value={session}
              onChange={(e) => setSession(e.target.value)}
              required
              className="flex-1 px-3 py-2 border rounded-md text-sm"
            />
          </div>

          {/* Arms */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Arms</label>

            {arms.map((arm, index) => (
              <div key={arm.id} className="flex gap-2 items-center">
                <input
                  type="text"
                  value={arm.name}
                  onChange={(e) =>
                    handleArmChange(index, "name", e.target.value)
                  }
                  required
                  className="flex-1 px-3 py-2 border rounded-md text-sm"
                />

                <input
                  type="number"
                  min={1}
                  value={arm.capacity}
                  onChange={(e) =>
                    handleArmChange(index, "capacity", e.target.value)
                  }
                  required
                  className="w-32 px-3 py-2 border rounded-md text-sm"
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
              className="self-start bg-green-600 text-white px-4 py-1 rounded-md font-bold"
            >
              Add Arm
            </button>
          </div>

          {/* Footer */}
          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={handleClose}
              className="bg-red-600 text-white px-6 py-2 rounded-md font-bold"
            >
              CLOSE
            </button>

            <button
              type="submit"
              className="bg-yellow-600 text-white px-6 py-2 rounded-md font-bold"
            >
              UPDATE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
