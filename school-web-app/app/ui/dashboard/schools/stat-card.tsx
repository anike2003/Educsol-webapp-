"use client";

import React from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="flex items-center p-4 bg-white shadow rounded-lg">
      {icon && <div className="mr-4">{icon}</div>}
      <div>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-gray-500 text-sm">{title}</div>
      </div>
    </div>
  );
};
