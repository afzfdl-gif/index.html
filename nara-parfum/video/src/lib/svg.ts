// Verbatim SVG artwork from https://afzfdl-gif.github.io/index.html/nara-parfum/codex/
// (svg-library defs, orbit, and the bottle). Only gradient ids are suffixed per instance
// and the variant-dependent stop colours are injected (same values as the site CSS).

export const LIB_DEFS = `
<linearGradient id="rind" x1=".04" y1="0" x2=".82" y2="1"><stop stop-color="#b4a346"/><stop offset=".48" stop-color="#76762e"/><stop offset="1" stop-color="#333818"/></linearGradient>
<radialGradient id="pulp" cx=".33" cy=".27" r=".77"><stop stop-color="#ffe9a2"/><stop offset=".52" stop-color="#e9b85c"/><stop offset="1" stop-color="#b5772e"/></radialGradient>
<linearGradient id="leaf-color" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a5a561"/><stop offset=".44" stop-color="#596735"/><stop offset="1" stop-color="#303d25"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2=".82" y2=".92"><stop stop-color="#f0d5a4"/><stop offset=".42" stop-color="#c69a66"/><stop offset="1" stop-color="#74472c"/></linearGradient>
<linearGradient id="wood-side" x1="0" y1="0" x2="1" y2=".65"><stop stop-color="#b07b4d"/><stop offset="1" stop-color="#55301e"/></linearGradient>
<linearGradient id="petal-cream" x1="0" y1="0" x2=".72" y2="1"><stop stop-color="#fffff2"/><stop offset=".49" stop-color="#f6e8c9"/><stop offset="1" stop-color="#c5a77d"/></linearGradient>
<linearGradient id="petal-purple" x1="0" y1="0" x2=".72" y2="1"><stop stop-color="#f5e3df"/><stop offset=".49" stop-color="#debed3"/><stop offset="1" stop-color="#967590"/></linearGradient>
<radialGradient id="bean" cx=".28" cy=".23" r=".76"><stop stop-color="#a56f56"/><stop offset=".45" stop-color="#673c31"/><stop offset="1" stop-color="#302024"/></radialGradient>
<pattern id="citrus-grain" width="8" height="7" patternUnits="userSpaceOnUse"><ellipse cx="1.4" cy="2" rx=".9" ry=".52" fill="#ffefbd" opacity=".54"/><ellipse cx="5" cy="5.8" rx="1.15" ry=".6" fill="#a9732c" opacity=".25"/><ellipse cx="7" cy="1.9" rx=".5" ry=".7" fill="#fff6d0" opacity=".58"/></pattern>
<g id="small-leaf">
  <path d="M0 0C12-17 31-19 43-15 36-1 17 7 0 0Z" fill="url(#leaf-color)"/>
  <path d="M1 0q15-8 37-14M11-5l9-9m-2 7 12 1m-4-5 5-5" fill="none" stroke="#d5cc89" stroke-opacity=".58" stroke-width=".6"/>
</g>
<g id="bergamot">
  <use href="#small-leaf" transform="translate(99 55) rotate(-42) scale(1.16)"/>
  <use href="#small-leaf" transform="translate(106 61) rotate(-5) scale(1.02)"/>
  <g transform="rotate(18 77 72)">
    <path d="M15 71C17 106 41 122 75 123C109 125 136 107 143 80L140 69Z" fill="url(#rind)" stroke="#626027" stroke-width="1.1"/>
    <path d="M18 83Q54 131 127 105" fill="none" stroke="#c3a554" stroke-opacity=".55" stroke-width="1.3"/>
    <path d="M15 71Q25 28 76 25Q128 25 141 65Q145 83 118 95Q82 113 36 95Q17 85 15 71Z" fill="#e9cf8e" stroke="#796b32" stroke-width="2.3"/>
    <path d="M21 70Q33 35 76 32Q116 31 134 65Q140 80 114 89Q80 105 39 89Q23 82 21 70Z" fill="url(#pulp)"/>
    <path d="M21 70Q33 35 76 32Q116 31 134 65Q140 80 114 89Q80 105 39 89Q23 82 21 70Z" fill="url(#citrus-grain)"/>
    <path d="M78 68 34 47m44 21L59 35m19 33 9-35m-9 35 35-25m-35 25 56-3M78 68l41 20M78 68l12 28M78 68 60 96m18-28L37 88m41-20L22 70" fill="none" stroke="#ffe5a6" stroke-width="1.7"/>
    <path d="M68 65q10-7 19 4-8 8-18 2z" fill="#fff0ba"/>
  </g>
</g>
<path id="petal" d="M0 3C-6-2-18-13-18-30-18-43-7-56 2-55 13-55 22-40 18-25 16-12 8-2 0 3Z"/>
<g id="flower">
  <g stroke="#b99b78" stroke-opacity=".5" stroke-width=".6">
    <use href="#petal"/><use href="#petal" transform="rotate(72) scale(.92 1.06)"/><use href="#petal" transform="rotate(144)"/><use href="#petal" transform="rotate(216) scale(.96 .96)"/><use href="#petal" transform="rotate(288) scale(.98 1.04)"/>
  </g>
  <circle r="8" fill="#ddaf5e"/>
  <path d="M0 0l-2-8m2 8 6-5m-6 5 5 6m-5-6-6 5m6-5-7-2" stroke="#ffe6a7" stroke-width="2.7" stroke-linecap="round"/>
  <circle r="2.5" fill="#a5743c"/>
</g>
<g id="melati">
  <use href="#small-leaf" transform="translate(75 73) rotate(23) scale(1.4)"/>
  <use href="#small-leaf" transform="translate(74 67) rotate(177) scale(1.25)"/>
  <use href="#flower" transform="translate(108 76) rotate(38) scale(.61 .65)" fill="url(#petal-cream)"/>
  <use href="#flower" transform="translate(66 63) rotate(10) scale(.88)" fill="url(#petal-cream)"/>
</g>
<g id="wood-chip">
  <path d="M17 46 32 43 115 15 143 27 139 43 127 48 41 97 14 84 12 63Z" fill="url(#wood-side)" stroke="#65432d" stroke-width="1.1"/>
  <path d="M17 46 32 43 50 33 115 15 130 19 143 27 124 32 116 41 97 46 45 73 24 66Z" fill="url(#wood)" stroke="#9a7248" stroke-width=".7"/>
  <path d="M24 51q30-11 57-21t41-9M28 58q26-8 47-18t45-14M33 64q27-9 57-23t40-14M47 63q16-4 31-13M40 76l82-33M38 85l43-24m-43 29 68-39" fill="none" stroke="#6b442b" stroke-opacity=".69" stroke-width="1.2"/>
  <path d="M24 55q29-9 43-16m-27 23q22-7 45-18m-47 24q49-19 72-33M19 64l13 10-10 11" fill="none" stroke="#f9dfa8" stroke-opacity=".57" stroke-width="1.1"/>
  <path d="M61 49q12-9 22-9-11 6-22 9zM98 34l12-5-5 4z" fill="#795038"/>
</g>
<g id="kayu">
  <use href="#wood-chip" transform="translate(24 35) rotate(15 70 45) scale(.8)"/>
  <use href="#wood-chip" transform="translate(-5 12) rotate(-6 80 60)"/>
</g>
<g id="pandan">
  <path d="M52 111Q70 58 133 15Q113 62 76 106Z" fill="url(#leaf-color)"/>
  <path d="M60 109Q59 54 88 10Q97 57 73 111Z" fill="url(#leaf-color)" stroke="#a3a568"/>
  <path d="M62 113Q26 85 15 31Q52 53 75 105Z" fill="url(#leaf-color)"/>
  <path d="M55 108Q83 80 151 75Q120 111 55 114Z" fill="url(#leaf-color)" stroke="#828d56"/>
  <path d="M65 109Q80 51 88 17M64 106Q42 66 20 39m45 68q27-47 62-84m-60 87q40-14 78-32" fill="none" stroke="#c3bb79" stroke-width="1.2"/>
</g>
<g id="vetiver">
  <path d="M78 65Q66 27 75 8M80 70Q90 23 116 16M78 66Q62 30 36 24M77 63Q82 39 98 31M77 65Q85 29 99 8M77 68Q61 48 47 44" fill="none" stroke="#6f824a" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M75 61Q69 90 48 122M78 60q3 26-7 65m9-64q11 25 12 63M84 63q14 19 25 50M72 62Q60 93 38 111m45-48q13 33 12 58m-19-16-16 14m30-22 14 17m-48-15-18 10m49-9-3 14m-19-11 3 13m29-26 20 16M72 77l-28 27" fill="none" stroke="#926443" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M66 66q14 6 24-2" fill="none" stroke="#c2a06a" stroke-width="5"/>
</g>
<radialGradient id="moss"><stop stop-color="#a3ae6c"/><stop offset=".59" stop-color="#6c8248"/><stop offset="1" stop-color="#354731"/></radialGradient>
<g id="lumut">
  <path d="M23 98Q52 62 110 77l29 15-14 20-53 12-44-9Z" fill="url(#wood-side)"/>
  <g fill="url(#moss)" stroke="#54613c" stroke-width="1.2">
    <path d="M25 97q-8-13 6-17-7-16 11-16 0-18 19-17 7-19 25-11 18-7 26 11 20-4 23 15 15 6 7 20 7 18-12 19-15 14-39 7-34 14-66-11Z"/>
    <circle cx="43" cy="81" r="13"/><circle cx="64" cy="63" r="17"/><circle cx="89" cy="52" r="13"/><circle cx="105" cy="72" r="18"/><circle cx="122" cy="86" r="14"/><circle cx="78" cy="91" r="19"/><circle cx="48" cy="99" r="12"/>
  </g>
  <path d="M34 78l3 2m7-10 5-2m6 12 4-3m12-19 4 3m0 11 6-4m-1-20 3 2m16 9 6 2m-9 11 5 3m8-4 5 4m7 8 4 1m-13 10-4 2m-18-9 4 4m-24 5 5 1m-24-3 3-3m-18 7 3 1m105-23 4 4" stroke="#b7b67c" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
</g>
<g id="coffee-bean">
  <path d="M-23-3C-22-20-8-29 6-25 22-22 27-9 23 6 19 23 4 31-9 25-19 21-25 9-23-3Z" fill="url(#bean)" stroke="#382020" stroke-width="1.3"/>
  <path d="M7-25C-13-10 9-6-2 6s-12 15-8 18" fill="none" stroke="#2b191b" stroke-width="3.4"/>
  <path d="M9-23C-8-10 13-6 1 7s-12 15-8 17M-17 3q-2-12 6-19" fill="none" stroke="#cf977a" stroke-opacity=".64" stroke-width="1.2"/>
</g>
<g id="kopi">
  <use href="#small-leaf" transform="translate(78 60) rotate(-38) scale(1.3)"/>
  <use href="#coffee-bean" transform="translate(53 64) rotate(38) scale(1.03)"/>
  <use href="#coffee-bean" transform="translate(105 71) rotate(-26) scale(.94)"/>
  <use href="#coffee-bean" transform="translate(76 100) rotate(62) scale(.71)"/>
</g>
<g id="vanila">
  <path d="M27 108Q71 114 134 26M35 108Q91 92 143 48" fill="none" stroke="#432931" stroke-width="8" stroke-linecap="round"/>
  <path d="M30 106Q77 108 134 26M38 106Q92 89 143 48" fill="none" stroke="#a57c87" stroke-width="1.2" stroke-linecap="round"/>
  <use href="#flower" transform="translate(80 64) rotate(-12) scale(.85 .68)" fill="url(#petal-purple)"/>
</g>
<g id="oud">
  <g transform="rotate(9 78 67)">
    <path d="M20 84 38 60 49 62 133 22l-9 25 13-3-23 22 7 6-28 16-46 25-23-4Z" fill="#493039" stroke="#382330"/>
    <path d="m20 84 18-24 11 2 84-40-24 24 4 8-26 15-28 16-25 8Z" fill="url(#wood)" opacity=".79"/>
    <path d="M27 83q29-16 84-47M33 86q23-13 62-30M40 87l61-33m-62 29 23-16m-14 29 61-33M28 103l27-9m-5 12l52-29m-32 12 43-22" stroke="#2f2026" fill="none" stroke-width="1.5" stroke-opacity=".8"/>
    <path d="M28 80l27-15m-5 17 41-22m-26 9 52-34M39 94l36-14" stroke="#f0cda1" fill="none" stroke-width=".82" stroke-opacity=".73"/>
  </g>
  <path d="m78 104 34-28 24-7-11 21-35 21Z" fill="#6e4c52" stroke="#3f2c36"/>
  <path d="m84 102 43-27-19 17-16 11z" fill="#be9278"/>
</g>`;

export const ORBIT = `
<ellipse cx="420" cy="220" rx="392" ry="133" transform="rotate(-19 420 220)" fill="none" stroke="currentColor" stroke-dasharray="2 6"/>
<ellipse cx="420" cy="220" rx="333" ry="145" transform="rotate(17 420 220)" fill="none" stroke="currentColor" opacity=".48"/>
<g fill="currentColor"><circle cx="64" cy="191" r="3"/><circle cx="740" cy="137" r="2.5"/><circle cx="696" cy="334" r="3"/><circle cx="224" cy="349" r="2"/><path d="M145 103l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM680 199l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>`;

export const ARROW = `<path d="M2.5 9.5 9 3M3.5 3H9v5.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`;

export type Glass = {gl: string; gm: string; gd: string; gk: string};

export const bottleSvg = (s: string, c: Glass, label: string) => `
<defs>
<linearGradient id="cap${s}"><stop stop-color="#14110f"/><stop offset=".15" stop-color="#493a2e"/><stop offset=".33" stop-color="#28211c"/><stop offset=".73" stop-color="#191513"/><stop offset=".9" stop-color="#251e1a"/><stop offset="1" stop-color="#0f0d0d"/></linearGradient>
<linearGradient id="capTop${s}" x2="0" y2="1"><stop stop-color="#615043"/><stop offset="1" stop-color="#211a16"/></linearGradient>
<pattern id="flutes${s}" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M.8 0v6" stroke="#080605" stroke-opacity=".36"/><path d="M2 0v6" stroke="#fbe6c8" stroke-opacity=".13" stroke-width=".6"/></pattern>
<linearGradient id="neck${s}"><stop stop-color="#77512b"/><stop offset=".2" stop-color="#f5d99b"/><stop offset=".38" stop-color="#ae783c"/><stop offset=".59" stop-color="#d3a15a"/><stop offset=".87" stop-color="#523018"/><stop offset="1" stop-color="#a3733e"/></linearGradient>
<linearGradient id="glass${s}" x1="0" y1=".22" x2="1" y2=".78"><stop stop-color="${c.gk}"/><stop offset=".055" stop-color="#fff2d4"/><stop offset=".115" stop-color="${c.gd}"/><stop offset=".24" stop-color="${c.gl}"/><stop offset=".52" stop-color="${c.gm}"/><stop offset=".79" stop-color="${c.gd}"/><stop offset=".91" stop-color="${c.gk}"/><stop offset=".968" stop-color="${c.gl}"/><stop offset="1" stop-color="${c.gk}"/></linearGradient>
<linearGradient id="liquid${s}" x1=".1" y1="0" x2=".86" y2="1"><stop stop-color="${c.gl}"/><stop offset=".36" stop-color="${c.gm}"/><stop offset=".72" stop-color="${c.gd}"/><stop offset="1" stop-color="${c.gk}"/></linearGradient>
<linearGradient id="glassBottom${s}" x2="0" y2="1"><stop stop-color="${c.gk}"/><stop offset=".25" stop-color="${c.gd}"/><stop offset=".52" stop-color="#ffe8bd" stop-opacity=".78"/><stop offset=".72" stop-color="${c.gm}"/><stop offset="1" stop-color="${c.gk}"/></linearGradient>
<linearGradient id="reflection${s}" x2="1" y2="0"><stop stop-color="#fff7e8" stop-opacity=".79"/><stop offset=".53" stop-color="#ffedce" stop-opacity=".3"/><stop offset="1" stop-color="#fff7e8" stop-opacity="0"/></linearGradient>
<linearGradient id="paper${s}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffaef"/><stop offset=".55" stop-color="#f6ead5"/><stop offset="1" stop-color="#e7d1ad"/></linearGradient>
<linearGradient id="paperEdge${s}" x2="0" y2="1"><stop stop-color="#fff3d9"/><stop offset="1" stop-color="#ac8756"/></linearGradient>
<pattern id="paper-fiber${s}" width="5" height="7" patternUnits="userSpaceOnUse"><path d="M0 .5h1m2 3h1m-3 3h1" stroke="#85603e" stroke-opacity=".16" stroke-width=".42"/></pattern>
<path id="flacon${s}" d="M23 136Q24 116 57 107L94 98Q101 96 103 87H157Q159 96 166 98L203 107Q236 116 237 136V350Q237 377 212 380H48Q23 377 23 350Z"/>
<clipPath id="flacon-clip${s}"><use href="#flacon${s}"/></clipPath>
</defs>
<path d="M90 78h80l-3 18q-37 11-74 0z" fill="url(#neck${s})" stroke="#745130"/>
<path d="M92 84h76m-74 9q36 7 72 0" fill="none" stroke="#fee6ac" stroke-opacity=".63"/>
<use href="#flacon${s}" fill="url(#glass${s})" stroke="#3a2119" stroke-opacity=".74" stroke-width="1.6"/>
<g clip-path="url(#flacon-clip${s})">
  <path d="M40 141Q56 137 80 139Q130 143 181 138Q207 136 220 141V343Q219 361 203 362H57Q41 361 40 343Z" fill="url(#liquid${s})"/>
  <path d="M42 141Q65 138 80 140Q130 144 181 139Q202 137 219 141" fill="none" stroke="#fff0c7" stroke-opacity=".64" stroke-width="1.5"/>
  <path d="M125 103q5 64 3 122t13 120" fill="none" stroke="#ffeece" stroke-opacity=".27" stroke-width="4"/>
  <path d="M43 124Q65 112 101 106L98 115Q69 121 52 130V344Q52 359 60 365L44 356Q37 349 37 331V142Q37 131 43 124Z" fill="url(#reflection${s})"/>
  <path d="M211 124Q224 131 225 144V345Q224 357 211 363L214 352V144Z" fill="#ffefcc" fill-opacity=".24"/>
  <path d="M25 349Q33 366 58 368H202Q227 366 236 348V382H25Z" fill="url(#glassBottom${s})"/>
  <path d="M33 359Q44 368 61 368h138q19 0 29-10M39 370q8 4 20 4h143q11 0 19-4" fill="none" stroke="#fff1d2" stroke-opacity=".58" stroke-width="1.3"/>
  <path d="M32 145v193m197-192v197M59 112l35-8m72 0 32 8" fill="none" stroke="#fff9e6" stroke-opacity=".59" stroke-width="1.5"/>
  <path d="M25 150v184m210-181v184" fill="none" stroke="#1e110e" stroke-opacity=".55" stroke-width="1.5"/>
  <path d="M68 149l28-2-30 194H54z" fill="#ffe6b6" opacity=".095"/>
</g>
<use href="#flacon${s}" fill="none" stroke="#fff0cf" stroke-opacity=".49" transform="translate(5 5) scale(.962 .978)"/>
<rect x="63" y="171" width="135" height="155" rx="3" fill="#32170c" opacity=".37"/>
<rect x="62" y="169" width="135" height="155" rx="3" fill="url(#paper${s})" stroke="url(#paperEdge${s})"/>
<rect x="63" y="170" width="133" height="153" rx="3" fill="url(#paper-fiber${s})"/>
<rect x="68" y="175" width="123" height="143" rx="1" fill="none" stroke="#a48963" stroke-opacity=".63" stroke-width=".6"/>
<g fill="#312418" text-anchor="middle">
  <path d="M130 190l3 6-3 6-3-6z" fill="none" stroke="#8d7150" stroke-width=".8"/>
  <text x="131" y="230" font-family="Georgia,serif" font-size="31" letter-spacing="3">NARA</text>
  <path d="M106 245h48" stroke="#9d8059" stroke-width=".65"/>
  <text x="130" y="265" font-family="Arial,sans-serif" font-size="10" letter-spacing="3">${label}</text>
  <text x="130" y="297" font-family="Arial,sans-serif" font-size="6" letter-spacing="1.15">PARFUM NUSANTARA</text>
  <text x="130" y="308" font-family="Arial,sans-serif" font-size="6" letter-spacing="1">50 ML</text>
</g>
<path d="M89 23q41-9 82 0v55q-41 9-82 0z" fill="url(#cap${s})" stroke="#211813"/>
<path d="M90 25q40 7 80 0v52q-40 9-80 0z" fill="url(#flutes${s})"/>
<ellipse cx="130" cy="23" rx="41" ry="7" fill="url(#capTop${s})" stroke="#756253" stroke-width=".85"/>
<path d="M91 75q39 8 78 0" fill="none" stroke="#c5a47c" stroke-opacity=".57"/>`;
