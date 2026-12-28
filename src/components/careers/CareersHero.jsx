import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");
const ROTATION_INTERVAL_MS = 5000;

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

function parseImagePaths(imagenFondo) {
  if (!imagenFondo) return [];

  if (Array.isArray(imagenFondo)) {
    return imagenFondo;
  }

  if (typeof imagenFondo === "string") {
    const trimmed = imagenFondo.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed : [trimmed];
      } catch {
        return [trimmed];
      }
    }
    return [trimmed];
  }

  return [];
}

function extractImagesFromBanners(banners) {
  if (!Array.isArray(banners)) return [];

  const urls = [];
  for (const item of banners) {
    const paths = parseImagePaths(item?.imagen_fondo);
    for (const p of paths) {
      const resolved = resolveStorageUrl(p);
      if (resolved && !urls.includes(resolved)) {
        urls.push(resolved);
      }
    }
  }
  return urls;
}

function CareersHero({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(null);
  const [backgroundImages, setBackgroundImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(null);
      setBackgroundImages([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const url = `${API_URL}/organizaciones/${organizacionId}/trabajo-banner`;

    async function fetchBanner() {
      setLoading(true);
      setCurrentImageIndex(0);

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          if (res.status !== 404) {
            console.error(`Error HTTP trabajo-banner (${res.status}):`, url);
          }
          setBanner(null);
          setBackgroundImages([]);
          return;
        }

        const json = await res.json();

        // Compatibilidad con { banners: [...] } y con el formato anterior { banner: {...} }
        const list = Array.isArray(json?.banners)
          ? json.banners
          : json?.banner
          ? [json.banner]
          : [];

        const primaryBanner = list[0] ?? null;
        const images = extractImagesFromBanners(list);

        setBanner(primaryBanner);
        setBackgroundImages(images);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en trabajo-banner:", error);
          setBanner(null);
          setBackgroundImages([]);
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

  useEffect(() => {
    if (backgroundImages.length <= 1) {
      setCurrentImageIndex(0);
      return;
    }

    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, ROTATION_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [backgroundImages]);

  if (!loading && !banner && backgroundImages.length === 0) {
    return null;
  }

  const titulo = cleanPlainText(banner?.titulo);
  const tituloResaltado = cleanPlainText(banner?.titulo_resaltado);
  const descripcion = cleanPlainText(banner?.descripcion);
  const activeIndex =
    backgroundImages.length > 0
      ? currentImageIndex % backgroundImages.length
      : 0;

  return (
    <section
      className={`careers-hero ${loading ? "careers-hero--loading" : ""}`}
      aria-busy={loading}
    >
      {/* Carrusel de fondo */}
      {backgroundImages.map((img, index) => (
        <div
          key={`${index}-${img}`}
          className={`careers-hero__bg ${
            index === activeIndex ? "active" : ""
          }`}
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      ))}

      {/* Overlay */}
      {backgroundImages.length > 0 ? (
        <div className="careers-hero__overlay"></div>
      ) : null}

      <div className="careers-hero__container">
        <div className="careers-hero__content">
          {(titulo || tituloResaltado) && (
            <h1 className="careers-hero__title">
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
            <p className="careers-hero__description">{descripcion}</p>
          ) : null}

          <div className="careers-hero__actions">
            <a href="#vacantes" className="btn-base btn-primary-blue">
              Ver Vacantes
            </a>

            <a
              href="#postular"
              className="btn-base btn-secondary-outline btn-cv"
            >
              Enviar Hoja de Vida
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareersHero;