import { useState } from 'react';
import dresscodeImg from '../../assets/dresscode.webp';
import vestidoRojoImg from '../../assets/vestidorojo.webp';

export const Dresscode = () => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <section className="w-full px-4">
            <div className="flex flex-col items-center justify-center gap-2 text-center">
                <h3 className="text-center text-4xl sm:text-5xl great-vibes-regular tracking-wide max-w-xs sm:max-w-none">Codigo de vestimenta</h3>
                <h5 className="tinos-regular text-lg sm:text-xl">Formal</h5>
                <img src={dresscodeImg} alt="dresscode" width="200" height="auto" />
                <h6 className="text-xl sm:text-2xl tinos-regular max-w-xs sm:max-w-none">¡Atención invitados!</h6>
                <p className="text-center tinos-regular text-base sm:text-xl w-full max-w-[280px] sm:max-w-[500px]">
                    El blanco y los tonos claros son propiedad exclusiva de la novia. El{' '}
                    <button
                        onClick={() => setModalOpen(true)}
                        className="tinos-bold underline underline-offset-2 text-red-600 hover:text-red-800 transition-colors duration-150 cursor-pointer"
                    >
                        rojo
                    </button>
                    {' '}esta totalmente prohibido.
                </p>
            </div>

            {modalOpen && (
                <div
                    className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 px-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="relative bg-white rounded-xl shadow-2xl max-w-sm w-full p-4 flex flex-col items-center gap-3"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-3 right-3 text-[#A66D60] hover:text-[#8C5E3C] text-2xl leading-none cursor-pointer"
                            aria-label="Cerrar"
                        >
                            ×
                        </button>
                        <h4 className="great-vibes-regular text-3xl text-[#A66D60]">Prohibido</h4>
                        <img
                            src={vestidoRojoImg}
                            alt="Color rojo prohibido"
                            className="w-full max-h-[60vh] object-contain rounded-lg"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};
