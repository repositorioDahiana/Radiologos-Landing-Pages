import { useEffect, useState } from "react";
import heroBg from "../../assets/images/Seguridad.webp";
import integralIcon from "../../assets/Iconos/atencionintegral.png";
import seguridadIcon from "../../assets/Iconos/seguridad.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_BANNER = {
  titulo: "Políticas de",
  titulo_resaltado: "Seguridad del Paciente",
  descripcion:
    "Nuestra política institucional garantiza una atención segura, humana y de calidad para todos nuestros pacientes y usuarios.",
  imagen_url: heroBg,
};

function PatientSecurityHero({ organizacionId = 1 }) {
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
          `${API_URL}/organizaciones/${organizacionId}/politica-banner`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );

        if (!res.ok) {
          throw new Error(`Error HTTP ${res.status}`);
        }

        const json = await res.json();
        const firstBanner = Array.isArray(json?.banners)
          ? json.banners[0]
          : null;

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
          console.error(
            "Error cargando el banner de políticas de seguridad:",
            error
          );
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
      className={`patient-security-hero ${
        loading ? "patient-security-hero--loading" : ""
      }`}
      style={{ backgroundImage: `url(${banner.imagen_url})` }}
    >
      {/* OVERLAY */}
      <div className="patient-security-hero__overlay"></div>

      <div className="patient-security-hero__container">
        <div className="patient-security-hero__content">
          <h1 className="patient-security-hero__title">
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

          <p className="patient-security-hero__description">
            {banner.descripcion}
          </p>

          {/* STATS */}
          <div className="patient-security-hero__stats">
            <a
              href="#humanizacion-servicio"
              className="patient-security-hero__stat"
            >
              <img src={integralIcon} alt="Atención Integral" />

              <div>
                <span className="patient-security-hero__label">
                  Atención Integral
                </span>

                <span className="patient-security-hero__desc">
                  Enfoque en el usuario
                </span>
              </div>
            </a>

            <a
              href="#cultura-seguridad"
              className="patient-security-hero__stat"
            >
              <img src={seguridadIcon} alt="Cultura de Seguridad" />

              <div>
                <span className="patient-security-hero__label">
                  Cultura de Seguridad
                </span>

                <span className="patient-security-hero__desc">
                  Justa, educada y no punitiva
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PatientSecurityHero;