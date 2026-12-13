// Tout ce qui concerne le son
let sons = [];
let audioPret = false;
const NOTES = [220, 277, 330, 440, 554, 659];

// Étapes 3 et 4 : des notes de test. Étape 5 : tes fichiers son1.mp3, son2.mp3...
function creerSons(nombre, avecFichiers) {
  for (let i = 0; i < nombre; i++) {
    if (avecFichiers) {
      sons[i] = loadSound("son" + (i + 1) + ".mp3",
        (s) => { if (audioPret) { s.setVolume(0); s.loop(); } },
        () => console.log("Fichier introuvable : son" + (i + 1) + ".mp3"));
    } else {
      sons[i] = new p5.Oscillator("sine");
      sons[i].freq(NOTES[i % NOTES.length]);
    }
  }
}

// Le navigateur exige un clic avant de jouer du son
function activerAudio(avecFichiers) {
  if (audioPret) return;
  userStartAudio();
  for (const s of sons) {
    if (avecFichiers) {
      if (s.isLoaded()) { s.setVolume(0); s.loop(); }
    } else {
      s.amp(0);
      s.start();
    }
  }
  audioPret = true;
}

function reglerVolume(i, volume, avecFichiers) {
  if (!audioPret || !sons[i]) return;
  if (avecFichiers) {
    if (sons[i].isLoaded()) sons[i].setVolume(volume, 0.1);
  } else {
    sons[i].amp(volume * 0.3, 0.1);
  }
}
