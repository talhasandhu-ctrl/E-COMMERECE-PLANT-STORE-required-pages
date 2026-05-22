import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PlantDetails() {
  const [quantity, setQuantity] = useState(1);

  const plant = {
    id: '1',
    name: 'Snake Plant',
    price: 25,
    img: '/images/plant.svg',
    description: 'The Snake Plant is a hardy indoor plant with striking upright leaves. It is known for its air-purifying qualities and low maintenance needs.',
    care: 'Water every 2-3 weeks, allowing the soil to dry out between waterings. Prefers bright, indirect light but can tolerate low light.'
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('greenleaf-cart') || '[]');
    const existing = cart.find((item: any) => item.id === plant.id);
    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({ ...plant, qty: quantity });
    }
    localStorage.setItem('greenleaf-cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    alert(`${quantity} ${plant.name}(s) added to cart!`);
  };

  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      {/* Details section */}
      <section className="flex max-w-[1000px] mx-auto py-16 gap-12 px-8 max-md:flex-col">
        <div className="flex-1 bg-[#d8f3dc] dark:bg-gray-800 rounded-[20px] flex justify-center items-center p-8 transition-colors border border-transparent dark:border-gray-700">
          <img src={plant.img} alt={plant.name} className="w-full max-w-[400px]" />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="font-serif text-4xl text-[#1b1b1b] dark:text-white">{plant.name}</h2>
          <p className="text-[#f5a623] font-bold text-3xl">${plant.price.toFixed(2)}</p>
          <p className="text-[#4a4a4a] dark:text-gray-300 text-lg">{plant.description}</p>
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2">
              <h3 className="font-serif text-[#1b1b1b] dark:text-white text-xl">Care Instructions</h3>
              <p className="text-[#4a4a4a] dark:text-gray-300">{plant.care}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="w-[40px] h-[40px] rounded-full border-2 border-[#2d6a4f] dark:border-[#d8f3dc] bg-white dark:bg-gray-700 text-[#1b1b1b] dark:text-white cursor-pointer flex justify-center items-center font-bold text-xl hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332] transition-colors"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <span className="text-xl font-bold text-[#1b1b1b] dark:text-white w-8 text-center">{quantity}</span>
            <button
              className="w-[40px] h-[40px] rounded-full border-2 border-[#2d6a4f] dark:border-[#d8f3dc] bg-white dark:bg-gray-700 text-[#1b1b1b] dark:text-white cursor-pointer flex justify-center items-center font-bold text-xl hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332] transition-colors"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          <button
            className="inline-flex justify-center items-center px-8 py-4 mt-4 rounded-full font-bold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332] text-lg w-fit"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </section>

      {/* Related Plants */}
      <section className="py-16 px-8 flex flex-col items-center border-t border-gray-200 dark:border-gray-800">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
          Related Plants
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
              <div className="h-[200px] bg-[#d8f3dc] dark:bg-gray-700 flex justify-center items-center p-4 transition-colors">
                <img src="/images/plant.svg" alt="Plant" className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif text-[#1b1b1b] dark:text-white">Monstera</h3>
                <p className="text-[#f5a623] font-bold text-xl">$45.00</p>
                <Link to="/plant-details" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] dark:border-[#d8f3dc] text-[#2d6a4f] dark:text-[#d8f3dc] hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332]">
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
