// Tout ce qui concerne le son : un fichier par saison (voir SAISONS dans sketch.js)
let sons = [];
let audioPret = false;

function creerSons() {
  for (let s = 0; s < SAISONS.length; s++) {
    sons[s] = loadSound(
      SAISONS[s] + ".mp3",
      (son) => { if (audioPret) { son.setVolume(0); son.loop(); } },
      () => console.log("Fichier introuvable : " + SAISONS[s] + ".mp3")
    );
  }
}

// Le navigateur exige un clic avant de jouer du son
function activerAudio() {
  if (audioPret) return;
  userStartAudio();
  for (const son of sons) {
    if (son.isLoaded()) { son.setVolume(0); son.loop(); }
  }
  audioPret = true;
}

function reglerVolume(i, volume) {
  if (!audioPret || !sons[i] || !sons[i].isLoaded()) return;
  sons[i].setVolume(volume, 0.1);
}
