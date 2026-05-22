export default function About() {
  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 transition-colors duration-300">
      {/* Hero */}
      <section className="min-h-[88vh] bg-gradient-to-br from-[#1b4332] to-[#2d6a4f] dark:from-[#0a1f14] dark:to-[#123624] flex items-center justify-between px-20 py-8 text-white max-md:flex-col max-md:px-8 max-md:text-center transition-colors">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-6xl text-white font-serif">About GreenLeaf</h1>
          <p className="text-xl text-[#d8f3dc]">We are passionate about bringing the beauty of nature into your home.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-8 flex flex-col items-center">
        <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 w-full max-w-[800px] border border-transparent dark:border-gray-700 transition-colors">
          <div className="p-6 flex flex-col gap-2">
            <h2 className="text-center mb-4 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
              Our Story
            </h2>
            <p className="text-[#4a4a4a] dark:text-gray-300 mt-4">Founded in 2020, GreenLeaf Nursery started as a small local shop and has grown into a nationwide online store, dedicated to providing the healthiest plants directly to your door.</p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
          Our Team
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {['Alice Green', 'Bob Flora', 'Charlie Root', 'Diana Leaf'].map(name => (
            <div key={name} className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
              <div className="h-[200px] bg-[#d8f3dc] dark:bg-gray-700 flex justify-center items-center p-4 transition-colors">
                <img src="/images/plant.svg" alt={name} className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif text-[#1b1b1b] dark:text-white">{name}</h3>
                <p className="text-[#4a4a4a] dark:text-gray-400">Plant Specialist</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
          Mission &amp; Values
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif text-[#1b1b1b] dark:text-white">Sustainability</h3>
              <p className="text-[#4a4a4a] dark:text-gray-300">We use eco-friendly packaging and sustainable growing practices.</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif text-[#1b1b1b] dark:text-white">Quality</h3>
              <p className="text-[#4a4a4a] dark:text-gray-300">Every plant is hand-selected and inspected before shipping.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
          Our Impact
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2 flex-1 text-center">
              <h3 className="font-serif text-3xl text-[#2d6a4f] dark:text-[#d8f3dc]">10,000+</h3>
              <p className="text-[#1b1b1b] dark:text-white font-bold mt-2">Plants Sold</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2 flex-1 text-center">
              <h3 className="font-serif text-3xl text-[#2d6a4f] dark:text-[#d8f3dc]">5,000+</h3>
              <p className="text-[#1b1b1b] dark:text-white font-bold mt-2">Happy Customers</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] dark:shadow-gray-950 flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px] border border-transparent dark:border-gray-700">
            <div className="p-6 flex flex-col gap-2 flex-1 text-center">
              <h3 className="font-serif text-3xl text-[#2d6a4f] dark:text-[#d8f3dc]">4</h3>
              <p className="text-[#1b1b1b] dark:text-white font-bold mt-2">Years in Business</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
