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
    <main className="py-16 px-8 flex flex-col items-center bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
        Contact Us
      </h2>

      {/* Info cards */}
      <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px] mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] border border-transparent dark:border-gray-700 transition-colors">
          <div className="p-6 flex flex-col gap-2 flex-1">
            <h3 className="font-serif text-xl text-[#1b1b1b] dark:text-white mb-2">Visit Us</h3>
            <p className="text-[#4a4a4a] dark:text-gray-300">123 Plant Street</p>
            <p className="text-[#4a4a4a] dark:text-gray-300">Nature City, NC 12345</p>
            <p className="text-[#4a4a4a] dark:text-gray-300 mt-2">Email: hello@greenleaf.com</p>
            <p className="text-[#4a4a4a] dark:text-gray-300">Phone: +1 234 567 890</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] border border-transparent dark:border-gray-700 transition-colors">
          <div className="p-6 flex flex-col gap-2 flex-1">
            <h3 className="font-serif text-xl text-[#1b1b1b] dark:text-white mb-2">Working Hours</h3>
            <p className="text-[#4a4a4a] dark:text-gray-300">Monday - Friday: 9am - 6pm</p>
            <p className="text-[#4a4a4a] dark:text-gray-300">Saturday: 10am - 4pm</p>
            <p className="text-[#4a4a4a] dark:text-gray-300">Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Contact form */}
      <div className="bg-white dark:bg-gray-800 p-12 rounded-[20px] shadow-[0_5px_20px_rgba(0,0,0,0.08)] dark:shadow-gray-950 w-full max-w-[500px] flex flex-col items-center gap-6 border border-transparent dark:border-gray-700 transition-colors">
        <h3 className="font-serif text-2xl text-[#1b1b1b] dark:text-white">Send us a Message</h3>
        {submitted ? (
          <div className="bg-[#d8f3dc] dark:bg-green-900/30 text-[#1b4332] dark:text-green-300 p-4 rounded-lg text-center w-full">
            <p>Thank you for your message! We will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="name" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Name</label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              {errors.name && <p className="text-red-500 text-sm pl-4">{errors.name}</p>}
            </div>
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="email" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Email</label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-full outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              {errors.email && <p className="text-red-500 text-sm pl-4">{errors.email}</p>}
            </div>
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="message" className="text-[#1b1b1b] dark:text-gray-300 font-semibold">Message</label>
              <textarea
                id="message"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white rounded-[15px] outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc] min-h-[120px] resize-y"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
              {errors.message && <p className="text-red-500 text-sm pl-4">{errors.message}</p>}
            </div>
            <button type="submit" className="mt-4 inline-flex justify-center items-center px-6 py-4 rounded-full font-bold transition-all duration-300 bg-[#2d6a4f] text-white hover:bg-[#1b4332] text-lg">
              Send Message
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
