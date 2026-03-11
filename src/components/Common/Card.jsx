import React from "react";

const Card = ({ title, className = "", value, children }) => {
  return (
    <div className={`bg-white p-4 rounded-xl shadow ${className}`}>
      {title && <p className="text-gray-500 text-sm">{title}</p>}

      {value && (
        <h3 className="text-xl font-bold text-green-600 mt-1">{value}</h3>
      )}
      {children}
    </div>
  );
};

export default Card;
