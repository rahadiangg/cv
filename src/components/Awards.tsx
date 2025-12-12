import { cvData } from '@/data/cv';
import { Trophy } from 'lucide-react';

export default function Awards() {
  if (!cvData.awards || cvData.awards.length === 0) return null;

  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <Trophy className="text-blue-600" size={32} />
          Awards & Achievements
        </h2>
        
        <div className="space-y-6">
          {cvData.awards.map((award, index) => (
            <div 
              key={index}
              className="bg-gradient-to-r from-blue-50 to-white p-6 rounded-lg border-l-4 border-blue-600"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{award.title}</h3>
                  <p className="text-blue-600 font-medium">{award.organization}</p>
                </div>
                <span className="text-gray-500 text-sm mt-2 md:mt-0 whitespace-nowrap font-semibold">
                  {award.year}
                </span>
              </div>
              
              <p className="text-gray-600 mt-3">{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
