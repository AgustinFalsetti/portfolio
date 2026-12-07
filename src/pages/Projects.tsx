import React, { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { projects } from '../data/projects';
import { Layers, Cpu, Code2, Database, Search, X, RotateCcw } from 'lucide-react';

// Normalización tolerante a tildes y mayúsculas (Ley de Postel — Guía UX p. 4 y 9)
const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Todos', icon: Layers },
    { id: 'iot', label: 'IoT y Embebidos', icon: Cpu },
    { id: 'fullstack', label: 'Full-Stack Web', icon: Code2 },
    { id: 'frontend', label: 'Frontend y UI', icon: Code2 },
    { id: 'devops', label: 'Bases de Datos y DevOps', icon: Database },
  ];

  const filteredProjects = useMemo(() => {
    const query = normalizeText(searchQuery);
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;

      if (!query) return matchesCategory;

      const searchable = normalizeText(
        [
          project.title,
          project.subtitle,
          project.summary,
          project.categoryLabel,
          ...project.tags,
        ].join(' ')
      );
      return matchesCategory && searchable.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const hasActiveFilters = selectedCategory !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Proyectos' }]} />

      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 uppercase tracking-wider">
          <Layers className="w-4 h-4" aria-hidden="true" />
          <span>Portafolio de Proyectos</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Proyectos Documentados
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[65ch] leading-relaxed">
          Cada caso incluye contexto, problema real, arquitectura de datos, línea de tiempo de decisiones y problemas resueltos, criterios UX y aprendizajes.
        </p>
      </div>

      {/* Search + Category Filter Controls */}
      <div className="space-y-4 pb-4 border-b border-violet-100 dark:border-violet-900/60">
        {/* Search Input con etiqueta visible (Guía UX p. 32: nunca placeholder como etiqueta) */}
        <div className="max-w-md space-y-1.5">
          <label
            htmlFor="project-search"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Buscar por tecnología, herramienta o nombre
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ej: ESP32, FastAPI, PostgreSQL, MQTT, Morón..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl text-sm bg-white dark:bg-[#161324] text-slate-900 dark:text-white placeholder:text-slate-400 border border-violet-200 dark:border-violet-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Borrar búsqueda"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-violet-100 dark:hover:bg-violet-900/50 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filtrar proyectos por categoría"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25'
                    : 'bg-white dark:bg-[#161324] text-slate-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 border border-violet-100 dark:border-violet-900/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Region de resultados (Heurística #1: Visibilidad del estado) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <p aria-live="polite" role="status">
            Mostrando <strong>{filteredProjects.length}</strong> de{' '}
            <strong>{projects.length}</strong> proyectos
            {searchQuery.trim() ? ` para "${searchQuery.trim()}"` : ''}.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-semibold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restablecer filtros</span>
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid o Estado Vacío Útil (Guía UX p. 9 y 11) */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl p-10 text-center bg-white dark:bg-[#161324] border border-violet-200/70 dark:border-violet-900/60 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-300 mx-auto flex items-center justify-center">
            <Search className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              No encontramos proyectos con esos criterios
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Probá con otra tecnología (como ESP32, React, FastAPI o SQL Server) o quitá el filtro de categoría para ver el catálogo completo.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-500/20 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ver todos los proyectos</span>
          </button>
        </div>
      )}
    </div>
  );
};
