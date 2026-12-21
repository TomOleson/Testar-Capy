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
 const tp='M148 150 C178 164 215 152 224 121 C231 97 215 80 196 86 C181 91 176 107 169 121 C163 130 154 131 146 128 Z';
 const base=rp?'#ee7a44':'#aab3c2',ring=rp?'#fce2c2':'#505868',tip=rp?'#6b3824':'#505868',hi=rp?'#fba97e':'#cbd3e0',ed=rp?'#c85426':'#656e80';
 const cid='ctat'+id;
 return `<g class='${happy?'ta-tail-ok':'ta-tail'}'><defs><clipPath id='${cid}'><path d='${tp}'/></clipPath></defs><path d='${tp}' fill='${base}'/><g clip-path='url(#${cid})'><path d='M164 120 Q174 141 167 162' stroke='${ring}' stroke-width='9.5' fill='none' stroke-linecap='round'/><path d='M177 104 Q188 128 184 156' stroke='${ring}' stroke-width='10' fill='none' stroke-linecap='round'/><path d='M191 90 Q204 114 202 144' stroke='${ring}' stroke-width='9.5' fill='none' stroke-linecap='round'/><path d='M200 76 C220 74 238 92 234 116 C220 112 208 101 200 89 Z' fill='${tip}'/><path d='M185 100 Q206 90 217 109' stroke='${hi}' stroke-width='3' fill='none' opacity='.45' stroke-linecap='round'/></g><path d='${tp}' fill='none' stroke='${ed}' stroke-width='1.8'/></g>`;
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
 const cBodyPath='M84 99 C67 113 65 140 75 156 C85 168 103 169 120 169 C137 169 155 168 165 156 C175 140 173 113 156 99 Z';
 const headPath='M78 72 C78 48 96 41 120 41 C144 41 162 48 162 72 C162 93 145 101 120 101 C95 101 78 93 78 72 Z';

 const F=rp?'#ee7a44':'#aab3c2',SH=rp?'#d4602e':'#848ea1',ED=rp?'#c85426':'#656e80';
 const DK=rp?'#6b3824':'#505868',CR=rp?'#fff7ec':'#fffaf3',CRS=rp?'#edd7bf':'#e6dfd6',EYE=rp?'#26140e':'#1e222b';

 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):(ac&&ac.id==='wing'?`<g class='av-wing'><path d='M82 110 Q32 70 46 118 Q32 142 78 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M158 110 Q208 70 194 118 Q208 142 162 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/></g>`:'');
 const sSleeve=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';

 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='${rp?'Röd panda':'Tvättbjörn'}'>`;
 s+=`<defs><clipPath id='cltb${id}'><path d='${cBodyPath}'/></clipPath><clipPath id='clth${id}'><path d='${headPath}'/></clipPath></defs>`;
 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+=`<ellipse cx='120' cy='175' rx='54' ry='8' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>`;
 s+=sBack;
 s+=drawFluffyTail(id,rp,happy);

 if(sk&&(sk.id==='cape'||sk.id==='royal')){
  s+=`<path d='M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z' fill='${sk.col}'/>`;
  if(sk.id==='royal')s+=`<path d='M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z' fill='#fff'/><circle cx='90' cy='161' r='1.8' fill='#222'/><circle cx='120' cy='162' r='1.8' fill='#222'/><circle cx='150' cy='161' r='1.8' fill='#222'/>`;
 }

 s+=`<g class='av-body'><path d='${cBodyPath}' fill='${F}' stroke='${ED}' stroke-width='1.7'/>`;
 s+=`<path d='M68 130 C70 156 88 169 120 169 C152 169 170 156 172 130 C166 150 146 160 120 160 C94 160 74 150 68 130 Z' fill='${SH}' opacity='.45'/>`;
 if(rp)s+=`<ellipse cx='120' cy='144' rx='31' ry='22' fill='${DK}' opacity='.92'/><path d='M104 99 Q120 118 136 99 Q129 119 120 117 Q111 119 104 99 Z' fill='${CR}'/>`;
 else s+=`<ellipse cx='120' cy='142' rx='30' ry='22' fill='${CR}' opacity='.9'/>`;
 if(typeof drawCapyOutfit==='function')s+=drawCapyOutfit(sk,`cltb${id}`);

 if(sh&&typeof drawShoeSide==='function'){
  s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
 }else{
  s+=`<ellipse cx='90' cy='162' rx='13.5' ry='8.5' fill='${DK}'/><path d='M85 159 V165 M90 158 V165 M95 159 V165' stroke='#000' stroke-width='1.4' stroke-linecap='round' opacity='.28'/>`;
  s+=`<ellipse cx='150' cy='162' rx='13.5' ry='8.5' fill='${DK}'/><path d='M145 159 V165 M150 158 V165 M155 159 V165' stroke='#000' stroke-width='1.4' stroke-linecap='round' opacity='.28'/>`;
 }

 s+=`<g ${happy?`transform='translate(0,-3) rotate(12 88 122)'`:''}><path d='M84 114 C69 117 65 129 73 137 C80 144 92 141 96 132 C100 124 95 114 84 114 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(85,114,13,16,30)}<ellipse cx='77' cy='131' rx='8.5' ry='7.5' fill='${DK}'/></g>`;

 if(hd&&typeof drawHeldItem==='function'){
  s+=drawHeldItem(hd,164,120,0.98,-20,0,happy);
  s+=`<g ${happy?`transform='translate(0,-3) rotate(-10 148 122)'`:''}><path d='M146 116 L160 120 Q166 122 164 129 Q162 135 154 134 L141 130 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(149,117,12,13,-68)}<ellipse cx='158' cy='127' rx='7.5' ry='7' fill='${DK}'/></g>`;
 }else{
  s+=`<g ${happy?`transform='translate(0,-3) rotate(-12 152 122)'`:''}><path d='M156 114 C171 117 175 129 167 137 C160 144 148 141 144 132 C140 124 145 114 156 114 Z' fill='${F}' stroke='${ED}' stroke-width='1.7'/>${sSleeve(155,114,13,16,-30)}<ellipse cx='163' cy='131' rx='8.5' ry='7.5' fill='${DK}'/></g>`;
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
  s+=`<g class='av-ear-l'><ellipse cx='82' cy='45' rx='15.5' ry='14' transform='rotate(-26 82 45)' fill='${CR}' stroke='${ED}' stroke-width='1.6'/><ellipse cx='84.5' cy='48' rx='12' ry='11' transform='rotate(-26 84.5 48)' fill='${F}'/><ellipse cx='87' cy='50.5' rx='6.8' ry='6' transform='rotate(-26 87 50.5)' fill='#f7a599' opacity='.72'/></g>`;
  s+=`<g class='av-ear-r'><ellipse cx='158' cy='45' rx='15.5' ry='14' transform='rotate(26 158 45)' fill='${CR}' stroke='${ED}' stroke-width='1.6'/><ellipse cx='155.5' cy='48' rx='12' ry='11' transform='rotate(26 155.5 48)' fill='${F}'/><ellipse cx='153' cy='50.5' rx='6.8' ry='6' transform='rotate(26 153 50.5)' fill='#f7a599' opacity='.72'/></g>`;
  s+=`<path d='M114 43 Q120 35 126 43 Z' fill='${F}' stroke='${ED}' stroke-width='1.4'/>`;
  s+=`<g clip-path='url(#clth${id})'><path d='${headPath}' fill='${F}'/><ellipse cx='120' cy='52' rx='26' ry='9' fill='#fa9f70' opacity='.35'/>`;
  s+=`<ellipse cx='96' cy='84' rx='19' ry='13' fill='${CR}'/><ellipse cx='144' cy='84' rx='19' ry='13' fill='${CR}'/><ellipse cx='120' cy='84' rx='21' ry='15' fill='${CR}'/>`;
  s+=`<path d='M95 97 Q120 103 145 97' stroke='${CRS}' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.85'/>`;
  s+=`<ellipse cx='97' cy='53' rx='7.2' ry='4.2' transform='rotate(-8 97 53)' fill='${CR}'/><ellipse cx='143' cy='53' rx='7.2' ry='4.2' transform='rotate(8 143 53)' fill='${CR}'/></g>`;
  s+=`<path d='${headPath}' fill='none' stroke='${ED}' stroke-width='1.8'/>`;
  s+=happy?`<path d='M88 68 Q96 58 104 68' stroke='${EYE}' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M136 68 Q144 58 152 68' stroke='${EYE}' stroke-width='3' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='96' cy='66.5' rx='7.6' ry='8.4' fill='${EYE}'/><circle cx='98.4' cy='63.5' r='3' fill='#fff'/><circle cx='94.5' cy='69.2' r='1.4' fill='#fff'/><ellipse cx='144' cy='66.5' rx='7.6' ry='8.4' fill='${EYE}'/><circle cx='146.4' cy='63.5' r='3' fill='#fff'/><circle cx='142.5' cy='69.2' r='1.4' fill='#fff'/></g>`;
  s+=`<ellipse cx='85' cy='79' rx='6.8' ry='4.2' fill='#ff948a' opacity='.72'/><ellipse cx='155' cy='79' rx='6.8' ry='4.2' fill='#ff948a' opacity='.72'/>`;
 }else{
  s+=`<g class='av-ear-l'><path d='M78 58 C67 45 69 27 79 26 C89 25 100 35 104 48 Z' fill='${DK}' stroke='#3e4554' stroke-width='1.6' stroke-linejoin='round'/><path d='M81 55 C73 45 74 33 80 31 C87 30 95 37 98 47 Z' fill='${CR}'/><ellipse cx='86' cy='46' rx='6.2' ry='7.5' transform='rotate(-22 86 46)' fill='#f7b2be' opacity='.85'/></g>`;
  s+=`<g class='av-ear-r'><path d='M162 58 C173 45 171 27 161 26 C151 25 140 35 136 48 Z' fill='${DK}' stroke='#3e4554' stroke-width='1.6' stroke-linejoin='round'/><path d='M159 55 C167 45 166 33 160 31 C153 30 145 37 142 47 Z' fill='${CR}'/><ellipse cx='154' cy='46' rx='6.2' ry='7.5' transform='rotate(22 154 46)' fill='#f7b2be' opacity='.85'/></g>`;
  s+=`<path d='M114 43 Q120 35 126 43 Z' fill='${F}' stroke='${ED}' stroke-width='1.4'/>`;
  s+=`<g clip-path='url(#clth${id})'><path d='${headPath}' fill='${F}'/><ellipse cx='120' cy='50' rx='24' ry='8' fill='#cfd6e3' opacity='.55'/>`;
  s+=`<ellipse cx='96' cy='66' rx='19' ry='13.5' transform='rotate(-5 96 66)' fill='${DK}'/><ellipse cx='144' cy='66' rx='19' ry='13.5' transform='rotate(5 144 66)' fill='${DK}'/><rect x='108' y='62.5' width='24' height='10' rx='5' fill='${DK}'/>`;
  s+=`<ellipse cx='92' cy='87' rx='18' ry='11.5' fill='${CR}'/><ellipse cx='148' cy='87' rx='18' ry='11.5' fill='${CR}'/><ellipse cx='120' cy='87' rx='20' ry='13.5' fill='${CR}'/>`;
  s+=`<path d='M95 97 Q120 103 145 97' stroke='${CRS}' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.85'/></g>`;
  s+=`<path d='${headPath}' fill='none' stroke='${ED}' stroke-width='1.8'/>`;
  s+=happy?`<path d='M88 67 Q96 57.5 104 67' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M136 67 Q144 57.5 152 67' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='96' cy='65.5' rx='8.2' ry='8.6' fill='#fffdf9'/><ellipse cx='96' cy='65.5' rx='6.4' ry='7.4' fill='${EYE}'/><circle cx='98' cy='62.5' r='2.8' fill='#fff'/><circle cx='94.2' cy='68.4' r='1.3' fill='#fff'/><ellipse cx='144' cy='65.5' rx='8.2' ry='8.6' fill='#fffdf9'/><ellipse cx='144' cy='65.5' rx='6.4' ry='7.4' fill='${EYE}'/><circle cx='146' cy='62.5' r='2.8' fill='#fff'/><circle cx='142.2' cy='68.4' r='1.3' fill='#fff'/></g>`;
  s+=`<ellipse cx='85' cy='81' rx='6.6' ry='4' fill='#ff9aae' opacity='.78'/><ellipse cx='155' cy='81' rx='6.6' ry='4' fill='#ff9aae' opacity='.78'/>`;
 }
 s+=`<ellipse cx='120' cy='74.8' rx='4.4' ry='3.1' fill='${EYE}'/><ellipse cx='118.6' cy='73.8' rx='1.5' ry='.9' fill='#fff' opacity='.68'/>`;
 s+=`<path d='M120 77.8 V80.6 M113.5 80.6 Q116.8 84 120 80.6 Q123.2 84 126.5 80.6' stroke='${EYE}' stroke-width='2' fill='none' stroke-linecap='round'/>`;
 if(happy)s+=`<path d='M116.8 82 Q120 87.5 123.2 82 Z' fill='#ff8496'/>`;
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