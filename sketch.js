let versos;
let posY;
let item;
let inp;
let sel;
let resetLienzo;
let barajar;

function preload() {
  versos = loadJSON('versos.json');
}

function setup() {
  let canvas = createCanvas(480, 600);
  canvas.parent('block');
  
  background(248, 168, 197);
  
  posY = 170;
  drawStaticText();
  inp = createInput("");
  inp.position(10, 50);
  inp.size(200, 20);

  sel = createSelect();
  sel.position(155, 82);
  for (let i = 0; i <= 10; i++) {
    sel.option(i.toString(), i);
  }
  sel.option("infinitos", Infinity);

  resetLienzo = createButton("volver a intentar");
  resetLienzo.position(70, 110);
  resetLienzo.mousePressed(refrescar);

  barajar = createButton("barajar");
  barajar.position(10, 110);
  barajar.mousePressed(jugar);
}

function draw(){
  
}

function drawStaticText() {
  textSize(12);
  text("Hacé tu pregunta en el cuadro de abajo:", 10, 40);
  text("Para la respuesta necesito", 10, 95);
  text("verso/s", 227, 95);
}

function jugar(){
  item = sel.value();
  if (item != Infinity) {
    for (let i = 0; i < item; i++) {
        getVerso();
    }
  }
  else {
    getVerso();
  }
}

function refrescar() {
  inp.value("");
  sel.selected("0");
  posY = 170;
  background(random(200,260), random(150,200), random(255));
  drawStaticText();
}

function getVerso() {
  let r = int(random(0, versos.versos.length));
  let verso = versos.versos[r];
  textSize(14);
  text(verso, 12, posY);
  posY = posY + 20;
}


