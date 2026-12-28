import { useEffect, useState } from "react";
import heroBg from "../../assets/images/Peticiones.webp";
import tiempoIcon from "../../assets/Iconos/respuesta.png";
import privacidadIcon from "../../assets/Iconos/privacidad.png";
import soporteIcon from "../../assets/Iconos/24-7.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_BANNER = {
  titulo: "Peticiones, Quejas,",
  titulo_resaltado: "Reclamos y Sugerencias",
  descripcion:
    "Tu opinión nos importa. Cuéntanos tu experiencia y te responderemos en el menor tiempo posible. Estamos comprometidos con mejorar cada día.",
  imagen_url: heroBg,
};

const DEFAULT_BUTTONS = [
  {
    id: "default-1",
    titulo: "Respuesta en 15 días",
    descripcion: "Término legal establecido",
    icono_url: tiempoIcon,
    url: null,
  },
  {
    id: "default-2",
    titulo: "Confidencialidad total",
    descripcion: "Protección de datos garantizada",
    icono_url: privacidadIcon,
    url: null,
  },
  {
    id: "default-3",
    titulo: "Canal disponible 24/7",
    descripcion: "Envía tu PQRS cuando lo necesites",
    icono_url: soporteIcon,
    url: null,
  },
];

function PQRSHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(DEFAULT_BANNER);
  const [botones, setBotones] = useState(DEFAULT_BUTTONS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(DEFAULT_BANNER);
      setBotones(DEFAULT_BUTTONS);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchHeroData() {
      setLoading(true);
      try {
        const [bannerRes, buttonsRes] = await Promise.all([
          fetch(`${API_URL}/organizaciones/${organizacionId}/pqrs-banner`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }),
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/pqrs-banner-buttons`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
        ]);

        if (!bannerRes.ok) {
          throw new Error(`Error HTTP banner PQRS: ${bannerRes.status}`);
        }
        if (!buttonsRes.ok) {
          throw new Error(`Error HTTP botones PQRS: ${buttonsRes.status}`);
        }

        const bannerJson = await bannerRes.json();
        const buttonsJson = await buttonsRes.json();

        const firstBanner = Array.isArray(bannerJson?.data)
          ? bannerJson.data[0]
          : null;
        const listButtons = Array.isArray(buttonsJson?.data)
          ? buttonsJson.data
          : [];

        if (firstBanner) {
          setBanner({
            titulo: firstBanner.titulo ?? DEFAULT_BANNER.titulo,
            titulo_resaltado: firstBanner.titulo_resaltado ?? "",
            descripcion: firstBanner.descripcion ?? DEFAULT_BANNER.descripcion,
            imagen_url: firstBanner.imagen_url || heroBg,
          });
        }

        if (listButtons.length > 0) {
          setBotones(listButtons);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando el hero de PQRS:", error);
          setBanner(DEFAULT_BANNER);
          setBotones(DEFAULT_BUTTONS);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchHeroData();

    return () => controller.abort();
  }, [organizacionId]);

  return (
    <section
      className={`pqrs-hero ${loading ? "pqrs-hero--loading" : ""}`}
      style={{ backgroundImage: `url(${banner.imagen_url})` }}
    >
      {/* OVERLAY */}
      <div className="pqrs-hero__overlay"></div>

      <div className="pqrs-hero__container">
        <div className="pqrs-hero__content">
          <h1 className="pqrs-hero__title">
            {banner.titulo}
            {banner.titulo_resaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">
                  {banner.titulo_resaltado}
                </span>
              </>
            ) : null}
          </h1>

          <p className="pqrs-hero__description">{banner.descripcion}</p>

          {/* STATS / BOTONES */}
          <div className="pqrs-hero__stats">
            {botones.map((item, index) => {
              const titulo =
                item.titulo ?? item.texto ?? item.label ?? "Opción PQRS";
              const descripcion =
                item.descripcion ?? item.subtitulo ?? item.desc ?? "";
              const icono = item.icono_url || DEFAULT_BUTTONS[index]?.icono_url;
              const href = item.url ?? item.href ?? item.enlace ?? null;

              const content = (
                <>
                  {icono ? <img src={icono} alt={titulo} /> : null}

                  <div className="pqrs-hero__text">
                    <span className="pqrs-hero__label">{titulo}</span>
                    {descripcion ? (
                      <span className="pqrs-hero__desc">{descripcion}</span>
                    ) : null}
                  </div>
                </>
              );

              if (href) {
                return (
                  <a
                    key={item.id ?? index}
                    href={href}
                    className="pqrs-hero__stat"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={item.id ?? index} className="pqrs-hero__stat">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PQRSHero;