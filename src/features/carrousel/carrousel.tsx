import React from 'react';
import { Carousel } from 'primereact/carousel';


export interface CarrouselItem {

  src: string;
  alt?: string;
  description: string;
}

// Props opcionales para personalizar el carrusel
export interface CarrouselProps {
  items?: CarrouselItem[];
  autoplayInterval?: number;
  circular?: boolean;
  numVisible?: number;
  numScroll?: number;
}

export const Carrousel: React.FC<CarrouselProps> = ({
  items,
  autoplayInterval = 5000,
  circular = true,
  numVisible = 1,
  numScroll = 1,
}) => {

  const exampleItems: CarrouselItem[] = [
    { src: '/public/carrusel/foto1.webp', alt: 'Foto 1', description: 'Lo dijo Wanda Nara "Él me guustó, parece sincero. Lo veo y lo quiero." Asi inició nuestra historia de amor en 2023.' },
    { src: '/public/carrusel/foto2.webp', alt: 'Foto 2', description: 'Firmamos "Contrato" en el Faro. Lugar que guarda nuestro primer beso.' },
    { src: '/public/carrusel/foto3.webp', alt: 'Foto 3', description: 'Con una empanada de "La Meca", me pidio ser su novia (Karen)'},
    { src: '/public/carrusel/foto4.webp', alt: 'Foto 4', description: '"Camping UOM, un paraiso" - dijo Andrés. Y fue ahí donde un tornado (Sin ánimos de exagerar) se llevo mi par de medias favoritas. (Karen) ' },
    { src: '/public/carrusel/foto5.webp', alt: 'Foto 5', description: 'Polémico pero la pizza mas rica es la de Ugi´s dijo Karen. (Vengan de a uno), Andrés se queda con la de Las Cuartetas. (Vean la caja)'},
    { src: '/public/carrusel/foto6.webp', alt: 'Foto 6', description: 'Subimos un millon y medio de kilometros en el monte mas alto de toda la republica de la cumbresita donde un monje c***ado llamado Wank (Seguro no era monje) decidió que era buena idea poner un totem horrible. (Andrés)' },
    { src: '/public/carrusel/foto7.webp', alt: 'Foto 7', description: 'Para los que quieran saber... Sí. Se arrodillo perfectamente. (Karen) Para los que quieran saber... Sí. Se emocionó.(Andrés) ' },
  ];

  const data = items && items.length > 0 ? items : exampleItems;

  const responsiveOptions = [
    {
      breakpoint: '1400px',
      numVisible: 1,
      numScroll: 1,
    },
    {
      breakpoint: '960px',
      numVisible: 1,
      numScroll: 1,
    },
    {
      breakpoint: '640px',
      numVisible: 1,
      numScroll: 1,
    },
  ];

  const itemTemplate = (item: CarrouselItem) => {
    return (
      <div className="flex flex-col items-center px-4 py-6">

        <h2 className="mb-4 great-vibes-regular text-5xl leading-tight">Nuestra historia...</h2>

        <div className="flex justify-center items-center overflow-hidden rounded-lg shadow-md">
          <img
            src={item.src}
            alt={item.alt || 'Imagen del carrusel'}
            className="w-auto h-auto max-h-[65vh] max-w-full object-contain"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-center text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl tinos-regular">
          {item.description}
        </p>
      </div>
    );
  };

  return (
    <section className="w-full flex justify-center">
      <div className="w-full max-w-5xl">
        <Carousel
          value={data}
          itemTemplate={itemTemplate}
          numVisible={numVisible}
          numScroll={numScroll}
          circular={circular}
          autoplayInterval={autoplayInterval}
          responsiveOptions={responsiveOptions}
          showIndicators
          showNavigators
        />
      </div>
    </section>
  );
};

export default Carrousel;
