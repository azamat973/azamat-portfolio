import { Component, ElementRef, NgZone, OnDestroy, afterNextRender, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import content from './content.json';
import profile from './profile.json';

type Language = keyof typeof content;
const PRIMARY_LANGUAGES = ['kk', 'ru', 'en'] as const;
const LANGUAGES = Object.keys(content) as Language[];
const LANGUAGE_NAMES: Record<Language, string> = {
  kk: 'Қазақша', ru: 'Русский', en: 'English', tr: 'Türkçe', de: 'Deutsch',
  fr: 'Français', es: 'Español', it: 'Italiano', pt: 'Português',
  zh: '简体中文', ja: '日本語', ko: '한국어', ar: 'العربية', hi: 'हिन्दी', uz: 'Oʻzbekcha'
};
function isLanguage(value: string | null): value is Language {
  return LANGUAGES.some(lang => lang === value);
}
@Component({
  selector: 'app-root', standalone: true,
  templateUrl: './app.component.html', styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private fx: { refresh(): void; destroy(): void } | null = null;
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  readonly languages = LANGUAGES;
  readonly primaryLanguages = PRIMARY_LANGUAGES;
  readonly languageNames = LANGUAGE_NAMES;
  motion = true;
  systemReducedMotion = false;
  private motionPreference = true;
  private ready = false;
  private destroyed = false;
  private generation = 0;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;
  private media: MediaQueryList | undefined;
  private readonly onMotionChange = (e: MediaQueryListEvent) => {
    this.zone.run(() => { this.systemReducedMotion = e.matches; this.updateMotion(); });
  };
  readonly sectionIds = ['projects', 'education', 'learning', 'interests', 'future', 'contact'];
  readonly skills = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'React', 'Python', 'Django', 'Java', 'C++', 'C#', 'SQL', 'PostgreSQL', 'Git'];
  readonly profile = profile;
  lang: Language = 'kk';
  get t() { return content[this.lang]; }
  constructor() {
    this.media = this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)');
    this.systemReducedMotion = this.media?.matches ?? false;
    this.media?.addEventListener('change', this.onMotionChange);
    try {
      const saved = this.document.defaultView?.localStorage.getItem('portfolio-language') ?? null;
      if (isLanguage(saved)) this.lang = saved;
      this.motionPreference = this.document.defaultView?.localStorage.getItem('portfolio-motion') !== 'off';
    } catch { /* Site remains usable when storage is unavailable. */ }
    this.applyMetadata();
    this.updateMotion();
    // Optional 3D layer stays lazy-loaded; content remains available if it fails.
    afterNextRender(() => { this.ready = true; this.restartFx(); });
  }
  private restartFx(): void {
    const generation = ++this.generation;
    this.fx?.destroy();
    this.fx = null;
    if (!this.ready || this.destroyed || !this.motion) return;
    this.zone.runOutsideAngular(() => {
      import('./fx').then(m => {
        if (!this.destroyed && generation === this.generation && this.motion) {
          this.fx = m.initFx(this.host.nativeElement);
        }
      }).catch(() => { /* Static design remains usable. */ });
    });
  }
  ngOnDestroy(): void {
    this.destroyed = true;
    ++this.generation;
    clearTimeout(this.refreshTimer);
    this.media?.removeEventListener('change', this.onMotionChange);
    this.fx?.destroy();
    this.document.documentElement.removeAttribute('data-motion');
  }
  toggleMotion(): void {
    if (this.systemReducedMotion) return;
    this.motionPreference = !this.motionPreference;
    try { this.document.defaultView?.localStorage.setItem('portfolio-motion', this.motionPreference ? 'on' : 'off'); } catch { /* Optional preference only. */ }
    this.updateMotion();
  }
  private updateMotion(): void {
    this.motion = this.motionPreference && !this.systemReducedMotion;
    this.document.documentElement.dataset['motion'] = this.motion ? 'on' : 'off';
    this.restartFx();
  }
  setLanguage(lang: string): void {
    if (!isLanguage(lang)) return;
    this.lang = lang;
    this.applyMetadata();
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => this.fx?.refresh(), 60);
    try { this.document.defaultView?.localStorage.setItem('portfolio-language', lang); } catch { /* Optional preference only. */ }
  }
  private applyMetadata(): void {
    this.document.documentElement.lang = this.lang;
    this.document.documentElement.dir = this.lang === 'ar' ? 'rtl' : 'ltr';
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
