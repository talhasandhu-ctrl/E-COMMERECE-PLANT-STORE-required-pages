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
      <main className="py-16 px-8 flex flex-col items-center bg-[#f8fffe] dark:bg-gray-900 min-h-[70vh] transition-colors duration-300">
        <div className="bg-white dark:bg-gray-800 p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] dark:shadow-gray-950 w-full max-w-[400px] flex flex-col items-center gap-6 border border-transparent dark:border-gray-700">
          <h2 className="font-serif text-[#1b1b1b] dark:text-white text-2xl text-center">Your Cart is Empty</h2>
          <p className="text-[#4a4a4a] dark:text-gray-300 text-center">Looks like you haven't added any plants yet.</p>
          <Link to="/shop" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <section className="flex max-w-[1000px] mx-auto py-16 gap-8 px-8 w-full max-md:flex-col">
        {/* Cart items */}
        <div className="flex-[2] flex flex-col gap-4">
          <h2 className="font-serif text-3xl text-[#1b1b1b] dark:text-white mb-4">Your Cart</h2>
          {cartItems.map(item => (
            <div key={item.id} className="flex flex-wrap md:flex-nowrap items-center p-6 bg-white dark:bg-gray-800 rounded-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-950 gap-6 border border-transparent dark:border-gray-700 transition-colors">
              <div className="w-[100px] h-[100px] bg-[#d8f3dc] dark:bg-gray-700 rounded-[10px] flex justify-center items-center p-2">
                <img src={item.img} alt={item.name} className="max-h-full" />
              </div>
              <div className="flex-1 flex flex-col gap-2 min-w-[200px]">
                <h3 className="font-serif text-xl text-[#1b1b1b] dark:text-white">{item.name}</h3>
                <p className="text-[#f5a623] font-bold text-lg">${item.price.toFixed(2)}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button
                    className="w-[36px] h-[36px] rounded-full border-2 border-[#2d6a4f] dark:border-[#d8f3dc] bg-white dark:bg-gray-700 text-[#1b1b1b] dark:text-white cursor-pointer flex justify-center items-center font-bold text-lg hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332] transition-colors"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span className="font-bold text-[#1b1b1b] dark:text-white w-6 text-center">{item.qty}</span>
                  <button
                    className="w-[36px] h-[36px] rounded-full border-2 border-[#2d6a4f] dark:border-[#d8f3dc] bg-white dark:bg-gray-700 text-[#1b1b1b] dark:text-white cursor-pointer flex justify-center items-center font-bold text-lg hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-[#d8f3dc] dark:hover:text-[#1b4332] transition-colors"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-4 items-end ml-auto">
                <p className="font-bold text-[#1b1b1b] dark:text-white">Subtotal: ${(item.price * item.qty).toFixed(2)}</p>
                <button
                  className="inline-flex justify-center items-center px-6 py-2 rounded-full font-semibold transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] dark:border-red-400 text-[#2d6a4f] dark:text-red-400 hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-red-400 dark:hover:text-white"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col gap-6 h-fit border border-transparent dark:border-gray-700 transition-colors">
          <h2 className="font-serif text-2xl text-[#1b1b1b] dark:text-white mb-2">Order Summary</h2>
          <div className="flex justify-between items-center text-[#4a4a4a] dark:text-gray-300">
            <span>Subtotal:</span>
            <span className="font-semibold text-[#1b1b1b] dark:text-white">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-[#4a4a4a] dark:text-gray-300 pb-4 border-b border-gray-200 dark:border-gray-700">
            <span>Delivery:</span>
            <span className="font-semibold text-[#1b1b1b] dark:text-white">${delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <h3 className="font-serif text-xl text-[#1b1b1b] dark:text-white">Total:</h3>
            <h3 className="text-[#f5a623] font-bold text-2xl font-serif">${total.toFixed(2)}</h3>
          </div>
          <button
            className="inline-flex justify-center items-center px-6 py-4 mt-4 rounded-full font-bold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332] text-lg"
            onClick={clearCart}
          >
            Checkout Securely
          </button>
        </div>
      </section>
    </main>
  );
}
