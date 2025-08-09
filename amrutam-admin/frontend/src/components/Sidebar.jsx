import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MdDashboard,
  MdLocalHospital,
  MdPeople,
  MdEvent,
  MdStar,
  MdGrass,
  MdLocalOffer,
  MdHelp,
  MdShare,
  MdSettings,
  MdAccountBalanceWallet,
  MdRefresh,
  MdExpandMore,
  MdExpandLess
} from 'react-icons/md';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isIngredientsOpen, setIsIngredientsOpen] = useState(true);

  const topMenuItems = [
    { name: 'Dashboard', icon: MdDashboard, path: '/dashboard' },
    { name: 'Doctor', icon: MdLocalHospital, path: '/doctors' },
    { name: 'Patients', icon: MdPeople, path: '/patients' },
    { name: 'Appointment', icon: MdEvent, path: '/appointments' },
    { name: 'Specialties', icon: MdStar, path: '/specialties' }
  ];

  const bottomMenuItems = [
    { name: 'Coupons', icon: MdLocalOffer, path: '/coupons' },
    { name: 'Concerns', icon: MdHelp, path: '/concerns' },
    { name: 'Referral', icon: MdShare, path: '/referral' },
    { name: 'Customization', icon: MdSettings, path: '/customization' },
    { name: 'Wallet', icon: MdAccountBalanceWallet, path: '/wallet' },
    { name: 'Refund', icon: MdRefresh, path: '/refund' }
  ];

  const isActiveRoute = (path) => location.pathname === path;
  const isIngredientsActive = location.pathname.includes('/ingredients');

  const handleNavigation = (path) => {
    navigate(path);
  };

  const toggleIngredients = () => {
    setIsIngredientsOpen(!isIngredientsOpen);
  };

  return (
    <div className="h-full flex flex-col p-4">
      {/* Navigation Menu */}
      <nav className="space-y-1">
        {topMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveRoute(item.path);
          
          return (
            <div key={item.name}>
              <button
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-green-50 text-green-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                  isActive ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-medium">{item.name}</span>
              </button>
            </div>
          );
        })}

        {/* Ingredients Dropdown - positioned after Specialties */}
        <div>
          <button
            onClick={toggleIngredients}
            className={`w-full flex items-center justify-between px-3 py-3 text-left rounded-lg transition-colors duration-200 ${
              isIngredientsActive
                ? 'bg-green-50 text-green-700 font-semibold'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                isIngredientsActive ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                <MdGrass className="w-4 h-4" />
              </div>
              <span className="font-medium">Ingredients</span>
            </div>
            {isIngredientsOpen ? (
              <MdExpandLess className="w-4 h-4" />
            ) : (
              <MdExpandMore className="w-4 h-4" />
            )}
          </button>
          
          {/* Ingredients Submenu */}
          {isIngredientsOpen && (
            <div className="ml-11 mt-1 space-y-1">
              <button
                onClick={() => handleNavigation('/ingredients/list')}
                className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors duration-200 ${
                  isActiveRoute('/ingredients/list')
                    ? 'bg-green-50 text-green-700 font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                <span className="text-sm">Ingredients List</span>
              </button>
              <button
                onClick={() => handleNavigation('/ingredients/add')}
                className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors duration-200 ${
                  isActiveRoute('/ingredients/add')
                    ? 'bg-green-50 text-green-700 font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                <span className="text-sm">Add Ingredients</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom menu items */}
        {bottomMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveRoute(item.path);
          
          return (
            <div key={item.name}>
              <button
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-green-50 text-green-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                  isActive ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-medium">{item.name}</span>
              </button>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
