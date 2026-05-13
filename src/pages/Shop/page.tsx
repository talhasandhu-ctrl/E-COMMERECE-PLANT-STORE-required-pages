import { useState } from 'react';
import { Link } from 'react-router-dom';

const ALL_PLANTS = [
  { id: '1', name: 'Snake Plant', category: 'Indoor', price: 25, img: '/images/plant.svg' },
  { id: '2', name: 'Aloe Vera', category: 'Succulents', price: 15, img: '/images/plant.svg' },
  { id: '3', name: 'Ficus Tree', category: 'Outdoor', price: 60, img: '/images/plant.svg' },
  { id: '4', name: 'Monstera', category: 'Indoor', price: 45, img: '/images/plant.svg' },
  { id: '5', name: 'Jade Plant', category: 'Succulents', price: 20, img: '/images/plant.svg' },
  { id: '6', name: 'Rose Bush', category: 'Outdoor', price: 35, img: '/images/plant.svg' },
  { id: '7', name: 'Peace Lily', category: 'Indoor', price: 30, img: '/images/plant.svg' },
  { id: '8', name: 'Cactus', category: 'Succulents', price: 10, img: '/images/plant.svg' },
];

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(200);

  const filteredPlants = ALL_PLANTS.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = category === 'All' || plant.category === category;
    const matchesPrice = plant.price <= maxPrice;
    return matchesSearch && matchesCat && matchesPrice;
  });

  const addToCart = (plant: any) => {
    const cart = JSON.parse(localStorage.getItem('greenleaf-cart') || '[]');
    const existing = cart.find((item: any) => item.id === plant.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...plant, qty: 1 });
    }
    localStorage.setItem('greenleaf-cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    alert(`${plant.name} added to cart!`);
  };

  return (
    <main>
      {/* Filter bar */}
      <div className="flex justify-between items-center px-8 py-4 bg-[#d8f3dc] sticky top-[70px] z-[90] flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search plants..."
            className="px-4 py-2 rounded-full border border-[#2d6a4f] outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Indoor', 'Outdoor', 'Succulents'].map(cat => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full border border-[#2d6a4f] cursor-pointer transition-colors duration-200 ${category === cat ? 'bg-[#2d6a4f] text-white' : 'bg-transparent text-[#1b4332]'}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <label htmlFor="price">Max Price: ${maxPrice}</label>
          <input
            type="range"
            id="price"
            min="0"
            max="200"
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Plant cards */}
      <section className="py-16 px-8 flex flex-col items-center">
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {filteredPlants.map(plant => (
            <div key={plant.id} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="h-[200px] bg-[#d8f3dc] flex justify-center items-center p-4">
                <img src={plant.img} alt={plant.name} className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">{plant.name}</h3>
                <p>{plant.category}</p>
                <p className="text-[#f5a623] font-bold text-xl">${plant.price.toFixed(2)}</p>
                <div className="flex gap-2">
                  <button
                    className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]"
                    onClick={() => addToCart(plant)}
                  >
                    Add to Cart
                  </button>
                  <Link to="/plant-details" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white">
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {filteredPlants.length === 0 && (
            <p>No plants found matching your filters.</p>
          )}
        </div>
      </section>
    </main>
  );
}
