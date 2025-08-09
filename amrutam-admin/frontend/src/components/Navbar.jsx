import React from 'react';
import { MdArrowBack } from 'react-icons/md';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center space-x-4">
        {/* Back Button */}
        <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
          <MdArrowBack className="w-5 h-5 text-gray-600" />
        </button>
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img 
            src="/image_logo.png" 
            alt="Amrutam Logo" 
            className="w-8 h-8"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div className="w-8 h-8 bg-hunter-green rounded-full flex items-center justify-center" style={{display: 'none'}}>
            <span className="text-amrutam-white font-bold text-sm">A</span>
          </div>
          
          <img 
            src="/Amrutam_Text_Logo.png" 
            alt="AMRUTAM" 
            className="h-6"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <span className="text-xl font-bold text-paynes-gray" style={{display: 'none'}}>AMRUTAM</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
