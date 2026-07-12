// ===============================
// GET SLIDES
// ===============================

const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");
const slide4 = document.getElementById("slide4");
const slide5 = document.getElementById("slide5");
const slide6=document.getElementById("slide6");
const slide7=document.getElementById("slide7");

const welcomeBtn = document.getElementById("welcomeBtn");
const loyaltyBtn = document.getElementById("loyaltyBtn");
const meetBtn = document.getElementById("meetBtn");
const replyBtn = document.getElementById("replyBtn");
const shayariBtn = document.getElementById("shayariBtn");
const lastBtn=document.getElementById("lastBtn");
// ===============================
// CHANGE SLIDE
// ===============================

function changeSlide(current,next){

current.style.opacity="0";
current.style.transform="scale(.95)";

setTimeout(()=>{

current.classList.remove("active");
current.style.display="none";

next.style.display="flex";

setTimeout(()=>{

next.classList.add("active");

next.style.opacity="1";
next.style.transform="scale(1)";

},80);

},700);

}


// ===============================
// WELCOME BUTTON
// ===============================

welcomeBtn.onclick=()=>{

changeSlide(slide1,slide2);

};


// ===============================
// LOYALTY BUTTON
// ===============================

loyaltyBtn.onclick=()=>{

changeSlide(slide2,slide3);

};


// ===============================
// DISABLE SCROLL
// ===============================

window.addEventListener("wheel",function(e){

e.preventDefault();

},{passive:false});

window.addEventListener("touchmove",function(e){

e.preventDefault();

},{passive:false});

window.addEventListener("keydown", function(e){

if(

e.key==="ArrowUp" ||
e.key==="ArrowDown" ||
e.key==="PageUp" ||
e.key==="PageDown" ||
e.key===" "

){

e.preventDefault();

}

});// ===============================
// MEET BUTTON
// ===============================

meetBtn.onclick = () => {

changeSlide(slide3, slide4);

};


// ===============================
// REPLY BUTTON
// ===============================

replyBtn.onclick = () => {

changeSlide(slide4, slide5);

};
//===================================
// SHAYARI BUTTON
//===================================

shayariBtn.onclick = () => {

changeSlide(slide5,slide6);

};
// ===============================
// LAST BUTTON
// ===============================

lastBtn.onclick = () => {

changeSlide(slide6,slide7);

};
