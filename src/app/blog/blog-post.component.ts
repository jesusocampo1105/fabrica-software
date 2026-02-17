import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService, BlogPost } from './blog.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-blog-post',
  standalone: false,
  templateUrl: './blog-post.component.html',
  styleUrls: ['./blog-post.component.css']
})
export class BlogPostComponent implements OnInit {
  post?: BlogPost;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.post = this.blogService.getBySlug(slug);
    }
    if (!this.post) {
      this.router.navigate(['/blog']);
      return;
    }

    this.seo.updateForPage({
      title: `${this.post.title} | CreamosTuPagina`,
      description: this.post.excerpt,
      path: `/blog/${this.post.slug}`,
      type: 'article'
    });

    this.seo.addArticleSchema({
      title: this.post.title,
      excerpt: this.post.excerpt,
      date: this.post.date,
      author: this.post.author,
      slug: this.post.slug,
      content: this.post.content
    });

    this.seo.addBreadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Blog', url: '/blog' },
      { name: this.post.title, url: `/blog/${this.post.slug}` }
    ]);
  }
}
