// ============================================================
//  PORTAFOLIO — todos los proyectos viven aquí
//  image: ruta en public/images/ (ej. '/images/proyecto-1.jpg')
//  video: (opcional) URL de embed, ej. 'https://www.youtube.com/embed/ID' — se muestra en el modal
// ============================================================
export const CATEGORIES = ['Todos', 'Reels / Video', 'Fotografía', 'UGC & Marcas'];

export const PROJECTS = [
  { id: 1, title: 'Rutina de café de la tarde', category: 'Reels / Video', brand: 'Proyecto personal', year: 2026,
    tone: 'bg-cherry', image: '/images/imagen19.jpg', video: '/videos/video19.mp4',
    summary: 'Reel vertical de 30 s con ritmo lento, luz cálida y sonido ASMR.',
    description: 'Guion, grabación y edición completos. Enfoque en texturas y pequeños rituales para generar guardados y comentarios.',
    deliverables: ['Reel 9:16 de 30 s', 'Portada y subtítulos', 'Audio original'] },

  { id: 2, title: 'Lanzamiento de skincare', category: 'UGC & Marcas', brand: 'Centella', year: 2026,
    tone: 'bg-sky', image: '/images/imagen18.jpg', video:'/videos/video18.mp4',
    summary: 'Serie de 3 videos UGC con tono cercano y reseña honesta.',
    description: 'Contenido pensado para anuncios pagados y feed orgánico, con ganchos probados en los primeros 3 segundos.',
    deliverables: ['3 videos UGC', 'Versiones 9:16 y 4:5', 'Archivos sin música para ads'] },

  { id: 3, title: 'Lifestyle en tonos tierra', category: 'Fotografía', brand: 'Editorial', year: 2026,
    tone: 'bg-butter-deep', image: '/images/imagen20.jpg', video: '/videos/video20.mp4',
    summary: 'Sesión de estilo de vida con paleta cálida y luz natural.',
    description: 'Dirección de arte, estilismo y edición con look consistente para el feed de la marca.',
    deliverables: ['20 fotos editadas', 'Selección para stories', 'Guía de color'] },

  { id: 4, title: 'Unboxing de temporada', category: 'Reels / Video', brand: 'Marca de ejemplo', year: 2024,
    tone: 'bg-espresso', image: '', video: '',
    summary: 'Unboxing dinámico con transiciones y texto en pantalla.',
    description: 'Formato corto optimizado para retención, con llamada a la acción clara al final.',
    deliverables: ['Reel 9:16 de 20 s', 'Edición con transiciones'] },

  { id: 5, title: 'Producto en escena', category: 'Fotografía', brand: 'Marca de ejemplo', year: 2025,
    tone: 'bg-sky-soft', image: '', video: '',
    summary: 'Fotografía de producto con props y fondos de color.',
    description: 'Composiciones limpias para tienda online y redes, con fondos de la paleta de la marca.',
    deliverables: ['10 fotos de producto', 'Recortes en fondo liso'] },

  { id: 6, title: 'Reseña sincera: mes de uso', category: 'UGC & Marcas', brand: 'Marca de ejemplo', year: 2025,
    tone: 'bg-cherry-dark', image: '', video: '',
    summary: 'Video testimonial con antes/después y opinión real.',
    description: 'Formato de confianza para páginas de producto y campañas de conversión.',
    deliverables: ['1 video de 45 s', 'Cortes de 15 s', 'Subtítulos'] },
];
