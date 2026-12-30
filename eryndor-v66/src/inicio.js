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

// Só uma cópia da partida deve avançar. Uma aba antiga em segundo plano
// não pode apagar a entrega recém-concluída ao disparar pagehide.
function staleTab65(){
  if(loadFailed)return;
  try{
    if(localStorage.getItem("elden66")===lastWrite65)return;
  }catch{return}
  loadFailed=true;
  saved=false;
  dialog("Partida em outra aba","Outra aba mudou esta partida. Para proteger o progresso, esta cópia parou de salvar. Feche a outra aba antes de retomar aqui.");
  $("card").classList.add("stale");
  const reload=$("card").lastElementChild;
  reload.textContent="Recarregar partida";
  reload.onclick=()=>location.reload();
}
addEventListener("storage",event=>{
  if(event.key===null||event.key==="elden66")staleTab65();
});
