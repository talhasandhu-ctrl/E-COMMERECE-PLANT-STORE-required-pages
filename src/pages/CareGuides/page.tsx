import { useState } from 'react';

const GUIDES = [
  { id: 1, title: 'Watering', content: 'Most indoor plants prefer to dry out slightly between waterings. Check the top inch of soil before watering.' },
  { id: 2, title: 'Sunlight', content: 'Understand the difference between direct, bright indirect, and low light to place your plant in the optimal spot.' },
  { id: 3, title: 'Soil', content: 'Use a well-draining potting mix. Add perlite or orchid bark to improve drainage for most houseplants.' },
  { id: 4, title: 'Fertilizing', content: 'Feed your plants with a balanced liquid fertilizer diluted to half strength during the growing season (spring and summer).' },
  { id: 5, title: 'Repotting', content: 'Repot when roots are growing out of the drainage holes or the plant has stopped growing. Go up only one pot size.' },
];

export default function CareGuides() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <main className="py-16 px-8 flex flex-col items-center bg-[#f8fffe] dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <h2 className="text-center mb-12 text-4xl font-serif relative inline-block after:content-[''] after:absolute after:-bottom-[10px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-1 after:bg-[#2d6a4f] dark:after:bg-[#d8f3dc] after:rounded-sm text-[#1b1b1b] dark:text-white">
        Plant Care Guides
      </h2>
      <div className="flex justify-center flex-wrap gap-8 w-full max-w-[1200px]">
        {GUIDES.map(guide => (
          <div
            key={guide.id}
            className="w-full max-w-[800px] mb-4 bg-white dark:bg-gray-800 rounded-[15px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-950 border border-transparent dark:border-gray-700 transition-colors"
          >
            <div
              className="px-6 py-6 flex items-center gap-4 cursor-pointer bg-[#d8f3dc] dark:bg-gray-700 transition-colors"
              onClick={() => toggleAccordion(guide.id)}
            >
              <img src="/images/plant.svg" alt="Icon" className="w-[40px] h-[40px]" />
              <h3 className="font-serif text-[#1b1b1b] dark:text-white">{guide.title}</h3>
            </div>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeId === guide.id ? 'max-h-[500px] px-6 py-6' : 'max-h-0 px-6 py-0'
              }`}
            >
              <p className="text-[#4a4a4a] dark:text-gray-300">{guide.content}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
