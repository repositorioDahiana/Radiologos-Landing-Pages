import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");

function cleanPlainText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/<\/p>\s*<p[^>]*>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();
}

function resolveIconUrl(icono) {
  if (!icono || typeof icono !== "string") return "";
  const raw = icono.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.replace(/^\/+/, "");
  if (normalized.startsWith("storage/") || normalized.startsWith("contenido/")) {
    return BACKEND_ORIGIN ? `${BACKEND_ORIGIN}/${normalized}` : `/${normalized}`;
  }

  return BACKEND_ORIGIN
    ? `${BACKEND_ORIGIN}/storage/${normalized}`
    : `/storage/${normalized}`;
}

function CareersBenefits({ organizacionId = 1, sesion = 1 }) {
  const [headerData, setHeaderData] = useState(null);
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedIcons, setFailedIcons] = useState({});

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setHeaderData(null);
      setBenefits([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const sesionUrl = `${API_URL}/organizaciones/${organizacionId}/trabajo-sesion/${sesion}`;
    const beneficiosUrl = `${API_URL}/organizaciones/${organizacionId}/trabajo-beneficios`;

    async function fetchBenefitsData() {
      setLoading(true);
      setFailedIcons({});

      try {
        const res = await fetch(sesionUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          setHeaderData(json?.trabajo ?? null);
        } else if (res.status !== 404) {
          console.error(`Error HTTP trabajo-sesion (${res.status}):`, sesionUrl);
          setHeaderData(null);
        } else {
          setHeaderData(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en trabajo-sesion:", error);
          setHeaderData(null);
        }
      }

      try {
        const res = await fetch(beneficiosUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.beneficios) ? json.beneficios : [];
          setBenefits(list);
        } else {
          console.error(
            `Error HTTP trabajo-beneficios (${res.status}):`,
            beneficiosUrl
          );
          setBenefits([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en trabajo-beneficios:", error);
          setBenefits([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBenefitsData();

    return () => controller.abort();
  }, [organizacionId, sesion]);

  const titulo = cleanPlainText(headerData?.titulo);
  const tituloResaltado = cleanPlainText(headerData?.titulo_resaltado);
  const descripcion = cleanPlainText(headerData?.descripcion);

  if (!loading && !headerData && benefits.length === 0) {
    return null;
  }

  return (
    <section
      className={`careers-benefits ${loading ? "careers-benefits--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="careers-benefits__container">
        {/* HEADER */}
        <span className="careers-benefits__badge">¿Por qué elegirnos?</span>

        {(titulo || tituloResaltado) && (
          <h2 className="careers-benefits__title">
            {titulo}
            {tituloResaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">{tituloResaltado}</span>
              </>
            ) : null}
          </h2>
        )}

        {descripcion ? (
          <p className="careers-benefits__description">{descripcion}</p>
        ) : null}

        {/* GRID */}
        {benefits.length > 0 ? (
          <div className="careers-benefits__grid">
            {benefits.map((item, index) => {
              const key = item?.id ?? index;
              const cardTitle = cleanPlainText(item?.titulo);
              const cardDesc = cleanPlainText(item?.descripcion);
              const iconUrl = resolveIconUrl(item?.icono);
              const showIcon = Boolean(iconUrl) && !failedIcons[key];
              const isBlue = index % 2 === 0;

              return (
                <div
                  className={`benefit-card ${isBlue ? "benefit-card--blue" : ""}`}
                  key={key}
                >
                  <div className="benefit-card__header">
                    {showIcon ? (
                      <div className="benefit-card__icon">
                        <img
                          src={iconUrl}
                          alt={cardTitle || "Beneficio laboral"}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedIcons((prev) => ({
                              ...prev,
                              [key]: true,
                            }))
                          }
                        />
                      </div>
                    ) : null}
                    {cardTitle ? <h3>{cardTitle}</h3> : null}
                  </div>
                  {cardDesc ? <p>{cardDesc}</p> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default CareersBenefits;