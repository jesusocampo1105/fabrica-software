import { Component, OnInit } from '@angular/core';
import { SeoService } from '../services/seo.service';

interface QuoteForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
}

@Component({
  selector: 'app-quote',
  standalone: false,
  templateUrl: './quote.component.html',
  styleUrls: ['./quote.component.css']
})
export class QuoteComponent implements OnInit {
  form: QuoteForm = {
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    timeline: '',
    description: ''
  };
  submitted = false;

  projectTypes = [
    'Página Web Informativa',
    'Aplicación Web',
    'App Móvil (iOS/Android)',
    'Software a la Medida / ERP / CRM',
    'E-commerce / Tienda Online',
    'Cloud & Hosting',
    'Soporte & Mantenimiento',
    'Otro'
  ];

  budgets = [
    'Menos de $500 USD',
    '$500 - $1,500 USD',
    '$1,500 - $5,000 USD',
    '$5,000 - $15,000 USD',
    '$15,000 - $50,000 USD',
    'Más de $50,000 USD',
    'No estoy seguro'
  ];

  timelines = [
    'Lo antes posible',
    '1 - 2 semanas',
    '1 mes',
    '2 - 3 meses',
    '3 - 6 meses',
    'Sin prisa / Flexible'
  ];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.updateForPage({
      title: 'Cotización Gratis | CreamosTuPagina - Desarrollo de Software',
      description: 'Solicita tu cotización gratuita y sin compromiso. Cuéntanos tu proyecto y recibe un presupuesto personalizado en menos de 24 horas.',
      path: '/cotizar'
    });
    this.seo.addBreadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Cotización', url: '/cotizar' }
    ]);
  }

  onSubmit(): void {
    const msg = `Hola CreamosTuPagina, solicito cotización:%0A%0A` +
      `*Nombre:* ${this.form.name}%0A` +
      `*Email:* ${this.form.email}%0A` +
      `*Teléfono:* ${this.form.phone}%0A` +
      `*Empresa:* ${this.form.company || 'N/A'}%0A` +
      `*Tipo de proyecto:* ${this.form.projectType}%0A` +
      `*Presupuesto:* ${this.form.budget}%0A` +
      `*Plazo:* ${this.form.timeline}%0A` +
      `*Descripción:* ${this.form.description}`;

    window.open(`https://wa.me/573232014153?text=${msg}`, '_blank');
    this.submitted = true;
  }
}
