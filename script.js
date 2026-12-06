const $=id=>document.getElementById(id);
const calendar=$('calendar'), modal=$('modal');
const YEAR=2026, STORAGE_KEY='sara-advent-2026';
// Agregue los regalos siguientes aquí. No publique contenido futuro si quiere mantenerlo secreto.
const surprises={
1:{icon:'💌',title:'Una Navidad diferente',message:`Mi amor,

Este diciembre quería regalarte algo diferente. Algo que no pudieras encontrar en ninguna tienda, porque está hecho única y exclusivamente para ti.

Durante estos 24 días tendrás una pequeña sorpresa que preparé con mucho amor. Quiero recordar contigo lo que hemos vivido y disfrutar de todo lo bonito que nos espera en nuestro primer diciembre juntos.

Espero que disfrutes cada una tanto como yo disfruto tenerte en mi vida.

Te amo. 🩵`},
2:{icon:'📸',title:'Capítulo I — La noche en que comenzó todo',message:`23 de mayo de 2026

Quién iba a pensar que una salida de fiesta con nuestros amigos terminaría siendo el comienzo de algo tan bonito.

Tú por tu lado, yo por el mío, sin imaginar lo que esa noche nos tenía preparado.

Te vi, pasó un rato y me animé a invitarte a bailar. Entre bailes, conversaciones y besos, terminamos pasando una noche demasiado bacana.

Me diste tu número y tu Instagram, y al día siguiente recibí un mensaje tuyo que terminó en nuestra primera llamada.

En ese momento no sabía todo lo que vendría después, ni lo importante que llegarías a ser para mí.

Qué bonito haber coincidido contigo aquella noche, mi amor. Si pudiera volver a ese día, volvería a invitarte a bailar. 🩵`,chapter:true},
3:{icon:"🏠",title:"La primera vez que viniste a mi casa 🩵",message:`Aunque no fue nuestra primera salida, sí fue la primera vez que viniste a mi casa, conociste a mi mamá y a mi hermana, y también la primera vez que nos arrunchamos.

Recuerdo lo feliz y orgulloso que me sentía de que ellas te conocieran y de poder compartir contigo en un lugar tan importante para mí.

Y cómo olvidar que no te gustó cómo iba vestido, que te llevé la contraria sobre dónde coger el TransMilenio, que terminamos corriendo hasta donde sí salía el 2-5 y que después me tocó consentirte en el bus porque estabas furiosa conmigo jajajajaj.

Ese día también descubriste que soy terco como una mula, algo que seguramente ya tienes más que confirmado.

Pero a pesar de todo, la pasamos increíble. Subimos nuestra primera instantánea juntos, conseguí mi primera foto chistosa tuya y seguimos construyendo, sin saberlo, algo que se convertiría en una parte muy bonita de nuestras vidas.

Qué bonito recordar cómo, poco a poco, empezaste a formar parte de mi mundo.

Te amo, mi princesa. 🩵`,photo:"capitulo2-principal.webp",extraPhotos:true},
4:{icon:"🎾",title:"Mi primer torneo contigo 🩵",message:`Me acuerdo del torneo en Cajicá, la primera vez que me acompañaste a competir.

Ese día me fue bastante bien, llegué a cuartos en sencillos y a la final en dobles, pero más allá de los resultados, lo que hizo especial ese torneo fue tenerte ahí conmigo.

Ver a una persona de la que me estaba empezando a enamorar, con la que comenzaba a imaginar una relación, apoyándome en algo que tanto amo, significó muchísimo para mí.

Cada vez que miraba hacia afuera de la cancha y te veía ahí tan linda, acompañándome y apoyándome, me daban aún más ganas de jugar bien. Por cierto, estabas demasiado hermosa ese día.

Y cómo olvidar que te confabulaste con mi mamá para regañarme y obligarme a ponerme bloqueador jajajajaj. Desde ese entonces ya hacían equipo en mi contra.

Me encantó poder compartir prácticamente todo el día contigo y que empezaras a conocer esa parte de mi vida que tanto significa para mí.

Hoy cuando recuerdo ese torneo, más que los partidos que gané, recuerdo lo bonito que fue tenerte ahí.

Espero que podamos compartir muchos más torneos, victorias, derrotas y momentos juntos.

Gracias por acompañarme en una de mis mayores pasiones, mi niña. Te amo montones. 🩵`,photo:"capitulo3-principal.jpeg",tennis:true},
5:{icon:"🧠",title:"¿Qué tanto recuerdas de nosotros?",message:`Hoy no te tengo una carta, mi amor. Hoy vamos a poner a prueba esa memoria tuya jajajaj.

15 preguntas sobre nuestra historia. A ver qué tan juiciosa has estado.`,quiz:true},
6:{icon:"🪩",title:"Nuestra primera fiesta juntos 🩵",message:`Me acuerdo de cuando mis amigos de tenis me dijeron que saliéramos de fiesta y lo primero que pensé fue: tengo que invitar a la niña que me tiene loco jajajajaj.

Y bueno, me dijiste que sí y terminamos saliendo juntos a Trópico en la 85. La pasamos demasiado bien, mi amor, y me encantó poder salir de fiesta contigo, bailar juntos y disfrutar de esa noche.

También me acuerdo de que tenías muchísimo frío y yo, muy caballeroso, te di mi saco, sin saber que sería el primero de todos los que me ibas a robar jajajajaj.

Aunque debo admitir que te queda demasiado lindo y me encanta verte con mi ropa.

Me gusta mucho salir contigo, mi amor, y ya quiero que volvamos a salir de fiesta juntos.

Te amo montones, randomsita. 🩵`,party:true}
};
let opened=[];try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');if(Array.isArray(saved))opened=[...new Set(saved.filter(d=>Number.isInteger(d)&&d>=1&&d<=24))]}catch{}
const unlockTime=d=>Date.UTC(YEAR,11,d,5), isUnlocked=d=>Date.now()>=unlockTime(d);
function progress(){$('progress-text').textContent=`${opened.length} / 24`;$('progress-bar').style.width=`${opened.length/24*100}%`}
const gifts=[];let opening=false;
for(let d=1;d<=24;d++){const b=document.createElement('button');b.type='button';b.className='gift';if([1,8,16,20].includes(d))b.classList.add('large');if([5,13].includes(d))b.classList.add('tall');if(d===24)b.classList.add('special');b.onclick=()=>{if(opening||modal.open)return;if(!isUnlocked(d)){openGift(d);return}opening=true;b.classList.add('unwrapping');setTimeout(()=>{b.classList.remove('unwrapping');opening=false;openGift(d)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:650)};calendar.append(b);gifts.push({d,b,state:''})}
function updateCalendar(){for(const g of gifts){const {d,b}=g,u=isUnlocked(d),o=u&&opened.includes(d),state=`${u}-${o}`;if(g.state===state)continue;g.state=state;b.classList.toggle('unlocked',u);b.classList.toggle('opened',o);b.innerHTML=`<span class="gift-icon">${o?'🩵':u?'🎁':'🔒'}</span><span class="gift-number">${String(d).padStart(2,'0')}</span><span class="gift-label">${d===24?'LA GRAN SORPRESA':o?'Abierto':u?'Para ti':''}</span>`;b.setAttribute('aria-label',`Día ${d}, ${o?'abierto':u?'disponible':'bloqueado'}`)}}
function perspective(who){$('chapter-photo').src=`capitulo1-${who}.jpg`;$('chapter-caption').textContent=who==='ella'?'Tú, disfrutando una noche con tus amigas.':'Yo, disfrutando una noche con mis amigos.';for(const x of ['ella','yo'])$(x).setAttribute('aria-pressed',String(x===who))}
$('ella').onclick=()=>perspective('ella');$('yo').onclick=()=>perspective('yo');
const extra=document.createElement('section');extra.hidden=true;
const instant=document.createElement('img');instant.alt='Nuestra primera instantánea juntos';instant.style.cssText='width:100%;max-height:300px;object-fit:contain;border-radius:12px;margin-top:15px';
const funnyButton=document.createElement('button');funnyButton.type='button';funnyButton.className='pill';funnyButton.textContent='Ver foto chistosa 😂';funnyButton.setAttribute('aria-expanded','false');
const funny=document.createElement('img');funny.alt='Nuestra foto chistosa';funny.hidden=true;funny.style.cssText='width:100%;max-height:350px;object-fit:contain;border-radius:12px;margin-top:15px';
funnyButton.onclick=()=>{funny.hidden=!funny.hidden;if(!funny.hidden)funny.src='capitulo2-chistosa.webp';funnyButton.textContent=funny.hidden?'Ver foto chistosa 😂':'Ocultar foto chistosa';funnyButton.setAttribute('aria-expanded',String(!funny.hidden))};
extra.append(instant,funnyButton,funny);$('modal-photo').after(extra);
const tennis=document.createElement('section');tennis.hidden=true;
tennis.innerHTML=`<div style="background:#173e39;color:#fff;border-radius:16px;padding:18px;margin:16px 0;text-align:center"><div style="color:#c0dfcf;font-size:12px;letter-spacing:1px">🎾 CAJICÁ · NUESTRO PRIMER TORNEO</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0;padding:12px 0;border-block:1px solid #52756a"><div>Sencillos<br><strong>Cuartos de final</strong></div><div>Dobles<br><strong>Final 🏆</strong></div></div><div style="color:#c0dfcf">Pero mi mejor premio fue tenerte ahí. 🩵</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><img alt="Nuestro lado divertido" style="width:100%;border-radius:12px;align-self:center"><img alt="Nuestra instantánea" style="width:100%;border-radius:12px;align-self:center"></div>`;
extra.after(tennis);
const quizQuestions=[
['¿De qué color era el saco que llevaba en nuestra primera cita?',['Negro','Azul oscuro','Borgoña','Gris'],[1]],
['¿Qué comí en nuestra primera cita?',['Crepe de cochinita pibil','Crepe de pollo y champiñones','Crepe de pollo y queso','Crepe de pollo al curry'],[2]],
['¿Dónde fue nuestra primera cita?',['CC Bulevar','Unicentro','Centro Mayor','Parque La Colina'],[0]],
['¿Qué día nos conocimos?',['22 de mayo','24 de mayo','23 de mayo','25 de mayo'],[2]],
['¿Cuál fue la primera película que vimos juntos?',['Hotel Transilvania 4','Mi villano favorito','Shrek','Intensamente'],[1]],
['¿Qué fue lo primero que te regalé?',['Comida de Frisby','Flores','Un beso','Chocolates'],[0,2]],
['¿Qué apodo cariñoso te puse primero?',['Peluchito','Marrana','Amor','Randomsita'],[3]],
['¿Cuál fue la primera canción que te dediqué?',['Mujer divina','Salir con vida — Morat','All of Me','Until I Found You'],[1]],
['¿Qué día nos hicimos novios?',['15 de julio','16 de junio','17 de julio','16 de julio'],[3]],
['¿De qué color es nuestro corazón?',['Azul clarito 🩵','Rojo','Morado','Rosado'],[0]],
['¿Cuál fue la última canción que te dediqué?',['All of Me','Mujer divina','Until I Found You','Salir con vida'],[2]],
['¿De qué color eran las rosas que te regalé cuando nos hicimos novios?',['Blancas','Rosado pastel','Rojas','Amarillas'],[1]],
['¿Cuánto mido?',['1.80 m','1.83 m','1.85 m','1.88 m'],[2]],
['¿Dónde fue el primer torneo al que me acompañaste?',['Chía','Bogotá','Sopó','Cajicá'],[3]],
['¿Qué se confabularon tú y mi mamá para obligarme a hacer en ese torneo?',['Ponerme bloqueador','Cambiarme de saco','Comer más','Tomarme una foto'],[0]],
['¿Quién ama más a quién?',['Tú a mí','Yo a ti','Los dos por igual','Obviamente tú a mí, mi amor'],[0,1,2,3]]
];
const quiz=document.createElement('section');quiz.hidden=true;quiz.style.cssText='margin:18px 0;text-align:left';tennis.after(quiz);
const party=document.createElement('section');party.hidden=true;quiz.after(party);
const partyGrid=document.createElement('div');partyGrid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0';
for(let i=1;i<=4;i++){const img=document.createElement('img');img.alt='Recuerdo de nuestra fiesta '+i;img.style.cssText='width:100%;border-radius:12px;align-self:center';partyGrid.append(img)}
const coatButton=document.createElement('button');coatButton.type='button';coatButton.className='pill';coatButton.textContent='Ver a la ladrona de sacos jajajajaj';coatButton.setAttribute('aria-expanded','false');
const coat=document.createElement('img');coat.alt='Mi niña con mi saco';coat.hidden=true;coat.style.cssText='width:100%;border-radius:12px;margin-top:12px';
coatButton.onclick=()=>{coat.hidden=!coat.hidden;if(!coat.hidden)coat.src='capitulo4-saco.webp';coatButton.textContent=coat.hidden?'Ver a la ladrona de sacos jajajajaj':'Ocultar foto 🩵';coatButton.setAttribute('aria-expanded',String(!coat.hidden))};party.append(partyGrid,coatButton,coat);

function startQuiz(){let index=0,score=0;quiz.hidden=false;quiz.replaceChildren();$('modal-button').hidden=true;
function el(tag,txt,style){const n=document.createElement(tag);n.textContent=txt;n.style.cssText=style||'';quiz.append(n);return n}
function btn(txt,fn){const b=el('button',txt,'display:block;width:100%;margin:10px 0;padding:12px;border:1px solid #a9c9df;border-radius:12px;background:#edf6fc;color:#365775;font:inherit;cursor:pointer;white-space:normal');b.type='button';b.onclick=fn;return b}
function render(){quiz.replaceChildren();$('modal-message').hidden=true;if(index===quizQuestions.length){el('h2',`${score} / 15 🩵`,'text-align:center;color:#365775');el('p',score===15?'Perfecto, mi princesa. Definitivamente eres mi fan número uno. 🩵':score>=12?'Muy bien, mi amor. Te ganaste muchos besitos.':score>=8?'Mmmmm, mi amor, nos toca repasar nuestra historia jajajaj.':'¿Y usted quién es? ¿Dónde está mi novia? JAJAJAJA. Mentiras, te amo.');el('p','No importa cuántas hayas acertado, mi amor. Lo más bonito es que todavía nos quedan muchísimos recuerdos por crear juntos. Te amo. 🩵');btn('Volver a intentarlo',()=>{index=0;score=0;render()});$('modal-button').hidden=false;confetti();return}
$('modal-button').hidden=true;const [question,options,correct]=quizQuestions[index];el('p',index===15?'Pregunta bonus · Sin puntos':`Pregunta ${index+1} de 15 · ${score} aciertos`,'font-size:13px;color:#53738a');const track=el('div','','height:6px;background:#e1eff8;border-radius:8px');const fill=document.createElement('div');fill.style.cssText=`height:100%;width:${(index+1)/16*100}%;background:#85bfdf;border-radius:8px`;track.append(fill);el('h3',question,'color:#365775');let answered=false;const buttons=options.map((option,i)=>btn(option,()=>{if(answered)return;answered=true;const ok=correct.includes(i);if(index<15&&ok)score++;buttons.forEach((b,j)=>{b.disabled=true;if(correct.includes(j)&&index<15)b.style.background='#d9f3e3';else if(j===i&&!ok)b.style.background='#fce2e2'});el('p',index===15?'No importa lo que digas, yo siempre te voy a amar un poquito más. 🩵':ok?'¡Muy bien, mi princesa! 🩵':`¿Cómo así, mi amor? JAJAJAJA. Era: ${correct.map(j=>options[j]).join(' o ')}.`);btn(index===15?'Ver mi resultado 🩵':'Siguiente pregunta',()=>{index++;render()})}));}
btn('Empezar el reto 🩵',render);
}

function openGift(d){party.hidden=true;coat.hidden=true;coat.removeAttribute("src");coatButton.textContent="Ver a la ladrona de sacos jajajajaj";coatButton.setAttribute("aria-expanded","false");quiz.hidden=true;quiz.replaceChildren();$("modal-message").hidden=false;$("modal-button").hidden=false;tennis.hidden=true;extra.hidden=true;funny.hidden=true;funny.removeAttribute("src");funnyButton.textContent="Ver foto chistosa 😂";funnyButton.setAttribute("aria-expanded","false");$('modal-date').textContent=`${d} de diciembre`;$('chapter').hidden=true;$('modal-photo').hidden=true;$('modal-photo').removeAttribute('src');$('modal-link').hidden=true;$('modal-link').removeAttribute('href');let s,celebrate=false;if(!isUnlocked(d)){s={icon:'🔒',title:'Todavía no, mi amor',message:`Tu sorpresa estará disponible el ${d} de diciembre.\n\nLa espera puede valer la pena. 🩵`};$('modal-button').textContent='Esperaré 🩵'}else if(!surprises[d]){s={icon:'🎁',title:'Un poquito más, mi amor',message:'Tu regalito está en preparación. 🩵'};$('modal-button').textContent='Volver 🩵'}else{s=surprises[d];$('modal-button').textContent='Guardar en mi corazón 🩵';if(s.chapter){$('chapter').hidden=false;perspective('ella')}if(s.photo){$('modal-photo').src=s.photo;$('modal-photo').hidden=false}if(s.extraPhotos){instant.src="capitulo2-instantanea.webp";extra.hidden=false}if(s.tennis){const pics=tennis.querySelectorAll("img");pics[0].src="capitulo3-divertida.jpeg";pics[1].src="capitulo3-instantanea.jpeg";tennis.hidden=false}if(s.party){Array.from(partyGrid.children).forEach((img,i)=>img.src=`capitulo4-fiesta${i+1}.webp`);party.hidden=false}if(s.link){$('modal-link').href=s.link;$('modal-link').textContent=s.linkText||'Descubrir sorpresa';$('modal-link').hidden=false}if(!opened.includes(d)){opened.push(d);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(opened))}catch{}progress();updateCalendar();celebrate=true}}$('modal-icon').textContent=s.icon;$('modal-title').textContent=s.title;$('modal-message').textContent=s.message;modal.showModal();if(s.quiz)startQuiz();modal.scrollTop=0;if(celebrate)confetti()}
$('close-modal').onclick=$('modal-button').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function countdown(){const next=Array.from({length:24},(_,i)=>i+1).find(d=>!isUnlocked(d));const t=next?Math.max(0,Math.ceil((unlockTime(next)-Date.now())/1000)):0;$('countdown-label').textContent=next?`PRÓXIMA SORPRESA · DÍA ${next}`:'¡FELIZ NAVIDAD, MI AMOR! 🩵';for(const [id,n] of [['hours',Math.floor(t/3600)],['minutes',Math.floor(t%3600/60)],['seconds',t%60]])$(id).textContent=String(n).padStart(2,'0')}
const colors=['#91c9ed','#e8a9c4','#edc985','#ffffff'];for(let i=0;i<20;i++){const l=document.createElement('div');l.className='light';l.style.background=l.style.color=colors[i%4];l.style.animationDelay=`${Math.random()*2}s`;$('lights').append(l)}for(let i=0;i<40;i++){const f=document.createElement('span');f.className='snowflake';f.textContent=['❄','❅','❆','•'][i%4];Object.assign(f.style,{left:`${Math.random()*100}%`,fontSize:`${8+Math.random()*17}px`,animationDuration:`${7+Math.random()*10}s`,animationDelay:`${-Math.random()*15}s`});$('snow').append(f)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const layer=document.createElement('div');layer.className='particle-layer';modal.append(layer);for(let i=0;i<55;i++){const p=document.createElement('span');p.className='particle';p.textContent=['🩵','✧','❄','✦'][i%4];Object.assign(p.style,{left:`${Math.random()*100}%`,fontSize:`${10+Math.random()*20}px`,color:colors[i%4],animationDuration:`${2+Math.random()*2}s`});layer.append(p)}setTimeout(()=>layer.remove(),4500)}
progress();updateCalendar();countdown();setInterval(()=>{updateCalendar();countdown()},1000);
