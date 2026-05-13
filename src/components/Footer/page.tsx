import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1b4332] text-white px-8 pt-16 pb-8 mt-auto">
      <div className="flex justify-between flex-wrap gap-8 max-w-[1200px] mx-auto">
        {/* Col 1 */}
        <div className="flex flex-col gap-4 flex-1 min-w-[250px]">
          <h3 className="text-[#f5a623] font-serif">GreenLeaf Nursery</h3>
          <p>Bring Nature Home</p>
          <div className="mt-4">
            <p>123 Plant Street</p>
            <p>Nature City, NC 12345</p>
          </div>
        </div>
        {/* Col 2 */}
        <div className="flex flex-col gap-4 flex-1 min-w-[250px]">
          <h3 className="text-[#f5a623] font-serif">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            <li><Link to="/" className="hover:text-[#f5a623] transition-colors">Home</Link></li>
            <li><Link to="/shop" className="hover:text-[#f5a623] transition-colors">Shop</Link></li>
            <li><Link to="/care-guides" className="hover:text-[#f5a623] transition-colors">Care Guides</Link></li>
            <li><Link to="/about" className="hover:text-[#f5a623] transition-colors">About Us</Link></li>
          </ul>
        </div>
        {/* Col 3 */}
        <div className="flex flex-col gap-4 flex-1 min-w-[250px]">
          <h3 className="text-[#f5a623] font-serif">Contact &amp; Social</h3>
          <ul className="flex flex-col gap-2">
            <li>Email: hello@greenleaf.com</li>
            <li>Phone: +1 234 567 890</li>
            <li>Instagram: @greenleaf</li>
            <li>Facebook: GreenLeafNursery</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
