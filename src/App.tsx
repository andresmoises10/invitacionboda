import { useRef, useState } from 'react';
import './App.css';
import { Navbar } from "./layout/navbar/navbar.tsx";
import { WeddingCountdown } from "./features/count/count.tsx";
import { Ceremony } from "./features/ceremony/ceremony.tsx";
import { CeremonyCivil } from "./features/civil-ceremony.tsx";
import { SaveTheDate } from "./features/saveTheDate/saveTheDate.tsx";
import WeddingTimeline from "./features/itinerary/itinerary.tsx";
import { Dresscode } from "./features/dresscode/dresscode.tsx";
import MusicPlayer, { MusicPlayerHandle } from "./features/music/music.component.tsx";
import ConfirmarAsistencia from "./features/confirmation/confirmation.tsx";
import Carrousel from "./features/carrousel/carrousel.tsx";
import PhotoUpload from "./features/photoUpload/photoUpload.tsx";
import InvitationCover from "./features/cover/invitationCover.tsx";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const musicRef = useRef<MusicPlayerHandle>(null);

  const handleOpen = () => {
    musicRef.current?.play();
    setIsOpen(true);
  };

  return (
    <>
      {!isOpen && <InvitationCover onOpen={handleOpen} />}

      <div className="bg-[#f2f2f2] text-[#A66D60] flex flex-col min-h-screen items-center gap-2 overflow-x-hidden w-full">
        <Navbar compact={isOpen} />
        <MusicPlayer ref={musicRef} />
        <WeddingCountdown />
        <SaveTheDate />
        <div className="flex flex-col md:flex-row gap-y-8 md:gap-x-16 my-4 w-full max-w-4xl justify-center">
          <Ceremony />
          <CeremonyCivil />
        </div>
        <div className="w-full my-4 mb-2">
          <WeddingTimeline />
        </div>
        <div className="mt-12 w-full flex flex-col items-center">
          <Dresscode />
          <div className="w-full mt-4">
            <PhotoUpload />
          </div>
          <Carrousel />
          <div className="w-full bg-[#D9BD9C] py-10 mt-12">
            <ConfirmarAsistencia />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
