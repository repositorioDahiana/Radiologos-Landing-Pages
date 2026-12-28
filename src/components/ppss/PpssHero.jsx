import { useEffect, useState } from "react";
import heroBg from "../../assets/images/PPSS.webp";

import controlIcon from "../../assets/Iconos/control.png";
import comunidadIcon from "../../assets/Iconos/participacion.png";
import capacitacionIcon from "../../assets/Iconos/formacion.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_BANNER = {
  titulo: "Política de Participación",
  titulo_resaltado: "Social en Salud",
  descripcion:
    "Conoce los ejes de nuestra Política Pública de Salud y Seguridad Social. Trabajamos para fortalecer la participación ciudadana, el control social y la rendición de cuentas en el sector salud.",
  imagen_url: heroBg,
};

const DEFAULT_CARDS = [
  {
    id: "default-1",
    titulo: "Control Social",
    descripcion: "Vigilancia ciudadana",
    icono_url: controlIcon,
  },
  {
    id: "default-2",
    titulo: "Participación Comunitaria",
    descripcion: "Espacios de diálogo",
    icono_url: comunidadIcon,
  },
  {
    id: "default-3",
    titulo: "Capacitación",
    descripcion: "Formación continua",
    icono_url: capacitacionIcon,
  },
];

function PpssHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(DEFAULT_BANNER);
  const [cards, setCards] = useState(DEFAULT_CARDS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(DEFAULT_BANNER);
      setCards(DEFAULT_CARDS);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchHeroData() {
      setLoading(true);
      try {
        const [bannersRes, buttonsRes] = await Promise.all([
          fetch(`${API_URL}/organizaciones/${organizacionId}/ppss-banners`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }),
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/ppss-banner-buttons`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
        ]);

        if (!bannersRes.ok) {
          throw new Error(`Error HTTP banners PPSS: ${bannersRes.status}`);
        }
        if (!buttonsRes.ok) {
          throw new Error(`Error HTTP botones PPSS: ${buttonsRes.status}`);
        }

        const bannersJson = await bannersRes.json();
        const buttonsJson = await buttonsRes.json();

        const firstBanner = Array.isArray(bannersJson?.data)
          ? bannersJson.data[0]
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
          setCards(listButtons);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando el hero de PPSS:", error);
          setBanner(DEFAULT_BANNER);
          setCards(DEFAULT_CARDS);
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
      className={`ppss-hero ${loading ? "ppss-hero--loading" : ""}`}
      style={{ backgroundImage: `url(${banner.imagen_url})` }}
    >
      {/* Overlay */}
      <div className="ppss-hero__overlay"></div>

      <div className="ppss-hero__container">
        <div className="ppss-hero__content">
          <h1 className="ppss-hero__title">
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

          <p className="ppss-hero__description">{banner.descripcion}</p>

          {/* CARDS */}
          <div className="ppss-hero__cards">
            {cards.map((item, index) => {
              const iconSrc = item.icono_url || DEFAULT_CARDS[index]?.icono_url;

              return (
                <div className="ppss-hero__card" key={item.id ?? index}>
                  {iconSrc ? (
                    <div className="ppss-hero__card-icon">
                      <img src={iconSrc} alt={item.titulo || "Eje PPSS"} />
                    </div>
                  ) : null}

                  <div className="ppss-hero__card-content">
                    <h3>{item.titulo}</h3>
                    {item.descripcion ? <p>{item.descripcion}</p> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PpssHero;