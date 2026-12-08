import React, { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { projects } from '../data/projects';
import { Layers, Cpu, Code2, Database } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos', icon: Layers },
    { id: 'iot', label: 'IoT y Embebidos', icon: Cpu },
    { id: 'fullstack', label: 'Full-Stack Web', icon: Code2 },
    { id: 'frontend', label: 'Frontend y UI', icon: Code2 },
    { id: 'devops', label: 'Bases de Datos y DevOps', icon: Database },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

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

      {/* Category Filter Tabs */}
      <div className="space-y-3 pb-4 border-b border-violet-100 dark:border-violet-900/60">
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
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25'
                    : 'bg-white dark:bg-[#161324] text-slate-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 border border-violet-100 dark:border-violet-900/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
