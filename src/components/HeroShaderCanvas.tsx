import React, { useEffect, useRef, useState } from 'react';

interface HeroShaderCanvasProps {
  paused: boolean;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Cinematic electric-blue & cyan volumetric aurora / light-beam shader
const FRAGMENT_SHADER_SRC = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_ptr;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      val += amp * vnoise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle pointer influence (kept calm so copy stays legible)
    vec2 ptr = (u_ptr - 0.5) * vec2(aspect, 1.0);
    float ptrDist = length(p - ptr);
    float ptrGlow = exp(-ptrDist * 2.6) * 0.22;

    float t = u_time * 0.14;

    // Domain-warped fluid ribbons
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.8, -t * 0.35)),
      fbm(p * 1.45 + vec2(-t * 0.5, t * 0.6) + vec2(5.2, 1.3))
    );

    float ribbon = fbm(p * 1.8 + 1.6 * q + vec2(t * 0.3, 0.0));

    // Diagonal cinematic volumetric beam originating top-right towards center-left
    float beamAxis = (p.x * 0.62 - p.y * 0.78) - 0.12;
    float beam = exp(-abs(beamAxis + (q.x - 0.5) * 0.42) * 3.4);
    float beamCore = exp(-abs(beamAxis + (q.y - 0.5) * 0.26) * 7.5);

    // Secondary horizon sweep near bottom-right (behind code window)
    float rightHalo = exp(-length(p - vec2(0.45 * aspect * 0.55, -0.05)) * 1.85);

    // Deep obsidian base (keeps text side > 10:1 contrast)
    vec3 colBase = vec3(0.016, 0.026, 0.058);
    vec3 colRoyal = vec3(0.00, 0.28, 0.88);
    vec3 colElectric = vec3(0.00, 0.48, 1.00);
    vec3 colCyan = vec3(0.00, 0.84, 1.00);

    vec3 col = colBase;
    col += colRoyal * (ribbon * 0.42 + rightHalo * 0.36);
    col += colElectric * (beam * 0.44 + ptrGlow * 0.75);
    col += colCyan * (beamCore * 0.32 + pow(max(ribbon, 0.0), 3.0) * 0.26 + ptrGlow * 0.45);

    // Calm dark vignette on left-top for crisp headline readability
    float leftCalm = smoothstep(-0.15, 0.65, uv.x);
    col = mix(colBase * 1.15 + col * 0.48, col, leftCalm);

    // Bottom fade seamlessly into next section
    float bottomFade = smoothstep(0.0, 0.22, uv.y);
    col = mix(vec3(0.025, 0.038, 0.075), col, bottomFade);

    // Ultra-subtle film grain to eliminate gradient banding
    float grain = (hash21(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const HeroShaderCanvas: React.FC<HeroShaderCanvasProps> = ({ paused }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_res');
    const uPtr = gl.getUniformLocation(program, 'u_ptr');

    const targetPtr = { x: 0.68, y: 0.54 };
    const currentPtr = { x: 0.68, y: 0.54 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      // Cap DPR at 1.5 and scale slightly down for smooth 60fps shader cost
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = rect.width > 1200 ? 0.8 : 0.9;
      const w = Math.max(1, Math.floor(rect.width * dpr * scale));
      const h = Math.max(1, Math.floor(rect.height * dpr * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    setWebglReady(true);

    let rafId = 0;
    let isVisible = true;
    let elapsed = 0;
    let lastTs = performance.now();

    const drawFrame = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      if (!pausedRef.current && !reducedMotion) {
        elapsed += dt;
        currentPtr.x += (targetPtr.x - currentPtr.x) * 0.045;
        currentPtr.y += (targetPtr.y - currentPtr.y) * 0.045;
      }

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uPtr, currentPtr.x, currentPtr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    // Draw initial frame immediately
    drawFrame(performance.now());

    const handlePointerMove = (e: PointerEvent) => {
      if (!finePointer || pausedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1 - (e.clientY - rect.top) / rect.height;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        targetPtr.x = x;
        targetPtr.y = y;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !reducedMotion) {
          isVisible = true;
          lastTs = performance.now();
          rafId = window.requestAnimationFrame(drawFrame);
        } else if (!nextVisible) {
          isVisible = false;
          if (rafId) window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    if (finePointer && !reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute -inset-6 overflow-hidden select-none"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Subtle architectural perspective grid overlay */}
      <div className="hero-grid-overlay absolute inset-0" />
    </div>
  );
};
