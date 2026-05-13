import { useState } from 'react';

const INITIAL_STOCK = [
  { id: '1', name: 'Snake Plant', category: 'Indoor', stock: 45, price: 25 },
  { id: '2', name: 'Aloe Vera', category: 'Succulents', stock: 12, price: 15 },
  { id: '3', name: 'Ficus Tree', category: 'Outdoor', stock: 8, price: 60 },
  { id: '4', name: 'Monstera', category: 'Indoor', stock: 0, price: 45 },
];

// Bar heights as Tailwind-compatible inline style percentages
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
    <main className="py-16 px-8 flex flex-col items-center">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 w-full max-w-[1200px]">
        <h2 className="font-serif">Admin Dashboard</h2>
      </div>

      {/* Stats row */}
      <div className="flex gap-4 mb-8 flex-wrap w-full max-w-[1200px]">
        {[
          { label: 'Products', value: '124' },
          { label: 'Orders', value: '89' },
          { label: 'Customers', value: '1,205' },
          { label: 'Revenue', value: '$14,500' },
        ].map(stat => (
          <div key={stat.label} className="flex-1 min-w-[200px] bg-[#2d6a4f] text-white px-6 py-6 rounded-[15px] flex flex-col items-center">
            <h3 className="font-serif text-white">{stat.label}</h3>
            <h2 className="font-serif text-white">{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Actions row */}
      <div className="flex gap-4 mb-8 flex-wrap w-full max-w-[1200px]">
        {['Add Product', 'View Orders', 'Manage Users', 'Settings'].map(action => (
          <div key={action} className="flex-1 min-w-[150px] bg-white px-6 py-6 rounded-[15px] flex flex-col items-center cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
            <h3 className="font-serif">{action}</h3>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <section className="py-8 px-8 flex flex-col items-center w-full max-w-[1200px]">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Monthly Sales
        </h2>
        <div className="flex items-end gap-4 h-[200px] py-4 border-b-2 border-[#1b4332] w-full max-w-[600px]">
          {BAR_DATA.map(bar => (
            <div key={bar.label} className="flex flex-col items-center flex-1">
              <div
                className="w-[40px] bg-[#2d6a4f] rounded-t-[5px]"
                style={{ height: bar.heightPct }}
              ></div>
              <span className="mt-1 text-sm">{bar.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory table */}
      <div className="bg-white rounded-[15px] px-6 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] overflow-x-auto w-full max-w-[1200px]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-serif">Inventory Stock</h3>
          <input
            type="text"
            placeholder="Search inventory..."
            className="px-4 py-2 rounded-full border border-[#2d6a4f] outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['ID', 'Product Name', 'Category', 'Stock', 'Price', 'Status'].map(col => (
                <th key={col} className="px-4 py-4 text-left border-b border-gray-200">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredStock.map((item, idx) => (
              <tr
                key={item.id}
                className={`border-b border-gray-200 hover:bg-[#d8f3dc] transition-colors ${idx % 2 === 1 ? 'bg-[#f8fffe]' : ''}`}
              >
                <td className="px-4 py-4">{item.id}</td>
                <td className="px-4 py-4">{item.name}</td>
                <td className="px-4 py-4">{item.category}</td>
                <td className="px-4 py-4">{item.stock}</td>
                <td className="px-4 py-4">${item.price.toFixed(2)}</td>
                <td className="px-4 py-4">
                  {item.stock > 10 ? 'In Stock' : item.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
