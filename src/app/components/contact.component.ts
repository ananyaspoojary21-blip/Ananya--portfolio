import { Component } from '@angular/core';
import { links } from '../models/data';
@Component({ selector: 'app-contact', template: `
<section id="contact"><h2 class="head"><i>08</i> Let's connect</h2>
 <div class="two"><div>
  <h3>Have a project or opportunity in mind?</h3>
  <p class="muted">I'm always interested in exploring opportunities, collaborating on technical projects and connecting with people in the cloud and DevOps community.</p>
  <div class="contact-links" aria-label="Contact links">
   <a class="contact-card" [href]="'mailto:' + l.email" [attr.aria-label]="'Email ' + l.email" [title]="'Email ' + l.email">
    <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="contact-copy"><span class="contact-label">Email</span><span class="contact-value">{{ l.email }}</span></span>
   </a>
   <a class="contact-card" href="tel:+917676462320" [attr.aria-label]="'Call ' + l.phone" [title]="'Call ' + l.phone">
    <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M6.6 3.8 9 3.2l2 4.8-2 1.6a15 15 0 0 0 5.4 5.4l1.6-2 4.8 2-.6 2.4a2 2 0 0 1-2.2 1.5A16.5 16.5 0 0 1 5.1 7a2 2 0 0 1 1.5-3.2Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="contact-copy"><span class="contact-label">Phone</span><span class="contact-value">{{ l.phone }}</span></span>
   </a>
   <a class="contact-card" [href]="l.linkedin" target="_blank" rel="noopener noreferrer" aria-label="Open Ananya's LinkedIn profile in a new tab" title="LinkedIn">
    <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.19c0-1-.02-2.28-1.39-2.28-1.4 0-1.61 1.09-1.61 2.21V18H10V9.4h2.56v1.17h.04a2.81 2.81 0 0 1 2.53-1.39c2.7 0 3.21 1.78 3.21 4.1Z"/></svg></span>
    <span class="contact-copy"><span class="contact-label">LinkedIn</span><span class="contact-value">Ananya's profile</span></span>
   </a>
   <a class="contact-card" [href]="l.github" target="_blank" rel="noopener noreferrer" aria-label="Open Ananya's GitHub profile in a new tab" title="GitHub">
    <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.12c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.22-1.27-5.22-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.23 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.24 5.64.41.36.77 1.05.77 2.12v3.13c0 .3.2.66.78.55A11.3 11.3 0 0 0 12 .7Z"/></svg></span>
    <span class="contact-copy"><span class="contact-label">GitHub</span><span class="contact-value">ananyaspoojary21-blip</span></span>
   </a>
  </div></div>
  <form class="card" (submit)="send($event)">
   <label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label>
   <label>Subject<input name="subject" required></label><label>Message<textarea name="message" rows="5" required></textarea></label>
   <button class="btn" type="submit">Open in email app</button>
   <small class="muted">This opens your email app with the message filled in. Press send there.</small>
  </form></div>
</section>
<footer><b>AP</b><span>© {{ year }} Ananya S Poojary</span>
 <a class="social-link" [href]="l.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.12c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.22-1.27-5.22-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.23 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.24 5.64.41.36.77 1.05.77 2.12v3.13c0 .3.2.66.78.55A11.3 11.3 0 0 0 12 .7Z"/></svg></a>
 <a class="social-link" [href]="l.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.19c0-1-.02-2.28-1.39-2.28-1.4 0-1.61 1.09-1.61 2.21V18H10V9.4h2.56v1.17h.04a2.81 2.81 0 0 1 2.53-1.39c2.7 0 3.21 1.78 3.21 4.1Z"/></svg></a>
 <a class="social-link" [href]="'mailto:' + l.email" aria-label="Email Ananya" title="Email"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
 <a href="#home">Back to top ↑</a></footer>` })
export class ContactComponent {
  l = links; year = new Date().getFullYear();
  send(e: Event) {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement);
    const q = (s: string) => encodeURIComponent(s);
    location.href = `mailto:${links.email}?subject=${q(String(f.get('subject')))}&body=${q(`${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`)}`;
  }
}
