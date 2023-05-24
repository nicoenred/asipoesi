let versos;
let posY;
let item;
let inp;
let sel;
let resetLienzo;
let barajar;
let font;
  


function preload() {
  versos = loadJSON('versos.json');
  font = loadFont('ruta/a/tu/fuente.ttf');
}

function setup() {
  createCanvas(420, 1200);
  
  background(248, 168, 197);
  
  posY = 170;
  drawStaticText();
  inp = createInput("");
  inp.position(10, 50);
  inp.size(200, 20);

  sel = createSelect();
  sel.position(155, 82);
  sel.option("0", 0);
  sel.option("1", 1);
  sel.option("2", 2);
  sel.option("3", 3);
  sel.option("4", 4);
  sel.option("5", 5);
  sel.option("6", 6);
  sel.option("7", 7);
  sel.option("8", 8);
  sel.option("9", 9);
  sel.option("10", 10);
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
  background(254, 182, 255);
  drawStaticText();
}

function getVerso() {
  let r = int(random(0, versos.versos.length));
  let verso = versos.versos[r];
  textSize(14);
  text(verso, 12, posY);
  posY = posY + 20;
}


