// Symbolic prompts, not predictions or health assessments. All actions stay optional and small.
const SmallActions = (() => {
  // Observable outcomes, not promises about mood, health or fortune.
  const actions = {
    water: ["倒一杯水放在手边","照顾自己",1,"接一杯平时喜欢喝的水。","坐下来喝几口，剩下的放在手边。","水就在手边，随时可以喝","照料自己，可以从最容易满足的一点需要开始。"],
    walk: ["下楼散一会儿步","离开屏幕",5,"带上钥匙，走到楼下。","绕着一栋楼走一圈，或沿着有树荫的路走一段。","你换了个环境","脚步动起来，也给绷紧的思绪留一点空间。"],
    move: ["站起来活动肩背","照顾自己",3,"把手机放下，慢慢舒展手臂。","按舒服的幅度转一转肩膀和手腕。","你给久坐按了暂停","把停滞的姿势换成轻松的动作。"],
    window: ["去窗边看一会儿远处","离开屏幕",2,"锁上屏幕，走到窗边。","找一片远处的树冠，或看一朵云慢慢飘过去。","眼睛离开了屏幕","换个距离，也能换个看事情的角度。"],
    desk: ["腾出一块空桌面","身边秩序",3,"把最近用完的三件东西收起来。","擦干净这块地方，只留下马上会用的东西。","空出了一个工作位置","让眼前的东西各归其位，给下一件事腾地方。"],
    cup: ["洗好刚用过的杯子","照顾自己",2,"把杯子带到水槽边，冲洗干净。","把它放回杯架，或重新泡一杯茶。","杯子可以再用了","一个小小的收尾，也在照顾接下来的自己。"],
    clothes: ["收好一件散放的衣服","身边秩序",2,"选椅背或床边最碍事的那一件。","干净的挂好，待洗的放进洗衣篮。","一件衣服有了去处","先减掉一处看得见的负担。"],
    bed: ["整理今晚休息的地方","照顾自己",3,"铺平被子，拍松枕头。","把床上多余的东西挪走。","休息的位置收拾好了","给自己留一个能安心停下来的地方。"],
    files: ["把散落的项目文件放到一起","电脑任务",3,"新建一个以项目命名的文件夹。","把桌面上相关的三份个人文件放进去。","文件集中在一处","把分散的材料收拢，下一次接手就容易多了。"],
    backup: ["给当前版本留一份副本","电脑任务",1,"保存正在编辑的文件。","另存一份，在文件名里加上日期和版本号。","已有可回退的版本","保留已有成果，下一步就有了试错空间。"],
    idea: ["用一张图讲清最近的思路","电脑任务",5,"新建一页文档，在左边贴上手头的草图或截图。","右边补两句话，写清这版解决了什么、哪里还卡着。","留下了一页思路说明","把零散想法放在一起，别人也能看懂你的进展。"],
    focus: ["关掉干扰，做完眼前这一段","电脑任务",5,"保存进度，收起无关的网页。","挑一个看得见的结束点，比如写完这段或补完这一列。","手头的工作有了进展","把力气集中到能做完的一步。"],
    tabs: ["收起几个暂时用不到的网页","电脑任务",2,"把之后要用的网页放进同一组书签。","关掉已经保存的标签页，留下正在用的那一个。","标签页少了","少几个来回切换的地方，给注意力留点余地。"],
    rename: ["给一份草稿换个清楚的名字","电脑任务",1,"找一份名字含糊的草稿。","把文件名改成日期、主题和当前进展。","草稿更好找了","名字写清楚，来回确认版本的次数就少了。"],
    screen: ["擦干净手边的屏幕","身边秩序",2,"锁定屏幕，用干净的软布轻擦。","收好软布，重新打开正在看的内容。","屏幕干净了","先让眼前的视野清爽一点。"],
    read: ["翻出一份相关的旧资料","查找线索",3,"打开一份和这个问题有关的笔记或文章。","读完最相关的那一段，标出能直接用的一句话。","找到一条参考","从已有的经验里找一条能借力的线索。"],
    ask: ["把卡住的地方发给一个人","人与人",3,"找一个熟悉这件事的人，告诉他你已经试过什么。","问一句「如果只改一个地方，你会先动哪里？」","提出了一次具体求助","把问题问得具体，别人更容易帮上忙。"],
    thanks: ["发一句具体的感谢","人与人",1,"找到上次帮过你的人。","给他发一句「谢谢你上次帮我……」，说说那件事带来的改变。","表达了谢意","让对方知道他的帮助落在了哪里。"],
    help: ["替身边的人搭把手","人与人",3,"问问身边的人「这个我可以帮忙吗？」","对方愿意的话，接手一个小环节，或者递去需要的东西。","提供了一次照应","合作常从一次具体的照应开始。"],
    invite: ["约一个人周末散步","人与人",2,"找一个你想见的人。","给出具体的时间和地点，比如「周六下午一起去公园走走吗？」","发出了一次邀请","一起走一段，话也更容易说出口。"],
    calendar: ["给周末留段自由时间","周末安排",2,"打开日历，选一个没有安排的时段。","写下想去的地方，比如河边、书店或附近公园。","给自己留出了时间","把想要的节奏放进日程里。"],
    ticket: ["挑一场周末想去的活动","周末安排",5,"找一场感兴趣的展览、演出或烟花活动。","核对日期和地点，把活动页存进收藏夹，或分享给想一起去的人。","收藏了一个去处","有了具体的去处，邀约更容易成行。"],
    charge: ["给出门要用的设备充电","照顾自己",1,"看看耳机、手机或相机的电量。","给需要的设备接上电源。","备好了常用工具","把下一次出发需要的东西提前备好。"],
    mute: ["把一个闲聊群暂时静音","留出空间",1,"挑一个没有紧急事项的闲聊群。","把消息提醒关一会儿，留出一段清静时间。","少了一处打扰","给注意力划一道边界。"],
    demo: ["交出一个可以试用的版本","工作推进",5,"挑出已经能跑通的一个环节，录一小段屏幕或截张图。","发给一起做事的人，请他试一次，告诉你在哪停住。","有了可看的样例","让一件还在讨论的事变得看得见、试得了。"],
    scope: ["约定这次先交哪一部分","工作推进",3,"列出对方最急用的那部分。","把范围和交付时间一起发过去，确认是否够用。","交付边界更清楚了","把有限的时间留给最关键的交付。"],
    sync: ["约一次短碰面，把分工说清楚","工作推进",3,"把需要一起做的那一步圈出来。","约上对方，一起定好谁先做、谁来接，什么时候交接。","约好了下一次配合","让一件事有明确的接手人。"],
    quiet: ["给自己留一段空白时间","留出空间",2,"打开今天的日历，选一段空档。","把它留给自己，暂时收起不急的提醒。","日程里有了一段空白","留出余量，才接得住新的变化。"],
    listen: ["留一段只听对方说话的时间","人与人",2,"发一句「我想听听你的感受，你什么时候方便？」","约一个双方都自在的时间，先听对方说完。","给对方留出了表达空间","让另一种看法有机会被听见。"],
    boundary: ["说清你能答应的部分","人与人",3,"打开那条还没想好怎么回的消息。","用「我可以……，剩下的我们再约时间」写一句自己的回复。","表达了边界","把愿意做和暂时做不到的部分分开说。"],
    draft: ["把想说的话先写成草稿","人与人",3,"打开备忘录，用一句话写下刚刚发生的事。","再写一句「我希望下次……」，等自己准备好了再发。","留下了一版表达","给情绪留点缓冲，重要的话才容易被听清。"],
    check: ["核对一条最影响决定的信息","做决定",3,"找到最初的消息、日历或说明。","核实最要紧的条件，比如日期、费用或对方的原话。","核对了一项条件","让手里的事实多一点，猜测少一点。"],
    compare: ["把两个选项并排放在一起","做决定",4,"在纸上画两列，写下两个选项。","各填一行要花的时间和代价，圈出差别最大的一项。","有了一张对照表","把混在一起的条件拆开，差异就容易看清。"],
    trial: ["先试一个能随时停下的版本","做决定",5,"选一项你愿意先试的方案。","约一次体验、借用一天，或只做第一步，给自己一个退出的机会。","开始了一次小范围尝试","把难下的决定变成一次有退路的体验。"],
    later: ["给决定约一个答复时间","做决定",1,"确认最晚什么时候要给答复。","在这之前选个空档设好提醒，把决定留到那时。","设好了答复提醒","给等待划一个清楚的终点。"]
  };
  const contextual = {
    work: ["demo focus idea","quiet window water","idea read demo","ask sync read","sync ask demo","files scope rename","scope quiet focus","tabs quiet scope"],
    choice: ["trial compare","later quiet","check compare","ask read","ask listen","compare check","later compare","quiet later"],
    relationship: ["invite draft","help quiet","listen check","ask listen","thanks invite","draft help","boundary draft","quiet boundary"],
    tense: ["move walk","water quiet","check window","ask quiet","draft listen","desk cup","mute boundary","walk quiet"],
    drained: ["walk move","water bed","window quiet","ask charge","help ask","cup clothes","quiet mute","window walk"]
  };
  // Pools stay related to the reading; each has enough choices for five distinct slips.
  const actionPools = {
    1: ["move", "focus", "idea", "walk", "calendar", "read"],
    2: ["water", "cup", "bed", "charge", "window", "move"],
    20: ["screen", "rename", "files", "read", "window", "backup"],
    4: ["charge", "backup", "read", "ask", "calendar", "rename"],
    8: ["thanks", "help", "invite", "ask", "ticket", "calendar"],
    7: ["desk", "files", "clothes", "bed", "cup", "rename"],
    6: ["mute", "tabs", "window", "focus", "walk", "backup"],
    40: ["walk", "tabs", "clothes", "desk", "move", "window"]
  };
  function poolFor(number, context) {
    const theme = themes.findIndex(t => t.numbers.includes(number));
    const pool = actionPools[themes[theme].numbers[0]];
    if (!contextual[context]) return pool;
    const related = contextual[context][theme].split(" ");
    const all = contextual[context].join(" ").split(" ");
    return [...new Set([...related, ...pool.filter(k=>all.includes(k)), ...all])];
  }
  const exactPreferences = { 27: "water", 48: "water", 52: "mute", 40: "walk", 41: "tabs", 18: "desk", 37: "bed", 4: "ask", 39: "ask", 53: "focus", 58: "thanks", 45: "invite" };

  const contexts = {
    open: { label: "暂不说明处境", lead: "结合心中所问，判断哪些角度与你的实际处境有关。" },
    tense: { label: "心里有些烦乱", lead: "如果你现在有些烦乱，可以先留一点空隙，不急着回应。", match: /烦|焦虑|生气|愤怒|怒气|吵|压力|紧张|慌/ },
    drained: { label: "累了，想缓一缓", lead: "如果你现在觉得累，就把这一刻的要求放低一点。", match: /累|疲|没精神|提不起|无力|休息|耗尽|缺.*气/ },
    choice: { label: "有个选择拿不定", lead: "如果你正拿不定主意，先整理一个判断依据，不必现在拍板。", match: /选择|纠结|要不要|该不该|是否|决定|犹豫/ },
    relationship: { label: "有段关系想理顺", lead: "如果困扰来自一段关系，先弄清自己的在意，再考虑如何表达。", match: /关系|感情|恋|对象|朋友|家人|伴侣|分手|沟通|同事|父母/ },
    work: { label: "事情堆着，不知从哪开始", lead: "如果事情堆在一起，先让一个小步骤变得清楚、可做。", match: /工作|任务|项目|学习|考试|拖延|忙|进度|事情|事业/ }
  };

  // Editorial everyday translations of the full hexagram themes, not classical prescriptions.
  const themes = [
    { numbers: [1, 3, 16, 24, 32, 35, 46, 51, 53, 64], idea: "从小步开始，慢慢推进", angles: ["现在能启动的最小一步是什么？", "下一步怎样小到可以试一试，也能随时调整？", "从想法到行动之间，是哪一个步骤还没落地？"] },
    { numbers: [2, 5, 9, 27, 48], idea: "先照料，再积蓄余力", angles: ["除了事情本身，你眼前的需要有没有被照顾到？", "继续之前，可以先给自己补上哪一点支持？", "是什么日常需要一直被排在最后？"] },
    { numbers: [20, 25, 30, 43, 55], idea: "看清事实，再作判断", angles: ["现在确定的事实是什么，哪些只是猜测？", "在决定下一步之前，还需要看清什么？", "你正在反复思考的，是事实还是尚未验证的担心？"] },
    { numbers: [4, 12, 14, 26, 29, 39, 45, 47], idea: "看清条件，找到已有支持", angles: ["眼前有哪些可借助的条件，还有什么需要弄清？", "下一步可以借助什么支持，而不只是独自往前推？", "中间需要补上的是信息、资源，还是一次具体的求助？"] },
    { numbers: [8, 11, 13, 17, 31, 38, 42, 54, 57, 58, 59, 61], idea: "从表达与回应里理顺关系", angles: ["你真正希望被理解的是什么？", "下一次互动，怎样更温和也更清楚？", "关系中间是否有没说清的话，或被忽略的善意？"] },
    { numbers: [7, 18, 19, 21, 22, 37, 49, 50, 63], idea: "整理局部，让事情有序", angles: ["眼前最需要理顺的是哪一小块？", "要让接下来的安排可行，先修整哪个小环节？", "有没有一个悬着的小尾巴，一直占着注意力？"] },
    { numbers: [6, 10, 15, 23, 28, 33, 34, 36, 44, 52, 56, 60, 62], idea: "留出边界，不急着加码", angles: ["现在有哪些事情，不必立即回应或承担？", "下一步怎样保留余地，而不是增加承诺？", "有没有多余的干扰或要求，让过程越来越吃力？"] },
    { numbers: [40, 41], idea: "松开一点负担", angles: ["此刻有什么可以先放下一点？", "与其继续增加任务，下一步可以减掉什么？", "是不是有一项非必要的安排，还一直占着心思？"] }
  ];

  // Each entry pairs a present-day reading with a direction. Index by King Wen
  // number, using the original for the first and the changed figure for the second.
  const portraits = [null,
    ["手上有劲，想做的事也多", "把力气放在最想做成的一件事上"],
    ["眼下要接住的事有点多", "给自己留出能接住变化的余地"],
    ["刚起步，几件难事挤在一起", "把开头拆小，先试最有把握的一段"],
    ["有个关键问题还没弄懂", "带着一个具体例子去请教"],
    ["条件未齐，心里已经在赶路", "趁等待的空档备好下一步要用的东西"],
    ["双方都想把自己的道理讲完", "先弄清争的是哪一件事"],
    ["事情一多，分工就容易乱", "让每一件事都有明确的接手人"],
    ["有件事，一个人扛着有些费力", "找到愿意和你分担的人"],
    ["正在积累，离出手还差一点", "攒下一个下次能直接用的成果"],
    ["越在意结果，越怕踩错一步", "先问清规则，再迈出这一步"],
    ["互相配合时，事情走得很顺", "趁沟通顺畅，把下一步约定下来"],
    ["话传出去了，回应却没跟上", "换个渠道，先让消息到达"],
    ["想法相近，还缺一次真正的配合", "围绕一个共同目标试着合作"],
    ["手里有不少资源，还没用到一处", "把现成的资源用在最缺的地方"],
    ["想顾全别人，也怕委屈自己", "说出自己的份额，也给别人留位置"],
    ["兴致来了，准备还没跟上", "趁有兴致，先把第一步安排好"],
    ["别人的节奏正在影响你的安排", "选一种自己跟得上的节奏"],
    ["一件搁置已久的事又冒了出来", "从最常出错的那一处开始修补"],
    ["事情离你近了，细节才开始显现", "到现场看看具体卡在哪里"],
    ["离事情太近，容易漏看全貌", "拉开一点距离，看清前因后果"],
    ["有个具体障碍挡在中间", "先处理挡路的那一环"],
    ["想表达的东西还缺个合适的样子", "换一种更容易看懂的表达"],
    ["原来靠得住的支撑正在变少", "保留最重要的部分，给其余的减负"],
    ["绕了一圈，又回到熟悉的起点", "从曾经有效的做法重新开始"],
    ["事情有了意料之外的变化", "先核对已经发生的部分"],
    ["积累已有一些，暂时派不上用场", "整理好手里的经验，等合适的时机"],
    ["一直在消耗，补给却没跟上", "给每天都要用的精力留个补给口"],
    ["担子太重，支撑它的地方太少", "把最重的一项分出去"],
    ["同一个难处，绕了一圈又碰上", "先找能站稳脚的一步"],
    ["细节越来越多，主线反而模糊", "把重要的事实摆在一起看"],
    ["对方的回应正牵动你的心情", "说出感受，也听听对方怎么说"],
    ["事情需要坚持，靠冲劲却很难持久", "定一个平常日子也能坚持的节奏"],
    ["越是靠近，回旋的空间越小", "暂时退开，给自己留条回路"],
    ["力气正足，容易一下用得太满", "留一分力气，给变化留空间"],
    ["有了进展，也到了让人看见的时候", "拿出一个能展示的阶段成果"],
    ["周围的气氛让人难以畅所欲言", "找一个可以安心表达的场合"],
    ["亲近的人之间也有分工不清的时候", "把日常的责任分得更清楚"],
    ["面对同一件事，彼此看到的并不同", "从一个双方都认可的细节谈起"],
    ["眼前这条路走得有点吃力", "换一条路，或者请熟悉的人带一段"],
    ["原先绷紧的地方有了松动", "趁松动的时候解开一个结"],
    ["手里抓的越多，越难腾出手", "放下一项眼下用不着的负担"],
    ["有一份助力可以用到当下", "把帮助送到真正需要的环节"],
    ["有个决定拖到了该说清的时候", "说清决定，也说清理由"],
    ["突然出现的机会打乱了原有节奏", "先约定试到哪里，再决定是否继续"],
    ["人和资源聚在了一起，方向还分散", "把大家的力气集中到一个问题上"],
    ["进展慢，却一直在往前走", "给下一步找一个看得见的台阶"],
    ["手边能用的时间和精力都很紧", "先把有限的余力留给必需的事"],
    ["熟悉的支持就在身边，却很少用上", "重新用起一项可靠的日常支持"],
    ["老办法开始跟不上新的情况", "挑一处改动，先试一个新办法"],
    ["零散的材料已经有了，差一步整合", "把已有的材料做成一个可用的版本"],
    ["突然的动静打断了原来的安排", "等最初的波动过去，再决定如何回应"],
    ["脚步停了，脑子还在往前赶", "给今天的事划一个停下来的位置"],
    ["想走得远，又有些着急看到结果", "按顺序完成眼前这一段"],
    ["想做的事和能做主的范围有落差", "先约定彼此能决定的部分"],
    ["眼前很热闹，几件要紧事挤在一起", "趁条件齐全，把最重要的事做完"],
    ["身处陌生环境，很多事还没摸清", "先熟悉眼前的规则和可用的资源"],
    ["有些变化很细微，正在悄悄积累", "用一次温和而明确的沟通推进"],
    ["心里有句话，正等一个轻松的场合", "找个自在的时刻把话说开"],
    ["注意力散在好几个方向", "让散开的几条线重新汇到一处"],
    ["时间有限，答应的事却越来越多", "给投入的时间和精力定个上限"],
    ["彼此都在等一句可信的回应", "用一件说到做到的事建立信任"],
    ["大方向已有了，细节还没安稳", "先把容易漏掉的小地方补齐"],
    ["大事已经办妥，收尾还需留意", "把最后一次检查做完"],
    ["离完成很近，还有一步没落地", "给最后一段留出足够的时间"]
  ];

  // Context-specific examples follow the direction of the changed figure.
  const examples = {
    // order: momentum, care, clarity, support, connection, organisation, boundary, release
    work: ["把最难写的那页先做成一张草图，发给一起做事的人看。","给下一段专注时间留个空档，先吃饭或走一圈。","把最拿不准的那条需求贴出来，请对方给一个合格样例。","找一个做过类似项目的人，拿现有版本请他指出最值得先改的地方。","把卡住的那一步发给同伴，问一句「这一步你方便和我一起过一遍吗？」","把今天要交的内容列成一张清单，给每项写上接手的人。","给催进度的人回一个做得到的时间，说明这次先交哪部分。","把今天用不到的环节挪出清单，留下一件能交出去的成果。"],
    relationship: ["约一次短见面，从一件双方都愿意做的事开始。","给彼此留一段安静时间，再约一个方便聊的时段。","把对方原话读一遍，挑一句最不确定的问清楚。","找个双方都信任的人，请他帮忙把分歧说清楚。","给对方发一句「我想听听你当时是怎么想的，今晚有空聊聊吗？」","把下次共同要做的事分一下工，先说自己愿意做哪一部分。","把「我都行」换成一句具体的「我可以到几点」。","这次只谈最近发生的一件事，旧的分歧另约时间。"],
    choice: ["挑一个容易撤回的方案试一天，约好回看时间。","给决定留一晚，先确认最迟什么时候答复。","把两个选项的时间和花费放在同一页比较。","请亲自试过的人讲一件当时没料到的麻烦。","约一个了解你的人，说出你最犹豫的地方，听听他的经历。","把选项按最重要的一个条件排一次序。","先写下自己最多愿意投入的时间和花费。","划掉一个明显不合条件的选项，剩下的留到明天再选。"],
    tense: ["先离开屏幕走一小圈，回来只处理最急的一条消息。","给自己倒一杯水，坐一会儿再继续。","把让你着急的那条消息读一遍，只回复能确认的部分。","请一个熟悉情况的人帮忙看看，有没有遗漏的信息。","找个愿意听的人说一句「我想聊几分钟，先听我说说就好」。","把手边散开的东西收回原处，空出一块桌面。","把想发的话先存进草稿，给自己留一段缓冲时间。","暂时把干扰最多的群聊静音，去楼下走一圈。"],
    drained: ["换个位置，做完手头最短的一步就收工。","放下手机，给自己准备一杯水或一顿简单的饭。","看一眼日程，只圈出今天真正到期的事。","把最消耗精力的一步交给合适的人一起做。","和身边的人商量一下，今天能否替你接手一件事。","收好今天用过的东西，让明天开始时轻松一点。","把今晚多出来的一项安排改个时间，给休息留空。","取消一个可选的安排，把这段时间完整地留给自己。"]
  };
  function portrait(origin, changed, context) {
    const column = themes.findIndex(t => t.numbers.includes(changed.number));
    return { now: portraits[origin.number][0], direction: portraits[changed.number][1],
      example: examples[context]?.[column] || "" };
  }

  const alternateAngles = {
    1: { counter: "如果不是继续等待，而是已经可以开始，哪条事实能支持这个判断？", reverse: "从事情结束后回看，哪一步会被认为是真正的开始？" },
    2: { counter: "如果眼前更需要照料和积蓄，而不是加快进度，你可能漏看了什么需要？", reverse: "站在承接这些安排的人一边，什么支持能让事情继续下去？" },
    20: { counter: "有没有一条被忽略的事实，会让你改变当前判断？", reverse: "换一位旁观者，会怎样区分已经发生的事和你的解释？" },
    4: { counter: "如果并非只能独自解决，你已经有哪些支持却没有用上？", reverse: "站在愿意帮助你的人一边，需要先了解什么才能给出有效支持？" },
    8: { counter: "如果对方的意思并非你最初理解的那样，有没有另一种解释可以核实？", reverse: "站在对方的位置，哪句话最需要被听见，哪些想法仍需向本人确认？" },
    7: { counter: "如果问题不在于做得不够，而在于顺序或分工，有哪个环节值得重新核对？", reverse: "站在接手或使用结果的人一边，哪处安排需要更清楚？" },
    6: { counter: "如果不必马上答应或推进，哪些边界其实可以保留？", reverse: "从事后回看，哪一次及时停下或说清边界，可能更值得保留？" },
    40: { counter: "如果解决问题靠的不是再增加任务，而是放下一项要求，什么可以暂缓？", reverse: "站在共同承担这些安排的人一边，哪些负担可以重新商量？" }
  };

  function inferContext(question) {
    return Object.entries(contexts).find(([, context]) => context.match?.test(question))?.[0] || "open";
  }

  function build({ origin, changed, inverted, reversed, mutual, movingCount, context = "open", choices = {} }) {
    const situation = contexts[context] || contexts.open;
    const sources = [
      { role: "本卦", angleIndex: 0, hex: origin, lens: "看当下", formation: "六次投币形成的本卦，借来看眼前的处境。" },
      { role: "变卦", angleIndex: 1, hex: movingCount ? changed : origin, lens: movingCount ? "看调整方向" : "看如何守稳", formation: movingCount ? `${movingCount} 个动爻阴阳翻转得到变卦，借来看可尝试的调整，不是预定的未来。` : "没有动爻，变卦与本卦相同。这一层不催促转变，而是看怎样把当下守稳。" },
      { role: "错卦", hex: inverted, lens: "看反向条件", formation: "将本卦六爻阴阳全部反转得到错卦，用作相反条件的对照，不表示相反的事情一定会发生。" },
      { role: "综卦", hex: reversed, lens: "换位回看", formation: `将本卦六爻的上下顺序倒转得到综卦，用作换位或事后回看的角度。${reversed.number === origin.number ? "这次综卦与本卦同形，观察角度不同，但不另造一个卦意。" : "它并不揭示他人的真实想法。"}` },
      { role: "互卦", angleIndex: 2, hex: mutual, lens: "看中间过程", formation: "取本卦二三四爻为下卦、三四五爻为上卦，借来看中间需要梳理的环节，不代表隐藏事实。" }
    ];
    const analysis = sources.map((source) => {
      const theme = themes.find((entry) => entry.numbers.includes(source.hex.number));
      if (!theme) throw new Error(`Missing everyday theme for hexagram ${source.hex.number}`);
      const alternate = alternateAngles[theme.numbers[0]];
      let angle = theme.angles[source.angleIndex];
      if (source.role === "错卦") angle = `以“${theme.idea}”作为反向对照：${alternate.counter}`;
      if (source.role === "综卦") angle = `借“${theme.idea}”换位回看：${alternate.reverse}`;
      if (source.role === "变卦" && !movingCount) angle = `沿用本卦的提醒：${theme.angles[0]}先做一点维护，不另找必须改变的理由。`;
      return {
        source,
        meaning: `「${source.hex.name}」取“${source.hex.keywords}”的主题，在日常里转译为“${theme.idea}”。`,
        angle
      };
    });
    const chosen = new Set();
    const items = analysis.map((reading, index) => {
      const { source } = reading;
      const pool = poolFor(source.hex.number, context);
      const rotation = (source.hex.number + index) % pool.length;
      const candidates = [
        choices[context]?.[index],
        exactPreferences[source.hex.number],
        ...(contextual[context] ? pool : []),
        ...pool.slice(rotation), ...pool.slice(0, rotation)
      ].filter(key => key && pool.includes(key));
      const key = candidates.find(candidate => !chosen.has(candidate));
      chosen.add(key);
      const [title, category, minutes, first, second, outcome, bridge] = actions[key];
      const action = {title, category, minutes, steps:[first,second], outcome, bridge};
      const roleLink = {
        "本卦": "先从眼前能完成的一件事开始。",
        "变卦": movingCount ? "把调整方向落成一次可以立即尝试的动作。" : "没有动爻，仍沿本卦做日常维护，不催促改变。",
        "错卦": "借反向对照尝试另一种处理方式，不表示相反的事一定发生。",
        "综卦": "借换位回看的角度，换一种与环境或他人接触的方式。",
        "互卦": "先照顾过程里的一个实际环节，不急着包办最终结果。"
      }[source.role];
      return {
        id: `${index}-${key}`, actionKey: key, context, ...action,
        duration: `${action.minutes} 分钟`, detail: action.steps.join(" "),
        source, evidence: [{
          role: source.role, name: source.hex.name, number: source.hex.number,
          reason: `「${source.hex.name}」取“${source.hex.keywords}”的主题。${roleLink}${action.bridge}`
        }]
      };
    });
    return {
      lead: `本卦「${origin.name}」定位当下；${movingCount ? `变卦「${changed.name}」讨论调整方向` : "无动爻，变卦与本卦相同，着重如何守稳"}；错卦「${inverted.name}」检查反向条件；综卦「${reversed.name}」换位回看；互卦「${mutual.name}」梳理中间过程。`,
      situation: situation.lead,
      analysis,
      items
    };
  }

  function chooseSlots(random = Math.random) {
    const slots = [0, 1, 2, 3, 4];
    for (let index = 0; index < 3; index++) {
      const selected = index + Math.floor(random() * (slots.length - index));
      [slots[index], slots[selected]] = [slots[selected], slots[index]];
    }
    return slots.slice(0, 3).sort((a, b) => a - b);
  }

  function nextChoice(items, index) {
    const item = items[index];
    const pool = poolFor(item.source.hex.number, item.context);
    const keys = items.map(a => a.actionKey);
    const start = pool.indexOf(keys[index]) + 1;
    // At least six options per theme, five distinct readings. Leave the other four intact.
    keys[index] = [...pool.slice(start), ...pool.slice(0,start)].find(key => !keys.includes(key));
    return keys;
  }
  return { contexts, inferContext, build, chooseSlots, portrait, nextChoice };
})();
