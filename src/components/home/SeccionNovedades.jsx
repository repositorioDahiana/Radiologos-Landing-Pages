
import { useRef, useEffect, useState, useMemo } from "react";

// ==========================================
// CONFIGURACIÓN API LARAVEL
// ==========================================
const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;
const SESION = 5;

function NewsCarousel() {
  const carouselRef = useRef(null);

  const [newsItems, setNewsItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // ENCABEZADO - SESIÓN 5
  // ==========================================
  const [homeSesion, setHomeSesion] = useState({
    titulo: "Nuestras",
    titulo_resaltado: "Novedades",
    descripcion:
      "Conoce nuestros últimos avisos, campañas y actualizaciones médicas. Haz clic en cualquier imagen para verla en tamaño completo.",
  });

  // ==========================================
  // CONSUMIR ENCABEZADO DESDE LARAVEL
  // ==========================================
  useEffect(() => {
    const controller = new AbortController();

    const obtenerHomeSesion = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL");
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/${SESION}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar la sesión 5");
        }

        const result = await response.json();

        if (result.success && result.data) {
          setHomeSesion({
            titulo: result.data.titulo || "",
            titulo_resaltado: result.data.titulo_resaltado || "",
            descripcion: result.data.descripcion || "",
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando encabezado de novedades:", error);
        }
      }
    };

    obtenerHomeSesion();

    return () => controller.abort();
  }, []);

  // ==========================================
  // CONSUMIR NOVEDADES DESDE LARAVEL
  // ==========================================
  useEffect(() => {
    const controller = new AbortController();

    const obtenerNovedades = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL");
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/novedades`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar las novedades");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const novedadesLaravel = result.data
            .map((item) => ({
              id: item.id,
              image: item.imagen_url,
              alt: `Novedad ${item.id}`,
            }))
            .filter((item) => Boolean(item.image));

          setNewsItems(novedadesLaravel);
        } else {
          setNewsItems([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando novedades:", error);
          setNewsItems([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    obtenerNovedades();

    return () => controller.abort();
  }, []);

  // ==========================================
  // DUPLICAR PARA CARRUSEL INFINITO
  // ==========================================
  const duplicatedNews = useMemo(
    () => [...newsItems, ...newsItems],
    [newsItems]
  );

  // ==========================================
  // ANIMACIÓN AUTOMÁTICA CONTINUA
  // ==========================================
  useEffect(() => {
    if (newsItems.length <= 1 || selectedItem) return;

    let animationFrameId;

    const scroll = () => {
      if (carouselRef.current && !selectedItem) {
        const carousel = carouselRef.current;

        carousel.scrollLeft += 1;

        if (carousel.scrollLeft >= carousel.scrollWidth / 2) {
          carousel.scrollLeft = 0;
        }
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [selectedItem, newsItems]);

  // ==========================================
  // CERRAR MODAL CON TECLA ESCAPE
  // ==========================================
  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  // ==========================================
  // FLECHA IZQUIERDA
  // ==========================================
  const scrollLeftBtn = () => {
    if (!carouselRef.current) return;

    const carousel = carouselRef.current;

    if (carousel.scrollLeft < 280) {
      carousel.scrollLeft += carousel.scrollWidth / 2;
    }

    carousel.scrollBy({
      left: -280,
      behavior: "smooth",
    });
  };

  // ==========================================
  // FLECHA DERECHA
  // ==========================================
  const scrollRightBtn = () => {
    if (!carouselRef.current) return;

    const carousel = carouselRef.current;

    if (carousel.scrollLeft >= carousel.scrollWidth / 2 - 280) {
      carousel.scrollLeft -= carousel.scrollWidth / 2;
    }

    carousel.scrollBy({
      left: 280,
      behavior: "smooth",
    });
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================
  return (
    <section className="news-section">
      <div className="news-section__container">

        {/* ENCABEZADO DINÁMICO - SESIÓN 5 */}
        <div className="news-section__header">
          <h2 className="news-section__title">
            {homeSesion.titulo}{" "}
            <span>{homeSesion.titulo_resaltado}</span>
          </h2>

          <p className="news-section__description">
            {homeSesion.descripcion}
          </p>

          <div className="news-section__line"></div>
        </div>

        {/* CARRUSEL */}
        <div className="news-section__carousel-box">

          {!loading && newsItems.length > 1 && (
            <button
              type="button"
              className="news-section__arrow news-section__arrow--prev"
              onClick={scrollLeftBtn}
              aria-label="Anterior"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}

          <div className="news-section__viewport" ref={carouselRef}>
            <div className="news-section__track">

              {loading ? (
                <p>Cargando novedades...</p>
              ) : newsItems.length > 0 ? (
                duplicatedNews.map((item, index) => (
                  <button
                    key={`${item.id}-${index}`}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="news-section__item"
                    aria-label={`Ver en grande: ${item.alt}`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="news-section__img"
                    />
                  </button>
                ))
              ) : (
                <p>No hay novedades disponibles.</p>
              )}

            </div>
          </div>

          {!loading && newsItems.length > 1 && (
            <button
              type="button"
              className="news-section__arrow news-section__arrow--next"
              onClick={scrollRightBtn}
              aria-label="Siguiente"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )}

        </div>
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div
          className="news-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.alt}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="news-modal__box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="news-modal__close"
              onClick={() => setSelectedItem(null)}
              aria-label="Cerrar imagen"
            >
              ✕
            </button>

            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="news-modal__img"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsCarousel;

