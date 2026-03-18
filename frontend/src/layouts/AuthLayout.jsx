import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
      <div className="w-full max-w-md bg-dark-800 p-8 rounded-2xl shadow-2xl border border-gray-800 z-10 relative">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tighter">BODYCARE<span className="text-primary-500">GYM</span></h1>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
