// Original live INDRUM intro timing, transition, session key and reduced-motion behaviour.
const intro=document.getElementById('intro');
const closeIntro=()=>{intro.classList.add('hide');try{sessionStorage.setItem('indrumIntroSeen','1')}catch(e){}};
let seen=false;try{seen=sessionStorage.getItem('indrumIntroSeen')==='1'}catch(e){}
if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches)closeIntro();else setTimeout(closeIntro,2100);
document.getElementById('skipIntro').onclick=closeIntro;
