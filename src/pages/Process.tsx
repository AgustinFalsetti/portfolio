import React from 'react';
import { processSteps } from '../data/process';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Sparkles, Layers, Wrench, Rocket, CheckCircle2, ArrowRight, Compass, ShieldCheck, Cpu, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const uxPillars = [
  {
    title: 'Diseño Centrado en el Usuario (5 planos de Garrett)',
    icon: Users,
    description:
      'Antes de elegir colores o animaciones (superficie), defino la estrategia, el alcance y la arquitectura de información según el contexto real de uso.',
  },
  {
    title: 'Heurísticas de Nielsen y Prevención de Errores',
    icon: Compass,
    description:
      'Priorizo visibilidad del estado del sistema, lenguaje claro sin jerga interna, salidas claras y restricciones que evitan errores antes de que ocurran.',
  },
  {
    title: 'UX en Hardware, IoT e IA responsable',
    icon: Cpu,
    description:
      'En sistemas físicos diseño para fallas de red, baja latencia y feedback multimodal (LEDs, respuesta física, app). Con IA mantengo transparencia y supervisión humana.',
  },
  {
    title: 'Accesibilidad WCAG 2.2 AA y Ética',
    icon: ShieldCheck,
    description:
      'Contraste legible, foco visible por teclado, soporte para movimiento reducido, HTML semántico nativo y cero patrones oscuros.',
  },
];

export const Process: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return <Layers className="w-6 h-6 text-violet-600 dark:text-violet-400" aria-hidden="true" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-violet-600 dark:text-violet-400" aria-hidden="true" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-violet-600 dark:text-violet-400" aria-hidden="true" />;
      default:
        return <Rocket className="w-6 h-6 text-violet-600 dark:text-violet-400" aria-hidden="true" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs items={[{ label: 'Proceso' }]} />

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 uppercase tracking-wider">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Metodología de Trabajo y UX</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Cómo trabajo: de la idea al despliegue
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[65ch]">
          Mi flujo de trabajo une la ingeniería técnica con el diseño centrado en las personas: planificación con BOM y arquitectura, aceleración responsable con IA, depuración de problemas reales en hardware y software, y validación con criterios de usabilidad y accesibilidad.
        </p>
      </div>

      {/* 4 Process Steps in Detail */}
      <div className="space-y-8">
        {processSteps.map((step) => (
          <article
            key={step.number}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 shadow-xs space-y-6"
          >
            {/* Step Header */}
            <div className="flex items-start gap-4">
              <div className="text-3xl sm:text-4xl font-black text-violet-600 dark:text-violet-400 font-mono">
                {step.number}
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-violet-50 dark:bg-violet-950/80 border border-violet-100 dark:border-violet-800">
                    {getIcon(step.icon)}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h2>
                </div>
                <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                  {step.subtitle}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
              {step.description}
            </p>

            {/* Methods Applied */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Prácticas aplicadas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {step.methods.map((method, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{method}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real World Example Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200/60 dark:border-violet-900/40 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-violet-900 dark:text-violet-200">
                <span>Ejemplo real en proyecto</span>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-200/80 dark:bg-violet-900 text-violet-900 dark:text-violet-100">
                  {step.realWorldExample.project}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Contexto:</strong> {step.realWorldExample.context}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Acción tomada:</strong> {step.realWorldExample.action}
              </p>
              <p className="text-xs font-semibold text-violet-800 dark:text-violet-300 pt-1.5 border-t border-violet-200/50 dark:border-violet-900/40">
                Aprendizaje: {step.realWorldExample.learning}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Criterios UX y Accesibilidad Transversales (Integrados de la Guía Integral de UX) */}
      <section className="space-y-6 pt-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Criterios transversales de calidad</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Experiencia de usuario (UX) y accesibilidad en cada entrega
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[65ch] leading-relaxed">
            La UX no es decorar pantallas al final: atraviesa las decisiones desde la definición del problema hasta la interacción final y el manejo de errores.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {uxPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 shadow-xs space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-950 flex items-center justify-center text-violet-700 dark:text-violet-300 shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-violet-500/20">
        <div>
          <h3 className="text-xl font-bold">¿Querés ver estos pasos aplicados?</h3>
          <p className="text-xs text-violet-100 mt-1">
            Revisá la línea de tiempo de cada proyecto con sus decisiones, criterios UX y problemas reales.
          </p>
        </div>
        <Link
          to="/proyectos"
          className="px-5 py-3 min-h-[44px] rounded-xl bg-white text-violet-900 font-bold text-xs hover:bg-violet-50 transition-colors shrink-0 shadow-md flex items-center gap-1.5"
        >
          <span>Explorar proyectos</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
