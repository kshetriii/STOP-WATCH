let timerDisplay = document.querySelector('.timerDisplay');
let stopBtn = document.getElementById('stopBtn');
let startBtn = document.getElementById('startBtn');
let resetBtn = document.getElementById('resetBtn');

// chose id because there are 3 button inside the btn class js will get confused

let msec = 0;
let ssec = 0;
let mins = 0;

let timerId = null; // we placed here null because we have to store something here in the future but now it should be null.

startBtn.addEventListener('click',function(){
    if(timerId !== null){
        clearInterval(timerId);
    }
    timerId = setInterval(startTimer,10);
});

stopBtn.addEventListener('click',function(){
   clearInterval(timerId);
});

resetBtn.addEventListener('click',function(){
   clearInterval(timerId);
   timerDisplay.innerHTML = '00 : 00 : 00';
   msec = ssec = mins = 0;
});

function startTimer(){
    msec++;
    if(msec == 100){
        msec = 0;
        ssec++;
        if(ssec == 60){
            ssec = 0;
            mins++;
        }
    }

    let msecString = msec < 10 ? `0${msec}` : msec;
    let ssecString = ssec < 10 ? `0${ssec}` : ssec;
    let minsString = mins < 10 ? `0${mins}` : mins;

/*    let msecString;
    if(msec < 10){
        msecString = `0${msec}`;
    }
    else{
        msecString = msec;
    }
yo 5 line ko code mathi conditional statement syntax ma 1 line ma xa */


timerDisplay.innerHTML = `${minsString} : ${ssecString} : ${msecString}`;
}


