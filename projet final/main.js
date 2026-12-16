// Tout ce qui concerne la caméra et la main
let video, handPose;
let mains = [];
let doigtX = 0, doigtY = 0;
let pince = false;
let mainVisible = false;

function chargerModele() {
  handPose = ml5.handPose({ flipped: true, maxHands: 1 });
}

function demarrerMain() {
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  handPose.detectStart(video, (resultats) => { mains = resultats; });
}

function lireMain() {
  mainVisible = mains.length > 0; 
  if (!mainVisible) {
  pince = false;
  return;
  }
  const m = mains[0]; 
  const pouce = m.thumb_tip;
  const index = m.index_finger_tip;

  // Position = milieu entre le pouce et l'index (lissée pour moins trembler)
  const x = ((pouce.x + index.x) / 2) * width / 640;
  const y = ((pouce.y + index.y) / 2) * height / 480;
  doigtX = lerp(doigtX, x, 0.4);
  doigtY = lerp(doigtY, y, 0.4);

  // Écart comparé à la taille de la main : marche de près comme de loin
  const taille = dist(m.wrist.x, m.wrist.y, m.middle_finger_mcp.x, m.middle_finger_mcp.y);
  const ecart = dist(pouce.x, pouce.y, index.x, index.y) / taille;
  if (ecart < 0.35) pince = true;
  if (ecart > 0.55) pince = false;

}

function dessinerSquelette() {
  if (!mainVisible) return;
  const points = mains[0].keypoints;
  const sx = width / 640;
  const sy = height / 480;

  // Les traits des doigts
  stroke(255);
  strokeWeight(3);
  for (const [a, b] of handPose.getConnections()) {
    line(points[a].x * sx, points[a].y * sy, points[b].x * sx, points[b].y * sy);
  }

  // Les points
  noStroke();
  fill(0, 255, 120);
  for (const p of points) {
    circle(p.x * sx, p.y * sy, 10);
  }
  strokeWeight(1);

}