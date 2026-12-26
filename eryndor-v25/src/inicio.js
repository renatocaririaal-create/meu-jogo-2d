let offline = "Online";
if (location.protocol === "file:") offline = "Arquivo local";
else if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => (offline = "Offline pronto"))
    .catch(() => (offline = "Offline indisponível"));
if (loadFailed) dialog("Falha ao carregar", "A partida original foi preservada. O salvamento está desativado nesta sessão. Recarregue para tentar novamente.");
if(!loadFailed && !p.prologue) prologue();
requestAnimationFrame(draw);
