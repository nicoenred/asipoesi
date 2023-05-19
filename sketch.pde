var versos = ["que verso te habrá tocado", "será este el primero", "quien sabe verdaderdamente", "las cosas que empiezan", "Este poema", "no va a ser el fuego", "que arrase con todo","a pesar de las voluntades ajenas","para ayudar de una extraña forma","que todo salga lo mejor posible","mi día es", "como una larga trenza", "caen las palabras","un día pierdo la fe","un día tengo fe","la fe y la falta de fe","El grillo no se pregunta", "si existe el cielo", "si habrá espacio para él", "Es otoño", "El romance ha acabado", "Aun así, canta", "Si puede, entre en una casa", "por el resquicio más pequeño de la puerta", "Canta despacio y más despacio", "de pronto, nada", "debe de significar algo","no sé qué", "sin duda no significa", "durante toda su vida", "Tantas veces miré la tele", "Subirse a la tendencia por un punto de raiting", "que te cancele el progresismo digital", "Perder la dignidad ante todo", "mañana se van a olvidar", "La confusión es total", "La mística se volvió un like", "perfume de country, perfume caro", "técnica operativa", "el terreno que se predia fuego", "la ruta se llena de niebla", "en la plata diluvia", "Ese contenido ya no existe", "la delgada linea de matar la metáfora", "Tomar la pastilla azul", "la mayor falta de respeto", "evitar más de 250 caracteres", "webcam con cinta scotch", " ciclón extratropical", "días de sopa y culo en la estufa", "los años que llegan vienen escondidos", "Que tengas un buen jueves", "Mejor que tengas un buen año", "puede que tengas nuevos mensajes sin leer","Menos mal que llegó la lluvia", "Todo estaba tan oscuro", "un rezo sin dios", "metaverso de oportunidades","a san junipero quisiera invitarte", "si de amor un 0 y un 1 entendieran", "un mundo nuevo se podría inventar", "mirar con precaución", "No abras la heladera descalzo", "Mucho objeto", "baldosa floja", "nisiquiera el tarot te va a poder salvar", "es mala amante la fama", "no hay que pensar", "espacio en blanco", "compartir la mirada", "puede significar", "un estado psicológico compartido", "una identidad más profunda", "dos acontedimientos inesperados", "ocurre al mismo tiempo", "cuanto tenias", "corpiño deportico", "mochila cargada", "tuca vencida" ];

function setup() {
  size(1200, 1200);
  var barajar;
  var resetLienzo;
  var posY
  tablero();
}

function draw(){
  resetLienzo.mousePressed(refrescar);
  barajar.mousePressed(jugar);
}


function tablero() {
  posY = 170;
  background(254, 182, 255);
  textSize(12);

  text("Hacé tu pregunta en el cuadro de abajo:", 10, 40);

  inp = createInput("...");
  inp.position(10, 50);
  inp.size(200);

  text("Para la respuesta necesito", 10, 95);

  sel = createSelect();
  sel.position(155, 82);
  sel.option("");
  sel.option("0");
  sel.option("1");
  sel.option("2");
  sel.option("3");
  sel.option("4");
  sel.option("5");
  sel.option("6");
  sel.option("7");
  sel.option("8");
  sel.option("9");
  sel.option("10");
  sel.option("infinitos");
  sel.selected("¿Cuántos versos vas a necesitar?");

  text("verso/s", 227, 95);

  resetLienzo = createButton("volver a intentar");
  resetLienzo.position(70, 110);

  barajar = createButton("barajar");
  barajar.position(10, 110);
}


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


