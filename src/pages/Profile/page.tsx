import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const [profile, setProfile] = useState({
    name: 'Almadina Sandhu',
    email: 'almadina@example.com',
    phone: '+92-300-1234567',
    address: '123 Plant Street, Nature City, Punjab, Pakistan'
  });

  const dummyOrders = [
    { id: '#ORD-9823', date: 'May 20, 2026', items: 'Monstera Deliciosa, Ceramic Pot', total: '$65.00', status: 'Processing' },
    { id: '#ORD-8734', date: 'April 15, 2026', items: 'Snake Plant', total: '$25.00', status: 'Delivered' },
    { id: '#ORD-7645', date: 'March 02, 2026', items: 'Fiddle Leaf Fig', total: '$45.00', status: 'Delivered' },
    { id: '#ORD-6556', date: 'January 28, 2026', items: 'Peace Lily, Plant Food', total: '$38.00', status: 'Delivered' },
    { id: '#ORD-5467', date: 'December 10, 2025', items: 'Aloe Vera', total: '$18.00', status: 'Delivered' }
  ];

  const wishlist = [
    { id: 1, name: 'Bonsai Tree', price: '$85.00' },
    { id: 2, name: 'Rubber Plant', price: '$35.00' },
    { id: 3, name: 'String of Pearls', price: '$22.00' }
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Delivered') return 'bg-[#d8f3dc] text-[#1b4332] dark:bg-[#1b4332] dark:text-[#d8f3dc]';
    if (status === 'Processing') return 'bg-[#f5a623] text-white';
    return 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 min-h-screen py-12 px-4 md:px-8 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sidebar / Profile Header & Form */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[20px] shadow-lg border border-transparent dark:border-gray-700 text-center flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-[#2d6a4f] text-white flex items-center justify-center font-bold text-4xl mb-4 border-4 border-[#d8f3dc] dark:border-gray-600">
              {profile.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h2 className="text-2xl font-bold text-[#1b4332] dark:text-white">{profile.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{profile.email}</p>
            <div className="flex gap-2 w-full justify-center">
              <span className="px-3 py-1 bg-[#d8f3dc] text-[#1b4332] dark:bg-[#1b4332] dark:text-[#d8f3dc] text-xs font-bold rounded-full">Member since 2025</span>
              <span className="px-3 py-1 bg-[#f5a623] text-white text-xs font-bold rounded-full">{dummyOrders.length} Orders</span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-[20px] shadow-lg border border-transparent dark:border-gray-700">
            <h3 className="text-xl font-serif text-[#1b4332] dark:text-white mb-6">Edit Profile</h3>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#1b1b1b] dark:text-gray-200">Full Name</label>
                <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#1b1b1b] dark:text-gray-200">Email</label>
                <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#1b1b1b] dark:text-gray-200">Phone</label>
                <input type="text" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#1b1b1b] dark:text-gray-200">Delivery Address</label>
                <textarea value={profile.address} onChange={e => setProfile({...profile, address: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc] min-h-[80px]" />
              </div>
              <button type="submit" className="mt-4 bg-[#2d6a4f] hover:bg-[#1b4332] text-white font-bold py-2 px-4 rounded-full transition-colors">
                Save Changes
              </button>
            </form>
          </div>
        </div>

        {/* Main Content / Orders & Wishlist */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[20px] shadow-lg border border-transparent dark:border-gray-700 overflow-x-auto">
            <h3 className="text-xl font-serif text-[#1b4332] dark:text-white mb-6">Order History</h3>
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="py-3 px-4 text-[#1b4332] dark:text-gray-200 font-semibold">Order ID</th>
                  <th className="py-3 px-4 text-[#1b4332] dark:text-gray-200 font-semibold">Date</th>
                  <th className="py-3 px-4 text-[#1b4332] dark:text-gray-200 font-semibold">Items</th>
                  <th className="py-3 px-4 text-[#1b4332] dark:text-gray-200 font-semibold">Total</th>
                  <th className="py-3 px-4 text-[#1b4332] dark:text-gray-200 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {dummyOrders.map((order, i) => (
                  <tr key={order.id} className={i % 2 === 0 ? 'bg-[#f8fffe] dark:bg-gray-800' : 'bg-white dark:bg-gray-750'}>
                    <td className="py-4 px-4 font-mono text-sm dark:text-gray-300">{order.id}</td>
                    <td className="py-4 px-4 text-sm dark:text-gray-300">{order.date}</td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400 max-w-[200px] truncate">{order.items}</td>
                    <td className="py-4 px-4 font-bold text-[#1b1b1b] dark:text-white">{order.total}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-[20px] shadow-lg border border-transparent dark:border-gray-700">
            <h3 className="text-xl font-serif text-[#1b4332] dark:text-white mb-6">My Wishlist</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wishlist.map(item => (
                <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm flex flex-col bg-[#f8fffe] dark:bg-gray-900 transition-transform hover:-translate-y-1">
                  <div className="h-32 bg-[#d8f3dc] dark:bg-gray-800 flex justify-center items-center p-2">
                    <img src="/images/plant.svg" alt={item.name} className="max-h-full max-w-full opacity-80" />
                  </div>
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <h4 className="font-bold text-[#1b1b1b] dark:text-white truncate">{item.name}</h4>
                    <p className="text-[#f5a623] font-bold">{item.price}</p>
                    <Link to="/cart" className="mt-auto block text-center bg-[#2d6a4f] hover:bg-[#1b4332] text-white text-sm font-bold py-2 rounded-full transition-colors">
                      Add to Cart
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
