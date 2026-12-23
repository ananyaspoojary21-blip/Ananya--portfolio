import { Component, OnDestroy, signal } from '@angular/core';
import { links, roles } from '../models/data';
@Component({ selector: 'app-hero', template: `
<section id="home" class="hero">
 <div>
  <p class="mint mono">Hello, I'm</p>
  <h1>Ananya S Poojary<span class="caret">..!</span></h1>
  <h2>Cloud Computing &amp; DevOps Engineer</h2>
  <p class="typed mono" aria-hidden="true">$ whoami → {{ typed() }}▌</p>
  <p class="muted">I build and automate cloud-native infrastructure, implement CI/CD pipelines, and explore scalable deployment solutions using modern DevOps and cloud technologies.</p>
  <div class="row"><a class="btn" href="#projects">Explore my projects</a>
   <a class="btn ghost" [href]="l.resume" download>Download resume</a>
   <a class="btn ghost" href="#contact">Contact me</a></div>
  <div class="row social-links" aria-label="Social profiles and contact">
   <a class="social-link" [href]="l.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.12c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.22-1.27-5.22-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.23 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.24 5.64.41.36.77 1.05.77 2.12v3.13c0 .3.2.66.78.55A11.3 11.3 0 0 0 12 .7Z"/></svg></a>
   <a class="social-link" [href]="l.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.19c0-1-.02-2.28-1.39-2.28-1.4 0-1.61 1.09-1.61 2.21V18H10V9.4h2.56v1.17h.04a2.81 2.81 0 0 1 2.53-1.39c2.7 0 3.21 1.78 3.21 4.1Z"/></svg></a>
   <a class="social-link" [href]="'mailto:' + l.email" aria-label="Email" title="Email"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
  </div>
 </div>
 <div class="photo">
  <img src="images/ananya.jpeg" alt="Portrait of Ananya S Poojary" width="800" height="933" fetchpriority="high">
  @for (b of badges; track b[0]; let i = $index) { <span class="badge" [class]="'badge b' + i"><img [src]="'icons/' + b[1] + '.svg'" alt="">{{ b[0] }}</span> }
 </div>
 <a class="scroll mono" href="#about">scroll ↓</a>
</section>` })
export class HeroComponent implements OnDestroy {
  l = links; typed = signal('');
  badges = [['AWS', 'aws'], ['Docker', 'docker'], ['Kubernetes', 'k8s'], ['Linux', 'linux'], ['GitHub Actions', 'gha']];
  private r = 0; private n = 0; private dir = 1;
  private reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private timer = this.reduce ? undefined : setInterval(() => {
    const word = roles[this.r]; this.n += this.dir;
    this.typed.set(word.slice(0, Math.max(0, this.n)));
    if (this.n > word.length + 14) this.dir = -1;
    if (this.n <= 0) { this.dir = 1; this.r = (this.r + 1) % roles.length; }
  }, 70);
  constructor() { if (this.reduce) this.typed.set(roles.join(', ')); }
  ngOnDestroy() { clearInterval(this.timer); }
}
