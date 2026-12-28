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

function CompanyHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const url = `${API_URL}/empresa-banner/${organizacionId}`;

    async function fetchBanner() {
      setLoading(true);
      setImageFailed(false);

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          console.error(`Error HTTP empresa-banner (${res.status}):`, url);
          setBanner(null);
          return;
        }

        const json = await res.json();
        setBanner(json?.datos ?? null);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en empresa-banner:", error);
          setBanner(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBanner();

    return () => controller.abort();
  }, [organizacionId]);

  if (!loading && !banner) {
    return null;
  }

  const titulo = cleanPlainText(banner?.titulo);
  const tituloResaltado = cleanPlainText(banner?.titulo_resaltado);
  const descripcion = cleanPlainText(banner?.descripcion);
  const imagenUrl = banner?.imagen_fondo ?? "";

  return (
    <section
      className={`company-hero ${loading ? "company-hero--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="company-hero__container">
        {/* IZQUIERDA */}
        <div className="company-hero__content">
          {(titulo || tituloResaltado) && (
            <h1 className="company-hero__title">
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
            <p className="company-hero__description">{descripcion}</p>
          ) : null}

          <a href="/contacto" className="btn-base btn-primary-blue">
            Conócenos más
          </a>
        </div>

        {/* DERECHA */}
        {imagenUrl && !imageFailed ? (
          <div className="company-hero__image">
            <img
              src={imagenUrl}
              alt={titulo || tituloResaltado || "Nuestra empresa"}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default CompanyHero;