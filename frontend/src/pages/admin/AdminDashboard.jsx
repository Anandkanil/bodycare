import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { LogOut, Users, Settings, Tickets, Bell } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Overview');

  const onLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case 'Overview':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-dark-800 p-6 rounded-lg border border-gray-800">
              <h3 className="text-gray-400 text-sm font-medium">Total Users</h3>
              <p className="text-3xl font-bold text-white mt-2">Loading...</p>
            </div>
            <div className="bg-dark-800 p-6 rounded-lg border border-gray-800">
              <h3 className="text-gray-400 text-sm font-medium">Active Subscriptions</h3>
              <p className="text-3xl font-bold text-white mt-2">Loading...</p>
            </div>
            <div className="bg-dark-800 p-6 rounded-lg border border-gray-800">
              <h3 className="text-gray-400 text-sm font-medium">Pending Approvals</h3>
              <p className="text-3xl font-bold text-primary-500 mt-2">Loading...</p>
            </div>
          </div>
        );
      case 'Users':
        return <div className="bg-dark-800 p-6 rounded-lg border border-gray-800 text-gray-300">Manage Users interface goes here...</div>;
      case 'Plans':
        return <div className="bg-dark-800 p-6 rounded-lg border border-gray-800 text-gray-300">Manage Plans interface goes here...</div>;
      default:
        return <div className="p-6"><p className="text-gray-400">Section pending implementation...</p></div>;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-dark-800 border-r border-gray-800 flex flex-col hidden md:flex">
        <div className="p-6 text-center border-b border-gray-800 text-white font-bold text-xl tracking-tighter">
          BODYCARE<span className="text-primary-500">ADMIN</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {['Overview', 'Users', 'Plans', 'Tickets', 'Announcements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-md transition ${activeTab === tab ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-dark-700 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800 flex items-center justify-between text-gray-400">
           <span className="text-sm truncate">{user?.name}</span>
          <button onClick={onLogout} className="hover:text-white transition p-2 bg-dark-700 rounded-md">
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden text-white">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-dark-900 p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
            <div className="text-sm text-gray-400">Admin Role</div>
          </div>
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
