/* ==========================================================================
   10 GÉNÉRATEURS PROCÉDURAUX INFINIS + MOTEUR DE SCHÉMAS SVG DYNAMIQUES
   Reproduit exactement le niveau et les mécaniques mathématiques de l'examen
   ========================================================================== */

(function () {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  let genCounter = 0;
  const uid = (prefix) => `proc_${prefix}_${Date.now().toString(36)}_${++genCounter}`;

  // ==================== UTILITAIRES IPv4 ====================
  function ipToInt(a, b, c, d) {
    return (((a << 24) >>> 0) + ((b << 16) >>> 0) + ((c << 8) >>> 0) + (d >>> 0)) >>> 0;
  }

  function intToIp(n) {
    return `${(n >>> 24) & 255}.${(n >>> 16) & 255}.${(n >>> 8) & 255}.${n & 255}`;
  }

  function prefixToMaskInt(prefix) {
    if (prefix === 0) return 0;
    return (0xffffffff << (32 - prefix)) >>> 0;
  }

  function subnetInfo(ipInt, prefix) {
    const maskInt = prefixToMaskInt(prefix);
    const netInt = (ipInt & maskInt) >>> 0;
    const hostBits = 32 - prefix;
    const total = Math.pow(2, hostBits);
    const bcastInt = (netInt + total - 1) >>> 0;
    return {
      ip: intToIp(ipInt),
      prefix,
      mask: intToIp(maskInt),
      network: intToIp(netInt),
      first: intToIp((netInt + 1) >>> 0),
      last: intToIp((bcastInt - 1) >>> 0),
      broadcast: intToIp(bcastInt),
      hostBits,
      total,
      usable: Math.max(0, total - 2),
      netInt,
      bcastInt
    };
  }

  function toBin8(n) {
    return n.toString(2).padStart(8, '0');
  }

  function minPrefixForHosts(neededHosts) {
    for (let h = 2; h <= 16; h++) {
      if (Math.pow(2, h) - 2 >= neededHosts) return 32 - h;
    }
    return 16;
  }

  function normalizeMacVariants(mac) {
    // mac like "02:AA:00:01:00:10"
    const clean = mac.toUpperCase();
    const dash = clean.replace(/:/g, '-');
    const raw = clean.replace(/:/g, '');
    const cisco = `${raw.slice(0, 4)}.${raw.slice(4, 8)}.${raw.slice(8, 12)}`;
    return [clean, dash, cisco];
  }

  // ==================== GÉNÉRATEURS SVG TECHNIQUES (THÈME ADAPTATIF) ====================
  function svgPacketTopology({ mode, pcA, router, pcB }) {
    if (mode === 'local') {
      return `<svg viewBox="0 0 640 155" width="640" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topologie réseau local">
        <defs>
          <style>
            .n-box{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.4;rx:7}
            .n-sw{fill:var(--surface-2);stroke:var(--border-strong);stroke-width:1.4;rx:6}
            .n-t1{fill:var(--text);font:600 12px var(--sans);text-anchor:middle}
            .n-t2{fill:var(--text-muted);font:500 10.5px var(--mono);text-anchor:middle}
            .n-ln{stroke:var(--border-strong);stroke-width:2}
            .n-hl{stroke:var(--accent);stroke-width:1.6;stroke-dasharray:5 4;fill:none}
          </style>
        </defs>
        <line x1="180" y1="78" x2="270" y2="78" class="n-ln"/>
        <line x1="370" y1="78" x2="460" y2="78" class="n-ln"/>
        <path d="M 110 26 Q 320 4 530 26" class="n-hl"/>
        <text x="320" y="16" class="n-t2" style="fill:var(--accent)">Flux intra-LAN : PC-A → PC-B</text>
        <rect x="20" y="36" width="160" height="86" class="n-box"/>
        <text x="100" y="58" class="n-t1">PC-A (Source)</text>
        <text x="100" y="80" class="n-t2">${pcA.ip}/${pcA.prefix}</text>
        <text x="100" y="100" class="n-t2">${pcA.mac}</text>
        <rect x="270" y="50" width="100" height="56" class="n-sw"/>
        <text x="320" y="75" class="n-t1">Switch S1</text>
        <text x="320" y="92" class="n-t2">L2</text>
        <rect x="460" y="36" width="160" height="86" class="n-box"/>
        <text x="540" y="58" class="n-t1">PC-B (Destination)</text>
        <text x="540" y="80" class="n-t2">${pcB.ip}/${pcB.prefix}</text>
        <text x="540" y="100" class="n-t2">${pcB.mac}</text>
      </svg>`;
    }

    const hopHighlight = mode === 'remote-hop1'
      ? `<line x1="172" y1="80" x2="245" y2="80" stroke="var(--accent)" stroke-width="3"/>
         <text x="208" y="66" class="n-t2" style="fill:var(--accent);font-weight:700">SAUT 1</text>`
      : `<line x1="405" y1="80" x2="475" y2="80" stroke="var(--accent)" stroke-width="3"/>
         <text x="440" y="66" class="n-t2" style="fill:var(--accent);font-weight:700">SAUT 2</text>`;

    return `<svg viewBox="0 0 660 185" width="660" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topologie réseau distant">
      <defs>
        <style>
          .n-box{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.4;rx:7}
          .n-rtr{fill:var(--surface-2);stroke:var(--border-strong);stroke-width:1.6;rx:8}
          .n-t1{fill:var(--text);font:600 12px var(--sans);text-anchor:middle}
          .n-t2{fill:var(--text-muted);font:500 10.2px var(--mono);text-anchor:middle}
          .n-ln{stroke:var(--border-strong);stroke-width:2}
        </style>
      </defs>
      <line x1="172" y1="80" x2="245" y2="80" class="n-ln"/>
      <line x1="405" y1="80" x2="475" y2="80" class="n-ln"/>
      ${hopHighlight}
      <rect x="12" y="34" width="160" height="94" class="n-box"/>
      <text x="92" y="55" class="n-t1">PC-A (Source)</text>
      <text x="92" y="75" class="n-t2">${pcA.ip}/24</text>
      <text x="92" y="93" class="n-t2">GW ${router.ipLeft}</text>
      <text x="92" y="111" class="n-t2">${pcA.mac}</text>

      <rect x="245" y="18" width="160" height="148" class="n-rtr"/>
      <text x="325" y="39" class="n-t1">Routeur R1</text>
      <line x1="258" y1="49" x2="392" y2="49" stroke="var(--border)" stroke-width="1"/>
      <text x="325" y="66" class="n-t2" style="fill:var(--text-secondary)">G0/0/0 (Gauche)</text>
      <text x="325" y="81" class="n-t2">${router.ipLeft}/24</text>
      <text x="325" y="96" class="n-t2">${router.macLeft}</text>
      <line x1="258" y1="106" x2="392" y2="106" stroke="var(--border)" stroke-width="1"/>
      <text x="325" y="122" class="n-t2" style="fill:var(--text-secondary)">G0/0/1 (Droite)</text>
      <text x="325" y="137" class="n-t2">${router.ipRight}/24</text>
      <text x="325" y="152" class="n-t2">${router.macRight}</text>

      <rect x="475" y="34" width="172" height="94" class="n-box"/>
      <text x="561" y="55" class="n-t1">Serveur Distant</text>
      <text x="561" y="75" class="n-t2">${pcB.ip}/24</text>
      <text x="561" y="93" class="n-t2">GW ${router.ipRight}</text>
      <text x="561" y="111" class="n-t2">${pcB.mac}</text>
    </svg>`;
  }

  function svgVLSMTopology({ parentNet, lanA, lanB, lanC, wan }) {
    return `<svg viewBox="0 0 650 180" width="650" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topologie VLSM">
      <defs>
        <style>
          .v-lan{fill:var(--surface);stroke:var(--border-strong);stroke-width:1.4;rx:7}
          .v-rtr{fill:var(--surface-2);stroke:var(--border-strong);stroke-width:1.6;rx:7}
          .v-t1{fill:var(--text);font:600 12px var(--sans);text-anchor:middle}
          .v-t2{fill:var(--text-muted);font:500 10.5px var(--mono);text-anchor:middle}
          .v-ln{stroke:var(--border-strong);stroke-width:2}
        </style>
      </defs>
      <text x="325" y="18" class="v-t2" style="fill:var(--text-secondary)">Espace parent : ${parentNet}</text>
      <line x1="153" y1="64" x2="235" y2="96" class="v-ln"/>
      <line x1="153" y1="142" x2="235" y2="110" class="v-ln"/>
      <line x1="315" y1="102" x2="415" y2="102" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="495" y1="102" x2="528" y2="102" class="v-ln"/>

      <rect x="18" y="34" width="135" height="56" class="v-lan"/>
      <text x="85" y="57" class="v-t1">${lanA.name}</text>
      <text x="85" y="75" class="v-t2">${lanA.hosts} hôtes</text>

      <rect x="18" y="114" width="135" height="56" class="v-lan"/>
      <text x="85" y="137" class="v-t1">${lanB.name}</text>
      <text x="85" y="155" class="v-t2">${lanB.hosts} hôtes</text>

      <rect x="235" y="78" width="80" height="48" class="v-rtr"/>
      <text x="275" y="106" class="v-t1">R1</text>

      <text x="365" y="92" class="v-t2" style="fill:var(--accent)">${wan.name}</text>
      <text x="365" y="119" class="v-t2">2 hôtes</text>

      <rect x="415" y="78" width="80" height="48" class="v-rtr"/>
      <text x="455" y="106" class="v-t1">R2</text>

      <rect x="528" y="74" width="110" height="56" class="v-lan"/>
      <text x="583" y="97" class="v-t1">${lanC.name}</text>
      <text x="583" y="115" class="v-t2">${lanC.hosts} hôtes</text>
    </svg>`;
  }

  // ==================== 1. AUDIT SOUS-RÉSEAU (MATCH 5 LIGNES OU MULTI-CHAMPS) ====================
  function genSubnetAudit(asMultiInput = false) {
    const prefix = pick([25, 26, 27, 28, 29]);
    const o1 = pick([10, 172, 192]);
    const o2 = o1 === 192 ? 168 : (o1 === 172 ? randInt(16, 31) : randInt(10, 80));
    const o3 = randInt(1, 90);
    const step = Math.pow(2, 32 - prefix);
    const blockStart = randInt(0, Math.floor(255 / step)) * step;
    const hostOffset = randInt(1, step - 2);
    const o4 = blockStart + hostOffset;
    const info = subnetInfo(ipToInt(o1, o2, o3, o4), prefix);

    const exp = `Pour ${info.ip}/${prefix} :\n` +
      `• Bits hôtes h = 32 − ${prefix} = ${info.hostBits} → taille du bloc (pas) = 2^${info.hostBits} = ${step}.\n` +
      `• Masque = ${info.mask} (256 − ${step} = ${256 - step}).\n` +
      `• Plus grand multiple de ${step} ≤ ${o4} → ${blockStart} ⇒ Adresse réseau = ${info.network}.\n` +
      `• Premier hôte = Réseau + 1 = ${info.first}.\n` +
      `• Diffusion = ${blockStart} + ${step} − 1 = ${blockStart + step - 1} ⇒ ${info.broadcast}.\n` +
      `• Dernier hôte = Diffusion − 1 = ${info.last}.`;

    if (asMultiInput) {
      return {
        id: uid('audit_mi'), topic: 'ch3', proc: true, type: 'multiinput', diff: 2,
        prompt: `Auditez complètement la configuration IPv4 suivante : ${info.ip}/${prefix}. Indiquez chaque valeur en notation décimale à points (sans préfixe).`,
        fields: [
          { label: 'Masque de sous-réseau', answers: [info.mask], displayAnswer: info.mask, placeholder: '255.255.255.x' },
          { label: 'Adresse réseau', answers: [info.network], displayAnswer: info.network, placeholder: 'x.x.x.x' },
          { label: 'Premier hôte utilisable', answers: [info.first], displayAnswer: info.first, placeholder: 'x.x.x.x' },
          { label: 'Dernier hôte utilisable', answers: [info.last], displayAnswer: info.last, placeholder: 'x.x.x.x' },
          { label: 'Adresse de diffusion (Broadcast)', answers: [info.broadcast], displayAnswer: info.broadcast, placeholder: 'x.x.x.x' }
        ],
        explanation: exp,
        ficheTitle: 'Méthode d’audit IPv4 (/25 à /30)',
        ficheNote: 'Pas = 2^(32−n). Masque = 256−Pas. @Réseau = multiple du Pas ≤ 4e octet. 1er = +1. Broadcast = Réseau+Pas−1. Dernier = Broadcast−1.'
      };
    }

    const choices = shuffle([info.network, info.mask, info.first, info.last, info.broadcast]);
    const rows = shuffle([
      { label: 'Adresse réseau', answer: info.network },
      { label: 'Masque', answer: info.mask },
      { label: 'Premier hôte', answer: info.first },
      { label: 'Dernier hôte', answer: info.last },
      { label: 'Diffusion', answer: info.broadcast }
    ]);

    return {
      id: uid('audit_m'), topic: 'ch3', proc: true, type: 'match', diff: 2,
      prompt: `Auditez la configuration ${info.ip}/${prefix}. Associez chaque ligne à sa valeur.`,
      choices,
      rows,
      explanation: exp,
      ficheTitle: 'Méthode d’audit IPv4 (/25 à /30)',
      ficheNote: 'Pas = 2^(32−n). Masque = 256−Pas. @Réseau = multiple du Pas ≤ 4e octet. 1er = +1. Broadcast = Réseau+Pas−1. Dernier = Broadcast−1.'
    };
  }

  // ==================== 2. CALCULS SUBNETTING COURTS & NUMÉRIQUES ====================
  function genSubnetShortCalc(forcedVariant = null) {
    const variant = forcedVariant || pick(['subCount', 'hostBits', 'usableHosts', 'minPrefix', 'netAddr', 'bcastAddr', 'decToBin', 'binToDec']);

    if (variant === 'subCount') {
      const parent = pick([24, 24, 24, 22, 20]);
      const child = parent + randInt(1, 6);
      const ans = Math.pow(2, child - parent);
      return {
        id: uid('subcnt'), topic: 'ch3', proc: true, type: 'num', diff: 1,
        prompt: `Un /${parent} est découpé intégralement en /${child}. Combien de sous-réseaux sont obtenus ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Nombre de bits empruntés = ${child} − ${parent} = ${child - parent}.\nNombre de sous-réseaux = 2^(${child} − ${parent}) = 2^${child - parent} = ${ans}.`,
        ficheTitle: 'Formule nombre de sous-réseaux (/a → /b)',
        ficheNote: 'Découper /a en /b → Nb sous-réseaux = 2^(b − a). Ex: /24→/27 = 2³ = 8 ; /24→/28 = 2⁴ = 16.'
      };
    }

    if (variant === 'hostBits') {
      const n = randInt(18, 30);
      const h = 32 - n;
      return {
        id: uid('hbits'), topic: 'ch1', proc: true, type: 'num', diff: 1,
        prompt: `Une configuration indique le préfixe /${n}. Combien de bits appartiennent à la partie hôte ? Répondez par un nombre, sans unité.`,
        answer: h,
        explanation: `Une adresse IPv4 comporte 32 bits.\nBits hôtes h = 32 − ${n} = ${h} bits.`,
        ficheTitle: 'Bits hôtes depuis /n',
        ficheNote: 'Bits hôtes h = 32 − n (car IPv4 = 32 bits).'
      };
    }

    if (variant === 'usableHosts') {
      const n = pick([24, 25, 26, 27, 28, 29, 30]);
      const h = 32 - n;
      const ans = Math.pow(2, h) - 2;
      return {
        id: uid('usable'), topic: 'ch3', proc: true, type: 'num', diff: 1,
        prompt: `Un LAN utilise un sous-réseau /${n}. Combien d’adresses peut-on attribuer aux hôtes, en réservant réseau et diffusion ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Bits hôtes h = 32 − ${n} = ${h}.\nAdresses utilisables = 2^${h} − 2 = ${Math.pow(2, h)} − 2 = ${ans}.`,
        ficheTitle: 'Hôtes utilisables par préfixe',
        ficheNote: '/24=254 | /25=126 | /26=62 | /27=30 | /28=14 | /29=6 | /30=2 (formule 2^h − 2).'
      };
    }

    if (variant === 'minPrefix') {
      const cases = [
        { need: randInt(2, 2), pre: 30, cap: 2 },
        { need: randInt(3, 6), pre: 29, cap: 6 },
        { need: randInt(7, 14), pre: 28, cap: 14 },
        { need: randInt(15, 30), pre: 27, cap: 30 },
        { need: randInt(31, 62), pre: 26, cap: 62 },
        { need: randInt(63, 126), pre: 25, cap: 126 }
      ];
      const c = pick(cases);
      const o3 = randInt(10, 190);
      return {
        id: uid('minpre'), topic: 'ch3', proc: true, type: 'short', diff: 2,
        prompt: `Le LAN A utilise 192.168.${o3}.0/24 comme espace parent. Il faut ${c.need} adresses d’hôtes utilisables au total, interfaces de routeur incluses. Quel préfixe minimal en taille de bloc convient ? Écrivez /n.`,
        answers: [`/${c.pre}`],
        displayAnswer: `/${c.pre}`,
        formatHint: 'Format exact : /n (ex: /26)',
        explanation: `On cherche le plus petit h tel que 2^h − 2 ≥ ${c.need}.\nIci h = ${32 - c.pre} donne 2^${32 - c.pre} − 2 = ${c.cap} ≥ ${c.need} (alors que h−1 = ${31 - c.pre} ne donnerait que ${Math.pow(2, 31 - c.pre) - 2} < ${c.need}).\nPréfixe = 32 − ${32 - c.pre} = /${c.pre}.`,
        ficheTitle: 'Trouver le préfixe /n pour H hôtes',
        ficheNote: 'Plus petit h tel que 2^h − 2 ≥ H → préfixe = 32 − h (inclure la passerelle !). 2→/30, 6→/29, 14→/28, 30→/27, 62→/26, 126→/25.'
      };
    }

    if (variant === 'netAddr' || variant === 'bcastAddr') {
      const prefix = pick([25, 26, 27, 28, 29]);
      const o1 = pick([192, 172, 10]);
      const o2 = o1 === 192 ? 168 : (o1 === 172 ? randInt(16, 31) : randInt(1, 90));
      const o3 = randInt(10, 80);
      const step = Math.pow(2, 32 - prefix);
      const block = randInt(0, Math.floor(255 / step)) * step;
      const o4 = block + randInt(1, step - 2);
      const info = subnetInfo(ipToInt(o1, o2, o3, o4), prefix);
      const isNet = variant === 'netAddr';
      const target = isNet ? info.network : info.broadcast;
      return {
        id: uid(variant), topic: 'ch3', proc: true, type: 'short', diff: 2,
        prompt: isNet
          ? `Pour la configuration ${info.ip}/${prefix}, donnez l’adresse réseau seule, en décimal à points, sans préfixe.`
          : `Un poste est configuré en ${info.ip}/${prefix}. Quelle est l’adresse de diffusion (broadcast) de son sous-réseau ? Réponse en décimal à points, sans préfixe.`,
        answers: [target],
        displayAnswer: target,
        formatHint: 'Décimal à points sans préfixe (ex: 192.168.1.128)',
        explanation: `Préfixe /${prefix} → h = ${info.hostBits} bits hôtes → pas (taille du bloc) = 2^${info.hostBits} = ${step}.\nMultiples de ${step} autour de ${o4} : [${block} .. ${block + step - 1}].\n• Adresse réseau = ${info.network}\n• Adresse de diffusion = ${info.broadcast}.`,
        ficheTitle: 'Trouver @Réseau / @Broadcast sans binaire',
        ficheNote: 'Pas = 2^(32−n). @Réseau = plus grand multiple du Pas ≤ octet actif. @Broadcast = @Réseau + Pas − 1.'
      };
    }

    if (variant === 'decToBin') {
      const val = randInt(15, 250);
      const bin = toBin8(val);
      return {
        id: uid('d2b'), topic: 'ch1', proc: true, type: 'short', diff: 2,
        prompt: `Convertissez l’octet décimal ${val} en binaire sur 8 bits (sans espace).`,
        answers: [bin, `${bin.slice(0, 4)} ${bin.slice(4)}`],
        displayAnswer: bin,
        formatHint: '8 bits (ex: 11000000)',
        explanation: `Poids des 8 bits : 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1.\n${val} = ${[128, 64, 32, 16, 8, 4, 2, 1].filter((w) => (val & w) !== 0).join(' + ')} → ${bin}.`,
        ficheTitle: 'Conversion Décimal ↔ Binaire (poids 8 bits)',
        ficheNote: 'Poids d’un octet : 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1. Soustraire le plus grand poids qui rentre → 1, sinon 0.'
      };
    }

    // binToDec
    const val = randInt(15, 250);
    const bin = toBin8(val);
    return {
      id: uid('b2d'), topic: 'ch1', proc: true, type: 'num', diff: 2,
      prompt: `Convertissez l’octet binaire ${bin.slice(0, 4)} ${bin.slice(4)} en nombre décimal (sans unité).`,
      answer: val,
      explanation: `On additionne les poids (128, 64, 32, 16, 8, 4, 2, 1) aux positions ayant un bit 1 :\n${[128, 64, 32, 16, 8, 4, 2, 1].filter((w) => (val & w) !== 0).join(' + ')} = ${val}.`,
      ficheTitle: 'Conversion Binaire → Décimal',
      ficheNote: 'Additionner les poids (128, 64, 32, 16, 8, 4, 2, 1) partout où le bit vaut 1.'
    };
  }

  // ==================== 3. FLSM (4 SOUS-RÉSEAUX A, B, C, D) ====================
  function genFLSM() {
    const o3 = randInt(20, 220);
    const base = `192.168.${o3}`;
    const mode = pick(['4sub', '8sub']);
    if (mode === '4sub') {
      const nets = [`${base}.0/26`, `${base}.64/26`, `${base}.128/26`, `${base}.192/26`];
      const rows = shuffle([
        { label: 'LAN A : réseau', answer: nets[0] },
        { label: 'LAN B : réseau', answer: nets[1] },
        { label: 'LAN C : réseau', answer: nets[2] },
        { label: 'LAN D : réseau', answer: nets[3] }
      ]);
      return {
        id: uid('flsm4'), topic: 'ch3', proc: true, type: 'match', diff: 2,
        prompt: `Divisez ${base}.0/24 en quatre sous-réseaux égaux (FLSM). Attribuez A, B, C, D dans l’ordre croissant. Chaque LAN requiert 50 adresses utilisables, passerelle incluse. Associez chaque ligne à sa valeur.`,
        choices: shuffle(nets),
        rows,
        explanation: `4 sous-réseaux égaux depuis /24 → on emprunte 2 bits (2² = 4) → préfixe /26 (pas = 64, 62 hôtes utiles ≥ 50).\n• LAN A = ${nets[0]}\n• LAN B = ${nets[1]}\n• LAN C = ${nets[2]}\n• LAN D = ${nets[3]}.`,
        ficheTitle: 'FLSM depuis /24 (Pas par préfixe)',
        ficheNote: '/25 pas 128 (0,128) | /26 pas 64 (0,64,128,192) | /27 pas 32 (0,32,64,96,128,160,192,224) | /28 pas 16 | /29 pas 8 | /30 pas 4.'
      };
    }

    const gNum = randInt(1, 6);
    const netStart = (gNum - 1) * 32;
    const ans = `${base}.${netStart}/27`;
    return {
      id: uid('flsm8'), topic: 'tp3', proc: true, type: 'short', diff: 2,
      prompt: `Style TP3 (FLSM) — On découpe ${base}.0/24 en sous-réseaux égaux capables d’accueillir chacun 25 postes + 1 passerelle. Quel est le sous-réseau (format IP/préfixe) attribué au groupe G${gNum} (le ${gNum}ᵉ sous-réseau en partant de 0) ?`,
      answers: [ans],
      displayAnswer: ans,
      formatHint: 'Format exact : x.x.x.x/n',
      explanation: `Besoin = 26 hôtes → 2^5 − 2 = 30 ≥ 26 → h = 5 → préfixe /27 (pas = 32).\nLes sous-réseaux démarrent à 0, 32, 64, 96, 128, 160, 192, 224.\nLe ${gNum}ᵉ sous-réseau (G${gNum}) commence à (${gNum} − 1) × 32 = ${netStart} → ${ans}.`,
      ficheTitle: 'FLSM par numéro de groupe (TP3)',
      ficheNote: 'k-ième sous-réseau (k≥1) = Adresse_mère + (k−1) × Pas.'
    };
  }

  // ==================== 4. VLSM COMPLET AVEC SCHÉMA SVG DYNAMIQUE ====================
  function genVLSMWithSVG() {
    const o3 = randInt(10, 210);
    const base = `192.168.${o3}`;
    const scenarios = [
      { a: { name: 'LAN A', hosts: randInt(40, 58) }, b: { name: 'LAN B', hosts: randInt(18, 28) }, c: { name: 'LAN C', hosts: randInt(8, 13) } },
      { a: { name: 'LAN A', hosts: randInt(70, 110) }, b: { name: 'LAN B', hosts: randInt(35, 55) }, c: { name: 'LAN C', hosts: randInt(16, 27) } },
      { a: { name: 'LAN A', hosts: randInt(20, 28) }, b: { name: 'LAN B', hosts: randInt(40, 58) }, c: { name: 'LAN C', hosts: randInt(4, 6) } }
    ];
    const sc = pick(scenarios);
    const wan = { name: 'WAN R1-R2', hosts: 2 };
    const items = [sc.a, sc.b, sc.c, wan];
    // Tri décroissant strict pour VLSM (règle d'or !)
    const sorted = items.slice().sort((x, y) => y.hosts - x.hosts);

    let cursor = 0;
    const allocated = {};
    const stepsText = [];
    for (const item of sorted) {
      const p = minPrefixForHosts(item.hosts);
      const size = Math.pow(2, 32 - p);
      const netStr = `${base}.${cursor}/${p}`;
      allocated[item.name] = { netStr, p, size, start: cursor, end: cursor + size - 1 };
      stepsText.push(`• ${item.name} (${item.hosts} hôtes) → /${p} (bloc de ${size}, ${size - 2} utiles) ⇒ ${netStr} (plage .${cursor + 1}–.${cursor + size - 2}, bcast .${cursor + size - 1})`);
      cursor += size;
    }

    const svg = svgVLSMTopology({
      parentNet: `${base}.0/24`,
      lanA: sc.a,
      lanB: sc.b,
      lanC: sc.c,
      wan
    });

    return {
      id: uid('vlsm_svg'), topic: 'ch3', proc: true, type: 'multiinput', diff: 3,
      prompt: `Plan d’adressage VLSM (style Examen & TP4/TP8) — Découpez ${base}.0/24 sans chevauchement en allouant impérativement du PLUS GRAND besoin en hôtes au plus petit (passerelles déjà incluses dans les besoins affichés). Donnez l’adresse réseau et le préfixe (/n) de chaque sous-réseau.`,
      svg,
      fields: [
        { label: `${sc.a.name} (${sc.a.hosts} hôtes)`, answers: [allocated[sc.a.name].netStr], displayAnswer: allocated[sc.a.name].netStr, placeholder: `${base}.x/n` },
        { label: `${sc.b.name} (${sc.b.hosts} hôtes)`, answers: [allocated[sc.b.name].netStr], displayAnswer: allocated[sc.b.name].netStr, placeholder: `${base}.x/n` },
        { label: `${sc.c.name} (${sc.c.hosts} hôtes)`, answers: [allocated[sc.c.name].netStr], displayAnswer: allocated[sc.c.name].netStr, placeholder: `${base}.x/n` },
        { label: `${wan.name} (2 hôtes)`, answers: [allocated[wan.name].netStr], displayAnswer: allocated[wan.name].netStr, placeholder: `${base}.x/30` }
      ],
      explanation: `Ordre d’allocation VLSM (du plus grand besoin au plus petit) :\n${stepsText.join('\n')}\nAdresses restantes économisées dans le /24 : 256 − ${cursor} = ${256 - cursor} adresses.`,
      ficheTitle: 'Méthode VLSM étape par étape',
      ficheNote: '1) Trier les besoins en hôtes (passerelles incluses) du PLUS GRAND au plus petit. 2) Trouver /n minimal (2^h−2 ≥ H). 3) Empiler les blocs sans chevauchement (curseur += 2^h). 4) Liens R-R (/30, bloc 4) toujours en dernier.'
    };
  }

  // ==================== 5. SWITCH & TABLE MAC (2 VARIANTES EXAMEN) ====================
  function genSwitchMAC(forcedVariant = null) {
    const variant = forcedVariant || pick(['portsMatch', 'seq3Frames', 'directPort']);

    if (variant === 'portsMatch') {
      const totalPorts = randInt(6, 12);
      const inPort = randInt(1, 4);
      const dstPort = randInt(5, totalPorts);
      const tag = randInt(1, 9);
      const mac1 = `02:00:0${tag}:00:00:01`;
      const mac2 = `02:00:0${tag}:00:00:02`;
      const floodChoice = `${totalPorts - 1} ports`;
      const inChoice = `Port ${inPort}`;
      const dstChoice = `Port ${dstPort}`;
      const choices = shuffle([inChoice, dstChoice, floodChoice]);
      const rows = shuffle([
        { label: `Une trame arrive sur le port ${inPort}. Sa MAC de destination est associée au port ${dstPort} dans la table. Par quel port le switch transmet-il ?`, answer: dstChoice },
        { label: `Une trame de diffusion (FF:FF:FF:FF:FF:FF) arrive sur le port ${inPort}. Sur combien de ports le switch la transmet-il ?`, answer: floodChoice },
        { label: `Une trame arrive sur le port ${inPort}. Sa MAC de destination est absente de la table. Sur combien de ports le switch la transmet-il ?`, answer: floodChoice },
        { label: `Une trame arrive sur le port ${inPort}. À quel port le switch associe-t-il la MAC source lors de l’apprentissage ?`, answer: inChoice }
      ]);
      return {
        id: uid('sw_match'), topic: 'ch2', proc: true, type: 'match', diff: 2,
        prompt: `Un commutateur possède ${totalPorts} ports actifs, numérotés de 1 à ${totalPorts}, dans un même réseau local. Sa table MAC est ci-dessous. Chaque situation est indépendante.`,
        table: { headers: ['Adresse MAC', 'Port'], rows: [[mac1, String(inPort)], [mac2, String(dstPort)]] },
        choices,
        rows,
        explanation: `• Apprentissage : MAC source → toujours associée au port ENTRANT (${inChoice}).\n• Destination connue → transmise uniquement au port de la table (${dstChoice}).\n• Broadcast ou MAC destination inconnue → flooding sur tous les ports actifs SAUF le port entrant = ${totalPorts} − 1 = ${floodChoice}.`,
        ficheTitle: 'Règles de commutation Switch (Table CAM)',
        ficheNote: 'Apprentissage = MAC SOURCE sur port entrant. Unicast connu = port unique. Broadcast ou inconnu = flooding sur (N − 1) ports.'
      };
    }

    if (variant === 'seq3Frames') {
      const ports = shuffle([1, 2, 3, 4, 5, 6]);
      const pA = ports[0], pB = ports[1], pC = ports[2];
      const tag = String(randInt(1, 9)).padStart(2, '0');
      const mA = `02:AA:00:${tag}:00:01`;
      const mB = `02:BB:00:${tag}:00:02`;
      const mC = `02:CC:00:${tag}:00:03`;
      return {
        id: uid('sw_seq'), topic: 'ch2', proc: true, type: 'num', diff: 2,
        prompt: `La table MAC du switch est initialement VIDE. Les trois trames arrivent dans l’ordre du tableau, sans expiration d’entrée. Quel numéro de port reçoit exclusivement la troisième trame ? Répondez par le numéro seul.`,
        table: {
          headers: ['Étape', 'Port entrant', 'MAC Source', 'MAC Destination'],
          rows: [
            ['1', String(pA), mA, mB],
            ['2', String(pB), mB, mA],
            ['3', String(pC), mC, mB]
          ]
        },
        answer: pB,
        explanation: `Suivons l’apprentissage de la table MAC étape par étape :\n• Étape 1 (port ${pA}) : le switch apprend ${mA} → port ${pA} (et diffuse la trame car ${mB} est encore inconnue).\n• Étape 2 (port ${pB}) : le switch apprend ${mB} → port ${pB} (et envoie vers le port ${pA}).\n• Étape 3 (port ${pC}) : le switch apprend ${mC} → port ${pC}. La MAC destination est ${mB}, déjà apprise à l’étape 2 sur le **port ${pB}** !`,
        ficheTitle: 'Trace séquentielle Table MAC (Switch)',
        ficheNote: 'À chaque trame, noter (MAC Source → Port entrant). Dès qu’une MAC a émis une trame, le switch connaît son port pour les trames suivantes.'
      };
    }

    // directPort
    const pSrc = randInt(1, 3);
    const pDst = randInt(4, 8);
    const tag = String(randInt(1, 9)).padStart(2, '0');
    const m1 = `02:10:20:30:${tag}:01`;
    const m2 = `02:10:20:30:${tag}:02`;
    return {
      id: uid('sw_dir'), topic: 'ch2', proc: true, type: 'num', diff: 1,
      prompt: `Une trame de ${m1} vers ${m2} arrive sur le port ${pSrc}. La table MAC est fournie ci-dessous. Indiquez uniquement le numéro du port de sortie.`,
      table: { headers: ['MAC', 'Port'], rows: [[m1, String(pSrc)], [m2, String(pDst)]] },
      answer: pDst,
      explanation: `Le switch lit la MAC DESTINATION (${m2}) et consulte sa table MAC → associée au port **${pDst}**.`,
      ficheTitle: 'Commutation unicast Switch',
      ficheNote: 'Port de sortie = port associé à la MAC DESTINATION dans la table CAM.'
    };
  }

  // ==================== 6. LONGEST PREFIX MATCH (CIDR + BINAIRE) ====================
  function genLongestPrefixMatch(forcedVariant = null) {
    const variant = forcedVariant || pick(['cidrMatch', 'cidrShort', 'binaryLPM']);

    if (variant === 'cidrMatch') {
      const o2 = randInt(20, 85);
      const o3 = randInt(4, 20);
      const r1 = `10.${o2}.0.0/16`;
      const r2 = `10.${o2}.${o3}.0/24`;
      const r3 = `10.${o2}.${o3}.192/26`;
      const r4 = `0.0.0.0/0`;

      const ipI1 = `10.${o2}.${o3 + 1}.${randInt(1, 200)}`;
      const ipI2 = `10.${o2}.${o3}.${randInt(10, 180)}`;
      const ipI3 = `10.${o2}.${o3}.${randInt(193, 250)}`;
      const ipI4 = `${randInt(45, 95)}.${randInt(10, 240)}.10.10`;

      return {
        id: uid('lpm_m'), topic: 'ch3', proc: true, type: 'match', diff: 2,
        prompt: `Déterminez les interfaces de sortie pour les quatre destinations en appliquant la règle du préfixe le plus long (Longest Prefix Match).`,
        table: {
          headers: ['Préfixe / Prefix', 'Interface'],
          rows: [[r1, 'I1'], [r2, 'I2'], [r3, 'I3'], [r4, 'I4']]
        },
        choices: ['I1', 'I2', 'I3', 'I4'],
        rows: shuffle([
          { label: ipI1, answer: 'I1' },
          { label: ipI2, answer: 'I2' },
          { label: ipI3, answer: 'I3' },
          { label: ipI4, answer: 'I4' }
        ]),
        explanation: `• ${ipI3} correspond à /16, /24 et /26 (192..255) → préfixe le plus long = /26 ⇒ **I3**.\n` +
          `• ${ipI2} correspond à /16 et /24 (hors 192..255) → préfixe le plus long = /24 ⇒ **I2**.\n` +
          `• ${ipI1} correspond uniquement à /16 (3e octet ≠ ${o3}) ⇒ **I1**.\n` +
          `• ${ipI4} ne correspond à aucun préfixe spécifique → route par défaut 0.0.0.0/0 ⇒ **I4**.`,
        ficheTitle: 'Longest Prefix Match (Table de routage)',
        ficheNote: 'Tester du préfixe le plus long (/26, /25...) au plus court (/24, /16), puis 0.0.0.0/0 en dernier recours.'
      };
    }

    if (variant === 'cidrShort') {
      const o2 = randInt(15, 75);
      const o3 = randInt(2, 18);
      const pickCase = pick(['P1', 'P2', 'P3', 'P4']);
      const destIp = pickCase === 'P3'
        ? `10.${o2}.${o3}.${randInt(129, 250)}`
        : pickCase === 'P2'
          ? `10.${o2}.${o3}.${randInt(1, 126)}`
          : pickCase === 'P1'
            ? `10.${o2}.${o3 + 2}.${randInt(1, 200)}`
            : `${randInt(50, 90)}.12.4.8`;

      return {
        id: uid('lpm_s'), topic: 'ch3', proc: true, type: 'short', diff: 2,
        prompt: `Pour la destination ${destIp}, indiquez la sortie choisie par la règle du préfixe le plus long. Répondez P1, P2, P3 ou P4.`,
        table: {
          headers: ['Préfixe / Prefix', 'Sortie / Output'],
          rows: [
            [`10.${o2}.0.0/16`, 'P1'],
            [`10.${o2}.${o3}.0/24`, 'P2'],
            [`10.${o2}.${o3}.128/25`, 'P3'],
            ['0.0.0.0/0', 'P4']
          ]
        },
        answers: [pickCase],
        displayAnswer: pickCase,
        formatHint: 'Répondez P1, P2, P3 ou P4',
        explanation: `/25 couvre .128 à .255 (P3) ; /24 couvre .0 à .255 (P2) ; /16 couvre 10.${o2}.x.x (P1) ; 0.0.0.0/0 = tout le reste (P4).\nPour ${destIp}, le préfixe correspondant le plus long est **${pickCase}**.`,
        ficheTitle: 'LPM — Piège /25 vs /24',
        ficheNote: 'x.x.x.128/25 couvre .128–.255 et bat toujours x.x.x.0/24 pour toute IP ≥ .128 !'
      };
    }

    // Binary LPM (exactement comme Chapitre 3 slides 46-49 !)
    const targetCase = pick([0, 1, 2, 3]);
    let b3, b4, ans;
    if (targetCase === 0) {
      b3 = '00010' + toBin8(randInt(0, 7)).slice(5);
      b4 = toBin8(randInt(1, 254));
      ans = 0;
    } else if (targetCase === 1) {
      b3 = '00011000';
      b4 = toBin8(randInt(1, 254));
      ans = 1;
    } else if (targetCase === 2) {
      b3 = '00011' + toBin8(randInt(1, 7)).slice(5);
      b4 = toBin8(randInt(1, 254));
      ans = 2;
    } else {
      b3 = '00100001';
      b4 = toBin8(randInt(1, 254));
      ans = 3;
    }

    return {
      id: uid('lpm_bin'), topic: 'ch3', proc: true, type: 'num', diff: 3,
      prompt: `Table de routage binaire (Chapitre 3, slides 46–49) — Quelle interface de sortie (0, 1, 2 ou 3) est sélectionnée par Longest Prefix Match pour l’adresse destination :\n11001000  00010111  ${b3}  ${b4} ?`,
      table: {
        headers: ['Plage d’adresse destination (binaire)', 'Interface'],
        rows: [
          ['11001000  00010111  00010***  ********  (/21)', '0'],
          ['11001000  00010111  00011000  ********  (/24)', '1'],
          ['11001000  00010111  00011***  ********  (/21)', '2'],
          ['Otherwise (par défaut)', '3']
        ]
      },
      answer: ans,
      explanation: `On compare bit à bit le 3e octet (${b3}) :\n• 00010*** → interface 0 (21 bits).\n• 00011000 → interface 1 (24 bits, PLUS SPÉCIFIQUE que 00011*** sur 21 bits !).\n• 00011*** (autre que 00011000) → interface 2.\n• Sinon → interface 3.\nIci le résultat est **${ans}**.`,
      ficheTitle: 'LPM Binaire (Ch3 slides 46–49)',
      ficheNote: 'Comparer le nombre de bits fixes (hors *). Ex: 00011000 (24 bits) bat toujours 00011*** (21 bits) !'
    };
  }

  // ==================== 7. CONSTRUCTION PAQUET & TRAME AVEC SVG ====================
  function genPacketFrameSVG(forcedMode = null) {
    const mode = forcedMode || pick(['local', 'remote-hop1', 'remote-hop2']);
    const netId = randInt(10, 75);
    const macTag = String(randInt(10, 99));

    const pcA = {
      ip: `10.${netId}.1.10`,
      prefix: 24,
      mac: `02:AA:00:${macTag}:01:10`
    };
    const router = {
      ipLeft: `10.${netId}.1.1`,
      macLeft: `02:CC:00:${macTag}:01:01`,
      ipRight: `10.${netId}.2.1`,
      macRight: `02:CC:00:${macTag}:02:01`
    };
    const pcB = {
      ip: mode === 'local' ? `10.${netId}.1.20` : `10.${netId}.2.20`,
      prefix: 24,
      mac: `02:BB:00:${macTag}:02:20`
    };

    const svg = svgPacketTopology({ mode, pcA, router, pcB });

    let expMacDst, expMacSrc, promptText, expText;
    if (mode === 'local') {
      expMacDst = pcB.mac;
      expMacSrc = pcA.mac;
      promptText = `Construction Paquet & Trame (Réseau LOCAL) — PC-A envoie un paquet IPv4 à PC-B (même sous-réseau /24). Complétez les 4 champs d’adressage de la trame et du paquet.`;
      expText = `Communication LOCALE (même sous-réseau 10.${netId}.1.0/24) :\n• MAC Dest = MAC de PC-B (${expMacDst})\n• MAC Source = MAC de PC-A (${expMacSrc})\n• IP Source = ${pcA.ip}\n• IP Dest = ${pcB.ip}`;
    } else if (mode === 'remote-hop1') {
      expMacDst = router.macLeft;
      expMacSrc = pcA.mac;
      promptText = `Construction Paquet & Trame (Réseau DISTANT — SAUT 1 : entre PC-A et R1) — PC-A envoie un paquet vers le Serveur Distant (${pcB.ip}). Complétez les 4 champs d’adressage de la trame quittant PC-A.`;
      expText = `Communication DISTANTE — SAUT 1 (PC-A → Routeur R1) :\n• Les adresses IP restent de BOUT EN BOUT : IP Src = ${pcA.ip}, IP Dst = ${pcB.ip} (Serveur final !).\n• La trame L2 est SAUT PAR SAUT : MAC Src = PC-A (${expMacSrc}), MAC Dst = PASSERELLE R1 G0/0/0 (${expMacDst}) !`;
    } else {
      expMacDst = pcB.mac;
      expMacSrc = router.macRight;
      promptText = `Construction Paquet & Trame (Réseau DISTANT — SAUT 2 : entre R1 et le Serveur) — Le paquet parti de PC-A (${pcA.ip}) traverse R1 vers le Serveur Distant (${pcB.ip}). Complétez les 4 champs de la NOUVELLE trame émise par R1 (G0/0/1).`;
      expText = `Communication DISTANTE — SAUT 2 (Routeur R1 → Serveur) :\n• Les adresses IP NE CHANGENT PAS (hors NAT) : IP Src = ${pcA.ip} (toujours PC-A !), IP Dst = ${pcB.ip}.\n• R1 ré-encapsule dans une nouvelle trame L2 : MAC Src = interface sortante G0/0/1 de R1 (${expMacSrc}), MAC Dst = Serveur (${expMacDst}) !`;
    }

    return {
      id: uid('pkt_svg'), topic: 'ch4', proc: true, type: 'multiinput', diff: 3,
      prompt: promptText,
      svg,
      fields: [
        { label: '@MAC de destination (Trame)', answers: normalizeMacVariants(expMacDst), displayAnswer: expMacDst, placeholder: 'XX:XX:XX:XX:XX:XX' },
        { label: '@MAC source (Trame)', answers: normalizeMacVariants(expMacSrc), displayAnswer: expMacSrc, placeholder: 'XX:XX:XX:XX:XX:XX' },
        { label: '@IP source (Paquet)', answers: [pcA.ip], displayAnswer: pcA.ip, placeholder: 'x.x.x.x' },
        { label: '@IP de destination (Paquet)', answers: [pcB.ip], displayAnswer: pcB.ip, placeholder: 'x.x.x.x' }
      ],
      explanation: expText,
      ficheTitle: 'Construction Trame & Paquet (Saut 1 vs Saut 2)',
      ficheNote: 'IP Src & IP Dst = FIXES de bout en bout. Local : MAC Dst = cible. Distant Saut 1 : MAC Src = PC, MAC Dst = Passerelle. Distant Saut 2 : MAC Src = interface sortie Routeur, MAC Dst = Serveur.'
    };
  }

  // ==================== 8. SCÉNARIOS ARP (LOCAL / DISTANT / REQUÊTE-RÉPONSE) ====================
  function genARPScenario(forcedVariant = null) {
    const variant = forcedVariant || pick(['remoteTarget', 'localTarget', 'arpMatch']);
    const o2 = randInt(20, 79);
    const tag = String(randInt(1, 9)).padStart(2, '0');

    if (variant === 'remoteTarget') {
      const ipA = `10.${o2}.1.10`, ipR = `10.${o2}.1.1`, ipS = `10.${o2}.2.20`;
      return {
        id: uid('arp_rem'), topic: 'ch4', proc: true, type: 'short', diff: 2,
        prompt: `A utilise uniquement sa route par défaut pour joindre le serveur distant. Cache ARP vide. Quelle IPv4 cible A doit-il placer dans sa requête ARP sur son LAN ?`,
        table: {
          headers: ['Équipement', 'IPv4', 'MAC'],
          rows: [
            ['A', `${ipA}/24`, `02:AA:00:00:${tag}:10`],
            ['R (passerelle / gateway)', `${ipR}/24`, `02:CC:00:00:${tag}:01`],
            ['Serveur distant', `${ipS}/24`, `02:BB:00:00:${tag}:20`]
          ]
        },
        answers: [ipR],
        displayAnswer: ipR,
        formatHint: 'Adresse IPv4 en décimal à points (sans masque)',
        explanation: `A (${ipA}/24) et le serveur distant (${ipS}/24) sont dans des sous-réseaux DIFFÉRENTS (10.${o2}.1.0/24 ≠ 10.${o2}.2.0/24).\nARP est strictement local : A doit donc résoudre l’adresse MAC de sa PASSERELLE par défaut → IPv4 cible ARP = **${ipR}** !`,
        ficheTitle: 'ARP vers un réseau distant',
        ficheNote: 'Si destination hors LAN → IPv4 cible de la requête ARP = IP de la PASSERELLE par défaut (jamais l’IP du serveur distant !).'
      };
    }

    if (variant === 'localTarget') {
      const ipA = `192.168.${o2}.10`, ipB = `192.168.${o2}.20`, ipR = `192.168.${o2}.1`;
      return {
        id: uid('arp_loc'), topic: 'ch4', proc: true, type: 'short', diff: 1,
        prompt: `A veut envoyer un paquet à B. Son cache ARP est vide. Quelle IPv4 doit être placée dans le champ cible de sa requête ARP ?`,
        table: {
          headers: ['Équipement', 'IPv4', 'MAC'],
          rows: [
            ['A', `${ipA}/24`, `02:AA:00:00:${tag}:10`],
            ['B', `${ipB}/24`, `02:BB:00:00:${tag}:20`],
            ['R (passerelle)', `${ipR}/24`, `02:CC:00:00:${tag}:01`]
          ]
        },
        answers: [ipB],
        displayAnswer: ipB,
        formatHint: 'Adresse IPv4 en décimal à points',
        explanation: `A (${ipA}/24) et B (${ipB}/24) sont dans le MÊME sous-réseau (192.168.${o2}.0/24). Pas besoin de passerelle : A résout directement **${ipB}**.`,
        ficheTitle: 'ARP sur réseau local',
        ficheNote: 'Si destination sur le MÊME LAN → IPv4 cible de la requête ARP = IP de l’hôte B directement.'
      };
    }

    // arpMatch
    const ipA = `10.${o2}.1.10`, ipB = `10.${o2}.1.20`;
    const mA = `02:AA:00:${tag}:00:10`, mB = `02:BB:00:${tag}:00:20`;
    const bcast = 'FF:FF:FF:FF:FF:FF';
    return {
      id: uid('arp_m'), topic: 'ch4', proc: true, type: 'match', diff: 2,
      prompt: `A cherche la MAC de B, situé sur son LAN. Analysez la requête et la réponse ARP sollicitées. Associez chaque ligne à sa valeur.`,
      table: {
        headers: ['Hôte', 'IPv4 (/24)', 'MAC'],
        rows: [['A', ipA, mA], ['B', ipB, mB]]
      },
      choices: shuffle([ipB, mA, mB, bcast]),
      rows: shuffle([
        { label: 'Requête ARP : IPv4 cible', answer: ipB },
        { label: 'Requête ARP : destination Ethernet', answer: bcast },
        { label: 'Réponse B vers A : MAC source', answer: mB },
        { label: 'Réponse B vers A : MAC destination', answer: mA }
      ]),
      explanation: `• Requête ARP (A → tous) : Broadcast Ethernet (${bcast}), IPv4 cible = ${ipB} (et MAC cible interne = 00:00:00:00:00:00).\n• Réponse ARP (B → A) : Unicast direct, MAC source = B (${mB}), MAC destination = A (${mA}).`,
      ficheTitle: 'Requête vs Réponse ARP (Champs Ethernet)',
      ficheNote: 'Requête ARP : Dst Ethernet = FF:FF:FF:FF:FF:FF, Target MAC = 00:00:00:00:00:00. Réponse ARP (Unicast) : Src = B, Dst = A.'
    };
  }

  // ==================== 9. MINI-CALCULS SANS CALCULATRICE ====================
  function genMiniCalc(forcedVariant = null) {
    const variant = forcedVariant || pick(['ttl', 'ping', 'goodput', 'flood', 'lease', 'vlsmSaved']);

    if (variant === 'ttl') {
      const routers = randInt(3, 12);
      const init = routers + randInt(5, 35);
      const ans = init - routers;
      return {
        id: uid('ttl'), topic: 'ch3', proc: true, type: 'num', diff: 1,
        prompt: `Un paquet part avec TTL = ${init} et traverse ${routers} routeurs qui le transmettent. Quel TTL reste-t-il après le dernier routeur ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Chaque routeur traversé décrémente le TTL de 1.\nTTL restant = ${init} − ${routers} = **${ans}**.`,
        ficheTitle: 'Formule TTL restant',
        ficheNote: 'TTL restant = TTL initial − nb routeurs traversés (rejeté si atteint 0 → ICMP Time Exceeded).'
      };
    }

    if (variant === 'ping') {
      const pairs = [
        [20, 15, 75], [20, 18, 90], [20, 14, 70], [25, 20, 80], [25, 19, 76],
        [30, 24, 80], [30, 27, 90], [40, 30, 75], [40, 36, 90], [50, 35, 70],
        [50, 42, 84], [50, 46, 92], [10, 7, 70], [10, 9, 90]
      ];
      const [sent, recv, pct] = pick(pairs);
      return {
        id: uid('ping'), topic: 'ch4', proc: true, type: 'num', diff: 1,
        prompt: `Ping envoie ${sent} requêtes et reçoit ${recv} réponses. Quel est le taux de réussite en pourcentage ? Répondez par un nombre, sans unité.`,
        answer: pct,
        explanation: `Taux de réussite = (Reçus / Envoyés) × 100 = (${recv} / ${sent}) × 100 = **${pct} %**.`,
        ficheTitle: 'Taux de réussite Ping (%)',
        ficheNote: 'Taux réussite (%) = (Reçus / Envoyés) × 100.'
      };
    }

    if (variant === 'goodput') {
      const tp = randInt(40, 180);
      const ov = randInt(4, 28);
      const ans = tp - ov;
      return {
        id: uid('gp'), topic: 'ch2', proc: true, type: 'num', diff: 1,
        prompt: `Une mesure donne un throughput (débit) de ${tp} Mbit/s, dont ${ov} Mbit/s de surcharge protocolaire et retransmissions. Quel est le goodput en Mbit/s ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Goodput = Throughput − Surcharge = ${tp} − ${ov} = **${ans} Mbit/s**.`,
        ficheTitle: 'Formule Goodput',
        ficheNote: 'Goodput = Throughput − Surcharge (en-têtes, ACK, retransmissions).'
      };
    }

    if (variant === 'flood') {
      const ports = randInt(4, 24);
      const ans = ports - 1;
      return {
        id: uid('flood'), topic: 'ch2', proc: true, type: 'num', diff: 1,
        prompt: `Un switch dispose de ${ports} ports actifs dans le même LAN. Un broadcast arrive sur un port. Sur combien d’autres ports est-il envoyé ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Un switch diffuse un broadcast sur tous les ports actifs SAUF le port d’entrée.\nPorts de sortie = ${ports} − 1 = **${ans}**.`,
        ficheTitle: 'Flooding Switch (N − 1)',
        ficheNote: 'Broadcast ou MAC dest inconnue → envoyé sur (N − 1) ports (jamais renvoyé sur le port entrant).'
      };
    }

    if (variant === 'lease') {
      const total = pick([3600, 7200, 14400, 21600, 28800, 43200, 86400]);
      const elapsed = pick([600, 900, 1800, 2400, 3600, 5400, 7200]).valueOf();
      const safeElapsed = elapsed < total ? elapsed : 1800;
      const ans = total - safeElapsed;
      return {
        id: uid('lease'), topic: 'ch4', proc: true, type: 'num', diff: 1,
        prompt: `Un bail DHCP dure ${total} secondes. Après ${safeElapsed} secondes sans renouvellement, combien de secondes restent avant expiration ? Répondez par un nombre, sans unité.`,
        answer: ans,
        explanation: `Temps restant = ${total} − ${safeElapsed} = **${ans} secondes**.`,
        ficheTitle: 'Calcul temps restant bail DHCP',
        ficheNote: 'Temps restant = Durée du bail − Temps écoulé.'
      };
    }

    // vlsmSaved (TP4 style)
    const capA = pick([64, 128]);
    const capB = pick([32, 16]);
    const capC = pick([16, 8, 4]);
    const used = capA + capB + capC;
    const saved = 256 - used;
    return {
      id: uid('saved'), topic: 'tp4', proc: true, type: 'num', diff: 2,
      prompt: `Style TP4 (VLSM) — Sur un espace parent /24 (256 adresses), on alloue trois sous-réseaux de tailles respectives ${capA}, ${capB} et ${capC} adresses totales. Combien d’adresses IP restent économisées (disponibles pour de futurs réseaux) ? Répondez par un nombre, sans unité.`,
      answer: saved,
      explanation: `Adresses consommées = ${capA} + ${capB} + ${capC} = ${used}.\nAdresses économisées = 256 − ${used} = **${saved}**.`,
      ficheTitle: 'Calcul IP économisées (TP4 VLSM)',
      ficheNote: 'IP économisées = Taille espace parent − Somme des tailles des blocs alloués.'
    };
  }

  // ==================== 10. GÉNÉRATEUR QCM PIÈGES CROISÉS (STYLE EXACT EXAMEN BLANC) ====================
  const CROSS_FACTS = [
    { topic: 'ch1', term: 'PAN', stmt: (t) => `Un réseau personnel à proximité d’une personne est appelé « ${t} ».` },
    { topic: 'ch1', term: 'LAN', stmt: (t) => `Un réseau couvrant un bâtiment ou un campus est appelé « ${t} ».` },
    { topic: 'ch1', term: 'MAN', stmt: (t) => `Un réseau métropolitain couvrant une ville (≤ 50 km) est appelé « ${t} ».` },
    { topic: 'ch1', term: 'WAN', stmt: (t) => `Un réseau étendu reliant des sites dans plusieurs pays est appelé « ${t} ».` },
    { topic: 'ch1', term: 'Bus', stmt: (t) => `La topologie appelée « ${t} » utilise un câble principal partagé.` },
    { topic: 'ch1', term: 'Étoile', stmt: (t) => `La topologie appelée « ${t} » relie les postes à un équipement central.` },
    { topic: 'ch1', term: 'Anneau', stmt: (t) => `La topologie appelée « ${t} » relie chaque poste à deux voisins pour former un cercle.` },
    { topic: 'ch1', term: 'Maillée', stmt: (t) => `La topologie appelée « ${t} » offre plusieurs chemins redondants entre les équipements.` },
    { topic: 'ch1', term: 'Répéteur', stmt: (t) => `L’équipement appelé « ${t} » régénère un signal affaibli.` },
    { topic: 'ch1', term: 'Concentrateur (Hub)', stmt: (t) => `L’équipement appelé « ${t} » répète les signaux reçus sur tous ses autres ports.` },
    { topic: 'ch1', term: 'Pont (Bridge)', stmt: (t) => `L’équipement appelé « ${t} » filtre le trafic entre deux segments de réseau.` },
    { topic: 'ch1', term: 'Commutateur (Switch)', stmt: (t) => `L’équipement appelé « ${t} » assure la commutation dans un réseau local.` },
    { topic: 'ch1', term: 'Routeur', stmt: (t) => `L’équipement appelé « ${t} » relie plusieurs réseaux IP et arrête les broadcasts.` },
    { topic: 'ch2', term: 'UTP', stmt: (t) => `Un câble à paires torsadées non blindées est désigné par « ${t} ».` },
    { topic: 'ch2', term: 'STP', stmt: (t) => `Un câble à paires torsadées blindées est désigné par « ${t} ».` },
    { topic: 'ch2', term: 'Atténuation', stmt: (t) => `La perte d’énergie d’un signal avec la distance est appelée « ${t} ».` },
    { topic: 'ch2', term: 'Distorsion', stmt: (t) => `La modification de la forme d’un signal est appelée « ${t} ».` },
    { topic: 'ch2', term: 'Diaphonie', stmt: (t) => `Une perturbation entre conducteurs voisins est appelée « ${t} ».` },
    { topic: 'ch2', term: 'Bande passante', stmt: (t) => `La capacité maximale théorique d’un canal est appelée « ${t} ».` },
    { topic: 'ch2', term: 'Throughput', stmt: (t) => `Le débit réel total des bits transférés sur le support est appelé « ${t} ».` },
    { topic: 'ch2', term: 'Goodput', stmt: (t) => `Le débit des seules données applicatives utiles est appelé « ${t} ».` },
    { topic: 'ch2', term: 'Latence', stmt: (t) => `Le temps de trajet des données entre deux points est appelé « ${t} ».` },
    { topic: 'ch2', term: 'IETF', stmt: (t) => `L’organisme appelé « ${t} » développe les technologies Internet au moyen des RFC.` },
    { topic: 'ch2', term: 'IEEE', stmt: (t) => `L’organisme appelé « ${t} » est responsable du projet de normalisation LAN 802.` },
    { topic: 'ch2', term: 'OUI', stmt: (t) => `Le préfixe constructeur de 3 octets (24 bits) d’une adresse MAC est appelé « ${t} ».` },
    { topic: 'ch2', term: 'Table CAM', stmt: (t) => `La table des adresses MAC d’un switch est aussi appelée « ${t} ».` },
    { topic: 'ch2', term: 'MAC source', stmt: (t) => `Le switch apprend les entrées de sa table MAC en examinant le champ « ${t} ».` },
    { topic: 'ch2', term: 'MAC destination', stmt: (t) => `Le switch choisit le port de sortie en examinant le champ « ${t} ».` },
    { topic: 'ch3', term: 'Intranet', stmt: (t) => `La partie de l’entreprise accessible uniquement en interne est appelée « ${t} ».` },
    { topic: 'ch3', term: 'DMZ', stmt: (t) => `La zone accueillant les ressources exposées sur Internet est appelée « ${t} ».` },
    { topic: 'ch3', term: 'Route statique', stmt: (t) => `Une route configurée manuellement par un administrateur est appelée « ${t} ».` },
    { topic: 'ch3', term: 'Routage dynamique', stmt: (t) => `Le mécanisme appelé « ${t} » actualise automatiquement les chemins.` },
    { topic: 'ch3', term: 'Route par défaut', stmt: (t) => `La route utilisée en dernier recours (0.0.0.0/0) est appelée « ${t} ».` },
    { topic: 'ch3', term: 'route print', stmt: (t) => `Sous Windows, la commande « ${t} » affiche la table de routage.` },
    { topic: 'ch4', term: 'DNS', stmt: (t) => `Le service appelé « ${t} » associe un nom de domaine à une adresse IP.` },
    { topic: 'ch4', term: 'ARP', stmt: (t) => `Le protocole appelé « ${t} » associe une IPv4 locale à une adresse MAC.` },
    { topic: 'ch4', term: 'ICMP', stmt: (t) => `Le protocole appelé « ${t} » transporte des messages de contrôle et d’erreur IPv4.` },
    { topic: 'ch4', term: 'DHCP', stmt: (t) => `Le protocole appelé « ${t} » fournit automatiquement une configuration IPv4.` },
    { topic: 'ch4', term: 'Pool d’adresses', stmt: (t) => `L’ensemble des adresses disponibles pour attribution DHCP est appelé « ${t} ».` },
    { topic: 'ch4', term: 'Bail', stmt: (t) => `La durée limitée d’attribution d’une adresse DHCP est appelée « ${t} ».` },
    { topic: 'ch4', term: 'ping', stmt: (t) => `La commande « ${t} » utilise les requêtes et réponses d’écho ICMP.` },
    { topic: 'ch4', term: 'traceroute', stmt: (t) => `L’outil appelé « ${t} » affiche les sauts successifs vers une destination grâce au TTL.` }
  ];

  function genCrossTrapQCM(topicFilter = null) {
    const pool = topicFilter ? CROSS_FACTS.filter((f) => f.topic === topicFilter) : CROSS_FACTS;
    const chosen = shuffle(pool.length >= 3 ? pool : CROSS_FACTS).slice(0, 3);
    const [f1, f2, f3] = chosen;
    // 2 paires vraies + 2 paires croisées fausses + 1 extra vraie (soit 3 vraies sur 5, ou 2 vraies sur 4)
    const useFive = Math.random() > 0.4;
    const rawOpts = [
      { text: f1.stmt(f1.term), ok: true },
      { text: f2.stmt(f2.term), ok: true },
      { text: f1.stmt(f2.term), ok: false },
      { text: f2.stmt(f1.term), ok: false }
    ];
    if (useFive) rawOpts.push({ text: f3.stmt(f3.term), ok: true });

    const mixed = shuffle(rawOpts);
    const answers = [];
    mixed.forEach((o, i) => { if (o.ok) answers.push(i); });

    const trueSummary = [f1, f2].concat(useFive ? [f3] : []).map((f) => `• ${f.stmt(f.term)}`).join('\n');
    return {
      id: uid('xtrap'), topic: f1.topic, proc: true, type: 'multi', diff: 2,
      prompt: 'Quelles affirmations suivantes sont exactes ? Sélectionnez toutes les réponses correctes (attention aux inversions de termes !).',
      options: mixed.map((o) => o.text),
      answers,
      explanation: `Les affirmations exactes sont :\n${trueSummary}\nLes autres options croisent volontairement « ${f1.term} » et « ${f2.term} » (piège classique de l’examen blanc ESIEA).`,
      ficheTitle: `Distinction ${f1.term} vs ${f2.term}`,
      ficheNote: trueSummary
    };
  }

  // ==================== DRILL CALCUL MENTAL SANS CALCULATRICE ====================
  function generateDrill(cat = 'mix') {
    const actualCat = cat === 'mix' ? pick(['powers', 'cidr', 'subnet', 'mini']) : cat;
    if (actualCat === 'powers') {
      const sub = pick(['pow2', 'decToBin', 'binToDec']);
      if (sub === 'pow2') {
        const exp = randInt(2, 16);
        const val = Math.pow(2, exp);
        return {
          tag: 'PUISSANCE DE 2',
          prompt: `Combien vaut 2^${exp} ? (Sans calculatrice)`,
          answers: [String(val)],
          displayAnswer: String(val),
          explanation: `2^${exp} = ${val}. Astuce : mémoriser 2^8 = 256, 2^10 = 1024, 2^12 = 4096, 2^16 = 65536.`,
          ficheTitle: 'Puissances de 2 (2⁰ à 2¹⁶)',
          ficheNote: '2⁴=16 | 2⁵=32 | 2⁶=64 | 2⁷=128 | 2⁸=256 | 2⁹=512 | 2¹⁰=1024 | 2¹¹=2048 | 2¹²=4096 | 2¹⁶=65536.'
        };
      }
      const q = genSubnetShortCalc(sub);
      return {
        tag: 'BINAIRE ↔ DÉCIMAL',
        prompt: q.prompt,
        answers: q.type === 'num' ? [String(q.answer)] : q.answers,
        displayAnswer: q.type === 'num' ? String(q.answer) : q.displayAnswer,
        explanation: q.explanation,
        ficheTitle: q.ficheTitle,
        ficheNote: q.ficheNote
      };
    }

    if (actualCat === 'cidr') {
      const sub = pick(['mask', 'subCount', 'hostBits', 'usableHosts', 'minPrefix']);
      if (sub === 'mask') {
        const p = pick([24, 25, 26, 27, 28, 29, 30, 16, 20, 22, 23]);
        const mask = intToIp(prefixToMaskInt(p));
        return {
          tag: 'CIDR → MASQUE',
          prompt: `Quel est le masque décimal correspondant au préfixe /${p} ?`,
          answers: [mask],
          displayAnswer: mask,
          explanation: `Préfixe /${p} = ${p} bits à 1 suivis de ${32 - p} bits à 0 → ${mask}.`,
          ficheTitle: `Masque /${p}`,
          ficheNote: `/${p} = ${mask} (${32 - p} bits hôtes).`
        };
      }
      const q = genSubnetShortCalc(sub);
      return {
        tag: 'CIDR & HÔTES',
        prompt: q.prompt,
        answers: q.type === 'num' ? [String(q.answer)] : q.answers,
        displayAnswer: q.type === 'num' ? String(q.answer) : q.displayAnswer,
        explanation: q.explanation,
        ficheTitle: q.ficheTitle,
        ficheNote: q.ficheNote
      };
    }

    if (actualCat === 'subnet') {
      const q = genSubnetShortCalc(pick(['netAddr', 'bcastAddr']));
      return {
        tag: '@RÉSEAU / @BROADCAST',
        prompt: q.prompt,
        answers: q.answers,
        displayAnswer: q.displayAnswer,
        explanation: q.explanation,
        ficheTitle: q.ficheTitle,
        ficheNote: q.ficheNote
      };
    }

    const q = genMiniCalc();
    return {
      tag: 'MINI-CALCUL EXAMEN',
      prompt: q.prompt,
      answers: [String(q.answer)],
      displayAnswer: String(q.answer),
      explanation: q.explanation,
      ficheTitle: q.ficheTitle,
      ficheNote: q.ficheNote
    };
  }

  // ==================== EXPORT API ====================
  window.Generators = {
    genSubnetAudit,
    genSubnetShortCalc,
    genFLSM,
    genVLSMWithSVG,
    genSwitchMAC,
    genLongestPrefixMatch,
    genPacketFrameSVG,
    genARPScenario,
    genMiniCalc,
    genCrossTrapQCM,
    generateDrill,

    // Génère un lot varié de N questions procédurales
    generateBatch(count, allowedTopics = null, allowedTypeGroup = 'all') {
      const factories = [
        { fn: () => genSubnetAudit(false), topic: 'ch3', tg: 'match' },
        { fn: () => genSubnetAudit(true), topic: 'ch3', tg: 'multianswer' },
        { fn: () => genSubnetShortCalc('subCount'), topic: 'ch3', tg: 'calc' },
        { fn: () => genSubnetShortCalc('hostBits'), topic: 'ch1', tg: 'calc' },
        { fn: () => genSubnetShortCalc('usableHosts'), topic: 'ch3', tg: 'calc' },
        { fn: () => genSubnetShortCalc('minPrefix'), topic: 'ch3', tg: 'calc' },
        { fn: () => genSubnetShortCalc('netAddr'), topic: 'ch3', tg: 'calc' },
        { fn: () => genSubnetShortCalc('bcastAddr'), topic: 'ch3', tg: 'calc' },
        { fn: () => genSubnetShortCalc('decToBin'), topic: 'ch1', tg: 'calc' },
        { fn: () => genSubnetShortCalc('binToDec'), topic: 'ch1', tg: 'calc' },
        { fn: () => genFLSM(), topic: 'ch3', tg: 'match' },
        { fn: () => genVLSMWithSVG(), topic: 'ch3', tg: 'multianswer' },
        { fn: () => genSwitchMAC('portsMatch'), topic: 'ch2', tg: 'match' },
        { fn: () => genSwitchMAC('seq3Frames'), topic: 'ch2', tg: 'calc' },
        { fn: () => genSwitchMAC('directPort'), topic: 'ch2', tg: 'calc' },
        { fn: () => genLongestPrefixMatch('cidrMatch'), topic: 'ch3', tg: 'match' },
        { fn: () => genLongestPrefixMatch('cidrShort'), topic: 'ch3', tg: 'calc' },
        { fn: () => genLongestPrefixMatch('binaryLPM'), topic: 'ch3', tg: 'calc' },
        { fn: () => genPacketFrameSVG('local'), topic: 'ch4', tg: 'multianswer' },
        { fn: () => genPacketFrameSVG('remote-hop1'), topic: 'ch4', tg: 'multianswer' },
        { fn: () => genPacketFrameSVG('remote-hop2'), topic: 'ch4', tg: 'multianswer' },
        { fn: () => genARPScenario('remoteTarget'), topic: 'ch4', tg: 'calc' },
        { fn: () => genARPScenario('localTarget'), topic: 'ch4', tg: 'calc' },
        { fn: () => genARPScenario('arpMatch'), topic: 'ch4', tg: 'match' },
        { fn: () => genMiniCalc('ttl'), topic: 'ch3', tg: 'calc' },
        { fn: () => genMiniCalc('ping'), topic: 'ch4', tg: 'calc' },
        { fn: () => genMiniCalc('goodput'), topic: 'ch2', tg: 'calc' },
        { fn: () => genMiniCalc('flood'), topic: 'ch2', tg: 'calc' },
        { fn: () => genMiniCalc('lease'), topic: 'ch4', tg: 'calc' },
        { fn: () => genMiniCalc('vlsmSaved'), topic: 'tp4', tg: 'calc' },
        { fn: () => genCrossTrapQCM(), topic: 'ch1', tg: 'multichoice' },
        { fn: () => genCrossTrapQCM('ch2'), topic: 'ch2', tg: 'multichoice' },
        { fn: () => genCrossTrapQCM('ch3'), topic: 'ch3', tg: 'multichoice' },
        { fn: () => genCrossTrapQCM('ch4'), topic: 'ch4', tg: 'multichoice' }
      ];

      let valid = factories.filter((f) => {
        const topicOk = !allowedTopics || allowedTopics.includes('proc') || allowedTopics.includes(f.topic);
        const typeOk = allowedTypeGroup === 'all' || f.tg === allowedTypeGroup;
        return topicOk && typeOk;
      });
      if (valid.length === 0) valid = factories;

      const out = [];
      for (let i = 0; i < count; i++) {
        out.push(valid[i % valid.length].fn());
      }
      return shuffle(out);
    }
  };
})();
