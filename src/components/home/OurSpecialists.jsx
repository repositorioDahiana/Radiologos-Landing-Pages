
import { useRef, useEffect, useState } from "react";

import doc1 from "../../assets/images/Doctor1.webp";
import doc2 from "../../assets/images/Doctor2.webp";
import doc3 from "../../assets/images/Doctor3.webp";
import doc4 from "../../assets/images/Doctor4.webp";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function OurSpecialists() {
    const specialistCarouselRef = useRef(null);
    const isScrollingRef = useRef(false);
    const isHoveredRef = useRef(false);

    const [specialistsData, setSpecialistsData] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==========================================
    // HOME SESION - SESION 3
    // ==========================================

    const [homeSesion, setHomeSesion] = useState({
        titulo: "Nuestros",
        titulo_resaltado: "Especialistas",
        descripcion:
            "Contamos con un equipo médico de primer nivel, altamente calificado y comprometido con brindarte un diagnóstico preciso y una atención con calidez humana.",
    });

    // ==========================================
    // ESPECIALISTAS LOCALES DE RESPALDO
    // ==========================================

    const fallbackSpecialists = [
        {
            id: 1,
            name: "Dr. Carlos Felipe Hurtado",
            specialty: "Médico Especialista en Radiología Intervencionista",
            experience: "Radiólogo Intervencionista",
            image: doc1,
        },
        {
            id: 2,
            name: "Dr. Juan Pablo Camacho Calderón",
            specialty: "Médico Especialista en Radiología Intervencionista",
            experience: "Radiólogo Intervencionista",
            image: doc2,
        },
        {
            id: 3,
            name: "Dra. Diana Cristina Ramírez Mesías",
            specialty: "Médica Especialista en Medicina Internista / Subespecialista en Cardiología",
            experience: "Especialista en Medicina Internista",
            image: doc3,
        },
        {
            id: 4,
            name: "Dr. Carlos Andres Montoya Hidalgo",
            specialty: "Médico Especialista en Radiología Intervencionista",
            experience: "Radiólogo Intervencionista",
            image: doc4,
        },
    ];

    // ==========================================
    // CONSUMIR HOME SESION DESDE LARAVEL
    // SESION 3
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const obtenerHomeSesion = async () => {
            try {
                const baseUrl = API_URL?.replace(/\/$/, "");

                if (!baseUrl) {
                    console.warn("No se ha configurado VITE_API_URL");
                    return;
                }

                const response = await fetch(
                    `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/3`,
                    {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Error al consultar Home Sesion 3");
                }

                const result = await response.json();

                console.log("HOME SESION 3:", result);

                if (result.success && result.data) {
                    setHomeSesion({
                        titulo: result.data.titulo || "Nuestros",
                        titulo_resaltado:
                            result.data.titulo_resaltado || "Especialistas",
                        descripcion:
                            result.data.descripcion ||
                            "Contamos con un equipo médico de primer nivel, altamente calificado y comprometido con brindarte un diagnóstico preciso y una atención con calidez humana.",
                    });
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(
                        "Error cargando Home Sesion 3:",
                        error
                    );
                }
            }
        };

        obtenerHomeSesion();

        return () => controller.abort();
    }, []);

    // ==========================================
    // CONSULTAR ESPECIALISTAS EN LARAVEL
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchSpecialists = async () => {
            try {
                const baseUrl = API_URL?.replace(/\/$/, "");

                if (!baseUrl) {
                    console.warn("No se ha configurado VITE_API_URL");
                    setSpecialistsData(fallbackSpecialists);
                    return;
                }

                const response = await fetch(
                    `${baseUrl}/organizaciones/${ORGANIZACION_ID}/especialistas`,
                    {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Error al consultar especialistas");
                }

                const result = await response.json();

                console.log("ESPECIALISTAS DE LARAVEL:", result);

                if (
                    result.success &&
                    Array.isArray(result.data) &&
                    result.data.length > 0
                ) {
                    const formattedSpecialists = result.data.map((item) => ({
                        id: item.id,
                        name: item.nombre,
                        specialty: item.especialidad || "",
                        experience:
                            item.categoria ||
                            item.especialidad ||
                            "Especialista",
                        image: item.fotografia || null,
                    }));

                    // Se muestran TODOS los registros de Laravel
                    setSpecialistsData(formattedSpecialists);
                } else {
                    setSpecialistsData(fallbackSpecialists);
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Error cargando especialistas:", error);
                    setSpecialistsData(fallbackSpecialists);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchSpecialists();

        return () => controller.abort();
    }, []);

    // ==========================================
    // DUPLICAR ESPECIALISTAS PARA EL CARRUSEL
    // ==========================================

    const duplicatedSpecialists = [
        ...specialistsData,
        ...specialistsData,
    ];

    // ==========================================
    // DESPLAZAMIENTO AUTOMATICO DEL CARRUSEL
    // ==========================================

    useEffect(() => {
        const container = specialistCarouselRef.current;

        if (!container || loading || specialistsData.length === 0) {
            return;
        }

        let animationFrameId;

        const autoScroll = () => {
            if (!isScrollingRef.current && !isHoveredRef.current) {
                const jumpDistance = container.scrollWidth / 2;

                if (jumpDistance > 0) {
                    container.scrollLeft += 1;

                    if (container.scrollLeft >= jumpDistance) {
                        container.scrollLeft = 0;
                    }
                }
            }

            animationFrameId = requestAnimationFrame(autoScroll);
        };

        animationFrameId = requestAnimationFrame(autoScroll);

        return () => cancelAnimationFrame(animationFrameId);
    }, [loading, specialistsData]);

    // ==========================================
    // NAVEGACION MANUAL
    // ==========================================

    const handleScroll = (direction) => {
        const container = specialistCarouselRef.current;

        if (!container || loading) return;

        isScrollingRef.current = true;

        const jumpDistance = container.scrollWidth / 2;
        const scrollAmount = 340;

        if (direction === "left") {
            if (container.scrollLeft <= 10) {
                container.scrollLeft = jumpDistance;
            }

            container.scrollBy({
                left: -scrollAmount,
                behavior: "smooth",
            });
        } else {
            if (
                container.scrollLeft >=
                jumpDistance - scrollAmount
            ) {
                container.scrollLeft -= jumpDistance;
            }

            container.scrollBy({
                left: scrollAmount,
                behavior: "smooth",
            });
        }

        setTimeout(() => {
            isScrollingRef.current = false;
        }, 600);
    };

    // ==========================================
    // SKELETONS DURANTE LA CARGA
    // ==========================================

    const SkeletonCards = () => (
        <>
            {[1, 2, 3, 4].map((item) => (
                <article
                    className="specialists__card specialists__skeleton"
                    key={item}
                >
                    <div className="specialists__image-box skeleton-image">
                        <div className="skeleton-shimmer"></div>
                    </div>

                    <div className="specialists__card-body">
                        <div className="skeleton-line skeleton-name"></div>

                        <div className="specialists__card-divider"></div>

                        <div className="skeleton-line skeleton-text"></div>

                        <div className="skeleton-line skeleton-text short"></div>
                    </div>
                </article>
            ))}
        </>
    );

    // ==========================================
    // VISTA
    // ==========================================

    return (
        <section className="specialists">
            <div className="specialists__container">

                {/* HEADER */}

                <div className="specialists__header">

                    <h2 className="specialists__title">
                        {homeSesion.titulo}{" "}
                        <span className="text-gradient-blue">
                            {homeSesion.titulo_resaltado}
                        </span>
                    </h2>

                    <p className="specialists__description">
                        {homeSesion.descripcion}
                    </p>

                    <div className="specialists__line section-line-blue"></div>

                </div>

                {/* CARRUSEL */}

                <div
                    className="specialists__carousel-container"
                    onMouseEnter={() => {
                        isHoveredRef.current = true;
                    }}
                    onMouseLeave={() => {
                        isHoveredRef.current = false;
                    }}
                >

                    {/* FLECHA IZQUIERDA */}

                    <button
                        className="specialist-nav-btn specialist-nav-btn--left"
                        onClick={() => handleScroll("left")}
                        aria-label="Anterior"
                        disabled={loading}
                    >
                        ‹
                    </button>

                    {/* CONTENEDOR DE TARJETAS */}

                    <div
                        className="specialists__carousel-wrapper"
                        ref={specialistCarouselRef}
                    >
                        <div className="specialists__carousel">

                            {loading ? (
                                <SkeletonCards />
                            ) : (
                                duplicatedSpecialists.map((doctor, index) => (
                                    <article
                                        key={`${doctor.id}-${index}`}
                                        className="specialists__card"
                                    >
                                        <div className="specialists__image-box">

                                            <img
                                                src={
                                                    doctor.image ||
                                                    fallbackSpecialists[
                                                        index % fallbackSpecialists.length
                                                    ].image
                                                }
                                                alt={doctor.name}
                                                className="specialists__img"
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src =
                                                        fallbackSpecialists[
                                                            index % fallbackSpecialists.length
                                                        ].image;
                                                }}
                                            />

                                            <div className="specialists__badge">
                                                {doctor.experience}
                                            </div>

                                        </div>

                                        <div className="specialists__card-body">

                                            <h3 className="specialists__card-name">
                                                {doctor.name}
                                            </h3>

                                            <div className="specialists__card-divider"></div>

                                            <p className="specialists__card-specialty">
                                                {doctor.specialty}
                                            </p>

                                        </div>
                                    </article>
                                ))
                            )}

                        </div>
                    </div>

                    {/* FLECHA DERECHA */}

                    <button
                        className="specialist-nav-btn specialist-nav-btn--right"
                        onClick={() => handleScroll("right")}
                        aria-label="Siguiente"
                        disabled={loading}
                    >
                        ›
                    </button>

                </div>

            </div>
        </section>
    );
}

export default OurSpecialists;
