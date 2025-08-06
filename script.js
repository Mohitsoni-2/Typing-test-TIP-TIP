let spans = document.querySelectorAll(".word span");

texts = [text1,text2,text3,text4,text5,customTest];
let index = 0;

let refresh = document.querySelector("#refresh_icon");
let typingTest = document.querySelector("#typing-test");

function renderText(index){
    typingTest.innerHTML  = "";

    texts[index].split(" ").forEach((word)=>{
    const div = document.createElement("div");
    div.classList.add("word");

    word.split("").forEach((char)=>{
        const span = document.createElement("span");
        span.textContent = char;
        div.appendChild(span);
    });
    
    const spaceSpan = document.createElement("span");
    spaceSpan.textContent = " ";
    div.appendChild(spaceSpan);

    typingTest.appendChild(div);
})


  spans = document.querySelectorAll(".word span");
}

renderText(index);
refresh.addEventListener("click",()=>{
    index = (index+1)%texts.length;
    renderText(index); 
});



let currentIndex = 0;
let correctChar= 0;
let totalChar = 0;
let incorrectChar = 0;
let firstKeyPress  =0;
document.addEventListener("keydown",(e)=>{
    const key = e.key;
    if(key.length != 1) return;
    
    const currentSpan  = spans[currentIndex];
    if(!currentSpan) return;
    
    if(firstKeyPress === 0){
        startTimer();
        firstKeyPress = 1;
    }
    totalChar++;
    if(key === currentSpan.textContent){
        currentSpan.classList.add("correct");
        correctChar++;
    }
    else{
        currentSpan.classList.add("incorrect");
        incorrectChar++;
    }
    currentSpan.classList.remove("cursor");
    currentIndex++;

    if(spans[currentIndex]){
        spans[currentIndex].classList.add("cursor");
    }
})

//setting pannal

let custom = document.querySelector("#custom p");
let time = document.querySelector("#time p");
let word = document.querySelector("#word p");
let valueDivs = document.querySelectorAll("#value div");
let selected = 30;

time.addEventListener("click",()=>{
    time.style.color = "yellow";
    word.style.color = "rgb(128, 126, 126)";
    custom.style.color = "rgb(128, 126, 126)";
    
    valueDivs.forEach(div=>{
        div.addEventListener("click",()=>{
            valueDivs.forEach(div =>{
                div.style.color = "rgb(128, 126, 126)"
            })   // this remove previous selected

            div.style.color  = "yellow";

            selected  = parseInt(div.id);
        })
    })

});

word.addEventListener("click",()=>{
    word.style.color = "yellow";
    time.style.color = "rgb(128, 126, 126)";
    custom.style.color = "rgb(128, 126, 126)";

});

custom.addEventListener("click",()=>{
    custom.style.color = "yellow";
    word.style.color = "rgb(128, 126, 126)";
    time.style.color ="rgb(128, 126, 126)";
    
    customTest = prompt("enter your custom text!");
    texts[5] = customTest;
    renderText(5);


});





let wpm = document.querySelector("#wpm");


let timer = 0;
let timeInterval = 0;
let speed = 0;
let rowSpeed = 0;
let acc = 0;
function startTimer(){
    timer = 0;
    timeInterval = setInterval(()=>{
        timer++;
        if (timer === selected){
            speed= (correctChar*60)/(5*timer); 
            rowSpeed = (totalChar*60)/(5*timer);
            acc = (correctChar/totalChar)*100;

            localStorage.setItem("acc",acc)
            localStorage.setItem("rowspeed",rowSpeed);
            localStorage.setItem("speed",Math.round(speed));
            localStorage.setItem("time",timer);
            localStorage.setItem("incorrectChar",incorrectChar);
            localStorage.setItem("correctChar",correctChar);
            window.location.href = "secondPage.html"
        
            
        }
    },1000)
}

window.addEventListener("keydown", function (e) {
  if ((e.code === "Space" || e.key === " ") &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA") {
    e.preventDefault(); // ✅ Stops scroll
  }
});
  
