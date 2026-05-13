import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name) {
      newErrors.name = 'Name is required';
      isValid = false;
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }
    if (!formData.message) {
      newErrors.message = 'Message is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <main className="py-16 px-8 flex flex-col items-center">
      <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
        Contact Us
      </h2>

      {/* Info cards */}
      <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px] mb-8">
        <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px]">
          <div className="p-6 flex flex-col gap-2 flex-1">
            <h3 className="font-serif">Visit Us</h3>
            <p>123 Plant Street</p>
            <p>Nature City, NC 12345</p>
            <p>Email: hello@greenleaf.com</p>
            <p>Phone: +1 234 567 890</p>
          </div>
        </div>
        <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px]">
          <div className="p-6 flex flex-col gap-2 flex-1">
            <h3 className="font-serif">Working Hours</h3>
            <p>Monday - Friday: 9am - 6pm</p>
            <p>Saturday: 10am - 4pm</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Contact form */}
      <div className="bg-white p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] w-full max-w-[400px] flex flex-col items-center gap-6">
        <h3 className="font-serif">Send us a Message</h3>
        {submitted ? (
          <p>Thank you for your message! We will get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-full outline-none focus:border-[#2d6a4f]"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                className="w-full px-4 py-3 border border-gray-300 rounded-[15px] outline-none focus:border-[#2d6a4f]"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
            </div>
            <button type="submit" className="inline-flex justify-center items-center px-6 py-3 rounded-full font-semibold cursor-pointer border-none transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332]">
              Send Message
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
