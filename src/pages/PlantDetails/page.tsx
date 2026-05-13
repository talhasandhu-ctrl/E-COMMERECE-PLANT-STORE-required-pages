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
    <main>
      {/* Details section */}
      <section className="flex max-w-[1000px] mx-auto my-16 gap-12 px-8 max-md:flex-col">
        <div className="flex-1 bg-[#d8f3dc] rounded-[20px] flex justify-center items-center p-8">
          <img src={plant.img} alt={plant.name} className="w-full max-w-[400px]" />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="font-serif">{plant.name}</h2>
          <p className="text-[#f5a623] font-bold text-xl">${plant.price.toFixed(2)}</p>
          <p>{plant.description}</p>
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
            <div className="p-6 flex flex-col gap-2">
              <h3 className="font-serif">Care Instructions</h3>
              <p>{plant.care}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="w-[30px] h-[30px] rounded-full border border-[#2d6a4f] bg-white cursor-pointer flex justify-center items-center"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              className="w-[30px] h-[30px] rounded-full border border-[#2d6a4f] bg-white cursor-pointer flex justify-center items-center"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          <button
            className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </section>

      {/* Related Plants */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Related Plants
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="h-[200px] bg-[#d8f3dc] flex justify-center items-center p-4">
                <img src="/images/plant.svg" alt="Plant" className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">Monstera</h3>
                <p className="text-[#f5a623] font-bold text-xl">$45.00</p>
                <Link to="/plant-details" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white">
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
