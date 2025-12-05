// creating an empty array called "images" as a varable 
let images = [];


// preloading images into the "images" array 
function preload() {
  images[0] = loadImage('Flag-1.png');
  images[1] = loadImage('Flag-2.png');
  images[2] = loadImage('Flag-3.png');
  images[3] = loadImage('Flag-4.png');
  images[4] = loadImage('Flag-5.png');
  images[5] = loadImage('Flag-6.png');
  images[6] = loadImage('Flag-7.png');
  images[7] = loadImage('Flag-8.png');
  images[8] = loadImage('Flag-9.png');
  images[9] = loadImage('Flag-10.png');
  images[10] = loadImage('Flag-11.png');
  images[11] = loadImage('Flag-12.png');
  images[12] = loadImage('Flag-13.png');
  images[13] = loadImage('Flag-14.png');
  images[14] = loadImage('Flag-15.png');
  images[15] = loadImage('Flag-16.png');
  images[16] = loadImage('Flag-17.png');
  images[17] = loadImage('Flag-18.png');
  images[18] = loadImage('Flag-19.png');
  images[19] = loadImage('Flag-20.png');
  images[20] = loadImage('Flag-21.png');
  images[21] = loadImage('Flag-22.png');
  

}

function setup() {
  createCanvas(windowWidth,windowHeight);
  background(255);
}

function draw() {
  
  for(i=0; i<=width; i+=72.5){
    for(j=0;j<=height;j+=72.5){
    // calling a random image from my image array 
    image(random(images), i,j, 70,70);
    }
  }
  noLoop();
  filter(DILATE)
  filter(BLUR,1,false)
}

function mouseClicked() {
  redraw();
}