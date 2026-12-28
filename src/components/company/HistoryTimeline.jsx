import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function cleanPlainText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/<\/p>\s*<p[^>]*>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();
}

function HistoryTimeline({ organizacionId = 1 }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setItems([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const url = `${API_URL}/empresa-historia/${organizacionId}`;

    async function fetchHistory() {
      setLoading(true);
      setFailedImages({});

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          console.error(`Error HTTP empresa-historia (${res.status}):`, url);
          setItems([]);
          return;
        }

        const json = await res.json();
        const list = Array.isArray(json?.datos) ? json.datos : [];
        setItems(list);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en empresa-historia:", error);
          setItems([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchHistory();

    return () => controller.abort();
  }, [organizacionId]);

  if (!loading && items.length === 0) {
    return null;
  }

  return (
    <section
      className={`history ${loading ? "history--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="history__container">
        <h2 className="history__title">
          Reseña <span className="text-gradient-blue">Histórica</span>
        </h2>

        <div className="section-line-blue history__line"></div>

        {items.length > 0 ? (
          <div className="history__timeline">
            {items.map((item, index) => {
              const key = item?.id ?? index;
              const isReverse = index % 2 === 1;
              const year = cleanPlainText(item?.year);
              const titulo = cleanPlainText(item?.titulo);
              const descripcion = cleanPlainText(item?.descripcion);
              const imagenUrl = item?.imagen ?? "";
              const showImage = Boolean(imagenUrl) && !failedImages[key];

              return (
                <div
                  className={`history__item ${
                    isReverse ? "history__item--reverse" : ""
                  }`}
                  key={key}
                >
                  <div className="history__content">
                    {year ? <span className="history__year">{year}</span> : null}
                    {titulo ? <h3>{titulo}</h3> : null}
                    {descripcion ? <p>{descripcion}</p> : null}
                  </div>

                  {showImage ? (
                    <div className="history__image">
                      <img
                        src={imagenUrl}
                        alt={titulo || year || "Reseña histórica"}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [key]: true }))
                        }
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default HistoryTimeline;