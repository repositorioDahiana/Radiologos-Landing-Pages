
import { useState, useEffect } from "react";

import img1 from "../../assets/images/Servicio01.webp";
import img2 from "../../assets/images/Servicio02.webp";
import img3 from "../../assets/images/Servicio03.webp";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

// Banners locales de respaldo
const fallbackSlides = [
  {
    titulo: "Servicios Exclusivos en ",
    titulo_resaltado: "algunas Regiones del País",
    descripcion:
      "Somos pioneros en el eje cafetero ofreciendo AngioTAC de arterias coronarias, AngioTAC de corazón y grandes vasos, score de calcio coronario y protocolos avanzados como TAVI para diagnóstico cardiovascular de alta precisión.",
    image: img1,
  },
  {
    titulo: "Tecnología Avanzada en ",
    titulo_resaltado: "Servicios Médicos",
    descripcion:
      "Contamos con estudios especializados como AngioTAC coronario, evaluación de aorta torácica y abdominal, y análisis integral de miembros inferiores con equipos de última generación.",
    image: img2,
  },
  {
    titulo: "Diagnóstico Cardiovascular",
    titulo_resaltado: "de Alta Precisión",
    descripcion:
      "Nuestros protocolos incluyen AngioTAC coronario, score de calcio y estudios completos tipo TAVI, garantizando resultados confiables para la toma de decisiones médicas.",
    image: img3,
  },
];

function ServicesHero() {
  const [slides, setSlides] = useState(fallbackSlides);
  const [current, setCurrent] = useState(0);

  // Consultar banners del backend
  useEffect(() => {
    const obtenerBanners = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/servicio-banner`
        );

        if (!response.ok) {
          throw new Error("Error al consultar los banners");
        }

        const resultado = await response.json();

        if (
          resultado.success &&
          Array.isArray(resultado.data) &&
          resultado.data.length > 0
        ) {
          const bannersBackend = resultado.data.map((banner, index) => ({
            id: banner.id,
            titulo: banner.titulo,
            titulo_resaltado: banner.titulo_resaltado,
            descripcion: banner.descripcion,
            image:
              banner.imagen_url ||
              fallbackSlides[index % fallbackSlides.length].image,
          }));

          setSlides(bannersBackend);
          setCurrent(0);
        }
      } catch (error) {
        console.error("Error cargando los banners de servicios:", error);
        // Se mantienen los tres banners locales.
      }
    };

    obtenerBanners();
  }, []);

  // Carrusel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <section
      className="services-hero"
      style={{
        backgroundImage: slide.image ? `url(${slide.image})` : "none",
      }}
    >
      <div className="services-hero__overlay"></div>

      <div className="services-hero__container">
        <div className="services-hero__content">
          <h1 className="services-hero__title">
            {slide.titulo}

            {slide.titulo_resaltado && (
              <>
                {" "}
                <span className="text-gradient-blue">
                  {slide.titulo_resaltado}
                </span>
              </>
            )}
          </h1>

          <p className="services-hero__description">
            {slide.descripcion}
          </p>

          <div className="services-hero__actions">
            <a href="#servicios" className="btn-base btn-primary-blue">
              Ver más servicios
            </a>
          </div>
        </div>
      </div>

      {/* Flechas de navegación */}
      <button
        className="nav-arrow left"
        onClick={prevSlide}
        aria-label="Banner anterior"
      >
        ‹
      </button>

      <button
        className="nav-arrow right"
        onClick={nextSlide}
        aria-label="Banner siguiente"
      >
        ›
      </button>
    </section>
  );
}

export default ServicesHero;
