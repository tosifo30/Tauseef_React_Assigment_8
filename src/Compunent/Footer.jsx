import React from "react";

const Footer = () => {
  return (
    <footer className="bg-sky-400 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid gap-8 md:grid-cols-3">
        
        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold text-white">Web Develpor</h2>
          <p className="mt-3 text-sm text-white">
            We r learning React and Now we Are also front-end develpor.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3"></h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white text-gray-900 cursor-pointer">Home</li>
            <li className="hover:text-white text-gray-900 cursor-pointer">Pricing</li>
            <li className="hover:text-white text-gray-900 cursor-pointer">Features</li>
            <li className="hover:text-white text-gray-900 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-800 hover:bg-sky-600 cursor-pointer transition">
              FB
            </div>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-800 hover:bg-sky-600 cursor-pointer transition">
              TW
            </div>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-800 hover:bg-sky-600 cursor-pointer transition">
              IN
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
