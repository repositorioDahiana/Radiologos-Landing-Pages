import { useState, useEffect } from "react";

import especialistasHero from "../../assets/images/Especialistas.webp";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

const DEFAULT_BANNER = {
  id: "default",
  titulo: "Nuestro Equipo de",
  titulo_resaltado: "Especialistas",
  descripcion:
    "Un equipo de médicos radiólogos y especialistas con más de 46 años de experiencia combinada, comprometidos con diagnósticos precisos y atención humanizada.",
  imagen_fondo_url: especialistasHero,
};

function SpecialistsHero() {
  const [banners, setBanners] = useState([DEFAULT_BANNER]);
  const [bannerActual, setBannerActual] = useState(0);

  // Consultar banners de Laravel
  useEffect(() => {
    const controller = new AbortController();

    const obtenerBanners = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/especialista-banner`,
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
          console.error("Error al cargar banners de especialistas:", error);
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
      className="specialists-hero"
      style={{
        backgroundImage: `url("${banner.imagen_fondo_url || especialistasHero}")`,
      }}
    >
      <div className="specialists-hero__overlay"></div>

      <div className="specialists-hero__container">
        <div className="specialists-hero__content" key={banner.id}>
          <h1 className="specialists-hero__title">
            {banner.titulo}{" "}
            {banner.titulo_resaltado && (
              <span className="text-gradient-blue">
                {banner.titulo_resaltado}
              </span>
            )}
          </h1>

          <p className="specialists-hero__description">
            {banner.descripcion}
          </p>

          <div className="specialists-hero__actions">
            <a href="#equipo" className="btn-base btn-primary-blue">
              Ver Especialistas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SpecialistsHero;