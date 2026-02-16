import { Component } from '@angular/core';
import { TranslationService } from '../services/translation.service';

interface Company {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: false,
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  companies: Company[] = [
    { name: 'TechCorp', icon: 'bi bi-building' },
    { name: 'DataFlow', icon: 'bi bi-diagram-2' },
    { name: 'CloudNet', icon: 'bi bi-cloud' },
    { name: 'InnovateLab', icon: 'bi bi-lightbulb' },
    { name: 'SecureIT', icon: 'bi bi-shield-lock' }
  ];

  constructor(public i18n: TranslationService) {}
}
