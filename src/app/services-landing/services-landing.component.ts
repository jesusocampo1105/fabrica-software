import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeoService } from '../services/seo.service';

interface ServicePage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  heroTitle: string;
  heroDesc: string;
  icon: string;
  features: { icon: string; title: string; desc: string }[];
  technologies: string[];
  process: { step: string; title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

const SERVICES: Record<string, ServicePage> = {
  'desarrollo-web': {
    slug: 'desarrollo-web',
    title: 'Desarrollo Web',
    metaTitle: 'Desarrollo Web Profesional en Colombia | CreamosTuPagina',
    metaDesc: 'Creamos páginas web y aplicaciones web profesionales con Angular, React y Vue.js. Diseño responsive, SEO optimizado y alto rendimiento. Cotización gratis.',
    heroTitle: 'Desarrollo Web Profesional',
    heroDesc: 'Creamos sitios web y aplicaciones web modernas que convierten visitantes en clientes. Diseño responsive, optimizados para SEO y con rendimiento excepcional.',
    icon: 'bi-globe',
    features: [
      { icon: 'bi-phone', title: 'Diseño Responsive', desc: 'Tu sitio web se ve perfecto en cualquier dispositivo: móvil, tablet y desktop.' },
      { icon: 'bi-search', title: 'SEO Optimizado', desc: 'Implementamos las mejores prácticas de SEO para que Google te encuentre primero.' },
      { icon: 'bi-speedometer2', title: 'Alto Rendimiento', desc: 'Carga en menos de 2 segundos. Optimizamos cada aspecto para máxima velocidad.' },
      { icon: 'bi-shield-check', title: 'Seguridad SSL', desc: 'Certificado SSL incluido. Tu sitio web protegido con las últimas medidas de seguridad.' },
      { icon: 'bi-graph-up-arrow', title: 'Analytics Integrado', desc: 'Google Analytics configurado para que midas el impacto de tu inversión desde el día uno.' },
      { icon: 'bi-pencil-square', title: 'Panel Administrable', desc: 'Actualiza contenido, imágenes y textos sin necesidad de conocimientos técnicos.' }
    ],
    technologies: ['Angular', 'React', 'Vue.js', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB'],
    process: [
      { step: '01', title: 'Consulta Gratuita', desc: 'Analizamos tu negocio, objetivos y competencia para diseñar la estrategia perfecta.' },
      { step: '02', title: 'Diseño UI/UX', desc: 'Creamos mockups y prototipos interactivos para que veas tu sitio antes de programarlo.' },
      { step: '03', title: 'Desarrollo', desc: 'Programamos con las mejores tecnologías, entregas parciales cada semana.' },
      { step: '04', title: 'Lanzamiento', desc: 'Testing completo, configuración de hosting, SSL y lanzamiento con soporte continuo.' }
    ],
    faq: [
      { q: '¿Cuánto cuesta una página web profesional?', a: 'Desde $499 USD para sitios informativos hasta $5,000+ USD para aplicaciones web complejas. El precio depende de las funcionalidades que necesites.' },
      { q: '¿Cuánto tiempo toma crear mi sitio web?', a: 'Un sitio web informativo toma 2-4 semanas. Una aplicación web compleja puede tomar 2-4 meses.' },
      { q: '¿Incluyen hosting y dominio?', a: 'Sí, te asesoramos y configuramos el hosting y dominio. El primer año puede estar incluido según el plan elegido.' }
    ]
  },
  'apps-moviles': {
    slug: 'apps-moviles',
    title: 'Apps Móviles',
    metaTitle: 'Desarrollo de Apps Móviles iOS y Android | CreamosTuPagina',
    metaDesc: 'Desarrollamos aplicaciones móviles nativas y multiplataforma con Flutter y React Native. Apps para iOS y Android con una sola base de código. Cotización gratis.',
    heroTitle: 'Desarrollo de Apps Móviles',
    heroDesc: 'Creamos aplicaciones móviles multiplataforma que funcionan en iOS y Android con un solo desarrollo, reduciendo costos y tiempo de lanzamiento.',
    icon: 'bi-phone',
    features: [
      { icon: 'bi-phone', title: 'iOS y Android', desc: 'Una sola base de código para ambas plataformas. Reduce costos hasta un 40%.' },
      { icon: 'bi-speedometer2', title: 'Rendimiento Nativo', desc: 'Apps que se sienten nativas con animaciones fluidas y tiempos de carga instantáneos.' },
      { icon: 'bi-bell', title: 'Notificaciones Push', desc: 'Mantén a tus usuarios engaged con notificaciones personalizadas y segmentadas.' },
      { icon: 'bi-cloud-arrow-up', title: 'Backend en la Nube', desc: 'APIs robustas y escalables que soportan desde 100 hasta millones de usuarios.' },
      { icon: 'bi-shop', title: 'Publicación en Stores', desc: 'Nos encargamos de publicar tu app en App Store y Google Play Store.' },
      { icon: 'bi-bar-chart', title: 'Analytics Integrado', desc: 'Métricas de uso, retención y engagement para tomar decisiones basadas en datos.' }
    ],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'AWS', 'REST APIs'],
    process: [
      { step: '01', title: 'Ideación y Estrategia', desc: 'Definimos funcionalidades, público objetivo y modelo de monetización.' },
      { step: '02', title: 'Diseño UI/UX', desc: 'Wireframes y prototipos interactivos siguiendo guidelines de iOS y Android.' },
      { step: '03', title: 'Desarrollo Ágil', desc: 'Sprints de 2 semanas con demos frecuentes para que veas el progreso.' },
      { step: '04', title: 'Testing y Lanzamiento', desc: 'QA exhaustivo, beta testing y publicación en stores con soporte post-lanzamiento.' }
    ],
    faq: [
      { q: '¿Es mejor una app nativa o multiplataforma?', a: 'Para el 90% de los casos, multiplataforma (Flutter/React Native) es la mejor opción. Reduces costos 40% y lanzas más rápido.' },
      { q: '¿Cuánto cuesta desarrollar una app?', a: 'Desde $3,000 USD para apps simples hasta $25,000+ USD para apps complejas con backend robusto.' },
      { q: '¿Se encargan de publicarla en las tiendas?', a: 'Sí, gestionamos todo el proceso de publicación en App Store y Google Play.' }
    ]
  },
  'software-a-la-medida': {
    slug: 'software-a-la-medida',
    title: 'Software a la Medida',
    metaTitle: 'Software a la Medida para Empresas | CreamosTuPagina Colombia',
    metaDesc: 'Desarrollamos software empresarial personalizado: ERP, CRM, automatización de procesos. Soluciones que se adaptan 100% a tu negocio. Consulta gratuita.',
    heroTitle: 'Software a la Medida',
    heroDesc: 'Desarrollamos sistemas empresariales que se adaptan 100% a los procesos de tu negocio. Sin limitaciones de software genérico, con ventaja competitiva real.',
    icon: 'bi-code-slash',
    features: [
      { icon: 'bi-gear', title: 'ERP Personalizado', desc: 'Sistemas de planificación empresarial adaptados a tu industria y procesos específicos.' },
      { icon: 'bi-people', title: 'CRM a tu Medida', desc: 'Gestiona clientes, ventas y marketing con un sistema diseñado para tu flujo de trabajo.' },
      { icon: 'bi-robot', title: 'Automatización', desc: 'Automatiza procesos repetitivos y reduce errores humanos hasta un 90%.' },
      { icon: 'bi-diagram-3', title: 'Integraciones', desc: 'Conectamos tu software con facturación, bancos, APIs de terceros y más.' },
      { icon: 'bi-bar-chart-line', title: 'Reportes y Dashboards', desc: 'Tableros de control en tiempo real para tomar decisiones basadas en datos.' },
      { icon: 'bi-lock', title: 'Seguridad Empresarial', desc: 'Roles, permisos, cifrado de datos y cumplimiento de regulaciones.' }
    ],
    technologies: ['.NET', 'Java', 'Node.js', 'Angular', 'React', 'PostgreSQL', 'SQL Server', 'Docker'],
    process: [
      { step: '01', title: 'Análisis de Procesos', desc: 'Estudiamos cómo opera tu empresa para diseñar la solución óptima.' },
      { step: '02', title: 'Arquitectura y Diseño', desc: 'Definimos la arquitectura técnica, base de datos y flujos de usuario.' },
      { step: '03', title: 'Desarrollo Iterativo', desc: 'Entregas parciales cada 2 semanas. Ajustamos en tiempo real.' },
      { step: '04', title: 'Capacitación y Soporte', desc: 'Entrenamos a tu equipo y ofrecemos soporte continuo.' }
    ],
    faq: [
      { q: '¿Cuánto cuesta un software a la medida?', a: 'Desde $5,000 USD para sistemas simples hasta $50,000+ USD para ERPs empresariales completos.' },
      { q: '¿Puedo integrar mi software actual?', a: 'Sí, nos especializamos en integrar sistemas existentes con nuevas soluciones.' },
      { q: '¿Ofrecen soporte después del desarrollo?', a: 'Sí, todos nuestros proyectos incluyen garantía y planes de soporte continuo.' }
    ]
  },
  'cloud-hosting': {
    slug: 'cloud-hosting',
    title: 'Cloud & Hosting',
    metaTitle: 'Servicios Cloud y Hosting Empresarial | CreamosTuPagina',
    metaDesc: 'Migración a la nube, hosting empresarial, DevOps y CI/CD con AWS, Azure y Google Cloud. Infraestructura escalable y segura. Consulta gratuita.',
    heroTitle: 'Cloud & Hosting Empresarial',
    heroDesc: 'Migramos tu infraestructura a la nube, configuramos hosting de alto rendimiento y automatizamos despliegues para que tu negocio nunca pare.',
    icon: 'bi-cloud-arrow-up',
    features: [
      { icon: 'bi-cloud', title: 'Migración a la Nube', desc: 'Migramos tus servidores y datos a AWS, Azure o GCP sin tiempo de inactividad.' },
      { icon: 'bi-hdd-rack', title: 'Hosting Administrado', desc: 'Hosting de alto rendimiento con uptime del 99.9% y soporte técnico incluido.' },
      { icon: 'bi-arrow-repeat', title: 'CI/CD y DevOps', desc: 'Pipelines de despliegue automatizados para lanzar cambios de forma segura.' },
      { icon: 'bi-shield-lock', title: 'Seguridad Cloud', desc: 'Firewalls, SSL, backups automáticos y protección contra ataques DDoS.' },
      { icon: 'bi-graph-up', title: 'Auto-escalado', desc: 'Tu infraestructura crece automáticamente según la demanda de tu negocio.' },
      { icon: 'bi-clock-history', title: 'Backups Automáticos', desc: 'Respaldos diarios con recuperación en minutos. Nunca pierdas datos.' }
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions'],
    process: [
      { step: '01', title: 'Evaluación', desc: 'Auditamos tu infraestructura actual y definimos la arquitectura cloud ideal.' },
      { step: '02', title: 'Planificación', desc: 'Diseñamos el plan de migración con cronograma y costos detallados.' },
      { step: '03', title: 'Migración', desc: 'Ejecutamos la migración con cero downtime y validación exhaustiva.' },
      { step: '04', title: 'Monitoreo 24/7', desc: 'Monitoreo continuo, alertas y soporte técnico permanente.' }
    ],
    faq: [
      { q: '¿Cuánto cuesta la migración a la nube?', a: 'Desde $1,500 USD dependiendo de la complejidad. El hosting mensual desde $50 USD.' },
      { q: '¿Puedo reducir costos migrando a la nube?', a: 'Sí, la mayoría de empresas reducen costos de TI entre 30% y 50% con la nube.' },
      { q: '¿Qué pasa si mi servidor se cae?', a: 'Con nuestra configuración multi-zona, si un servidor falla, otro toma el control automáticamente.' }
    ]
  },
  'soporte-mantenimiento': {
    slug: 'soporte-mantenimiento',
    title: 'Soporte & Mantenimiento',
    metaTitle: 'Soporte Técnico y Mantenimiento de Software | CreamosTuPagina',
    metaDesc: 'Planes de soporte técnico y mantenimiento de software: actualizaciones, corrección de bugs, optimización de rendimiento y monitoreo 24/7. Desde $299/mes.',
    heroTitle: 'Soporte & Mantenimiento',
    heroDesc: 'Tu software necesita mantenimiento continuo para funcionar de forma óptima. Ofrecemos planes de soporte que protegen tu inversión y la mantienen actualizada.',
    icon: 'bi-headset',
    features: [
      { icon: 'bi-bug', title: 'Corrección de Bugs', desc: 'Identificamos y corregimos errores rápidamente para minimizar el impacto en tu negocio.' },
      { icon: 'bi-arrow-up-circle', title: 'Actualizaciones', desc: 'Mantenemos tu software actualizado con las últimas versiones y parches de seguridad.' },
      { icon: 'bi-speedometer', title: 'Optimización', desc: 'Mejoramos el rendimiento, velocidad de carga y experiencia de usuario.' },
      { icon: 'bi-display', title: 'Monitoreo 24/7', desc: 'Vigilamos tu aplicación las 24 horas para detectar y resolver problemas antes de que afecten a tus usuarios.' },
      { icon: 'bi-database', title: 'Backups Diarios', desc: 'Respaldos automáticos de datos con recuperación rápida ante cualquier incidente.' },
      { icon: 'bi-chat-dots', title: 'Soporte Prioritario', desc: 'Canal directo con nuestro equipo técnico. Respuesta en menos de 2 horas.' }
    ],
    technologies: ['Monitoreo', 'CI/CD', 'Testing Automatizado', 'Git', 'Docker', 'Jira', 'Grafana', 'New Relic'],
    process: [
      { step: '01', title: 'Auditoría Inicial', desc: 'Evaluamos el estado actual de tu software e identificamos áreas de mejora.' },
      { step: '02', title: 'Plan de Acción', desc: 'Priorizamos las correcciones y mejoras según impacto en tu negocio.' },
      { step: '03', title: 'Ejecución', desc: 'Implementamos mejoras y correcciones con despliegues controlados.' },
      { step: '04', title: 'Reportes Mensuales', desc: 'Informe detallado de actividades, métricas y recomendaciones.' }
    ],
    faq: [
      { q: '¿Cuánto cuesta el plan de mantenimiento?', a: 'Desde $299 USD/mes para el plan básico. Planes Enterprise personalizados según necesidades.' },
      { q: '¿Pueden mantener software que no desarrollaron ustedes?', a: 'Sí, podemos hacernos cargo de cualquier proyecto existente después de una auditoría inicial.' },
      { q: '¿Qué incluye el monitoreo 24/7?', a: 'Vigilancia automática de disponibilidad, rendimiento, errores y alertas inmediatas al equipo.' }
    ]
  }
};

@Component({
  selector: 'app-services-landing',
  standalone: false,
  templateUrl: './services-landing.component.html',
  styleUrls: ['./services-landing.component.css']
})
export class ServicesLandingComponent implements OnInit {
  service?: ServicePage;
  activeFaq = -1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug && SERVICES[slug]) {
      this.service = SERVICES[slug];
    }
    if (!this.service) {
      this.router.navigate(['/']);
      return;
    }

    this.seo.updateForPage({
      title: this.service.metaTitle,
      description: this.service.metaDesc,
      path: `/servicios/${this.service.slug}`
    });

    this.seo.addBreadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Servicios', url: '/' },
      { name: this.service.title, url: `/servicios/${this.service.slug}` }
    ]);
  }

  toggleFaq(i: number): void {
    this.activeFaq = this.activeFaq === i ? -1 : i;
  }
}
