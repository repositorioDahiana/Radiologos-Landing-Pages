import React, { useState, useEffect } from "react";

const ImageModal = ({ imageUrl = "/comunicado.jpg" }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Abre el modal automáticamente al cargar
    setIsOpen(true);
  }, []);

  if (!isOpen) return null;

  return (
    // Overlay centrado con un padding cómodo
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-all duration-300">
      
      {/* Contenedor principal más reducido y con mayor separación superior (mt-32 / sm:mt-24) */}
      <div className="relative w-full max-w-xs sm:max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh] border border-gray-100 mt-32 sm:mt-24">
        
        {/* Botón de cerrar flotante en la esquina */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2.5 right-2.5 z-20 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors duration-200 focus:outline-none shadow-md"
          aria-label="Cerrar modal"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Contenedor de la imagen con tamaño reducido */}
        <div className="flex-1 min-h-0 p-3 flex items-center justify-center bg-gray-50 overflow-hidden">
          <img
            src={imageUrl}
            alt="Comunicado importante"
            className="w-full h-full max-h-[50vh] sm:max-h-[55vh] object-contain rounded-lg"
          />
        </div>

        {/* Botón inferior para cerrar */}
        <div className="flex justify-end px-4 py-2 bg-white border-t border-gray-100">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full py-1.5 bg-blue-600 text-white font-medium text-xs sm:text-sm rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-sm"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;