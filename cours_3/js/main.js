
let font; 
let number = 0;

function preload() {
}

function setup() {

createCanvas(640, 640);
textFont("Faster One");
fill(255, 106, 0);
textSize(150);
textAlign(CENTER, CENTER);
text(number, width/2, height/2);

}

function showNumber() {
    number = number + 1;
}

function draw() {
    background(56, 109, 243);
    text(number, width/2, height/2);
    showNumber();
}

function mousePressed() {
}
