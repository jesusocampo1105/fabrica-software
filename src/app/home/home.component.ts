import { Component, OnInit } from '@angular/core';
import { TranslationService } from '../services/translation.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  constructor(
    public i18n: TranslationService,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.seo.resetToHome(this.i18n.currentLang);
  }
}
