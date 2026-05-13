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
    <main className="flex justify-center items-center min-h-[80vh] px-8">
      <div className="bg-white p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] w-full max-w-[400px] flex flex-col items-center gap-6">
        <h2 className="font-serif">Login to GreenLeaf</h2>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <button
              type="button"
              className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide Password' : 'Show Password'}
            </button>
          </div>
          <button type="submit" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
            Login
          </button>
        </form>
        <p>Don't have an account? <Link to="/register" className="text-[#2d6a4f] font-semibold hover:underline">Register here</Link></p>
      </div>
    </main>
  );
}
