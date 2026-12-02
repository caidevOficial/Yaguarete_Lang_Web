import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  DOWNLOAD_ASSETS,
  GITHUB_LATEST_RELEASE_URL,
  GITHUB_REPO_URL,
  RELEASES_HISTORY,
  YAGUARETE_VERSION,
} from '../data/yaguareteData';
import { InteractivePlayground } from '../components/InteractivePlayground';
import { HeroSection } from '../components/HeroSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { VideoShowcase } from '../components/VideoShowcase';
import { ArchitecturePipeline } from '../components/ArchitecturePipeline';

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. CINEMATIC ELECTRIC HERO SECTION */}
      <HeroSection />

      {/* 2. 4 CORE PILLARS WITH REACTIVE SPOTLIGHT CARDS */}
      <section
        aria-label="Pilares de YAGUARETÉ"
        className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-500">
              Ecosistema Completo
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Todo lo que necesitas para programar y enseñar algoritmos
            </h2>
          </div>
          <p className="max-w-md text-sm text-(--text-secondary)">
            Compilador nativo, instaladores oficiales, documentación clara y herramientas de IDE listas desde el primer minuto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Pillar 1: Comenzar */}
          <SpotlightCard accent="blue" className="p-6">
            <div className="space-y-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-500">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">Comenzar</h3>
              <p className="text-sm leading-relaxed text-(--text-secondary)">
                Escribe algoritmos estructurados con palabras clave naturales en español (
                <code className="inline-code">INICIO</code>,{' '}
                <code className="inline-code">FUNCION</code>,{' '}
                <code className="inline-code">PARA</code>) y seguridad de tipos estática.
              </p>
            </div>
            <Link
              to="/documentacion"
              className="group mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
            >
              <span>Guía de inicio rápido</span>
              <ArrowRight className="yag-arrow h-3.5 w-3.5" />
            </Link>
          </SpotlightCard>

          {/* Pillar 2: Descargas */}
          <SpotlightCard accent="cyan" className="p-6">
            <div className="space-y-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-400">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">Descargas</h3>
              <p className="text-sm leading-relaxed text-(--text-secondary)">
                Instalador gráfico autónomo para Windows (
                <code className="inline-code">{DOWNLOAD_ASSETS.windowsInstaller.size}</code>),
                paquetes nativos <code className="inline-code">.deb</code> y{' '}
                <code className="inline-code">.tar.gz</code> para Linux, y extensión VS Code.
              </p>
            </div>
            <Link
              to="/descargas"
              className="group mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
            >
              <span>Ver todos los instaladores</span>
              <ArrowRight className="yag-arrow h-3.5 w-3.5" />
            </Link>
          </SpotlightCard>

          {/* Pillar 3: Documentación */}
          <SpotlightCard accent="sky" className="p-6">
            <div className="space-y-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/15 text-sky-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">Documentación</h3>
              <p className="text-sm leading-relaxed text-(--text-secondary)">
                Referencia completa del sistema de tipos (
                <code className="inline-code">FLOTANTE</code> vs{' '}
                <code className="inline-code">REAL</code>), estructuras autorreferenciales con{' '}
                <code className="inline-code">NULO</code> por defecto (v{YAGUARETE_VERSION}) y archivos.
              </p>
            </div>
            <Link
              to="/documentacion"
              className="group mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
            >
              <span>Explorar especificación</span>
              <ArrowRight className="yag-arrow h-3.5 w-3.5" />
            </Link>
          </SpotlightCard>

          {/* Pillar 4: Bytecode VM & Motor Rust */}
          <SpotlightCard accent="emerald" className="p-6">
            <div className="space-y-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">Bytecode VM &amp; Modo ECO</h3>
              <p className="text-sm leading-relaxed text-(--text-secondary)">
                Máquina Virtual Bytecode (<code className="inline-code">--engine vm</code>) hasta{' '}
                <code className="inline-code">5,72x</code> más veloz, perfilador Green Software{' '}
                <code className="inline-code">--eco</code>, LSP en <code className="inline-code">&lt;0.2 ms</code> y depurador DAP.
              </p>
            </div>
            <Link
              to="/vscode"
              className="group mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
            >
              <span>Conocer herramientas IDE</span>
              <ArrowRight className="yag-arrow h-3.5 w-3.5" />
            </Link>
          </SpotlightCard>
        </div>
      </section>

      {/* 3. CENTRAL PROMO VIDEO SHOWCASE */}
      <VideoShowcase />

      {/* 4. PULSING ARCHITECTURE PIPELINE DIAGRAM */}
      <ArchitecturePipeline />

      {/* 4. FRAMED INTERACTIVE PLAYGROUND & REPL STAGE */}
      <section
        aria-labelledby="playground-home-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-blue-500">
              <Terminal className="h-4 w-4 text-cyan-500" />
              Prueba YAGUARETÉ sin instalar nada
            </span>
            <h2
              id="playground-home-heading"
              className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Playground Interactivo y Consola REPL en Vivo
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-(--text-secondary)">
            Modifica el código <code className="inline-code">.yaguarete</code>, cambia entre
            plantillas de algoritmos o alterna a la consola interactiva{' '}
            <code className="inline-code">yaguarete repl</code> para evaluar expresiones y consultar{' '}
            <code className="inline-code">:variables</code>.
          </p>
        </div>

        <div className="hero-code-shell rounded-2xl p-[1px] shadow-[0_24px_70px_-24px_rgba(0,102,255,0.28)]">
          <div className="overflow-hidden rounded-[15px] bg-[#060a14]">
            <InteractivePlayground compact={true} />
          </div>
        </div>
      </section>

      {/* 5. PERFORMANCE BENCHMARK, RELEASES & USE CASES BENTO */}
      <section
        aria-labelledby="performance-heading"
        className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Left: Dark High-Contrast Performance Panel */}
          <div className="relative overflow-hidden rounded-2xl border border-sky-500/25 bg-[#060b16] p-7 text-white shadow-[0_24px_60px_-24px_rgba(0,102,255,0.35)] lg:col-span-5 flex flex-col justify-between">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 180, 255, 0.2) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-blue-600/20 px-3 py-1 text-xs font-bold text-cyan-300">
                Bytecode VM + Workspace Cargo (v{YAGUARETE_VERSION})
              </span>

              <h2 id="performance-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
                Rendimiento Nativo y Bytecode VM
              </h2>

              <p className="text-sm leading-relaxed text-slate-300">
                El núcleo <code className="text-sky-300">yaguarete_core</code> compila a bytecode en
                una Máquina Virtual optimizada (<code className="text-sky-300">--engine vm</code>),
                reduciendo un <strong className="text-white">82,5%</strong> el tiempo en algoritmos
                intensivos, con streaming <code className="text-sky-300">O(1)</code> en archivos y
                perfilador educativo <code className="text-emerald-300">--eco</code>.
              </p>

              {/* Visual Benchmark Comparison Bar */}
              <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-[#0a1122] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">Selection Sort 10k elementos</span>
                  <span className="font-mono font-bold text-cyan-300">-82,5% tiempo</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[11px]">
                      <span className="text-cyan-300">Bytecode VM (--engine vm)</span>
                      <span className="tabular-nums text-white">6,9 s</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[17.5%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[11px]">
                      <span className="text-slate-400">Intérprete AST clásico</span>
                      <span className="tabular-nums text-slate-400">39,5 s</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-full rounded-full bg-slate-600/80" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-slate-800 bg-[#0a1122]/90 p-3.5">
                  <div className="font-display text-2xl font-extrabold tabular-nums text-cyan-400">
                    5,72x
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Aceleración Bytecode VM</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0a1122]/90 p-3.5">
                  <div className="font-display text-2xl font-extrabold tabular-nums text-emerald-400">
                    &lt; 1 ms
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Arranque en frío nativo</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0a1122]/90 p-3.5">
                  <div className="font-display text-2xl font-extrabold tabular-nums text-sky-400">
                    &lt; 0.2 ms
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Diagnóstico LSP en vivo</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0a1122]/90 p-3.5">
                  <div className="font-display text-2xl font-extrabold tabular-nums text-amber-300">
                    {DOWNLOAD_ASSETS.windowsBinary.size}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    CLI Windows ({DOWNLOAD_ASSETS.linuxBinary.size} Linux)
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
              <span>379 / 379 tests aprobados (Rust + Python)</span>
              <Link
                to="/novedades"
                className="group inline-flex items-center gap-1 font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>Ver Changelog v{YAGUARETE_VERSION}</span>
                <ArrowRight className="yag-arrow h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Latest Releases & Use Cases Spotlight Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7">
            {/* Latest Releases */}
            <SpotlightCard accent="blue" interactive={false} className="p-6">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-(--border-subtle) pb-3">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                    <Sparkles className="h-4 w-4 text-blue-500" />
                    Últimas Novedades
                  </h3>
                  <Link
                    to="/novedades"
                    className="text-xs font-bold text-blue-500 hover:text-cyan-400"
                  >
                    Ver todo
                  </Link>
                </div>

                <ul className="space-y-4">
                  {RELEASES_HISTORY.slice(0, 4).map((rel) => (
                    <li
                      key={rel.version}
                      className="border-b border-(--border-subtle) pb-3 text-sm last:border-b-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-(--text-muted)">{rel.date}</span>
                        <span className="rounded bg-blue-600/15 px-2 py-0.5 text-[10px] font-bold text-blue-500">
                          v{rel.version}
                        </span>
                      </div>
                      <Link
                        to="/novedades"
                        className="mt-1 block font-semibold transition-colors hover:text-blue-500"
                      >
                        {rel.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={GITHUB_LATEST_RELEASE_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
              >
                GitHub Releases Oficiales <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </SpotlightCard>

            {/* Use Cases & Education */}
            <SpotlightCard accent="cyan" interactive={false} className="p-6">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-(--border-subtle) pb-3">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                    <Layers className="h-4 w-4 text-cyan-500" />
                    ¿Para qué usar YAGUARETÉ?
                  </h3>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <strong className="block">Algoritmia y Estructuras de Datos</strong>
                      <span className="text-xs leading-relaxed text-(--text-secondary)">
                        Listas enlazadas, pilas LIFO, colas FIFO, matrices y ordenamientos con
                        punteros seguros.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <strong className="block">Precisión Numérica IEEE 754</strong>
                      <span className="text-xs leading-relaxed text-(--text-secondary)">
                        Diferenciación pedagógica y técnica entre{' '}
                        <code className="inline-code">FLOTANTE</code> (32b) y{' '}
                        <code className="inline-code">REAL</code> (64b).
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <strong className="block">Depuración Visual con Breakpoints</strong>
                      <span className="text-xs leading-relaxed text-(--text-secondary)">
                        Inspecciona cada paso, marco de pila y campo de estructura en VS Code y
                        Antigravity IDE.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div>
                      <strong className="block">Software Libre (GPL-3.0-or-later)</strong>
                      <span className="text-xs leading-relaxed text-(--text-secondary)">
                        Abierto para universidades, docentes, laboratorios y estudiantes.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <Link
                to="/ejemplos"
                className="group mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-cyan-400"
              >
                <span>Explorar recetario de algoritmos</span>
                <ArrowRight className="yag-arrow h-3.5 w-3.5" />
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 6. CINEMATIC CLOSING CTA BAND */}
      <section
        aria-labelledby="closing-cta-heading"
        className="yag-cta-band relative overflow-hidden border-t border-sky-500/20 py-20 text-white"
      >
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#081226]/80 px-3.5 py-1 text-xs font-semibold text-sky-200">
            Código abierto • Windows, GNU/Linux y VS Code
          </span>
          <h2
            id="closing-cta-heading"
            className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]"
          >
            Empieza a programar en español con{' '}
            <span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">
              velocidad nativa
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Instala YAGUARETÉ v{YAGUARETE_VERSION} en segundos o abre el Playground interactivo
            directamente en tu navegador.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/descargas"
              className="yag-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Descargar YAGUARETÉ v{YAGUARETE_VERSION}</span>
            </Link>
            <Link
              to="/documentacion"
              className="yag-btn-secondary group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-100"
            >
              <BookOpen className="h-4 w-4 text-cyan-400" />
              <span>Leer Documentación</span>
              <ArrowRight className="yag-arrow h-4 w-4 text-slate-400 group-hover:text-cyan-300" />
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="yag-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-200"
            >
              <Github className="h-4 w-4 text-sky-400" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
