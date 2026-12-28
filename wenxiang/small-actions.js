// Symbolic prompts, not predictions or health assessments. All actions stay optional and small.
const SmallActions = (() => {
  // Observable outcomes, not promises about mood, health or fortune.
  const actions = {
    water: { title: "给自己倒一杯水", minutes: 1, category: "照顾自己", steps: ["拿起杯子，接一杯自己平时会喝的水。", "按口渴程度喝几口，把杯子放回顺手的位置；不用勉强喝完。"], outcome: "水已经备好，你也留意了一次当下的需要。", bridge: "把滋养和照料落到取水这件具体的事上，不把卦象解释成身体缺水。" },
    walk: { title: "下楼走五分钟", minutes: 5, category: "离开屏幕", steps: ["穿好鞋，带上钥匙，去楼下或附近公园。", "按舒服的速度走五分钟；不方便出门时，在室内走动或做适合自己的坐姿活动。"], outcome: "这五分钟已经离开屏幕，换了一个活动位置。", bridge: "用一次实际走动落实行动或舒展，不要求散步替你解决整个问题。" },
    move: { title: "起身活动五分钟", minutes: 5, category: "照顾自己", steps: ["放下手机，从座位上起来。", "在房间里慢走，轻轻活动肩膀和手腕；以舒适为限，也可以坐着活动，出现不适就停。"], outcome: "你完成了一次五分钟的活动间歇。", bridge: "把动起来或松开束缚落到改变久坐姿势，而不是继续停在分析里。" },
    window: { title: "到窗边待两分钟", minutes: 2, category: "离开屏幕", steps: ["把屏幕锁上或放到一边，走到安全的窗边。", "自然看一会儿远处，不直视太阳；没有窗就去门口或走廊换个位置。"], outcome: "这两分钟没有继续盯着屏幕。", bridge: "把暂停和观察变成一次实际的离屏间隔。" },
    desk: { title: "腾出桌面一块空位", minutes: 3, category: "身边秩序", steps: ["把手边三个用完的物品放回原处。", "擦一下腾出的地方，留下能放下一本书的空位。"], outcome: "桌面多出一块现在就能使用的空位。", bridge: "整饬和有序先落在手边可控的空间，不等整个局面一起变好。" },
    cup: { title: "洗好正在用的杯子", minutes: 2, category: "照顾自己", steps: ["把自己用过的杯子拿到水槽。", "按平常的方式洗净，放回杯架或桌面。"], outcome: "杯子已经洗好，可以直接再用。", bridge: "照料日常所用之物，也是养护与收尾的一个具体落点。" },
    clothes: { title: "收好一件散放的衣服", minutes: 2, category: "身边秩序", steps: ["拿起椅背或床边的一件衣服。", "干净的挂回去，需要洗的放进洗衣篮，不顺便扩大成大扫除。"], outcome: "一件衣服有了去处，原来的位置空了出来。", bridge: "把减负和整理落实为移走一件占位物，不额外增加任务。" },
    bed: { title: "铺平被子，归位枕头", minutes: 3, category: "身边秩序", steps: ["把自己床上的被子铺平。", "将枕头放回原位，把一件不属于床铺的物品收走。"], outcome: "休息的位置已经整理好。", bridge: "承载和养护可以先落实到你实际休息的地方。" },
    files: { title: "归好电脑上的三个文件", minutes: 3, category: "电脑任务", steps: ["在桌面或下载目录里选三个你认得的个人文件。", "移入合适的现有文件夹；没有就新建一个。不要移动程序、共享项目或不认识的文件。"], outcome: "三个文件回到明确的存放位置。", bridge: "将有序、分辨落到可见的文件归位，而不是再写一份整理计划。" },
    backup: { title: "给正在做的内容留一份副本", minutes: 1, category: "电脑任务", steps: ["先保存当前正在编辑的个人文档。", "用“另存为”或应用的副本功能，在原有权限范围内保存一份带日期的副本，不覆盖原件。"], outcome: "当前进度多了一份可找回的副本。", bridge: "把保存余力和已有支持落实为保留工作成果，不需要重新开始。" },
    idea: { title: "把最近的工作笔记存成一个文件", minutes: 3, category: "电脑任务", steps: ["打开自己已有的一段工作笔记，复制到自己的文档中，不转存他人的隐私或机密内容。", "用“日期＋事项”命名并保存到个人文件夹；没有现成笔记时，保存当前正在编辑的个人文档。"], outcome: "已有内容保存成一个有名字、能找回的文件。", bridge: "把积累和推进落实为保存已有成果，不需要现场重新构思。" },
    focus: { title: "关掉一个干扰，做五分钟手头事", minutes: 5, category: "电脑任务", steps: ["保存当前进度，关掉一个无关网页或视频。", "设五分钟计时，只做已经打开的任务：改一句正文、补一个表格单元或读完当前段落。"], outcome: "当前任务至少完成了一个实际改动或段落。", bridge: "以有边界的行动承接推进与节制，让开始有一个看得见的结果。" },
    tabs: { title: "收藏后关闭三个暂时不用的网页", minutes: 2, category: "电脑任务", steps: ["选三个没有未提交内容、暂时不用的网页。", "要保留的先加入书签，再关闭标签；不关闭正在付款或填写内容的页面。"], outcome: "浏览器少了三个暂时不用的标签。", bridge: "把减损和边界落到减少眼前的非必要干扰，同时保留以后找回的路径。" },
    rename: { title: "给一个文件换个找得到的名字", minutes: 1, category: "电脑任务", steps: ["找一个自己创建、名字含糊的文档或图片。", "用“日期＋内容”重命名，不改扩展名，也不改共享文件或程序文件。"], outcome: "一个原来难找的文件，现在能按内容辨认。", bridge: "辨明和有序在这里落实为让信息的名字更清楚。" },
    screen: { title: "擦干净手机或电脑屏幕", minutes: 2, category: "身边秩序", steps: ["锁定屏幕，用适合设备的干净软布轻擦。", "不向设备直接喷水，擦好后把布收回原处。"], outcome: "你清理了正在使用的屏幕表面。", bridge: "将清明、观察的意象落到实际使用的视野上，这是生活联想，不代替判断事实。" },
    read: { title: "打开一份已有资料，读完一段", minutes: 3, category: "电脑任务", steps: ["打开与当前事情有关、已经收藏的资料，不继续搜索新页面。", "读完其中一段，把有用的位置加入书签。"], outcome: "已有资料里多了一处读过、可定位的内容。", bridge: "把求教、积累和已有支持落到使用现成资料，而不是继续堆积信息。" },
    ask: { title: "向合适的人发一个具体求助", minutes: 3, category: "人与人", steps: ["打开与一位适合请教的人的聊天窗口。", "写清卡在哪里、已经试过什么，确认合适后发出；不涉及隐私，不催回复。"], outcome: "一个具体的求助已经发出。", bridge: "求教与求援对应一次实际联系，不仅停留在列出谁能帮忙。" },
    thanks: { title: "发出一句具体的感谢", minutes: 1, category: "人与人", steps: ["找到最近确实帮过你的人。", "发一句“谢谢你上次帮我……”，补上具体事情，不群发，也不期待立即回复。"], outcome: "一份已经存在的善意得到了一次回应。", bridge: "把交流与悦纳落实成真诚的回应，而不是揣测对方的想法。" },
    help: { title: "替身边愿意接受的人搭把手", minutes: 3, category: "人与人", steps: ["先问一句“这件我能帮你一下吗？”", "对方同意后，帮拿一件东西、收一个杯子或递一份资料；独处时，把自己用过的公共区域收整好。"], outcome: "一项具体的帮助或公共空间整理已经完成。", bridge: "把合作与承载变成实际的照应，以对方愿意和自己有余力为前提。" },
    invite: { title: "约一个人这周末散步", minutes: 2, category: "人与人", steps: ["给一位适合联系的人发一条邀请，带上一个具体时间和附近地点。", "例如“周六下午去附近公园走走吗？”允许对方拒绝，不连续追问。"], outcome: "一条有时间地点的邀请已经发出。", bridge: "把相聚和沟通推进为一次具体邀请，是否成行仍由双方决定。" },
    calendar: { title: "给周末留一段出门时间", minutes: 2, category: "周末安排", steps: ["打开日历，找一个没有冲突的周末时段。", "添加“附近公园散步”，填好开始时间和地点，不自动邀请别人。"], outcome: "日历里出现了一段有时间地点的出门安排。", bridge: "把预备和循序推进落实成一个已经排入日程的行动入口。" },
    ticket: { title: "收藏一场周末活动的官方购票页", minutes: 5, category: "周末安排", steps: ["在平时使用的正规平台找一场感兴趣的周末演出、展览或烟花活动。", "核对日期、地点、总价和退改说明后收藏页面；没有合适活动就收藏一个免费公园。是否购票由你决定，不为完成任务而消费。"], outcome: "你留下了一个核对过的活动入口，或一个免费出行选项。", bridge: "把悦纳和相聚落实成一个可前往的地方；购买不是完成条件，也不保证活动一定适合你。" },
    charge: { title: "给一个低电量设备接上电源", minutes: 1, category: "照顾自己", steps: ["查看自己的手机、耳机或电脑，选一个确实需要充电的设备。", "接上合适的电源并确认充电标志；都不缺电时，就把一根散乱的充电线理好。"], outcome: "一个设备开始充电，或一根线已经收整。", bridge: "把蓄养和支持落实为准备好日常要用的工具。" },
    mute: { title: "将一个非紧急群聊免打扰", minutes: 1, category: "电脑任务", steps: ["选一个目前不需要及时回复、也不承担紧急通知的群聊。", "打开免打扰，保留必要联系人和工作值守渠道；不确定就不改它。"], outcome: "一个非必要提醒已经暂停。", bridge: "把止步与边界落实成一项通知设置，为当前事务保留注意力。" }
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
  const contextPreferences = {
    open: [],
    drained: ["water", "move", "window", "cup", "walk", "charge"],
    tense: ["walk", "move", "window", "tabs", "desk", "mute"],
    work: ["focus", "idea", "files", "backup", "rename", "read", "desk"],
    relationship: ["thanks", "invite", "help", "ask", "ticket", "calendar"],
    choice: ["read", "calendar", "backup", "rename", "window", "ticket"]
  };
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

  function build({ origin, changed, inverted, reversed, mutual, movingCount, context = "open", question = "" }) {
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
      const theme = themes.find(entry => entry.numbers.includes(source.hex.number));
      const pool = actionPools[theme.numbers[0]];
      const preferred = contextPreferences[context] || [];
      const rotation = (source.hex.number + index) % pool.length;
      const candidates = [
        exactPreferences[source.hex.number],
        ...preferred.filter(key => pool.includes(key)),
        ...pool.slice(rotation), ...pool.slice(0, rotation)
      ].filter(key => key && pool.includes(key));
      const key = candidates.find(candidate => !chosen.has(candidate));
      chosen.add(key);
      const action = actions[key];
      const roleLink = {
        "本卦": "先从眼前能完成的一件事开始。",
        "变卦": movingCount ? "把调整方向落成一次可以立即尝试的动作。" : "没有动爻，仍沿本卦做日常维护，不催促改变。",
        "错卦": "借反向对照尝试另一种处理方式，不表示相反的事一定发生。",
        "综卦": "借换位回看的角度，换一种与环境或他人接触的方式。",
        "互卦": "先照顾过程里的一个实际环节，不急着包办最终结果。"
      }[source.role];
      return {
        id: `${index}-${key}`, actionKey: key, ...action,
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

  return { contexts, inferContext, build, chooseSlots };
})();
