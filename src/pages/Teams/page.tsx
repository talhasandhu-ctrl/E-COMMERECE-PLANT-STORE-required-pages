export default function Teams() {
  const teamMembers = [
    { name: 'Ahmad', role: 'Founder & CEO', bio: 'Ahmad started GreenLeaf with a passion for bringing nature into every home. He oversees all nursery operations.', image: '/images/plant.svg' },
    { name: 'Sara', role: 'Head of Operations', bio: 'Sara ensures every plant is delivered safely and securely to your doorstep, managing our complex logistics network.', image: '/images/plant.svg' },
    { name: 'Usman', role: 'Lead Botanist', bio: 'With over 15 years of experience, Usman is responsible for the health and quality of all our exotic plant varieties.', image: '/images/plant.svg' },
    { name: 'Hina', role: 'Customer Care Manager', bio: 'Hina leads our support team, making sure every customer gets the help they need to keep their plants thriving.', image: '/images/plant.svg' },
    { name: 'Bilal', role: 'Marketing Head', bio: 'Bilal spreads the word about GreenLeaf, connecting our wonderful nursery with plant lovers across the country.', image: '/images/plant.svg' },
    { name: 'Ayesha', role: 'Plant Care Specialist', bio: 'Ayesha writes our care guides and provides personalized advice to customers who are struggling with their green friends.', image: '/images/plant.svg' }
  ];

  const values = [
    { title: 'Passion for Plants', desc: 'We love what we do, and we pour that love into growing healthy, beautiful plants.' },
    { title: 'Quality First', desc: 'Every plant is hand-selected and carefully inspected before it leaves our nursery.' },
    { title: 'Sustainability', desc: 'We use eco-friendly packaging and sustainable growing practices to protect our planet.' },
    { title: 'Customer Happiness', desc: 'Your satisfaction is our priority. We are here to support your plant journey forever.' }
  ];

  return (
    <main className="bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="bg-[#1b4332] dark:bg-[#0f1f17] text-white py-24 px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-serif mb-6">Meet Our Team</h1>
        <p className="text-xl text-[#d8f3dc] max-w-2xl mx-auto">
          We are a passionate team of plant lovers, botanists, and customer champions dedicated to bringing the beauty of nature into your home.
        </p>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-8 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-transparent dark:border-gray-700 flex flex-col transition-transform hover:-translate-y-2">
              <div className="h-64 bg-[#d8f3dc] dark:bg-gray-700 flex justify-center items-center p-6">
                <div className="w-40 h-40 rounded-full overflow-hidden bg-[#2d6a4f] flex justify-center items-center border-4 border-white dark:border-gray-800 shadow-inner">
                  <span className="text-5xl text-white font-bold">{member.name[0]}</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1 text-center">
                <h3 className="text-2xl font-bold text-[#1b1b1b] dark:text-white">{member.name}</h3>
                <p className="text-[#f5a623] font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-1">{member.bio}</p>
                <div className="flex justify-center gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                  <a href="#" className="w-8 h-8 rounded-full bg-[#1b4332] text-white flex items-center justify-center hover:bg-[#2d6a4f] transition-colors">in</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-[#1b4332] text-white flex items-center justify-center hover:bg-[#2d6a4f] transition-colors">tw</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-[#2d6a4f] dark:bg-[#1b4332] py-20 px-8">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-serif text-white text-center mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, index) => (
              <div key={index} className="bg-white/10 dark:bg-black/20 p-8 rounded-xl backdrop-blur-sm border border-white/20 dark:border-white/10 text-white text-center">
                <h3 className="text-xl font-bold text-[#f5a623] mb-4">{val.title}</h3>
                <p className="text-[#d8f3dc]">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 text-center max-w-[800px] mx-auto">
        <h2 className="text-4xl font-serif text-[#1b4332] dark:text-white mb-6">Join Our Growing Team</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
          Are you passionate about plants and helping others discover their green thumb? We are always looking for talented individuals to join our nursery family.
        </p>
        <button className="bg-[#f5a623] hover:bg-[#e09612] text-white font-bold py-4 px-10 rounded-full text-lg transition-colors shadow-lg">
          Apply Now
        </button>
      </section>
      
    </main>
  );
}
