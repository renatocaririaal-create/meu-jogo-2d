let finger;
function move(e) {
  let a = $("stick").getBoundingClientRect(),
    x = e.clientX - a.left - a.width / 2,
    y = e.clientY - a.top - a.height / 2,
    n = Math.max(27, Math.hypot(x, y));
  v = [x / n, y / n].map((k) => (Math.abs(k) < 0.16 ? 0 : k));
  $("knob").style.transform =
    "translate(" + v[0] * 27 + "px," + v[1] * 27 + "px)";
}
$("stick").onpointerdown = (e) => {
  if (finger != null) return;
  finger = e.pointerId;
  e.currentTarget.setPointerCapture(finger);
  move(e);
};
$("stick").onpointermove = (e) => {
  if (e.pointerId === finger) move(e);
};
$("stick").onlostpointercapture = () => {
  finger = null;
  v = [0, 0];
  $("knob").style.transform = "";
};
$("hit").onpointerdown = (e) => {
  held = true;
  e.currentTarget.setPointerCapture(e.pointerId);
  attack(false);
};
$("hit").onlostpointercapture = () => (held = false);
$("spell").onpointerdown = () => attack(true);
oncontextmenu = (e) => e.preventDefault();
onkeydown = (e) => {
  let k = e.key.toLowerCase();
  if (k === " " && !paused() && e.target !== $("stats")) e.preventDefault();
  if (e.repeat) return;
  if(k==="escape" && paused() && $("card").classList.contains("opening"))return $("card").lastElementChild.click();
  if(k==="escape"&&paused()&&$("card").classList.contains("stale"))return;
  if (k === "escape") $("modal").hidden = true;
  if (paused()) return;
  keys[k] = 1;
  if (k === "e") interact();
  if (k === "shift") dash();
  if (k === "r") swapWeapon();
  if (k === "f") blockNow();
  if (k === "q") attack(true);
  if (k === "b") openPack();
  if (k === "m") localAtlas();
  if (k === "h") quickHeal();
  if (k === " ") attack(false);
};
onkeyup = (e) => delete keys[e.key.toLowerCase()];
onblur = () => {
  save();
  resetInput();
};
onpagehide = () => {
  resetInput();
  save();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    resetInput();
    save();
  }
});
setInterval(save, 2000);
