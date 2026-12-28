import { useEffect, useState } from "react";
import heroBg from "../../assets/images/DerechosDeberes.webp";

import derechosIcon from "../../assets/Iconos/derechos.png";
import deberesIcon from "../../assets/Iconos/deberes.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_BANNER = {
  titulo: "Derechos y",
  titulo_resaltado: "Deberes",
  descripcion:
    "Conoce los derechos que te corresponden como paciente y los deberes que debes cumplir en nuestra institución.",
  imagen_url: heroBg,
};

function PatientRightsHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(DEFAULT_BANNER);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(DEFAULT_BANNER);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchBanner() {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_URL}/organizaciones/${organizacionId}/derdeb-banners`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );

        if (!res.ok) {
          throw new Error(`Error HTTP ${res.status}`);
        }

        const json = await res.json();
        const firstBanner = Array.isArray(json?.data) ? json.data[0] : null;

        if (firstBanner) {
          setBanner({
            titulo: firstBanner.titulo ?? DEFAULT_BANNER.titulo,
            titulo_resaltado: firstBanner.titulo_resaltado ?? "",
            descripcion: firstBanner.descripcion ?? DEFAULT_BANNER.descripcion,
            imagen_url: firstBanner.imagen_url || heroBg,
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando el banner de derechos y deberes:", error);
          setBanner(DEFAULT_BANNER);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBanner();

    return () => controller.abort();
  }, [organizacionId]);

  return (
    <section
      className={`patient-hero ${loading ? "patient-hero--loading" : ""}`}
      style={{ backgroundImage: `url(${banner.imagen_url})` }}
    >
      {/* Overlay */}
      <div className="patient-hero__overlay"></div>

      <div className="patient-hero__container">
        <div className="patient-hero__content">
          <h1 className="patient-hero__title">
            {banner.titulo}
            {banner.titulo_resaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">{banner.titulo_resaltado}</span>
              </>
            ) : null}
          </h1>

          <p className="patient-hero__description">{banner.descripcion}</p>

          {/* STATS */}
          <div className="patient-hero__stats">
            {/* DERECHOS */}
            <a href="#derechos" className="patient-hero__stat">
              <img src={derechosIcon} alt="Derechos" />

              <span className="patient-hero__number">14</span>

              <div className="patient-hero__text">
                <span className="patient-hero__cards">Derechos</span>
                <span className="patient-hero__desc">Garantizados por ley</span>
              </div>
            </a>

            {/* DEBERES */}
            <a href="#deberes" className="patient-hero__stat">
              <img src={deberesIcon} alt="Deberes" />

              <span className="patient-hero__number">9</span>

              <div className="patient-hero__text">
                <span className="patient-hero__cards">Deberes</span>
                <span className="patient-hero__desc">Como usuario del sistema</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PatientRightsHero;