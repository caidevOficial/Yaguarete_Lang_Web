import React, { useRef, useState } from 'react';
import { Film, Play } from 'lucide-react';
import { YAGUARETE_VERSION } from '../data/yaguareteData';

export const VideoShowcase: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartPlayback = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocks programmatic play, native controls are already visible.
        });
      }
    }
  };

  return (
    <section
      id="video-showcase"
      aria-labelledby="video-showcase-heading"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Centered Editorial Header */}
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-600/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-blue-500">
          <Film className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
          Presentación Oficial · v{YAGUARETE_VERSION}
        </span>

        <h2
          id="video-showcase-heading"
          className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          YAGUARETÉ en acción en 90 segundos
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
          Recorre la sintaxis en español, el tipado estático, la Bytecode VM en Rust y el modo
          educativo <code className="inline-code whitespace-nowrap">--eco</code> en un solo vistazo.
        </p>
      </div>

      {/* Centered Cinema Stage */}
      <div className="relative mx-auto max-w-5xl">
        {/* Ambient Electric Blue / Cyan Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(0, 102, 255, 0.24) 0%, rgba(0, 212, 255, 0.12) 45%, transparent 75%)',
          }}
        />

        <div className="hero-code-shell rounded-2xl p-[1px] shadow-[0_28px_80px_-24px_rgba(0,102,255,0.34)]">
          <div className="overflow-hidden rounded-[15px] bg-[#060a14]">
            {/* Minimalist Window Topbar */}
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#080d1a] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-slate-400">promo_video.mp4</span>
              </div>

              <span className="font-mono text-[11px] font-medium text-cyan-400/90">
                1080p · 60fps · 01:30
              </span>
            </div>

            {/* 16:9 Video Viewport */}
            <div className="relative aspect-video w-full bg-[#060a14]">
              <video
                ref={videoRef}
                src="./assets/promo_video.mp4"
                poster="./assets/promo_poster.jpg"
                preload="metadata"
                playsInline
                controls={hasStarted}
                onPlay={() => setHasStarted(true)}
                aria-label="Video promocional oficial de YAGUARETÉ mostrando las características del lenguaje"
                className="h-full w-full object-cover"
              >
                Tu navegador no soporta la reproducción de video HTML5. Puedes{' '}
                <a href="./assets/promo_video.mp4" className="text-cyan-400 underline">
                  descargar el video aquí
                </a>
                .
              </video>

              {/* Clean Pre-Play Overlay */}
              {!hasStarted && (
                <button
                  type="button"
                  onClick={handleStartPlayback}
                  aria-label="Reproducir video de presentación de YAGUARETÉ"
                  className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-gradient-to-t from-[#060a14]/75 via-[#060a14]/25 to-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan-400"
                >
                  <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/50 bg-[#060a14]/70 text-white shadow-[0_0_40px_rgba(0,180,255,0.45)] backdrop-blur-md motion-safe:transition-all motion-safe:duration-300 motion-safe:group-hover:scale-105 group-hover:border-cyan-300 group-hover:bg-blue-600/85 sm:h-24 sm:w-24">
                    <Play
                      className="ml-1 h-8 w-8 fill-current text-white sm:h-9 sm:w-9"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#060a14]/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-100 backdrop-blur-md sm:bottom-5 sm:left-5">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                    Ver características · 01:30
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
