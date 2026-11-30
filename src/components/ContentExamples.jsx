import { useState } from 'react';
import { Play } from 'lucide-react';
import { StarField } from './Sticker';
import { NICHES } from '../data/examples';

const url = p => (p && p.startsWith('/') ? import.meta.env.BASE_URL + p.slice(1) : p);
const isFile = v => /\.(mp4|webm)$/i.test(v || '');
const TONES = ['bg-cherry', 'bg-sky', 'bg-butter-deep', 'bg-espresso-soft'];

// "Ejemplos de contenido": el video se reproduce dentro del marco del teléfono.
export default function ContentExamples() {
  const [id, setId] = useState(NICHES[0].id);
  const [playing, setPlaying] = useState(null); // clave del teléfono que se está reproduciendo
  const [failed, setFailed] = useState(null);   // clave del teléfono cuyo video no cargó
  const niche = NICHES.find(n => n.id === id);

  const pickNiche = n => { setId(n); setPlaying(null); setFailed(null); };

  return (
    <section id="ejemplos" className="relative overflow-hidden border-y-2 border-espresso bg-sky-soft">
      <StarField preset="examples" />
      <div className="band bg-leopard-cherry" aria-hidden />
      <div className="section">
        <div className="relative mx-auto text-center w-fit">
          <h2 className="font-didone text-4xl leading-[.95] md:text-6xl">Ejemplos de<br /><span className="inline-block ml-10">contenido</span></h2>
        </div>
        <p className="mt-5 text-2xl text-center scribble -rotate-2 text-cherry md:text-4xl">{niche.label}</p>

        <div className="flex flex-wrap justify-center gap-2 mt-8" role="tablist" aria-label="Nichos">
          {NICHES.map(n => (
            <button key={n.id} role="tab" aria-selected={id === n.id} onClick={() => pickNiche(n.id)}
              className={`chip capitalize ${id === n.id ? 'border-espresso bg-espresso text-butter' : 'border-espresso/50 text-espresso hover:bg-espresso/10'}`}>{n.label}</button>
          ))}
        </div>

        <ul className="grid max-w-4xl grid-cols-2 mx-auto mt-12 gap-x-6 gap-y-10 md:grid-cols-4">
          {niche.items.map((it, i) => {
            const key = `${niche.id}-${i}`;
            const on = playing === key;
            return (
              <li key={key} className={i % 2 ? 'md:translate-y-6' : ''}>
                <div className="group">
                  <div className={`relative mx-auto aspect-[9/19] w-full max-w-[11rem] overflow-hidden rounded-[1.6rem] border-[5px] border-espresso bg-espresso shadow-[0_16px_30px_-14px_rgba(45,18,13,.6)] transition duration-300 group-hover:-translate-y-1 ${on ? '' : i % 2 ? 'rotate-1' : '-rotate-1'}`}>
                    <span className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-espresso" aria-hidden />

                    {on ? (
                      isFile(it.video)
                        ? <video src={url(it.video)} controls autoPlay playsInline onError={() => setFailed(key)} className="object-cover w-full h-full bg-espresso" />
                        : <iframe src={it.video} title={it.title} allow="autoplay; fullscreen" allowFullScreen className="w-full h-full border-0 bg-espresso" />
                    ) : (
                      <>
                        {it.image
                          ? <img src={url(it.image)} alt={it.title} loading="lazy" className="object-cover w-full h-full" />
                          : <div className={`h-full w-full ${TONES[i % 4]}`}><span className="absolute inset-x-0 bottom-4 text-center text-[10px] font-medium uppercase tracking-widest text-butter/80">tu video aquí</span></div>}
                        <button type="button" disabled={!it.video} onClick={() => { setFailed(null); setPlaying(key); }} aria-label={`Reproducir ${it.title}`}
                          className="absolute inset-0 grid place-items-center disabled:cursor-default">
                          <span className="grid transition rounded-full shadow-md h-11 w-11 place-items-center bg-butter/90 text-espresso group-hover:scale-110"><Play size={18} fill="currentColor" aria-hidden /></span>
                        </button>
                      </>
                    )}

                    {failed === key && (
                      <p className="absolute inset-x-2 bottom-10 z-10 rounded-lg bg-butter p-2 text-[11px] leading-snug text-espresso">
                        No se pudo cargar el video. Revisa el nombre en <b>examples.js</b>.
                      </p>
                    )}
                  </div>
                  <p className="mt-4 text-sm font-medium text-center">{it.title}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
