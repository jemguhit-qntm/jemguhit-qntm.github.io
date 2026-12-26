const $=s=>document.querySelector(s);
const page=document.body.dataset.page;
const base=page==='home'?'./':'../';
const indexFile=location.protocol==='file:'?'index.html':'';
const pageURL=name=>base+(name==='home'?'':name+'/')+indexFile;
if(indexFile){
 document.querySelectorAll('a[href$="/"]:not([href^="http"])').forEach(a=>a.href+=indexFile);
}
const publications=[
 {id:'molecules',year:2026,title:'Learning to Prepare Molecular Ground States with Transformer Models',
  authors:'Alex Koziell-Pipe, Jasmine Brewer, Jem Guhit, Marwa H. Farag, et al.',venue:'arXiv preprint · Equal contribution by the first four authors',
  note:'With NVIDIA and Pfizer, we trained transformers to prepare molecular ground states for different geometries of imipramine. We ran selected circuits on Quantinuum’s Helios-1 quantum computer.',
  arxiv:'2607.22468',cite:'Koziell-Pipe, Alex and Brewer, Jasmine and Guhit, Jem and Farag, Marwa H. and others'},
 {id:'light',year:2026,title:'Measurement-efficient energy estimator for quantum chemistry of photodynamic materials',
  authors:'Connor Lenihan, Kripa Panchagnula, Luca Erhart, Jem Guhit, Carlo A. Gaggioli, Gabriel Greene-Diniz, et al.',venue:'arXiv preprint · Equal contribution by the first six authors',
  note:'We studied how to estimate energy differences in a light-sensitive material using fewer quantum measurements. I led the AI-assisted search for shorter state-preparation circuits.',
  arxiv:'2610.26689',code:'https://github.com/Quantinuum/MeasurementEfficientEnergyEstimatorDataCode',cite:'Lenihan, Connor and Panchagnula, Kripa and Erhart, Luca and Guhit, Jem and Gaggioli, Carlo A. and Greene-Diniz, Gabriel and others'},
 {id:'thesis',year:2025,title:'Searches for Di-Higgs Production and Measurement of the Higgs Self-Couplings in the HH → bb̄τ⁺τ⁻ Decay Channel at the ATLAS Experiment and Radiation Studies for the Muon Chamber Service Module for ATLAS HL-LHC Upgrade',
  authors:'Jem Aizen Guhit',venue:'PhD thesis · University of Michigan',doi:'10.7302/26858',cite:'Guhit, Jem Aizen',
  note:'My dissertation brings together a search for pairs of Higgs bosons and tests of how detector electronics respond to radiation.'},
 {id:'collision',year:2024,title:'Search for the non-resonant production of Higgs boson pairs via gluon fusion and vector-boson fusion in the bb̄τ⁺τ⁻ final state in proton-proton collisions at √s = 13 TeV with the ATLAS detector',
  authors:'ATLAS Collaboration',venue:'Physical Review D 110, 032012',journal:'Physical Review D',doi:'10.1103/PhysRevD.110.032012',arxiv:'2404.12660',cite:'{ATLAS Collaboration}'},
 {id:'pairs',year:2024,title:'Combination of searches for resonant Higgs boson pair production using pp collisions at √s = 13 TeV with the ATLAS detector',
  authors:'ATLAS Collaboration',venue:'Physical Review Letters 132, 231801',journal:'Physical Review Letters',doi:'10.1103/PhysRevLett.132.231801',arxiv:'2311.15956',cite:'{ATLAS Collaboration}'},
 {id:'network',year:2021,title:'Benchmarking NetBASILISK: a Network Security Project for Science',
  authors:'Jem Guhit, E. Colone, S. McKee, K. Steinhoff, and K. Thomas',venue:'EPJ Web of Conferences 251, 02068',journal:'EPJ Web of Conferences',doi:'10.1051/epjconf/202125102068',cite:'Guhit, Jem and Colone, E. and McKee, S. and Steinhoff, K. and Thomas, K.'}
];
function bib(p){
 const fields={title:'{'+p.title+'}',author:p.cite,year:p.year,journal:p.journal,school:p.id==='thesis'?'University of Michigan':null,doi:p.doi,eprint:p.arxiv,archivePrefix:p.arxiv?'arXiv':null};
 return '@'+(p.id==='thesis'?'phdthesis':p.journal?'article':'misc')+'{'+p.id+p.year+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
function link(label,url){return '<a href="'+url+'">'+label+'</a>'}
// Keep links from the original single-page site usable.
if(page==='home'){
 const anchor=location.hash.slice(1);
 if(['news','publications','contact'].includes(anchor)) location.replace(pageURL(anchor));
 else if(/^talk-\d+$/.test(anchor)) location.replace(pageURL('news')+location.hash);
 else if(publications.some(p=>p.id===anchor)) location.replace(pageURL('publications')+location.hash);
}
const searchItems=publications.map(p=>[pageURL('publications')+'#'+p.id,p.title,
 [p.title,p.year,p.authors,p.venue,p.note,p.journal,p.doi,p.arxiv].join(' ').toLowerCase()]);
const papers=$('#papers');
if(papers) (page==='home'?publications.slice(0,2):publications).forEach(p=>{
 const doi='https://doi.org/'+p.doi, abs='https://arxiv.org/abs/'+p.arxiv;
 const item=document.createElement('article');
 item.className='paper';item.id=p.id;
 item.innerHTML='<img class="art" src="'+base+'assets/'+p.id+'.svg" alt="" width="360" height="240">'+
 '<div><h3>'+link(p.title,p.doi?doi:abs)+'</h3><p>'+p.authors.replace(/Jem (Aizen )?Guhit/,'<strong>$&</strong>')+'</p>'+
 '<p class="venue">'+p.year+' · '+p.venue+'</p>'+(p.note?'<p class="summary">'+p.note+'</p>':'')+
 '<div class="actions">'+(p.arxiv?link('PDF','https://arxiv.org/pdf/'+p.arxiv)+link('arXiv',abs):'')+
 (p.doi?link(p.id==='thesis'?'Thesis':'Publisher',doi):'')+(p.code?link('Code &amp; data',p.code):'')+
 '<button type="button" aria-expanded="false" aria-controls="bib-'+p.id+'">Cite</button></div><pre hidden id="bib-'+p.id+'"></pre></div>';
 const cite=item.querySelector('button'),pre=item.querySelector('pre');pre.textContent=bib(p);
 cite.onclick=()=>{pre.hidden=!pre.hidden;cite.setAttribute('aria-expanded',String(!pre.hidden));cite.textContent=pre.hidden?'Cite':'Hide BibTeX'};
 papers.append(item);
});
searchItems.push([pageURL('home'),'About Jem Guhit','about jem guhit research scientist quantinuum london quantum chemistry michigan mount holyoke cern atlas ai for science'],[pageURL('contact'),'Contact and links','contact email cv github scholar linkedin']);
const find=$('#find'),field=$('#find input');
let newsLoaded=false;
async function loadNews(){
 if(newsLoaded)return;
 let source=document;
 if(page!=='news'){
   const response=await fetch(pageURL('news'));
   if(!response.ok)throw Error('News unavailable');
   source=new DOMParser().parseFromString(await response.text(),'text/html');
 }
 source.querySelectorAll('.news-list li').forEach(li=>{
   const label=li.textContent.trim();
   const date=li.querySelector('time');
   const keywords=[label,date.getAttribute('aria-label'),date.dateTime].join(' ');
   searchItems.push([pageURL('news')+'#'+li.id,label,keywords.toLowerCase()]);
 });
 newsLoaded=true;
}
function results(){
 const words=field.value.trim().toLowerCase().split(/\s+/);
 const hits=searchItems.filter(a=>words.every(w=>a[2].includes(w)));
 const list=$('#hits');
 list.replaceChildren();
 for(const [url,label] of hits){
   const a=document.createElement('a');a.href=url;a.textContent=label;list.append(a);
 }
 if(!hits.length)list.textContent='No matches. Try a topic such as chemistry or Higgs.';
}
field.oninput=results;$('#search').onclick=async()=>{
 field.value='';results();find.showModal();field.focus();
 try{await loadNews();results()}catch{if(!newsLoaded){searchItems.push([pageURL('news'),'News & talks','news talks']);newsLoaded=true;results()}}
};
$('#hits').onclick=e=>{if(e.target.closest('a'))find.close()};
const root=document.documentElement;
const theme=$('#theme');theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));try{localStorage.setItem('jg-mode',root.dataset.theme)}catch(e){}};

// Sweeping particle paths and two interacting wave packets.
const canvas=$('#tracks'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const motionButton=$('#motion');
let width,height,frame=0,last=0,paused=motion.matches;
try{if(!paused)paused=localStorage.getItem('jg-motion')==='off'}catch{}
const colors=['#ffc5de','#ddadef','#ffa1b5','#afc6ff'];
function draw(time){
 const t=time*.00032,w=width,h=height;
 ctx.clearRect(0,0,w,h);
 const haze=ctx.createRadialGradient(w*.69,h*.45,0,w*.69,h*.45,w*.56);
 haze.addColorStop(0,'#ac3f7375');haze.addColorStop(.55,'#81336928');haze.addColorStop(1,'#48204900');ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
 let seed=501;function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
 for(let i=0;i<w*.3;i++){let x=random()*w,y=random()*h,a=random();ctx.fillStyle='rgba(255,230,252,'+(.10+.58*a*a)+')';ctx.beginPath();ctx.arc(x,y,.23+a*.95,0,Math.PI*2);ctx.fill()}
 for(let j=0;j<35;j++){
   const k=(j-17)/17;
   function wave(x){const u=x/w;return h*(.51+.16*Math.sin(u*11+t*.35+k*1.1)+(.08+.27*Math.pow(Math.sin(u*7.7+.6),2))*Math.sin(u*13+k*2.7+t*.39)+k*.08)}
   ctx.strokeStyle=colors[j%4];ctx.globalAlpha=(j%6===0?.64:.23);ctx.lineWidth=(j%6===0?1.12:.64);ctx.beginPath();
   for(let x=0;x<w+4;x+=3)ctx.lineTo(x,wave(x));ctx.stroke();
   if(j%2===0){const x=w*((j*.618+.017*t)%1);ctx.globalAlpha=.94;ctx.beginPath();ctx.fillStyle=colors[j%4];ctx.arc(x,wave(x),1.3+random()*1.7,0,Math.PI*2);ctx.fill()}
 }
 ctx.globalAlpha=1;
}
function tick(t){if(t-last>=48){draw(t);last=t}frame=requestAnimationFrame(tick)}
function reset(){cancelAnimationFrame(frame);const ratio=Math.min(devicePixelRatio||1,2);width=canvas.clientWidth;height=canvas.clientHeight;canvas.width=width*ratio;canvas.height=height*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);draw(0);if(!paused&&!document.hidden&&canvas.getBoundingClientRect().bottom>=0)frame=requestAnimationFrame(tick)}
function setMotion(stop){
 paused=stop;
 motionButton.hidden=false;
 motionButton.classList.toggle('paused',paused);
 motionButton.textContent=paused?'Play motion':'Pause motion';
 document.querySelectorAll('.art').forEach(img=>{
   const src=img.getAttribute('src').split('#')[0]+(paused?'#still':'#play');
   img.setAttribute('src',src);
 });
 reset();
}
motionButton.onclick=()=>{
 setMotion(!paused);
 try{localStorage.setItem('jg-motion',paused?'off':'on')}catch{}
};
new IntersectionObserver(reset).observe(canvas);addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);motion.addEventListener('change',()=>setMotion(motion.matches));setMotion(paused);
