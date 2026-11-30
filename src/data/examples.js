// ============================================================
//  EJEMPLOS DE CONTENIDO — organizados por nicho (se muestran 4 teléfonos por nicho)
//  title: nombre del ejemplo
//  image: (opcional) portada vertical, ej. '/images/examples/skincare-1.jpg' (formato 9:16 o 4:5)
//  video: (opcional) lo que se abre al hacer clic:
//         · un video propio:  '/videos/skincare-1.mp4'   (guárdalo en public/videos/)
//         · un enlace embed:  'https://www.youtube.com/embed/ID'
//         Si no hay video, el teléfono se ve pero no abre nada.
//  Para agregar un nicho, copia un bloque { id, label, items: [...] }.
// ============================================================
export const NICHES = [
  { id: 'beauty', label: 'beauty & skincare', items: [
    { title: 'Rutina de skincare', image: '/images/imagen4.jpg', video: '/videos/video4.mp4' },
    { title: 'Maquillaje paso a paso', image: '/images/imagen6.jpg', video: '/videos/video6.mp4' },
    { title: 'Reseña de producto', image: '/images/imagen7.jpg', video: '/videos/video7.mp4' },
    { title: 'Get ready with me', image: '/images/imagen10.jpg', video: '/videos/video10.mp4' },
  ] },
  { id: 'lifestyle', label: 'lifestyle', items: [
    { title: 'Una tarde de piscina', image: '/images/imagen11.jpg', video: '/videos/video11.mp4' },
    { title: 'Café y rutina', image: '/images/imagen12.jpg', video: '/videos/video12.mp4' },
    { title: 'Outfit del día', image: '/images/imagen9.jpg', video: '/videos/video9.mp4' },
    { title: 'Favoritos del mes', image: '', video: '' },
  ] },
  { id: 'mama', label: 'siendo mamá', items: [
    { title: 'Outfits casual', image: '/images/imagen1.jpg', video: '/videos/video1.mp4' },
    { title: 'Disfruto ser mamá', image: '/images/imagen2.jpg', video: '/videos/video2.mp4' },
    { title: 'Un dia con nosotros', image: '/images/imagen5.jpg', video: '/videos/video5.mp4' },
    { title: 'Momentos en casa', image: '/images/imagen3.jpg', video: '/videos/video3.mp4' },
  ] },
  { id: 'travel', label: 'travel', items: [
    { title: 'Regalo de LOreal', image: '/images/imagen13.jpg', video: '/videos/video13.mp4' },
    { title: 'Que nunca me falte CH', image: '/images/imagen14.jpg', video: '/videos/video14.mp4' },
    { title: 'Mi rutina con APRILSKIN', image: '/images/imagen15.jpg', video: '/videos/video15.mp4' },
    { title: 'Mis noches son con Medicure', image: '/images/imagen16.jpg', video: '/videos/video16.mp4' },
  ] },
];
