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

function resolveStorageUrl(path) {
  if (typeof path !== "string") return "";
  const raw = path.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.replace(/^\/+/, "");
  if (
    normalized.startsWith("storage/") ||
    normalized.startsWith("contenido/")
  ) {
    return BACKEND_ORIGIN ? `${BACKEND_ORIGIN}/${normalized}` : `/${normalized}`;
  }

  return BACKEND_ORIGIN
    ? `${BACKEND_ORIGIN}/storage/${normalized}`
    : `/storage/${normalized}`;
}

function DataProtectionHero({ organizacionId = 1 }) {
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
    const url = `${API_URL}/organizaciones/${organizacionId}/proteccion-banner`;

    async function fetchBanner() {
      setLoading(true);
      setImageFailed(false);

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          setBanner(json?.banner ?? null);
        } else if (res.status !== 404) {
          console.error(`Error HTTP proteccion-banner (${res.status}):`, url);
          setBanner(null);
        } else {
          setBanner(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en proteccion-banner:", error);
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
  const bgUrl = resolveStorageUrl(banner?.imagen_fondo);
  const showBg = Boolean(bgUrl) && !imageFailed;

  return (
    <section
      className={`ppss-hero ${loading ? "ppss-hero--loading" : ""}`}
      style={showBg ? { backgroundImage: `url(${bgUrl})` } : undefined}
      aria-busy={loading}
    >
      {/* Verificación silenciosa de carga de imagen sin mutar el DOM */}
      {bgUrl && !imageFailed ? (
        <img
          src={bgUrl}
          alt=""
          aria-hidden="true"
          style={{ display: "none" }}
          onError={() => setImageFailed(true)}
        />
      ) : null}

      {/* Overlay que se desvanece suavemente hacia la derecha */}
      <div className="ppss-hero__overlay"></div>

      <div className="ppss-hero__container">
        <div className="ppss-hero__content">
          {(titulo || tituloResaltado) && (
            <h1 className="ppss-hero__title">
              {titulo}
              {tituloResaltado ? (
                <>
                  {" "}
                  <span className="text-gradient-blue">{tituloResaltado}</span>
                </>
              ) : null}
            </h1>
          )}

          {descripcion ? (
            <p className="ppss-hero__description">{descripcion}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default DataProtectionHero;