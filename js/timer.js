let time = 1500;

let interval;

function startTimer(){

clearInterval(interval);

interval=setInterval(()=>{

let minutes=Math.floor(time/60);

let seconds=time%60;

document.getElementById("timer").innerHTML=

`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

if(time<=0){

clearInterval(interval);

alert("Session Complete!");

}

time--;

},1000);

}

function resetTimer(){

clearInterval(interval);

time=1500;

document.getElementById("timer").innerHTML="25:00";

}