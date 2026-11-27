import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bug,
  Cpu,
  FileCode2,
  Pause,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { YAGUARETE_VERSION } from '../data/yaguareteData';

export const ArchitecturePipeline: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-labelledby="architecture-heading"
      data-pipeline-paused={paused ? 'true' : 'false'}
      className="relative overflow-hidden border-y border-sky-500/15 bg-[#050914] py-20 text-white"
    >
      {/* Calm atmospheric radial wash (no WebGL; keeps single-context budget in Hero) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(0, 102, 255, 0.14) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-blue-950/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-cyan-300">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" />
              Arquitectura del Motor Rust • v{YAGUARETE_VERSION}
            </span>
            <h2
              id="architecture-heading"
              className="font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl"
            >
              De pseudocódigo en español a{' '}
              <span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">
                ejecución nativa en milisegundos
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/vscode"
              className="yag-link group inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              <span>Ver integración IDE y LSP</span>
              <ArrowRight className="yag-arrow h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Reanudar pulsos del diagrama' : 'Pausar pulsos del diagrama'}
              title={paused ? 'Reanudar pulsos del diagrama' : 'Pausar pulsos del diagrama'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-[#090f1f] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Interactive Hub-and-Lanes Pulsing Pipeline Diagram */}
        <div className="relative rounded-2xl border border-slate-800/90 bg-[#070c18]/90 p-6 shadow-[0_25px_70px_-25px_rgba(0,102,255,0.3)] sm:p-8 lg:p-10">
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Desktop SVG pulsing signal lanes behind the nodes */}
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              viewBox="0 0 1100 320"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="yag-lane-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0066ff" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Base static tracks */}
              <path
                d="M 275 160 L 420 160"
                fill="none"
                stroke="rgba(56,189,248,0.2)"
                strokeWidth="2"
              />
              <path
                d="M 670 160 C 725 160, 725 60, 785 60"
                fill="none"
                stroke="rgba(56,189,248,0.2)"
                strokeWidth="2"
              />
              <path
                d="M 670 160 L 785 160"
                fill="none"
                stroke="rgba(56,189,248,0.2)"
                strokeWidth="2"
              />
              <path
                d="M 670 160 C 725 160, 725 260, 785 260"
                fill="none"
                stroke="rgba(56,189,248,0.2)"
                strokeWidth="2"
              />

              {/* Animated light pulses along each track */}
              <path
                d="M 275 160 L 420 160"
                fill="none"
                stroke="url(#yag-lane-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="yag-pulse-path yag-pulse-in"
              />
              <path
                d="M 670 160 C 725 160, 725 60, 785 60"
                fill="none"
                stroke="url(#yag-lane-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="yag-pulse-path yag-pulse-out-1"
              />
              <path
                d="M 670 160 L 785 160"
                fill="none"
                stroke="url(#yag-lane-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="yag-pulse-path yag-pulse-out-2"
              />
              <path
                d="M 670 160 C 725 160, 725 260, 785 260"
                fill="none"
                stroke="url(#yag-lane-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="yag-pulse-path yag-pulse-out-3"
              />
            </svg>

            {/* Stage 1: Input Source */}
            <div className="relative z-10 lg:col-span-3">
              <div className="rounded-xl border border-slate-700/80 bg-[#0a1122] p-5 shadow-lg">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/15 text-sky-400">
                    <FileCode2 className="h-4 w-4" />
                  </div>
                  <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                    ENTRADA
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-white">Código .yaguarete</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Sintaxis natural en español con tipado estático (<code className="text-sky-300">ENTERO</code>,{' '}
                  <code className="text-sky-300">ESTRUCTURA</code>, <code className="text-sky-300">NULO</code>).
                </p>
              </div>
            </div>

            {/* Spacer for SVG track */}
            <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />

            {/* Stage 2: Central Core Processor */}
            <div className="relative z-10 lg:col-span-3">
              <div className="rounded-2xl border border-cyan-400/45 bg-gradient-to-b from-[#0c1a36] to-[#081022] p-6 shadow-[0_0_45px_-10px_rgba(0,180,255,0.45)]">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/20 text-cyan-300">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    Rust Core
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-white">yaguarete_core</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Lexer, Parser AST, Verificador Estático y Compilador a Bytecode en un único binario nativo.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Lexer', 'AST', 'Typecheck', 'Bytecode'].map((step) => (
                    <span
                      key={step}
                      className="rounded-md border border-slate-700/80 bg-[#050914] px-2 py-0.5 font-mono text-[10px] text-sky-300"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Spacer for SVG branches */}
            <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />

            {/* Stage 3: 3 Parallel Output Lanes */}
            <div className="relative z-10 space-y-3.5 lg:col-span-4">
              {/* Lane 1: Bytecode VM */}
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800 bg-[#0a1122] p-4 transition-colors hover:border-cyan-500/40">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/15 text-cyan-400">
                  <Zap className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-white">Bytecode VM</h3>
                    <span className="font-mono text-xs font-bold tabular-nums text-cyan-300">
                      5,72x más veloz
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Ejecución en pila (<code className="text-sky-300">--engine vm</code>) con arranque &lt;1 ms.
                  </p>
                </div>
              </div>

              {/* Lane 2: LSP Diagnostics */}
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800 bg-[#0a1122] p-4 transition-colors hover:border-blue-500/40">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-400">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-white">Servidor LSP en Vivo</h3>
                    <span className="font-mono text-xs font-bold tabular-nums text-sky-300">
                      &lt; 0.2 ms
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Autocompletado por punto y errores tipográficos al instante en VS Code.
                  </p>
                </div>
              </div>

              {/* Lane 3: DAP Debugger */}
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800 bg-[#0a1122] p-4 transition-colors hover:border-emerald-500/40">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <Bug className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-white">Depurador DAP</h3>
                    <span className="font-mono text-xs font-bold text-emerald-400">Paso a paso</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Breakpoints, inspección de pila y punteros <code className="text-sky-300">NULO</code> en tiempo real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
