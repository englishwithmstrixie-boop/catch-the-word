
const game=document.getElementById("game");
const basket=document.getElementById("basket");
const target=document.getElementById("target");
const scoreEl=document.getElementById("score");
let score=0,bx=370,current;

game.addEventListener("mousemove",e=>{
 const r=game.getBoundingClientRect();
 bx=Math.max(0,Math.min(r.width-50,e.clientX-r.left-25));
 basket.style.left=bx+"px";
});

function spawn(){
 document.querySelectorAll(".word").forEach(n=>n.remove());
 current=vocabulary[Math.floor(Math.random()*vocabulary.length)];
 target.textContent=current.emoji+" "+current.vi;
 const item=document.createElement("div");
 item.className="word";
 item.textContent=current.en;
 item.style.left=Math.random()*700+"px";
 item.style.top="0px";
 game.appendChild(item);
 let y=0;
 const t=setInterval(()=>{
  y+=4;
  item.style.top=y+"px";
  if(y>440){
    const x=item.offsetLeft;
    if(x<bx+40 && x+60>bx){
      score+=10;
      scoreEl.textContent="Score: "+score;
    }
    clearInterval(t);
    spawn();
  }
 },20);
}
spawn();
