
let font; 
let number = 0;

function preload() {
}

function setup() {

createCanvas(640, 640);

setTimeout(showNumber, 5000);
setInterval(showNumber, 3000);

textFont("Faster One");
fill(255, 106, 0);
textSize(150);
textAlign(CENTER, CENTER);
text(number, width/2, height/2);

}

function draw() {
    background(56, 109, 243);
    text(number, width/2, height/2);
   // showNumber();
}

function showNumber() {
    number = number + 1;
    
console.log("WOW");
}

function mousePressed() {
}
