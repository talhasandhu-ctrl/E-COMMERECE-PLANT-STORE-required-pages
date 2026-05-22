import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1b4332] dark:bg-[#050f0a] text-white px-8 pt-16 pb-8 mt-auto transition-colors duration-300">
      <div className="flex justify-between flex-wrap gap-8 max-w-[1200px] mx-auto">
        {/* Col 1 */}
        <div className="flex flex-col gap-4 flex-1 min-w-[250px]">
          <h3 className="text-3xl text-white font-serif">GreenLeaf Nursery</h3>
          <p className="italic text-[#d8f3dc]">"Bring Nature Home"</p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-[#f5a623] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#f5a623] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#f5a623] transition-colors">Twitter</a>
          </div>
        </div>
        {/* Col 2 */}
        <div className="flex flex-col gap-2 flex-1 min-w-[250px]">
          <h3 className="text-[#f5a623] font-serif text-xl mb-2">Quick Links</h3>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <ul className="flex flex-col gap-2">
              <li><Link to="/" className="text-white hover:text-[#f5a623] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-white hover:text-[#f5a623] transition-colors">Shop</Link></li>
              <li><Link to="/care-guides" className="text-white hover:text-[#f5a623] transition-colors">Care Guides</Link></li>
              <li><Link to="/about" className="text-white hover:text-[#f5a623] transition-colors">About</Link></li>
              <li><Link to="/teams" className="text-white hover:text-[#f5a623] transition-colors">Teams</Link></li>
            </ul>
            <ul className="flex flex-col gap-2">
              <li><Link to="/reviews" className="text-white hover:text-[#f5a623] transition-colors">Reviews</Link></li>
              <li><Link to="/profile" className="text-white hover:text-[#f5a623] transition-colors">Profile</Link></li>
              <li><Link to="/contact" className="text-white hover:text-[#f5a623] transition-colors">Contact</Link></li>
              <li><Link to="/dashboard" className="text-white hover:text-[#f5a623] transition-colors">Dashboard</Link></li>
              <li><Link to="/login" className="text-white hover:text-[#f5a623] transition-colors">Login</Link></li>
            </ul>
          </div>
        </div>
        {/* Col 3 */}
        <div className="flex flex-col gap-4 flex-1 min-w-[250px]">
          <h3 className="text-[#f5a623] font-serif text-xl">Contact Info</h3>
          <ul className="flex flex-col gap-2 text-[#d8f3dc]">
            <li>Address: Lahore, Punjab, Pakistan</li>
            <li>Email: hello@greenleaf.pk</li>
            <li>Phone: +92-300-XXXXXXX</li>
            <li>Hours: Mon-Sat 9AM-6PM</li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-[#2d6a4f] text-center text-sm text-[#d8f3dc]">
        © 2026 GreenLeaf Nursery. All rights reserved.
      </div>
    </footer>
  );
}
