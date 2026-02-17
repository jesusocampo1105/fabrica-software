import { Component, OnInit } from '@angular/core';
import { BlogService, BlogPost } from './blog.service';
import { TranslationService } from '../services/translation.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-blog',
  standalone: false,
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {
  posts: BlogPost[] = [];

  constructor(
    private blogService: BlogService,
    public i18n: TranslationService,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.posts = this.blogService.getAll();

    this.seo.updateForPage({
      title: 'Blog | CreamosTuPagina - Artículos sobre Desarrollo de Software',
      description: 'Lee nuestros artículos sobre desarrollo web, apps móviles, cloud, software a la medida y las últimas tendencias en tecnología. Guías y recursos gratuitos.',
      path: '/blog'
    });

    this.seo.addBreadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Blog', url: '/blog' }
    ]);
  }
}
