const $=s=>document.querySelector(s);
const song=$('#song'),mute=$('#mute');
let resume=false;

function petal(){
  const p=document.createElement('div');
  p.className='petal';
  p.textContent=['🌹','🌸','💗','✨','🎀'][Math.random()*5|0];
  p.style.left=Math.random()*95+'vw';
  p.style.animationDuration=6+Math.random()*5+'s';
  document.body.append(p);
  setTimeout(()=>p.remove(),11000);
}

$('#open').onclick=()=>{
  song.play().catch(()=>{});
  $('#gate').hidden=true;
  $('main').hidden=false;
  mute.hidden=false;
  setInterval(petal,600);
};

song.onplay=()=>mute.textContent='🎵 Pause';
song.onpause=()=>mute.textContent='🎵 Play';
mute.onclick=()=>song.paused?song.play():song.pause();

// Pause the song while a video plays, then bring it back
const videos=[...document.querySelectorAll('video')];
videos.forEach(v=>{
  v.onplay=()=>{
    videos.filter(o=>o!==v).forEach(o=>o.pause());
    if(!song.paused){resume=true;song.pause();}
  };
  v.onpause=v.onended=()=>{
    if(resume&&videos.every(o=>o.paused||o.ended)){resume=false;song.play();}
  };
});

const reasons=['Your smile.','The way you make me laugh.','How you are completely yourself.','Your silly faces.','You make normal days feel special.','Because you are you.'];
let i=0;
$('#next').onclick=()=>{$('#reason').textContent=reasons[i];i=(i+1)%reasons.length;};

$('#box').onclick=()=>{
  $('#secret').hidden=false;
  $('#box').textContent='💝';
  $('#hint').hidden=true;
  for(let n=0;n<30;n++)setTimeout(petal,n*80);
};

// iPhone Safari won't reliably play embedded video text, so turn it into a file in memory
videos.forEach(v=>{
  const [head,data]=v.getAttribute('src').split('#')[0].split(',');
  if(!head.startsWith('data:'))return;
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  v.src=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))+'#t=0.1';
  v.load();
});
