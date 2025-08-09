import React from 'react';

const Topbar = () => {
  return (
    <header className="bg-amrutam-white border-b border-pale-gray px-6 py-4">
      <div className="flex justify-end items-center">
        {/* User Profile Section */}
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-paynes-gray">Liam Michael</div>
            <div className="text-xs text-light-gray">Admin</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-light-gray flex items-center justify-center overflow-hidden">
            <img
              src="/api/placeholder/40/40"
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="w-full h-full bg-hunter-green flex items-center justify-center text-amrutam-white font-semibold text-sm">
              LM
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
