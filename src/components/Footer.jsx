import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1C1C1C] text-gray-300 py-4">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} WEXL DEVELOPMENT TEAM</p>
        <p className="text-xs mt-1">Created by WEXL DEVELOPMENT TEAM</p>
      </div>
    </footer>
  );
};

export default Footer;
