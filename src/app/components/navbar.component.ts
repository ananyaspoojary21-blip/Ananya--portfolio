import { Component, OnDestroy, AfterViewInit, signal } from '@angular/core';
import { nav } from '../models/data';
@Component({ selector: 'app-navbar', template: `
<header><a class="brand" href="#home"><b>AP</b> Ananya</a>
 <nav [class.open]="open()" aria-label="Main">
  @for (n of nav; track n) { <a [href]="'#' + n" [class.active]="active() === n" (click)="open.set(false)">{{ n }}</a> }
 </nav>
 <button class="icon" (click)="toggle()" aria-label="Switch theme">◐</button>
 <button class="icon menu" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Menu">☰</button>
</header>` })
export class NavbarComponent implements AfterViewInit, OnDestroy {
  nav = nav; open = signal(false); active = signal('home');
  private io?: IntersectionObserver;
  ngAfterViewInit() {
    this.io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && this.active.set(e.target.id)), { rootMargin: '-45% 0px -54% 0px' });
    setTimeout(() => this.nav.forEach(id => { const el = document.getElementById(id); if (el) this.io!.observe(el); }));
  }
  ngOnDestroy() { this.io?.disconnect(); }
  toggle() { const d = document.documentElement; d.dataset['theme'] = d.dataset['theme'] === 'light' ? '' : 'light'; }
}
