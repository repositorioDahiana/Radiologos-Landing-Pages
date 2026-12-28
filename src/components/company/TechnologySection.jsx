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

function TechnologySection({ organizacionId = 1 }) {
  const [headerData, setHeaderData] = useState(null);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedIcons, setFailedIcons] = useState({});
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setHeaderData(null);
      setFeatures([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const techUrl = `${API_URL}/organizaciones/${organizacionId}/empresa-tecnologia`;
    const carsUrl = `${API_URL}/organizaciones/${organizacionId}/empresa-tecnologia-car`;

    async function fetchTechnologyData() {
      setLoading(true);
      setFailedIcons({});
      setImageFailed(false);

      try {
        const res = await fetch(techUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.tecnologias)
            ? json.tecnologias
            : Array.isArray(json?.data)
            ? json.data
            : [];
          setHeaderData(list[0] ?? null);
        } else {
          console.error(
            `Error HTTP empresa-tecnologia (${res.status}):`,
            techUrl
          );
          setHeaderData(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en empresa-tecnologia:", error);
          setHeaderData(null);
        }
      }

      try {
        const res = await fetch(carsUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.caracteristicas)
            ? json.caracteristicas
            : Array.isArray(json?.data)
            ? json.data
            : [];
          setFeatures(list);
        } else {
          console.error(
            `Error HTTP empresa-tecnologia-car (${res.status}):`,
            carsUrl
          );
          setFeatures([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en empresa-tecnologia-car:", error);
          setFeatures([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTechnologyData();

    return () => controller.abort();
  }, [organizacionId]);

  const titulo = cleanPlainText(headerData?.titulo);
  const tituloResaltado = cleanPlainText(headerData?.titulo_resaltado);
  const descripcion = cleanPlainText(headerData?.descripcion);
  const imagenUrl = headerData?.imagen ?? "";
  const showImage = Boolean(imagenUrl) && !imageFailed;

  if (!loading && !headerData && features.length === 0) {
    return null;
  }

  return (
    <section
      className={`technology ${loading ? "technology--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="technology__container">
        {/* HEADER */}
        {(titulo || tituloResaltado || descripcion) && (
          <div className="technology__header">
            {(titulo || tituloResaltado) && (
              <h2 className="technology__title">
                {titulo}
                {tituloResaltado ? (
                  <>
                    {" "}
                    <span className="text-gradient-blue">
                      {tituloResaltado}
                    </span>
                  </>
                ) : null}
              </h2>
            )}

            {descripcion ? (
              <p className="technology__description">{descripcion}</p>
            ) : null}
          </div>
        )}

        {/* CONTENT */}
        {(features.length > 0 || showImage) && (
          <div className="technology__content">
            {/* IZQUIERDA - CARDS */}
            {features.length > 0 ? (
              <div className="technology__list">
                {features.map((item, index) => {
                  const key = item?.id ?? index;
                  const cardTitle = cleanPlainText(item?.titulo);
                  const cardDesc = cleanPlainText(item?.descripcion);
                  const iconUrl = resolveIconUrl(item?.icono);
                  const showIcon = Boolean(iconUrl) && !failedIcons[key];

                  return (
                    <div className="tech-card" key={key}>
                      {showIcon ? (
                        <div className="tech-card__icon">
                          <img
                            src={iconUrl}
                            alt={cardTitle || "Tecnología"}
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

                      <div>
                        {cardTitle ? <h3>{cardTitle}</h3> : null}
                        {cardDesc ? <p>{cardDesc}</p> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* DERECHA - IMAGEN */}
            {showImage ? (
              <div className="technology__image">
                <img
                  src={imagenUrl}
                  alt={titulo || tituloResaltado || "Tecnología Médica"}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

export default TechnologySection;