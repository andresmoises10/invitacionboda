import { useCountdown } from "./hooks/useCountDown";

export const WeddingCountdown = () => {
    const weddingDate = new Date("2026-10-03T19:30:00");
    const { days, hours, minutes, seconds } = useCountdown(weddingDate);

    return (
        <section className="mt-28 sm:mt-32 md:mt-40 w-full flex flex-col items-center justify-center px-4">
            <div className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 text-[#A66D60] text-center w-full max-w-xs sm:max-w-4xl">
                <h4 className="text-3xl sm:text-4xl md:text-5xl great-vibes-regular leading-tight">¡Estás invitado!</h4>
                <h5 className="text-base sm:text-lg md:text-2xl tinos-regular leading-relaxed">
                    Nos encantaría que seas parte de este momento tan especial para nosotros. ¡Falta poco!
                </h5>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-6 md:gap-10 lg:gap-12 text-[#A66D60] text-center w-full max-w-5xl">
                <TimeBlock value={days} label="DIAS" />
                <TimeBlock value={hours} label="HORAS" />
                <TimeBlock value={minutes} label="MINUTOS" />
                <TimeBlock value={seconds} label="SEGUNDOS" />
            </div>
        </section>
    );
};

const TimeBlock = ({ value, label }: any) => (
    <div className="flex flex-col items-center min-w-0 sm:min-w-[88px] md:min-w-[96px]">
        <div className="text-4xl sm:text-5xl md:text-6xl font-light leading-none">
            {String(value).padStart(2, "0")}
        </div>
        <div className="mt-1 sm:mt-2 text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.3em] opacity-80">
            {label}
        </div>
    </div>
);
