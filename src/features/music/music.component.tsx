import { useRef, useState, forwardRef, useImperativeHandle } from "react";

export interface MusicPlayerHandle {
  play: () => void;
}

const MusicPlayer = forwardRef<MusicPlayerHandle>((_, ref) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const fadeIn = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.play();

    let volume = 0;
    const interval = setInterval(() => {
      volume += 0.05;
      if (volume >= 0.5) {
        audio.volume = 0.5;
        clearInterval(interval);
        return;
      }
      audio.volume = volume;
    }, 100);
  };

  const fadeOut = () => {
    const audio = audioRef.current;
    if (!audio) return;

    let volume = audio.volume;
    const interval = setInterval(() => {
      volume -= 0.05;
      if (volume <= 0) {
        audio.volume = 0;
        audio.pause();
        clearInterval(interval);
        return;
      }
      audio.volume = volume;
    }, 100);
  };

  useImperativeHandle(ref, () => ({
    play: () => {
      fadeIn();
      setPlaying(true);
    },
  }));

  const toggleMusic = () => {
    if (playing) {
      fadeOut();
    } else {
      fadeIn();
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} src="/music/amoraburrido.mp3" loop />
      <button
        onClick={toggleMusic}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          border: "none",
          background: "#b08968",
          color: "white",
          fontSize: "26px",
          cursor: "pointer",
          zIndex: 100,
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.2s ease",
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.9)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {playing ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
            <rect x="5" y="4" width="4" height="16" rx="1" />
            <rect x="15" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
            <polygon points="6,3 20,12 6,21" />
          </svg>
        )}
      </button>
    </>
  );
});

MusicPlayer.displayName = "MusicPlayer";

export default MusicPlayer;
