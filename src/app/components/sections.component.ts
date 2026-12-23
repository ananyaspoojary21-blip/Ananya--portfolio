import { Component, signal } from '@angular/core';
import * as d from '../models/data';
@Component({ selector: 'app-sections', template: `
<section id="about"><h2 class="head"><i>01</i> About me</h2>
 <div class="two reveal"><div>
  <p>I am a Computer Science engineering student specializing in Cloud Computing at Alliance University, Bengaluru.</p>
  <p>My technical interests include Cloud Infrastructure, DevOps Engineering, CI/CD automation, container orchestration and cloud-native technologies.</p>
  <p>I enjoy implementing practical solutions to infrastructure and deployment challenges while continuously strengthening my technical knowledge.</p></div>
  <pre class="card">{{ code }}</pre></div>
</section>
<section id="skills"><h2 class="head"><i>02</i> Technical skills</h2>
 <div class="grid">@for (c of d.skills; track c.title) { <div class="card lift reveal"><h3>{{ c.title }}</h3><ul class="chips">
  @for (s of c.items; track s.name) { <li>@if (s.icon) { <img [src]="'icons/' + s.icon + '.svg'" alt="" loading="lazy"> }{{ s.name }}</li> }</ul></div> }</div>
</section>
<section id="projects"><h2 class="head"><i>03</i> Featured projects</h2>
 <div class="grid wide">@for (p of d.projects; track p.title; let i = $index) { <article class="card project lift reveal">
  <div class="project-visual"><img class="project-image" [src]="p.image" [alt]="p.imageAlt" width="1440" height="900" loading="lazy"></div>
  <span class="project-category">{{ p.category }}</span>
  <h3>{{ p.title }}</h3>
  <p class="muted">{{ p.text }}</p>
  <ul class="chips">@for (t of p.tech; track t) { <li>{{ t }}</li> }</ul>
  <p class="muted project-details" [id]="'project-details-' + i" [hidden]="open() !== i">{{ p.details }}</p>
  <div class="row"><button class="btn" (click)="open.set(open() === i ? -1 : i)" [attr.aria-expanded]="open() === i" [attr.aria-controls]="'project-details-' + i">{{ open() === i ? 'Hide details' : 'View details' }}</button>
   <a class="social-link" [href]="p.repo" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'Open ' + p.title + ' GitHub repository in a new tab'" title="GitHub repository"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.12c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.22-1.27-5.22-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.23 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.24 5.64.41.36.77 1.05.77 2.12v3.13c0 .3.2.66.78.55A11.3 11.3 0 0 0 12 .7Z"/></svg></a>
   @if (p.liveUrl) { <a class="btn ghost" [href]="p.liveUrl" target="_blank" rel="noopener noreferrer">Live Demo</a> }</div>
 </article> }</div>
</section>
<section id="experience"><h2 class="head"><i>04</i> Experience</h2>
 <ol class="timeline">@for (e of d.experience; track e.title) { <li class="card reveal"><span class="mint mono">{{ e.date }}</span><h3>{{ e.title }}</h3><b>{{ e.org }}</b><p class="muted">{{ e.text }}</p></li> }</ol>
</section>
<section id="leadership"><h2 class="head"><i>05</i> Leadership</h2>
 <div class="card reveal"><h3>Co-Lead, Google Cloud Department</h3><b class="mint">Google Developer Groups (GDG), Alliance University</b><p class="muted">Leading cloud-focused initiatives, workshops and technical events to foster learning and collaboration within the student developer community.</p></div>
</section>
<section id="certifications"><h2 class="head"><i>06</i> Certifications</h2>
 <div class="grid">@for (c of d.certifications; track c.name) { <div class="card lift reveal"><span class="seal">✓</span><h3>{{ c.name }}</h3><span class="muted">{{ c.by }}</span></div> }</div>
</section>
<section id="education"><h2 class="head"><i>07</i> Education</h2>
 <ol class="timeline">@for (e of d.education; track e.year) { <li class="card reveal"><span class="mint mono">{{ e.year }}</span><h3>{{ e.name }}</h3><b>{{ e.place }}</b><p>{{ e.score }}</p></li> }</ol>
</section>` })
export class SectionsComponent {
  d = d; open = signal(-1);
  code = `const developer = {
  name: "Ananya S Poojary",
  specialization: "Cloud Computing",
  interests: [
    "DevOps",
    "Cloud Infrastructure",
    "Automation",
    "Site Reliability Engineering"
  ],
  graduation: 2027
};`;
}
