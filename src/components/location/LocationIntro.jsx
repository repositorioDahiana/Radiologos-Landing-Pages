
import { useEffect, useState } from "react";

import Ubicacion1 from "../../assets/images/ImgSanRafael.webp";
import losRosalesImg from "../../assets/images/ImgRosales.webp";
import comfamiliarImg from "../../assets/images/UbicacionConfamiliar.webp";
import sanRafaelImg from "../../assets/images/ImgEseCentro.webp";
import centroMedicoImg from "../../assets/images/ImgCentroCorazon.webp";
import pinaresImg from "../../assets/images/ImgPlus.webp";
import ImgCentroMujer from "../../assets/images/ImgCentroMujer.webp";
import Ubicacion2 from "../../assets/images/UbicacionEseSanJuaquin.webp";
import centroCartagoImg from "../../assets/images/UbicacionCentroCartago.webp";
import mariscalCartagoImg from "../../assets/images/UbicacionMariscal.webp";
import ArmeniaImg from "../../assets/images/UbicacionArmenia.webp";


import ubicacionIcon from "../../assets/Iconos/ubicacion.png";
import relojIcon from "../../assets/Iconos/reloj.png";
import estudiosIcon from "../../assets/Iconos/especialidad6.png";

export const headquarters = [
  {
    id: 1,
    city: "Pereira",
    image: losRosalesImg,
    title: "Radiólogos Asociados Sede Clínica Los Rosales",
    address: "Carrera 9 No. 25-59 Torre C piso 1",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Clinica+Los+Rosales+Pereira",
    schedule1: "Ambulatorios (L-S): 7:00 a.m. – 6:00 p.m.",
    schedule2: "Hospitalarios: 24 x 7",
    featured: false,
    studies: [
      "Tomografía Simple y Contrastada",
      "Tomografía Multicorte",
      "Angiotomografía",
      "Fluoroscopia",
      "Rayos X",
      "Ecografías y Doppler",
      "Resonancias Simples y Contrastadas",
      "Procedimientos con Sedación",
    ],
  },
  {
    id: 2,
    city: "Pereira",
    image: comfamiliarImg,
    title: "Radiólogos Asociados Sede Clínica Comfamiliar",
    address: "Avenida Circunvalar No. 3-01 Torre B Piso 2",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Clinica+Comfamiliar+Pereira",
    schedule1: "L-V: 6:00 a.m. – 9:00 p.m.",
    schedule2: "S: 6:00 a.m. – 6:00 p.m.",
    featured: false,
    studies: [
      "Tomografía Simple y Contrastada",
      "Tomografía Multicorte",
      "Angiotomografía",
      "Rayos X",
      "Ecografías y Doppler",
      "Procedimientos con Sedación",
    ],
  },
  {
    id: 3,
    city: "Pereira",
    image: Ubicacion1,
    title: "Radiólogos Asociados Sede Clínica San Rafael Megacentro",
    address: "Carrera 19 No. 12-32 Primer piso",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Megacentro+Pinares+Pereira",
    schedule1: "Ambulatorios (L-S): 7:00 a.m. – 6:00 p.m.",
    schedule2: "Hospitalarios: 24 x 7",
    featured: true,
    studies: [
      "Tomografía Simple y Contrastada",
      "Tomografía Multicorte",
      "Rayos X",
      "Ecografías y Doppler",
      "Procedimientos con Sedación",
    ],
  },
  {
    id: 4,
    city: "Pereira",
    image: centroMedicoImg,
    title: "Radiólogos Asociados Sede Centro Médico para el Corazón",
    address: "Carrera 9 No. 25-25 Torre C Piso 4 Clínica Rosales",
    maps: "https://maps.google.com/?q=Carrera+9+25-25+Pereira",
    schedule1: "L-V: 6:00 a.m. – 4:00 p.m.",
    schedule2: "S: 7:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Consulta de Cardiología Adulto y Pediátrico",
      "Ecocardiograma Transtorácico",
      "Ecocardiograma Transesofágico",
      "Ecocardiograma de Estrés con Prueba de Esfuerzo",
      "Ecocardiograma con Estrés Farmacológico",
      "Prueba de Esfuerzo",
      "Monitoreo de Presión Arterial",
      "Test de Mesa Basculante",
      "Electrocardiograma",
    ],
  },
  {
    id: 5,
    city: "Pereira",
    image: pinaresImg,
    title: "Radiólogos Asociados Sede Megacentro Pinares",
    address: "Carrera 18 No. 12-75 Torre 2 Local 208",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Megacentro+Pinares+Pereira",
    schedule1: "L-V: 7:00 a.m. – 6:00 p.m.",
    schedule2: "S: 7:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Rayos X",
      "Ecografías y Doppler",
      "Mamografía 2D",
    ],
  },
  {
    id: 6,
    city: "Pereira",
    image: ImgCentroMujer,
    title: "Radiólogos Asociados Sede Centro Médico De La Mujer",
    address: "Carrera 9 No. 25-25 Torre C Piso 4 Clínica Rosales",
    maps: "https://maps.google.com/?q=Carrera+9+25-25+Pereira",
    schedule1: "L-V: 7:00 a.m. – 5:00 p.m.",
    schedule2: "S: 7:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Consulta de Ginecología, Urología y Medicina General",
      "Ecografías",
      "Mamografía 3D – Tomosíntesis",
      "Toma de Citología Vaginal",
      "Toma de Muestras de Laboratorio Clínico",
      "Procedimientos de Ginecología",
      "Terapia de Piso Pélvico",
    ],
  },
  {
    id: 7,
    city: "Pereira",
    image: Ubicacion2,
    title: "Radiólogos Asociados Sede ESE San Joaquín",
    address: "Carrera 26 No. 78-80 Barrio Cuba",
    maps: "https://maps.google.com/?q=Hospital+San+Joaquin+Cuba+Pereira",
    schedule1: "L-V: 8:00 a.m. – 5:00 p.m.",
    schedule2: "S: 8:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Rayos X",
      "Ecografías",
    ],
  },
  {
    id: 8,
    city: "Pereira",
    image: sanRafaelImg,
    title: "Radiólogos Asociados Sede ESE Salud del Centro",
    address: "Cra. 7 #40-40",
    maps: "https://maps.google.com/?q=Carrera+7+40-34+Pereira",
    schedule1: "L-V: 8:00 a.m. – 5:00 p.m.",
    schedule2: "S: 8:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Rayos X",
      "Ecografías",
    ],
  },
  {
    id: 9,
    city: "Cartago",
    image: centroCartagoImg,
    title: "Radiólogos Asociados Sede Cartago Centro",
    address: "Carrera 5 No. 7-88",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Cartago",
    schedule1: "L-J: 7:00 a.m. – 12:00 p.m. 1:00 p.m. – 4:00 p.m.",
    schedule2: "V: 7:00 a.m. – 12:00 p.m. 1:00 p.m. – 3:00 p.m.",
    schedule3: "S: 8:00 a.m. – 11:00 p.m.",
    featured: true,
    studies: [
      "Consulta de Cardiología Adulto y Pediátrico",
      "Ecocardiograma Transtorácico",
      "Ecocardiograma Holter",
      "Ecocardiograma de Estrés con Prueba de Esfuerzo",
      "Prueba de Esfuerzo",
      "Monitoreo de Presión Arterial",
      "Electrocardiograma",
    ],
  },
  {
    id: 10,
    city: "Cartago",
    image: mariscalCartagoImg,
    title: "Radiólogos Asociados Sede Mariscal",
    address: "Carrera 5 No. 8-55",
    maps: "https://maps.google.com/?q=Carrera+5+8-55+Cartago",
    schedule1: "L-V: 7:00 a.m. – 4:00 p.m.",
    schedule2: "S: 7:00 a.m. – 11:00 p.m.",
    featured: true,
    studies: [
      "Rayos X",
      "Ecografías y Doppler",
      "Tomografía Simple y Contrastada",
      "Mamografía",
    ],
  },
  {
    id: 11,
    city: "Armenia",
    image: ArmeniaImg,
    title: "Radiólogos Asociados Sede Armenia",
    address: "Carrera 12 1A norte-20 local 101-102",
    maps: "https://maps.google.com/?q=Radiologos+Asociados+Armenia",
    schedule1: "L-V: 7:00 a.m. – 4:00 p.m.",
    schedule2: "S: 7:00 a.m. – 12:00 p.m.",
    featured: true,
    studies: [
      "Rayos X",
      "Ecografías y Doppler",
    ],
  },
];

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

const FALLBACK_CITIES = [
  { id: 1, nombre: "Pereira", total_sedes: 8 },
  { id: 2, nombre: "Cartago", total_sedes: 2 },
  { id: 3, nombre: "Armenia", total_sedes: 1 },
];



const FALLBACK_HEADQUARTERS = [
  {
    id: 1,
    ciudad: { id: 1, nombre: "Pereira" },
    nombre: "Radiólogos Asociados Sede Clínica Los Rosales",
    direccion: "Carrera 9 No. 25-59 Torre C piso 1",
    imagen: losRosalesImg,
    horarios: [
      { dias: "Ambulatorios (L-S)", horario: "7:00 a. m. – 6:00 p. m." },
      { dias: "Hospitalarios", horario: "24 x 7" },
    ],
    servicios: [],
    map_link: "https://maps.google.com/?q=Radiologos+Asociados+Clinica+Los+Rosales+Pereira",
  },
  {
    id: 2,
    ciudad: { id: 1, nombre: "Pereira" },
    nombre: "Radiólogos Asociados Sede Clínica Comfamiliar",
    direccion: "Avenida Circunvalar No. 3-01 Torre B Piso 2",
    imagen: comfamiliarImg,
    horarios: [
      { dias: "L-V", horario: "6:00 a. m. – 9:00 p. m." },
      { dias: "Sábado", horario: "6:00 a. m. – 6:00 p. m." },
    ],
    servicios: [],
    map_link: "https://maps.google.com/?q=Radiologos+Asociados+Clinica+Comfamiliar+Pereira",
  },
  {
    id: 3,
    ciudad: { id: 1, nombre: "Pereira" },
    nombre: "Radiólogos Asociados Sede Clínica San Rafael Megacentro",
    direccion: "Carrera 19 No. 12-32 Primer piso",
    imagen: Ubicacion1,
    horarios: [
      { dias: "Ambulatorios (L-S)", horario: "7:00 a. m. – 6:00 p. m." },
      { dias: "Hospitalarios", horario: "24 x 7" },
    ],
    servicios: [],
    map_link: "https://maps.google.com/?q=Radiologos+Asociados+Megacentro+Pinares+Pereira",
  },
];

const getFallbackHeadquarters = (cityName) =>
  FALLBACK_HEADQUARTERS.filter(
    (location) => location.ciudad.nombre === cityName
  );



const DIAS = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
  domingo: "Domingo",
};

const formatTime = (time) => {
  if (!time) return "";

  const [hourString, minuteString] = String(time).split(":");

  const hour = Number(hourString);
  const minute = minuteString || "00";

  const period = hour >= 12 ? "p. m." : "a. m.";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${minute} ${period}`;
};

// Convierte los horarios del backend en textos para mostrar.
const formatSchedules = (horarios = []) => {
  if (!Array.isArray(horarios)) return [];

  return horarios.flatMap((grupo) => {
    if (grupo.horario) {
      return [{ dias: grupo.dias || "", horario: grupo.horario }];
    }

    // Compatibilidad con registros antiguos que tenían "dia".
    const dias = grupo.dias || (grupo.dia ? [grupo.dia] : []);

    const diasTexto = (Array.isArray(dias) ? dias : [dias])
      .map((dia) => DIAS[dia] || dia)
      .join(", ");

    const rangos = grupo.rangos || [];

    return rangos.map((rango) => ({
      dias: diasTexto,
      horario: `${formatTime(rango.hora_inicio)} – ${formatTime(
        rango.hora_fin
      )}`,
    }));
  });
};

// Normaliza los servicios recibidos desde Laravel.
const normalizeServices = (servicios = []) => {
  if (!Array.isArray(servicios)) return [];

  return servicios.map((servicio) =>
    typeof servicio === "string"
      ? servicio
      : servicio.nombre
  ).filter(Boolean);
};


function LocationsPreview() {
  const [homeSesion, setHomeSesion] = useState({
    titulo: "Encuentra tu sede",
    titulo_resaltado: "más cercana",
    descripcion:
      "Selecciona tu ciudad y descubre nuestras sedes con horarios, direcciones y servicios disponibles.",
  });

  const [cities, setCities] = useState(FALLBACK_CITIES);
  const [activeCity, setActiveCity] = useState(FALLBACK_CITIES[0].id);

  const [headquarters, setHeadquarters] = useState(
    getFallbackHeadquarters(FALLBACK_CITIES[0].nombre)
  );

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [loadingSedes, setLoadingSedes] = useState(false);


    // ===================================================
  // 0. CONSULTAR HOME SESIÓN 4
  // ===================================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchHomeSesion = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/+$/, "");

        if (!baseUrl) {
          console.warn("No se ha configurado VITE_API_URL.");
          return;
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/4`,
          {
            signal: controller.signal,
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("No fue posible obtener la Home Sesión 4.");
        }

        const result = await response.json();

        console.log("HOME SESIÓN 4:", result);

        if (result.success && result.data) {
          setHomeSesion({
            titulo: result.data.titulo || "Encuentra tu sede",
            titulo_resaltado:
              result.data.titulo_resaltado || "más cercana",
            descripcion:
              result.data.descripcion ||
              "Selecciona tu ciudad y descubre nuestras sedes con horarios, direcciones y servicios disponibles.",
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando Home Sesión 4:", error);
        }
      }
    };

    fetchHomeSesion();

    return () => controller.abort();
  }, []);

  // ===================================================
  // 1. CONSULTAR CIUDADES
  // ===================================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchCities = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/+$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL.");
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/ciudades`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No fue posible obtener las ciudades.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Error al consultar ciudades.");
        }

        if (Array.isArray(result.data) && result.data.length > 0) {
          setCities(result.data);
          setActiveCity(result.data[0].id);
        }

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Error consultando ciudades:", err);
        }
      }
    };

    fetchCities();

    return () => controller.abort();
  }, []);

  // ===================================================
  // 2. CONSULTAR SEDES DE LA CIUDAD SELECCIONADA
  // ===================================================

  useEffect(() => {
    if (!activeCity) {
      return;
    }

    const controller = new AbortController();
    const selectedCity = cities.find(
      (city) => Number(city.id) === Number(activeCity)
    );
    const fallbackHeadquarters = getFallbackHeadquarters(
      selectedCity?.nombre
    );

    const fetchHeadquarters = async () => {
      try {
        setLoadingSedes(true);
        setHeadquarters(fallbackHeadquarters);

        const baseUrl = API_URL?.replace(/\/+$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL.");
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/sedes?ciudad_id=${activeCity}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No fue posible obtener las sedes.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Error al consultar sedes.");
        }

        if (Array.isArray(result.data) && result.data.length > 0) {
          setHeadquarters(result.data);
        }

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Error consultando sedes:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingSedes(false);
        }
      }
    };

    fetchHeadquarters();

    return () => controller.abort();

  }, [activeCity, cities]);

  // ===================================================
  // 3. CERRAR MODAL
  // ===================================================

  const closeModal = () => {
    setSelectedLocation(null);
  };

  // ===================================================
  // 4. RENDERIZADO
  // ===================================================

  return (
    <>
      <section className="locations-preview" id="ubicacion">

        <div className="locations-preview__container">

          {/* HEADER */}

          <div className="locations-preview__header">

            <h2 className="locations-preview__title">
              {homeSesion.titulo}
              <span> {homeSesion.titulo_resaltado}</span>
            </h2>

            <div className="locations-preview__line"></div>

            <p className="locations-preview__description">
              {homeSesion.descripcion}
            </p>

            {/* TABS DE CIUDADES */}

            <div className="locations-preview__tabs">

              {cities.map((city) => (

                  <button
                    key={city.id}
                    type="button"
                    className={`locations-preview__tab ${
                      Number(activeCity) === Number(city.id)
                        ? "locations-preview__tab--active"
                        : ""
                    }`}
                    onClick={() => setActiveCity(city.id)}
                  >
                    {city.nombre}
                  </button>

                ))}

            </div>

          </div>

          {/* MENSAJES */}

          {/* GRID DE SEDES */}

          <div className="locations-preview__grid">

            {loadingSedes && headquarters.length === 0 ? (

              <p>Cargando sedes...</p>

            ) : (

              headquarters.length > 0 ? (

                headquarters.map((item) => {

                  const schedules = formatSchedules(item.horarios);

                  return (

                    <article
                      key={item.id}
                      className="locations-preview__card"
                      onClick={() => setSelectedLocation(item)}
                    >

                      {/* IMAGE */}

                      <div className="locations-preview__image-wrapper">

                        <img
                          src={item.imagen || Ubicacion1}
                          alt={item.nombre}
                          className="locations-preview__image"
                          loading="lazy"
                        />

                      </div>

                      {/* CONTENT */}

                      <div className="locations-preview__content">

                        <h3 className="locations-preview__card-title">
                          {item.nombre}
                        </h3>

                        {/* ADDRESS */}

                        <div className="locations-preview__address">

                          <img
                            src={ubicacionIcon}
                            alt="Ubicación"
                            className="locations-preview__meta-icon"
                          />

                          <span>{item.direccion}</span>

                        </div>

                        {/* SCHEDULE */}

                        <div className="locations-preview__schedule-box">

                          <div className="locations-preview__schedule-title">

                            <img
                              src={relojIcon}
                              alt="Horarios"
                              className="locations-preview__meta-icon"
                            />

                            <span>HORARIOS</span>

                          </div>

                          {schedules.length > 0 ? (

                            schedules.map((schedule, index) => (

                              <p key={index}>
                                <strong>{schedule.dias}:</strong>{" "}
                                {schedule.horario}
                              </p>

                            ))

                          ) : (

                            <p>Horarios no disponibles</p>

                          )}

                        </div>

                      </div>

                    </article>

                  );

                })

              ) : (

                !loadingSedes && (

                  <div className="locations-preview__empty">
                    No hay sedes disponibles para esta ciudad.
                  </div>

                )

              )

            )}

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* MODAL DE SEDE */}
      {/* ================================================= */}

      {selectedLocation && (

        <div
          className="locations-modal"
          onClick={closeModal}
        >

          <div
            className="locations-modal__content"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}

            <button
              type="button"
              className="locations-modal__close"
              onClick={closeModal}
            >
              ✕
            </button>

            {/* IMAGE */}

            <img
              src={selectedLocation.imagen || Ubicacion1}
              alt={selectedLocation.nombre}
              className="locations-modal__image"
            />

            {/* BODY */}

            <div className="locations-modal__body">

              <h2 className="locations-modal__title">
                {selectedLocation.nombre}
              </h2>

              {/* ADDRESS */}

              <div className="locations-modal__address">

                <img
                  src={ubicacionIcon}
                  alt="Ubicación"
                />

                <span>{selectedLocation.direccion}</span>

              </div>

              {/* SCHEDULES */}

              <div className="locations-modal__studies">

                <h3>Horarios de atención</h3>

                {formatSchedules(selectedLocation.horarios).map(
                  (schedule, index) => (

                    <p key={index}>
                      <strong>{schedule.dias}:</strong>{" "}
                      {schedule.horario}
                    </p>

                  )
                )}

              </div>

              {/* SERVICES */}

              <div className="locations-modal__studies">

                <h3>
                  Estudios disponibles
                </h3>

                <div className="locations-modal__studies-grid">

                  {normalizeServices(selectedLocation.servicios).map(
                    (study, index) => (

                      <div
                        className="locations-modal__study"
                        key={index}
                      >

                        <img
                          src={estudiosIcon}
                          alt=""
                        />

                        <span>{study}</span>

                      </div>

                    )
                  )}

                  {normalizeServices(selectedLocation.servicios).length === 0 && (
                    <p>No hay servicios registrados para esta sede.</p>
                  )}

                </div>

              </div>

              {/* BUTTONS */}

              <div className="locations-modal__actions">

                {selectedLocation.map_link && (

                  <a
                    href={selectedLocation.map_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-primary-blue"
                  >
                    Ver ubicación
                  </a>

                )}

                <a
                  href="https://appcedira.com/solicitarcita/public/solicitud-examen"
                  className="btn-base btn-secondary-outline"
                >
                  Agendar cita
                </a>

              </div>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default LocationsPreview;
