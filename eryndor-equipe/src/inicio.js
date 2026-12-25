let offline = "Online";
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => (offline = "Offline pronto"))
    .catch(() => (offline = "Offline indisponível"));
requestAnimationFrame(draw);
