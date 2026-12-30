// The drawings are local and omit the question, including on exported cards.
const ReadingCards = (() => {
  const ivory = "#fff3d9", gold = "#efcc91", ink = "#063231";
  const practice = [
    "打开备忘录，补完「我最希望的是……」。",
    "打开那份快做完的文件，补齐最后一处空白。",
    "给这条事实标上日期，留作下次判断的依据。",
    "打开日历，给那个步骤留出一段空白时间。",
    "把待办里最大的一项拆成两件，先勾掉第一件。",
    "把现在的问题写在纸上，今天就用这一版。",
    "关掉消息提醒，去窗边站一会儿。",
    "打开空白文档，写下第一版，哪怕只有三行。",
    "把那条犹豫着要发的消息先存进草稿。",
    "给想尝试的事约一次体验，暂时只约一次。",
    "现在就设一个三天后的提醒，写上这件事。",
    "给自己留一晚，明早再读一次手里的方案。",
    "圈出那个词，换成一件你亲眼见到的事。",
    "合上参考资料，动手做一个自己的版本。",
    "先存一份副本，在副本上试一次新做法。",
    "下一次回应请求时，说清自己能做到哪一步。",
    "如果还没拿定主意，先回一句「明天答复你」。",
    "放下屏幕，找一找窗外最远的一棵树。",
    "把下一步要用的东西放到桌上。",
    "打开日历，看看这件事会占用哪段时间。",
    "给等你回复的人发一条简短的进度消息。",
    "在日历上为它腾一个位置，移走一项次要安排。",
    "倒一杯温水，喝完再回来处理眼前的事。",
    "约对方聊一会儿，先说一件具体发生的事。"
  ];

  function sheet(height, offset) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = height * 3;
    canvas.setAttribute("role", "img");
    const ctx = canvas.getContext("2d");
    ctx.scale(3, 3);
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 360, height);
    if (cardLandscape.naturalWidth) {
      ctx.drawImage(cardLandscape, 0, offset, 360, 360 * cardLandscape.naturalHeight / cardLandscape.naturalWidth);
    }
    function wash(stops) {
      const fade = ctx.createLinearGradient(0, 0, 0, height);
      for (const [p, alpha] of stops) fade.addColorStop(p, "rgba(2,31,31," + alpha + ")");
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 360, height);
    }
    function label(text, x, y, size, color=ivory, width=310, align="center") {
      ctx.fillStyle = color;
      ctx.font = size + 'px "Songti SC","STSong","Noto Serif CJK SC",serif';
      ctx.textAlign = align;
      ctx.fillText(text, x, y, width);
    }
    function rule(y) {
      ctx.fillStyle = "#eac68a92";
      ctx.fillRect(26,y,140,.6);
      ctx.fillRect(194,y,140,.6);
      ctx.save(); ctx.translate(180,y); ctx.rotate(Math.PI/4); ctx.fillRect(-2,-2,4,4); ctx.restore();
    }
    return {canvas, ctx, label, rule, wash};
  }

  function bookmark() {
    const page = answers.indexOf(answerText.textContent);
    const {canvas, ctx, label, rule, wash} = sheet(480, -75);
    wash([[0,.06],[.45,.22],[.68,.05],[.81,.87],[1,.98]]);
    ctx.strokeStyle = "#e9c7869c"; ctx.lineWidth = .65;
    ctx.strokeRect(10,10,340,460);
    const number = String(page + 1).padStart(2, "0");
    label("答 案 之 书    /    第 " + number + " 页", 27, 37, 12, gold, 225, "left");
    const quote = answers[page];
    const lines = quote.replace("先把真正想要的东西", "先把真正想要的东西|")
      .replace("写下手头这件事", "写下手头这件事|")
      .replace("完美的计划", "完美的计划|")
      .replace("真正的机会", "真正的机会|").match(/[^，。；！？|]+[，。；！？]?/g);
    const size = Math.min(34, 302 / Math.max(...lines.map(line=>line.length)));
    const spacing = size * 1.53;
    ctx.fillStyle = ivory;
    ctx.shadowColor = "#001509"; ctx.shadowBlur = 12;
    lines.forEach((line,i)=>brushText(ctx, line, 180 + size*.23, 181 + (i-(lines.length-1)/2)*spacing, size));
    ctx.shadowBlur = 0;
    rule(350);
    label("今 天 可 以 试 试", 180, 379, 12, gold);
    label(practice[page], 180, 409, 16, ivory, 308);
    const now = new Date();
    label([now.getFullYear(), now.getMonth()+1, now.getDate()].join("  ·  "),27,450,12,gold,160,"left");
    ctx.fillStyle = ivory;
    brushText(ctx,"问象室",285,451,17,1);
    ctx.fillStyle="#a64029"; ctx.fillRect(317,435,16,18);
    label("静",325,448,12);
    canvas.setAttribute("aria-label",quote + " " + practice[page]);
    return canvas;
  }

  function portrait({origin, changed, moving, movingCount}) {
    const {canvas,ctx,label,wash,rule} = sheet(366, -86);
    canvas.className = "cast-portrait";
    wash([[0,.16],[.43,.03],[.69,.66],[.86,.94],[1,.98]]);
    const { now, direction } = SmallActions.portrait(origin, changed);
    const move = movingLabel(moving);
    canvas.setAttribute("aria-label", [origin.fullName, move, movingCount ? "变为"+changed.name : "", now, direction].filter(Boolean).join("。"));
    label("第 " + origin.number + " 卦", 19, 28, 12, gold, 75, "left");
    label("问 象 室", 341, 28, 12, gold, 75, "right");
    ctx.save(); ctx.translate(180, 109);
    function ring(r, color, width) {
      ctx.strokeStyle=color; ctx.lineWidth=width;
      ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.stroke();
    }
    function bar(full, w, h, y) {
      if (full) ctx.fillRect(-w/2,y,w,h);
      else { ctx.fillRect(-w/2,y,w*.41,h); ctx.fillRect(w*.09,y,w*.41,h); }
    }
    const mist=ctx.createRadialGradient(0,0,0,0,0,94);
    mist.addColorStop(0,"#204a40"); mist.addColorStop(.65,"#052e2d"); mist.addColorStop(1,"#06323140");
    ctx.fillStyle=mist; ctx.beginPath();ctx.arc(0,0,94,0,Math.PI*2);ctx.fill();
    ring(94,"#eac18ba0",.75); ring(90,"#eac18b70",.5);
    ring(62,"#eac18ba0",.6); ring(58,"#eac18b87",.5);
    for (let i=0;i<64;i++) {
      ctx.fillStyle=i%4 ? "#f7d49680" : gold;
      ctx.fillRect(-.42,-93,.84,i%4?2.7:5.5); ctx.rotate(Math.PI/32);
    }
    dialBits.forEach(bits=>{
      const lit = [origin.upper,origin.lower].includes(trigramMeta[bits].name);
      ctx.fillStyle=lit?ivory:"#ebc586b0";
      [...bits].forEach((bit,i)=>bar(bit==="1",21,2.65,-71-i*5));
      if(lit) {ctx.fillStyle=gold;ctx.beginPath();ctx.arc(0,-65.5,1.8,0,Math.PI*2);ctx.fill();}
      ctx.rotate(Math.PI/4);
    });
    origin.lines.forEach((line,i)=>{
      ctx.fillStyle=moving[i] ? "#ff9968" : "#ffdf9d";
      const y=27-i*12;
      bar(line,62,6,y);
      if(moving[i]) {ctx.beginPath();ctx.arc(38,y+3,2.5,0,Math.PI*2);ctx.fill();}
    });
    ctx.restore();
    ctx.fillStyle=ivory;ctx.shadowColor="#041f17";ctx.shadowBlur=9;
    if(movingCount) {
      brushText(ctx,origin.name,104,238,30,1);
      label("→",180,232,20,gold);
      ctx.fillStyle=ivory; brushText(ctx,changed.name,256,238,30,1);
    } else brushText(ctx, origin.name,180,239,33,2);
    label(origin.upper+"上 · "+origin.lower+"下　 /　"+move,180,263,13,gold);
    ctx.shadowBlur=0;
    rule(279);
    label(now,180,312,19,ivory,320);
    label(direction,180,341,16,gold,317);
    return canvas;
  }

  function actionsCard(reading) {
    const {canvas,ctx,label,wash,rule} = sheet(480,-78);
    wash([[0,.18],[.34,.65],[1,.95]]);
    label("问 象 室    /    今 日 行 动", 24, 38, 13,gold,260,"left");
    const {origin,changed,recommendedIndices}=smallActionReading;
    ctx.fillStyle=ivory;
    brushText(ctx,origin.name,180,102,32,1);
    label(SmallActions.portrait(origin,changed).direction,180,136,16);
    const titles = [];
    recommendedIndices.forEach((index,i)=>{
      const a = reading.items[index], y=162+i*90;
      titles.push(a.title);
      rule(y); label(completedSmallActions.has(a.id) ? "✓" : "0"+(i+1),39,y+47,19,gold);
      label(a.title,68,y+39,17,ivory,265,"left");
      label(a.source.role+" · "+a.source.hex.name+"　 /　"+a.duration,68,y+65,12,gold,260,"left");
    });
    rule(432);label("选一件适合今天的事",180,460,13,gold);
    canvas.setAttribute("aria-label",titles.join("，"));
    return canvas;
  }

  function preview(card, title, reading) {
    card.className="note-card";
    // The site's flat-coin renderer is independent of host-specific sharing.
    const host = typeof window.WenxiangMini?.cardActions === "function" && window.WenxiangMini;
    const actions = host ? host.cardActions(card, reading) : [];
    if (!host && "download" in document.createElement("a")) {
      actions.push({label:"保存图片",run:()=>{
        const link=document.createElement("a");
        link.download="问象室-"+title+".png";
        link.href=card.toDataURL("image/png");
        link.click();
      }});
    }
    const message = actions.length ? "" : "可以截图留存这张图。";
    actions.push({label:"返回",run:SpaceUI.hide});
    SpaceUI.show({title,message,content:[card],actions});
  }
  document.querySelector("#answer-card").addEventListener("click",()=>preview(bookmark(),"今日书签",null));
  document.querySelector("#action-card").addEventListener("click",()=>{
    if (!smallActionReading) return;
    const reading=SmallActions.build({...smallActionReading,context:document.querySelector("#small-actions-context").value});
    preview(actionsCard(reading),"今日行动",reading);
  });
  document.querySelector("#view-portrait").addEventListener("click",()=>{
    if (smallActionReading) preview(portrait(smallActionReading),"此刻卦象",smallActionReading);
  });
  return {portrait};
})();
