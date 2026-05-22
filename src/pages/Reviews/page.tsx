import { useState } from 'react';

export default function Reviews() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', review: '' });

  const dummyReviews = [
    { id: 1, name: 'Alice Smith', initials: 'AS', rating: 5, text: 'Absolutely love my Monstera! It arrived perfectly healthy and was packaged so carefully. Highly recommend GreenLeaf Nursery!', date: 'May 10, 2026' },
    { id: 2, name: 'Bob Johnson', initials: 'BJ', rating: 4, text: 'Great selection of plants. The delivery took a day longer than expected, but the quality of the plants is top notch.', date: 'April 28, 2026' },
    { id: 3, name: 'Clara Davis', initials: 'CD', rating: 5, text: 'The care guides provided are super helpful. My succulents are thriving thanks to the advice!', date: 'April 15, 2026' },
    { id: 4, name: 'David Wilson', initials: 'DW', rating: 5, text: 'Beautiful packaging and excellent customer service. Had a question about my snake plant and they replied within an hour.', date: 'March 22, 2026' },
    { id: 5, name: 'Eva Brown', initials: 'EB', rating: 4, text: 'Love the new addition to my living room. Will definitely be ordering more pots soon.', date: 'March 5, 2026' },
    { id: 6, name: 'Frank Thomas', initials: 'FT', rating: 5, text: 'The best online plant store I have used. Quality is consistent and prices are very reasonable.', date: 'February 18, 2026' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return alert('Please select a rating');
    if (formData.review.length < 20) return alert('Review must be at least 20 characters');
    alert('Thank you for your review!');
    setFormData({ name: '', email: '', review: '' });
    setRating(0);
  };

  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 min-h-screen py-16 px-8 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-[#1b4332] dark:text-white mb-4">Customer Reviews</h1>
          <div className="flex items-center justify-center gap-4">
            <span className="text-3xl font-bold text-[#1b1b1b] dark:text-gray-100">4.8/5</span>
            <div className="flex text-[#f5a623] text-2xl">
              ★★★★★
            </div>
            <span className="text-gray-600 dark:text-gray-400">({dummyReviews.length} Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {dummyReviews.map((review) => (
            <div key={review.id} className="bg-white dark:bg-gray-800 p-6 rounded-[15px] shadow-lg flex flex-col gap-4 border border-transparent dark:border-gray-700 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2d6a4f] text-white flex items-center justify-center font-bold text-lg">
                  {review.initials}
                </div>
                <div>
                  <h3 className="font-bold text-[#1b1b1b] dark:text-white">{review.name}</h3>
                  <div className="text-[#f5a623] text-sm">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
                <span className="ml-auto text-xs text-gray-500 dark:text-gray-400">{review.date}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed flex-1">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-[600px] mx-auto bg-white dark:bg-gray-800 p-8 rounded-[20px] shadow-lg border border-transparent dark:border-gray-700 transition-colors">
          <h2 className="text-2xl font-serif text-[#1b4332] dark:text-white mb-6 text-center">Write a Review</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[#1b1b1b] dark:text-gray-200 font-semibold text-sm">Your Rating</label>
              <div className="flex gap-2 text-3xl cursor-pointer">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={(hoverRating || rating) >= star ? 'text-[#f5a623]' : 'text-gray-300 dark:text-gray-600'}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[#1b1b1b] dark:text-gray-200 font-semibold text-sm">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#1b1b1b] dark:text-gray-200 font-semibold text-sm">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc]"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#1b1b1b] dark:text-gray-200 font-semibold text-sm">Review (min 20 characters)</label>
              <textarea
                required
                minLength={20}
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-[#f8fffe] dark:bg-gray-700 text-[#1b1b1b] dark:text-white outline-none focus:border-[#2d6a4f] dark:focus:border-[#d8f3dc] min-h-[120px] resize-y"
                placeholder="Share your experience with our plants and service..."
              />
            </div>

            <button
              type="submit"
              className="mt-4 bg-[#2d6a4f] hover:bg-[#1b4332] text-white font-bold py-3 px-6 rounded-full transition-colors w-full"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
