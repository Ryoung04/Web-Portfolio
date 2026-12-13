// Original chibi drawings for the site: Reise (two poses) and the companion drone "Pip".
// Colors are named at the top so they're easy to tweak.
window.CHIBI = (() => {
  const C = {
    skin: '#f3c9a5', skinSh: '#e0a985', hair: '#1f1814', hairHi: '#3a2c25',
    hoodie: '#b8bec6', hoodieSh: '#9aa1ab', jacket: '#1b1e24', jacketHi: '#2d323b',
    jeans: '#2f5a9a', jeansSh: '#24477c', shoe: '#121418', eye: '#2a1810', blush: '#f29a9a'
  };

  // Messy textured cut: tousled volume on top, piecey fringe falling to the brows, flicks over the ears.
  const locks = [[46,72,46,102],[60,86,64,92],[76,100,80,96],[92,112,98,86],[106,128,118,94],[120,144,136,92],[134,160,158,102]];
  const hairBack = `
    <path d="M46 106 C38 80 42 58 52 44 L150 44 C160 58 164 80 156 106 C150 96 149 86 148 78 L54 78 C53 86 52 96 46 106Z" fill="${C.hair}"/>`;
  const hairFront = `
    <path d="M44 92 C36 66 46 40 64 32 C68 20 84 12 98 18 C108 8 128 8 138 20 C154 22 168 44 160 70 C162 80 160 88 158 92 L150 64 L52 64Z" fill="${C.hair}"/>
    ${locks.map(([a,b,tx,ty]) => `<path d="M${a} 56 C${a} 70 ${tx-6} ${ty-10} ${tx} ${ty} C${tx+4} ${ty-14} ${b} 74 ${b} 56Z" fill="${C.hair}"/>`).join('')}
    <path d="M72 26 q-2-10 8-14 M118 14 q6-8 16-6" stroke="${C.hair}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M62 46 C72 32 88 26 100 28 M106 24 C120 22 136 30 146 44 M84 50 C92 42 104 40 114 44" stroke="${C.hairHi}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M84 66 C84 76 82 84 80 90 M112 66 C116 76 118 84 118 90 M136 68 C140 76 138 84 136 88" stroke="${C.hairHi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;

  const face = `
    <ellipse cx="44" cy="100" rx="9" ry="12" fill="${C.skin}"/>
    <ellipse cx="158" cy="100" rx="9" ry="12" fill="${C.skin}"/>
    <circle cx="161" cy="109" r="3" fill="#e9eef5" stroke="#9aa6b5" stroke-width="1"/>
    <path d="M46 92 C46 60 70 48 101 48 C134 48 156 60 156 92 C156 128 132 150 101 150 C70 150 46 128 46 92Z" fill="${C.skin}"/>
    <path d="M60 128 q40 30 82 0 q-14 22-41 22 q-27 0-41-22Z" fill="${C.skinSh}" opacity=".5"/>
    <g class="eyes">
      <ellipse cx="78" cy="102" rx="9" ry="11" fill="${C.eye}"/><ellipse cx="124" cy="102" rx="9" ry="11" fill="${C.eye}"/>
      <circle cx="81" cy="98" r="3.4" fill="#fff"/><circle cx="127" cy="98" r="3.4" fill="#fff"/>
      <circle cx="75" cy="107" r="1.6" fill="#fff" opacity=".8"/><circle cx="121" cy="107" r="1.6" fill="#fff" opacity=".8"/>
    </g>
    <path d="M68 88 q10-6 20-1 M114 87 q10-5 20 1" stroke="${C.hair}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="64" cy="120" rx="9" ry="5" fill="${C.blush}" opacity=".55"/><ellipse cx="138" cy="120" rx="9" ry="5" fill="${C.blush}" opacity=".55"/>
    <path d="M86 120 Q101 122 116 120 Q114 138 101 138 Q88 138 86 120Z" fill="#7a2b2b"/>
    <path d="M87 120.5 Q101 123 115 120.5 L114 126 Q101 128 88 126Z" fill="#fff"/>
    <path d="M94 134 q7 4 14 0" stroke="#e86f6f" stroke-width="4" fill="none" stroke-linecap="round"/>`;

  const legs = `
    <path d="M70 200 L64 240 L96 240 L100 204Z" fill="${C.jeans}"/>
    <path d="M102 204 L106 240 L138 240 L132 200Z" fill="${C.jeans}"/>
    <path d="M84 206 L80 240 L96 240 L100 206Z" fill="${C.jeansSh}" opacity=".6"/>
    <path d="M118 206 L122 240 L138 240 L132 204Z" fill="${C.jeansSh}" opacity=".6"/>
    <ellipse cx="80" cy="242" rx="18" ry="6" fill="${C.shoe}"/><ellipse cx="122" cy="242" rx="18" ry="6" fill="${C.shoe}"/>`;

  const torso = `
    <path d="M66 162 Q66 150 80 148 L122 148 Q136 150 136 162 L138 204 Q101 212 64 204Z" fill="${C.jacket}"/>
    <path d="M86 150 L116 150 L114 206 Q101 208 88 206Z" fill="${C.hoodie}"/>
    <path d="M80 146 Q101 162 122 146 Q118 158 101 160 Q84 158 80 146Z" fill="${C.hoodieSh}"/>
    <path d="M95 158 L93 178 M107 158 L109 178" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <path d="M88 150 L86 206 M114 150 L116 206" stroke="${C.jacketHi}" stroke-width="2"/>
    <path d="M78 148 L88 162 L86 150Z M124 148 L114 162 L116 150Z" fill="${C.jacketHi}"/>`;

  // Raised arm with a peace sign (viewer's left), resting arm (viewer's right).
  const peaceArm = `
    <g class="peace">
      <path d="M70 160 Q46 150 40 122" stroke="${C.jacket}" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M43 132 q-2-6 2-10" stroke="${C.jacketHi}" stroke-width="3" fill="none"/>
      <path d="M33 104 l-6-24" stroke="${C.skin}" stroke-width="8" stroke-linecap="round"/>
      <path d="M41 104 l2-25" stroke="${C.skin}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="38" cy="112" r="11" fill="${C.skin}"/>
      <path d="M31 110 q7 4 14 0" stroke="${C.skinSh}" stroke-width="2" fill="none"/>
    </g>`;
  const waveArm = `
    <g class="wave">
      <path d="M70 160 Q48 150 44 118" stroke="${C.jacket}" stroke-width="20" fill="none" stroke-linecap="round"/>
      <circle cx="43" cy="106" r="12" fill="${C.skin}"/>
      <path d="M34 98 l-3-10 M40 95 l-1-11 M46 95 l1-11 M52 98 l3-9" stroke="${C.skin}" stroke-width="6" stroke-linecap="round"/>
    </g>`;
  const restArm = `
    <path d="M132 162 Q150 176 146 198" stroke="${C.jacket}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="145" cy="204" r="10" fill="${C.skin}"/>`;

  // Static 2D scene: Reise at a desk, playing a gacha game on the monitor, PC tower beside the desk.
  // Wall shelf from Reise's room: plant, framed art, figure boxes, shadow box, tumbler, and a hanging vine.
  const box = (x, y, hair, hood) => `<g transform="translate(${x} ${y})"><rect width="13" height="15" rx="1" fill="#eef3f8"/><rect x="0" y="0" width="13" height="3" fill="#3d7fd6"/><rect x="2" y="4" width="9" height="9" rx="1" fill="#cfe0f2"/><circle cx="6.5" cy="8.5" r="3" fill="#f3c9a5"/><path d="M3.3 8 q3.2-4.5 6.4 0" fill="${hair}"/>${hood ? '' : ''}</g>`;
  const vine = (x, len, sway) => { let d = '', out = ''; for (let k = 0; k < len; k++) { const y = 34 + k * 7, xx = x + Math.sin(k * .9) * sway; out += `<circle cx="${xx.toFixed(1)}" cy="${y}" r="2.6" fill="${k % 4 === 2 ? '#d9a5b3' : '#7fae8a'}"/>`; d += (k ? ' L' : 'M') + xx.toFixed(1) + ' ' + y; } return `<path d="${d}" stroke="#6b8f74" stroke-width="1" fill="none"/>${out}`; };
  const shelf = `
      <g class="shelf">
        <rect x="24" y="26" width="186" height="6" rx="1.5" fill="#b9874f"/>
        <path d="M28 29 q40-2 80 0 t96 0" stroke="#d9a46a" stroke-width="1" fill="none" opacity=".7"/>
        <path d="M46 32 v6 l10 -6Z M182 32 v6 l10 -6Z" fill="#16191f"/>
        ${vine(30, 9, 2.5)}${vine(38, 7, 2)}
        <rect x="31" y="18" width="8" height="8" fill="#a77a4c"/>
        <path d="M42 14 h18 l-2 12 h-14Z" fill="#eef1f4"/>
        <g fill="#4c9a6a"><path d="M51 14 q-10-6-12-14 q10 2 12 14Z"/><path d="M51 14 q2-12 10-16 q2 10-10 16Z"/><path d="M51 14 q-2-10 2-18 q5 8-2 18Z"/><path d="M47 14 q-12 2-14-4 q8-4 14 4Z"/></g>
        <rect x="62" y="5" width="20" height="21" fill="#2f6fd8"/><rect x="64.5" y="7.5" width="15" height="16" fill="#f4f7fb"/>
        <path d="M68 22 q4-12 9-8 q-3 4-1 8Z" fill="#3d8fd6"/>
        ${box(86, 11, '#e8c070')}${box(100, 11, '#1f1814')}${box(114, 11, '#1f1814')}${box(128, 11, '#d9a5b3')}
        ${box(93, -4, '#d9773f')}${box(107, -4, '#1f1814')}
        ${box(100, -19, '#1f1814')}
        <rect x="146" y="-6" width="32" height="32" rx="1" fill="#16191f"/><rect x="149" y="-3" width="26" height="26" fill="#f1f4f8"/>
        <path d="M152 18 q4-14 12-16 q6 4 4 10 q-6 0-4 8Z" fill="#1d3c78"/>
        <path d="M158 6 q8 4 14 12" stroke="#c9a24a" stroke-width="1.5" fill="none"/>
        ${box(158, 11, '#1f1814')}
        <path d="M184 13 h11 l-1 13 h-9Z" fill="#16191f"/><rect x="184" y="13" width="11" height="3" fill="#2a2f38"/>
        <rect x="197" y="20" width="5" height="6" rx="1" fill="#2f6fd8"/>
      </g>`;

  const reise = () => {
    const rays = Array.from({length: 12}, (_, k) => { const a = k * Math.PI / 6, x = 222 + Math.cos(a) * 60, y = 102 + Math.sin(a) * 60; return `<path d="M222 102 L${(x - Math.sin(a) * 5).toFixed(1)} ${(y + Math.cos(a) * 5).toFixed(1)} L${(x + Math.sin(a) * 5).toFixed(1)} ${(y - Math.cos(a) * 5).toFixed(1)}Z"/>`; }).join('');
    return `
    <svg class="chibi scene" viewBox="0 -74 364 314" role="img" aria-label="Cartoon of Reise at a desk playing a gacha game on a PC">
      <defs>
        <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173a7a"/><stop offset="1" stop-color="#0b1f45"/></linearGradient>
        <clipPath id="scrClip"><rect x="176" y="66" width="92" height="72" rx="3"/></clipPath>
      </defs>
      <ellipse cx="194" cy="222" rx="150" ry="10" fill="#000" opacity=".25"/>
      ${shelf}
      <g transform="translate(364 0) scale(-1 1)">

      <!-- glow from the screen -->
      <path d="M176 70 L112 64 L112 120 L176 136Z" fill="#8fb8ff" opacity=".08"/>

      <!-- chair -->
      <rect x="52" y="88" width="30" height="82" rx="12" fill="#13161c"/>
      <rect x="62" y="96" width="10" height="62" rx="5" fill="#3d7fd6"/>
      <rect x="60" y="162" width="64" height="12" rx="6" fill="#13161c"/>
      <rect x="88" y="174" width="6" height="26" fill="#2a2f38"/>
      <path d="M62 206 L120 206" stroke="#2a2f38" stroke-width="6" stroke-linecap="round"/>
      <circle cx="64" cy="212" r="5" fill="#13161c"/><circle cx="118" cy="212" r="5" fill="#13161c"/>

      <!-- desk -->
      <rect x="126" y="146" width="226" height="10" rx="3" fill="#6b4a32"/>
      <rect x="126" y="146" width="226" height="3" rx="1.5" fill="#8a6345"/>
      <rect x="134" y="156" width="8" height="62" fill="#4f3624"/><rect x="336" y="156" width="8" height="62" fill="#4f3624"/>

      <!-- PC tower under the desk -->
      <rect x="286" y="160" width="40" height="58" rx="3" fill="#16191f"/>
      <rect x="290" y="165" width="26" height="48" rx="2" fill="#0b1f45"/>
      <g fill="none" stroke-width="2.2"><circle cx="303" cy="177" r="6" stroke="#6fd3ff"/><circle cx="303" cy="198" r="6" stroke="#8fb8ff"/></g>
      <rect x="319" y="166" width="3" height="46" rx="1.5" fill="#6fd3ff" opacity=".8"/>

      <!-- main monitor: gacha pull -->
      <rect x="216" y="138" width="12" height="8" fill="#2a2f38"/>
      <rect x="204" y="143" width="36" height="4" rx="2" fill="#2a2f38"/>
      <rect x="171" y="61" width="102" height="82" rx="6" fill="#16191f"/>
      <rect x="176" y="66" width="92" height="72" rx="3" fill="url(#scr)"/>
      <g clip-path="url(#scrClip)"><g transform="translate(444 0) scale(-1 1)">
        <g fill="#f2d27a" opacity=".35">${rays}</g>
        <circle cx="222" cy="102" r="22" fill="#f2d27a" opacity=".25"/>
        <rect x="208" y="80" width="28" height="40" rx="3" fill="#0e2c3d" stroke="#f2d27a" stroke-width="2"/>
        <path d="M214 119 C214 108 230 108 230 119Z" fill="#3d7fd6"/>
        <path d="M218 109 L222 114 L226 109Z" fill="#fff"/>
        <path d="M211 98 C209 84 235 84 233 98 L234 108 C230 104 228 100 228 98 L216 98 C216 100 214 104 210 108Z" fill="#e3e9f5"/>
        <circle cx="222" cy="96" r="9.5" fill="#f6d7bf"/>
        <path d="M212 95 C212 84 232 84 232 95 C228 90 224 92 222 89 C220 92 216 90 212 95Z" fill="#e3e9f5"/>
        <ellipse cx="218.5" cy="98" rx="1.6" ry="2.2" fill="#3d7fd6"/><ellipse cx="225.5" cy="98" rx="1.6" ry="2.2" fill="#3d7fd6"/>
        <path d="M220.5 102 q1.5 1.2 3 0" stroke="#c0605f" stroke-width="1" fill="none" stroke-linecap="round"/>
        <path d="M229 86 l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3Z" fill="#f2d27a"/>
        <text x="222" y="131" text-anchor="middle" font-size="8" fill="#f2d27a" font-family="sans-serif">★★★★★</text>
        <rect x="180" y="70" width="20" height="5" rx="2.5" fill="#e8f1f4" opacity=".5"/>
        <rect x="246" y="70" width="18" height="5" rx="2.5" fill="#f2d27a" opacity=".7"/>
      </g></g>

      <!-- second monitor (vertical): code editor -->
      <rect x="298" y="134" width="8" height="12" fill="#2a2f38"/>
      <rect x="290" y="143" width="24" height="4" rx="2" fill="#2a2f38"/>
      <rect x="280" y="44" width="44" height="92" rx="5" fill="#16191f"/>
      <rect x="284" y="48" width="36" height="84" rx="2" fill="#0a1620"/>
      <g stroke-width="3" stroke-linecap="round" transform="translate(604 0) scale(-1 1)">
        <path d="M288 56 h14" stroke="#8fb8ff"/><path d="M292 63 h20" stroke="#e8f1f4" opacity=".6"/><path d="M292 70 h12" stroke="#f2d27a"/>
        <path d="M296 77 h18" stroke="#6fd3ff"/><path d="M296 84 h10" stroke="#e8f1f4" opacity=".6"/><path d="M292 91 h16" stroke="#8fb8ff"/>
        <path d="M288 98 h8" stroke="#e8f1f4" opacity=".6"/><path d="M288 108 h18" stroke="#f2d27a"/><path d="M292 115 h14" stroke="#6fd3ff"/><path d="M292 122 h20" stroke="#e8f1f4" opacity=".6"/>
      </g>

      <!-- keyboard, mouse, mug, lamp -->
      <rect x="146" y="141" width="48" height="5" rx="2" fill="#2a2f38"/>
      <rect x="148" y="141" width="44" height="2" rx="1" fill="#3d7fd6" opacity=".7"/>
      <ellipse cx="202" cy="144" rx="5" ry="3" fill="#2a2f38"/>
      <rect x="252" y="130" width="12" height="16" rx="2" fill="#e8f1f4"/>
      <path d="M264 134 q6 0 6 5 q0 5-6 5" stroke="#e8f1f4" stroke-width="2.5" fill="none"/>
      <rect x="252" y="135" width="12" height="4" fill="#3d7fd6"/>

      <!-- Reise: legs -->
      <path d="M86 160 L134 160 Q142 160 142 168 L142 172 L92 176 Q82 172 86 160Z" fill="${C.jeans}"/>
      <path d="M126 162 L144 162 L148 206 L128 206Z" fill="${C.jeans}"/>
      <path d="M136 164 L144 164 L148 206 L140 206Z" fill="${C.jeansSh}" opacity=".6"/>
      <path d="M124 204 L150 204 Q160 205 160 212 L124 212Z" fill="${C.shoe}"/>

      <!-- body -->
      <path d="M74 118 Q74 104 90 104 L104 104 Q118 106 118 122 L118 164 L78 166 Q72 150 74 118Z" fill="${C.jacket}"/>
      <path d="M104 106 Q114 110 116 124 L116 160 L108 162 L106 116Z" fill="${C.hoodie}"/>
      <path d="M76 104 Q72 92 84 90 L98 92 Q88 98 86 108Z" fill="${C.hoodie}"/>
      <path d="M80 104 Q78 96 86 94" stroke="${C.hoodieSh}" stroke-width="3" fill="none"/>
      <path d="M90 108 L88 162" stroke="${C.jacketHi}" stroke-width="2"/>

      <!-- arm to keyboard -->
      <path d="M96 118 Q112 140 146 140" stroke="${C.jacket}" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M100 124 Q114 140 140 138" stroke="${C.jacketHi}" stroke-width="2" fill="none"/>
      <ellipse cx="152" cy="139" rx="7" ry="5" fill="${C.skin}"/>

      <!-- head (three-quarter view, facing the monitor) -->
      <g>
        <path d="M60 52 C56 30 74 14 98 14 C124 14 142 30 140 56 C140 66 138 72 134 76 L66 76 C62 70 60 62 60 52Z" fill="${C.hair}"/>
        <path d="M68 60 C66 40 82 28 102 28 C124 28 140 42 138 64 C138 86 124 100 104 100 C84 100 70 86 68 60Z" fill="${C.skin}"/>

        <path d="M60 52 C58 40 64 30 74 26 L78 56 C76 64 72 70 68 72 C64 66 61 60 60 52Z" fill="${C.hair}"/>
        <path d="M74 22 C88 12 116 10 132 22 C142 30 144 44 140 56 L134 50 L132 62 L126 48 L120 60 L116 46 L108 56 L106 44 L96 52 L94 40 L84 46 L78 34Z" fill="${C.hair}"/>
        <path d="M78 58 C70 56 68 70 74 76 C78 80 84 78 84 72Z" fill="${C.skin}"/>
        <path d="M77 63 C74 64 74 70 78 73" stroke="${C.skinSh}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M62 32 C72 26 88 30 94 42 L94 58 L90 70 L86 62 L83 78 L78 66 L72 76 L70 64 L64 70 C60 58 58 44 62 32Z" fill="${C.hair}"/>
        <path d="M70 40 C76 46 80 56 80 66 M84 40 C88 48 90 56 88 64" stroke="${C.hairHi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
        <circle cx="79" cy="81" r="2.4" fill="#e9eef5" stroke="#9aa6b5" stroke-width=".8"/>
        <path d="M86 22 C98 16 114 16 126 22 M100 30 C110 26 122 28 130 36" stroke="${C.hairHi}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M116 60 q6-3 12 0" stroke="${C.hair}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="123" cy="70" rx="5" ry="6.5" fill="${C.eye}"/>
        <circle cx="125" cy="67.5" r="2" fill="#fff"/>
        <circle cx="121.5" cy="73" r="1" fill="#fff" opacity=".8"/>
        <ellipse cx="110" cy="80" rx="6" ry="3.5" fill="${C.blush}" opacity=".55"/>
        <path d="M137 72 q3 3 0 6" stroke="${C.skinSh}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M118 88 q6 4 11 -1" stroke="#7a2b2b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>
      </g>
    </svg>`;
  };

  // Pip: a little companion drone.
  const pip = () => `
    <svg class="pip" viewBox="0 0 80 80" aria-hidden="true">
      <line x1="40" y1="14" x2="40" y2="4" stroke="#8fb8ff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="4" r="4" fill="#f2d27a" class="pip-tip"/>
      <ellipse cx="12" cy="44" rx="8" ry="4" fill="#3d7fd6"/><ellipse cx="68" cy="44" rx="8" ry="4" fill="#3d7fd6"/>
      <circle cx="40" cy="40" r="26" fill="#e8f1f4"/>
      <path d="M14 44 a26 26 0 0 0 52 0 a26 20 0 0 1 -52 0Z" fill="#b9cbe0"/>
      <rect x="22" y="28" width="36" height="22" rx="11" fill="#0a2230"/>
      <g class="pip-eyes" fill="#6fd3ff"><rect x="30" y="34" width="6" height="10" rx="3"/><rect x="44" y="34" width="6" height="10" rx="3"/></g>
      <ellipse cx="40" cy="72" rx="10" ry="3" fill="#6fb2ff" opacity=".5" class="pip-jet"/>
    </svg>`;


  // Original floating companions for the hero background (not based on any specific game character).
  const cface = (skin, eye) => `<circle cx="50" cy="46" r="24" fill="${skin}"/>
      <g fill="${eye}"><ellipse cx="41" cy="50" rx="4" ry="5.5"/><ellipse cx="59" cy="50" rx="4" ry="5.5"/></g>
      <g fill="#fff"><circle cx="42.4" cy="47.8" r="1.6"/><circle cx="60.4" cy="47.8" r="1.6"/></g>
      <g fill="#f4a3a8" opacity=".6"><ellipse cx="35" cy="57" rx="4" ry="2.2"/><ellipse cx="65" cy="57" rx="4" ry="2.2"/></g>
      <path d="M46 59 q4 3.5 8 0" stroke="#7a3b3b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const party = () => [
    // Star mage: silver-blue hair, pointed hat, star wand
    `<svg viewBox="0 0 100 124" aria-hidden="true">
      <path d="M24 44 q-6 30 6 46 l40 0 q12 -16 6 -46z" fill="#cfe0ff"/>
      <path d="M34 78 q16 10 32 0 l6 34 q-22 8 -44 0z" fill="#3b4fa8"/><path d="M42 80 l8 8 8 -8" fill="#f2d27a"/>
      ${cface('#ffe3cf', '#4a6cd4')}
      <path d="M26 42 q4 -16 24 -18 q20 2 24 18 q-10 -6 -14 -2 q-4 -8 -10 -6 q-6 -2 -10 6 q-6 -4 -14 2z" fill="#dbe8ff"/>
      <path d="M18 30 q32 -10 64 0 l-8 6 q-24 -6 -48 0z" fill="#26307a"/><path d="M30 28 q14 -34 34 -26 q-6 6 -4 26z" fill="#2f3c94"/>
      <path d="M58 2 l2.4 5 5.4 .6 -4 3.6 1.2 5.4 -5 -2.8 -4.8 2.8 1 -5.4 -4 -3.6 5.4 -.6z" fill="#f2d27a"/>
      <path d="M78 64 l2 48" stroke="#a87a4a" stroke-width="3" stroke-linecap="round"/><path d="M79 52 l3 6.5 7 .8 -5.2 4.6 1.5 7 -6.3 -3.6 -6.3 3.6 1.5 -7 -5.2 -4.6 7 -.8z" fill="#f2d27a"/>
    </svg>`,
    // Visor gunner: hood, glowing visor, tiny blaster
    `<svg viewBox="0 0 100 124" aria-hidden="true">
      <path d="M30 76 q20 -6 40 0 l6 36 q-26 8 -52 0z" fill="#22283a"/><path d="M48 78 h4 v32 h-4z" fill="#6fd3ff" opacity=".7"/>
      ${cface('#f6d2b8', '#2b2b3a')}
      <path d="M22 50 q-2 -30 28 -32 q30 2 28 32 q-4 -14 -28 -16 q-24 2 -28 16z" fill="#2c3550"/>
      <path d="M24 52 q2 18 10 26 l-8 -2 q-6 -10 -2 -24z M76 52 q-2 18 -10 26 l8 -2 q6 -10 2 -24z" fill="#2c3550"/>
      <rect x="30" y="42" width="40" height="11" rx="5.5" fill="#0d1726"/><rect x="33" y="45" width="34" height="5" rx="2.5" fill="#6fd3ff"/>
      <path d="M70 90 h18 v6 h-10 v6 h-6z" fill="#8f9bb3"/><rect x="86" y="91" width="4" height="4" fill="#ff6a7a"/>
    </svg>`,
    // Lantern fox: fox ears, warm lantern
    `<svg viewBox="0 0 100 124" aria-hidden="true">
      <path d="M28 30 l-6 -24 20 14z M72 30 l6 -24 -20 14z" fill="#f08a3c"/><path d="M30 26 l-3 -12 9 7z M70 26 l3 -12 -9 7z" fill="#ffe0c8"/>
      <path d="M32 78 q18 -6 36 0 l6 34 q-24 8 -48 0z" fill="#f4f1ea"/><path d="M32 80 l18 10 18 -10 -2 8 -16 8 -16 -8z" fill="#c8323c"/>
      ${cface('#ffe6d4', '#a2502a')}
      <path d="M26 46 q2 -24 24 -26 q22 2 24 26 q-8 -10 -16 -8 q-4 -6 -8 -2 q-4 -4 -8 2 q-8 -2 -16 8z" fill="#f08a3c"/>
      <path d="M74 98 q22 -4 18 18 q-14 2 -18 -18z" fill="#f08a3c"/><path d="M86 108 q4 2 6 8 q-6 0 -8 -6z" fill="#fff"/>
      <path d="M14 78 v10" stroke="#5a4636" stroke-width="2"/><rect x="6" y="88" width="16" height="20" rx="5" fill="#ffd27a"/><rect x="9" y="92" width="10" height="12" rx="3" fill="#fff4c9"/>
    </svg>`
  ];
  return { reise, pip, party };
})();
