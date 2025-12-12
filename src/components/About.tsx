import { cvData } from '@/data/cv';

export default function About() {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About Me</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          {cvData.personal.summary}
        </p>
      </div>
    </section>
  );
}
