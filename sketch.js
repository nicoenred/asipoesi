function setup() {
  createCanvas(1200, 1200);
  var barajar;
  var resetLienzo;
  var posY
  tablero();
}

function draw(){
  resetLienzo.mousePressed(refrescar);
  barajar.mousePressed(jugar);
}
