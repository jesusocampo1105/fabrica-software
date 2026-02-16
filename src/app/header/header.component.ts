import { Component, HostListener, OnInit } from '@angular/core';
import { ThemeService } from '../services/theme.service';
import { TranslationService } from '../services/translation.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isScrolled = false;
  menuOpen = false;
  langDropdownOpen = false;

  constructor(
    public theme: ThemeService,
    public i18n: TranslationService,
    private seo: SeoService
  ) {}

  ngOnInit() {
    this.seo.updateForLanguage(this.i18n.currentLang);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.lang-selector')) {
      this.langDropdownOpen = false;
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  toggleLangDropdown(event: Event) {
    event.stopPropagation();
    this.langDropdownOpen = !this.langDropdownOpen;
  }

  selectLang(code: string) {
    this.i18n.setLanguage(code);
    this.seo.updateForLanguage(code);
    this.langDropdownOpen = false;
  }
}
