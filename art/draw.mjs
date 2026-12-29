// Draws the three-hare barn star. Run: node art/draw.mjs  (writes public/ and src/assets files)
import fs from 'node:fs';
const RED='#b3202c', DEEP='#8c1420', MUST='#f2b01e', WHITE='#ffffff', INK='#1d1a1f', GREEN='#1f5a4a';
// One hare, upright, running right. Its ears are drawn separately because the three share them.
const hare=`
  <path class="b" d="M30 70 C41 71 52 78 57 87 C59 92 55 96 48 97 C41 98 34 99 28 103
    C38 108 52 113 68 118 C80 122 90 123 92 128 C93 133 86 134 78 133 C60 131 40 127 22 124
    C30 131 42 138 53 143 C61 147 63 152 58 154 C52 156 43 152 34 147 C20 139 8 131 -4 127
    C-20 125 -34 122 -46 120 C-50 130 -62 136 -76 137 C-94 138 -110 137 -122 131 C-132 126 -134 119 -127 117
    C-120 115 -112 121 -100 121 C-95 121 -92 119 -92 116 C-104 110 -112 98 -112 86
    C-119 87 -127 82 -127 75 C-127 68 -118 65 -110 69 C-104 58 -90 50 -73 50 C-50 50 -34 60 -18 66 C-10 69 -2 70 6 69
    C12 65 22 67 30 70 Z"/>
  <circle cx="35" cy="81" r="3.6" fill="${INK}"/>
  <path d="M-72 66 C-90 66 -99 80 -94 93 C-88 105 -70 106 -62 96" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M-42 98 c-9 -8 -12 -17 -5 -20 c4 -1.500 6 1 7 4 c1 -3 4 -5 8 -3 c6 4 1 12 -10 19 Z" fill="${RED}"/>
  <circle cx="-14" cy="88" r="2.600" fill="${RED}"/><circle cx="-14" cy="99" r="2.600" fill="${RED}"/><circle cx="-5" cy="93.500" r="2.600" fill="${RED}"/>`;
// ear along one side of the triangle between two heads
const ear=`<path class="b" d="M14 70 C24 44 48 2 62 -26 C67 -36 60 -42 52 -36 C30 -18 6 30 2 66 Z"/><path d="M15 56 C24 34 40 6 52 -18 C34 4 20 32 15 56 Z" fill="${RED}"/>`;
const rot=(s,n,o=0)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${o+i*360/n})">${s}</g>`).join('');
const petal=(r1,r2,w,f)=>`<path d="M0 ${-r1} C${w} ${-(r1+(r2-r1)*.35)} ${w} ${-(r1+(r2-r1)*.7)} 0 ${-r2} C${-w} ${-(r1+(r2-r1)*.7)} ${-w} ${-(r1+(r2-r1)*.35)} 0 ${-r1}Z" fill="${f}"/>`;
const tulip=`<path d="M0 -176 C-13 -183 -15 -199 -9 -208 C-6 -203 -4 -202 0 -211 C4 -202 6 -203 9 -208 C15 -199 13 -183 0 -176Z" fill="${RED}"/>`;
const star=`
  <circle r="240" fill="${MUST}"/>
  ${rot(`<circle cy="-240" r="15.700" fill="${MUST}"/>`,48)}
  <circle r="228" fill="${WHITE}"/>
  <circle r="222" fill="none" stroke="${GREEN}" stroke-width="3"/>
  ${rot(tulip,12)}
  ${rot(`<path d="M0 -180 L0 -168" stroke="${GREEN}" stroke-width="4"/><path d="M0 -178 C-10 -176 -16 -182 -20 -190 C-10 -190 -3 -187 0 -178Z M0 -178 C10 -176 16 -182 20 -190 C10 -190 3 -187 0 -178Z" fill="${GREEN}"/>`,12)}
  ${rot(`<circle cy="-206" r="5" fill="${MUST}"/><circle cy="-192" r="3" fill="${INK}"/>`,12,15)}
  <circle r="170" fill="${GREEN}"/>
  <circle r="164" fill="none" stroke="${MUST}" stroke-width="2.500"/>
  ${rot(`<circle cy="-157" r="2.400" fill="${MUST}"/>`,36)}
  <g transform="scale(.885)">${rot(ear,3)}${rot(hare,3)}</g>
  ${rot(petal(0,21,7,MUST),6)}<circle r="4.500" fill="${RED}"/>`;
const css=`<style>.b{fill:${WHITE}}</style>`;
export const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-258 -258 516 516" role="img" aria-label="A round barn star with three running hares that share three ears">${css}${star}</svg>`;
const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-172 -172 344 344">${css}<circle r="172" fill="${GREEN}"/><g transform="scale(.93)">${rot(ear,3)}${rot(hare,3)}</g></svg>`;
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/barn-star.svg',svg); fs.writeFileSync('public/favicon.svg',mark);
