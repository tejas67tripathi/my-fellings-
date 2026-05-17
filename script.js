const questions=[
"Would u be my wife? ❤",
"Would u want to be happy with me? ❤",
"Would u stay with me forever? ❤",
"Can we build a life together? ❤",
"Do u give me chance to prove my love? ❤"
];

let i=0;
let yes=0;

const q=document.getElementById("question");
const reply=document.getElementById("reply");
const ai=document.getElementById("ai");

const final=document.getElementById("final");
const score=document.getElementById("score");
const finalText=document.getElementById("finalText");
const finalImg=document.getElementById("finalImg");

const music=document.getElementById("music");
const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");

/* MUSIC */
document.body.addEventListener("click",()=>{
music.play();
},{once:true});

/* AI TEXT LOOP */
setInterval(()=>{
let t=[
"She is thinking... ❤",
"Analyzing heart signals...",
"Waiting for response...",
"Emotional sync active..."
];
ai.innerText=t[Math.floor(Math.random()*t.length)];
},2500);

/* TYPE */
function typeText(text,cb){
let idx=0;
q.innerHTML="";
let t=setInterval(()=>{
q.innerHTML+=text[idx];
idx++;
if(idx>=text.length){
clearInterval(t);
cb();
}
},40);
}

typeText(questions[i],()=>{});

/* YES BUTTON PRANK */
yesBtn.addEventListener("mouseover",()=>{
let x=Math.random()*200;
let y=Math.random()*150;
yesBtn.style.transform=`translate(${x}px,${y}px)`;
});

/* ANSWER */
function answer(val){

if(val){
yes++;
reply.innerHTML="❤ Thank you my love ❤";
}else{
reply.innerHTML="💔 It's okay, hope you stay happy 💔";
}

setTimeout(()=>{
reply.innerHTML="";
i++;

if(i<questions.length){
typeText(questions[i],()=>{});
}else{
finalScreen();
}

},1200);

}

/* FINAL */
function finalScreen(){

document.querySelector(".card").classList.add("hide");
final.classList.remove("hide");

score.innerHTML=`Score: ${yes}/5 ❤`;

if(yes>=4){

finalImg.src="yes.jpg";
finalText.innerHTML=
"Thank you for made me your tuiya ❤<br>" +
"You made my world complete ✨";

heartRain();
screenShake();

}else{

finalImg.src="girl2.jpg";
finalText.innerHTML=
"Don't be panic ❤<br>" +
"Stay happy with who makes you smile 💔<br>"+
"just dlt my no. nd also memories then go ahead only with ur happiness";
}

}

/* HEART RAIN */
function heartRain(){

for(let i=0;i<200;i++){

let h=document.createElement("div");
h.innerHTML="❤";
h.classList.add("heart");

h.style.left=Math.random()*100+"vw";
h.style.fontSize=(Math.random()*20+10)+"px";
h.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(h);

setTimeout(()=>h.remove(),5000);

}

}

/* SHAKE */
function screenShake(){
document.body.style.animation="shake 0.5s 5";
setTimeout(()=>document.body.style.animation="",2500);
}

/* WHATSAPP SHARE */
function shareWA(){

let msg=`❤ Love Score: ${yes}/5 | Cinematic Proposal ❤`;

let url=`https://wa.me/917000515458?text=${encodeURIComponent(msg)}`;

window.open(url,"_blank");
}