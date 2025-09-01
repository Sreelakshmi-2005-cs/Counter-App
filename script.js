let CountDisplay=document.getElementById("count");
let count=0;
let incbutton=document.getElementById("increase");
let decbutton=document.getElementById("decrease");
let resetbutton=document.getElementById("reset");
incbutton.onclick=function(){
    count++;
    CountDisplay.innerText=count;

};
decbutton.onclick=function(){
    count--;
    CountDisplay.innerText=count;
};
resetbutton.onclick=function(){
    count=0;
    CountDisplay.innerText=count;

};
