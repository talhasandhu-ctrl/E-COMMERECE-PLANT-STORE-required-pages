import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-[88vh] bg-gradient-to-br from-[#1b4332] to-[#2d6a4f] flex items-center justify-between px-20 py-8 text-white max-md:flex-col max-md:px-8 max-md:text-center">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-6xl text-white font-serif">Bring Nature Home</h1>
          <p className="text-xl text-[#d8f3dc]">Discover our wide variety of healthy and beautiful plants to brighten up your living space.</p>
          <div className="flex gap-4 max-md:justify-center">
            <Link to="/shop" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
              Shop Now
            </Link>
            <Link to="/about" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d6a4f]">
              Learn More
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <img src="/images/plant.svg" alt="Beautiful Plant" className="max-w-full h-auto" />
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Featured Plants
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="h-[200px] bg-[#d8f3dc] flex justify-center items-center p-4">
                <img src="/images/plant.svg" alt="Plant" className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">Monstera Deliciosa</h3>
                <p className="text-[#f5a623] font-bold text-xl">$45.00</p>
                <Link to="/plant-details" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Categories
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {['Indoor', 'Outdoor', 'Succulents', 'Flowering'].map((cat) => (
            <div key={cat} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="h-[200px] bg-[#d8f3dc] flex justify-center items-center p-4">
                <img src="/images/plant.svg" alt={cat} className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">{cat}</h3>
                <Link to="/shop" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white">
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Why Choose Us
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {['Free Shipping', 'Quality Guaranteed', 'Expert Advice'].map((reason) => (
            <div key={reason} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">{reason}</h3>
                <p>We provide the best service and highest quality plants for your home.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Testimonials
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <p>"The plants arrived in perfect condition. Highly recommend GreenLeaf!"</p>
              <h4 className="font-serif">- Sarah J.</h4>
            </div>
          </div>
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <p>"Amazing variety and wonderful customer service. My garden looks beautiful."</p>
              <h4 className="font-serif">- Mike T.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-8 flex flex-col items-center">
        <div className="bg-white p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] w-full max-w-[400px] flex flex-col items-center gap-6">
          <h2 className="font-serif">Newsletter Signup</h2>
          <p>Subscribe to get 10% off your first order!</p>
          <div className="w-full flex flex-col gap-2">
            <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]" />
            <button className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
