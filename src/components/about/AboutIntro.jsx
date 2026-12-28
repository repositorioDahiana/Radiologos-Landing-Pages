import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function AboutIntro({ organizacionId = 1 }) {
  const [quote, setQuote] = useState("");
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setQuote("");
      setStats([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const introUrl = `${API_URL}/organizaciones/${organizacionId}/about-intro`;
    const iconosUrl = `${API_URL}/organizaciones/${organizacionId}/about-iconos`;

    async function fetchAboutIntro() {
      setLoading(true);

      try {
        const introRes = await fetch(introUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (introRes.ok) {
          const introJson = await introRes.json();
          const descripcion = introJson?.intro?.descripcion;
          setQuote(typeof descripcion === "string" ? descripcion.trim() : "");
        } else if (introRes.status !== 404) {
          console.error(
            `Error HTTP about-intro (${introRes.status}):`,
            introUrl
          );
          setQuote("");
        } else {
          setQuote("");
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-intro:", error);
          setQuote("");
        }
      }

      try {
        const iconosRes = await fetch(iconosUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (iconosRes.ok) {
          const iconosJson = await iconosRes.json();
          const list = iconosJson?.iconos ?? iconosJson?.data ?? [];
          setStats(Array.isArray(list) ? list : []);
        } else {
          console.error(
            `Error HTTP about-iconos (${iconosRes.status}):`,
            iconosUrl
          );
          setStats([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-iconos:", error);
          setStats([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAboutIntro();

    return () => controller.abort();
  }, [organizacionId]);

  return (
    <section
      className={`about-intro ${loading ? "about-intro--loading" : ""}`}
      aria-busy={loading}
    >
      {/* FRASE */}
      {quote ? (
        <div className="about-intro__quote">
          <p>{quote}</p>
        </div>
      ) : null}

      {/* STATS */}
      {stats.length > 0 ? (
        <div className="about-intro__stats">
          {stats.map((item, index) => (
            <div className="about-intro__card" key={item?.id ?? index}>
              {item?.icono ? (
                <img
                  src={item.icono}
                  alt={item?.descripcion ?? item?.valor ?? ""}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.remove();
                  }}
                />
              ) : null}

              {item?.valor ? <h3>{item.valor}</h3> : null}
              {item?.descripcion ? <span>{item.descripcion}</span> : null}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default AboutIntro;