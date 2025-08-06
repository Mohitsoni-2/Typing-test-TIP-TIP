let wordspeed  = document.querySelector("#wpmShow p");
wordspeed.textContent= localStorage.getItem("speed");

let rowSpeed = document.querySelector("#row p");
rowSpeed.textContent= localStorage.getItem("rowspeed");

let accuracy = document.querySelector("#acc p");
accuracy.textContent= Math.round(localStorage.getItem("acc"))+ "%";

let time = document.querySelector("#time p");
time.textContent = localStorage.getItem("time");

let char = document.querySelector("#char p");
char.textContent = localStorage.getItem("correctChar") +"/"+localStorage.getItem("incorrectChar");

