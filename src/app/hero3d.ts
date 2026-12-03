import * as THREE from 'three';

const VERT = /* glsl */`
uniform float uTime; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying vec3 vP;
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 disp(vec3 p){ float n=noise(p*1.35+vec3(0.,uTime*.22,uTime*.12)); return p*(1.+uAmp*(n-.5)*1.1); }
void main(){
  vec3 n=normalize(position); vec3 t=normalize(cross(n,abs(n.y)>.99?vec3(1,0,0):vec3(0,1,0))); vec3 b=cross(n,t);
  vec3 p0=disp(n), p1=disp(normalize(n+t*.01)), p2=disp(normalize(n+b*.01));
  vec3 nn=normalize(cross(p1-p0,p2-p0)); if(dot(nn,n)<0.) nn=-nn;
  vN=normalMatrix*nn; vP=p0; vec4 mv=modelViewMatrix*vec4(p0,1.); vV=-mv.xyz; gl_Position=projectionMatrix*mv;
}`;
const FRAG = /* glsl */`
uniform float uTime; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){
  vec3 N=normalize(vN), V=normalize(vV);
  float fres=pow(1.-max(dot(N,V),0.),2.4);
  float t=dot(N,vec3(.4,.8,.3))*.5+.5+sin(vP.y*7.+uTime*.7)*.05;
  vec3 col=mix(uB,uA,smoothstep(.15,.85,t)); col=mix(col,uC,fres*.95);
  vec3 L=normalize(vec3(-.5,.8,.6)); float spec=pow(max(dot(reflect(-L,N),V),0.),52.);
  float band=smoothstep(.96,1.,sin(vP.y*18.+uTime)*.5+.5)*.12;
  col=col*(.3+.7*t)+spec*.85+fres*uA*.45+band;
  gl_FragColor=vec4(col,1.);
}`;

/** Starts the hero scene. Returns a disposer, or null when WebGL is unavailable. */
export function startHero(canvas: HTMLCanvasElement, host: HTMLElement, reduce: boolean, coarse: boolean): (() => void) | null {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, alpha: true, powerPreference: 'high-performance' }); }
  catch { return null; }
  renderer.setClearColor(0x000000, 0);
  const dprCap = coarse ? 1.5 : 2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
  camera.position.z = 7;
  const world = new THREE.Group(); scene.add(world);

  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG,
    uniforms: { uTime: { value: 0 }, uAmp: { value: 0.55 }, uA: { value: new THREE.Color('#7cf5c8') }, uB: { value: new THREE.Color('#2a2f6b') }, uC: { value: new THREE.Color('#9b8cff') } }
  });
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, coarse ? 14 : 28), mat);
  world.add(blob);

  const ringMat = (c: string, o: number) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.008, 6, 180), ringMat('#7cf5c8', 0.55));
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.006, 6, 180), ringMat('#9b8cff', 0.4));
  // Three small orbiting crystals extend the existing WebGL scene, without new dependencies.
  const orbitGeo = new THREE.OctahedronGeometry(0.12);
  const orbitMats = ['#7cf5c8', '#9b8cff', '#b9ffe6'].map(color =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.86 }));
  const satellites = orbitMats.map(material => new THREE.Mesh(orbitGeo, material));
  satellites.forEach(satellite => world.add(satellite));
  ringA.rotation.x = 1.25; ringB.rotation.set(0.5, 0.4, 0); world.add(ringA, ringB);

  const count = coarse ? 380 : 900, pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3.2 + Math.random() * 7, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph) - 2], i * 3);
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pMat = new THREE.PointsMaterial({ color: '#b9ffe6', size: 0.022, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending });
  const stars = new THREE.Points(pGeo, pMat); scene.add(stars);

  let wide = true;
  const layout = () => {
    const w = Math.max(host.clientWidth, 1), h = Math.max(host.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    wide = w > 820;
    world.position.set(wide ? (document.documentElement.dir === 'rtl' ? -2.5 : 2.5) : 0, wide ? 0 : 1.7, 0);
    world.scale.setScalar(wide ? 1.1 : 0.78);
  };
  layout();
  const ro = new ResizeObserver(layout); ro.observe(host);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => { pointer.tx = (e.clientX / innerWidth) * 2 - 1; pointer.ty = (e.clientY / innerHeight) * 2 - 1; };
  addEventListener('pointermove', onMove, { passive: true });

  const clock = new THREE.Clock(); let raf = 0, inView = true, tabOn = !document.hidden, lost = false;
  const frame = () => {
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
    const p = Math.min(Math.max(scrollY / Math.max(host.clientHeight, 1), 0), 1.2);
    mat.uniforms['uTime'].value = t;
    mat.uniforms['uAmp'].value = 0.55 + p * 0.5;
    world.rotation.y = t * 0.12 + pointer.x * 0.55 + p * 1.6;
    world.rotation.x = pointer.y * 0.3 + p * 0.4;
    world.position.x = wide ? (document.documentElement.dir === 'rtl' ? -2.5 : 2.5) : 0;
    world.position.y = (wide ? 0 : 1.7) + p * 2.2;
    satellites.forEach((satellite, i) => {
      const a = t * (0.34 + i * 0.09) + i * Math.PI * 2 / 3;
      const r = 2.25 + i * 0.22;
      satellite.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.44, Math.sin(a) * r * 0.8);
      satellite.rotation.set(t * 0.42 + i, t * 0.65, a);
    });
    world.scale.setScalar((wide ? 1.1 : 0.78) * (1 - p * 0.25));
    ringA.rotation.z = t * 0.2; ringB.rotation.z = -t * 0.13;
    stars.rotation.y = t * 0.015 + pointer.x * 0.08; stars.position.y = p * 1.4;
    renderer.render(scene, camera);
  };
  const loop = () => { raf = requestAnimationFrame(loop); frame(); };
  const sync = () => {
    const on = inView && tabOn && !reduce && !lost;
    if (on && !raf) loop(); else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }); io.observe(host);
  const onVis = () => { tabOn = !document.hidden; sync(); };
  document.addEventListener('visibilitychange', onVis);
  const onLost = (e: Event) => { e.preventDefault(); lost = true; host.classList.remove('gl'); sync(); };
  const onRestored = () => { lost = false; host.classList.add('gl'); if (reduce) frame(); else sync(); };
  canvas.addEventListener('webglcontextlost', onLost); canvas.addEventListener('webglcontextrestored', onRestored);

  if (reduce) frame(); else sync();
  return () => {
    cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect();
    removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onLost); canvas.removeEventListener('webglcontextrestored', onRestored);
    scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mm = m.material as THREE.Material | undefined; mm?.dispose?.(); });
    renderer.dispose();
  };
}
