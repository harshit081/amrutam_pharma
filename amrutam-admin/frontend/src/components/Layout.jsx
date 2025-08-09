import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <Navbar />
      
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white min-h-screen shadow-sm">
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <Topbar />
          
          {/* Page Content */}
          <main className="flex-1 p-6 bg-gray-50" style={{backgroundColor: '#f6f7f8'}}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
