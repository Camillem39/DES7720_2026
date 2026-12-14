// ======= CHANGE CE CHIFFRE POUR TESTER (1 à 5) =======
//const ETAPE = 5;
// 1 : image + main + pince
// 2 : zones (visibles pour vérifier)
// 3 : un son par zone, changement net
// 4 : fondu progressif entre les zones (découpe cachée)
// 5 : fondu avec tes propres fichiers son
// ======================================================

const COLONNES = 2;
const LIGNES = 2;
let image1 = null;
let voirZones = false; // touche D pour afficher / cacher

function preload() {
  chargerModele();
}

function setup() {
  createCanvas(800, 600);
  demarrerMain();
  loadImage("image.jpg", (img) => { image1 = img; },
    () => console.log("image.jpg introuvable"));
    creerSons(COLONNES * LIGNES, true);
    //if (ETAPE >= 3) creerSons(COLONNES * LIGNES, ETAPE === 5);
  //voirZones = ETAPE === 2 || ETAPE === 3;
}

function draw() {
  if (image1) image(image1, 0, 0, width, height);
  else background(60);

  lireMain();
  if (voirZones) dessinerZones();
  jouerZones();
  //if (ETAPE >= 3) jouerZones();
  dessinerCurseur();

  if (!audioPret) message("Clique une fois pour activer le son");
  //if (ETAPE >= 3 && !audioPret) message("Clique une fois pour activer le son");
  else if (!mainVisible) message("Montre ta main à la caméra");
}

// Volume de la zone (col, lig) selon la position de la main
function volumeZone(col, lig) {
  const l = width / COLONNES;
  const h = height / LIGNES;

  //if (ETAPE === 3) {
  // const dedans = floor(doigtX / l) === col && floor(doigtY / h) === lig;
  //return dedans ? 1 : 0;
  //}

  // Au bord de l'image, on reste à plein volume
  const x = constrain(doigtX, l / 2, width - l / 2);
  const y = constrain(doigtY, h / 2, height - h / 2);

  // 1 au centre de la zone, 0 au centre de la zone voisine
  const px = max(0, 1 - abs(x - (col + 0.5) * l) / l);
  const py = max(0, 1 - abs(y - (lig + 0.5) * h) / h);
  return sqrt(px * py); // la racine évite un "creux" au milieu du fondu
}

function jouerZones() {
  for (let lig = 0; lig < LIGNES; lig++) {
    for (let col = 0; col < COLONNES; col++) {
      const i = lig * COLONNES + col;
      const v = pince && mainVisible ? volumeZone(col, lig) : 0;
      reglerVolume(i, v, true);
      //reglerVolume(i, v, ETAPE === 5);
    }
  }
}

function dessinerZones() {
  const l = width / COLONNES;
  const h = height / LIGNES;
  for (let lig = 0; lig < LIGNES; lig++) {
    for (let col = 0; col < COLONNES; col++) {
      stroke(255);
      noFill();
      rect(col * l, lig * h, l, h);
      noStroke();
      fill(255);
      textSize(20);
      textAlign(LEFT, TOP);
      const v = "  volume " + nf(volumeZone(col, lig), 1, 2);
      //const v = ETAPE >= 3 ? "  volume " + nf(volumeZone(col, lig), 1, 2) : "";
      text("Zone " + (lig * COLONNES + col + 1) + v, col * l + 10, lig * h + 10);
    }
  }
}

function dessinerCurseur() {
  if (!mainVisible) return;
  noStroke();
  fill(255, 200);
  circle(doigtX, doigtY, pince ? 20 : 45);
}

function message(txt) {
  noStroke();
  fill(0, 160);
  rect(0, height - 40, width, 40);
  fill(255);
  textSize(18);
  textAlign(CENTER, CENTER);
  text(txt, width / 2, height - 20);
}

function mousePressed() {
  activerAudio(true);
  //if (ETAPE >= 3) activerAudio(ETAPE === 5);
}

function keyPressed() {
  if (key === "d" || key === "D") voirZones = !voirZones;
}
