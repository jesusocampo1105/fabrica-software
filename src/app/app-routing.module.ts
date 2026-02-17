import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog/blog-post.component';
import { ServicesLandingComponent } from './services-landing/services-landing.component';
import { PricingComponent } from './pricing/pricing.component';
import { QuoteComponent } from './quote/quote.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'blog/:slug', component: BlogPostComponent },
  { path: 'servicios/:slug', component: ServicesLandingComponent },
  { path: 'precios', component: PricingComponent },
  { path: 'cotizar', component: QuoteComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
