import { AfterViewInit, Component, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { SectionsComponent } from './components/sections.component';
import { ContactComponent } from './components/contact.component';
@Component({ selector: 'app-root', imports: [NavbarComponent, HeroComponent, SectionsComponent, ContactComponent], template: `
@if (progress() < 100) { <div class="loader" role="status" aria-label="Loading">
 <pre>const portfolio = &#123;
  developer: "Ananya",
  specialization: "Cloud &amp; DevOps",
  status: "Initializing..."
&#125;;</pre><progress max="100" [value]="progress()"></progress><span>{{ progress() }}%</span></div> }
<app-navbar /><main><app-hero /><app-sections /><app-contact /></main>` })
export class App implements AfterViewInit {
  progress = signal(matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 0);
  constructor() {
    const t = setInterval(() => { this.progress.update(p => Math.min(100, p + 5)); if (this.progress() === 100) clearInterval(t); }, 50);
  }
  ngAfterViewInit() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
}
