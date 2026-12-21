(function(){
if(!document.getElementById('ta-styles')){
 const st=document.createElement('style');st.id='ta-styles';
 st.textContent=`
.ta-tail{transform-box:fill-box;transform-origin:8% 78%;animation:taTail 2.6s ease-in-out infinite}
.ta-tail-ok{transform-box:fill-box;transform-origin:8% 78%;animation:taTailOk .32s ease-in-out infinite}
@keyframes taTail{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
@keyframes taTailOk{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(11deg)}}
.ta-test-row{margin-top:6px}
.ta-test-row button{font-size:16px;padding:10px 8px;min-height:44px;border:2px dashed rgba(47,143,131,.45)}
.ta-badge{font-size:11px;font-weight:600;background:rgba(0,0,0,.15);padding:1px 6px;border-radius:8px;margin-left:3px;vertical-align:middle}
`;
 document.head.appendChild(st);
}

let taUid=0;
function drawFluffyTail(id,rp,happy){
 const tp='M148 148 C176 158 208 148 219 124 C227 105 215 90 198 92 C184 94 179 109 172 121 C166 130 156 131 146 128 Z';
 const base=rp?'#d96236':'#9098a3',ring=rp?'#f4d6b0':'#333942',tip=rp?'#4a2318':'#333942',hi=rp?'#ec814e':'#b1b8c2',ed=rp?'#9c391b':'#555d69';
 const cid='cta'+id;
 return `<g class='${happy?'ta-tail-ok':'ta-tail'}'><defs><clipPath id='${cid}'><path d='${tp}'/></clipPath></defs><path d='${tp}' fill='${base}'/><g clip-path='url(#${cid})'><path d='M168 118 Q176 138 171 158' stroke='${ring}' stroke-width='9' fill='none' stroke-linecap='round'/><path d='M181 102 Q191 126 189 152' stroke='${ring}' stroke-width='9.5' fill='none' stroke-linecap='round'/><path d='M194 88 Q208 112 206 140' stroke='${ring}' stroke-width='9.5' fill='none' stroke-linecap='round'/><circle cx='212' cy='96' r='13.5' fill='${tip}'/><path d='M190 98 Q210 96 213 116' stroke='${hi}' stroke-width='2.6' fill='none' opacity='.42' stroke-linecap='round'/></g><path d='${tp}' fill='none' stroke='${ed}' stroke-width='1.8'/></g>`;
}

function drawExtraAv(kind,w=240,mood=''){
 if(typeof migratePetSlot==='function')migratePetSlot();
 const rp=kind==='panda',id=++taUid;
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
 const cBodyPath='M85 96 C70 112 66 138 74 155 C82 166 102 168 120 168 C138 168 158 166 166 155 C174 138 170 112 155 96 Z';
 const headPath='M86 58 C86 44 102 42 120 42 C138 42 154 44 154 58 C162 66 170 74 166 84 C162 94 144 100 120 100 C96 100 78 94 74 84 C70 74 78 66 86 58 Z';

 const F=rp?'#d96236':'#9098a3',SH=rp?'#ad4320':'#6b737f',DK=rp?'#4a2318':'#333942';
 const CR=rp?'#fff5e6':'#f4f6f8',CRS=rp?'#efd9be':'#dce1e8',EYE=rp?'#23130d':'#1d2026';

 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):(ac&&ac.id==='wing'?`<g class='av-wing'><path d='M82 110 Q32 70 46 118 Q32 142 78 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M158 110 Q208 70 194 118 Q208 142 162 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/></g>`:'');
 const sSleeve=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';

 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='${rp?'Röd panda':'Tvättbjörn'}'>`;
 s+=`<defs><clipPath id='clt${id}'><path d='${cBodyPath}'/></clipPath></defs>`;
 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+=`<ellipse cx='120' cy='175' rx='54' ry='8' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>`;
 s+=sBack;
 s+=drawFluffyTail(id,rp,happy);

 if(sk&&(sk.id==='cape'||sk.id==='royal')){
  s+=`<path d='M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z' fill='${sk.col}'/>`;
  if(sk.id==='royal')s+=`<path d='M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z' fill='#fff'/><circle cx='90' cy='161' r='1.8' fill='#222'/><circle cx='120' cy='162' r='1.8' fill='#222'/><circle cx='150' cy='161' r='1.8' fill='#222'/>`;
 }

 s+=`<g class='av-body'><path d='${cBodyPath}' fill='${F}'/>`;
 s+=`<path d='M68 128 C70 156 88 168 120 168 C152 168 170 156 172 128 C166 150 146 160 120 160 C94 160 74 150 68 128 Z' fill='${SH}' opacity='.55'/>`;
 if(rp)s+=`<ellipse cx='120' cy='143' rx='31' ry='22' fill='${DK}' opacity='.9'/><path d='M104 99 Q120 116 136 99 Q128 120 120 117 Q112 120 104 99 Z' fill='${CR}'/>`;
 else s+=`<ellipse cx='120' cy='141' rx='30' ry='21' fill='${CR}' opacity='.82'/>`;
 if(typeof drawCapyOutfit==='function')s+=drawCapyOutfit(sk,`clt${id}`);

 if(sh&&typeof drawShoeSide==='function'){
  s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
 }else{
  s+=`<ellipse cx='88' cy='161' rx='13' ry='9.5' fill='${DK}'/><path d='M84 156 V163 M88 155 V163 M92 156 V163' stroke='#000' stroke-width='1.4' stroke-linecap='round' opacity='.42'/>`;
  s+=`<ellipse cx='152' cy='161' rx='13' ry='9.5' fill='${DK}'/><path d='M148 156 V163 M152 155 V163 M156 156 V163' stroke='#000' stroke-width='1.4' stroke-linecap='round' opacity='.42'/>`;
 }

 s+=`<g ${happy?`transform='translate(0,-4) rotate(-10 88 124)'`:''}><path d='M82 114 Q74 128 84 139 Q94 146 104 141 Q109 136 105 129 Q98 123 92 114 Z' fill='${F}'/><path d='M82 114 Q74 128 84 139 Q93 145 103 141' fill='none' stroke='${SH}' stroke-width='2.1' stroke-linecap='round'/>${sSleeve(87,114,14,18,-28)}<path d='M95 130 Q105 128 107 135 Q107 142 98 143 Q92 142 93 135 Z' fill='${DK}'/></g>`;

 if(hd&&typeof drawHeldItem==='function'){
  s+=drawHeldItem(hd,164,120,0.98,-20,0,happy);
  s+=`<g ${happy?`transform='translate(0,-3) rotate(8 148 124)'`:''}><path d='M146 116 L160 120 Q166 122 164 129 Q162 135 154 134 L141 130 Z' fill='${F}'/>${sSleeve(144,117,12,13,-78)}<path d='M155 120 Q165 121 164 128 Q163 134 154 134 Q151 127 155 120 Z' fill='${DK}'/></g>`;
 }else{
  s+=`<g ${happy?`transform='translate(0,-4) rotate(10 152 124)'`:''}><path d='M158 114 Q166 128 156 139 Q146 146 136 141 Q131 136 135 129 Q142 123 148 114 Z' fill='${F}'/><path d='M158 114 Q166 128 156 139 Q147 145 137 141' fill='none' stroke='${SH}' stroke-width='2.1' stroke-linecap='round'/>${sSleeve(153,114,14,18,28)}<path d='M145 130 Q135 128 133 135 Q133 142 142 143 Q148 142 147 135 Z' fill='${DK}'/></g>`;
 }
 s+=`</g>`;

 if(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf){
  s+=`<path d='M86 100 Q120 109 154 100' stroke='${sk.col}' stroke-width='7' fill='none' stroke-linecap='round'/>`;
  if(sk.id==='royal')s+=`<path d='M87 98 Q120 107 153 98' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
  s+=`<circle cx='120' cy='105' r='4.2' fill='#ffd166'/>`;
 }
 if(typeof drawNeckAcc==='function')s+=drawNeckAcc(ac,'C');

 s+=`<g class='av-head${think?' av-head-think':''}'>`;
 if(avo&&typeof drawAvocadoHoodBack==='function')s+=drawAvocadoHoodBack('C');
 if(rp){
  s+=`<g class='av-ear-l'><path d='M78 58 Q62 32 70 25 Q80 20 102 44 Z' fill='${F}' stroke='${SH}' stroke-width='1.6' stroke-linejoin='round'/><path d='M81 55 Q70 36 74 31 Q81 28 96 44 Z' fill='${CR}'/></g><g class='av-ear-r'><path d='M162 58 Q178 32 170 25 Q160 20 138 44 Z' fill='${F}' stroke='${SH}' stroke-width='1.6' stroke-linejoin='round'/><path d='M159 55 Q170 36 166 31 Q159 28 144 44 Z' fill='${CR}'/></g>`;
  s+=`<path d='M78 72 L67 76 L75 82 L70 88 L85 90 Z' fill='${CR}'/><path d='M162 72 L173 76 L165 82 L170 88 L155 90 Z' fill='${CR}'/><path d='${headPath}' fill='${F}'/><path d='M115 42 L118 37 L121 41 L124 37 L125 42' fill='${F}'/>`;
  s+=`<ellipse cx='87' cy='81' rx='17' ry='12' fill='${CR}'/><ellipse cx='153' cy='81' rx='17' ry='12' fill='${CR}'/><ellipse cx='120' cy='82' rx='22' ry='14' fill='${CR}'/>`;
  s+=`<path d='M94 97 Q120 104 146 97' stroke='${CRS}' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.8'/>`;
  s+=`<path d='M90 72 Q96 81 96 93 Q89 89 84 78 Z' fill='${SH}' opacity='.88'/><path d='M150 72 Q144 81 144 93 Q151 89 156 78 Z' fill='${SH}' opacity='.88'/>`;
  s+=`<ellipse cx='95' cy='53.5' rx='7.5' ry='4.3' transform='rotate(-10 95 53.5)' fill='${CR}'/><ellipse cx='145' cy='53.5' rx='7.5' ry='4.3' transform='rotate(10 145 53.5)' fill='${CR}'/>`;
  s+=happy?`<path d='M88 68 Q94 60 100 68' stroke='${EYE}' stroke-width='2.7' fill='none' stroke-linecap='round'/><path d='M140 68 Q146 60 152 68' stroke='${EYE}' stroke-width='2.7' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='94' cy='67' rx='5.8' ry='6.8' fill='${EYE}'/><circle cx='95.8' cy='64.5' r='2.2' fill='#fff'/><circle cx='93' cy='69' r='.9' fill='#fff'/><ellipse cx='146' cy='67' rx='5.8' ry='6.8' fill='${EYE}'/><circle cx='147.8' cy='64.5' r='2.2' fill='#fff'/><circle cx='145' cy='69' r='.9' fill='#fff'/></g>`;
  s+=`<ellipse cx='83' cy='79' rx='6.2' ry='3.6' fill='#f59288' opacity='.72'/><ellipse cx='157' cy='79' rx='6.2' ry='3.6' fill='#f59288' opacity='.72'/>`;
 }else{
  s+=`<g class='av-ear-l'><path d='M79 58 Q66 33 74 27 Q84 22 102 44 Z' fill='${DK}' stroke='#232830' stroke-width='1.5' stroke-linejoin='round'/><path d='M82 55 Q72 37 77 32 Q84 29 97 44 Z' fill='${CR}'/></g><g class='av-ear-r'><path d='M161 58 Q174 33 166 27 Q156 22 138 44 Z' fill='${DK}' stroke='#232830' stroke-width='1.5' stroke-linejoin='round'/><path d='M158 55 Q168 37 163 32 Q156 29 143 44 Z' fill='${CR}'/></g>`;
  s+=`<path d='M78 70 L66 74 L74 80 L68 86 L84 90 Z' fill='${CR}'/><path d='M162 70 L174 74 L166 80 L172 86 L156 90 Z' fill='${CR}'/><path d='${headPath}' fill='${F}'/><path d='M115 42 L118 37 L121 41 L124 37 L125 42' fill='${F}'/><path d='M116 42 L120 68 L124 42 Z' fill='${DK}' opacity='.78'/>`;
  s+=`<path d='M76 66 Q79 54 99 57 Q112 60 112 69 Q110 77 92 78 Q76 76 76 66 Z' fill='${DK}'/><path d='M164 66 Q161 54 141 57 Q128 60 128 69 Q130 77 148 78 Q164 76 164 66 Z' fill='${DK}'/>`;
  s+=`<path d='M84 53.5 Q94 48.5 104 52.5' stroke='${CR}' stroke-width='3.6' fill='none' stroke-linecap='round'/><path d='M156 53.5 Q146 48.5 136 52.5' stroke='${CR}' stroke-width='3.6' fill='none' stroke-linecap='round'/>`;
  s+=`<ellipse cx='87' cy='83' rx='14' ry='9.5' fill='${CR}'/><ellipse cx='153' cy='83' rx='14' ry='9.5' fill='${CR}'/><ellipse cx='120' cy='83' rx='21' ry='13' fill='${CR}'/>`;
  s+=`<path d='M94 97 Q120 104 146 97' stroke='${CRS}' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.85'/>`;
  s+=happy?`<path d='M87 69 Q94 60 101 69' stroke='#fff' stroke-width='2.9' fill='none' stroke-linecap='round'/><path d='M139 69 Q146 60 153 69' stroke='#fff' stroke-width='2.9' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='94' cy='67' rx='6.8' ry='7.4' fill='#f8fafc'/><ellipse cx='94.5' cy='67' rx='5' ry='5.8' fill='${EYE}'/><circle cx='96.3' cy='64.5' r='2.1' fill='#fff'/><circle cx='93' cy='69' r='.9' fill='#fff'/><ellipse cx='146' cy='67' rx='6.8' ry='7.4' fill='#f8fafc'/><ellipse cx='145.5' cy='67' rx='5' ry='5.8' fill='${EYE}'/><circle cx='147.3' cy='64.5' r='2.1' fill='#fff'/><circle cx='144' cy='69' r='.9' fill='#fff'/></g>`;
  s+=`<ellipse cx='84' cy='83' rx='5.8' ry='3.4' fill='#f59aa0' opacity='.7'/><ellipse cx='156' cy='83' rx='5.8' ry='3.4' fill='#f59aa0' opacity='.7'/>`;
 }
 s+=`<path d='M114 73.5 Q120 71.5 126 73.5 Q125 79 120 80 Q115 79 114 73.5 Z' fill='${EYE}'/><circle cx='118.2' cy='74.8' r='1.3' fill='#fff' opacity='.7'/>`;
 s+=`<path d='M120 80 V84 M112 83.5 Q116 88.5 120 84 Q124 88.5 128 83.5' stroke='${EYE}' stroke-width='2.1' fill='none' stroke-linecap='round'/>`;
 if(happy)s+=`<path d='M116.5 86 Q120 92 123.5 86 Z' fill='#f47280'/>`;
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
  if(typeof S!=='undefined'&&(S.av==='panda'||S.av==='raccoon'))return drawExtraAv(S.av,w,mood);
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