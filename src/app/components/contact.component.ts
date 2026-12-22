import { Component } from '@angular/core';
import { links } from '../models/data';
@Component({ selector: 'app-contact', template: `
<section id="contact"><h2 class="head"><i>07</i> Let's connect</h2>
 <div class="two"><div>
  <h3>Have a project or opportunity in mind?</h3>
  <p class="muted">I'm always interested in exploring opportunities, collaborating on technical projects and connecting with people in the cloud and DevOps community.</p>
  <p><a [href]="'mailto:' + l.email">{{ l.email }}</a><br><a href="tel:+917676462320">{{ l.phone }}</a><br>
   <a [href]="l.linkedin" target="_blank" rel="noopener">LinkedIn</a><br><a [href]="l.github" target="_blank" rel="noopener">GitHub</a></p></div>
  <form class="card" (submit)="send($event)">
   <label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label>
   <label>Subject<input name="subject" required></label><label>Message<textarea name="message" rows="5" required></textarea></label>
   <button class="btn" type="submit">Open in email app</button>
   <small class="muted">This opens your email app with the message filled in. Press send there.</small>
  </form></div>
</section>
<footer><b>AP</b><span>© {{ year }} Ananya S Poojary</span><a [href]="l.github">GitHub</a><a [href]="l.linkedin">LinkedIn</a><a [href]="'mailto:' + l.email">Email</a><a href="#home">Back to top ↑</a></footer>` })
export class ContactComponent {
  l = links; year = new Date().getFullYear();
  send(e: Event) {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement);
    const q = (s: string) => encodeURIComponent(s);
    location.href = `mailto:${links.email}?subject=${q(String(f.get('subject')))}&body=${q(`${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`)}`;
  }
}
