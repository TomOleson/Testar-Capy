(function(){
if(!document.getElementById('ta-styles')){
 const st=document.createElement('style');st.id='ta-styles';
 st.textContent=`
.ta-tail{transform-box:fill-box;transform-origin:8% 78%;animation:taTail 2.6s ease-in-out infinite}
.ta-tail-ok{transform-box:fill-box;transform-origin:8% 78%;animation:taTailOk .32s ease-in-out infinite}
.ta-rp-tail{transform-box:fill-box;transform-origin:6% 76%;animation:taRpTail 2.8s ease-in-out infinite}
.ta-rp-tail-ok{transform-box:fill-box;transform-origin:6% 76%;animation:taRpTailOk .3s ease-in-out infinite}
.ta-rp-body{transform-box:fill-box;transform-origin:50% 94%;animation:taRpBreathe 3.2s ease-in-out infinite}
.ta-rp-head{transform-box:fill-box;transform-origin:50% 91%;animation:taRpHead 4s ease-in-out infinite}
.ta-rp-ear-l{transform-box:fill-box;transform-origin:82% 84%;animation:avEarL 3.8s ease-in-out infinite}
.ta-rp-ear-r{transform-box:fill-box;transform-origin:18% 84%;animation:avEarR 3.8s ease-in-out infinite}
@keyframes taTail{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
@keyframes taTailOk{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(11deg)}}
@keyframes taRpTail{0%,100%{transform:rotate(-4.5deg)}50%{transform:rotate(5.5deg)}}
@keyframes taRpTailOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(12deg)}}
@keyframes taRpBreathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.026) translateY(-1px)}}
@keyframes taRpHead{0%,100%{transform:rotate(-1deg) translateY(0)}50%{transform:rotate(1.6deg) translateY(-1px)}}
.ta-test-row{margin-top:6px}
.ta-test-row button{font-size:16px;padding:10px 8px;min-height:44px;border:2px dashed rgba(47,143,131,.45)}
.ta-badge{font-size:11px;font-weight:600;background:rgba(0,0,0,.15);padding:1px 6px;border-radius:8px;margin-left:3px;vertical-align:middle}
`;
 document.head.appendChild(st);
}

let taUid=0;

function drawRedPandaTail(id,happy){
 const tp='M140 134 C156 132 169 124 179 109 C188 94 198 79 212 78 C227 77 235 91 230 107 C225 123 214 140 198 148 C181 157 159 158 139 149 Z';
 const cid='ctarp'+id;
 return `<g class='${happy?'ta-rp-tail-ok':'ta-rp-tail'}'>
  <defs><clipPath id='${cid}'><path d='${tp}'/></clipPath></defs>
  <path d='${tp}' fill='url(#rpta${id})'/>
  <g clip-path='url(#${cid})'>
   <path d='M149 126 Q156 143 153 161' stroke='#fff2de' stroke-width='8.5' fill='none' stroke-linecap='round'/>
   <path d='M162 114 Q173 136 178 160' stroke='#fff2de' stroke-width='9.5' fill='none' stroke-linecap='round'/>
   <path d='M177 100 Q194 118 208 145' stroke='#fff2de' stroke-width='10' fill='none' stroke-linecap='round'/>
   <path d='M189 90 Q209 103 228 122' stroke='#fff2de' stroke-width='9.5' fill='none' stroke-linecap='round'/>
   <ellipse cx='222' cy='78' rx='20' ry='13' transform='rotate(36 222 78)' fill='url(#rptip${id})'/>
   <path d='M170 120 Q188 91 210 83' stroke='#ffc499' stroke-width='3.6' fill='none' opacity='.38' stroke-linecap='round'/>
  </g>
  <path d='${tp}' fill='none' stroke='#b8491e' stroke-width='1.7' stroke-linejoin='round'/>
 </g>`;
}

function drawRedPanda(id,w,mood){
 const list=typeof ITEMS!=='undefined'&&Array.isArray(ITEMS)?ITEMS:[];
 const worn=(typeof S!=='undefined'&&S.worn&&typeof S.worn==='object')?S.worn:{};
 const it=k=>list.find(i=>i.id===worn[k]);
 const sk=it('skirt'),sh=it('shoes'),ha=it('hat'),rawAcc=it('acc');
 const hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null);
 const ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
 const pet=it('pet')||(rawAcc&&rawAcc.slot==='pet'?rawAcc:null);
 const an=typeof avAnim!=='undefined'?avAnim:'';
 const happy=mood==='ok'||an==='jump'||an==='pet',think=mood==='bad',avo=ha&&ha.id==='avocado';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192';
 const hasScarf=ac&&['scarf','blue_scarf','rainbow_scarf','royal_boa'].includes(ac.id);
 const fullRuff=!sk||sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt';

 const bodyPath='M94 88 C74 100 68 124 73 148 C77 165 96 170 120 170 C144 170 163 165 167 148 C172 124 166 100 146 88 Z';
 const headPath='M120 40 C143 40 161 50 164 68 C167 85 153 98 120 99 C87 98 73 85 76 68 C79 50 97 40 120 40 Z';
 const headRim='M93 96 C80 91 74 80 76 68 C79 50 97 40 120 40 C143 40 161 50 164 68 C166 80 160 91 147 96';
 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):(ac&&ac.id==='wing'?`<g class='av-wing'><path d='M82 110 Q32 70 46 118 Q32 142 78 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M158 110 Q208 70 194 118 Q208 142 162 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/></g>`:'');
 const sSleeve=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';
 const ED='#b8491e',CR='#fff8ee',CRS='#ebd0b3',EYE='#28140b';

 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='Röd panda'>`;
 s+=`<defs>
  <linearGradient id='rphg${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#fb9c61'/><stop offset='58%' stop-color='#ec6f39'/><stop offset='100%' stop-color='#d35425'/></linearGradient>
  <linearGradient id='rpbg${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#f27d43'/><stop offset='65%' stop-color='#df612d'/><stop offset='100%' stop-color='#c84f21'/></linearGradient>
  <linearGradient id='rpbl${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#73402a'/><stop offset='100%' stop-color='#4d2618'/></linearGradient>
  <linearGradient id='rpta${id}' x1='0%' y1='100%' x2='100%' y2='0%'><stop offset='0%' stop-color='#c95021'/><stop offset='55%' stop-color='#ee743c'/><stop offset='100%' stop-color='#f9965b'/></linearGradient>
  <linearGradient id='rptip${id}' x1='0%' y1='100%' x2='100%' y2='0%'><stop offset='0%' stop-color='#6e3824'/><stop offset='100%' stop-color='#4a2316'/></linearGradient>
  <linearGradient id='rpear${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#f4874b'/><stop offset='100%' stop-color='#d15324'/></linearGradient>
  <clipPath id='cltb${id}'><path d='${bodyPath}'/></clipPath>
  <clipPath id='clth${id}'><path d='${headPath}'/></clipPath>
 </defs>`;

 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+=`<ellipse cx='120' cy='175' rx='56' ry='8.5' fill='${bg?'rgba(15,23,42,.21)':'rgba(35,64,59,.15)'}'/>`;
 s+=`<ellipse cx='182' cy='169' rx='24' ry='5' fill='${bg?'rgba(15,23,42,.12)':'rgba(35,64,59,.09)'}'/>`;
 s+=sBack;
 s+=drawRedPandaTail(id,happy);

 if(sk&&(sk.id==='cape'||sk.id==='royal')){
  s+=`<path d='M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z' fill='${sk.col}'/>`;
  if(sk.id==='royal')s+=`<path d='M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z' fill='#fff'/><circle cx='90' cy='161' r='1.8' fill='#222'/><circle cx='120' cy='162' r='1.8' fill='#222'/><circle cx='150' cy='161' r='1.8' fill='#222'/>`;
 }

 s+=`<g class='ta-rp-body'>`;
 s+=`<path d='${bodyPath}' fill='url(#rpbg${id})' stroke='${ED}' stroke-width='1.7' stroke-linejoin='round'/>`;
 s+=`<ellipse cx='120' cy='144' rx='31' ry='23' fill='url(#rpbl${id})'/>`;
 s+=`<ellipse cx='120' cy='135' rx='18' ry='8.5' fill='#9b5f43' opacity='.22'/>`;

 if(fullRuff){
  s+=`<path d='M92 90 C88 99 89 109 96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114 C151 109 152 99 148 90 Z' fill='${CR}'/>`;
  s+=`<path d='M96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114' fill='none' stroke='${CRS}' stroke-width='1.8' stroke-linecap='round' opacity='.75'/>`;
 }else{
  s+=`<path d='M96 90 Q105 104 120 105 Q135 104 144 90 Z' fill='${CR}'/>`;
 }
 s+=`<ellipse cx='120' cy='99' rx='22' ry='6.2' fill='#d6a882' opacity='.32'/>`;

 if(typeof drawCapyOutfit==='function')s+=drawCapyOutfit(sk,`cltb${id}`);

 if(sh&&typeof drawShoeSide==='function'){
  s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
 }else{
  s+=`<g><ellipse cx='90' cy='163' rx='14.5' ry='8.5' fill='url(#rpbl${id})'/><ellipse cx='88' cy='160' rx='8.5' ry='3' fill='#8a5239' opacity='.28'/><circle cx='82.5' cy='165' r='3.6' fill='#4b2618'/><circle cx='90' cy='166.5' r='3.8' fill='#4b2618'/><circle cx='97.5' cy='165' r='3.5' fill='#4b2618'/><path d='M86.2 163.5 V167 M93.8 163.5 V167' stroke='#9b6247' stroke-width='1.2' stroke-linecap='round' opacity='.5'/></g>`;
  s+=`<g><ellipse cx='150' cy='163' rx='14.5' ry='8.5' fill='url(#rpbl${id})'/><ellipse cx='152' cy='160' rx='8.5' ry='3' fill='#8a5239' opacity='.28'/><circle cx='142.5' cy='165' r='3.5' fill='#4b2618'/><circle cx='150' cy='166.5' r='3.8' fill='#4b2618'/><circle cx='157.5' cy='165' r='3.6' fill='#4b2618'/><path d='M146.2 163.5 V167 M153.8 163.5 V167' stroke='#9b6247' stroke-width='1.2' stroke-linecap='round' opacity='.5'/></g>`;
 }

 s+=`<g ${happy?`transform='translate(0,-3) rotate(20 86 116)'`:''}><path d='M88 106 C71 111 63 125 69 137 C74 146 88 144 95 134 C99 127 98 117 94 111 Z' fill='url(#rpbg${id})'/><path d='M86 107 C71 112 63 125 69 137 C74 145 87 143 94 134' fill='none' stroke='${ED}' stroke-width='1.7' stroke-linecap='round'/>${sSleeve(84,112,13,16,32)}<ellipse cx='78' cy='133' rx='9.5' ry='8.2' transform='rotate(-22 78 133)' fill='url(#rpbl${id})'/><ellipse cx='76' cy='130' rx='4.5' ry='2.4' transform='rotate(-22 76 130)' fill='#8f563c' opacity='.32'/></g>`;

 if(hd&&typeof drawHeldItem==='function'){
  s+=drawHeldItem(hd,164,120,0.98,-20,0,happy);
  s+=`<g ${happy?`transform='translate(0,-3) rotate(-14 150 116)'`:''}><path d='M148 114 L161 119 Q168 122 165 130 Q162 136 153 135 L142 128 Z' fill='url(#rpbg${id})' stroke='${ED}' stroke-width='1.7' stroke-linejoin='round'/>${sSleeve(150,115,12,13,-68)}<ellipse cx='159' cy='128' rx='7.8' ry='7.2' fill='url(#rpbl${id})'/></g>`;
 }else{
  s+=`<g ${happy?`transform='translate(0,-3) rotate(-20 154 116)'`:''}><path d='M152 106 C169 111 177 125 171 137 C166 146 152 144 145 134 C141 127 142 117 146 111 Z' fill='url(#rpbg${id})'/><path d='M154 107 C169 112 177 125 171 137 C166 145 153 143 146 134' fill='none' stroke='${ED}' stroke-width='1.7' stroke-linecap='round'/>${sSleeve(156,112,13,16,-32)}<ellipse cx='162' cy='133' rx='9.5' ry='8.2' transform='rotate(22 162 133)' fill='url(#rpbl${id})'/><ellipse cx='164' cy='130' rx='4.5' ry='2.4' transform='rotate(22 164 130)' fill='#8f563c' opacity='.32'/></g>`;
 }
 s+=`</g>`;

 if(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf){
  s+=`<path d='M86 100 Q120 109 154 100' stroke='${sk.col}' stroke-width='7' fill='none' stroke-linecap='round'/>`;
  if(sk.id==='royal')s+=`<path d='M87 98 Q120 107 153 98' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
  s+=`<circle cx='120' cy='105' r='4.2' fill='#ffd166'/>`;
 }
 if(typeof drawNeckAcc==='function')s+=drawNeckAcc(ac,'C');

 s+=`<g class='${think?'av-head av-head-think':'ta-rp-head'}'>`;
 if(avo&&typeof drawAvocadoHoodBack==='function')s+=drawAvocadoHoodBack('C');

 s+=`<g class='ta-rp-ear-l'><path d='M74 60 C63 52 59 35 67 26 C75 18 90 22 103 42 L106 46 L81 66 Z' fill='${CR}' stroke='${ED}' stroke-width='1.7' stroke-linejoin='round'/><path d='M76 57 C68 50 65 37 71 30 C77 24 88 28 97 44 Z' fill='url(#rpear${id})'/><ellipse cx='82' cy='46' rx='7.5' ry='8.5' transform='rotate(-26 82 46)' fill='#f7a598' opacity='.58'/><path d='M72 44 Q82 42 86 49 Q78 49 74 52 Z' fill='${CR}' opacity='.92'/></g>`;
 s+=`<g class='ta-rp-ear-r'><path d='M166 60 C177 52 181 35 173 26 C165 18 150 22 137 42 L134 46 L159 66 Z' fill='${CR}' stroke='${ED}' stroke-width='1.7' stroke-linejoin='round'/><path d='M164 57 C172 50 175 37 169 30 C163 24 152 28 143 44 Z' fill='url(#rpear${id})'/><ellipse cx='158' cy='46' rx='7.5' ry='8.5' transform='rotate(26 158 46)' fill='#f7a598' opacity='.58'/><path d='M168 44 Q158 42 154 49 Q162 49 166 52 Z' fill='${CR}' opacity='.92'/></g>`;

 s+=`<ellipse cx='77' cy='81' rx='7' ry='5.5' fill='${CR}'/><ellipse cx='163' cy='81' rx='7' ry='5.5' fill='${CR}'/>`;
 s+=`<path d='M110 42 Q114 34 119 40 Q123 32 128 40 Q131 36 133 42 Z' fill='#fb9c61' stroke='${ED}' stroke-width='1.4' stroke-linejoin='round'/>`;

 s+=`<g clip-path='url(#clth${id})'>`;
 s+=`<path d='${headPath}' fill='url(#rphg${id})'/>`;
 s+=`<ellipse cx='120' cy='49' rx='26' ry='9' fill='#ffd1a1' opacity='.32'/>`;
 s+=`<ellipse cx='94' cy='83' rx='19' ry='14' fill='${CR}'/><ellipse cx='146' cy='83' rx='19' ry='14' fill='${CR}'/><ellipse cx='120' cy='85' rx='23' ry='15' fill='${CR}'/>`;
 s+=`<ellipse cx='96' cy='51.5' rx='7.6' ry='4.3' transform='rotate(-14 96 51.5)' fill='${CR}'/>`;
 s+=`<ellipse cx='144' cy='51.5' rx='7.6' ry='4.3' transform='rotate(14 144 51.5)' fill='${CR}'/>`;
 s+=`<path d='M86 94 Q120 101 154 94' fill='none' stroke='${CRS}' stroke-width='4' opacity='.42'/>`;
 s+=`</g>`;

 s+=`<path d='${headRim}' fill='none' stroke='${ED}' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/>`;
 s+=`<path d='M95 96.5 Q120 102 145 96.5' fill='none' stroke='#d8b899' stroke-width='1.5' stroke-linecap='round' opacity='.52'/>`;

 s+=`<ellipse cx='84' cy='78.5' rx='9' ry='5' fill='#ff8e8f' opacity='.26'/><ellipse cx='84' cy='78.5' rx='5.6' ry='3.2' fill='#ff8e8f' opacity='.44'/>`;
 s+=`<ellipse cx='156' cy='78.5' rx='9' ry='5' fill='#ff8e8f' opacity='.26'/><ellipse cx='156' cy='78.5' rx='5.6' ry='3.2' fill='#ff8e8f' opacity='.44'/>`;

 if(happy){
  s+=`<path d='M87.5 68 Q95.5 57.5 103.5 68' stroke='${EYE}' stroke-width='3.1' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M136.5 68 Q144.5 57.5 152.5 68' stroke='${EYE}' stroke-width='3.1' fill='none' stroke-linecap='round'/>`;
  s+=`<polygon class='av-spark' points='62,62 63.8,66 68,67.5 63.8,69 62,73 60.2,69 56,67.5 60.2,66' fill='#ffd166'/>`;
  s+=`<polygon class='av-spark' style='animation-delay:200ms' points='178,56 179.4,59 182.6,60 179.4,61 178,64 176.6,61 173.4,60 176.6,59' fill='#ff85ad'/>`;
 }else{
  s+=`<g class='av-eye'>`;
  s+=`<ellipse cx='95.5' cy='66.5' rx='7.8' ry='8.6' fill='${EYE}'/><path d='M89.8 70.5 Q95.5 75.5 101.2 70.5 Q95.5 71.8 89.8 70.5 Z' fill='#a4552d' opacity='.8'/><ellipse cx='95.5' cy='65' rx='4.4' ry='5' fill='#1a0b05'/><circle cx='98.2' cy='63' r='3' fill='#fff'/><circle cx='93.6' cy='69.2' r='1.4' fill='#fff'/><circle cx='92.8' cy='62.8' r='.8' fill='#fff' opacity='.8'/>`;
  s+=`<ellipse cx='144.5' cy='66.5' rx='7.8' ry='8.6' fill='${EYE}'/><path d='M138.8 70.5 Q144.5 75.5 150.2 70.5 Q144.5 71.8 138.8 70.5 Z' fill='#a4552d' opacity='.8'/><ellipse cx='144.5' cy='65' rx='4.4' ry='5' fill='#1a0b05'/><circle cx='147.2' cy='63' r='3' fill='#fff'/><circle cx='142.6' cy='69.2' r='1.4' fill='#fff'/><circle cx='141.8' cy='62.8' r='.8' fill='#fff' opacity='.8'/>`;
  s+=`</g>`;
 }

 s+=`<path d='M115.6 73.2 Q120 71 124.4 73.2 Q124 77.6 120 78.6 Q116 77.6 115.6 73.2 Z' fill='${EYE}'/><ellipse cx='118.4' cy='73.6' rx='1.6' ry='.9' fill='#fff' opacity='.72'/>`;
 s+=`<path d='M120 78.6 V81.2 M113.5 81.2 Q116.8 84.8 120 81.2 Q123.2 84.8 126.5 81.2' stroke='${EYE}' stroke-width='2' fill='none' stroke-linecap='round'/>`;
 if(happy)s+=`<path d='M116.5 82.8 Q120 88.6 123.5 82.8 Z' fill='#ff8298'/>`;

 if(avo&&typeof drawAvocadoHoodFront==='function')s+=drawAvocadoHoodFront('C');
 if(typeof drawHeadAcc==='function')s+=drawHeadAcc(ac,'C');
 if(typeof drawHat==='function')s+=drawHat(ha,120,42,'C');
 s+=`</g>`;
 if(pet&&typeof drawCompanion==='function')s+=drawCompanion(pet,36,152,1,happy);
 return s+'</svg>';
}

function drawRaccoon(id,w,mood){
 const list=typeof ITEMS!=='undefined'&&Array.isArray(ITEMS)?ITEMS:[];
 const worn=(typeof S!=='undefined'&&S.worn&&typeof S.worn==='object')?S.worn:{};
 const it=k=>list.find(i=>i.id===worn[k]);
 const sk=it('skirt'),sh=it('shoes'),ha=it('hat'),rawAcc=it('acc');
 const hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null);
 const ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
 const pet=it('pet')||(rawAcc&&rawAcc.slot==='pet'?rawAcc:null);
 const an=typeof avAnim!=='undefined'?avAnim:'';
 const happy=mood==='ok'||an==='jump'||an==='pet',think=mood==='bad',avo=ha&&ha.id==='avocado';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192';
 const hasScarf=ac&&['scarf','blue_scarf','rainbow_scarf','royal_boa'].includes(ac.id);
 const cBodyPath='M84 99 C67 113 65 140 75 156 C85 168 103 169 120 169 C137 169 155 168 165 156 C175 140 173 113 156 99 Z';
 const headPath='M78 72 C78 48 96 41 120 41 C144 41 162 48 162 72 C162 93 145 101 120 101 C95 101 78 93 78 72 Z';
 const F='#aab3c2',SH='#848ea1',ED='#656e80',DK='#505868',CR='#fffaf3',CRS='#e6dfd6',EYE='#1e222b';
 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):'';
 const sSleeve=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';
 const tp='M148 150 C178 164 215 152 224 121 C231 97 215 80 196 86 C181 91 176 107 169 121 C163 130 154 131 146 128 Z';
 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='Tvättbjörn'>`;
 s+=`<defs><clipPath id='cltb${id}'><path d='${cBodyPath}'/></clipPath><clipPath id='clth${id}'><path d='${headPath}'/></clipPath><clipPath id='ctat${id}'><path d='${tp}'/></clipPath></defs>`;
 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+=`<ellipse cx='120' cy='175' rx='54' ry='8' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>${sBack}`;
 s+=`<g class='${happy?'ta-tail-ok':'ta-tail'}'><path d='${tp}' fill='${F}'/><g clip-path='url(#ctat${id})'><path d='M164 120 Q174 141 167 162' stroke='${DK}' stroke-width='9.5' fill='none' stroke-linecap='round'/><path d='M177 104 Q188 128 184 156' stroke='${DK}' stroke-width='10' fill='none' stroke-linecap='round'/><path d='M191 90 Q204 114 202 144' stroke='${DK}' stroke-width='9.5' fill='none' stroke-linecap='round'/><path d='M200 76 C220 74 238 92 234 116 C220 112 208 101 200 89 Z' fill='${DK}'/></g><path d='${tp}' fill='none' stroke='${ED}' stroke-width='1.8'/></g>`;
 s+=`<g class='av-body'><path d='${cBodyPath}' fill='${F}' stroke='${ED}' stroke-width='1.7'/><path d='M68 130 C70 156 88 169 120 169 C152 169 170 156 172 130 C166 150 146 160 120 160 C94 160 74 150 68 130 Z' fill='${SH}' opacity='.45'/><ellipse cx='120' cy='142' rx='30' ry='22' fill='${CR}' opacity='.9'/>`;
 if(typeof drawCapyOutfit==='function')s+=drawCapyOutfit(sk,`cltb${id}`);
 if(sh&&typeof drawShoeSide==='function')s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
 else s+=`<ellipse cx='90' cy='162' rx='13.5' ry='8.5' fill='${DK}'/><ellipse cx='150' cy='162' rx='13.5' ry='8.5' fill='${DK}'/>`;
 s+=`<g ${happy?`transform='translate(0,-3) rotate(12 88 122)'`:''}><path d='M84 114 C69 117 65 129 73 137 C80 144 92 141 96 132 C100 124 95 114 84 114 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(85,114,13,16,30)}<ellipse cx='77' cy='131' rx='8.5' ry='7.5' fill='${DK}'/></g>`;
 if(hd&&typeof drawHeldItem==='function'){s+=drawHeldItem(hd,164,120,0.98,-20,0,happy)+`<g ${happy?`transform='translate(0,-3) rotate(-10 148 122)'`:''}><path d='M146 116 L160 120 Q166 122 164 129 Q162 135 154 134 L141 130 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(149,117,12,13,-68)}<ellipse cx='158' cy='127' rx='7.5' ry='7' fill='${DK}'/></g>`;}
 else s+=`<g ${happy?`transform='translate(0,-3) rotate(-12 152 122)'`:''}><path d='M156 114 C171 117 175 129 167 137 C160 144 148 141 144 132 C140 124 145 114 156 114 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(155,114,13,16,-30)}<ellipse cx='163' cy='131' rx='8.5' ry='7.5' fill='${DK}'/></g>`;
 s+=`</g>`;
 if(typeof drawNeckAcc==='function')s+=drawNeckAcc(ac,'C');
 s+=`<g class='av-head${think?' av-head-think':''}'>`;
 if(avo&&typeof drawAvocadoHoodBack==='function')s+=drawAvocadoHoodBack('C');
 s+=`<g class='av-ear-l'><path d='M78 58 C67 45 69 27 79 26 C89 25 100 35 104 48 Z' fill='${DK}' stroke='#3e4554' stroke-width='1.6'/><path d='M81 55 C73 45 74 33 80 31 C87 30 95 37 98 47 Z' fill='${CR}'/><ellipse cx='86' cy='46' rx='6.2' ry='7.5' transform='rotate(-22 86 46)' fill='#f7b2be' opacity='.85'/></g><g class='av-ear-r'><path d='M162 58 C173 45 171 27 161 26 C151 25 140 35 136 48 Z' fill='${DK}' stroke='#3e4554' stroke-width='1.6'/><path d='M159 55 C167 45 166 33 160 31 C153 30 145 37 142 47 Z' fill='${CR}'/><ellipse cx='154' cy='46' rx='6.2' ry='7.5' transform='rotate(22 154 46)' fill='#f7b2be' opacity='.85'/></g>`;
 s+=`<g clip-path='url(#clth${id})'><path d='${headPath}' fill='${F}'/><ellipse cx='96' cy='66' rx='19' ry='13.5' fill='${DK}'/><ellipse cx='144' cy='66' rx='19' ry='13.5' fill='${DK}'/><rect x='108' y='62.5' width='24' height='10' rx='5' fill='${DK}'/><ellipse cx='92' cy='87' rx='18' ry='11.5' fill='${CR}'/><ellipse cx='148' cy='87' rx='18' ry='11.5' fill='${CR}'/><ellipse cx='120' cy='87' rx='20' ry='13.5' fill='${CR}'/><path d='M95 97 Q120 103 145 97' stroke='${CRS}' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.85'/></g><path d='${headPath}' fill='none' stroke='${ED}' stroke-width='1.8'/>`;
 s+=happy?`<path d='M88 67 Q96 57.5 104 67' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M136 67 Q144 57.5 152 67' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='96' cy='65.5' rx='8.2' ry='8.6' fill='#fffdf9'/><ellipse cx='96' cy='65.5' rx='6.4' ry='7.4' fill='${EYE}'/><circle cx='98' cy='62.5' r='2.8' fill='#fff'/><ellipse cx='144' cy='65.5' rx='8.2' ry='8.6' fill='#fffdf9'/><ellipse cx='144' cy='65.5' rx='6.4' ry='7.4' fill='${EYE}'/><circle cx='146' cy='62.5' r='2.8' fill='#fff'/></g>`;
 s+=`<ellipse cx='85' cy='81' rx='6.6' ry='4' fill='#ff9aae' opacity='.78'/><ellipse cx='155' cy='81' rx='6.6' ry='4' fill='#ff9aae' opacity='.78'/><ellipse cx='120' cy='74.8' rx='4.4' ry='3.1' fill='${EYE}'/><path d='M120 77.8 V80.6 M113.5 80.6 Q116.8 84 120 80.6 Q123.2 84 126.5 80.6' stroke='${EYE}' stroke-width='2' fill='none' stroke-linecap='round'/>`;
 if(avo&&typeof drawAvocadoHoodFront==='function')s+=drawAvocadoHoodFront('C');
 if(typeof drawHeadAcc==='function')s+=drawHeadAcc(ac,'C');
 if(typeof drawHat==='function')s+=drawHat(ha,120,42,'C');
 s+=`</g>`;
 if(pet&&typeof drawCompanion==='function')s+=drawCompanion(pet,36,152,1,happy);
 return s+'</svg>';
}

const _origAvSvg=window.avSvg;
if(typeof _origAvSvg==='function'){
 window.avSvg=function(w=240,mood=''){
  if(typeof migratePetSlot==='function')migratePetSlot();
  if(typeof S!=='undefined'){
   if(S.av==='panda')return drawRedPanda(++taUid,w,mood);
   if(S.av==='raccoon')return drawRaccoon(++taUid,w,mood);
  }
  return _origAvSvg(w,mood);
 };
}

function updateActiveTestBtns(row){
 const cur=typeof S!=='undefined'?S.av:'';
 row.querySelectorAll('button[data-ta]').forEach(b=>{
  const on=b.getAttribute('data-ta')===cur;
  b.style.background=on?'var(--pink)':'';
  b.style.color=on?'#fff':'';
 });
}
function injectTestAvRow(){
 const old=document.getElementById('ta-test-row');
 if(typeof view!=='undefined'&&view!=='home'){if(old)old.remove();return;}
 const avBtn=document.querySelector('button[onclick*="setAv("]');
 if(!avBtn||!avBtn.parentElement)return;
 const baseRow=avBtn.parentElement;
 if(old&&old.previousElementSibling===baseRow){updateActiveTestBtns(old);return;}
 if(old)old.remove();
 const row=document.createElement('div');row.id='ta-test-row';row.className='row ta-test-row';
 row.innerHTML=`<button type="button" data-ta="panda" onclick="setAv('panda')">🐼 Röd panda <span class="ta-badge">test</span></button><button type="button" data-ta="raccoon" onclick="setAv('raccoon')">🦝 Tvättbjörn <span class="ta-badge">test</span></button>`;
 baseRow.insertAdjacentElement('afterend',row);
 updateActiveTestBtns(row);
}

const _origRender=window.render;
if(typeof _origRender==='function'){
 window.render=function(){_origRender();injectTestAvRow();};
}
})();