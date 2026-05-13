export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-[88vh] bg-gradient-to-br from-[#1b4332] to-[#2d6a4f] flex items-center justify-between px-20 py-8 text-white max-md:flex-col max-md:px-8 max-md:text-center">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-6xl text-white font-serif">About GreenLeaf</h1>
          <p className="text-xl text-[#d8f3dc]">We are passionate about bringing the beauty of nature into your home.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-8 flex flex-col items-center">
        <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] w-full max-w-[800px]">
          <div className="p-6 flex flex-col gap-2">
            <h2 className="text-center mb-4 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
              Our Story
            </h2>
            <p>Founded in 2020, GreenLeaf Nursery started as a small local shop and has grown into a nationwide online store, dedicated to providing the healthiest plants directly to your door.</p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Our Team
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          {['Alice Green', 'Bob Flora', 'Charlie Root', 'Diana Leaf'].map(name => (
            <div key={name} className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
              <div className="h-[200px] bg-[#d8f3dc] flex justify-center items-center p-4">
                <img src="/images/plant.svg" alt={name} className="max-h-full max-w-full" />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-serif">{name}</h3>
                <p>Plant Specialist</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Mission &amp; Values
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif">Sustainability</h3>
              <p>We use eco-friendly packaging and sustainable growing practices.</p>
            </div>
          </div>
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif">Quality</h3>
              <p>Every plant is hand-selected and inspected before shipping.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-16 px-8 flex flex-col items-center">
        <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] after:rounded-sm">
          Our Impact
        </h2>
        <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif">10,000+</h3>
              <p>Plants Sold</p>
            </div>
          </div>
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif">5,000+</h3>
              <p>Happy Customers</p>
            </div>
          </div>
          <div className="bg-white rounded-[15px] overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col w-[250px] transition-transform duration-300 hover:-translate-y-[5px]">
            <div className="p-6 flex flex-col gap-2 flex-1">
              <h3 className="font-serif">4</h3>
              <p>Years in Business</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
