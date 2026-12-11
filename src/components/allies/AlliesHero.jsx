
import { useState, useEffect } from "react";

import heroBg from "../../assets/images/Aliados.webp";

import aliadosIcon from "../../assets/Iconos/aliados.png";
import tramitesIcon from "../../assets/Iconos/agil.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

const DEFAULT_BANNER = {
  id: "default",
  titulo: "Nuestros",
  titulo_resaltado: "Aliados",
  descripcion:
    "Accede a servicios diagnósticos especializados con el respaldo de tus pólizas, medicinas prepagadas o convenios empresariales. Cuidamos de ti bajo las condiciones y coberturas de tu entidad de salud.",
  imagen_url: heroBg,
};

function AlliesHero() {
  const [banners, setBanners] = useState([DEFAULT_BANNER]);
  const [bannerActual, setBannerActual] = useState(0);

  // Consultar banners de Laravel
  useEffect(() => {
    const controller = new AbortController();

    const obtenerBanners = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/convenio-banners`,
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
          console.error("Error al cargar banners de convenios:", error);

          setBanners([DEFAULT_BANNER]);
          setBannerActual(0);
        }
      }
    };

    obtenerBanners();

    return () => controller.abort();
  }, []);

  // Cambiar automáticamente de banner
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
      className="allies-hero"
      style={{
        backgroundImage: `url("${banner.imagen_url || heroBg}")`,
      }}
    >
      {/* OVERLAY */}
      <div className="allies-hero__overlay"></div>

      <div className="allies-hero__container">
        <div className="allies-hero__content" key={banner.id}>
          <h1 className="allies-hero__title">
            {banner.titulo}{" "}
            {banner.titulo_resaltado && (
              <span className="text-gradient-blue">
                {banner.titulo_resaltado}
              </span>
            )}
          </h1>

          <p className="allies-hero__description">
            {banner.descripcion}
          </p>

          {/* STATS */}
          <div className="allies-hero__stats">

            {/* CARD 1 */}
            <div className="allies-hero__stat">
              <img
                src={aliadosIcon}
                alt="Aliados"
              />

              <div className="allies-hero__text">
                <span className="allies-hero__label">
                  100+ Aliados
                </span>

                <span className="allies-hero__desc">
                  Entidades nacionales
                </span>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="allies-hero__stat">
              <img
                src={tramitesIcon}
                alt="Trámites ágiles"
              />

              <div className="allies-hero__text">
                <span className="allies-hero__label">
                  Trámites Ágiles
                </span>

                <span className="allies-hero__desc">
                  Gestión directa
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default AlliesHero;
