/* Машина на странице: подключает 3D (car3d.js) к блокам .c3 и двигает их вместе с прокруткой.
   Картинка внутри блока — запасная: видна, пока 3D не готово или если его нет.
   data-car — настройки машины, data-move — характер движения:
     drive — приехала справа, при прокрутке уезжает влево;  climb — то же, но в гору;
     turn  — сначала поворачивается вокруг себя, потом уезжает;  road — подъезжает издалека по дороге, уезжает мимо зрителя;
     pass  — для блоков ниже: въезжает справа, постоит посередине и уезжает влево, всё — от прокрутки. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), inOut = (t) => t * t * (3 - 2 * t), outCubic = (t) => 1 - (1 - t) ** 3;
let lib; const load = () => lib || (lib = import('./car3d.js?v=1'));
const top0 = (e) => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
const left0 = (e) => { let x = 0; for (; e; e = e.offsetParent) x += e.offsetLeft; return x; };

function run(box) {
  const o = JSON.parse(box.dataset.car), move = box.dataset.move || 'drive', hero = move !== 'pass', yaw = o.yaw ?? 0.6, view = o.view || 5.6;
  const slope = move === 'climb' ? +(box.dataset.slope || 9) * Math.PI / 180 : 0;
  let c3 = null, begun = false, came = 1, pos = 0, vel = 0, raf = 0, last = 0, t0 = 0, path = 0, G = null;
  const MS = move === 'road' ? 4000 : 3600;
  const LAG = 0.75, TOP = hero ? (move === 'turn' ? 0.29 : 0.4) : 0.15;   // запаздывание за прокруткой (с) и предел скорости (доля пути в секунду)
  const measure = () => { const vw = document.documentElement.clientWidth; G = { vw, vh: innerHeight, w: box.offsetWidth, h: box.offsetHeight, x: left0(box), y: top0(box) }; G.px = G.w / view; };
  const target = () => {
    if (hero) { const end = Math.max(260, Math.min(G.vh * 1.05, G.y + G.h * 0.8 - 60)); return clamp((scrollY - 20) / (end - 20)); }
    return clamp((scrollY + G.vh - G.y) / (G.vh + G.h));
  };
  const place = () => {
    let x = 0, y = 0, s = 1, turn = 0, to = 0, roll = 0;
    if (hero) {
      const e = 1 - came, away = G.x + G.w * 1.08, k = Math.pow(pos, 1.45);
      if (move === 'road') { // издалека по дороге — к зрителю, потом мимо
        s = (1 - 0.86 * e) * (1 + 0.32 * k); x = e * G.w * 0.1 - k * away; y = -e * G.h * 0.27 + k * G.h * 0.16; roll = (e * -14) - x / G.px; turn = clamp(pos * 1.6); to = 0.25;
      } else {
        x = e * path - k * away; roll = -x / G.px; turn = clamp(pos * 2.2);
        if (move === 'turn') { const p = clamp(pos / 0.55), q = clamp((pos - 0.3) / 0.7); x = e * path - Math.pow(q, 1.5) * away; roll = -x / G.px; turn = inOut(p); to = Math.PI * 2; }
        y = x * Math.tan(slope);
      }
      box.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(slope * 180 / Math.PI).toFixed(2)}deg) scale(${s.toFixed(4)})`;
    } else {
      const a = 1 - Math.sin(clamp((pos - 0.04) / 0.42) * Math.PI / 2), b = Math.pow(clamp((pos - 0.57) / 0.42), 1.5);
      x = a * (G.vw - G.x + 20) - b * (G.x + G.w + 20); roll = -x / G.px; turn = Math.max(inOut(a), clamp(b * 3)); to = b > 0 ? 0 : 0.05;
      // стоит посередине — медленно поворачивается вслед за прокруткой
      box.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    }
    if (c3) c3.follow(turn, roll, to);
    box.style.visibility = Math.abs(x) > G.vw + G.w ? 'hidden' : '';
  };
  const frame = (now) => {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    let busy = false;
    if (came < 1) { came = outCubic(clamp((now - t0) / MS)); if (now - t0 >= MS) came = 1; else busy = true; }
    // Машина «с весом»: мягко трогается, мягко останавливается и не едет быстрее TOP, как бы резко ни листали.
    const to = target(), w = 2 / LAG, q = 1 / (1 + w * dt + 0.48 * (w * dt) ** 2 + 0.235 * (w * dt) ** 3);
    const d = clamp(pos - to, -TOP * LAG, TOP * LAG), g = (vel + w * d) * dt, was = pos;
    vel = (vel - w * g) * q; pos = pos - d + (d + g) * q;
    if ((to - was) * (pos - to) > 0 || (Math.abs(to - pos) < 0.0006 && Math.abs(vel) < 0.004)) { pos = to; vel = 0; }
    if (pos !== to) busy = true;
    place(); if (busy) wake();
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const kick = () => { if (begun && !raf) { last = performance.now(); wake(); } };
  const make = async () => {
    const m = await load(); let k = await m.createCar(box, { ...o, view, yaw, onLost: () => { c3 = null; } });
    k.face(yaw); c3 = k; if (begun) place();
  };
  const begin = () => {
    if (begun) return; begun = true; measure(); pos = target();
    path = G.vw - G.x + 30;
    if (hero && pos < 0.05) { came = 0; t0 = last = performance.now(); if (c3) c3.driveIn(MS, 0, move === 'road' ? 1.25 : 0); }
    box.classList.add('is-on'); place(); wake();
    addEventListener('scroll', kick, { passive: true });
    new ResizeObserver(() => { measure(); kick(); }).observe(document.documentElement);
  };
  box.car = () => c3; // для примерки цвета
  if (calm) { box.classList.add('is-on'); make().catch(() => {}); return; }
  if (hero) {
    // 3D ждём не дольше 2,2 с: опоздала — приедет картинка, а 3D незаметно встанет на её место
    const go = () => { const t = setTimeout(begin, 2200); make().catch(() => {}).then(() => { clearTimeout(t); begin(); }); };
    document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
  } else {
    begin();
    new IntersectionObserver((e, io) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); make().then(place).catch(() => {}); } }, { rootMargin: '900px 0px' }).observe(box.parentElement);
  }
}
document.querySelectorAll('.c3').forEach(run);
addEventListener('pageshow', (e) => { if (e.persisted) dispatchEvent(new Event('scroll')); });

/* короткий отклик телефона на нажатие кнопки (где поддерживается) */
if (navigator.vibrate) document.addEventListener('click', (e) => { if (e.target.closest('.btn, .chip, .lang__btn')) navigator.vibrate(8); }, { passive: true });
