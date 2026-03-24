import React from 'react';

interface NavbarProps {
  compact?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ compact = false }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white text-[#A66D60] shadow-md overflow-hidden transition-all duration-500">
      <div className="max-w-7xl mx-auto text-center flex flex-col justify-center gap-1 py-3 px-4">
        <div
          className={`transition-all duration-500 overflow-hidden ${
            compact ? 'max-h-0 opacity-0' : 'max-h-16 opacity-100'
          }`}
        >
          <h3 className="text-xl tinos-bold-italic">NOS CASAMOS</h3>
        </div>

        <h1 className="text-4xl sm:text-5xl great-vibes-regular py-1">Karen y Andrés</h1>

        <div
          className={`transition-all duration-500 overflow-hidden ${
            compact ? 'max-h-0 opacity-0' : 'max-h-16 opacity-100'
          }`}
        >
          <h3 className="text-xl tinos-bold-italic tracking-widest">03.10.2026</h3>
        </div>
      </div>
    </nav>
  );
};
