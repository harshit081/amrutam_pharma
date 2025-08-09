import React from 'react';
import Breadcrumb from '../components/Breadcrumb';

const Dashboard = () => {
  const breadcrumbItems = ['Dashboard'];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-paynes-gray mb-4">Welcome to Amrutam Admin</h1>
        <p className="text-light-gray mb-8">
          Navigate through the sidebar to manage ingredients, appointments, and other administrative tasks.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-soft-green border border-hunter-green/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-hunter-green mb-2">Ingredients</h3>
            <p className="text-paynes-gray">Manage your herbal ingredients inventory</p>
          </div>
          
          <div className="bg-white-smoke border border-pale-gray rounded-lg p-6">
            <h3 className="text-lg font-semibold text-paynes-gray mb-2">Appointments</h3>
            <p className="text-light-gray">Schedule and manage patient appointments</p>
          </div>
          
          <div className="bg-pale-gray border border-light-gray/30 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-paynes-gray mb-2">Doctors</h3>
            <p className="text-light-gray">Manage doctor profiles and specialties</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
