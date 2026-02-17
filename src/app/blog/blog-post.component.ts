import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService, BlogPost } from './blog.service';
import { Title, Meta } from '@angular/platform-browser';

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
    private titleService: Title,
    private metaService: Meta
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
    this.titleService.setTitle(`${this.post.title} | CreamosTuPagina`);
    this.metaService.updateTag({ name: 'description', content: this.post.excerpt });
    this.metaService.updateTag({ property: 'og:title', content: this.post.title });
    this.metaService.updateTag({ property: 'og:description', content: this.post.excerpt });
  }
}
