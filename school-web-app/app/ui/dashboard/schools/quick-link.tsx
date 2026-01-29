"use client";

import Link from "next/link";
import { JSX } from "react";
import {
  FaChalkboardTeacher,
  FaUsers,
  FaBook,
  FaSchool,
  FaCalendarAlt,
  FaCog,
} from "react-icons/fa";

interface QuickLinkProps {
  label: string;
  href: string;
}

const ICONS: Record<string, JSX.Element> = {
  Classes: <FaChalkboardTeacher className="w-5 h-5" />,
  Teachers: <FaUsers className="w-5 h-5" />,
  Subjects: <FaBook className="w-5 h-5" />,
  Students: <FaSchool className="w-5 h-5" />,
  Sessions: <FaCalendarAlt className="w-5 h-5" />,
  Settings: <FaCog className="w-5 h-5" />,
};

export default function QuickLink({ label, href }: QuickLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="
        group
        flex flex-col items-center justify-center
        gap-3
        p-6
        rounded-xl
        bg-white
        border border-gray-200
        shadow-sm
        transition-all duration-200 ease-in-out
        hover:border-[#1AA939]
        hover:shadow-md
        hover:-translate-y-0.5
        focus:outline-none
        focus:ring-2 focus:ring-[#1AA939]/40
      "
    >
      {/* Icon badge */}
      <div
        className="
          flex items-center justify-center
          w-12 h-12
          rounded-full
          bg-[#1AA939]/10
          text-[#1AA939]
          group-hover:bg-[#1AA939]
          group-hover:text-white
          transition-colors duration-200
        "
      >
        {ICONS[label]}
      </div>

      {/* Label */}
      <span className="text-sm font-semibold text-gray-800 group-hover:text-[#1AA939] transition">
        {label}
      </span>
    </Link>
  );
}
