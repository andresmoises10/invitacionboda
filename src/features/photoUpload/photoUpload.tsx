import React from 'react';

export interface PhotoUploadProps {
  driveLink?: string;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({
  driveLink = 'https://drive.google.com/drive/u/1/folders/1X-KECN92fn3z560edkpGgNxgbizgRzOz',
}) => {
  const textureStyle: React.CSSProperties = {
    backgroundColor: '#f2e8d8',
    backgroundImage: `
      radial-gradient(circle, rgba(164,113,72,0.15) 1.5px, transparent 1.5px)
    `,
    backgroundSize: '22px 22px',
    boxShadow: 'inset 0 10px 16px -6px rgba(0,0,0,0.12), inset 0 -10px 16px -6px rgba(0,0,0,0.12)',
  };

  return (
    <section
      className="w-full flex flex-col items-center px-4 py-12 gap-6"
      style={textureStyle}
    >
      <h3 className="text-center text-4xl sm:text-5xl great-vibes-regular tracking-wide text-[#A66D60]">
        Compartí tus fotos
      </h3>

      <p className="tinos-regular text-center text-base sm:text-xl text-[#A66D60] max-w-[280px] sm:max-w-md leading-relaxed">
        Queremos guardar cada momento de este día especial con vos. Subí tus fotos y videos a nuestra carpeta compartida.
      </p>

      <div className="flex flex-col items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 text-[#A47148] opacity-80"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>

        <a
          href={driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block bg-[#A47148] hover:bg-[#8C5E3C] text-white tinos-regular text-base sm:text-lg px-8 py-3 rounded-lg shadow-md transition-colors duration-200"
        >
          Subir fotos
        </a>
      </div>

      <p className="tinos-regular-italic text-sm text-[#A66D60]/70 text-center max-w-xs">
        Podés subir fotos desde tu celular o computadora. Te pedimos que subas solo videos cortos para no ocupar todo el espacio del drive y que mas invitados puedan colaborar a nuestra carpeta compartida.
      </p>
    </section>
  );
};

export default PhotoUpload;