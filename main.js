const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'))}
const items=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible')}})},{threshold:.1});
items.forEach(item=>observer.observe(item));
async function loadJSON(path){const res=await fetch(path);return res.json()}
async function fillStandings(){const el=document.querySelector('[data-standings]');if(!el)return;try{const data=await loadJSON('data/standings.json');el.innerHTML=data.teams.map((t,i)=>`<tr><td>${i+1}</td><td>${t.team}</td><td>${t.wins}</td><td>${t.losses}</td><td>${t.points}</td></tr>`).join('')}catch(e){el.innerHTML='<tr><td colspan="5">Standings data will appear here after the first update.</td></tr>'}}
async function fillSchedule(){const el=document.querySelector('[data-schedule]');if(!el)return;try{const data=await loadJSON('data/schedule.json');el.innerHTML=data.matches.map(m=>`<tr><td>${m.date}</td><td>${m.event}</td><td>${m.status}</td><td><span class="badge">${m.type}</span></td></tr>`).join('')}catch(e){el.innerHTML='<tr><td colspan="4">Schedule data will appear here after the first update.</td></tr>'}}
fillStandings();fillSchedule();
