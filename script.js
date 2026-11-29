const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
const audio=new Audio('assets/ragnar-2.mp3');audio.loop=true;audio.volume=.08;
const mute=document.getElementById('muteBtn'),volume=document.getElementById('volume');
volume.addEventListener('input',()=>audio.volume=Number(volume.value)/100);
mute.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();mute.textContent='🔊'}catch{}}else{audio.pause();mute.textContent='🔇'}});
document.addEventListener('click',()=>{if(audio.paused)audio.play().catch(()=>{})},{once:true});
// Exemple de compte à rebours; modifie la date si besoin.
const target=new Date('2027-01-01T00:00:00+01:00').getTime();
function update(){const d=Math.max(0,target-Date.now());const s=Math.floor(d/1000);document.getElementById('days').textContent=String(Math.floor(s/86400)).padStart(2,'0');document.getElementById('hours').textContent=String(Math.floor(s%86400/3600)).padStart(2,'0');document.getElementById('minutes').textContent=String(Math.floor(s%3600/60)).padStart(2,'0');document.getElementById('seconds').textContent=String(s%60).padStart(2,'0')}update();setInterval(update,1000);
