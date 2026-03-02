// src/components/dashboard/StatCard.jsx
import React from 'react';

const StatCard = ({ title, value, icon, color }) => {
  // Mapping warna untuk Tailwind
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100'
  };

  const selectedColor = colorMap[color] || colorMap.blue;

  return (
    <div className={`p-6 rounded-xl border bg-white shadow-sm flex items-center justify-between`}>
      <div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          {title}
        </p>
        <p className="text-3xl font-bold mt-1 text-gray-800">
          {value}
        </p>
      </div>
      <div className={`text-3xl p-3 rounded-lg ${selectedColor}`}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;