import React from 'react';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ChurchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M12 2v4M10 4h4" />
    <path d="M6 22V10l6-4 6 4v12" />
    <path d="M4 22h16" />
    <path d="M10 22v-5h4v5" />
    <path d="M9 14h6" />
  </svg>
);

const RingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const UtensilsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
  </svg>
);

const MusicIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

const events: TimelineEvent[] = [
  { time: "20:00", title: "Ceremonia religiosa", description: "Inicio de la celebración en la iglesia", icon: <ChurchIcon /> },
  { time: "22:00", title: "Llegada de novios y recepción", description: "Entrada de los novios en el salón y recepción",       icon: <UtensilsIcon /> },
  { time: "22:45", title: "Ceremonia Civil",             description: "Ceremonia civil",        icon: <RingsIcon /> },
  { time: "23:30", title: "Cena",             description: "Brindis y banquete de celebración",        icon: <UtensilsIcon /> },
  { time: "00:00", title: "Fiesta",           description: "Baile y celebración hasta el amanecer",    icon: <MusicIcon /> },
];

const EventContent = ({ event, align }: { event: TimelineEvent; align: 'left' | 'right' }) => (
  <div className={`flex flex-col ${align === 'right' ? 'items-start text-left pl-8' : 'items-end text-right pr-8'}`}>
    <span className="text-white/55 tinos-regular text-xs tracking-[0.25em] uppercase mb-0.5">
      {event.time}
    </span>
    <span className="text-white tinos-regular-italic text-lg leading-tight">
      {event.title}
    </span>
    <span className="text-white/70 tinos-regular text-sm mt-1 leading-snug max-w-[160px]">
      {event.description}
    </span>
  </div>
);

export default function WeddingTimeline() {
  return (
    <div
      className="w-full py-10"
      style={{
        backgroundColor: '#c9a97e',
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 14px,
          rgba(255,255,255,0.07) 14px,
          rgba(255,255,255,0.07) 15px
        )`,
        boxShadow: 'inset 0 10px 20px -6px rgba(0,0,0,0.18), inset 0 -10px 20px -6px rgba(0,0,0,0.18)',
      }}
    >
    <div className="max-w-2xl mx-auto px-6">
      <h2 className="text-center text-6xl great-vibes-regular text-white mb-16 tracking-wide">
        Itinerario
      </h2>

      <div className="relative">
        {/* Línea central */}
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/35 -translate-x-1/2" />

        <div className="space-y-14">
          {events.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div key={index} className="grid grid-cols-[1fr_auto_1fr] items-center">

                {/* Contenido izquierda */}
                {isLeft
                  ? <EventContent event={event} align="left" />
                  : <div />
                }

                {/* Ícono central */}
                <div className="relative flex justify-center z-10">
                  <div className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-[#A47148]">
                    {event.icon}
                  </div>
                </div>

                {/* Contenido derecha */}
                {!isLeft
                  ? <EventContent event={event} align="right" />
                  : <div />
                }

              </div>
            );
          })}
        </div>
      </div>
    </div>
    </div>
  );
}
