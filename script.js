const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");
const start = document.querySelector(".start");
const reset = document.querySelector(".reset");


let timer = null;
let hr ;
let min ;
let sec ;

start.addEventListener("click", () => {
    if (timer) return;

     hr = Number(hours.value) || 0;
     min = Number(minutes.value) || 0;
     sec = Number(seconds.value) || 0;

     min+=Math.floor(sec/60);
     sec=sec%60;

     hr+=Math.floor(min/60);
     min=min%60

    timer = setInterval(() => {
        //for stopwatch

        //         sec++;
        // if (sec === 60) {
        //     sec = 0;
        //     min++
        // }

        // if (min === 60) {
        //     min = 0;
        //     hr++
        // }

        //for countdown

        if (hr === 0 && min === 0 && sec === 0) {
            clearInterval(timer);
            timer = null;
            alert("Time's Up!");
            return;
        }
        if (sec > 0) {
            sec--
        } else if (min > 0) {
            min--
            sec = 59
        } else if (hr > 0) {
            hr--
            min = 59;
            sec = 59;
        }

        hours.value = String(hr);
        minutes.value = String(min);
        seconds.value = String(sec);
    }, 1000)
})


reset.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    hr="";
    min ="";
    sec ="";
    hours.value = "";
    minutes.value = "";
    seconds.value = "";
});




