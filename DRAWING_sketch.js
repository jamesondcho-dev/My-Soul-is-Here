//instructions
//click and drag to draw
//click any button to rest canvas

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255);
  colorMode(HSB);
  text ('click and drag to draw',10,20)
    text ('click any button to reset canvas',10,30)
 // strokeWeight(5);
}


//function drawEraser(){
  //strokeWeight(100);
  //stroke(bgColor);
  //line(mouseX, mouseY, pmouseX, pmouseY);}
 


function mouseDragged() {
   let currentStrokeWeight = map(mouseX, 0.5, width, random(2,3), random(3,4));
  strokeWeight(currentStrokeWeight);
  stroke(0);
  line(mouseX, mouseY, pmouseX, pmouseY);
}



//press key to erase
function keyPressed() {
  if (key==='SPACE'){
   // fill(255)
    //square(10,displayHeight,displayWidth)
  reset()
  }
  else {
    background(255)
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}