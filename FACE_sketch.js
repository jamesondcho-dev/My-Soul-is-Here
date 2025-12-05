let pictureList = [];
let pictureList1 = [];
let pictureList2 = [];
let pictureList3 = [];
let pictureList4 = [];

////////////////////////////////////////////////
function setup() {
  createCanvas(850, 1000);
  //scaleCanvas(0.6);
  noLoop()
}

///////////////////////////////////////////////
function preload() {
  var imgCount = 4;
  
  //base image
  for (var t = 0; t < imgCount; t++) {
    pictureList[t] = loadImage("Base-" + (1 + t) + ".png");
  }
  
  //mouth
  for (var i = 0; i < imgCount; i++) {
    pictureList1[i] = loadImage("Sucker-" + (1 + i) + ".png");
  }
  
//nose
  for (var y = 0; y < imgCount; y++) {
    pictureList2[y] = loadImage("Sniffer-" + (1 + y) + ".png");
  }
  //lefteye
  for (var p = 0; p < imgCount; p++) {
    pictureList3[p] = loadImage("Lefteye-" + (1 + p) + ".png");
  }
    //righteye
  for (var r = 0; r < imgCount; r++) {
    pictureList4[r] = loadImage("Righteye-" + (1 + r) + ".png");
  }
}


//////////////////////////////////////////////
function draw() {

  
    //base
  imageMode(CENTER);
  let randoImg = random(pictureList);
  image(randoImg, width / 2, height / 2);
  
  //mouth
  imageMode(CENTER);
  let randoImg1 = random(pictureList1);
  image(randoImg1, width / 2, height / 2);
  
   //nose
  imageMode(CENTER);
  let randoImg2 = random(pictureList2);
  image(randoImg2, width / 2, height / 2);
  
   //lefteye
  imageMode(CENTER);
  let randoImg3 = random(pictureList3);
  image(randoImg3, width / 2, height / 2);
  
//right
  imageMode(CENTER);
  let randoImg4 = random(pictureList4);
  image(randoImg4, width / 2, height / 2);
}






////////////////////////////////////////////////////////
// scale canvas
function scaleCanvas(displayScale) {
  canvas.style.setProperty("transform", "scale(" + displayScale + ")");
  canvas.style.setProperty("transform-origin", "left top");
}

//redraw upon click
function mouseClicked() {
  redraw();
}