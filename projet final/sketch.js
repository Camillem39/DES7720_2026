// ===================== RÉGLAGES =====================
const COLONNES = 2;
const LIGNES = 2;
const SAISONS = ["hiver", "printemps", "ete", "automne"]; // 1, 2, 3, 4
const DUREE_SEJOUR = 3000; // ms à rester sur une case pour changer de saison
const DUREE_FONDU = 1500;  // ms pour que le nouveau morceau d'image apparaisse
// ====================================================

let images = [];
let chargees = [false, false, false, false];
let zones = [];             // une par case : saison affichée
let prochaineSaison = 2;    // la première case changée prend l'été (index 2)
let zoneActuelle = -1;
let debutSejour = 0;
let sejourEpuise = false;
let voirZones = false;      // touche D pour afficher / cacher

function preload() {
  chargerModele();
}

function setup() {
  createCanvas(800, 600);
  demarrerMain();

  for (let s = 0; s < SAISONS.length; s++) {
    images[s] = loadImage(SAISONS[s] + ".jpg",
      () => { chargees[s] = true; },
      () => console.log("Image introuvable : " + SAISONS[s] + ".jpg"));
  }

  // Au départ, les 4 cases montrent le printemps (index 1)
  for (let i = 0; i < COLONNES * LIGNES; i++) {
    zones[i] = { saison: 1, precedente: 1, debutFondu: -DUREE_FONDU };
  }
  creerSons();
}

function draw() {
  background(20);
  lireMain();
  gererSejour();
  dessinerImages();
  jouerSaisons();

  if (voirZones) dessinerGrille();
  dessinerSquelette();
  dessinerCurseur();

  if (!audioPret) message("Clique une fois pour activer le son");
  else if (!mainVisible) message("Montre ta main à la caméra");
}

// ---------- Quelle case ? Depuis combien de temps ? ----------
function zoneDeLaMain() {
  const col = constrain(floor(doigtX / (width / COLONNES)), 0, COLONNES - 1);
  const lig = constrain(floor(doigtY / (height / LIGNES)), 0, LIGNES - 1);
  return lig * COLONNES + col;
}

function gererSejour() {
  // Pas de pince = pas de chrono (il repart de zéro au prochain pincement)
  if (!mainVisible || !pince) {
    zoneActuelle = -1;
    return;
  }
  const z = zoneDeLaMain();

  // Changement de case : le chrono repart de zéro
  if (z !== zoneActuelle) {
    zoneActuelle = z;
    debutSejour = millis();
    sejourEpuise = false;
    return;
  }

  // 5 secondes sur la même case : la saison suivante apparaît
  if (!sejourEpuise && millis() - debutSejour >= DUREE_SEJOUR) {
    const zone = zones[z];
    while (prochaineSaison === zone.saison) {
      prochaineSaison = (prochaineSaison + 1) % SAISONS.length;
    }
    zone.precedente = zone.saison;
    zone.saison = prochaineSaison;
    zone.debutFondu = millis();
    prochaineSaison = (prochaineSaison + 1) % SAISONS.length;
    sejourEpuise = true; // il faut quitter la case pour relancer un chrono
  }
}

// ---------- Images ----------
function dessinerImages() {
  for (let i = 0; i < zones.length; i++) {
    const col = i % COLONNES;
    const lig = floor(i / COLONNES);
    const zone = zones[i];
    const t = constrain((millis() - zone.debutFondu) / DUREE_FONDU, 0, 1);
    dessinerMorceau(zone.precedente, col, lig, 255);
    dessinerMorceau(zone.saison, col, lig, t * 255);
  }
}

// Affiche le morceau (col, lig) de l'image d'une saison
function dessinerMorceau(saison, col, lig, alpha) {
  const l = width / COLONNES;
  const h = height / LIGNES;
  if (!chargees[saison]) {
    noStroke();
    fill(60);
    rect(col * l, lig * h, l, h);
    return;
  }
  const img = images[saison];
  const sl = img.width / COLONNES;
  const sh = img.height / LIGNES;
  tint(255, alpha);
  image(img, col * l, lig * h, l, h, col * sl, lig * sh, sl, sh);
  noTint();
}

// ---------- Sons ----------
// Volume de chaque saison : la somme des cases (pondérées par la distance) où elle apparaît
function volumesSaisons() {
  const l = width / COLONNES;
  const h = height / LIGNES;
  const x = constrain(doigtX, l / 2, width - l / 2);
  const y = constrain(doigtY, h / 2, height - h / 2);
  const poids = [0, 0, 0, 0];

  for (let i = 0; i < zones.length; i++) {
    const col = i % COLONNES;
    const lig = floor(i / COLONNES);
    const px = max(0, 1 - abs(x - (col + 0.5) * l) / l);
    const py = max(0, 1 - abs(y - (lig + 0.5) * h) / h);
    poids[zones[i].saison] += px * py;
  }
  return poids.map(sqrt); // la racine garde un volume agréable pendant le fondu
}

function jouerSaisons() {
  const volumes = volumesSaisons();
  for (let s = 0; s < SAISONS.length; s++) {
    reglerVolume(s, pince && mainVisible ? volumes[s] : 0);
  }
}

// ---------- Aide au test (touche D) ----------
function dessinerGrille() {
  const l = width / COLONNES;
  const h = height / LIGNES;
  for (let i = 0; i < zones.length; i++) {
    const col = i % COLONNES;
    const lig = floor(i / COLONNES);
    noFill();
    stroke(255);
    rect(col * l, lig * h, l, h);
    noStroke();
    fill(255);
    textSize(20);
    textAlign(LEFT, TOP);
    let txt = SAISONS[zones[i].saison];
    if (i === zoneActuelle && !sejourEpuise) {
      txt += "  " + nf((millis() - debutSejour) / 1000, 1, 1) + " s";
    }
    text(txt, col * l + 10, lig * h + 10);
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
  activerAudio();
}

function keyPressed() {
  if (key === "d" || key === "D") voirZones = !voirZones;
}
