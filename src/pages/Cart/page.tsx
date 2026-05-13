import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('greenleaf-cart') || '[]');
    setCartItems(items);
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        return { ...item, qty: Math.max(1, item.qty + delta) };
      }
      return item;
    });
    setCartItems(updated);
    localStorage.setItem('greenleaf-cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const removeItem = (id: string) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('greenleaf-cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.setItem('greenleaf-cart', JSON.stringify([]));
    window.dispatchEvent(new Event('cart-updated'));
    alert('Thank you for your purchase!');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal > 0 ? 15 : 0;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <main className="py-16 px-8 flex flex-col items-center">
        <div className="bg-white p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] w-full max-w-[400px] flex flex-col items-center gap-6">
          <h2 className="font-serif">Your Cart is Empty</h2>
          <p>Looks like you haven't added any plants yet.</p>
          <Link to="/shop" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="flex max-w-[1000px] mx-auto my-16 gap-8 px-8 w-full max-md:flex-col">
        {/* Cart items */}
        <div className="flex-[2] flex flex-col gap-4">
          <h2 className="font-serif">Your Cart</h2>
          {cartItems.map(item => (
            <div key={item.id} className="flex items-center p-4 bg-white rounded-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.05)] gap-4">
              <div className="w-[80px] h-[80px] bg-[#d8f3dc] rounded-[10px] flex justify-center items-center">
                <img src={item.img} alt={item.name} className="max-h-[80%]" />
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="font-serif">{item.name}</h3>
                <p className="text-[#f5a623] font-bold text-xl">${item.price.toFixed(2)}</p>
                <div className="flex items-center gap-4">
                  <button
                    className="w-[30px] h-[30px] rounded-full border border-[#2d6a4f] bg-white cursor-pointer flex justify-center items-center"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    className="w-[30px] h-[30px] rounded-full border border-[#2d6a4f] bg-white cursor-pointer flex justify-center items-center"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p>Subtotal: ${(item.price * item.qty).toFixed(2)}</p>
                <button
                  className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="flex-1 bg-white p-8 rounded-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex flex-col gap-4 h-fit">
          <h2 className="font-serif">Order Summary</h2>
          <div className="flex justify-between items-center">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Delivery:</span>
            <span>${delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <h3 className="font-serif">Total:</h3>
            <h3 className="text-[#f5a623] font-bold text-xl font-serif">${total.toFixed(2)}</h3>
          </div>
          <button
            className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]"
            onClick={clearCart}
          >
            Checkout
          </button>
        </div>
      </section>
    </main>
  );
}
