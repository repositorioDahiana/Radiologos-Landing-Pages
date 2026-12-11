
import { useState, useEffect } from "react";

import heroBg from "../../assets/images/PqrVoz.webp";

// ICONOS
import sedesIcon from "../../assets/Iconos/sedes.png";
import ciudadesIcon from "../../assets/Iconos/seguro.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

const DEFAULT_BANNER = {
  id: "default",
  titulo: "Nuestras",
  titulo_resaltado: "Sedes",
  descripcion:
    "Estamos presentes en tres ciudades del Eje Cafetero con la mejor tecnología en imágenes diagnósticas y atención humanizada.",
  imagen_fondo: heroBg,
};

function LocationsHero() {
  const [banners, setBanners] = useState([DEFAULT_BANNER]);
  const [bannerActual, setBannerActual] = useState(0);

  // CONSULTAR BANNERS DE LARAVEL
  useEffect(() => {
    const controller = new AbortController();

    const obtenerBanners = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/sede-banners`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No fue posible consultar los banners.");
        }

        const result = await response.json();

        if (
          result.success &&
          Array.isArray(result.data) &&
          result.data.length > 0
        ) {
          setBanners(result.data);
          setBannerActual(0);
        } else {
          setBanners([DEFAULT_BANNER]);
          setBannerActual(0);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error al cargar banners de sedes:", error);

          setBanners([DEFAULT_BANNER]);
          setBannerActual(0);
        }
      }
    };

    obtenerBanners();

    return () => controller.abort();
  }, []);

  // CAMBIAR AUTOMÁTICAMENTE DE BANNER
  useEffect(() => {
    if (banners.length <= 1) return;

    const intervalo = setInterval(() => {
      setBannerActual((actual) => (actual + 1) % banners.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, [banners]);

  const banner = banners[bannerActual] || DEFAULT_BANNER;

  return (
    <section
      className="locations-hero"
      style={{
        backgroundImage: `url("${banner.imagen_fondo || heroBg}")`,
      }}
    >
      {/* OVERLAY */}
      <div className="locations-hero__overlay"></div>

      <div className="locations-hero__container">
        <div className="locations-hero__content" key={banner.id}>

          {/* TÍTULO */}
          <h1 className="locations-hero__title">
            {banner.titulo}{" "}
            {banner.titulo_resaltado && (
              <span className="text-gradient-blue">
                {banner.titulo_resaltado}
              </span>
            )}
          </h1>

          {/* DESCRIPCIÓN */}
          <p className="locations-hero__description">
            {banner.descripcion}
          </p>

          {/* ESTADÍSTICAS */}
          <div className="locations-hero__stats">

            {/* CARD 1 */}
            <div className="locations-hero__stat">
              <img
                src={sedesIcon}
                alt="Sedes"
              />

              <div className="locations-hero__text">
                <span className="locations-hero__label">
                  11 Sedes
                </span>

                <span className="locations-hero__desc">
                  Cobertura regional
                </span>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="locations-hero__stat">
              <img
                src={ciudadesIcon}
                alt="Ciudades"
              />

              <div className="locations-hero__text">
                <span className="locations-hero__label">
                  3 Ciudades
                </span>

                <span className="locations-hero__desc">
                  Presencia estratégica
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default LocationsHero;
