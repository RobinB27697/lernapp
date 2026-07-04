
let name = "";
let index = 0;

function start(){

    name = document.getElementById("nameInput").value.trim();

    if(!name){
        alert("Bitte einen Namen eingeben.");
        return;
    }

    localStorage.setItem("lernapp_name", name);

    index = 0;

    document.getElementById("start").classList.add("hidden");
    document.getElementById("trainer").classList.remove("hidden");

    showLetter();
}
function showLetter(){
    document.getElementById("letter").innerHTML = name[index];
    clearCanvas(); // 👈 wichtig: Canvas reset bei jedem Buchstaben
}

function nextLetter(){

    index++;

    if(index >= name.length){
        document.getElementById("trainer").classList.add("hidden");
        document.getElementById("finish").classList.remove("hidden");
        return;
    }

    showLetter();
}
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;

// Stift einstellen
ctx.lineWidth = 6;
ctx.lineCap = "round";
ctx.strokeStyle = "#000";

// Maus
canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseleave", stopDraw);
canvas.addEventListener("mousemove", draw);

// Touch
canvas.addEventListener("touchstart", (e) => {
    startDraw(e.touches[0]);
});

canvas.addEventListener("touchend", stopDraw);

canvas.addEventListener("touchmove", (e) => {
    draw(e.touches[0]);
});

function startDraw(e){
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(getX(e), getY(e));
}

function stopDraw(){
    drawing = false;
}

function draw(e){
    if(!drawing) return;

    ctx.lineTo(getX(e), getY(e));
    ctx.stroke();
}

function getX(e){
    return e.clientX - canvas.getBoundingClientRect().left;
}

function getY(e){
    return e.clientY - canvas.getBoundingClientRect().top;
}
function clearCanvas(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
function loadSavedName(){

    const saved = localStorage.getItem("lernapp_name");

    if(saved){

        name = saved;

        document.getElementById("nameInput").value = name;

        document.getElementById("start").classList.add("hidden");
        document.getElementById("trainer").classList.remove("hidden");

        showLetter();
    }
}
window.onload = function(){
    loadSavedName();
}
function resetName(){

    localStorage.removeItem("lernapp_name");

    name = "";
    index = 0;

    document.getElementById("trainer").classList.add("hidden");
    document.getElementById("finish").classList.add("hidden");

    document.getElementById("start").classList.remove("hidden");

    document.getElementById("nameInput").value = "";
}