import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Heart, FileText, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/5491158609004?text=' +
    encodeURIComponent('Hola Agustín, vi tu portfolio web y me gustaría ponerme en contacto.');

  return (
    <footer className="w-full max-w-full overflow-x-clip border-t border-violet-100 dark:border-violet-950 bg-white/70 dark:bg-[#0a0810] text-slate-600 dark:text-slate-400 py-12 transition-colors duration-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Identity */}
          <div className="md:col-span-2 space-y-3 min-w-0">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg">
              <span className="w-7 h-7 shrink-0 rounded-lg bg-violet-600 flex items-center justify-center text-white text-xs font-bold">
                AF
              </span>
              <span className="break-words">Agustín Fernando Falsetti</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[60ch] leading-relaxed">
              Técnico Superior en Internet de las Cosas y Sistemas Embebidos (graduado en el I.S.F.T. N° 176 - Morón) y desarrollador Full-Stack. Combino hardware físico (sensores, microcontroladores, PCBs) con plataformas web accesibles y centradas en las personas.
            </p>
            <div className="flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Disponible para proyectos, pasantías y desarrollo tecnológico</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/sobre-mi" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Sobre mí y currículum
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Proyectos documentados
                </Link>
              </li>
              <li>
                <Link to="/proceso" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Metodología y UX
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Contacto directo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials (sin mailto redundante: lleva al formulario de contacto o WhatsApp) */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Conexión
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-violet-500" aria-hidden="true" />
                  <span>Contacto</span>
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/AgustinFalsetti"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-violet-500" />
                  <span>Perfil de GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/agustin-falsetti-7006302b6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-violet-500" />
                  <span>Perfil de LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/CV-Agustin-Falsetti-2026.pdf"
                  download="CV-Agustin-Falsetti-2026.pdf"
                  className="inline-flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <FileText className="w-4 h-4 text-violet-500" aria-hidden="true" />
                  <span>Descargar CV en PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-violet-100 dark:border-violet-950/70 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Agustín Fernando Falsetti. Diseñado con criterios WCAG 2.2 AA y sin patrones oscuros.</p>
          <p className="flex items-center gap-1 shrink-0">
            Hecho con <Heart className="w-3.5 h-3.5 text-violet-500 fill-violet-500 inline" aria-hidden="true" /> en Morón, Buenos Aires
          </p>
        </div>
      </div>
    </footer>
  );
};
