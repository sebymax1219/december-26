(()=>{

const photos = ["dia18-sobre1.jpeg", "dia18-sobre2.jpeg", "dia18-sobre3.jpeg", "dia19-1.jpeg", "dia19-2.jpeg", "dia19-3.jpeg", "dia19-4.jpeg"];
const key='sara-advent-2026-final-answers-v1';
let state={};try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){}
let storageFailed=false;
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){storageFailed=true;document.querySelectorAll('.saveStatus').forEach(x=>x.textContent='No se pudo guardar en el navegador. Descarga una copia.');}}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function exportTxt(name,content){const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function img(i,alt,cls='photo'){return '<img class="'+cls+'" src="'+photos[i]+'" alt="'+esc(alt)+'">';}
const letters=[
["Cuando me extrañes",`Mi amor, sé que a veces es difícil no poder estar pegaditos como tanto nos gusta, pero quiero que recuerdes que, así esté lejos u ocupado, tu novio siempre está presente.

La distancia no cambia el hecho de que sigamos siendo nuestro lugar seguro. Mira esta foto, acuérdate de lo que sentías cuando estábamos juntos e imagina que te estoy arrunchando y dando mucho calorcito.

Te mando muchos besitos, mi bebé. 🩵`],
["Cuando tengas un día difícil",`Mi princesa, quisiera estar ahí para abrazarte, consentirte y escucharte hablar de todo lo que te pasa.

Recuerda que conmigo no tienes que estar bien todo el tiempo. Puedes contarme lo que sientes y siempre voy a querer escucharte y acompañarte.

Estoy muy orgulloso de ti, mi amor. No olvides lo maravillosa que eres. 🩵`],
["Cuando necesites recordar cuánto te amo",`Mi randomsita hermosa, te amo muchísimo, incluso en esos días en los que quizás no sé demostrártelo de la mejor manera.

Me encanta tenerte en mi vida, compartir mis días contigo y saber que tengo una mujer tan maravillosa a mi lado.

Qué fortuna la mía poder llamarte mi novia. 🩵`]];
const birthday=`Mi amor, gracias por hacer de mis 19 un cumpleaños tan especial.

Desde poder dormir contigo, despertar a tu lado y que me llevaras el desayuno a la cama con mi mamá y mi hermana, ya estaba demasiado feliz.

Pero llegar después de almorzar y encontrar mi cuarto lleno de bombas, foticos de nosotros y tus regalitos fue algo que no me esperaba y que me hizo sentir demasiado amado.

Me encantó cada detallito que preparaste para mí y saber que te tomaste el tiempo de hacerme sentir especial.

Y para terminar el día, poder salir de fiesta contigo, bailar y pasarla tan rico juntos fue increíble.

Gracias por consentirme tanto y por hacerme tan feliz, mi princesa. Espero poder celebrar muchísimos cumpleaños más a tu lado.

Sin duda, mi regalo más bonito fue poder compartir ese día contigo.

Te amo montones, mi bebé. 🩵`;
const christmas=`Feliz Navidad, amor de mi vida.

Me hace demasiado feliz poder compartir nuestra primera Navidad juntos y tener a mi lado al regalo más bonito que me ha podido dar la vida: tú.

Gracias por hacerme feliz cada día, por estar siempre pendiente de mí, por preocuparte por cómo estoy, por consentirme tanto y por ser una novia tan maravillosa.

Espero que esta sea la primera de muchísimas Navidades que podamos compartir juntos y que cada año tengamos más motivos para agradecer por tenernos el uno al otro.

También espero que hayas disfrutado muchísimo cada una de las sorpresitas que preparé para ti durante este diciembre. Me hizo muy feliz poder recordarte de tantas maneras lo mucho que te amo.

Te amo con todo mi corazón, mi randomsita hermosa.

Feliz Navidad, mi princesa. 🩵`;
const defaultPlans=['Viajar a un lugar que ninguno conozca','Ir a un concierto juntos','Cocinar una cena desde cero','Ver un amanecer juntos','Tener una cita sorpresa organizada por cada uno','Hacer un picnic','Pasar un día entero sin celulares','Volver a un glamping'];
const questions=['¿Qué es algo que hago que te hace sentir amado?','¿Qué admiras de mí?','¿Qué pequeño detalle mío valoras muchísimo?','¿Qué te gustaría que hiciera más seguido?'];
const wishes=['Algo que queremos mejorar como pareja','Una experiencia que queremos vivir','Un sueño en el que queremos apoyarnos','Una tradición que queremos empezar'];
const unlock=Date.parse('2027-12-23T00:00:00-05:00');
let current=18,openEnvelopes=new Set();
const day=special;
function heading(n,title,intro=''){return intro?'<p class="intro">'+intro+'</p>':'';}
function paper(body,photo='',extra=''){
 return '<article class="love-paper"><div class="paper-top"><span>Para mi Sara</span><span>'+current+' de diciembre, 2026</span></div><div class="paper-rule" aria-hidden="true">✦</div><div class="letter">'+esc(body)+'</div>'+photo+extra+'<div class="paper-bottom"><span>Con amor,</span><strong>Sebastián</strong><span class="paper-seal" aria-hidden="true">🩵</span></div></article>';
}
function field(label,id,val,placeholder){return '<label class="field"><span>'+label+'</span><textarea id="'+id+'" placeholder="'+placeholder+'">'+esc(val)+'</textarea></label>';}
function storageNote(){return '<p class="muted saveStatus">'+(storageFailed?'No se pudo guardar en el navegador. Descarga una copia.':'Las respuestas se guardan en este navegador. Descarguen una copia para conservarlas.')+'</p>'}
function bindFields(ids,fn){ids.forEach(id=>document.getElementById(id).addEventListener('input',e=>{fn(id,e.target.value);save()}))}
function render(){
 day.className='final-days final-day-'+current+(current===24?' christmas':'');day.hidden=false;
 if(current===18){
 day.innerHTML=heading(18,'Abre cuando…','Tres cartitas de tu novio, para cuando las necesites. 🩵')+'<div class="envelopes">'+letters.map(([t,msg],i)=>'<div><button class="env" data-env="'+i+'" aria-expanded="'+openEnvelopes.has(i)+'" aria-controls="env'+i+'"><span class="fold"><b>🩵</b></span><span><strong>'+t+'</strong><small>'+(openEnvelopes.has(i)?'Cerrar cartita':'Toca para abrir')+'</small></span></button><div class="envelope-letter" id="env'+i+'" '+(openEnvelopes.has(i)?'':'hidden')+'>'+paper(msg,'<figure class="paper-photo">'+img(i,'Sara y Sebastián arrunchados, foto '+(i+1))+'</figure>')+'</div></div>').join('')+'</div>';
 day.querySelectorAll('[data-env]').forEach(b=>b.onclick=()=>{let i=+b.dataset.env,p=document.getElementById('env'+i);if(openEnvelopes.has(i))openEnvelopes.delete(i);else openEnvelopes.add(i);p.hidden=!openEnvelopes.has(i);b.setAttribute('aria-expanded',String(openEnvelopes.has(i)));b.querySelector('small').textContent=openEnvelopes.has(i)?'Cerrar cartita':'Toca para abrir';});
 }else if(current===19){
 day.innerHTML=heading(19,'Mis 19 contigo 🩵')+'<div class="birthday-room"><div class="ceiling-balloon-row" aria-hidden="true"><span class="ceiling-balloon balloon-white"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-lime"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-royal"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-white"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-lime"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-royal"><i class="curl-ribbon"></i></span><span class="ceiling-balloon balloon-white"><i class="curl-ribbon"></i></span></div><div class="party-bunting" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="birthday-foil" aria-label="19 años"><span>1</span><span>9</span></div><div class="birthday-banner">Feliz cumpleaños</div><div class="birthday-hanging">'+[3,4,5,6].map((i,k)=>'<div class="birthday-hanger hanger-'+k+'"><div class="helium-balloon" aria-hidden="true"><i class="curl-ribbon"></i></div><figure class="polaroid birthday-keepsake">'+img(i,'Un recuerdo de mi cumpleaños','birthday-photo')+'</figure></div>').join('')+'</div><p class="birthday-caption">Mi sorpresa más bonita fuiste tú. 🩵</p></div>'+paper(birthday);
 }else if(current===20){
 const plans=[...defaultPlans,...(state.custom||[])];const checked=state.checked||{};
 const n=plans.filter((_,i)=>checked[i]).length;
 day.innerHTML=heading(20,'Nuestra lista de planes','Mi amor, hay un montón de cosas que quiero seguir haciendo contigo. Escojamos cuáles queremos cumplir juntos. 🩵')+'<div class="plans-board"><div class="muted" id="pc">'+n+' de '+plans.length+' elegidos</div><div class="progress"><i id="pb" style="width:'+n/plans.length*100+'%"></i></div>'+plans.map((p,i)=>'<label class="checkrow"><input type="checkbox" data-plan="'+i+'" '+(checked[i]?'checked':'')+'><span>'+esc(p)+'</span></label>').join('')+'</div><form class="bar" id="addPlan"><input type="text" id="newPlan" maxlength="160" placeholder="Otro plan de los dos…" aria-label="Nuevo plan" required><button class="action">Agregar</button></form>'+storageNote()+'<button class="action secondary" id="exp">Guardar nuestra lista</button>';
 day.querySelectorAll('[data-plan]').forEach(b=>b.onchange=()=>{(state.checked??={})[b.dataset.plan]=b.checked;save();const num=plans.filter((_,i)=>state.checked[i]).length;document.querySelector('#pc').textContent=num+' de '+plans.length+' elegidos';document.querySelector('#pb').style.width=num/plans.length*100+'%'});
 document.querySelector('#addPlan').onsubmit=e=>{e.preventDefault();const v=document.querySelector('#newPlan').value.trim();if(v){(state.custom??=[]).push(v);save();render()}};
 document.querySelector('#exp').onclick=()=>exportTxt('nuestros-planes',plans.map((p,i)=>(state.checked?.[i]?'[x] ':'[ ] ')+p).join('\n'));
 }else if(current===21){
 day.innerHTML=heading(21,'Un momentico para nosotros','Hoy quiero que nos escuchemos y que los dos respondamos estas pregunticas. No hay respuestas correctas, solo ganas de conocernos más. 🩵')+'<div class="questions">'+questions.map((q,i)=>'<fieldset><legend>'+q+'</legend><div class="pair">'+field('Sara','q'+i+'s',state.answers?.['q'+i+'s'],'Tu respuesta…')+field('Sebastián','q'+i+'b',state.answers?.['q'+i+'b'],'Tu respuesta…')+'</div></fieldset>').join('')+'</div>'+storageNote()+'<button class="action secondary" id="exp">Guardar nuestras respuestas</button>';
 bindFields(questions.flatMap((_,i)=>['q'+i+'s','q'+i+'b']),(id,v)=>(state.answers??={})[id]=v);
 document.querySelector('#exp').onclick=()=>exportTxt('nuestras-respuestas',questions.map((q,i)=>q+'\nSara: '+(state.answers?.['q'+i+'s']||'')+'\nSebastián: '+(state.answers?.['q'+i+'b']||'')).join('\n\n'));
 }else if(current===22){
 day.innerHTML=heading(22,'Nuestros deseos','Antes de que se acabe el año, quiero que pensemos juntos en las cosas que deseamos para nosotros. 🩵')+wishes.map((q,i)=>'<div class="wish">'+field(q,'w'+i,state.wishes?.['w'+i],'Escribamos nuestro deseo…')+'</div>').join('')+storageNote()+'<button class="action secondary" id="exp">Guardar nuestros deseos</button>';
 bindFields(wishes.map((_,i)=>'w'+i),(id,v)=>(state.wishes??={})[id]=v);
 document.querySelector('#exp').onclick=()=>exportTxt('nuestros-deseos',wishes.map((q,i)=>q+'\n'+(state.wishes?.['w'+i]||'')).join('\n\n'));
 }else if(current===23){
 let sealed=!!state.sealed,ready=Date.now()>=unlock;
 day.innerHTML=heading(23,'Para nosotros en un año','Escribamos una carta cada uno para nosotros del futuro. La abriremos el 23 de diciembre de 2027. 🩵')+(sealed?'<div class="capsule"><div class="big">'+(ready?'💌':'🔒')+'</div><h3>'+(ready?'Llegó el momento de abrirlas':'Nuestra cápsula está sellada')+'</h3><div id="timer" class="count"></div>'+(ready?'<details><summary>Abrir nuestras cartas</summary><div class="sealed-letter"><b>Sara</b><br>'+esc(state.capsule?.s)+'</div><div class="sealed-letter"><b>Sebastián</b><br>'+esc(state.capsule?.b)+'</div></details>':'')+'</div>':field('Carta de Sara','s',state.capsule?.s,'Queridos nosotros del futuro…')+field('Carta de Sebastián','b',state.capsule?.b,'Queridos nosotros del futuro…')+'<button class="action" id="seal">Sellar nuestra cápsula</button><p class="muted" id="sealMsg" role="status"></p>')+storageNote()+'<p class="muted">El cierre es visual, no cifrado. El archivo de respaldo se puede leer antes de tiempo.</p><div class="bar"><button class="action secondary" id="exp">Descargar respaldo</button>'+'</div>';
 if(!sealed){bindFields(['s','b'],(id,v)=>(state.capsule??={})[id]=v);document.querySelector('#seal').onclick=()=>{if(!state.capsule?.s?.trim()||!state.capsule?.b?.trim()){document.querySelector('#sealMsg').textContent='Escriban las dos cartas antes de sellar.';return}state.sealed=true;save();render()};}

 document.querySelector('#exp').onclick=()=>exportTxt('capsula-23-12-2027','Abrir el 23 de diciembre de 2027\n\nSara:\n'+(state.capsule?.s||'')+'\n\nSebastián:\n'+(state.capsule?.b||''));
 tick();
 }else if(current===24){
 day.innerHTML=heading(24,'Nuestra primera Navidad','Tú y yo · Navidad 2026')+'<div class="tree" role="img" aria-label="Arbolito de Navidad iluminado"><span class="star">✦</span><div class="branch"></div><div class="branch b2"></div><div class="branch b3"></div><div class="trunk"></div>'+[[88,48],[69,78],[102,84],[58,113],[85,105],[119,118],[39,149],[78,140],[112,149],[139,159]].map(([x,y])=>'<i class="ornament" style="left:'+x+'px;top:'+y+'px"></i>').join('')+'</div>'+paper(christmas,'','<div class="note">P. D. Esta noche, cuando estemos todos reunidos abriendo los regalos, mira debajo del arbolito, mi amor. A ver qué encuentras. 🩵</div>');
 }
}
function tick(){const el=document.querySelector('#timer');if(!el)return;let d=Math.max(0,unlock-Date.now());if(d===0){if(!day.querySelector('details')){render();return}el.textContent='23 de diciembre de 2027';return}let s=Math.floor(d/1000);el.textContent=Math.floor(s/86400)+' días · '+Math.floor(s%86400/3600)+' h · '+Math.floor(s%3600/60)+' min · '+s%60+' s';}

Object.assign(surprises,{
18:{icon:'💌',title:'Abre cuando…',message:'',finalDay:true},
19:{icon:'🎈',title:'Mis 19 contigo 🩵',message:'',finalDay:true},
20:{icon:'✈️',title:'Nuestra lista de planes',message:'',finalDay:true},
21:{icon:'🩵',title:'Un momentico para nosotros',message:'',finalDay:true},
22:{icon:'✦',title:'Nuestros deseos',message:'',finalDay:true},
23:{icon:'💌',title:'Para nosotros en un año',message:'',finalDay:true},
24:{icon:'🎄',title:'Nuestra primera Navidad',message:'',finalDay:true}
});
window.openFinalDay=function(n){
 current=n;openEnvelopes=new Set();
 modal.classList.add('final-modal');
 modal.classList.toggle('christmas-modal',n===24);
 $('modal-message').hidden=true;
 render();
 if(n===24)confetti();
};
setInterval(()=>{if(modal.open && current===23 && day.classList.contains('final-days'))tick()},1000);

})();
