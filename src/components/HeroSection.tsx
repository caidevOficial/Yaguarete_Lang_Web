import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  DOWNLOAD_ASSETS,
  HERO_SLIDES,
  YAGUARETE_VERSION,
} from '../data/yaguareteData';
import { YaguareteCodeBlock } from '../utils/syntaxHighlighter';
import { HeroShaderCanvas } from './HeroShaderCanvas';

export const HeroSection: React.FC = () => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [detectedOS, setDetectedOS] = useState<'windows' | 'linux' | 'other'>('windows');
  const [copied, setCopied] = useState(false);
  const [bgPaused, setBgPaused] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('linux') && !ua.includes('android')) {
      setDetectedOS('linux');
    } else {
      setDetectedOS('windows');
    }
  }, []);

  const currentSlide = HERO_SLIDES[activeSlideIdx];
  const primaryDownload =
    detectedOS === 'linux' ? DOWNLOAD_ASSETS.linuxDeb : DOWNLOAD_ASSETS.windowsInstaller;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentSlide.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored silently if clipboard is unavailable
    }
  };

  return (
    <section
      aria-labelledby="hero-headline"
      data-bg-paused={bgPaused ? 'true' : 'false'}
      className="hero-cinematic relative overflow-hidden border-b border-sky-500/20 bg-[#040710] text-white"
    >
      {/* WebGL cinematic electric aurora & light-beam background */}
      <HeroShaderCanvas paused={bgPaused} />

      {/* Content container */}
      <div className="relative z-10 mx-auto flex min-h-[min(76vh,700px)] max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Editorial Headline, Value Proposition & OS-Aware Download */}
          <div className="space-y-7 lg:col-span-5">
            {/* Release pill */}
            <div className="hero-enter-badge inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-[#081226]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-200 backdrop-blur-sm">
              <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00d4ff]" />
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>YAGUARETÉ v{YAGUARETE_VERSION} • NULO por defecto</span>
            </div>

            {/* Masked line-by-line cinematic headline */}
            <div className="space-y-3">
              <h1
                id="hero-headline"
                className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl xl:text-[3.35rem] xl:leading-[1.06]"
              >
                <span className="hero-line-mask block">
                  <span className="hero-line hero-line-1 block">Código en español.</span>
                </span>
                <span className="hero-line-mask block">
                  <span className="hero-line hero-line-2 block bg-gradient-to-r from-white via-sky-200 to-cyan-400 bg-clip-text text-transparent">
                    Precisión estática.
                  </span>
                </span>
              </h1>

              <p className="hero-enter-lead max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Un lenguaje de programación fuertemente tipado con sintaxis natural en español,
                estructuras autorreferenciales con <code className="inline-code">NULO</code> y
                extensión oficial para VS Code.
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="hero-enter-actions space-y-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={primaryDownload.url}
                  target="_blank"
                  rel="noreferrer"
                  className="yag-btn-primary group inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold text-white sm:flex-initial"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>
                    Descargar v{primaryDownload.version} (
                    {detectedOS === 'linux' ? 'Linux' : 'Windows'})
                  </span>
                </a>

                <Link
                  to="/playground"
                  className="yag-btn-secondary group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-100"
                >
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  <span>Probar REPL</span>
                  <ArrowRight className="yag-arrow h-4 w-4 text-slate-400 group-hover:text-cyan-300" />
                </Link>
              </div>

              {/* Compact OS-aware metadata bar */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                <span className="font-mono text-sky-300/90">{primaryDownload.name}</span>
                <span className="text-slate-600">•</span>
                <span className="font-mono text-emerald-400">{primaryDownload.size}</span>
                <span className="text-slate-600">•</span>
                <Link
                  to="/descargas"
                  className="yag-link inline-flex items-center gap-1 font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  <span>Windows, Linux (.deb/.tar.gz) y VSIX</span>
                  <ArrowRight className="yag-arrow h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: High-Craft Interactive Code Stage */}
          <div className="hero-window-settle lg:col-span-7">
            <div className="hero-code-shell relative rounded-2xl p-[1px]">
              {/* Subtle travelling light beam along top edge */}
              <div className="hero-edge-beam pointer-events-none" aria-hidden="true" />

              <div className="relative overflow-hidden rounded-[15px] bg-[#060a14]/95 shadow-[0_30px_90px_-20px_rgba(0,102,255,0.42)]">
                {/* Window Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#090f1e]/95 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
                    </div>
                    <div className="h-3.5 w-px bg-slate-800" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-300">
                      {currentSlide.badge}
                    </span>
                  </div>

                  {/* Interactive 1..5 Tabs + Copy button */}
                  <div className="flex items-center gap-2">
                    <div
                      className="relative grid grid-cols-5 rounded-lg border border-slate-800 bg-[#050811] p-0.5"
                      role="tablist"
                      aria-label="Ejemplos de código YAGUARETÉ"
                    >
                      {/* Sliding active indicator */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/5)] rounded-md bg-gradient-to-br from-blue-600 to-cyan-500 shadow-[0_0_14px_rgba(0,180,255,0.45)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                        style={{ transform: `translateX(${activeSlideIdx * 100}%)` }}
                      />
                      {HERO_SLIDES.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={activeSlideIdx === idx}
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`relative z-10 h-7 w-7 cursor-pointer rounded-md text-xs font-extrabold transition-colors duration-150 ${
                            activeSlideIdx === idx
                              ? 'text-white'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {slide.id}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyCode}
                      aria-label={copied ? 'Código copiado' : 'Copiar código'}
                      title={copied ? 'Copiado' : 'Copiar código'}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-[#0b1224] text-slate-400 transition-colors hover:border-sky-500/40 hover:text-cyan-300"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Slide Context Strip (Title + concise explanation per example) */}
                <div
                  key={`meta-${currentSlide.id}`}
                  className="hero-code-swap border-b border-slate-800/70 bg-[#070c18] px-4 py-2.5"
                >
                  <p className="text-xs font-semibold text-white sm:text-[13px]">
                    {currentSlide.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">
                    {currentSlide.description}
                  </p>
                </div>

                {/* Code Viewport (fixed stable height so tabs never jump layout) */}
                <div className="bg-[#050811] p-2.5">
                  <div key={`code-${currentSlide.id}`} className="hero-code-swap">
                    <YaguareteCodeBlock
                      code={currentSlide.code}
                      showLineNumbers={true}
                      className="h-[272px] border-0 text-xs sm:text-[13px]"
                    />
                  </div>
                </div>

                {/* Live Output & Run Action Footer */}
                <div className="flex flex-col justify-between gap-3 border-t border-slate-800/90 bg-[#080e1c] px-4 py-3 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-emerald-300">
                    <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      Salida
                    </span>
                    <span key={`out-${currentSlide.id}`} className="hero-code-swap truncate">
                      {currentSlide.expectedOutput[0]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate('/playground', { state: { code: currentSlide.code } })
                    }
                    className="yag-btn-run group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 hover:text-white"
                  >
                    <Play className="h-3.5 w-3.5 fill-cyan-300 text-cyan-300" />
                    <span>Ejecutar en Vivo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Motion Pause/Play control (tasteskill accessibility rule for live shaders) */}
      <button
        type="button"
        onClick={() => setBgPaused((prev) => !prev)}
        aria-label={bgPaused ? 'Reanudar fondo animado' : 'Pausar fondo animado'}
        title={bgPaused ? 'Reanudar fondo animado' : 'Pausar fondo animado'}
        className="absolute right-4 bottom-4 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-[#060a14]/85 text-slate-300 backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:text-white"
      >
        {bgPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
};
