import { cvData } from '@/data/cv';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <GraduationCap className="text-blue-600" size={32} />
          Education
        </h2>
        
        <div className="space-y-6">
          {cvData.education.map((edu, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
                  <p className="text-blue-600 font-medium">{edu.institution}</p>
                  {edu.location && (
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                  )}
                </div>
                <span className="text-gray-500 text-sm mt-2 md:mt-0 whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
              
              {edu.description && (
                <p className="text-gray-600 mt-3">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
