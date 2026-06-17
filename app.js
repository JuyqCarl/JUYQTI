// ===== 特工数据 =====
const AGENTS = {
  jett: {
    name: '捷风', en: 'Jett', role: '决斗者',
    quote: '看招！',
    tags: ['灵动', '高傲', '迅捷'],
    color: '#68d4f0',
    portrait: 'images/jett.png',
    dims: { attack: 95, team: 25, strategy: 30, info: 35 },
    style: '极限突破型选手，擅长利用风力进行高速位移，在敌人反应之前完成击杀。永远冲在最前面，用速度碾压一切。',
    position: '突破手 / Entry Fragger',
    weapon: '狂徒 (Vandal)',
    teammate: '炼狱 — 他的烟雾掩护让你的突进更加无解',
    analysis: '你在游戏中是那种等不及队友就冲出去的人。反应极快，自信心爆棚，相信自己的枪法能解决一切问题。你享受高光时刻的快感，宁可1v5也不愿慢慢摸点。在现实中，你行动力极强，想到就做，但有时会因为太急躁而忽略细节。你的字典里没有"等"这个字。'
  },
  phoenix: {
    name: '不死鸟', en: 'Phoenix', role: '决斗者',
    quote: '来吧，走起！',
    tags: ['张扬', '热血', '自信'],
    color: '#ff9944',
    portrait: 'images/phoenix.png',
    dims: { attack: 90, team: 45, strategy: 35, info: 30 },
    style: '舞台型突破手，用火焰照亮战场的同时也照亮自己。越是危险越兴奋，享受聚光灯下的感觉。',
    position: '突破手 / Entry Fragger',
    weapon: '狂徒 (Vandal)',
    teammate: '斯凯 — 她的治疗让你可以无限续命，继续秀操作',
    analysis: '你是团队里的气氛担当，永远充满能量。即使局势逆风，你也能用一句"稳住"把士气拉回来。你不怕犯错，因为你知道自己总能翻盘。在现实中，你是朋友聚会的灵魂人物，走到哪里都是焦点。但有时候太爱表现，可能会忽略队友的感受。'
  },
  reyna: {
    name: '芮娜', en: 'Reyna', role: '决斗者',
    quote: '狩猎开始！',
    tags: ['嗜血', '孤高', '霸道'],
    color: '#a83ee0',
    portrait: 'images/reyna.png',
    dims: { attack: 100, team: 10, strategy: 25, info: 20 },
    style: '纯粹的杀戮机器，每击杀一个敌人就变得更强。不需要队友配合，一个人就是一支军队。',
    position: '突破手 / Solo Carry',
    weapon: '狂徒 (Vandal) / 幻象 (Phantom)',
    teammate: '贤者 — 她的复活让你可以更加肆无忌惮地冲',
    analysis: '你对击杀有着近乎偏执的渴望。在你的世界里，只有两种人：已经被你淘汰的，和即将被淘汰的。你极度自信，甚至有些自负，但你的实力确实配得上这份骄傲。在现实中，你目标明确，执行力强，但有时太独断，不太善于合作。你是天生的主角。'
  },
  raze: {
    name: '雷兹', en: 'Raze', role: '决斗者',
    quote: '一起狂欢！',
    tags: ['火爆', '狂野', '欢脱'],
    color: '#ff6b3a',
    portrait: 'images/raze.png',
    dims: { attack: 85, team: 40, strategy: 20, info: 30 },
    style: '爆炸就是艺术！用火箭和炸弹把敌人连同掩体一起送上天。打法简单粗暴但有效。',
    position: '突破手 / 清点专家',
    weapon: '狂徒 (Vandal)',
    teammate: '铁臂 — 两个暴力狂一起，把地图炸穿',
    analysis: '你玩游戏就是图一个爽。什么战术、什么配合，先炸了再说。你是那种会在eco局起大枪的人，也是那种rush B永远不回头的人。你性格开朗，感染力强，但做事容易冲动。在现实中，你是朋友圈里的开心果，但偶尔需要有人帮你踩踩刹车。'
  },
  yoru: {
    name: '夜露', en: 'Yoru', role: '决斗者',
    quote: '下一个是谁？',
    tags: ['冷酷', '独行', '狡黠'],
    color: '#4d79ff',
    portrait: 'images/yoru.png',
    dims: { attack: 80, team: 15, strategy: 70, info: 55 },
    style: '维度行者，用假身和传送制造混乱。在敌人最意想不到的地方出现，然后一枪带走。',
    position: '侧翼突袭 / 信息欺骗',
    weapon: '鬼魅 (Ghost) / 驻守 (Sheriff)',
    teammate: '幽影 — 两个神秘人一起，让敌人永远不知道你们在哪',
    analysis: '你不喜欢正面硬刚，更享受那种"我在这里你却不知道"的感觉。你的打法充满欺骗性，假动作一套一套的。你心思缜密，善于伪装，但有时过于追求花哨操作而错失良机。在现实中，你表面高冷，内心戏很多，喜欢给人惊喜。'
  },
  neon: {
    name: '霓虹', en: 'Neon', role: '决斗者',
    quote: '好戏开始了！',
    tags: ['急躁', '电光', '直率'],
    color: '#00e5ff',
    portrait: 'images/neon.png',
    dims: { attack: 88, team: 35, strategy: 20, info: 25 },
    style: '闪电战专家，用速度撕裂防线。别人还在架点，你已经跑到对面家里了。',
    position: '突破手 / 快攻核心',
    weapon: '狂徒 (Vandal)',
    teammate: '炼狱 — 他的空投烟雾配合你的滑铲，快攻无敌',
    analysis: '你做什么都快。快攻、快撤、快死、快复活。你等不了慢节奏，觉得磨磨唧唧的都是浪费时间。你直来直去，有话就说，从不藏着掖着。在现实中，你效率极高，但耐心不足。你需要学会有时候慢下来，享受过程。'
  },
  iso: {
    name: '壹决', en: 'Iso', role: '决斗者',
    quote: '这是我的决斗！',
    tags: ['沉静', '专注', '冷峻'],
    color: '#8b5cf6',
    portrait: 'images/iso.png',
    dims: { attack: 85, team: 20, strategy: 60, info: 45 },
    style: '决斗艺术家，用护盾和专注力在1v1中碾压对手。每一次对枪都是一场精心准备的仪式。',
    position: '突破手 / 1v1专家',
    weapon: '狂徒 (Vandal)',
    teammate: '猎枭 — 他的箭帮你确认敌人位置，让你专注对枪',
    analysis: '你追求的是纯粹的枪法对决。你不喜欢花里胡哨的技能，只想用准度说话。你冷静、专注，每次开枪都像在执行一个精密的计划。在现实中，你做事有条不紊，追求完美，但有时过于执着于"公平对决"，忽略了变通的智慧。'
  },
  sova: {
    name: '猎枭', en: 'Sova', role: '先锋',
    quote: '我，是猎人！',
    tags: ['精准', '耐心', '可靠'],
    color: '#4da6ff',
    portrait: 'images/sova.png',
    dims: { attack: 50, team: 65, strategy: 85, info: 95 },
    style: '信息型先锋，用弓箭和无人机掌握战场全貌。每一次射箭都是精心计算的结果。',
    position: '信息收集 / 战术支援',
    weapon: '幻象 (Phantom)',
    teammate: '芮娜 — 你提供信息，她负责收割，完美配合',
    analysis: '你是团队的眼睛。你永远知道敌人在哪里，但你选择把信息分享给队友而不是自己冲。你有耐心，善于观察，做事讲究章法。在现实中，你是那种会提前做好攻略再出发的人，不喜欢冒险，但总能做出最优选择。你是团队中最可靠的存在。'
  },
  breach: {
    name: '铁臂', en: 'Breach', role: '先锋',
    quote: '统统给我上！',
    tags: ['粗犷', '强硬', '突破'],
    color: '#d4843a',
    portrait: 'images/breach.png',
    dims: { attack: 80, team: 55, strategy: 40, info: 35 },
    style: '暴力开路者，用震波和闪光为队友撕开防线。不需要找门，因为整面墙都是门。',
    position: '开路先锋 / 强攻支援',
    weapon: '狂徒 (Vandal)',
    teammate: '霓虹 — 你开路她冲，配合起来势不可挡',
    analysis: '你是团队里的大哥，有你在队友就有安全感。你不怕冲突，遇到问题直接硬刚。你做事雷厉风行，但有时过于强硬，不太会委婉表达。在现实中，你是朋友圈里的保护者，谁被欺负了你第一个站出来。但也要学会有时候退一步。'
  },
  skye: {
    name: '斯凯', en: 'Skye', role: '先锋',
    quote: '把他们找出来！',
    tags: ['开朗', '自然', '辅助'],
    color: '#6fcf5c',
    portrait: 'images/skye.png',
    dims: { attack: 45, team: 90, strategy: 60, info: 70 },
    style: '驯兽师型先锋，用猎鹰和狼群为团队开路，同时还能治疗队友。真正的万金油。',
    position: '信息收集 / 团队治疗',
    weapon: '幻象 (Phantom)',
    teammate: '不死鸟 — 你治疗他冲，两个人配合天衣无缝',
    analysis: '你是天生的团队玩家。你不需要拿最多的人头，但你知道没有你团队根本赢不了。你善于照顾别人，总是在最需要的时候出现。在现实中，你是朋友圈里的"妈妈"，照顾每个人的情绪。但有时候你太在意别人，会忽略自己的需求。'
  },
  kayo: {
    name: 'K/O', en: 'KAY/O', role: '先锋',
    quote: '你，已被，剥夺力量！',
    tags: ['坚毅', '机械', '镇压'],
    color: '#7a8baa',
    portrait: 'images/kayo.png',
    dims: { attack: 65, team: 60, strategy: 75, info: 55 },
    style: '反能力战士，用压制刀和闪光封印敌人技能。在你面前，所有特工都只是普通人。',
    position: '技能压制 / 战术支援',
    weapon: '狂徒 (Vandal)',
    teammate: '蝰蛇 — 你压制技能，她放毒，双重封锁',
    analysis: '你是那种喜欢"反套路"的人。别人研究怎么用技能，你研究怎么让别人的技能用不出来。你理性、冷静，喜欢找到问题的核心然后一击致命。在现实中，你善于分析，总能找到别人的弱点。但有时过于理性，会显得不够有人情味。'
  },
  fade: {
    name: '黑梦', en: 'Fade', role: '先锋',
    quote: '噩梦吞噬他们！',
    tags: ['阴郁', '诡秘', '追猎'],
    color: '#4a2e6e',
    portrait: 'images/fade.png',
    dims: { attack: 60, team: 50, strategy: 75, info: 90 },
    style: '噩梦猎手，用恐惧标记和暗影追踪猎物。被她盯上的猎物，无处可逃。',
    position: '信息追踪 / 心理压制',
    weapon: '幻象 (Phantom)',
    teammate: '芮娜 — 你标记猎物，她收割灵魂，暗黑组合',
    analysis: '你喜欢掌控全局的感觉。你不急于出手，而是先让对手恐惧、慌乱，然后在他们最脆弱的时候给予致命一击。你善于心理战，知道什么时候该施压，什么时候该等待。在现实中，你洞察力极强，能看穿别人的心思，但有时过于深沉，让人难以接近。'
  },
  brimstone: {
    name: '炼狱', en: 'Brimstone', role: '控场者',
    quote: '天火降临！',
    tags: ['沉稳', '指挥', '老练'],
    color: '#ff6633',
    portrait: 'images/brimstone.png',
    dims: { attack: 50, team: 80, strategy: 90, info: 60 },
    style: '战场指挥官，用烟雾、空投和轨道激光控制整个战场节奏。每一步都在他的计算之内。',
    position: '战场指挥 / 区域控制',
    weapon: '幻象 (Phantom)',
    teammate: '捷风 — 你指挥全局，她执行突进，完美的指挥链',
    analysis: '你是天生的领导者。你不喜欢冲在前面，但你永远知道下一步该做什么。你沉稳、可靠，队友愿意把指挥权交给你。在现实中，你是团队里的主心骨，遇到困难时大家第一个想到的就是你。但有时候你太习惯发号施令，需要学会倾听别人的意见。'
  },
  viper: {
    name: '蝰蛇', en: 'Viper', role: '控场者',
    quote: '不要妨碍我！',
    tags: ['冷艳', '算计', '掌控'],
    color: '#4de06a',
    portrait: 'images/viper.png',
    dims: { attack: 60, team: 40, strategy: 95, info: 65 },
    style: '毒域女王，用毒墙和毒云分割战场。每一步都经过精密计算，敌人踏入她的领域就是踏入死亡。',
    position: '区域控制 / 战术封锁',
    weapon: '幻象 (Phantom)',
    teammate: '猎枭 — 你布毒他探信息，敌人在你们面前无处遁形',
    analysis: '你做事极其有计划性。你不喜欢意外，所以你会把所有可能的情况都提前想到。你外表冷酷，内心却有自己的坚持和执念。在现实中，你是那种会制定详细计划然后严格执行的人。你对背叛零容忍，一旦失去你的信任就很难挽回。你是冷面热心的典型代表。'
  },
  omen: {
    name: '幽影', en: 'Omen', role: '控场者',
    quote: '我无所不在！',
    tags: ['神秘', '压抑', '暗影'],
    color: '#9b7dd4',
    portrait: 'images/omen.png',
    dims: { attack: 55, team: 30, strategy: 80, info: 75 },
    style: '暗影行者，用传送和致盲在敌人身后制造恐惧。你永远不知道他下一秒会出现在哪里。',
    position: '侧翼支援 / 信息干扰',
    weapon: '幻象 (Phantom)',
    teammate: '夜露 — 两个幽灵一起，让敌人的雷达永远是红色的',
    analysis: '你是一个谜。你不喜欢被人看透，总是保持着一层神秘感。你的打法出其不意，让对手永远猜不到你的意图。在现实中，你话不多，但每一句都很有分量。你喜欢独处，享受自己的世界。你内心深处有故事，但你不轻易对人倾诉。'
  },
  sage: {
    name: '贤者', en: 'Sage', role: '哨兵',
    quote: '你的使命还没结束！',
    tags: ['温柔', '守护', '冷静'],
    color: '#5cb8ff',
    portrait: 'images/sage.png',
    dims: { attack: 30, team: 95, strategy: 70, info: 50 },
    style: '守护者，用治愈和复活守护队友的生命。她是团队的最后一道防线，也是最坚实的后盾。',
    position: '团队治疗 / 后方守卫',
    weapon: '幻象 (Phantom)',
    teammate: '芮娜 — 她在前面杀，你在后面保，经典的攻守组合',
    analysis: '你是团队的灵魂。你不追求击杀数，但你知道每一次复活、每一次治疗都可能改变战局。你冷静、理智，在最混乱的时候也能保持清醒。在现实中，你是那种会默默付出不求回报的人。你善于倾听，是朋友们最信赖的倾诉对象。但有时候你太照顾别人，忘了自己也需要被照顾。'
  }
};

// ===== 20道题目 =====
// weights: [jett, phoenix, reyna, raze, yoru, neon, iso, sova, breach, skye, kayo, fade, brimstone, viper, omen, sage]
const QUESTIONS = [
  {
    q: '残局1v3，你的第一反应是？',
    opts: [
      { text: '直接拉出去找人对枪，靠反应速度打', w: [9,5,8,3,2,7,6,0,1,0,0,0,0,0,1,0] },
      { text: '用技能探点，收集信息后再决定怎么打', w: [0,0,0,0,1,0,1,9,0,6,3,8,2,3,4,2] },
      { text: '找个角落架点，等敌人来送', w: [0,1,2,0,3,0,2,3,0,1,4,2,5,7,6,6] },
      { text: '绕后偷袭，一个一个解决', w: [3,0,1,0,8,1,2,1,0,0,0,3,0,2,7,0] }
    ]
  },
  {
    q: '队友说你打法太激进了，你会？',
    opts: [
      { text: '管他呢，我打我的，能杀就行', w: [8,4,10,5,2,6,3,0,0,0,0,0,0,0,0,0] },
      { text: '听听建议，但关键时刻还是会冲', w: [3,8,0,7,0,5,1,1,4,3,0,0,2,0,0,2] },
      { text: '反思一下，调整节奏配合团队', w: [0,1,0,0,0,0,1,5,1,7,2,1,6,3,0,8] },
      { text: '我本来就不是冲的类型，是他们没配合好', w: [0,0,0,0,5,0,2,4,0,0,3,6,2,8,5,1] }
    ]
  },
  {
    q: '经济局（没钱买枪），你会怎么做？',
    opts: [
      { text: '起个鬼魅照样冲，枪法才是硬道理', w: [7,8,6,4,3,7,4,0,2,0,0,0,0,0,0,0] },
      { text: '老老实实eco，下把全队满配再打', w: [0,0,0,0,0,0,1,3,0,2,2,1,7,6,2,5] },
      { text: '捡队友或敌人的枪用', w: [2,1,3,1,4,0,2,0,0,0,0,2,0,3,3,0] },
      { text: '用技能恶心对面，给队友创造机会', w: [0,0,0,1,2,0,0,4,6,5,8,4,2,2,3,3] }
    ]
  },
  {
    q: '你更喜欢哪种武器手感？',
    opts: [
      { text: '一枪爆头的快感（Vandal）', w: [7,5,8,3,4,5,8,3,3,1,2,1,2,2,1,1] },
      { text: '稳定连射的舒适（Phantom）', w: [1,2,0,1,1,1,0,5,1,5,2,5,5,6,4,5] },
      { text: '近距离喷子的爽感', w: [2,3,2,8,0,2,0,0,5,0,0,0,1,0,0,0] },
      { text: '狙击枪一击致命的优雅', w: [3,1,3,0,6,0,4,4,0,0,0,2,1,5,3,1] }
    ]
  },
  {
    q: '进攻方开局，你倾向？',
    opts: [
      { text: '直接Rush，不给对面反应时间', w: [6,7,4,9,0,8,0,0,7,0,2,0,0,0,0,0] },
      { text: '先默认控图，找机会再打', w: [0,0,0,0,2,0,2,6,0,4,3,5,7,8,5,4] },
      { text: '分散摸点，收集信息后集中进攻', w: [1,0,0,0,3,0,1,8,0,6,1,7,4,4,3,3] },
      { text: '我一个人去偷另一个点', w: [4,1,5,0,8,2,3,0,0,0,0,1,0,0,6,0] }
    ]
  },
  {
    q: '队友被击倒了，你离他最近，你会？',
    opts: [
      { text: '冲过去打倒敌人再救他', w: [7,8,4,5,1,6,2,0,3,0,0,0,0,0,0,0] },
      { text: '先封烟/封技能再拉人', w: [0,0,0,0,0,0,0,2,0,3,1,1,8,6,5,7] },
      { text: '判断局势，安全了再拉', w: [0,1,0,0,3,0,2,6,0,2,2,5,3,4,4,4] },
      { text: '不管他，先保自己的命', w: [1,0,8,0,5,0,4,0,0,0,0,3,0,3,4,0] }
    ]
  },
  {
    q: '你觉得自己在团队中最像什么角色？',
    opts: [
      { text: '尖刀——第一个冲进去打开局面', w: [9,8,7,5,2,8,4,0,5,0,0,0,0,0,0,0] },
      { text: '大脑——指挥全局制定战术', w: [0,0,0,0,2,0,2,5,0,3,2,3,9,7,4,3] },
      { text: '眼睛——收集信息为队友指路', w: [0,0,0,0,3,0,1,9,0,7,1,8,2,3,5,2] },
      { text: '后盾——保护队友确保胜利', w: [0,0,0,0,0,0,0,2,1,4,2,0,3,1,1,9] }
    ]
  },
  {
    q: '面对一个很难攻的点位，你会？',
    opts: [
      { text: '闪光弹拉满，硬冲进去', w: [5,6,3,4,0,5,0,0,8,0,5,0,0,0,0,0] },
      { text: '换个点打，不跟他耗', w: [0,0,0,0,3,0,0,2,0,0,0,2,5,5,4,2] },
      { text: '用技能逼他走位，找角度击杀', w: [2,0,2,2,5,0,3,6,1,3,2,6,3,6,3,1] },
      { text: '等队友吸引注意力，我绕后', w: [3,2,4,1,7,2,3,1,0,0,0,2,0,1,6,0] }
    ]
  },
  {
    q: '你最享受的游戏时刻是？',
    opts: [
      { text: 'ACE（五杀）的那一刻', w: [8,7,10,5,3,6,5,0,0,0,0,0,0,0,0,0] },
      { text: '队友喊"漂亮！"的那一刻', w: [2,4,0,4,1,3,0,2,3,4,0,0,2,0,0,5] },
      { text: '战术完美执行的那一刻', w: [0,0,0,0,2,0,2,6,0,3,3,4,8,7,3,4] },
      { text: '残局翻盘的那一刻', w: [4,5,3,2,5,4,4,3,2,1,1,3,2,2,4,3] }
    ]
  },
  {
    q: '朋友问你"这把怎么打"，你会说？',
    opts: [
      { text: '"跟我冲！"然后直接拉出去', w: [8,9,4,7,0,8,0,0,6,0,0,0,0,0,0,0] },
      { text: '"等我看看信息再说"', w: [0,0,0,0,1,0,1,8,0,5,2,7,3,3,4,2] },
      { text: '"我来指挥，你听我报点"', w: [0,0,0,0,2,0,2,3,0,1,2,2,8,6,3,4] },
      { text: '"你先上，我在后面保你"', w: [0,1,0,0,0,0,0,2,0,6,1,0,1,0,0,8] }
    ]
  },
  {
    q: '你更倾向于哪种打法风格？',
    opts: [
      { text: '激进压制，让对手喘不过气', w: [7,6,8,6,1,7,3,0,5,0,3,0,0,0,0,0] },
      { text: '稳健运营，不犯错等对手犯错', w: [0,0,0,0,2,0,2,4,0,2,2,2,7,7,3,5] },
      { text: '灵活多变，根据局势随时调整', w: [1,2,0,0,4,1,1,5,0,4,1,4,4,4,5,3] },
      { text: '出其不意，打对手一个措手不及', w: [3,1,2,1,8,2,2,2,1,0,0,3,0,1,7,0] }
    ]
  },
  {
    q: '你在现实中遇到困难时，会？',
    opts: [
      { text: '直接面对，硬着头皮上', w: [6,8,4,5,0,6,3,0,7,0,3,0,0,0,0,0] },
      { text: '冷静分析，找到最优解再行动', w: [0,0,0,0,2,0,3,6,0,1,3,5,6,8,3,3] },
      { text: '找朋友帮忙，一起想办法', w: [0,2,0,2,0,1,0,2,2,8,0,0,2,0,0,7] },
      { text: '一个人默默消化，不想麻烦别人', w: [2,0,6,0,6,0,4,1,0,0,0,4,0,2,6,1] }
    ]
  },
  {
    q: '你觉得"强"的标准是什么？',
    opts: [
      { text: '能一个人Carry全场', w: [7,5,10,4,3,5,5,0,0,0,0,0,0,0,0,0] },
      { text: '能让队友变得更强', w: [0,1,0,0,0,0,0,4,2,8,1,1,4,0,0,9] },
      { text: '永远不做错误的决策', w: [0,0,0,0,2,0,2,5,0,2,3,4,8,8,4,4] },
      { text: '让对手感到恐惧', w: [3,2,6,2,5,1,2,0,3,0,0,8,0,4,5,0] }
    ]
  },
  {
    q: '如果可以拥有一种超能力，你选？',
    opts: [
      { text: '瞬移——想去哪就去哪', w: [8,2,2,0,7,5,1,0,0,0,0,0,0,0,5,0] },
      { text: '读心术——知道别人在想什么', w: [0,0,0,0,2,0,1,6,0,2,0,9,2,4,4,1] },
      { text: '治愈——可以治愈一切伤痛', w: [0,0,0,0,0,0,0,0,0,4,0,0,1,0,0,9] },
      { text: '隐身——谁也看不见我', w: [1,0,3,0,6,0,1,0,0,0,0,2,0,1,8,0] }
    ]
  },
  {
    q: '打排位时遇到摆烂队友，你会？',
    opts: [
      { text: '不管他，我一个人也能赢', w: [5,3,9,2,3,4,5,0,0,0,0,0,0,0,0,0] },
      { text: '鼓励他，尝试带动气氛', w: [0,7,0,5,0,3,0,1,2,6,0,0,1,0,0,5] },
      { text: '调整战术，减少对他的依赖', w: [0,0,0,0,2,0,1,5,0,2,3,3,7,6,3,3] },
      { text: '直接静音，专注自己的发挥', w: [3,0,3,0,5,2,4,2,0,0,2,3,0,3,5,0] }
    ]
  },
  {
    q: '你最喜欢的地图类型？',
    opts: [
      { text: '开阔地图，对枪机会多', w: [6,5,7,2,4,5,7,3,2,0,1,1,1,1,1,0] },
      { text: '狭窄地图，技能配合多', w: [0,2,0,5,0,1,0,2,6,3,5,2,4,5,2,4] },
      { text: '复杂地图，可以绕路偷人', w: [2,0,2,0,7,1,2,3,0,0,0,4,1,2,7,0] },
      { text: '都行，看团队怎么打', w: [0,1,0,1,0,0,0,3,1,5,1,2,3,2,1,5] }
    ]
  },
  {
    q: '你玩游戏时的专注状态是？',
    opts: [
      { text: '高度亢奋，越打越兴奋', w: [6,8,5,8,0,7,0,0,3,0,0,0,0,0,0,0] },
      { text: '冷静沉着，像一台机器', w: [1,0,3,0,3,0,7,5,0,0,6,3,4,6,3,3] },
      { text: '放松状态，享受过程', w: [2,3,0,3,1,2,0,2,1,6,0,0,2,0,0,4] },
      { text: '全神贯注，屏蔽一切干扰', w: [3,0,2,0,5,0,6,4,0,0,2,5,3,4,4,2] }
    ]
  },
  {
    q: '团灭对手后，你的第一反应是？',
    opts: [
      { text: '"还有谁？！"（发全部人消息）', w: [6,7,8,5,1,5,0,0,2,0,0,0,0,0,0,0] },
      { text: '默默继续打，保持节奏', w: [0,0,0,0,3,0,4,4,0,2,4,3,5,5,3,4] },
      { text: '跟队友分享喜悦', w: [1,4,0,6,0,3,0,1,2,5,0,0,1,0,0,4] },
      { text: '分析刚才的操作，看看有没有更好的打法', w: [0,0,0,0,1,0,2,5,0,1,2,4,4,4,2,3] }
    ]
  },
  {
    q: '你理想中的游戏搭档是什么样的？',
    opts: [
      { text: '跟我一样猛，一起冲就完事了', w: [6,7,4,7,0,6,2,0,4,0,0,0,0,0,0,0] },
      { text: '能配合我的节奏，互补型', w: [1,2,1,0,3,1,2,5,1,5,2,4,5,4,3,4] },
      { text: '能给我提供信息支持', w: [2,0,2,0,4,0,2,8,0,5,1,6,2,3,4,1] },
      { text: '能在我身后默默支持我', w: [0,1,0,0,0,0,0,2,0,5,0,0,2,0,0,8] }
    ]
  },
  {
    q: '最后一个问题：你觉得自己是？',
    opts: [
      { text: '天生的主角，聚光灯永远追着我', w: [6,9,7,4,2,5,2,0,0,0,0,0,0,0,0,0] },
      { text: '幕后的操盘手，棋局由我掌控', w: [0,0,0,0,3,0,2,4,0,1,2,5,6,8,5,2] },
      { text: '可靠的伙伴，有我在就不会输', w: [0,1,0,0,0,0,0,3,2,6,2,0,3,0,0,8] },
      { text: '自由的灵魂，规则束缚不了我', w: [4,2,3,2,6,4,1,0,0,0,0,1,0,0,3,0] }
    ]
  }
];

// ===== 状态 =====
let currentQuestion = 0;
let scores = {};

// 初始化分数
function initScores() {
  scores = {};
  Object.keys(AGENTS).forEach(k => scores[k] = 0);
}

// ===== 页面切换 =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ===== 开始测试 =====
function startQuiz() {
  currentQuestion = 0;
  initScores();
  showPage('quiz');
  renderQuestion();
}

// ===== 渲染题目 =====
function renderQuestion() {
  const q = QUESTIONS[currentQuestion];
  document.getElementById('currentQ').textContent = currentQuestion + 1;
  document.getElementById('totalQ').textContent = QUESTIONS.length;
  document.getElementById('progressFill').style.width = ((currentQuestion + 1) / QUESTIONS.length * 100) + '%';
  document.getElementById('questionText').textContent = q.q;

  const container = document.getElementById('optionsContainer');
  const letters = ['A', 'B', 'C', 'D'];
  container.innerHTML = '';

  q.opts.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.innerHTML = `
      <div class="option-letter">${letters[i]}</div>
      <div class="option-text">${opt.text}</div>
    `;
    div.onclick = () => selectOption(i);
    container.appendChild(div);
  });

  // 重新触发动画
  const card = document.getElementById('questionCard');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = 'fadeUp 0.4s ease';
}

// ===== 选择选项 =====
function selectOption(index) {
  const w = QUESTIONS[currentQuestion].opts[index].w;
  const keys = Object.keys(AGENTS);
  w.forEach((v, i) => {
    scores[keys[i]] += v;
  });

  currentQuestion++;
  if (currentQuestion < QUESTIONS.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// ===== 计算结果 =====
function showResult() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topAgent = AGENTS[sorted[0][0]];
  const maxScore = sorted[0][1];

  showPage('result');

  // 特工图片
  const portraitEl = document.getElementById('resultPortrait');
  portraitEl.src = topAgent.portrait;
  portraitEl.alt = topAgent.name;

  // 基本信息
  document.getElementById('resultRole').textContent = topAgent.role;
  document.getElementById('resultName').textContent = topAgent.name;
  document.getElementById('resultQuote').textContent = topAgent.quote;

  // 标签
  const tagsEl = document.getElementById('resultTags');
  tagsEl.innerHTML = topAgent.tags.map(t => `<span class="tag">${t}</span>`).join('');

  // 雷达图
  drawRadar(topAgent.dims);

  // 匹配度
  const matchList = document.getElementById('matchList');
  matchList.innerHTML = '';
  sorted.slice(0, 5).forEach(([key, score], i) => {
    const agent = AGENTS[key];
    const pct = Math.round(score / maxScore * 100);
    matchList.innerHTML += `
      <div class="match-item">
        <span class="match-rank">${i + 1}</span>
        <span class="match-name">${agent.name}</span>
        <div class="match-bar-wrap">
          <div class="match-bar" style="width:${pct}%"></div>
        </div>
        <span class="match-pct">${pct}%</span>
      </div>
    `;
  });

  // 角色档案
  document.getElementById('profileStyle').textContent = topAgent.style;
  document.getElementById('profilePosition').textContent = topAgent.position;
  document.getElementById('profileWeapon').textContent = topAgent.weapon;
  document.getElementById('profileTeammate').textContent = topAgent.teammate;

  // 深度解析
  document.getElementById('analysisCard').innerHTML = `<p>${topAgent.analysis}</p>`;

  // 滚动到顶部
  window.scrollTo(0, 0);
}

// ===== 雷达图 =====
function drawRadar(dims) {
  const canvas = document.getElementById('radarChart');
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const center = size / 2;
  const radius = size / 2 - 40;
  const keys = ['attack', 'info', 'team', 'strategy'];
  const values = keys.map(k => dims[k] / 100);

  ctx.clearRect(0, 0, size, size);

  // 背景网格
  for (let r = 0.25; r <= 1; r += 0.25) {
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
      const x = center + Math.cos(angle) * radius * r;
      const y = center + Math.sin(angle) * radius * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 轴线
  for (let i = 0; i < 4; i++) {
    const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(center + Math.cos(angle) * radius, center + Math.sin(angle) * radius);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();
  }

  // 数据区域
  ctx.beginPath();
  values.forEach((v, i) => {
    const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
    const x = center + Math.cos(angle) * radius * v;
    const y = center + Math.sin(angle) * radius * v;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,70,85,0.2)';
  ctx.fill();
  ctx.strokeStyle = '#FF4655';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 数据点
  values.forEach((v, i) => {
    const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
    const x = center + Math.cos(angle) * radius * v;
    const y = center + Math.sin(angle) * radius * v;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#FF4655';
    ctx.fill();
  });
}

// ===== 分享功能 =====
function shareResult() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topAgent = AGENTS[sorted[0][0]];
  const canvas = document.getElementById('shareCanvas');
  const ctx = canvas.getContext('2d');

  canvas.width = 600;
  canvas.height = 900;

  // 背景
  ctx.fillStyle = '#0a0a0f';
  ctx.fillRect(0, 0, 600, 900);

  // 装饰线
  ctx.strokeStyle = 'rgba(255,70,85,0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 600; i += 60) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 900); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(600, i); ctx.stroke();
  }

  // 标题区
  ctx.fillStyle = '#FF4655';
  ctx.font = 'bold 14px "Noto Sans SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('JUYQTI · 橘又青牌无畏契约人格测试', 300, 50);

  ctx.fillStyle = '#8888a0';
  ctx.font = '12px "Noto Sans SC", sans-serif';
  ctx.fillText(topAgent.role, 300, 90);

  // 特工名
  ctx.fillStyle = '#eaeaf0';
  ctx.font = 'bold 72px "Noto Sans SC", sans-serif';
  ctx.fillText(topAgent.name, 300, 180);

  // 台词
  ctx.fillStyle = '#8888a0';
  ctx.font = 'italic 18px "Noto Sans SC", sans-serif';
  ctx.fillText(`"${topAgent.quote}"`, 300, 230);

  // 标签
  const tags = topAgent.tags.join(' · ');
  ctx.fillStyle = '#FF4655';
  ctx.font = 'bold 16px "Noto Sans SC", sans-serif';
  ctx.fillText(tags, 300, 280);

  // 分割线
  ctx.strokeStyle = '#2a2a3a';
  ctx.beginPath(); ctx.moveTo(50, 310); ctx.lineTo(550, 310); ctx.stroke();

  // 雷达图
  const radarCenter = { x: 300, y: 460 };
  const radarRadius = 120;
  const dims = topAgent.dims;
  const dimKeys = ['attack', 'info', 'team', 'strategy'];
  const dimValues = dimKeys.map(k => dims[k] / 100);
  const dimLabels = ['进攻性', '信息量', '团队性', '策略性'];

  // 网格
  for (let r = 0.25; r <= 1; r += 0.25) {
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
      const x = radarCenter.x + Math.cos(angle) * radarRadius * r;
      const y = radarCenter.y + Math.sin(angle) * radarRadius * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();
  }

  // 数据
  ctx.beginPath();
  dimValues.forEach((v, i) => {
    const angle = (Math.PI * 2 * i / 4) - Math.PI / 2;
    const x = radarCenter.x + Math.cos(angle) * radarRadius * v;
    const y = radarCenter.y + Math.sin(angle) * radarRadius * v;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,70,85,0.25)';
  ctx.fill();
  ctx.strokeStyle = '#FF4655';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 标签
  ctx.fillStyle = '#8888a0';
  ctx.font = 'bold 12px "Noto Sans SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(dimLabels[0], radarCenter.x, radarCenter.y - radarRadius - 10);
  ctx.fillText(dimLabels[1], radarCenter.x + radarRadius + 20, radarCenter.y + 4);
  ctx.fillText(dimLabels[2], radarCenter.x, radarCenter.y + radarRadius + 20);
  ctx.fillText(dimLabels[3], radarCenter.x - radarRadius - 20, radarCenter.y + 4);

  // 匹配度
  const maxScore = sorted[0][1];
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FF4655';
  ctx.font = 'bold 13px "Noto Sans SC", sans-serif';
  ctx.fillText('匹配度排行', 60, 640);

  sorted.slice(0, 3).forEach(([key, score], i) => {
    const agent = AGENTS[key];
    const pct = Math.round(score / maxScore * 100);
    const y = 670 + i * 36;

    ctx.fillStyle = i === 0 ? '#FF4655' : '#8888a0';
    ctx.font = 'bold 14px "Noto Sans SC", sans-serif';
    ctx.fillText(`${i + 1}. ${agent.name}`, 60, y);

    // 进度条
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(200, y - 10, 250, 8);
    ctx.fillStyle = '#FF4655';
    ctx.fillRect(200, y - 10, 250 * pct / 100, 8);

    ctx.fillStyle = '#8888a0';
    ctx.font = '13px "Noto Sans SC", sans-serif';
    ctx.fillText(`${pct}%`, 460, y);
  });

  // 底部
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8888a0';
  ctx.font = '11px "Noto Sans SC", sans-serif';
  ctx.fillText('juyqti.github.io · 来测测你是什么人格', 300, 860);

  // 下载
  const link = document.createElement('a');
  link.download = `juyqti-${topAgent.en.toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ===== 重新测试 =====
function restart() {
  currentQuestion = 0;
  initScores();
  showPage('cover');
  window.scrollTo(0, 0);
}
