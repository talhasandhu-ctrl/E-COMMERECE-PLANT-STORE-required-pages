import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.phone) {
      setError('Please fill in all fields');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    navigate('/login');
  };

  return (
    <main className="flex justify-center items-center min-h-[80vh] px-8 py-16 bg-[#f8fffe] dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] dark:shadow-gray-950 w-full max-w-[450px] flex flex-col items-center gap-6 border border-transparent dark:border-gray-700 transition-colors">
        <h2 className="font-serif text-[#1b1b1b] dark:text-white text-3xl">Create an Account</h2>
        {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="name" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Full Name</label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="phone" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Phone Number</label>
            <input
              type="tel"
              id="phone"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="password" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Password</label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
              value={formData.confirmPassword}
              onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
            />
          </div>
          <button type="submit" className="mt-4 inline-flex justify-center items-center px-6 py-3 rounded-full font-bold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332] text-lg">
            Register
          </button>
        </form>
        <p className="text-[#4a4a4a] dark:text-gray-300">Already have an account? <Link to="/login" className="text-[#2d6a4f] dark:text-[#d8f3dc] font-semibold hover:underline">Login here</Link></p>
      </div>
    </main>
  );
}
