"use client";

import React from "react";

interface SchoolHeaderProps {
  name: string;
  logoUrl?: string;
}

export const SchoolHeader: React.FC<SchoolHeaderProps> = ({ name, logoUrl }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        {logoUrl && (
          <img
            src={logoUrl}
            alt={name}
            className="w-14 h-14 rounded-full object-cover mr-4"
          />
        )}
        <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
      </div>
    </div>
  );
};
