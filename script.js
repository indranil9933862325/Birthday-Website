// ===========================
// Elements
// ===========================

const loader = document.getElementById("loader");
const startBtn = document.getElementById("startBtn");
const photo = document.getElementById("birthdayPhoto");
const bgMusic = document.getElementById("bgMusic");
const voice = document.getElementById("voice");
const cake = document.getElementById("cake");
const fireBtn = document.getElementById("fireworkBtn");

// ===========================
// Loader
// ===========================

window.onload = () => {

setTimeout(() => {

loader.style.opacity = "0";
loader.style.transition = "1s";

setTimeout(() => {

loader.style.display = "none";

},1000);

},2500);

};

// ===========================
// Start Button
// ===========================

startBtn.addEventListener("click",()=>{

document.getElementById("main").scrollIntoView({

behavior:"smooth"

});

bgMusic.play();

confetti({

particleCount:250,

spread:180,

origin:{y:0.6}

});

});

// ===========================
// Photo Click
// ===========================

photo.addEventListener("click",()=>{

voice.play();

photo.style.transform="scale(1.1) rotateY(360deg)";

setTimeout(()=>{

photo.style.transform="";

},1200);

confetti({

particleCount:350,

spread:200

});

});

// ===========================
// Cake Click
// ===========================

cake.addEventListener("click",()=>{

cake.innerHTML="🎂✨";

confetti({

particleCount:500,

spread:360,

origin:{y:0.6}

});

});

// ===========================
// Fireworks Button
// ===========================

fireBtn.addEventListener("click",()=>{

fireworks();

});

// ===========================
// Fireworks Function
// ===========================

function fireworks(){

let duration=8000;

let end=Date.now()+duration;

(function frame(){

confetti({

particleCount:8,

angle:60,

spread:55,

origin:{x:0}

});

confetti({

particleCount:8,

angle:120,

spread:55,

origin:{x:1}

});

if(Date.now()<end){

requestAnimationFrame(frame);

}

})();

}
// ===========================
// Floating Hearts
// ===========================

setInterval(() => {

let heart = document.createElement("div");

heart.innerHTML = "❤️";

heart.style.position = "fixed";
heart.style.left = Math.random() * 100 + "vw";
heart.style.bottom = "-50px";
heart.style.fontSize = (20 + Math.random() * 30) + "px";
heart.style.animation = "floatUp 6s linear";
heart.style.pointerEvents = "none";

document.body.appendChild(heart);

setTimeout(() => {

heart.remove();

},6000);

},400);

// ===========================
// Floating Balloons
// ===========================

setInterval(() => {

let balloon = document.createElement("div");

balloon.innerHTML = "🎈";

balloon.style.position = "fixed";
balloon.style.left = Math.random() * 100 + "vw";
balloon.style.bottom = "-50px";
balloon.style.fontSize = (30 + Math.random() * 25) + "px";
balloon.style.animation = "floatUp 10s linear";
balloon.style.pointerEvents = "none";

document.body.appendChild(balloon);

setTimeout(() => {

balloon.remove();

},10000);

},1200);

// ===========================
// Countdown
// ===========================

const birthday = new Date("August 8, 2026 00:00:00").getTime();

setInterval(() => {

let now = new Date().getTime();

let gap = birthday - now;

let d = Math.floor(gap / (1000*60*60*24));
let h = Math.floor((gap % (1000*60*60*24)) / (1000*60*60));
let m = Math.floor((gap % (1000*60*60)) / (1000*60));
let s = Math.floor((gap % (1000*60)) / 1000);

document.getElementById("days").innerHTML = d;
document.getElementById("hours").innerHTML = h;
document.getElementById("minutes").innerHTML = m;
document.getElementById("seconds").innerHTML = s;

},1000);

// ===========================
// Gift Button
// ===========================

document.getElementById("giftBtn").onclick = () => {

document.getElementById("giftMessage").style.display = "block";

confetti({

particleCount:600,

spread:360

});

};

// ===========================
// Typing Effect
// ===========================

const text =
"🎉 Happy Birthday Dear Monalisa Patra ❤️ Wishing You Happiness, Love, Success & A Wonderful Future.";

let index = 0;

function typing(){

if(index < text.length){

document.getElementById("typingText").innerHTML += text.charAt(index);

index++;

setTimeout(typing,60);

}

}

typing();

// ===========================
// Stars
// ===========================

for(let i=0;i<120;i++){

let star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

document.getElementById("stars").appendChild(star);

}

// ===========================
// Love Button
// ===========================

document.getElementById("loveBtn").onclick=()=>{

confetti({

particleCount:800,

spread:360,

origin:{y:.6}

});

alert("🎂 Happy Birthday Monalisa ❤️\n\nMay your life always be filled with happiness, success and love.\n\nFrom Your Loving Brother 💖");

};

// ===========================
// floatUp Animation
// ===========================

const style = document.createElement("style");

style.innerHTML = `

@keyframes floatUp{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);