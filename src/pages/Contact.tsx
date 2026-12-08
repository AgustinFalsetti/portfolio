import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  MapPin,
  Send,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../components/SocialIcons';
import { Breadcrumbs } from '../components/Breadcrumbs';
import confetti from 'canvas-confetti';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorDetail, setErrorDetail] = useState<string>('');

  const email = 'agustin.fer.falsetti96@gmail.com';
  const phoneDisplay = '(+54) 11 5860-9004';
  const whatsappUrl =
    'https://wa.me/5491158609004?text=' +
    encodeURIComponent('Hola Agustín, vi tu portfolio web y me gustaría ponerme en contacto.');

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Ingresá tu nombre (al menos 2 caracteres).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Ingresá un correo válido, por ejemplo nombre@dominio.com.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Contame brevemente tu consulta (mínimo 10 caracteres).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honey) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setErrorDetail(
        'El servicio de envío automático no está disponible en este entorno. Podés escribirme directo por WhatsApp acá abajo.'
      );
      return;
    }

    setStatus('submitting');
    setErrorDetail('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          subject: form.subject.trim()
            ? `[Portfolio] ${form.subject.trim()}`
            : `[Portfolio] Nuevo mensaje de ${form.name.trim()}`,
          message: form.message.trim(),
          to_name: 'Agustín Falsetti',
          to_email: email,
        },
        { publicKey }
      );

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '', honey: '' });

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        confetti({
          particleCount: 50,
          spread: 65,
          origin: { y: 0.7 },
          colors: ['#8b5cf6', '#a78bfa', '#10b981'],
        });
      }
    } catch {
      setStatus('error');
      setErrorDetail(
        'No pudimos enviar el mensaje automáticamente en este momento. Intentá de nuevo o escribime directo por WhatsApp.'
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs items={[{ label: 'Contacto' }]} />

      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-950 text-violet-800 dark:text-violet-200">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Contacto directo</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Hablemos sobre proyectos y tecnología
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Estoy disponible para oportunidades laborales, proyectos de IoT, sistemas embebidos y desarrollo web full-stack. Escribime desde el formulario o directo por WhatsApp.
        </p>
      </div>

      {/* Formulario de contacto con EmailJS */}
      <section
        aria-labelledby="inbox-heading"
        className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#161324] border border-violet-200/70 dark:border-violet-900/60 shadow-sm space-y-6"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-violet-700 dark:text-violet-300 font-bold text-lg">
            <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
            <h2 id="inbox-heading">Enviar mensaje por correo</h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Los campos marcados con <span className="text-violet-600 font-bold">*</span> son obligatorios. Tu consulta llega directo a mi casilla.
          </p>
        </div>

        {status === 'success' ? (
          <div
            role="status"
            aria-live="polite"
            className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 space-y-4 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                ¡Mensaje enviado con éxito!
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-300 max-w-md mx-auto leading-relaxed">
                Gracias por escribirme. Recibí tu consulta en mi correo y te voy a responder a la brevedad.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 transition-colors cursor-pointer"
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5 max-w-2xl">
            <input
              type="text"
              name="honey"
              value={form.honey}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {/* Nombre */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Tu nombre <span className="text-violet-600">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Ej: Laura Gómez"
                className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm bg-violet-50/30 dark:bg-[#100d1b] text-slate-900 dark:text-white placeholder:text-slate-400 border transition-colors ${
                  errors.name
                    ? 'border-red-400 focus-visible:ring-red-500'
                    : 'border-violet-200 dark:border-violet-800/80 focus-visible:ring-violet-500'
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Tu correo electrónico <span className="text-violet-600">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="Ej: nombre@empresa.com"
                className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm bg-violet-50/30 dark:bg-[#100d1b] text-slate-900 dark:text-white placeholder:text-slate-400 border transition-colors ${
                  errors.email
                    ? 'border-red-400 focus-visible:ring-red-500'
                    : 'border-violet-200 dark:border-violet-800/80 focus-visible:ring-violet-500'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Asunto (opcional) */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Asunto <span className="text-slate-400 font-normal">(opcional)</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Ej: Propuesta laboral, consulta técnica o proyecto IoT"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm bg-violet-50/30 dark:bg-[#100d1b] text-slate-900 dark:text-white placeholder:text-slate-400 border border-violet-200 dark:border-violet-800/80 focus-visible:ring-violet-500 transition-colors"
              />
            </div>

            {/* Mensaje */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Mensaje <span className="text-violet-600">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Contame en qué puedo ayudarte o sobre qué proyecto querés conversar..."
                className={`w-full px-4 py-3 rounded-xl text-sm bg-violet-50/30 dark:bg-[#100d1b] text-slate-900 dark:text-white placeholder:text-slate-400 border transition-colors resize-y ${
                  errors.message
                    ? 'border-red-400 focus-visible:ring-red-500'
                    : 'border-violet-200 dark:border-violet-800/80 focus-visible:ring-violet-500'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                <p>{errorDetail}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-violet-500/25 transition-all active:scale-98 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Enviando mensaje...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar mensaje</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md shadow-emerald-500/25 transition-all active:scale-98"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Enviar WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </section>

      {/* Tarjeta destacada de WhatsApp directo */}
      <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Respuesta rápida por WhatsApp
          </p>
          <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {phoneDisplay}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Al tocar el botón se abre WhatsApp directamente con mi número.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md shadow-emerald-500/25 transition-all active:scale-95 shrink-0"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>Enviar WhatsApp</span>
        </a>
      </div>

      {/* Social and Institutional Connections */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a
          href="https://github.com/AgustinFalsetti"
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 shadow-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700 transition-all group flex flex-col justify-between space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-950 flex items-center justify-center text-violet-700 dark:text-violet-300 group-hover:scale-105 transition-transform">
            <GithubIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-base">GitHub</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Repositorios, código fuente y colaboraciones.
            </p>
          </div>
          <span className="text-xs font-semibold text-violet-700 dark:text-violet-300 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Abrir perfil en GitHub ›
          </span>
        </a>

        <a
          href="https://www.linkedin.com/in/agustin-falsetti-7006302b6/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 shadow-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700 transition-all group flex flex-col justify-between space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-950 flex items-center justify-center text-violet-700 dark:text-violet-300 group-hover:scale-105 transition-transform">
            <LinkedinIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-base">LinkedIn</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Conexión profesional y trayectoria académica.
            </p>
          </div>
          <span className="text-xs font-semibold text-violet-700 dark:text-violet-300 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Conectar en LinkedIn ›
          </span>
        </a>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#161324] border border-violet-100 dark:border-violet-900/60 shadow-xs flex flex-col justify-between space-y-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-950 flex items-center justify-center text-violet-700 dark:text-violet-300">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-base">Ubicación</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Morón, Provincia de Buenos Aires, Argentina. I.S.F.T. N° 176.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Zona Oeste / Remoto
          </span>
        </div>
      </div>
    </div>
  );
};
