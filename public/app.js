const $=id=>document.getElementById(id);let models=[],angle=0,zoom=1,selected=0;
const specifications={
'CBR1000RR-R Fireblade SP':['999,9 cm³','160 kW','4 cylindres en ligne'],
'CBR650R':['649 cm³','70 kW','4 cylindres en ligne'],
'CB1000 Hornet':['999 cm³','111,6 kW','4 cylindres en ligne'],
'CB750 Hornet':['755 cm³','67,5 kW','2 cylindres en ligne'],
'CB500 Hornet':['471 cm³','35 kW','2 cylindres en ligne'],
'CRF1100L Africa Twin':['1 084 cm³','75 kW','2 cylindres en ligne'],
'Forza 750':['745 cm³','43,1 kW','2 cylindres en ligne'],
'PCX125':['125 cm³','9,2 kW','Monocylindre'],
'CRF300L':['286 cm³','20,1 kW','Monocylindre']};
fetch('models.json').then(r=>r.json()).then(data=>{models=data;for(const id of ['model','compareA','compareB','trialModel'])$(id).innerHTML=models.map((m,i)=>`<option value="${i}">${m.name}</option>`).join('');$('compareB').selectedIndex=1;$('heroImg').src=models[0].image;filters('Tous');show(0);compare()});
function filters(cat){$('filters').innerHTML=['Tous','Sport','Routière','Scooter','Tout-terrain'].map(c=>`<button class="${c===cat?'active':''}" data-cat="${c}">${c}</button>`).join('');$('cards').innerHTML=models.map((m,i)=>cat==='Tous'||m.category===cat?`<article class="card"><img src="${m.image}" alt="${m.name}"><label>${m.category}</label><h3>${m.name}</h3><a href="${m.source}" target="_blank">Fiche Honda ↗</a> <button data-model="${i}">Explorer</button></article>`:'').join('')}
$('filters').onclick=e=>{if(e.target.dataset.cat)filters(e.target.dataset.cat)};$('cards').onclick=e=>{if(e.target.dataset.model!==undefined){show(+e.target.dataset.model);$('studio').scrollIntoView()}};
function transform(){$('viewImg').style.transform=`perspective(900px) rotateY(${angle}deg) scale(${zoom})`}
function show(i){selected=i;$('model').value=i;$('viewImg').src=models[i].image;let m=models[i],s=specifications[m.name]||[];$('spec').innerHTML=`<strong>${m.name}</strong> · ${s.join(' · ')} · <a href="${m.source}" target="_blank">Fiche officielle ↗</a>`;transform()}
$('model').onchange=e=>show(+e.target.value);$('reset').onclick=()=>{angle=0;zoom=1;transform()};$('zoom').onclick=()=>{zoom=zoom===1?1.3:1;transform()};$('config').onclick=()=>{localStorage.setItem('honda-config',JSON.stringify({model:selected,angle,zoom}));$('saved').textContent='Configuration enregistrée sur cet appareil.'};
let start=null;const v=document.querySelector('.viewer');v.onpointerdown=e=>{start=e.clientX;v.setPointerCapture(e.pointerId)};v.onpointermove=e=>{if(start!==null){angle=Math.max(-65,Math.min(65,angle+(e.clientX-start)*.25));start=e.clientX;transform()}};v.onpointerup=v.onpointercancel=()=>start=null;v.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();angle=e.key==='Home'?0:Math.max(-65,Math.min(65,angle+(e.key==='ArrowLeft'?-5:5)));transform()}};
function compare(){$('comparison').innerHTML=['compareA','compareB'].map(id=>models[+$(id).value]).filter(Boolean).map(m=>`<article class="card"><img src="${m.image}" alt=""><h3>${m.name}</h3><p>${m.category}</p><a href="${m.source}">Fiche officielle ↗</a></article>`).join('')}$('compareA').onchange=$('compareB').onchange=compare;
$('contact').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);$('status').innerHTML='';let a=document.createElement('a');a.textContent='Ouvrir mon logiciel de messagerie';a.href='mailto:?subject='+encodeURIComponent('Demande d’essai '+f.get('modele'))+'&body='+encodeURIComponent([...f].map(([k,v])=>k+' : '+v).join('\n'));$('status').append(a)};
