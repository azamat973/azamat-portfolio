import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import content from './content.json';
import profile from './profile.json';

type Language = keyof typeof content;
const LANGUAGES: readonly Language[] = ['kk', 'ru', 'en'];
function isLanguage(value: string | null): value is Language {
  return LANGUAGES.some(lang => lang === value);
}
@Component({
  selector: 'app-root', standalone: true,
  templateUrl: './app.component.html', styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  readonly languages = LANGUAGES;
  readonly sectionIds = ['projects', 'education', 'learning', 'interests', 'future', 'contact'];
  readonly skills = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'React', 'Python', 'Django', 'Java', 'C++', 'C#', 'SQL', 'PostgreSQL', 'Git'];
  readonly profile = profile;
  lang: Language = 'kk';
  get t() { return content[this.lang]; }
  constructor() {
    try {
      const saved = this.document.defaultView?.localStorage.getItem('portfolio-language') ?? null;
      if (isLanguage(saved)) this.lang = saved;
    } catch { /* Site remains usable when storage is unavailable. */ }
    this.applyMetadata();
  }
  setLanguage(lang: Language): void {
    this.lang = lang;
    this.applyMetadata();
    try { this.document.defaultView?.localStorage.setItem('portfolio-language', lang); } catch { /* Optional preference only. */ }
  }
  private applyMetadata(): void {
    this.document.documentElement.lang = this.lang;
    this.title.setTitle(this.t.title);
    this.meta.updateTag({ name: 'description', content: this.t.description });
  }
  contactLink(value: string): string | null {
    if (/^mailto:[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) return value;
    return this.safeUrl(value);
  }
  safeUrl(value: string): string | null {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch { return null; }
  }
}
