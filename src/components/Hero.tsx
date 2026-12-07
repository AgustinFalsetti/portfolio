import React from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, Cpu, Sparkles, ShieldCheck, MapPin, Code2, Layers, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 border-b border-violet-100 dark:border-violet-950/60">
      {/* Background radial gradient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-violet-400/15 to-purple-500/15 dark:from-violet-600/10 dark:to-purple-900/10 blur-3xl pointer-events-none rounded-full"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill (sin parpadeo continuo - WCAG 2.2) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-950/80 text-violet-800 dark:text-violet-200 border border-violet-200 dark:border-violet-800/60 shadow-xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>I.S.F.T. N° 176 - Morón • Ciclo 2025/2026</span>
            </motion.div>

            {/* Title & Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Agustín Fernando{' '}
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Falsetti
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-violet-700 dark:text-violet-300 flex items-center gap-2">
                <Cpu className="w-6 h-6 inline-block shrink-0" aria-hidden="true" />
                <span>Internet de las Cosas &amp; Sistemas Embebidos</span>
              </p>
            </motion.div>

            {/* Description con longitud de línea óptima (~65ch) */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-[65ch]"
            >
              Uno el hardware físico (sensores, ESP32, ESP-NOW, PCBs y manufactura 3D) con el desarrollo web full-stack (React, FastAPI y PostgreSQL). Cada proyecto documenta el proceso real completo: decisiones de arquitectura, problemas de taller, criterios UX y resultados verificados.
            </motion.p>

            {/* Location & Tags */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Morón, Buenos Aires, Argentina
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Code2 className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Full-Stack &amp; Firmware C++
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Enfoque DCU &amp; Prototipado con IA
              </span>
            </motion.div>

            {/* CTA Buttons (Efecto Von Restorff: 1 CTA primario claro + acciones secundarias, >= 44px) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl text-base font-semibold text-white bg-violet-600 hover:bg-violet-700 active:scale-98 shadow-lg shadow-violet-500/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <span>Explorar proyectos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="/CV-Agustin-Falsetti-2026.pdf"
                download="CV-Agustin-Falsetti-2026.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-[#181528] hover:bg-violet-50 dark:hover:bg-violet-950/50 border border-violet-200 dark:border-violet-800/80 active:scale-98 shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Download className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>Descargar CV en PDF</span>
              </a>
              <Link
                to="/proceso"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-violet-700 dark:text-violet-300 hover:text-violet-900 dark:hover:text-violet-100 py-2 px-3 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-all"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Ver cómo trabajo</span>
              </Link>
            </motion.div>
          </div>

          {/* Quick Metrics / Interactive Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-white to-violet-50/70 dark:from-[#161324] dark:to-[#120f1e] border border-violet-200/80 dark:border-violet-900/60 shadow-xl shadow-violet-500/5">
              <div className="flex items-center justify-between pb-6 border-b border-violet-100 dark:border-violet-900/60">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Resumen verificable</h2>
                  <p className="text-xs text-violet-700 dark:text-violet-300 font-medium">Evidencia técnica y trayectoria</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center text-violet-700 dark:text-violet-300">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6">
                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-[#1a172a] border border-violet-100 dark:border-violet-900/40">
                  <div className="text-2xl font-extrabold text-violet-700 dark:text-violet-300">4</div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Casos con proceso documentado</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-[#1a172a] border border-violet-100 dark:border-violet-900/40">
                  <div className="text-2xl font-extrabold text-violet-700 dark:text-violet-300">1:1</div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Mano robótica escala real</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-[#1a172a] border border-violet-100 dark:border-violet-900/40">
                  <div className="text-2xl font-extrabold text-violet-700 dark:text-violet-300">6/6</div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Tests Pytest en Morón Responde</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/90 dark:bg-[#1a172a] border border-violet-100 dark:border-violet-900/40">
                  <div className="text-2xl font-extrabold text-violet-700 dark:text-violet-300">&lt;10 ms</div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Latencia ESP-NOW en MIMIC MANUS</div>
                </div>
              </div>

              <div className="pt-4 border-t border-violet-100 dark:border-violet-900/60">
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 font-medium">Núcleo tecnológico:</p>
                <div className="flex flex-wrap gap-1.5">
                  {['ESP32 & C++', 'React + TypeScript', 'FastAPI', 'PostgreSQL & SQL Server', 'MQTT / HiveMQ', 'UX & WCAG 2.2'].map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-violet-100/80 dark:bg-violet-950/80 text-violet-800 dark:text-violet-200"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
