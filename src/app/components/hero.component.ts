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
  <div class="row mono"><a [href]="l.github" target="_blank" rel="noopener">GitHub</a><a [href]="l.linkedin" target="_blank" rel="noopener">LinkedIn</a><a [href]="'mailto:' + l.email">Email</a></div>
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
