import React, { useState } from 'react';

interface InvitationCoverProps {
  onOpen: () => void;
}

export const InvitationCover: React.FC<InvitationCoverProps> = ({ onOpen }) => {
  const [closing, setClosing] = useState(false);

  const handleOpen = () => {
    setClosing(true);
    setTimeout(onOpen, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-opacity duration-700 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: '#f5efe6',
        backgroundImage: 'radial-gradient(circle, rgba(164,113,72,0.12) 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
        boxShadow: 'inset 0 0 80px rgba(164,113,72,0.08)',
      }}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <p className="tinos-regular-italic text-[#A66D60]/70 text-base sm:text-lg tracking-[0.25em] uppercase">
          Te invitamos a nuestra boda
        </p>

        <h1 className="great-vibes-regular text-6xl sm:text-8xl text-[#A66D60] leading-tight">
          Karen & Andrés
        </h1>

        <p className="tinos-bold-italic text-[#A66D60] text-lg sm:text-xl tracking-[0.3em]">
          03 · 10 · 2026
        </p>

        <div className="flex items-center gap-4 my-1">
          <div className="h-px w-16 sm:w-24 bg-[#A47148]/30" />
          <span className="text-[#A47148]/50 text-lg">✦</span>
          <div className="h-px w-16 sm:w-24 bg-[#A47148]/30" />
        </div>

        <button
          onClick={handleOpen}
          className="mt-3 bg-[#A47148] hover:bg-[#8C5E3C] text-white tinos-regular text-base sm:text-lg px-10 py-3 rounded-lg shadow-md transition-colors duration-200 tracking-wide"
        >
          Abrir invitación
        </button>
      </div>
    </div>
  );
};

export default InvitationCover;
