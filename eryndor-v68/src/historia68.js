// O ninho de Íris • os ovos viajam com a missão, sem ocupar a mochila.
function bagTalk68(){
  const traveler=p,title="Bolsa de Íris";
  const here=()=>p===traveler&&p.vale.zone===9&&p.ridge.silk&&silkNear()===title;
  if(!here())return;
  if(p.nest68===2)return dialog(title,"Uma muda de arruda brotou na costura. No forro, Íris bordou três ovos e deixou a agulha de lado.");
  const trail="Saia da Gruta a oeste. Na Serra, siga para nordeste da fenda até o <strong>Ninho de seda</strong> entre as raízes.";
  if(p.nest68===1)return dialog(title,"Os três ovos já estão com você.<br><br>"+trail);
  dialog(title,"Três ovos tremem entre ramos de arruda. Num retalho, a letra de Íris. “Carreguei os ovos até aqui sem ouvir nada. Agora eles batem. Leve um por vez ao ouvido.”<br><br>"+trail,[
    ["Levar os ovos",()=>{
      if(!here()||p.nest68)return;
      p.nest68=1;
      return ()=>dialog("O ninho de Íris","Você envolve os ovos no forro de arruda. Toc, toc. O terceiro responde baixinho.<br><br>"+trail);
    }]
  ]);
}
function nestTalk68(){
  if(!nearNest68())return;
  const traveler=p,title="Ninho de seda";
  if(p.nest68===2)return dialog(title,"Três cascas pulsam sob a seda. Um fio novo corre pela rocha até um veio de minério.<br><br>+1 minério por coleta, para sempre.");
  if(!p.ridge.silk)return dialog(title,"A seda foi cortada rente à raiz. Um fio leva à <strong>Fenda na rocha</strong>, a sudoeste. Procure Íris na Gruta.");
  if(p.nest68!==1)return dialog(title,"Três marcas vazias na seda. Entre pela fenda a sudoeste e abra a <strong>Bolsa de Íris</strong> no lugar do casulo.");
  dialog(title,"Toc, toc. As raízes devolvem o som. Há três covinhas na seda, do tamanho exato dos ovos.",[
    ["Devolver os ovos",()=>{
      if(p!==traveler||!nearNest68()||p.nest68!==1)return;
      if(!returnEggs68())return say("Confira o estoque de peixes antes da entrega");
      return ()=>dialog("O ninho de Íris","Você encaixa o último ovo. Um fio se estica e revela um veio na pedra. Ao lado, Íris deixou um embrulho para a viagem.<br><br><strong>+2 peixes</strong> e <strong>+1 minério por coleta</strong> para sempre.");
    }]
  ]);
}
