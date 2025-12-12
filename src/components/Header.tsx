import { cvData } from '@/data/cv';
import { Mail, MapPin, Phone, Linkedin, Github, Globe, Youtube } from 'lucide-react';

export default function Header() {
  const { personal } = cvData;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">{personal.name}</h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-6">{personal.title}</p>
        
        <div className="flex flex-wrap gap-4 text-sm md:text-base">
          {personal.email && (
            <a 
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 hover:text-blue-200 transition-colors"
            >
              <Mail size={18} />
              <span>{personal.email}</span>
            </a>
          )}
          
          {personal.phone && (
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>{personal.phone}</span>
            </div>
          )}
          
          {personal.location && (
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>{personal.location}</span>
            </div>
          )}
          
          {personal.linkedin && (
            <a 
              href={`https://${personal.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-200 transition-colors"
            >
              <Linkedin size={18} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          )}
          
          {personal.github && (
            <a 
              href={`https://${personal.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-200 transition-colors"
            >
              <Github size={18} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          )}
          
          {personal.website && (
            <a 
              href={`https://${personal.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-200 transition-colors"
            >
              <Youtube size={18} />
              <span className="hidden sm:inline">YouTube</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
