import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import resultadosIcon from "../../assets/Iconos/resultados.png";
import agendarIcon from "../../assets/Iconos/consultarita.png";
import experienciaIcon from "../../assets/Iconos/tiempo.png";
import sedesIcon from "../../assets/Iconos/sedes.png";
import pacientesIcon from "../../assets/Iconos/paciente.png";

import tecnologiaHero from "../../assets/images/HomeHero1.webp";
import especialistasHero from "../../assets/images/HomeHero2.webp";
import clinicaHero from "../../assets/images/HomeHero3.webp";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;


const FALLBACK_SLIDES = [
  {
    id: 1,
    title: "Tecnología de",
    highlight: "Última Generación",
    description:
      "Equipos médicos de alta precisión para diagnósticos confiables y resultados exactos en tiempo récord.",
    image: tecnologiaHero,
    alt: "Tecnología médica de última generación",
  },
  {
    id: 2,
    title: "Especialistas",
    highlight: "Certificados",
    description:
      "Nuestro equipo médico altamente calificado garantiza la mejor atención y cuidado para cada paciente.",
    image: especialistasHero,
    alt: "Especialistas médicos certificados",
  },
  {
    id: 3,
    title: "Excelencia en",
    highlight: "Diagnóstico Médico",
    description:
      "Más de 46 años brindando servicios de radiología con tecnología de vanguardia y el mejor equipo humano.",
    image: clinicaHero,
    alt: "Excelencia en diagnóstico médico",
  },
];

function Hero() {

  const [slides, setSlides] = useState(FALLBACK_SLIDES);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [botones, setBotones] = useState({
    ver_resultado: null,
    consultar_cita: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const obtenerBanners = async () => {
      try {
        const baseUrl = API_URL.replace(/\/$/, "");

        const response = await fetch(
            `${baseUrl}/boton?${params.toString()}`,
            { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Error al consultar los banners");
        }

        const result = await response.json();

        if (
          result.success &&
          Array.isArray(result.data) &&
          result.data.length > 0
        ) {
          const banners = result.data.map((banner, index) => {
            const fallback = FALLBACK_SLIDES[index];

            return {
              id: banner.id,
              title: banner.titulo || fallback?.title || "",
              highlight:
                banner.titulo_resaltado ||
                fallback?.highlight ||
                "",
              description:
                banner.descripcion ||
                fallback?.description ||
                "",
              image:
                banner.imagen_fondo ||
                fallback?.image ||
                "",
              alt:
                banner.titulo ||
                fallback?.alt ||
                "Banner principal",
            };
          });

          setSlides(banners);
          setCurrentSlide(0);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando banners:", error);
        }
      }
    };

    obtenerBanners();

    return () => controller.abort();
  }, []);

  // ==========================================
  // CONSULTAR URL DE LOS BOTONES DESDE LARAVEL
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const obtenerUrlBoton = async (nombreButton) => {
      try {
        const baseUrl = API_URL.replace(/\/+$/, "");

        const params = new URLSearchParams({
          nombre_button: nombreButton,
          empresa_id: String(ORGANIZACION_ID),
        });

        const url = `${baseUrl}/boton?${params.toString()}`;

        console.log("Consultando botón:", nombreButton);
        console.log("URL solicitada:", url);

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const responseText = await response.text();

        console.log("Estado HTTP:", response.status);
        console.log("Respuesta Laravel:", responseText);

        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}: ${responseText}`
          );
        }

        const result = JSON.parse(responseText);

        if (result.success && result.data?.url) {
          setBotones((prev) => ({
            ...prev,
            [nombreButton]: result.data.url,
          }));
        } else {
          console.error("La respuesta no contiene una URL:", result);
        }

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            `Error cargando botón ${nombreButton}:`,
            error
          );
        }
      }
    };

    obtenerUrlBoton("ver_resultado");
    obtenerUrlBoton("consultar_cita");

    return () => controller.abort();
  }, []);

  // ==========================================
  // NAVEGACIÓN DEL CARRUSEL
  // ==========================================

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // ==========================================
  // CAMBIO AUTOMÁTICO DE BANNERS
  // ==========================================

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Siempre hay banners disponibles
  const slide = slides[currentSlide];

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url("${slide.image}")`,
      }}
      aria-label={slide.alt}
    >
      <div className="hero__overlay"></div>

      <div className="hero__container">

        {/* CONTENIDO PRINCIPAL */}

        <div className="hero__content">

          <h1 className="hero__title">
            {slide.title}{" "}
            <span className="highlight">
              {slide.highlight}
            </span>
          </h1>

          <p className="hero__description">
            {slide.description}
          </p>

          {/* BOTONES DINÁMICOS DESDE LARAVEL */}

          <div className="hero__actions">

            {/* VER RESULTADOS */}

            <a
              href={botones.ver_resultado || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              aria-disabled={!botones.ver_resultado}
              onClick={(e) => {
                if (!botones.ver_resultado) {
                  e.preventDefault();
                }
              }}
            >
              <img
                src={resultadosIcon}
                alt=""
                className="btn-icon"
              />

              Ver Resultados
            </a>

            {/* CONSULTAR CITA */}

            <a
              href={botones.consultar_cita || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              aria-disabled={!botones.consultar_cita}
              onClick={(e) => {
                if (!botones.consultar_cita) {
                  e.preventDefault();
                }
              }}
            >
              <img
                src={agendarIcon}
                alt=""
                className="btn-icon btn-icon--agendar"
              />

              Consultar Cita
            </a>

          </div>
        </div>

        {/* ESTADÍSTICAS */}

        <div className="hero__stats">

          {/* EXPERIENCIA */}

          <div
            className="hero__statItem"
            onClick={() => navigate("/about")}
          >
            <img
              src={experienciaIcon}
              alt="Años de experiencia"
              className="hero__statIcon"
            />

            <div className="hero__statText">
              <div className="hero__statNumber">46+</div>
              <div className="hero__statLabel">
                Años de Experiencia
              </div>
            </div>
          </div>

          {/* SEDES */}

          <a href="#ubicacion">
            <div className="hero__statItem">
              <img
                src={sedesIcon}
                alt="Sedes"
                className="hero__statIcon hero__statIcon--sedes"
              />

              <div className="hero__statText">
                <div className="hero__statNumber">11+</div>
                <div className="hero__statLabel">
                  Sedes
                </div>
              </div>
            </div>
          </a>

          {/* PACIENTES */}

          <div
            className="hero__statItem"
            onClick={() => navigate("/about")}
          >
            <img
              src={pacientesIcon}
              alt="Pacientes"
              className="hero__statIcon"
            />

            <div className="hero__statText">
              <div className="hero__statNumber">500K+</div>
              <div className="hero__statLabel">
                Pacientes
              </div>
            </div>
          </div>

        </div>

        {/* FLECHAS DEL CARRUSEL */}

        {slides.length > 1 && (
          <>
            <button
              className="nav-arrow left"
              onClick={prevSlide}
              aria-label="Anterior"
            >
              ‹
            </button>

            <button
              className="nav-arrow right"
              onClick={nextSlide}
              aria-label="Siguiente"
            >
              ›
            </button>
          </>
        )}

      </div>
    </section>
  );
}

export default Hero;
