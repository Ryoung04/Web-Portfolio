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

  const reise = (pose = 'peace') => `
    <svg class="chibi" viewBox="0 0 200 256" role="img" aria-label="Cartoon of Reise ${pose === 'wave' ? 'waving' : 'making a peace sign'}">
      <ellipse cx="101" cy="246" rx="58" ry="8" fill="#000" opacity=".25"/>
      <g class="bob">
        ${legs}${torso}${restArm}
        <g class="head">${hairBack}${face}${hairFront}</g>
        ${pose === 'wave' ? waveArm : peaceArm}
      </g>
    </svg>`;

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

  return { reise, pip };
})();
