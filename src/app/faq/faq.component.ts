import { Component } from '@angular/core';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-faq',
  standalone: false,
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FAQComponent {
  activeIndex: number | null = null;
  faqKeys = ['faq1', 'faq2', 'faq3', 'faq4', 'faq5', 'faq6'];

  constructor(public i18n: TranslationService) {}

  toggle(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}
