// Funcionamiento de la web. Normalmente no hace falta tocar este archivo:
// los textos y enlaces están en datos.js y el diseño en estilos.css
{
  const $ = (i) => document.getElementById(i),
    all = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

  // Pestañas
  const vistas = ['home', 'clubes', 'juegos'];
  const ir = () => {
    const h = location.hash.slice(1),
      v = vistas.includes(h) ? h : 'home';
    vistas.forEach((x) => ($('v-' + x).hidden = x !== v));
    all('.pestana').forEach((a) =>
      a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
    );
    if (h === 'visitanos') $(h).scrollIntoView();
    else scrollTo(0, 0);
  };
  addEventListener('hashchange', ir);

  // Enlaces: si falta el dato, el botón lo dice en vez de no hacer nada
  let reloj;
  const avisar = (t) => {
    $('aviso').textContent = t;
    $('aviso').hidden = false;
    clearTimeout(reloj);
    reloj = setTimeout(() => ($('aviso').hidden = true), 3500);
  };
  const enlazar = (a, url, falta) => {
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.href = '#';
      a.addEventListener('click', (e) => {
        e.preventDefault();
        avisar(falta);
      });
    }
  };
  all('[data-red]').forEach((a) =>
    enlazar(a, DATOS[a.dataset.red], 'Falta añadir el enlace de ' + (a.dataset.red === 'whatsapp' ? 'WhatsApp' : 'Instagram')),
  );
  enlazar(
    $('mapa'),
    DATOS.direccion && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(DATOS.direccion),
    'Falta añadir la dirección',
  );
  $('datos').innerHTML = [
    ['Dónde', DATOS.direccion],
    ['Correo', DATOS.correo],
  ]
    .map(([a, b]) => `<div><dt>${a}</dt><dd>${b ? esc(b) : '<span class="nota">Por añadir</span>'}</dd></div>`)
    .join('');

  // Dibujos
  const mp = (x, y, s, c) => `<use href="#mp" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`;
  const d20 = (x, y, s, a, b) =>
    `<g transform="translate(${x} ${y}) scale(${s})" stroke="#141414" stroke-width="4" stroke-linejoin="round"><path d="M50 3 92 27v46L50 97 8 73V27z" fill="${b}"/><path d="M50 22 74 66H26z" fill="${a}"/><path d="M50 3v19M8 27l42-5 42 5M8 27l18 39M92 27 74 66M8 73l18-7M92 73l-18-7M26 66l24 31 24-31" fill="none"/></g>`;
  const carta = (x, y, r, c, d) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-32" y="-46" width="64" height="92" rx="8" fill="${c}" stroke="#141414" stroke-width="4"/><path d="M0-20 16 0 0 20-16 0z" fill="${d}"/></g>`;
  const peon = (x, y, s, c) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M50 8a18 18 0 0 1 11 32h6v8h-8c1 16 7 26 17 34v12H24V82c10-8 16-18 17-34h-8v-8h6A18 18 0 0 1 50 8z" fill="${c}"/>`;
  const K = 'stroke="#141414" stroke-width="3" stroke-linejoin="round"';
  const ICONO = {
    libro: `<g ${K}><path d="M50 30C40 21 26 19 13 22v52c13-3 27-1 37 7 10-8 24-10 37-7V22c-13-3-27-1-37 8z" fill="#fefbf6"/><path d="M50 30v51" fill="none"/><path d="M64 23.500v28l6-6 6 5V21c-4 0-8 1-12 2.500z" fill="#fb0"/><path d="M22 35c7-1 13 0 19 3M22 47c7-1 13 0 19 3M22 59c7-1 13 0 19 3M59 62c6-3 12-4 19-3" fill="none"/></g>`,
    claqueta: `<g ${K}><path d="M15 44h70v38H15z" fill="#fefbf6"/><path d="M15 32h70v12H15z" fill="#fb0"/><path d="M27 32l-6 12h12l6-12zM51 32l-6 12h12l6-12zM75 32l-6 12h12l4-8v-4z" fill="#141414"/><g transform="rotate(-14 15 32)"><path d="M15 20h70v12H15z" fill="#fb0"/><path d="M21 20l6 12h12l-6-12zM45 20l6 12h12l-6-12zM69 20l6 12h10v-2l-4-10z" fill="#141414"/></g><path d="M44 53l17 10-17 10z" fill="#303030"/></g>`,
    comic: `<g ${K}><path d="M50 12l8 13 14-9 1 16 16-2-7 14 13 8-14 7 6 14-15-1-2 16-13-9-8 13-8-13-14 8-1-16-16 1 7-14-13-7 14-8-6-14 15 2 2-16 13 9z" fill="#fb0"/><path d="M29 36h42a6 6 0 0 1 6 6v15a6 6 0 0 1-6 6H50L37 74l2-11H29a6 6 0 0 1-6-6V42a6 6 0 0 1 6-6z" fill="#fefbf6"/></g><g fill="#141414"><circle cx="37" cy="49.500" r="4"/><circle cx="50" cy="49.500" r="4"/><circle cx="63" cy="49.500" r="4"/></g>`,
    d20: d20(14, 14, 0.72, '#fb0', '#fefbf6'),
    meeple: mp(16, 15, 0.68, '#fb0'),
    cartas: `<g transform="translate(50 54) scale(.62)">${carta(-24, 0, -16, '#fefbf6', '#303030')}${carta(22, 0, 12, '#fb0', '#141414')}</g>`,
    peon: peon(12, 12, 0.76, '#fefbf6'),
  };
  const hex = (x, y, c) => `<path d="M${x} ${y - 60}l52 30v60l-52 30-52-30v-60z" fill="${c}" stroke="#141414" stroke-width="5"/>`;
  const mesa = '<path d="M0 290h600v110H0z" fill="#303030"/><path d="M0 290h600v14H0z" fill="#141414"/>';
  const ESCENAS = [
    [
      'Tardes de partidas',
      '#fb0',
      mesa + mp(50, 120, 1.75, '#141414') + mp(215, 90, 2.05, '#fefbf6') + mp(410, 130, 1.65, '#e09c00'),
    ],
    [
      'Dados sobre la mesa',
      '#303030',
      '<path d="M0 300h600v100H0z" fill="#141414"/><circle cx="300" cy="190" r="165" fill="#3d3d3d"/>' +
        d20(165, 60, 2.7, '#fb0', '#fefbf6') +
        d20(425, 235, 1.05, '#fefbf6', '#fb0') +
        d20(65, 250, 0.9, '#fefbf6', '#e09c00'),
    ],
    [
      'Noches de estrategia',
      '#fefbf6',
      [
        [144, 65, '#fb0'],
        [248, 65, '#303030'],
        [352, 65, '#e09c00'],
        [456, 65, '#fefbf6'],
        [92, 155, '#fefbf6'],
        [196, 155, '#e09c00'],
        [300, 155, '#fb0'],
        [404, 155, '#303030'],
        [508, 155, '#fb0'],
        [144, 245, '#303030'],
        [248, 245, '#fefbf6'],
        [352, 245, '#fb0'],
        [456, 245, '#e09c00'],
        [196, 335, '#fb0'],
        [300, 335, '#303030'],
        [404, 335, '#fefbf6'],
      ]
        .map((h) => hex(...h))
        .join('') +
        mp(262, 112, 0.78, '#141414') +
        mp(420, 208, 0.7, '#141414'),
    ],
    [
      'Torneos de cartas',
      '#e09c00',
      `<ellipse cx="300" cy="440" rx="420" ry="170" fill="#303030"/><g transform="translate(300 330) scale(2.1)">${[-34, -17, 0, 17, 34].map((r, i) => `<g transform="rotate(${r}) translate(0 -60)">${carta(0, 0, 0, i % 2 ? '#fb0' : '#fefbf6', i % 2 ? '#141414' : '#303030')}</g>`).join('')}</g>`,
    ],
    [
      'Partidas relajadas',
      '#fefbf6',
      '<circle cx="300" cy="215" r="150" fill="#fb0"/>' +
        mesa +
        peon(120, 118, 1.85, '#141414') +
        peon(250, 158, 1.4, '#e09c00') +
        peon(350, 98, 2.05, '#303030'),
    ],
  ];

  // Carrete
  const dibujos = ESCENAS.slice(0, FOTOS.length ? Math.max(0, 4 - FOTOS.length) : ESCENAS.length);
  $('car').innerHTML =
    FOTOS.map(
      (f) =>
        `<figure><img src="${esc(f.src)}" alt="${esc(f.texto)}" loading="lazy"><figcaption>${esc(f.texto)}</figcaption></figure>`,
    ).join('') +
    dibujos
      .map(
        ([t, c, d]) =>
          `<figure><svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" style="background:${c};box-shadow:inset 0 0 0 2px #141414" role="img" aria-label="Ilustración: ${t}">${d}</svg><figcaption>${t}</figcaption></figure>`,
      )
      .join('');
  $('n-fotos').hidden = FOTOS.length > 0;
  const mover = (n) => $('car').scrollBy({ left: n * ($('car').firstElementChild.offsetWidth + 16) });
  $('ant').onclick = () => mover(-1);
  $('sig').onclick = () => mover(1);
  $('car').onkeydown = (e) => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) {
      e.preventDefault();
      mover(n);
    }
  };

  // Clubes y juegos
  $('lista-clubes').innerHTML = CLUBES.map(
    (c) =>
      `<article class="club"><svg viewBox="0 0 100 100" aria-hidden="true">${ICONO[c.icono] || ICONO.meeple}</svg><div><h2>${esc(c.nombre)}</h2><p>${esc(c.texto)}</p>${c.delMes && c.delMes[1].trim() ? `<p class="del-mes"><span>${esc(c.delMes[0])}</span>${esc(c.delMes[1].trim())}</p>` : ''}</div></article>`,
  ).join('');
  const llano = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  const filtrar = () => {
    const q = llano($('q').value.trim()),
      j = +$('fj').value,
      t = +$('ft').value;
    const r = JUEGOS.filter((g) => llano(g[0] + ' ' + g[1]).includes(q) && (!j || (j >= g[2] && j <= g[3])) && (!t || g[4] <= t));
    $('cuantos').textContent = r.length
      ? r.length + (r.length === 1 ? ' juego' : ' juegos')
      : 'Ningún juego encaja. Prueba con otro tiempo o número de jugadores.';
    $('pila').innerHTML = r
      .map(
        (g) =>
          `<li><div><h3>${esc(g[0])}</h3><span>${esc(g[1])}</span></div><div>${g[2] === g[3] ? g[2] : g[2] + ' a ' + g[3]} jug.<br>${g[4]} min</div></li>`,
      )
      .join('');
  };
  ['q', 'fj', 'ft'].forEach((i) => $(i).addEventListener('input', filtrar));
  filtrar();

  // Agenda: lee los eventos de Google Calendar y los pinta con el diseño de la web
  const id = DATOS.calendario;
  enlazar(
    $('suscr'),
    id && 'https://calendar.google.com/calendar/embed?ctz=Europe%2FMadrid&src=' + encodeURIComponent(id),
    'Falta conectar el calendario de Google',
  );
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const mas = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const hora = (d) => d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  const primerMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  let mes = primerMes,
    sel = null,
    eventos = [],
    estado = 'Abriendo la agenda...';

  // Eventos que tocan un día, también los que duran varios
  const delDia = (d) => eventos.filter((e) => e.ini < mas(d, 1) && (e.fin > d || +e.ini === +d));
  const cuando = (e) => {
    const dia = e.ini.toLocaleDateString('es', { weekday: 'long' });
    const ultimo = e.entero ? mas(e.fin, -1) : e.fin;
    if (ultimo - e.ini > 864e5 || (e.entero && ultimo > e.ini))
      return `${dia}, hasta el ${ultimo.toLocaleDateString('es', { day: 'numeric', month: 'long' })}`;
    return e.entero ? `${dia}, todo el día` : `${dia}, ${hora(e.ini)} a ${hora(e.fin)}`;
  };
  const pintar = () => {
    const n = mes.toLocaleDateString('es', { month: 'long' });
    $('mes-n').textContent = n[0].toUpperCase() + n.slice(1) + ' ' + mes.getFullYear();
    $('m-ant').disabled = mes <= primerMes;
    let h = [...'LMXJVSD'].map((x) => `<b>${x}</b>`).join('') + '<span></span>'.repeat((mes.getDay() + 6) % 7);
    for (let i = 1, t = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate(); i <= t; i++) {
      const d = new Date(mes.getFullYear(), mes.getMonth(), i),
        c = +d === +hoy ? ' class="hoy"' : '';
      h += delDia(d).length
        ? `<button${c} data-d="${i}" aria-pressed="${+d === +sel}" aria-label="${d.toLocaleDateString('es', { day: 'numeric', month: 'long' })}, ver eventos">${i}</button>`
        : `<span${c}>${i}</span>`;
    }
    $('dias').innerHTML = h;
    const lista = sel ? delDia(sel) : eventos.filter((e) => e.fin > new Date()).slice(0, 5);
    $('citas-t').textContent = sel
      ? sel.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, (x) => x.toUpperCase())
      : 'Próximos eventos';
    $('citas').innerHTML = lista.length
      ? lista
          .map(
            (e) =>
              `<li><div class="dia">${e.ini.getDate()}<small>${e.ini.toLocaleDateString('es', { month: 'short' })}</small></div><strong>${esc(e.titulo)}</strong><div>${cuando(e)}${e.lugar ? '<br>' + esc(e.lugar) : ''}</div></li>`,
          )
          .join('')
      : `<li class="vacia">${estado}</li>`;
  };
  $('dias').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = new Date(mes.getFullYear(), mes.getMonth(), +b.dataset.d);
    sel = +d === +sel ? null : d;
    pintar();
    $('dias').querySelector(`[data-d="${b.dataset.d}"]`).focus();
  };
  const paso = (n) => {
    mes = new Date(mes.getFullYear(), mes.getMonth() + n, 1);
    sel = null;
    pintar();
  };
  $('m-ant').onclick = () => paso(-1);
  $('m-sig').onclick = () => paso(1);
  pintar();

  // Las fechas sin hora ("2027-01-16") se leen como día completo
  const fecha = (t) => (t.length === 10 ? new Date(t + 'T00:00:00') : new Date(t));
  const ejemplo = () => {
    for (let i = 0; i < 180; i++) {
      const d = mas(hoy, i);
      SEMANA.filter((s) => s.dia === d.getDay()).forEach((s) => {
        const a = (h) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), ...h.split(':'));
        eventos.push({ titulo: s.titulo, ini: a(s.ini), fin: a(s.fin), entero: false, lugar: '' });
      });
    }
    $('n-cal').hidden = false;
    pintar();
  };
  const deGoogle = () => {
    $('google').innerHTML =
      `<iframe title="Calendario de la asociación" loading="lazy" src="https://calendar.google.com/calendar/embed?src=${encodeURIComponent(id)}&ctz=Europe%2FMadrid&hl=es&wkst=2&showTitle=0&showPrint=0&mode=AGENDA"></iframe>`;
    $('google').hidden = false;
    $('propio').hidden = true;
  };
  if (!id || !DATOS.agenda || /claude/.test(location.hostname)) ejemplo();
  else
    fetch(DATOS.agenda + '?agenda=1')
      .then((r) => r.json())
      .then((lista) => {
        eventos = lista.map((e) => ({
          titulo: e.titulo,
          lugar: e.lugar,
          entero: e.ini.length === 10,
          ini: fecha(e.ini),
          fin: fecha(e.fin),
        }));
        estado = 'De momento no hay nada apuntado. Pregunta en el grupo de WhatsApp.';
        pintar();
      })
      .catch(deGoogle); // si la app no responde, sale el calendario de Google
  ir();
}
