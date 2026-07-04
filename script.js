// ==============================
// Open Surprise
// ==============================

const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");
const finalPage = document.getElementById("final");
const finishBtn = document.getElementById("finishBtn");

// ==============================
// Book Opening Animation
// ==============================

const bookPage = document.getElementById("bookPage");
const book = document.querySelector(".book");
const bgMusic = document.getElementById("bgMusic");

startBtn.addEventListener("click", () => {

    // Hide welcome page
    welcome.classList.add("hidden");

    // Show book
    bookPage.classList.remove("hidden");

    // Open book after 500ms
    setTimeout(() => {
        book.classList.add("open");
    }, 500);

    // Show surprise page after animation
    setTimeout(() => {

        bookPage.classList.add("hidden");

        surprise.classList.remove("hidden");

        startTyping();

        // Play music
        if(bgMusic){
            bgMusic.play().catch(() => {});
        }

    }, 2500);

});

// ==============================
// Love Letter (Typewriter Effect)
// ==============================

const message = `Happy Monthsary, My Love ❤️

Another month has passed, and my heart still chooses you every single day.

Thank you for being my happiness, my comfort, my safe place, and my greatest blessing.

Every laugh we've shared, every memory we've made, and every challenge we've overcome together makes me love you even more.

No matter where life takes us, I promise to always support you, respect you, and love you with all my heart.

Thank you for staying.

Thank you for loving me.

Happy Monthsary, My Beautiful Love.

I love you endlessly. ❤️`;

const typing = document.getElementById("typing");

let index = 0;

function startTyping(){

    typing.innerHTML="";

    index=0;

    typeLetter();

}

function typeLetter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}




// ==============================
// Final Surprise
// ==============================

finishBtn.addEventListener("click",()=>{

surprise.classList.add("hidden");

finalPage.classList.remove("hidden");

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ==============================
// Floating Hearts
// ==============================

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.opacity=Math.random();

heart.style.pointerEvents="none";

heart.style.animation="floatUp 6s linear forwards";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}

setInterval(createHeart,500);

// ==============================
// Floating Heart Animation
// ==============================

const style=document.createElement("style");

style.innerHTML=`

@keyframes floatUp{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-110vh);

opacity:0;

}

}

`;

document.head.appendChild(style);