export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm">
          © {currentYear} Rahadian Arif Rasyid. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
