import { Component, OnInit } from '@angular/core';
import { SeoService } from '../services/seo.service';

interface Plan {
  name: string;
  desc: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

@Component({
  selector: 'app-pricing',
  standalone: false,
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.css']
})
export class PricingComponent implements OnInit {
  plans: Plan[] = [
    {
      name: 'Starter',
      desc: 'Ideal para emprendedores y negocios pequeños',
      price: '$499',
      period: 'único',
      features: [
        'Página web informativa (hasta 5 secciones)',
        'Diseño responsive (móvil + desktop)',
        'Certificado SSL incluido',
        'SEO básico configurado',
        'Formulario de contacto',
        'Hosting primer año incluido',
        'Entrega en 2-3 semanas',
        'Soporte 30 días post-lanzamiento'
      ],
      highlighted: false,
      cta: 'Comenzar'
    },
    {
      name: 'Professional',
      desc: 'Para empresas que buscan crecer en línea',
      price: '$1,499',
      period: 'único',
      features: [
        'Aplicación web personalizada',
        'Hasta 15 secciones/páginas',
        'Panel administrable (CMS)',
        'SEO avanzado + Google Analytics',
        'Blog integrado',
        'Integración WhatsApp y redes sociales',
        'Optimización de velocidad',
        'Hosting premium primer año incluido',
        'Entrega en 4-6 semanas',
        'Soporte 90 días post-lanzamiento'
      ],
      highlighted: true,
      cta: 'Más Popular'
    },
    {
      name: 'Enterprise',
      desc: 'Soluciones completas para grandes empresas',
      price: '$4,999',
      period: 'desde',
      features: [
        'Software a la medida / ERP / CRM',
        'Arquitectura escalable en la nube',
        'Integraciones con sistemas existentes',
        'App móvil (iOS + Android)',
        'Dashboard con reportes en tiempo real',
        'API REST o GraphQL',
        'Base de datos optimizada',
        'CI/CD y despliegue automatizado',
        'Capacitación del equipo',
        'Soporte prioritario 12 meses'
      ],
      highlighted: false,
      cta: 'Contactar'
    }
  ];

  maintenancePlans = [
    { name: 'Básico', price: '$149', features: ['Actualizaciones de seguridad', 'Backups semanales', 'Soporte por email', 'Monitoreo básico', 'Tiempo de respuesta: 24h'] },
    { name: 'Profesional', price: '$299', features: ['Todo del plan Básico', 'Backups diarios', 'Soporte por WhatsApp', 'Monitoreo 24/7', 'Optimización mensual', 'Tiempo de respuesta: 4h'] },
    { name: 'Enterprise', price: '$599', features: ['Todo del plan Profesional', 'Desarrollador dedicado (10h/mes)', 'Reportes mensuales detallados', 'SLA garantizado 99.9%', 'Prioridad máxima', 'Tiempo de respuesta: 1h'] }
  ];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.updateForPage({
      title: 'Precios y Planes | CreamosTuPagina - Desarrollo de Software',
      description: 'Conoce nuestros precios de desarrollo web, apps móviles y software a la medida. Planes desde $499 USD. Sin costos ocultos. Cotización personalizada gratis.',
      path: '/precios'
    });
    this.seo.addBreadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Precios', url: '/precios' }
    ]);
  }
}
