import { useState } from 'react';

const INITIAL_STOCK = [
  { id: '1', name: 'Snake Plant', category: 'Indoor', stock: 45, price: 25 },
  { id: '2', name: 'Aloe Vera', category: 'Succulents', stock: 12, price: 15 },
  { id: '3', name: 'Ficus Tree', category: 'Outdoor', stock: 8, price: 60 },
  { id: '4', name: 'Monstera', category: 'Indoor', stock: 0, price: 45 },
];

const BAR_DATA = [
  { label: 'Jan', heightPct: '40%' },
  { label: 'Feb', heightPct: '60%' },
  { label: 'Mar', heightPct: '80%' },
  { label: 'Apr', heightPct: '50%' },
  { label: 'May', heightPct: '90%' },
];

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStock = INITIAL_STOCK.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="py-16 px-8 flex flex-col items-center bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 w-full max-w-[1200px]">
        <h2 className="font-serif text-[#1b1b1b] dark:text-white text-3xl">Admin Dashboard</h2>
      </div>

      {/* Stats row */}
      <div className="flex gap-4 mb-8 flex-wrap w-full max-w-[1200px]">
        {[
          { label: 'Products', value: '124' },
          { label: 'Orders', value: '89' },
          { label: 'Customers', value: '1,205' },
          { label: 'Revenue', value: '$14,500' },
        ].map(stat => (
          <div key={stat.label} className="flex-1 min-w-[200px] bg-[#2d6a4f] dark:bg-[#1b4332] text-white px-6 py-6 rounded-[15px] flex flex-col items-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-transparent dark:border-gray-700 transition-colors">
            <h3 className="font-serif text-[#d8f3dc] mb-2">{stat.label}</h3>
            <h2 className="font-serif text-white text-4xl">{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Actions row */}
      <div className="flex gap-4 mb-8 flex-wrap w-full max-w-[1200px]">
        {['Add Product', 'View Orders', 'Manage Users', 'Settings'].map(action => (
          <div key={action} className="flex-1 min-w-[150px] bg-white dark:bg-gray-800 px-6 py-6 rounded-[15px] flex flex-col items-center cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-950 hover:shadow-md transition-all border border-transparent dark:border-gray-700">
            <h3 className="font-serif text-[#1b4332] dark:text-[#d8f3dc]">{action}</h3>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <section className="py-8 px-8 flex flex-col items-center w-full max-w-[1200px]">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
          Monthly Sales
        </h2>
        <div className="flex items-end gap-4 h-[200px] py-4 border-b-2 border-[#1b4332] dark:border-gray-600 w-full max-w-[600px]">
          {BAR_DATA.map(bar => (
            <div key={bar.label} className="flex flex-col items-center flex-1">
              <div
                className="w-full max-w-[60px] bg-[#2d6a4f] dark:bg-[#d8f3dc] rounded-t-[5px] transition-all"
                style={{ height: bar.heightPct }}
              ></div>
              <span className="mt-2 text-sm font-bold text-[#1b1b1b] dark:text-gray-300">{bar.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory table */}
      <div className="bg-white dark:bg-gray-800 rounded-[15px] px-6 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-950 overflow-x-auto w-full max-w-[1200px] border border-transparent dark:border-gray-700 transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-serif text-2xl text-[#1b1b1b] dark:text-white">Inventory Stock</h3>
          <input
            type="text"
            placeholder="Search inventory..."
            className="px-4 py-2 rounded-full border border-[#2d6a4f] dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['ID', 'Product Name', 'Category', 'Stock', 'Price', 'Status'].map(col => (
                <th key={col} className="px-4 py-4 text-left border-b border-gray-200 dark:border-gray-700 text-[#1b1b1b] dark:text-gray-200 font-bold">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredStock.map((item, idx) => (
              <tr
                key={item.id}
                className={`border-b border-gray-200 dark:border-gray-700 hover:bg-[#d8f3dc] dark:hover:bg-gray-700 transition-colors ${idx % 2 === 1 ? 'bg-[#f8fffe] dark:bg-gray-800' : 'bg-white dark:bg-[#1f2937]'}`}
              >
                <td className="px-4 py-4 text-[#1b1b1b] dark:text-gray-300">{item.id}</td>
                <td className="px-4 py-4 text-[#1b1b1b] dark:text-gray-300 font-semibold">{item.name}</td>
                <td className="px-4 py-4 text-[#4a4a4a] dark:text-gray-400">{item.category}</td>
                <td className="px-4 py-4 text-[#1b1b1b] dark:text-gray-300">{item.stock}</td>
                <td className="px-4 py-4 font-bold text-[#f5a623]">${item.price.toFixed(2)}</td>
                <td className="px-4 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.stock > 10 ? 'bg-[#d8f3dc] text-[#1b4332] dark:bg-[#1b4332] dark:text-[#d8f3dc]' : item.stock > 0 ? 'bg-[#f5a623] text-white' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                    {item.stock > 10 ? 'In Stock' : item.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
