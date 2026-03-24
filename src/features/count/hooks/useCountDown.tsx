import { useEffect, useRef, useState } from "react";

export function useCountdown(targetDate: Date) {
    const [timeLeft, setTimeLeft] = useState(() => {
        const diff = targetDate.getTime() - Date.now();
        return Math.max(0, diff);
    });

    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        // Limpia cualquier intervalo previo
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        const tick = () => {
            const diff = targetDate.getTime() - Date.now();
            setTimeLeft(Math.max(0, diff));
            if (diff <= 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };

        tick();
        intervalRef.current = setInterval(tick, 1000) as unknown as number;

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [targetDate]);

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);

    return { days, hours, minutes, seconds };
}

