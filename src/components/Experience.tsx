import { cvData } from '@/data/cv';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <Briefcase className="text-blue-600" size={32} />
          Work Experience
        </h2>
        
        <div className="space-y-8">
          {cvData.experience.map((exp, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-600"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{exp.title}</h3>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  {exp.location && (
                    <p className="text-gray-500 text-sm">{exp.location}</p>
                  )}
                </div>
                <span className="text-gray-500 text-sm mt-2 md:mt-0 whitespace-nowrap">
                  {exp.period}
                </span>
              </div>
              
              <ul className="space-y-2 text-gray-600">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-600 mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
