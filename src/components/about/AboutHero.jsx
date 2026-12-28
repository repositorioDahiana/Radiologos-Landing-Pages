import { useEffect, useState } from "react";
import historiaBg from "../../assets/images/QuienesSomos.webp";

import sedesIcon from "../../assets/Iconos/sedes.png";
import isoIcon from "../../assets/Iconos/icontec.png";
import pacientesIcon from "../../assets/Iconos/paciente1.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_BANNER = {
  badge: "Desde 1980 al servicio de la salud",
  titulo: "Quiénes",
  titulo_resaltado: "Somos",
  descripcion:
    "Somos una institución líder con más de 46 años de experiencia en el sector salud. Transformamos la tecnología avanzada en diagnósticos confiables de alta complejidad, medicina nuclear y laboratorio clínico, ofreciendo información clara y oportuna para el cuidado de tu salud.",
  imagen_fondo_url: historiaBg,
};

const DEFAULT_STATS = [
  {
    id: "default-1",
    titulo: "+11 sedes",
    subtitulo: "en Colombia",
    icono: sedesIcon,
  },
  {
    id: "default-2",
    titulo: "ISO 9001",
    subtitulo: "Certificados",
    icono: isoIcon,
  },
  {
    id: "default-3",
    titulo: "+500K",
    subtitulo: "Pacientes",
    icono: pacientesIcon,
  },
];

function AboutHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(DEFAULT_BANNER);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(DEFAULT_BANNER);
      setStats(DEFAULT_STATS);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const bannerUrl = `${API_URL}/about-banner/${organizacionId}`;
    const buttonsUrl = `${API_URL}/organizaciones/${organizacionId}/about-banner-buttons`;

    async function fetchAboutHero() {
      setLoading(true);

      try {
        const bannerRes = await fetch(bannerUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (bannerRes.ok) {
          const bannerJson = await bannerRes.json();
          const list = bannerJson?.banners ?? bannerJson?.data ?? [];
          const firstBanner = Array.isArray(list) ? list[0] : null;

          if (firstBanner) {
            setBanner({
              badge:
                firstBanner.badge ??
                firstBanner.etiqueta ??
                firstBanner.subtitulo_superior ??
                firstBanner.subtitulo ??
                DEFAULT_BANNER.badge,
              titulo: firstBanner.titulo ?? DEFAULT_BANNER.titulo,
              titulo_resaltado: firstBanner.titulo_resaltado ?? "",
              descripcion: firstBanner.descripcion ?? DEFAULT_BANNER.descripcion,
              imagen_fondo_url:
                firstBanner.imagen_fondo_url ??
                firstBanner.imagen_url ??
                historiaBg,
            });
          }
        } else {
          console.error(
            `Error HTTP about-banner (${bannerRes.status}):`,
            bannerUrl
          );
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-banner:", error);
        }
      }

      try {
        const buttonsRes = await fetch(buttonsUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (buttonsRes.ok) {
          const buttonsJson = await buttonsRes.json();
          const list = buttonsJson?.botones ?? buttonsJson?.data ?? [];

          if (Array.isArray(list) && list.length > 0) {
            setStats(list);
          }
        } else {
          console.error(
            `Error HTTP about-banner-buttons (${buttonsRes.status}):`,
            buttonsUrl
          );
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-banner-buttons:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAboutHero();

    return () => controller.abort();
  }, [organizacionId]);

  const backgroundImage = banner?.imagen_fondo_url || historiaBg;
  const badge = banner?.badge ?? "";
  const titulo = banner?.titulo ?? "";
  const tituloResaltado = banner?.titulo_resaltado ?? "";
  const descripcion = banner?.descripcion ?? "";

  return (
    <section
      className={`about-hero ${loading ? "about-hero--loading" : ""}`}
      style={{ backgroundImage: `url(${backgroundImage})` }}
      aria-busy={loading}
    >
      <div className="about-hero__overlay"></div>

      <div className="about-hero__container">
        {/* CONTENIDO */}
        <div className="about-hero__content">
          {badge ? <span className="about-hero__badge">{badge}</span> : null}

          {(titulo || tituloResaltado) && (
            <h1 className="about-hero__title">
              {titulo}
              {tituloResaltado ? (
                <>
                  {" "}
                  <span className="text-gradient-blue">
                    {tituloResaltado}
                  </span>
                </>
              ) : null}
            </h1>
          )}

          {descripcion ? (
            <p className="about-hero__description">{descripcion}</p>
          ) : null}
        </div>

        {/* STATS */}
        <div className="about-hero__stats">
          {stats.map((item, index) => {
            const iconSrc = item?.icono || DEFAULT_STATS[index]?.icono;

            return (
              <article
                className="about-hero__statCard"
                key={item?.id ?? index}
              >
                {iconSrc ? (
                  <img
                    src={iconSrc}
                    alt={item?.titulo ?? ""}
                    className="about-hero__statIcon"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const fallback = DEFAULT_STATS[index]?.icono;
                      if (fallback && e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                  />
                ) : null}

                <div className="about-hero__statText">
                  {item?.titulo ? <strong>{item.titulo}</strong> : null}
                  {item?.subtitulo ? <span>{item.subtitulo}</span> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutHero;