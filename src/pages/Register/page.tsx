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
    <main className="flex justify-center items-center min-h-[80vh] px-8 py-8">
      <div className="bg-white p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] w-full max-w-[400px] flex flex-col items-center gap-6">
        <h2 className="font-serif">Create an Account</h2>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
              value={formData.confirmPassword}
              onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
            />
          </div>
          <button type="submit" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
            Register
          </button>
        </form>
        <p>Already have an account? <Link to="/login" className="text-[#2d6a4f] font-semibold hover:underline">Login here</Link></p>
      </div>
    </main>
  );
}
