"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSchoolUI() {
  const router = useRouter();
  const [logo, setLogo] = useState<File | null>(null);

  const handleClose = () => {
    router.back();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Construct payload safely
    const payload = {
      name: (form.elements.namedItem("schoolName") as HTMLInputElement).value,
      code: (form.elements.namedItem("schoolCode") as HTMLInputElement).value,
      location: (form.elements.namedItem("location") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      status: "active" as const,
      logo: logo || null,
    };

    try {
      // Here you would call your API
      // await createSchool(payload);
      console.log("Payload ready to send:", payload);
      alert("School added successfully!");
      router.push("/dashboard/schools?refresh=true");
    } catch (err) {
      console.error(err);
      alert("Failed to add school");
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
          <h2 className="text-green-600 font-bold text-lg">ADD SCHOOL INFORMATION</h2>
          <button onClick={handleClose} className="text-red-600 text-3xl font-bold">
            ×
          </button>
        </div>

        {/* Logo Upload */}
        <div className="flex flex-col items-center mb-6">
          <label className="relative w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden cursor-pointer">
            <span className="absolute bottom-0 right-0 bg-green-600 text-white w-7 h-7 flex items-center justify-center rounded-full border-2 border-white text-lg font-semibold">
              +
            </span>
            <Image
              src={logo ? URL.createObjectURL(logo) : "/images/house-icon.png"}
              width={60}
              height={60}
              alt="School Logo"
              className="object-contain"
            />
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setLogo(e.target.files?.[0] || null)}
            />
          </label>
          <span className="text-gray-500 text-sm mt-2">Upload School Logo (optional)</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {[
            { label: "School Name", id: "schoolName" },
            { label: "School Code", id: "schoolCode" },
            { label: "Location", id: "location" },
            { label: "Email", id: "email", type: "email" },
            { label: "Phone Number", id: "phone" },
          ].map((field) => (
            <div
              key={field.id}
              className="flex flex-col sm:flex-row gap-2 items-start sm:items-center"
            >
              <label
                htmlFor={field.id}
                className="text-sm font-medium text-gray-700 min-w-[140px]"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                name={field.id}
                type={field.type || "text"}
                required
                className="flex-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          ))}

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
