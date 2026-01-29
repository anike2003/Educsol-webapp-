"use client";

import Image from "next/image";
import Link from "next/link";

export function AddSchoolButton() {
  return (
    <div className="p-2 mt-3">
      <Link href="/dashboard/schools/add-school">
        <button
          className="flex items-center gap-2 sm:gap-3 bg-white px-3 sm:px-4 py-2 rounded-lg border border-white shadow-sm hover:shadow-md transition-shadow"
        >
          <span className="w-6 sm:w-7 h-6 sm:h-7">
            <Image
              src="/images/plus.png"
              width={30}
              height={30}
              alt="plus icon"
            />
          </span>

          <span className="text-[16px] sm:text-[18px] md:text-[20px] text-[#2eb24c] font-semibold tracking-wide">
            Add School
          </span>
        </button>
      </Link>
    </div>
  );
}
