function jugar(){
  
  let item = sel.value();
    
  if (item != "infinitos") {
    for (i = 0; i < item; i++) {
        getVerso();
    }
  }
  
  if (item == "infinitos"){
    if (barajar.mousePressed()){
      getVerso();
    }
  }
}


function refrescar() {
  background(254, 182, 255);
  tablero();
}



function getVerso() {
  let r = int(random(-1, versos.length));
  let verso = versos[r];
  textSize(14)
  text(verso, 12, posY);
  posY = posY + 20;
}