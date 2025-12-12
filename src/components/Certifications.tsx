import { cvData } from '@/data/cv';
import { Award } from 'lucide-react';

export default function Certifications() {
  const certifications = cvData.skills["Certifications"];
  
  if (!certifications || certifications.length === 0) return null;

  const certData = [
    {
      name: "HCIP Cloud Service: Solutions Architect",
      issuer: "Huawei Cloud",
      year: "2022"
    },
    {
      name: "HCIA Cloud Service",
      issuer: "Huawei Cloud",
      year: "2022"
    },
    {
      name: "MikroTik Certified Network Associate (MTCNA)",
      issuer: "MikroTik",
      year: "2021"
    },
    {
      name: "Google Cloud Certified Cloud Digital Leader (CDL)",
      issuer: "Google Cloud",
      year: "2021"
    }
  ];

  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <Award className="text-blue-600" size={32} />
          Certifications
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certData.map((cert, index) => (
            <div 
              key={index}
              className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow border-l-4 border-green-500"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {cert.name}
              </h3>
              <div className="flex justify-between items-center mt-2">
                <p className="text-blue-600 font-medium text-sm">{cert.issuer}</p>
                <span className="text-gray-500 text-sm font-semibold">{cert.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
