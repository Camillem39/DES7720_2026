
let font; 
//let number = 0;
let points;
let ellipseSize;


//function preload() {}

async function setup() {

createCanvas(640, 640);
font = await loadFont("./assets/fonts/Kenia-Regular.ttf");

//setTimeout(showNumber, 5000);
//setInterval(showNumber, 3000);

textSize(100);
textFont("Kenia-Regular");
textAlign(CENTER, CENTER);
fill(255, 106, 0);
points = font.textToPoints("Hello World", width/2, height/2, {sampleFactor: 0.2})
console.log(points);
//text(number, width/2, height/2);

}; 

function draw() {
    background(56, 109, 243);
    //text(number, width/2, height/2);
   // showNumber();

for (let p of points){
    let d = dist(mouseX, mouseY, p.x, p.y);
    ellipseSize = map(d, 0, 100, 3, 10);
    ellipse(p.x, p.y, ellipseSize);
};

};



//function showNumber() {
    //number = number + 1;}

//function mousePressed() {}
