import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8');
const c = JSON.parse(read('src/app/content.json'));
const p = JSON.parse(read('src/app/profile.json'));
const html = read('src/app/app.component.html');
const app = read('src/app/app.component.ts');
const css = read('src/app/app.component.css');
const ids = ['education','learning','projects','interests','future','contact'];
test('A01 exactly three language dictionaries',()=>assert.deepEqual(Object.keys(c),['kk','ru','en']));
for (const lang of ['kk','ru','en']) {
  test(`A02-${lang} translation schema and nonempty values`,()=>{
    assert.deepEqual(Object.keys(c[lang]),Object.keys(c.en));
    const walk = x => typeof x==='string' ? assert.ok(x.trim()) : Object.values(x).forEach(walk);
    walk(c[lang]);
    assert.equal(c[lang].nav.length,ids.length); assert.equal(c[lang].headline.length,3);
    assert.equal(c[lang].subjects.length,6); assert.equal(c[lang].projectItems.length,p.projects.length);
    c[lang].subjects.forEach(s=>assert.equal(s.length,2));c[lang].projectItems.forEach(s=>assert.equal(s.length,4));
  });
}
test('A03 navigation targets are unique',()=>{for(const id of ['home','main',...ids])assert.equal((html.match(new RegExp(`id="${id}"`,'g'))||[]).length,1)});
test('A04 metadata translations and language update present',()=>{for(const l of Object.keys(c)){assert.ok(c[l].title);assert.ok(c[l].description)}assert.match(app,/documentElement\.lang = this\.lang/);assert.match(app,/this\.meta\.updateTag/);});
test('A05 semantic navigation and focus markup',()=>{assert.match(html,/<nav /);assert.match(html,/<main id="main" tabindex="-1"/);assert.match(html,/href="#main"/);assert.match(html,/aria-pressed/);});
test('A06 CSS has mobile layout and reduced-motion override',()=>{assert.match(css,/@media\(max-width:700px\)/);assert.match(read('src/styles.css'),/prefers-reduced-motion/)});
test('A07 safe link guard and noreferrer',()=>{assert.match(app,/url\.protocol === 'https:'/);assert.match(app,/!url\.username && !url\.password/);assert.match(html,/rel="noopener noreferrer"/);for(const u of [p.contactUrl,...p.projects.map(x=>x.url),...p.socials.filter(x=>!x.url.startsWith("mailto:")).map(x=>x.url)])if(u){const url=new URL(u);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'')}});
test('A08 storage is optional and validated',()=>{assert.match(app,/if \(isLanguage\(saved\)\)/);assert.match(app,/catch \{ \/\* Site remains usable/);});
test('A09 no form, remote script or third-party font reference in source',()=>{assert.doesNotMatch(html,/<form\b|<script\b/);assert.doesNotMatch(read('src/index.html'),/src="https?:/);assert.doesNotMatch(read('src/styles.css'),/@import\s+url/)});
test('A10 project contains favicon and editable diagrams',()=>{for(const file of ['public/favicon.svg','docs/diagrams/sequence.mmd','docs/diagrams/component.mmd'])assert.ok(existsSync(new URL('../'+file,import.meta.url)))});
// These tests deliberately do not claim browser rendering, translation accuracy, or release readiness.

test('A11 portrait and each local concept asset exist',()=>{assert.ok(existsSync(new URL('../public/assets/portrait.webp',import.meta.url)));for(const item of p.projects)assert.ok(existsSync(new URL('../public/'+item.image,import.meta.url)));});
test('A12 social link names and schemes',()=>{assert.equal(new Set(p.socials.map(x=>x.name)).size,p.socials.length);assert.ok(p.socials.every(x=>/^(https:\/\/|mailto:)/.test(x.url)));assert.match(app,/contactLink/);});
test('A13 no private phone, address or CV in public files',()=>{assert.doesNotMatch(JSON.stringify(p)+JSON.stringify(c),/\+7\s*702|Abay st\.|Абай 163/);});

test('A14 confirmed school is available in all three languages',()=>{assert.deepEqual(Object.keys(p.school),['kk','ru','en']); for(const l of Object.keys(c)){assert.match(p.school[l],/7/);assert.ok(p.school[l].length>15)} assert.match(html,/profile\.school\[lang\]/)});
test('A15 exactly three translated hobbies appear in the template',()=>{for(const l of Object.keys(c)){assert.equal(p.hobbies[l].length,3);assert.ok(p.hobbies[l].every(x=>x.trim()));assert.ok(c[l].hobbiesLabel)}assert.match(html,/profile\.hobbies\[lang\]/)});
test('A16 no unsupported awards, activities or TikTok profile',()=>{for(const l of Object.keys(c)){assert.equal(p.achievements[l].length,0);assert.equal(p.activities[l].length,0)}assert.ok(!p.socials.some(s=>/tiktok/i.test(s.name+' '+s.url)))});

// v2.2 review regression checks
test('A17 section labels localized and bound in template',()=>{for(const l of Object.keys(c)){assert.equal(c[l].sectionLabels.length,7);assert.ok(c[l].sectionLabels.every(x=>x.trim()));}for(let i=0;i<7;i++)assert.ok(html.includes('t.sectionLabels['+i+']'));assert.notDeepEqual(c.kk.sectionLabels,c.en.sectionLabels);assert.notDeepEqual(c.ru.sectionLabels,c.en.sectionLabels);});
test('A18 all repositories link uses the HTTPS guard',()=>{assert.ok(html.includes("safeUrl(profile.contactUrl + '?tab=repositories')"));assert.doesNotMatch(html,/\[href\]="profile\.contactUrl/);});
test('A19 no unused projectUrl config',()=>{assert.ok(!Object.hasOwn(p,'projectUrl'));assert.equal(p.projects.length,6);});
