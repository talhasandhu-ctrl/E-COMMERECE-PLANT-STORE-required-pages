import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    navigate('/dashboard');
  };

  return (
    <main className="flex justify-center items-center min-h-[80vh] px-8 bg-[#f8fffe] dark:bg-gray-900 transition-colors duration-300 py-16">
      <div className="bg-white dark:bg-gray-800 p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] dark:shadow-gray-950 w-full max-w-[400px] flex flex-col items-center gap-6 border border-transparent dark:border-gray-700 transition-colors">
        <h2 className="font-serif text-[#1b1b1b] dark:text-white text-3xl">Login to GreenLeaf</h2>
        {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="password" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <button
              type="button"
              className="inline-flex justify-center items-center px-6 py-2 rounded-full font-semibold transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] dark:border-[#d8f3dc] text-[#2d6a4f] dark:text-[#d8f3dc] hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332]"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide Password' : 'Show Password'}
            </button>
          </div>
          <button type="submit" className="mt-2 inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332] text-lg">
            Login
          </button>
        </form>
        <p className="text-[#4a4a4a] dark:text-gray-300">Don't have an account? <Link to="/register" className="text-[#2d6a4f] dark:text-[#d8f3dc] font-semibold hover:underline">Register here</Link></p>
      </div>
    </main>
  );
}
