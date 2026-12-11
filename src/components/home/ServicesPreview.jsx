
import { useRef, useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";

// ICONOS ORIGINALES
import radiologiaIcon from "../../assets/Iconos/radiologia.png";
import mujerIcon from "../../assets/Iconos/Logo_Mujer.png";
import corazonIcon from "../../assets/Iconos/Logo-CMC.png";
import icon1 from "../../assets/Iconos/Ferrari1.png";

// IMÁGENES ORIGINALES
import imgRadiologia from "../../assets/images/HomeService1.webp";
import imgMujer from "../../assets/images/HomeService2.webp";
import imgCorazon from "../../assets/images/Servicio03.webp";
import img1 from "../../assets/images/Ferrari1.webp";

// API LARAVEL
const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

// ==========================================
// SERVICIOS DE RESPALDO
// ==========================================

const FALLBACK_SERVICES = [
  {
    id: 1,
    icon: radiologiaIcon,
    bgImage: imgRadiologia,
    title: "Radiología Resonancia Magnética",
    description:
      "Ponemos la mejor tecnología al servicio de tu salud. Realizamos estudios especializados como angiotac coronario y score de calcio para la detección oportuna de riesgos cardiovasculares. Además, contamos con resonancias enfocadas en el seguimiento de prótesis mamarias y la detección de biopolímeros, brindando resultados confiables para tu tranquilidad.",
    link: "/services",
  },
  {
    id: 2,
    icon: mujerIcon,
    bgImage: imgMujer,
    title: "Centro Médico para la Mujer",
    description:
      "Un espacio diseñado para la mujer. Contamos con mamografía con tomosíntesis para una detección precisa, y un portafolio integral en ginecología, obstetricia, perinatología y terapias de piso pélvico, con los más altos estándares de calidad.",
    link: "/services",
  },
  {
    id: 3,
    icon: corazonIcon,
    bgImage: imgCorazon,
    title: "Centro Médico para el Corazón",
    description:
      "Expertos en cuidar el motor de tu vida. Integramos tecnología de última generación para diagnósticos cardiovasculares avanzados. Contamos con servicio de prueba de mesa basculante, ecocardiogramas transesofágicos, entre otros. Garantizando precisión en tu salud cardiovascular.",
    link: "/services",
  },
  {
    id: 4,
    icon: icon1,
    bgImage: img1,
    title: "AngioTAC de Arterias Coronarias",
    description:
      "Es un examen que mira las arterias del corazón. Sirve para ver si están tapadas o estrechas, lo que ayuda a prevenir infartos sin necesidad de procedimientos invasivos.",
    link: "/services",
  },
];

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function ServicesPreview() {
  const carouselRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);

  // ==========================================
  // HOME SESION - SESION 1
  // ==========================================

  const [homeSesion, setHomeSesion] = useState({
    titulo: "Nuestros",
    titulo_resaltado: "Servicios",
    descripcion:
      "Ofrecemos servicios médicos especializados con tecnología de vanguardia y un equipo humano comprometido.",
  });

  // ==========================================
  // SERVICIOS
  // ==========================================

  const [services, setServices] = useState(FALLBACK_SERVICES);

  // ==========================================
  // CONSUMIR HOME SESION DESDE LARAVEL
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const obtenerHomeSesion = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          console.warn("No se ha configurado VITE_API_URL");
          return;
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/1`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar Home Sesion");
        }

        const result = await response.json();

        console.log("HOME SESION 1:", result);

        if (result.success && result.data) {
          setHomeSesion({
            titulo: result.data.titulo || "Nuestros",
            titulo_resaltado:
              result.data.titulo_resaltado || "Servicios",
            descripcion:
              result.data.descripcion ||
              "Ofrecemos servicios médicos especializados con tecnología de vanguardia y un equipo humano comprometido.",
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando Home Sesion:", error);
        }
      }
    };

    obtenerHomeSesion();

    return () => controller.abort();
  }, []);

  // ==========================================
  // CONSUMIR SERVICIOS DESDE LARAVEL
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const obtenerServicios = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          console.warn("No se ha configurado VITE_API_URL");
          return;
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/servicios`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar los servicios");
        }

        const result = await response.json();

        console.log("SERVICIOS DE LARAVEL:", result);

        if (
          result.success &&
          Array.isArray(result.data) &&
          result.data.length > 0
        ) {
          const serviciosLaravel = result.data.map(
            (servicio, index) => {
              const fallback = FALLBACK_SERVICES[index];

              return {
                id: servicio.id,

                icon:
                  servicio.icono ||
                  fallback?.icon ||
                  null,

                bgImage:
                  servicio.imagen ||
                  fallback?.bgImage ||
                  null,

                title: servicio.nombre || "",

                description: servicio.descripcion || "",

                link: "/services",

                orden: servicio.orden,
              };
            }
          );

          setServices(serviciosLaravel);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando servicios:", error);
        }
      }
    };

    obtenerServicios();

    return () => controller.abort();
  }, []);

  // ==========================================
  // DUPLICAR SERVICIOS PARA EL CARRUSEL
  // ==========================================

  const duplicatedServices = useMemo(
    () => [...services, ...services],
    [services]
  );

  // ==========================================
  // ANIMACION AUTOMATICA
  // ==========================================

  useEffect(() => {
    let animationFrameId;

    const scroll = () => {
      if (carouselRef.current && !isHovered) {
        const carousel = carouselRef.current;

        carousel.scrollLeft += 1;

        if (
          carousel.scrollLeft >=
          carousel.scrollWidth / 2
        ) {
          carousel.scrollLeft = 0;
        }
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  // ==========================================
  // FLECHA IZQUIERDA
  // ==========================================

  const scrollLeftBtn = () => {
    if (carouselRef.current) {
      const carousel = carouselRef.current;

      if (carousel.scrollLeft < 350) {
        carousel.scrollLeft += carousel.scrollWidth / 2;
      }

      carousel.scrollBy({
        left: -350,
        behavior: "smooth",
      });
    }
  };

  // ==========================================
  // FLECHA DERECHA
  // ==========================================

  const scrollRightBtn = () => {
    if (carouselRef.current) {
      const carousel = carouselRef.current;

      if (
        carousel.scrollLeft >=
        carousel.scrollWidth / 2 - 350
      ) {
        carousel.scrollLeft -= carousel.scrollWidth / 2;
      }

      carousel.scrollBy({
        left: 350,
        behavior: "smooth",
      });
    }
  };

  // ==========================================
  // VISTA
  // ==========================================

  return (
    <section className="services-preview">

      <div className="services-preview__container">

        {/* HEADER */}

        <div className="services-preview__header">

          <h2 className="services-preview__title">
            {homeSesion.titulo}{" "}
            <span>{homeSesion.titulo_resaltado}</span>
          </h2>

          <p className="services-preview__description">
            {homeSesion.descripcion}
          </p>

          <div className="services-preview__line"></div>

          <div className="services-preview__top-action">

            <Link
              to="/services"
              className="services-preview__all-button"
            >
              Ver todos los servicios

              <span className="services-preview__arrow">
                →
              </span>
            </Link>

          </div>
        </div>

        {/* CARRUSEL */}

        <div
          className="services-preview__carousel-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >

          {/* FLECHA IZQUIERDA */}

          <button
            className="services-preview__arrow-btn left"
            onClick={scrollLeftBtn}
            aria-label="Anterior"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* CONTENEDOR DE TARJETAS */}

          <div
            className="services-preview__carousel-wrapper"
            ref={carouselRef}
          >

            <div className="services-preview__carousel">

              {duplicatedServices.map((service, index) => (

                <article
                  key={`${service.id}-${index}`}
                  className="services-preview__card"
                >

                  {/* IMAGEN DE FONDO */}

                  <div
                    className="services-preview__card-bg"
                    style={{
                      backgroundImage: service.bgImage
                        ? `url("${service.bgImage}")`
                        : "none",
                    }}
                  ></div>

                  <div className="services-preview__card-overlay"></div>

                  {/* CONTENIDO */}

                  <div className="services-preview__card-body">

                    <div className="services-preview__top">

                      <div
                        className={`services-preview__icon-box ${
                          service.id === 3
                            ? "services-preview__icon-box--large"
                            : ""
                        }`}
                      >

                        {service.icon && (
                          <img
                            src={service.icon}
                            alt={service.title}
                            className={`services-preview__icon ${
                              service.id === 3
                                ? "services-preview__icon--large"
                                : ""
                            }`}
                          />
                        )}

                      </div>

                      <h3 className="services-preview__card-title">

                        {service.title
                          .split("\n")
                          .map((line, idx) => (

                            <span
                              key={idx}
                              className="services-preview__card-title-line"
                            >
                              {line}
                            </span>

                          ))}

                      </h3>

                    </div>

                    <p className="services-preview__card-description">
                      {service.description}
                    </p>

                    <Link
                      to={service.link}
                      className="services-preview__card-button"
                    >
                      Ver más

                      <span className="services-preview__arrow">
                        →
                      </span>
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          </div>

          {/* FLECHA DERECHA */}

          <button
            className="services-preview__arrow-btn right"
            onClick={scrollRightBtn}
            aria-label="Siguiente"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>

      </div>

    </section>
  );
}

export default ServicesPreview;
