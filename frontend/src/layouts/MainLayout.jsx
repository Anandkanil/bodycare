import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-dark-900 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter logo-font">BODYCARE<span className="text-primary-500">GYM</span></h1>
          <nav>
            <a href="/login" className="px-4 py-2 hover:text-primary-500 transition">Login</a>
            <a href="/register" className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-md font-medium transition">Join Now</a>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-dark-800 text-gray-400 py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Bodycare Gym. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainLayout;
