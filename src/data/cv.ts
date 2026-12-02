export interface CvLink {
  label: string;
  url: string;
}

export interface CvAnchor {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  roadmap: string;
  cv: string;
  summary: string;
}

export interface ArchitectureItem {
  title: string;
  description: string;
  links: CvAnchor[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  clients?: string;
}

export interface Project {
  id: string;
  name: string;
  stack: string;
  description: string;
  architecture: string;
  links: CvLink[];
  private?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export const profile: Profile = {
  name: 'Jesús Fajardo',
  role: 'Senior Software Engineer · Backend & Full Stack',
  location: 'Barcelona, España',
  email: 'jesfaj7@gmail.com',
  phone: '+34 671 170 577',
  linkedin: 'https://linkedin.com/in/jesus-fajardo-46873817',
  github: 'https://github.com/basshamut',
  roadmap: 'https://roadmap.sh/u/jesfaj7',
  cv: '/CV_Jesus_Fajardo.pdf',
  summary:
    'Ingeniero de Software Senior con más de 15 años de experiencia en backend empresarial con Java y Spring Boot, y foco creciente en arquitectura de software: diseño de estructuras de proyecto (layered y clean architecture), descomposición de monolitos en microservicios y definición de stacks completos de principio a fin. He llevado esas decisiones desde el diseño hasta producción en AWS, GCP y Kubernetes, con pipelines CI/CD. Complemento el backend con frontend moderno en React y TypeScript. Pragmático, orientado a la mantenibilidad y a la entrega continua de valor.'
};

export const architecture: ArchitectureItem[] = [
  {
    title: 'Clean y Layered Architecture',
    description: 'Diseño de estructuras de proyecto backend.',
    links: [{ label: 'NTT DATA', href: '#exp-ntt-data' }]
  },
  {
    title: 'Monolito → microservicios',
    description: 'Descomposición y migración de legacy a servicios modernos.',
    links: [
      { label: 'NTT DATA', href: '#exp-ntt-data' },
      { label: 'Atomo Gaming', href: '#proyecto-atomo-gaming' }
    ]
  },
  {
    title: 'Multi-tenant + RBAC',
    description: 'Diseño de acceso y aislamiento de datos.',
    links: [
      { label: 'ResiManager', href: '#proyecto-resimanager' },
      { label: 'SILENCE', href: '#exp-silence' }
    ]
  },
  {
    title: 'Definición de stack end-to-end',
    description: 'Selección y justificación de tecnologías, de la base de datos al despliegue.',
    links: [
      { label: 'OpenEduGo', href: '#proyecto-openedugo' },
      { label: 'Virtual Karate Dojo', href: '#proyecto-virtual-karate-dojo' },
      { label: 'ResiManager', href: '#proyecto-resimanager' },
      { label: 'Grúas Tre-Mart', href: '#proyecto-gruas-tre-mart' }
    ]
  }
];

export const experience: Experience[] = [
  {
    id: 'exp-altia',
    company: 'Altia',
    role: 'Ingeniero de Software',
    period: 'Jul 2025 — Actualidad',
    location: 'Barcelona',
    bullets: [
      'Desarrollo full-stack en microservicios (Java/Spring Boot, Node.js, Angular) con despliegue en Docker y Kubernetes mediante pipelines CI/CD.',
      'Propuse mejoras en procesos de desarrollo y despliegue.'
    ],
    clients: 'Kids and Us, Madrid Digital'
  },
  {
    id: 'exp-silence',
    company: 'SILENCE Urban Ecomobility',
    role: 'Java Developer',
    period: 'Dic 2024 — Jun 2025',
    location: 'Barcelona',
    bullets: [
      'Desarrollo y mantenimiento de servicios REST (Java, Spring Boot) como microservicios en Kubernetes, con bases de datos multi-tenant en GCP.',
      'Pruebas unitarias y de integración (JUnit, Mockito).'
    ]
  },
  {
    id: 'exp-ntt-data',
    company: 'NTT DATA',
    role: 'Senior Software Engineer',
    period: 'Ene 2019 — Dic 2024',
    location: 'Barcelona',
    bullets: [
      'Diseñé la estructura de proyectos backend aplicando arquitectura en capas y clean architecture, para estandarizar la organización del código y mejorar su mantenibilidad.',
      'Participé en la descomposición de monolitos en microservicios, definiendo límites entre servicios y contratos REST.',
      'Optimicé el rendimiento con Redis como capa de caché.',
      'Automaticé pipelines CI/CD (Jenkins, Bamboo, GitHub Actions) en entornos AWS.'
    ],
    clients: 'SEAT, Correos, ULMA, INDITEX'
  },
  {
    id: 'exp-posma',
    company: 'Posma Group / Neuvoo',
    role: 'Developer',
    period: 'Oct 2013 — Mar 2019',
    location: 'Caracas',
    bullets: [
      'Full-stack: minería de datos a gran escala con CasperJS/PHP, servicios REST, administración Apache. Stack: PHP, JS, ElasticSearch, RabbitMQ, MySQL.'
    ]
  },
  {
    id: 'exp-infosoft',
    company: 'Infosoft',
    role: 'Java Developer',
    period: 'Abr 2013 — Oct 2013',
    location: 'Venezuela',
    bullets: [
      'Web Services sobre Oracle WebLogic (OSB/Java) para Mercantil Seguros. JSF 2.0, PrimeFaces, Spring, PL/SQL.'
    ]
  },
  {
    id: 'exp-tcs',
    company: 'TCS',
    role: 'Consultor e Integrador de Sistemas',
    period: 'Abr 2008 — Abr 2013',
    location: 'Venezuela',
    bullets: [
      'Soluciones Java y Oracle para Movilnet, Digitel y Movistar. Web Services, JSF, PL/SQL, estimación y coordinación de equipos.'
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'proyecto-atomo-gaming',
    name: 'Atomo Gaming',
    stack: 'Java 21 · Groovy · Spring Boot 3 · React 18/19 · Angular · Redis',
    description:
      'Plataforma multi-marca de casino, apuestas deportivas y lotería (Ecuador, Panamá, Centroamérica).',
    architecture:
      'asesoría y definición de las bases de configuración y de la estrategia de migración de legacy a servicios modernos (Java 21, React, Angular, Redis), con implementación posterior: monolitos Spring Boot con Vue 2 embebido pasaron a frontends desacoplados, API Gateway unificado y microservicios por dominio (core, pagos, juegos, reportes, CMS, jobs). Despliegue en AWS EKS con GitLab CI. Integraciones con proveedores de pago (10+), KYC, CRM y proveedores de juego.',
    links: [],
    private: true
  },
  {
    id: 'proyecto-resimanager',
    name: 'ResiManager',
    stack: 'Java 21 · Spring Boot 3 · React 19 · Vite · AdminLTE 3',
    description: 'Gestión integral de condominios.',
    architecture:
      'definición completa del stack. Multi-tenant con RBAC de permisos granulares, autenticación JWT con cookies HttpOnly, migraciones con Flyway sobre PostgreSQL, API desplegada en Koyeb y SPA en Vercel.',
    links: [
      { label: 'SPA', url: 'https://github.com/Floor5AndHalfSoftware/resimanager-spa' },
      { label: 'Backoffice', url: 'https://github.com/Floor5AndHalfSoftware/resimanager-backoffice' }
    ]
  },
  {
    id: 'proyecto-gruas-tre-mart',
    name: 'Grúas Tre-Mart',
    stack: 'Java 21 · Spring Boot 3 · MongoDB · React · Astro · Capacitor',
    description: 'Gestión de servicios de grúas.',
    architecture:
      'definición completa del stack. API REST con geolocalización, SPA con mapas Leaflet y autenticación Supabase, precios por peso/distancia, app Android con Capacitor, landing en Astro + Tailwind, despliegue en Docker.',
    links: [
      { label: 'Landing', url: 'https://github.com/basshamut/gruas-tremart-landing' },
      { label: 'SPA', url: 'https://github.com/basshamut/gruastremart-spa' },
      { label: 'API', url: 'https://github.com/basshamut/gruastremart-core-api' }
    ]
  },
  {
    id: 'proyecto-openedugo',
    name: 'OpenEduGo',
    stack: 'Java 17 · Spring Boot 3.4 · React 19 · Vite · PrimeReact · PostgreSQL',
    description: 'Sistema de gestión educativa (académico, administrativo, financiero).',
    architecture:
      'definición completa del stack, enfoque de microlito, JWT + Spring Security, migraciones Flyway, documentación Swagger/OpenAPI.',
    links: [
      { label: 'Frontend', url: 'https://github.com/Undergrub/ft_openedugo' },
      { label: 'Backend', url: 'https://github.com/Undergrub/bk_openedugo' }
    ]
  },
  {
    id: 'proyecto-virtual-karate-dojo',
    name: 'Virtual Karate Dojo',
    stack: 'Kotlin · Spring Boot 3 · MongoDB · React 18 · PrimeReact',
    description: 'Venta y gestión de clases de karate online.',
    architecture:
      'definición completa del stack. Pagos con Stripe Checkout, imágenes con Cloudinary, notificaciones con Spring Mail, rate limiting con Caffeine, monitoreo con Prometheus + Actuator, pruebas con Cucumber.',
    links: [
      { label: 'Frontend', url: 'https://github.com/basshamut/virtual-karate-dojo' },
      { label: 'Backend', url: 'https://github.com/basshamut/virtual-karate-dojo-api' }
    ]
  }
];

export const skills: SkillGroup[] = [
  {
    title: 'Arquitectura & Diseño',
    items: [
      'Clean Architecture',
      'Layered Architecture',
      'Microservicios',
      'API Gateway',
      'Multi-tenant',
      'RBAC',
      'SOLID',
      'REST'
    ]
  },
  {
    title: 'Lenguajes & Backend',
    items: [
      'Java 8/11/17/21',
      'Kotlin',
      'Groovy',
      'Spring Boot 3',
      'Spring Security',
      'Spring Data',
      'Node.js',
      'PHP',
      'Python',
      'REST',
      'Microservicios',
      'API Gateway'
    ]
  },
  {
    title: 'Frontend',
    items: [
      'React 18/19',
      'TypeScript',
      'Angular',
      'Vue.js 2',
      'Vite',
      'Redux Toolkit',
      'TanStack Query',
      'Zustand',
      'PrimeReact',
      'TailwindCSS',
      'Astro',
      'PWA',
      'Capacitor'
    ]
  },
  {
    title: 'Bases de Datos',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Oracle',
      'SQL Server',
      'Redis',
      'ElasticSearch',
      'Flyway',
      'PL/SQL'
    ]
  },
  {
    title: 'Cloud & Infra',
    items: [
      'AWS (EC2, S3, Lambda, EKS)',
      'GCP (Cloud Run, Cloud SQL)',
      'Docker',
      'Kubernetes',
      'OpenShift',
      'Koyeb',
      'Vercel',
      'Supabase'
    ]
  },
  {
    title: 'CI/CD & DevOps',
    items: ['GitLab CI/CD', 'Jenkins', 'GitHub Actions', 'Bamboo', 'Git']
  },
  {
    title: 'Testing & Monitoreo',
    items: ['JUnit 4/5', 'Mockito', 'Cucumber', 'Swagger/OpenAPI', 'Prometheus', 'Actuator']
  }
];

export const education: Education[] = [
  {
    school: 'IUT-RC "Dr. Federico Rivero Palacio"',
    degree: 'T.S.U. en Análisis y Diseño de Sistemas',
    period: '2002 — 2007'
  }
];

export const certifications: string[] = [
  'Curso RESTful Java Spring Boot',
  'Desarrollo Web con Spring 4',
  'AWS Curso Básico para Desarrolladores Web',
  'Docker for the Absolute Beginner – Hands On – DevOps',
  'Curso Básico de MongoDB'
];
