import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Hero section */}
      <div className="relative pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80')] bg-cover bg-center brightness-[0.25]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl mb-6">Forge Your Legend</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto mb-10">
            Join the elite community of fitness enthusiasts. State-of-the-art equipment, expert trainers, and a relentless drive for greatness.
          </p>
          <div className="flex items-center justify-center gap-x-6">
            <Link
              to="/register"
              className="rounded-md bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition duration-300"
            >
              Start Your Journey
            </Link>
            <Link to="/login" className="text-sm font-semibold leading-6 text-white hover:text-gray-300">
              Member Login <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
