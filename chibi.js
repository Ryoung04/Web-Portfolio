// Original chibi drawings for the site: Reise (two poses) and the companion drone "Pip".
// Colors are named at the top so they're easy to tweak.
window.CHIBI = (() => {
  const C = {
    skin: '#f3c9a5', skinSh: '#e0a985', hair: '#1f1814', hairHi: '#3a2c25',
    hoodie: '#b8bec6', hoodieSh: '#9aa1ab', jacket: '#1b1e24', jacketHi: '#2d323b',
    jeans: '#2f5a9a', jeansSh: '#24477c', shoe: '#121418', eye: '#2a1810', blush: '#f29a9a'
  };

  // Comma haircut: full fringe from a side part, swept across the forehead, ends curling in like commas.
  const hairBack = `
    <path d="M46 104 C40 80 42 60 52 46 L150 46 C160 60 162 80 156 104 C152 96 150 88 148 80 L54 80 C52 88 50 96 46 104Z" fill="${C.hair}"/>`;
  const hairFront = `
    <path d="M44 100 C38 62 54 24 94 16 C128 10 160 30 162 66 C163 80 161 92 156 100
             C154 92 151 88 147 87 C151 93 149 100 142 100 C145 92 141 84 133 80
             Q127 74 121 72 Q112 80 100 83 L97 77 Q87 85 77 85 L75 79 Q67 85 63 92
             C59 99 63 104 69 102 C61 107 52 103 52 95 C52 90 54 87 56 84
             C51 90 47 95 44 100Z" fill="${C.hair}"/>
    <path d="M122 26 C102 32 82 46 72 66 M130 32 C114 42 100 56 94 74 M124 28 C142 36 152 52 152 70" stroke="${C.hairHi}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M121 72 L124 44" stroke="${C.hairHi}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".7"/>`;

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
