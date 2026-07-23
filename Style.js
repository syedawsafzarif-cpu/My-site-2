// =========================
// LOADING SCREEN
// =========================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 2200);

});




// =========================
// 3D CARD TILT EFFECT
// =========================

const card = document.getElementById("card");


document.addEventListener("mousemove", (e)=>{


    let x = (window.innerWidth / 2 - e.clientX) / 25;

    let y = (window.innerHeight / 2 - e.clientY) / 25;



    card.style.transform =
    `
    rotateY(${x}deg)
    rotateX(${y}deg)
    `;


});



document.addEventListener("mouseleave",()=>{

    card.style.transform =
    `
    rotateY(0deg)
    rotateX(0deg)
    `;

});







// =========================
// MUSIC BUTTON
// =========================


const music = document.getElementById("music");


let playing = false;



function toggleMusic(){


    if(playing){

        music.pause();

        playing=false;

    }


    else{

        music.play();

        playing=true;

    }

}







// =========================
// DARK / LIGHT MODE
// =========================


function toggleTheme(){


    document.body.classList.toggle("light");


}







// =========================
// VISITOR COUNTER
// =========================


let visitors =
localStorage.getItem("visitors");



if(!visitors){

    visitors = 1;

}

else{

    visitors++;

}



localStorage.setItem(
"visitors",
visitors
);



document.getElementById("count").innerHTML =
visitors;







// =========================
// STATUS SWITCHER
// =========================


let status =
document.querySelector(".status");



let modes = [

"Online",

"AFK",

"Offline"

];


let index=0;



setInterval(()=>{


    index++;


    if(index >= modes.length){

        index=0;

    }



    status.innerHTML =
    `
    <span></span>
    ${modes[index]}
    `;



    let dot =
    status.querySelector("span");



    if(modes[index]=="Online"){

        dot.style.background="#00ff66";

        dot.style.boxShadow=
        "0 0 15px #00ff66";

    }



    if(modes[index]=="AFK"){

        dot.style.background="yellow";

        dot.style.boxShadow=
        "0 0 15px yellow";

    }



    if(modes[index]=="Offline"){

        dot.style.background="red";

        dot.style.boxShadow=
        "0 0 15px red";

    }



},8000);







// =========================
// CLICK RIPPLE EFFECT
// =========================


document.addEventListener("click",(e)=>{


let ripple =
document.createElement("div");


ripple.className="ripple";


ripple.style.left =
e.clientX+"px";


ripple.style.top =
e.clientY+"px";


document.body.appendChild(ripple);



setTimeout(()=>{

ripple.remove();

},600);


});