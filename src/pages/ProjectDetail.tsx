import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import type { ProjectData } from '../data/projects';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Timeline } from '../components/Timeline';
import { MarkdownViewer } from '../components/MarkdownViewer';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GithubIcon } from '../components/SocialIcons';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Calendar,
  Users,
  Target,
  Cpu,
  Sparkles,
  Layers,
  CheckCircle2,
  Clock,
  FileText,
  Compass,
  Loader2,
  AlertCircle
} from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectData | undefined>(undefined);
  const [markdownContent, setMarkdownContent] = useState<string>('');
  const [mdStatus, setMdStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle');
  const [showMarkdown, setShowMarkdown] = useState<boolean>(false);

  useEffect(() => {
    const found = projects.find((p) => p.slug === slug);
    setProject(found);
    setShowMarkdown(false);
    setMarkdownContent('');

    if (found) {
      setMdStatus('loading');
      fetch(`/content/proceso/${found.slug}.md`)
        .then((res) => {
          if (!res.ok) throw new Error('No se pudo cargar la bitácora');
          return res.text();
        })
        .then((text) => {
          setMarkdownContent(text);
          setMdStatus('loaded');
        })
        .catch(() => {
          setMarkdownContent('');
          setMdStatus('error');
        });
    } else {
      setMdStatus('idle');
    }
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          No encontramos ese proyecto
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Es posible que el enlace esté desactualizado o que el proyecto haya cambiado de nombre.
        </p>
        <Link
          to="/proyectos"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver al catálogo de proyectos</span>
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const isCompletedLink = (url?: string) => Boolean(url && !url.includes('COMPLETAR'));

  const quickSections = [
    { id: 'resumen', label: 'Resumen' },
    ...(project.hardwareBom ? [{ id: 'bom', label: 'Materiales (BOM)' }] : []),
    { id: 'arquitectura', label: 'Arquitectura' },
    { id: 'proceso', label: 'Línea de tiempo' },
    { id: 'ux', label: 'Criterios UX' },
    { id: 'ia', label: 'Flujo con IA' },
    { id: 'resultados', label: 'Resultados' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Breadcrumbs (Arquitectura de información — Guía UX p. 9) */}
      <Breadcrumbs
        items={[
          { label: 'Proyectos', to: '/proyectos' },
          { label: project.title },
        ]}
      />

      {/* Project Header */}
      <header className="space-y-4 pb-8 border-b border-violet-100 dark:border-violet-900/60">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 dark:bg-violet-950 text-violet-800 dark:text-violet-200">
            {project.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg font-medium text-violet-700 dark:text-violet-300 max-w-[65ch]">
          {project.subtitle}
        </p>

        {/* Metadata pill bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="p-3.5 rounded-xl bg-violet-50/70 dark:bg-[#161324] border border-violet-100 dark:border-violet-900/40">
            <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Fecha
            </div>
            <p className="mt-0.5">{project.date}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-violet-50/70 dark:bg-[#161324] border border-violet-100 dark:border-violet-900/40">
            <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Rol
            </div>
            <p className="mt-0.5">{project.role}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-violet-50/70 dark:bg-[#161324] border border-violet-100 dark:border-violet-900/40">
            <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" /> Equipo
            </div>
            <p className="mt-0.5">{project.team}</p>
          </div>
        </div>

        {/* Action Buttons / Links (microcopy claro sin jerga interna) */}
        <div className="flex flex-wrap items-center gap-3 pt-4">
          {isCompletedLink(project.demoUrl) ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-500/25 transition-all"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Abrir demo en producción</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo pública en preparación</span>
            </span>
          )}

          {isCompletedLink(project.repoUrl) ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-[#161324] border border-violet-200 dark:border-violet-800 hover:bg-violet-50 transition-all"
            >
              <GithubIcon className="w-4 h-4 text-violet-500" />
              <span>Ver código en GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Repositorio disponible bajo solicitud</span>
            </span>
          )}
        </div>

        {/* Índice rápido de escaneo (Guía UX p. 3: la gente escanea antes de leer) */}
        <nav aria-label="Secciones de este proyecto" className="pt-4 no-print">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
              Ir a:
            </span>
            {quickSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#161324] text-slate-700 dark:text-slate-300 border border-violet-100 dark:border-violet-900/60 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
              >
                {sec.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* Overview & Objectives */}
      <section id="resumen" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Resumen ejecutivo y contexto
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
            {project.summary}
          </p>

          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Objetivos específicos
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {project.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Featured Image */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-violet-100 dark:border-violet-900/60 shadow-md bg-violet-50 dark:bg-[#161324]">
          <img
            src={project.image}
            alt={`Vista principal del proyecto ${project.title}`}
            className="w-full h-auto object-cover max-h-72"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
      </section>

      {/* Hardware BOM if available */}
      {project.hardwareBom && (
        <section id="bom" className="scroll-mt-24 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-violet-600" aria-hidden="true" />
            <span>Lista de materiales y recursos (BOM)</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-violet-100 dark:border-violet-900/60 bg-white dark:bg-[#161324]">
            <table className="w-full text-left text-xs">
              <thead className="bg-violet-50 dark:bg-violet-950/60 border-b border-violet-100 dark:border-violet-900/40 text-violet-900 dark:text-violet-300 font-bold uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-4 py-3">Componente</th>
                  <th scope="col" className="px-4 py-3">Especificación técnica</th>
                  <th scope="col" className="px-4 py-3">Cantidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100 dark:divide-violet-900/40 text-slate-600 dark:text-slate-300">
                {project.hardwareBom.map((bom, index) => (
                  <tr key={index} className="hover:bg-violet-50/40 dark:hover:bg-violet-950/20">
                    <td className="px-4 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                      {bom.item}
                    </td>
                    <td className="px-4 py-2.5">{bom.spec}</td>
                    <td className="px-4 py-2.5 font-mono font-medium">{bom.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Architecture Section */}
      <section id="arquitectura" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-violet-600" aria-hidden="true" />
          <span>Arquitectura técnica e integración</span>
        </h2>
        <ArchitectureDiagram
          description={project.architecture.description}
          flow={project.architecture.flow}
          techDetails={project.architecture.techDetails}
        />
      </section>

      {/* Chronological Process Timeline */}
      <section id="proceso" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Línea de tiempo del proceso de ingeniería
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Hitos cronológicos, decisiones tomadas, problemas reales de taller y cómo se resolvieron.
          </p>
        </div>
        <Timeline items={project.timeline} />
      </section>

      {/* UX & Accessibility Considerations (Integrado de Guía Integral de UX) */}
      <section
        id="ux"
        className="scroll-mt-24 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#161324] border border-violet-200/70 dark:border-violet-900/60 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            <span>Criterios de UX y accesibilidad aplicados</span>
          </h2>
          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-violet-100 dark:bg-violet-950 text-violet-800 dark:text-violet-200">
            {project.uxConsiderations.domain}
          </span>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.uxConsiderations.principlesApplied.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-violet-800 dark:text-violet-300 font-medium pt-3 border-t border-violet-100 dark:border-violet-900/50">
          <strong>Heurísticas clave:</strong> {project.uxConsiderations.heuristicsHighlight}
        </p>
      </section>

      {/* AI Workflow Section */}
      <section
        id="ia"
        className="scroll-mt-24 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50/60 dark:from-[#181428] dark:to-[#120f1e] border border-violet-200/70 dark:border-violet-900/60 space-y-4"
      >
        <div className="flex items-center gap-2 text-violet-800 dark:text-violet-200 font-bold text-base">
          <Sparkles className="w-5 h-5 text-violet-600" aria-hidden="true" />
          <span>Flujo de trabajo y supervisión humana con IA</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
          {project.aiWorkflow.description}
        </p>

        <div className="space-y-2 pt-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Prompts y consultas de arquitectura clave
          </p>
          <div className="space-y-1.5">
            {project.aiWorkflow.promptsSummary.map((prompt, i) => (
              <div
                key={i}
                className="p-2.5 rounded-lg bg-white/85 dark:bg-[#1a172a] border border-violet-100 dark:border-violet-900/40 text-xs font-mono text-violet-900 dark:text-violet-300"
              >
                ↳ {prompt}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-violet-800 dark:text-violet-300 font-medium pt-2 border-t border-violet-200/60 dark:border-violet-900/40">
          <strong>Aprendizaje con IA:</strong> {project.aiWorkflow.learningsFromAI}
        </p>
      </section>

      {/* Results and Learnings */}
      <section id="resultados" className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            <span>Resultados obtenidos</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.resultsAndLearnings.results.map((res, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold" aria-hidden="true">✓</span>
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-500" aria-hidden="true" />
            <span>Aprendizajes principales</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.resultsAndLearnings.learnings.map((lea, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-violet-500 font-bold" aria-hidden="true">›</span>
                <span>{lea}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Markdown Field Log Toggle con manejo de estados (loading / error / loaded) */}
      <section className="space-y-4 pt-4 border-t border-violet-100 dark:border-violet-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-violet-600" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Bitácora técnica completa (Markdown)
            </h3>
          </div>
          <button
            type="button"
            aria-expanded={showMarkdown}
            aria-controls="markdown-log-panel"
            onClick={() => setShowMarkdown(!showMarkdown)}
            className="px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold bg-violet-100 dark:bg-violet-950 text-violet-800 dark:text-violet-200 hover:bg-violet-200 dark:hover:bg-violet-900 transition-colors cursor-pointer"
          >
            {showMarkdown ? 'Ocultar bitácora' : 'Abrir bitácora de campo'}
          </button>
        </div>

        {showMarkdown && (
          <div id="markdown-log-panel" className="pt-2">
            {mdStatus === 'loading' && (
              <div
                role="status"
                aria-live="polite"
                className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300"
              >
                <Loader2 className="w-4 h-4 animate-spin text-violet-600" aria-hidden="true" />
                <span>Cargando bitácora técnica del proyecto...</span>
              </div>
            )}

            {mdStatus === 'error' && (
              <div
                role="alert"
                className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold">No se pudo cargar el archivo Markdown externo.</p>
                  <p className="mt-1 opacity-90">
                    Podés consultar toda la documentación resumida en las secciones anteriores de esta misma página.
                  </p>
                </div>
              </div>
            )}

            {mdStatus === 'loaded' && markdownContent && (
              <MarkdownViewer content={markdownContent} />
            )}
          </div>
        )}
      </section>

      {/* Navegación secuencial entre proyectos (Regla pico-final y continuidad) */}
      <nav
        aria-label="Navegación entre proyectos"
        className="pt-8 border-t border-violet-100 dark:border-violet-900/60 grid grid-cols-1 sm:grid-cols-2 gap-4 no-print"
      >
        {prevProject ? (
          <Link
            to={`/proyectos/${prevProject.slug}`}
            className="p-4 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 hover:border-violet-400 transition-all flex items-center gap-3 group"
          >
            <ArrowLeft className="w-4 h-4 text-violet-500 shrink-0 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Proyecto anterior</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {prevProject.title}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            to={`/proyectos/${nextProject.slug}`}
            className="p-4 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 hover:border-violet-400 transition-all flex items-center justify-end gap-3 text-right group"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Siguiente proyecto</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-violet-500 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
};
