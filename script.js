let time = 25;

setInterval(() => {

    if(time > 0){
        time--;
    }

    document.querySelector(".timer-box h2").innerHTML =
    "00:" + (time < 10 ? "0"+time : time);

},1000);let seconds = 30;

const timer = document.getElementById("timer");

setInterval(() => {

if(seconds > 0){

seconds--;

}else{

seconds = 30;

}

timer.innerHTML = `00:${seconds < 10 ? "0" + seconds : seconds}`;

},1000);