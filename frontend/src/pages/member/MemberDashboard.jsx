import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { LogOut, User, Menu, CreditCard, Ticket, Bell } from 'lucide-react';

const MemberDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Profile');

  const onLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (user?.status === 'Pending') {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center text-white flex-col gap-4">
        <div className="bg-yellow-600/20 text-yellow-500 p-6 rounded-lg border border-yellow-600/50 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-2">Account Pending</h2>
          <p>Your account is currently under review by an administrator. You will be notified once activated.</p>
        </div>
        <button onClick={onLogout} className="text-gray-400 hover:text-white transition">Sign Out</button>
      </div>
    );
  }

  if (user?.status === 'Rejected') {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center text-white flex-col gap-4">
        <div className="bg-red-600/20 text-red-500 p-6 rounded-lg border border-red-600/50 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-2">Account Rejected</h2>
          <p>We are sorry, but your membership application was rejected.</p>
        </div>
        <button onClick={onLogout} className="text-gray-400 hover:text-white transition">Sign Out</button>
      </div>
    );
  }

  const renderTabContent = () => {
    switch(activeTab) {
      case 'Profile':
        return <div className="p-6 bg-dark-800 rounded-lg shadow-lg border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-4">My Profile</h3>
            <div className="grid grid-cols-2 gap-4 text-gray-300">
              <p><span className="font-semibold text-gray-500">Name:</span> {user?.name}</p>
              <p><span className="font-semibold text-gray-500">Email:</span> {user?.email}</p>
              <p><span className="font-semibold text-gray-500">Role:</span> {user?.role}</p>
              <p><span className="font-semibold text-gray-500">Status:</span> <span className="text-green-500">{user?.status}</span></p>
            </div>
          </div>;
      case 'Plans':
        return <div className="p-6 bg-dark-800 rounded-lg shadow-lg border border-gray-800 text-gray-300">
          <h3 className="text-2xl font-bold text-white mb-4">Membership Plans</h3>
          <p>Loading plans...</p>
        </div>;
      default:
        return <div className="p-6"><p className="text-gray-400">Section pending implementation...</p></div>;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-dark-800 border-r border-gray-800 flex flex-col hidden md:flex">
        <div className="p-6 text-center border-b border-gray-800 text-white font-bold text-xl tracking-tighter">
          BODYCARE<span className="text-primary-500">GYM</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {['Profile', 'Plans', 'Memberships', 'Tickets', 'Announcements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-md transition ${activeTab === tab ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-dark-700 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={onLogout} className="flex items-center gap-2 text-gray-400 hover:text-white transition w-full px-4 py-2">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden text-white">
        {/* Header */}
        <header className="bg-dark-800 p-4 border-b border-gray-800 flex justify-between items-center md:hidden">
          <div className="font-bold text-lg">BODYCARE<span className="text-primary-500">GYM</span></div>
          <button className="text-gray-400"><Menu /></button>
        </header>
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-dark-900 p-6">
          <h1 className="text-3xl font-bold mb-6 text-white capitalize">{activeTab}</h1>
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default MemberDashboard;
