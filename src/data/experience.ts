export interface EducationItem {
  institution: string;
  title: string;
  period: string;
  location: string;
  status: string;
  description: string;
  competencies: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'Proyecto' | 'Académico' | 'Laboral';
  description: string;
  achievements: string[];
  techStack: string[];
}

export const educationList: EducationItem[] = [
  {
    institution: 'I.S.F.T. N° 176 - Morón',
    title: 'Tecnicatura Superior en Internet de las Cosas y Sistemas Embebidos',
    period: 'Marzo 2024 – Diciembre 2026',
    location: 'Belgrano 357, Morón, Provincia de Buenos Aires',
    status: 'Graduado — Carrera finalizada',
    description:
      'Formación técnico-profesional superior completa en adquisición de señales analógicas y digitales, diseño de circuitos impresos (PCBs), programación de microcontroladores (ESP32, Arduino), redes y protocolos IoT (ESP-NOW, MQTT, Wi-Fi, BLE), seguridad para IoT, administración de bases de datos, desarrollo de sistemas de IA y Prácticas Profesionalizantes I–IV.',
    competencies: [
      'Programación IoT y C/C++ para sistemas embebidos y microcontroladores.',
      'Diseño de circuitos impresos (PCB), manufactura aditiva 3D y electrónica aplicada.',
      'Seguridad para IoT, redes, protocolos e interfaces con cifrado TLS.',
      'Administración de bases de datos, desarrollo de sistemas de IA e inglés técnico.'
    ]
  },
  {
    institution: 'Instituto Nuestra Señora del Buen Viaje',
    title: 'Secundario con Orientación en Economía y Administración',
    period: 'Marzo 2009 – Noviembre 2015',
    location: 'Belgrano 357, Morón, Provincia de Buenos Aires',
    status: 'Completado',
    description:
      'Formación secundaria orientada a gestión administrativa, organización empresarial y bases contables.',
    competencies: [
      'Gestión administrativa y financiera básica.',
      'Comunicación, trabajo en equipo y organización de recursos.'
    ]
  }
];

export const experienceList: ExperienceItem[] = [
  {
    role: 'Co-desarrollador de Hardware y Firmware',
    organization: 'Proyecto MIMIC MANUS (Glove Hand IoT)',
    period: 'Abril 2025 – Noviembre 2026',
    location: 'I.S.F.T. N° 176 - Morón',
    type: 'Proyecto',
    description:
      'Lideré el diseño e implementación del firmware de baja latencia en ESP32 para teleoperación háptica mediante protocolo ESP-NOW y pasarela MQTT. Diseñé las placas PCB de distribución de potencia y el módulo transmisor del guante.',
    achievements: [
      'Enlace de comunicación con latencia imperceptible (<10 ms) entre guante y mano robótica.',
      'Resolución de fallas críticas de hardware (picos de corriente de servos y conflicto ADC2 con Wi-Fi).',
      'Despliegue de dashboard web en Netlify accesible desde dispositivos móviles.'
    ],
    techStack: ['ESP32', 'ESP-NOW', 'MQTT TLS', 'C++', 'Proteus PCB', 'PLA 3D', 'Netlify']
  },
  {
    role: 'Desarrollador Full-Stack',
    organization: 'Plataforma Cívica Morón Responde',
    period: 'Septiembre 2026 – Octubre 2026',
    location: 'Municipio de Morón',
    type: 'Proyecto',
    description:
      'Diseñé y construí de punta a punta una plataforma cívica municipal para el reporte y seguimiento de incidencias urbanas con mapa interactivo y geocercado territorial estricto.',
    achievements: [
      'API REST con FastAPI, SQLAlchemy y autenticación JWT con 6/6 pruebas Pytest aprobadas.',
      'Frontend responsive en React 18 con sistema de diseño municipal y Leaflet.',
      'Migración de base de datos a PostgreSQL en Neon Cloud y despliegue continuo en Vercel.'
    ],
    techStack: ['React', 'FastAPI', 'PostgreSQL Neon', 'Tailwind CSS', 'Leaflet', 'Vercel']
  },
  {
    role: 'Emprendedor y Gestión Integral',
    organization: 'Augustus (Emprendimiento Gastronómico)',
    period: 'Marzo 2025 – Actualidad',
    location: 'Morón, Buenos Aires',
    type: 'Laboral',
    description:
      'Dirección integral de microemprendimiento gastronómico propio, abarcando planificación, producción, administración y relación directa con clientes.',
    achievements: [
      'Gestión autónoma de punta a punta: compras, costos, producción y entregas.',
      'Adaptación ágil a la demanda y fidelización de clientes locales.'
    ],
    techStack: ['Gestión de negocio', 'Administración', 'Atención al cliente']
  },
  {
    role: 'Empleado de Depósito y Redes',
    organization: 'Ferretería Azabache',
    period: 'Abril 2024 – Febrero 2025',
    location: 'Av. Vergara 1519, Villa Tesei',
    type: 'Laboral',
    description:
      'Responsable del control permanente de inventario en depósito y de la creación de contenido digital para redes sociales del comercio.',
    achievements: [
      'Ordenamiento y seguimiento continuo de stock de mercadería.',
      'Producción de contenido para canales digitales y redes sociales.'
    ],
    techStack: ['Control de stock', 'Redes sociales', 'Organización']
  },
  {
    role: 'Empleado de Atención al Cliente',
    organization: 'BOTON LAN',
    period: 'Febrero 2016 – Julio 2023',
    location: '25 de Mayo 313, Morón',
    type: 'Laboral',
    description:
      'Más de 7 años de experiencia en atención personalizada al público, gestión de caja, control de stock y reposición de mercadería.',
    achievements: [
      'Atención personalizada y resolución efectiva de consultas de clientes.',
      'Responsabilidad sostenida sobre arqueo de caja e inventario.'
    ],
    techStack: ['Atención al cliente', 'Control de caja', 'Inventario']
  },
  {
    role: 'Asistente en Colonia de Vacaciones',
    organization: 'Club Deportivo Morón',
    period: 'Diciembre 2013 – Marzo 2014',
    location: 'Castelar, Buenos Aires',
    type: 'Laboral',
    description:
      'Asistencia en coordinación de actividades recreativas, organización de materiales de trabajo y cuidado infantil.',
    achievements: [
      'Trabajo colaborativo en equipo y organización logística diaria.'
    ],
    techStack: ['Trabajo en equipo', 'Organización']
  }
];
