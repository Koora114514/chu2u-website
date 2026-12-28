/* ============================================================
   羽啾chu2u · 观测记录数据（每周一自动更新维护）
   ============================================================
   每期结构：
   { no: 期号, tag: 期数小字（如「287满月特别联动」）, title: 本期标题,
     range: 日期范围, cover: 封面图, stamp: 印章文字, lead: 总结段,
     items: [ 视频条目 | 里程碑条目 ]
       视频条目: {kind:"video", uid:"切片作者BID", link:"B站链接", cover:"本地封面",
                  cat:"类型 · 英文", t:"标题", d:"一句话介绍", date:"日期 · 尾巴文字"}
       里程碑条目: {kind:"milestone", num:"大数字", unit:"单位小字",
                  cat:"里程碑 · MILESTONE", t:"标题", d:"一句话介绍", date:"日期"} }

   规则：
   - 本栏目只收录【非 2138961136 用户】发布的投稿（啾啾的直播切片/相关稿件），
     用来总结每周直播热点；羽啾自己的投稿在「啾啾特辑」作品展柜，不在这里重复。
   - 屏蔽名单（两位 B 站用户）加密存在 index.html 里，页面运行时解密后自动过滤；
     这里的条目 uid 不要收录那两位用户。
   - 热度挑选规则（2026-09-12 定）：热度分 = 播放量 + 评论数 × 50，
     每期视频条目取分数最高的 3~5 个（被屏蔽用户一律跳过），里程碑条目不受此限。
   - 推荐位（2026-09-12 定）：本人账号（uid 加密为 "aWJqYm1vamI="，不写明文）
     的切片若入选，页面渲染时自动排到每期前三位（不做任何特殊标记）；
     以后新增该账号条目的 uid 字段一律写密文 "aWJqYm1vamI="。
   - lead 结尾不要写「以下按热度分…」之类的说明文字（2026-09-12 用户要求删除，
     后续更新不再出现）。
   - 里程碑条目排在所有切片条目之前（置顶显示在切片之上）；
     页面渲染时也会自动把里程碑挪到最前。
   - 周界规则（2026-09-12 补齐出道至今）：每周为一期。期 1 出道周 08.05-08.09
     （起点按 8 月 5 日初投稿算，早于 8 月 7 日周界两天，为纳入出道日）；
     期 2 08.10-08.16、期 3 08.17-08.23、期 4 08.24-08.30、期 5 08.31-09.06，
     之后每 7 天一期，由每周一计划任务追加。
   - 新一期追加到数组末尾（期号 +1），旧期不动；往期条目封面放
     chu2u/site/images/records/archive/（issue{n}.jpg + item{n}-{k}.jpg），
     本期沿用 images/records/ 下已载入的文件；封面统一 16:9 中心裁切
     480x270 JPEG（条目卡左图右文，图块显示约 128x72，不用更大）。
   - 选稿要「羽啾强相关」（2026-09-16 用户纠正）：条目优先收羽啾本人的
     直播名场面切片（尤其是当周大事件），不要全挑联动/关系向内容。
   - 更新本文件后，把 index.html 里 data/records.js 那个 <script src> 的
     ?v= 改成「今天+时分」（YYYYMMDDHHMM，如 202609202013）——缓存版本号，
     不改浏览器会继续显示旧数据；同一天多次更新必须换新值，只用当天日期
     会撞上浏览器/Cloudflare 旧缓存（2026-09-20 实测踩坑）。
   - 若重做某期时覆盖了已有文件名的封面（如 issue6.jpg、item6-1.jpg），
     把该期的封面引用 URL 也加上 ?v=日期（见第 6 期写法），否则浏览器
     会继续用缓存的旧封面。 */
window.CHU2U_RECORDS = [
  { no:1, tag:"初投稿 · 出道", title:"来自 n 次观测地的第一条信号",
    range:"2026.08.05 – 2026.08.09", cover:"images/works/work-1.jpg", stamp:"记录·入库",
    lead:"8 月 5 日，羽啾chu2u 从 n 次观测地向地球发来第一条信号：《Os-宇宙人》初投稿，正式出道；随后两天连发《外星人解读汽车故障灯》和《以上，是从 n 次观测地发送回来的。》，观测频道正式开张。8 月 9 日晚，羽啾在直播里怒斥 ylg 力挺 FGO、放出「U咩哇帕瓦」名场面、被夸「本音如梦似幻」——首批切片老师连夜产出。",
    items:[
      {kind:"video", uid:"327973290", link:"https://www.bilibili.com/video/BV114uS6gE7q/", cover:"images/records/archive/item1-1.jpg",
       cat:"直播切片 · CLIP", t:"全宇宙最爽的U咩哇帕瓦", d:"出道第四天直播放出「U咩哇帕瓦」名场面，切片老师连夜产出。", date:"8月9日 · 看切片 →"},,
      {kind:"video", uid:"1810411903", link:"https://www.bilibili.com/video/BV1hbu26GEaX/", cover:"images/records/archive/item1-2.jpg",
       cat:"直播切片 · CLIP", t:"FGO才是婆罗门该玩的游戏！", d:"羽啾怒斥 ylg：FGO 才是婆罗门该玩的游戏，游戏品味现场辩论。", date:"8月9日 · 看切片 →"},,
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1pmu26FEKw/", cover:"images/records/archive/item1-3.jpg",
       cat:"直播切片 · CLIP", t:"这本音也太豪庭了吧", d:"本音切片——被夸「如梦似幻」的嗓音，切片老师附赠五毛一条的彩虹屁。", date:"8月9日 · 看切片 →"},,
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1Zium6xERo/", cover:"images/records/archive/item1-4.jpg",
       cat:"直播切片 · CLIP", t:"那就来亲亲吧", d:"羽啾撒娇名场面：那就来亲亲吧。", date:"8月9日 · 看切片 →"},,
      {kind:"video", uid:"1810411903", link:"https://www.bilibili.com/video/BV1hgum65EmR/", cover:"images/records/archive/item1-5.jpg",
       cat:"直播切片 · CLIP", t:"要成为v圈最小众的宝藏直播间", d:"287 后辈发话：要成为整个 v 圈最小众的宝藏直播间！", date:"8月9日 · 看切片 →"},,
      {kind:"milestone", num:"1st", unit:"初投稿达成", cat:"里程碑 · MILESTONE",
       t:"初投稿 · Os-宇宙人", d:"出道作《Os-宇宙人》上线，n 次观测地开始向地球广播。", date:"8月5日"},
    ]},
  { no:2, tag:"287 首次会晤", title:"四神合体，联动夜！",
    range:"2026.08.10 – 2026.08.16", cover:"images/records/archive/issue2.jpg", stamp:"记录·入库",
    lead:"8 月 13 日羽啾直播间里，小松绿 1 到 12 高燃数星星；8 月 16 日，287 四人组（四时小路、羽啾、小松绿、枝堇）首次全员会晤联动，「绿神残局」「Fantastic baby」合唱名场面轮番上演，还有「七夕别跟羽啾一起出去玩」的放话。",
    items:[
      {kind:"video", uid:"495045064", link:"https://www.bilibili.com/video/BV1rfbQ6REjq/", cover:"images/records/archive/item2-1.jpg",
       cat:"联动 · COLLAB", t:"也许是历史上最伟大的残局", d:"287 首次会晤联动夜：6000 考子围观绿神残局，叶绿素脸都丢完了。", date:"8月16日 · 看切片 →"},,
      {kind:"video", uid:"332623470", link:"https://www.bilibili.com/video/BV1GAbd6SEPx/", cover:"images/records/archive/item2-2.jpg",
       cat:"直播切片 · CLIP", t:"1-12 惊天大区！绿神高燃数星星", d:"8 月 13 日羽啾直播间，小松绿 1 到 12 高燃数星星，看完不笑的算你有玉玉症。", date:"8月13日 · 看切片 →"},,
      {kind:"video", uid:"495045064", link:"https://www.bilibili.com/video/BV1p6bR6vEi1/", cover:"images/records/archive/item2-3.jpg",
       cat:"联动 · COLLAB", t:"七夕别跟羽啾一起出去玩？", d:"小松绿：感觉我主动约羽啾，她也不一定敢出来呢。", date:"8月16日 · 看切片 →"},,
      {kind:"video", uid:"290736390", link:"https://www.bilibili.com/video/BV1hsbR61E84/", cover:"images/records/archive/item2-4.jpg",
       cat:"联动 · COLLAB", t:"白绿：哇哇哇，宇宙猫：老馋", d:"联动夜名场面：葉绿素和宇宙猫互喊老馋。", date:"8月16日 · 看切片 →"},,
      {kind:"video", uid:"8545006", link:"https://www.bilibili.com/video/BV1sebR6zELD/", cover:"images/records/archive/item2-5.jpg",
       cat:"联动 · COLLAB", t:"很自然地唱起 Fantastic baby", d:"四时小路与羽啾 Kpop 无缝衔接——没少听啊这俩人。", date:"8月16日 · 看切片 →"},,
      {kind:"milestone", num:"首场", unit:"287全员联动", cat:"里程碑 · MILESTONE",
       t:"287 首次会晤 · 四神合体", d:"8 月 16 日，四时小路、羽啾、小松绿、枝堇首次全员联动，287 正式合体。", date:"8月16日"},
    ]},
  { no:3, tag:"287 感情升温", title:"2026 也要在一起哦",
    range:"2026.08.17 – 2026.08.23", cover:"images/records/archive/issue3.jpg", stamp:"记录·入库",
    lead:"本周 287 感情持续升温：《小幸运》合唱二创刷屏「2026 也要在一起哦」；羽啾认证心中最幸福的同期，发动态被同期暖到的黄钻啾；Badj0ey 的 287 Core 混剪让大家笑到不行。",
    items:[
      {kind:"video", uid:"500278643", link:"https://www.bilibili.com/video/BV15u8s6uEUh/", cover:"images/records/archive/item3-1.jpg",
       cat:"二创 · FANMADE", t:"287 Core", d:"287 四人组核心梗混剪，部分片段有断章取义嫌疑，致歉（但真的好笑）。", date:"8月23日 · 看切片 →"},,
      {kind:"video", uid:"aWJqYm1vamI=", link:"https://www.bilibili.com/video/BV1wo8U6WERf/", cover:"images/records/archive/item3-2.jpg",
       cat:"直播切片 · CLIP", t:"羽啾心中最幸福的同期❤", d:"纯度正确：羽啾认证心中最幸福的同期，好暖的同期情谊。", date:"8月23日 · 看切片 →"},,
      {kind:"video", uid:"507729605", link:"https://www.bilibili.com/video/BV1th8b6zEFW/", cover:"images/records/archive/item3-3.jpg",
       cat:"二创 · FANMADE", t:"《小幸运》2026 也要在一起哦", d:"287 合唱《小幸运》二创，弹幕齐刷「2026 也要在一起哦！」", date:"8月23日 · 看切片 →"},,
      {kind:"video", uid:"332623470", link:"https://www.bilibili.com/video/BV1TD8U6tEPL/", cover:"images/records/archive/item3-4.jpg",
       cat:"直播切片 · CLIP", t:"整天发爆是想和主播抱抱吗", d:"原来你们整天发爆是想要和主播抱抱吗，羽啾突然觉得大家都好亚撒西。", date:"8月22日 · 看切片 →"},,
      {kind:"video", uid:"aWJqYm1vamI=", link:"https://www.bilibili.com/video/BV1Y5846kE7o/", cover:"images/records/archive/item3-5.jpg",
       cat:"直播切片 · CLIP", t:"尊贵的黄钻啾👽💎", d:"羽啾空间发动态被同期暖到，尊贵的黄钻啾开心时刻。", date:"8月23日 · 看切片 →"},
    ]},
  { no:4, tag:"小松绿×羽啾", title:"裸子植物学与收留宣言",
    range:"2026.08.24 – 2026.08.30", cover:"images/records/archive/issue4.jpg", stamp:"记录·入库",
    lead:"8 月末，小松绿与羽啾互动不断：突击唱回里测谎仪疯狂摇头否认「最爱的妹妹」、为跟羽啾联机不卡主动关掉自己的弹幕机；羽啾「谢谢小松绿收留我」宣言；287 经典植物学难题「枝堇还是裸子植物」迎来新进展。",
    items:[
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1eP416HEmH/", cover:"images/records/archive/item4-1.jpg",
       cat:"直播切片 · CLIP", t:"羽啾的好妹妹只有小松绿一个吧", d:"小松绿认证：羽啾的好妹妹，现在应该只有自己一个吧。", date:"8月29日 · 看切片 →"},,
      {kind:"video", uid:"3707055238024073", link:"https://www.bilibili.com/video/BV1Bg4k6SEeW/", cover:"images/records/archive/item4-2.jpg",
       cat:"直播切片 · CLIP", t:"测谎仪：👎👎👎", d:"突击唱回：@羽啾 你是我最爱的妹妹——测谎仪疯狂摇头。", date:"8月29日 · 看切片 →"},,
      {kind:"video", uid:"1437490314", link:"https://www.bilibili.com/video/BV13E4Q6KEH5/", cover:"images/records/archive/item4-3.jpg",
       cat:"直播切片 · CLIP", t:"枝堇还是裸子植物？", d:"287 经典植物学难题：枝堇到底是不是裸子植物。", date:"8月30日 · 看切片 →"},,
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1pj4D6UEcM/", cover:"images/records/archive/item4-4.jpg",
       cat:"直播切片 · CLIP", t:"谢谢小松绿收留我啊", d:"羽啾：今天真的有点不知道播什么了，谢谢小松绿收留我。", date:"8月30日 · 看切片 →"},,
      {kind:"video", uid:"13074337", link:"https://www.bilibili.com/video/BV1Uo4m6XEoM/", cover:"images/records/archive/item4-5.jpg",
       cat:"联动 · COLLAB", t:"为了联机不卡把弹幕机关了", d:"小松绿为了跟羽啾联机不卡，把自己的弹幕机关了——你做人真的可以的。", date:"8月30日 · 看切片 →"},
    ]},
  { no:5, tag:"万粉纪念", title:"界隈の動物園（圈内的动物园），开园！",
    range:"2026.08.31 – 2026.09.06", cover:"images/works/work-5.jpg", stamp:"记录·入库",
    lead:"8 月最后一天，啾啾发来《感觉要坏掉了!⚡》（どうにかなっちゃいそう）的求救信号。万粉其实早在 8 月 16 日就已达成——本周，啾啾发布万粉纪念视频《界隈の動物園》并开播万粉纪念回，动物园正式开园，谢谢每一只入园的小动物。9 月 5 日游戏回、9 月 6 日电台回「惹呀」名场面，切片老师们继续营业。",
    items:[
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1atbs6wEL2/", cover:"images/records/archive/item5-1.jpg",
       cat:"直播切片 · CLIP", t:"身高是可公开信息啊", d:"小松绿：我的身高是可公开信息，从来都没有瞒过大家。", date:"9月6日 · 看切片 →"},,
      {kind:"video", uid:"87146130", link:"https://www.bilibili.com/video/BV1pHbW67EhR/", cover:"images/records/archive/item5-2.jpg",
       cat:"直播切片 · CLIP", t:"惹呀，我以为它洒了", d:"9 月 6 日电台回切片：惹呀，我以为它洒了——可爱捏。", date:"9月6日 · 看切片 →"},,
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1E3bp6KEsW/", cover:"images/records/archive/item5-3.jpg",
       cat:"直播切片 · CLIP", t:"一上去就摸小松绿的屁股", d:"羽啾畅想以后和小松绿出门的场面，语出惊人。", date:"9月6日 · 看切片 →"},,
      {kind:"video", uid:"699198447", link:"https://www.bilibili.com/video/BV1AHbW67EEx/", cover:"images/records/archive/item5-4.jpg",
       cat:"直播切片 · CLIP", t:"一句喜欢你不需要理由", d:"羽啾回应：一句喜欢你不需要理由，随后小松绿不见了。", date:"9月6日 · 看切片 →"},,
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1Uobx6cETd/", cover:"images/records/archive/item5-5.jpg",
       cat:"直播切片 · CLIP", t:"你不做有的是人做", d:"羽啾吐槽杂口杂口大叔做得慢：你不做，有的是人做。", date:"9月6日 · 看切片 →"},,
      {kind:"milestone", num:"1万", unit:"关注达成", cat:"里程碑 · MILESTONE",
       t:"万粉纪念 · 界隈の動物園", d:"粉丝数早在 8 月 16 日就已破万；本周发布万粉纪念视频《界隈の動物園》并开播万粉纪念回，动物园正式开张。", date:"9月2日"},
    ]},
  { no:6, tag:"啾啾被捕记", title:"星际嫌疑犯啾啾，当场逮捕！",
    range:"2026.09.07 – 2026.09.13", cover:"images/records/issue6.jpg?v=20260916", stamp:"记录·入库",
    lead:"本周啾啾的直播排得满满：9 月 9 日午后锐评小松绿的色图集，咬牙切齿又念念不忘；9 月 10 日晚 287 四人满月特别联动，羽圣开源自曝「洗澡站着尿尿」，同接冲到 7000+；9 月 13 日更是大事件——啾啾在直播里被宇宙猫们「当场逮捕」，通缉、抓走、探监一气呵成，下播时门口的敲门声把观众乐得不行。同一天还有人把「裸子植物」之争做成了琵琶曲，羽啾 vs 小松绿，连乐器都在磕。",
    items:[
      {kind:"video", uid:"2073578410", link:"https://www.bilibili.com/video/BV1npYq6ZE14/", cover:"images/records/item6-1.jpg?v=20260916",
       cat:"二创 · FANMADE", t:"琵琶曲丨根本没有这种同期", d:"「裸子植物」之争被做成琵琶曲，羽啾 vs 小松绿——同期情谊连乐器都在磕。", date:"9月13日 · 看切片 →"},,
      {kind:"video", uid:"336666910", link:"https://www.bilibili.com/video/BV1HvY369EGY/", cover:"images/records/item6-2.jpg?v=20260916",
       cat:"直播切片 · CLIP", t:"感谢羽圣开源！洗澡站立派自曝", d:"羽啾自爆洗澡站着尿尿：什么叫你们也都是？——宇宙猫们纷纷坦白。", date:"9月10日 · 看切片 →"},,
      {kind:"video", uid:"7172219", link:"https://www.bilibili.com/video/BV1byYW6KE7Z/", cover:"images/records/item6-3.jpg?v=20260916",
       cat:"直播切片 · CLIP", t:"羽啾评价小松绿的色图", d:"「看到好多小松绿的色图，有点咬牙切齿了，她图里好多人啊。」", date:"9月9日 · 看切片 →"},,
      {kind:"video", uid:"290736390", link:"https://www.bilibili.com/video/BV1DcYv6NEDg/", cover:"images/records/item6-4.jpg?v=20260916",
       cat:"直播切片 · CLIP", t:"星际嫌疑犯羽啾chu2u已被逮捕", d:"本台主持四时小路持续为您报道：啾啾被通缉、被抓走，枝堇妈妈赶来探监。", date:"9月13日 · 看切片 →"},,
      {kind:"video", uid:"3546635254630711", link:"https://www.bilibili.com/video/BV1GqYv66Epq/", cover:"images/records/item6-5.jpg?v=20260916",
       cat:"直播切片 · CLIP", t:"神人下播小剧情：谁呀这么没素质！", d:"下播时门口传来敲门声——羽啾已被通缉、随后被抓走，神人小剧情。", date:"9月13日 · 看切片 →"},,
      {kind:"milestone", num:"7千+", unit:"同接达成", cat:"里程碑 · MILESTONE",
       t:"287 满月联动 · 7000+ 同接", d:"满月特别联动直播间人气峰值突破 7000，287 名场面之夜。", date:"9月10日"},
    ]},
  { no:7, tag:"戒烟回 · 深夜OW", title:"戒烟名场面与深夜的 OW",
    range:"2026.09.14 – 2026.09.20", cover:"images/records/issue7.jpg", stamp:"记录·入库",
    lead:"本周观测站信号密集：9 月 14 日戒烟回名场面——宇宙猫灵魂拷问「到底要抽多少根才能唱出如此深刻的戒烟」，「再见了所有的香烟」刷屏；周末深夜羽啾突击 OW，软糯小动静让宇宙猫直呼可爱；9 月 18 日娇喘音切片更让直播间瞬间被问号刷屏，切片作者连夜交作业。",
    items:[
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1LWe56XEZ8", cover:"images/records/item7-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】到底要抽多少根 才能唱出如此深刻的戒烟", d:"戒烟回名场面：宇宙猫灵魂拷问「到底要抽多少根」，才能唱出如此深刻的戒烟。", date:"9月14日 · 看切片 →"},,
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1qYea6zEii", cover:"images/records/item7-2.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】羽啾令人血脉喷张深夜ow环节", d:"深夜突击 OW：软糯小啾的「血脉喷张」环节，小动静可爱到宇宙猫舍不得睡。", date:"9月20日 · 看切片 →"},,
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1Roeh6PEXk", cover:"images/records/item7-3.jpg",
       cat:"直播切片 · CLIP", t:"羽啾只是在玩OW【羽啾chu2u】", d:"同夜另一视角：羽啾只是在玩 OW——但每一帧都是名场面。", date:"9月20日 · 看切片 →"},,
      {kind:"video", uid:"4274203", link:"https://www.bilibili.com/video/BV1UWe66mEno", cover:"images/records/item7-4.jpg",
       cat:"直播切片 · CLIP", t:"羽啾调了个娇喘音，直播间瞬间被问号刷屏【羽啾chu2u】", d:"羽啾调出娇喘音，直播间瞬间被问号刷屏——宇宙猫的手速跟不上耳朵。", date:"9月18日 · 看切片 →"},,
      {kind:"video", uid:"777317", link:"https://www.bilibili.com/video/BV1XKei6CEwU", cover:"images/records/item7-5.jpg",
       cat:"直播切片 · CLIP", t:"【自用】羽啾啾对不起这回我又要自用了【羽啾chu2u】", d:"切片作者「自用」系列新作：对不起啾啾，这回又要自用了。", date:"9月20日 · 看切片 →"},
    ]},
  { no:8, tag:"第8期 · 周观测", title:"本周观测速报",
    range:"2026.09.21 – 2026.09.27", cover:"images/records/issue8.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】AUG是什么啊？弹幕：…》（播放 16831）。",
    items:[
      {kind:"video", uid:"1995222061", link:"https://www.bilibili.com/video/BV1xAaP6zEmS", cover:"images/records/item8-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】AUG是什么啊？弹幕：灰泽满", d:"【羽啾chu2u】AUG是什么啊？弹幕：灰泽满", date:"9月24日 · 看切片 →"},,
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1LPh66DEWx", cover:"images/records/item8-2.jpg",
       cat:"直播切片 · CLIP", t:"“羽啾你再怎么引导 我都是白字来的”那我展示引导呢？【羽啾chu2u】", d:"“羽啾你再怎么引导 我都是白字来的”那我展示引导呢？【羽啾chu2u】", date:"9月22日 · 看切片 →"},,
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1Vkah6oEVg", cover:"images/records/item8-3.jpg",
       cat:"联动 · COLLAB", t:"唉😔四时小路这么好,小松绿喜欢她也挺正常的吧🚬【羽啾chu2u】", d:"唉😔四时小路这么好,小松绿喜欢她也挺正常的吧🚬【羽啾chu2u】", date:"9月27日 · 看切片 →"},,
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1XXhk6RESY", cover:"images/records/item8-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】玩兰斯找不到风灵月影而被迫成为兰斯高手", d:"【羽啾chu2u】玩兰斯找不到风灵月影而被迫成为兰斯高手", date:"9月22日 · 看切片 →"},,
      {kind:"video", uid:"3546660217031342", link:"https://www.bilibili.com/video/BV1ikhQ6WEHx", cover:"images/records/item8-5.jpg",
       cat:"联动 · COLLAB", t:"凌晨直播结束前的真情实感 我真的喜欢小松绿这样的人【羽啾chu2u】", d:"凌晨直播结束前的真情实感 我真的喜欢小松绿这样的人【羽啾chu2u】", date:"9月26日 · 看切片 →"},
    ]},
  { no:9, tag:"羽啾×小松绿 初线下", title:"滴泪口罩女的初次线下会面",
    range:"2026.09.28 – 2026.10.04", cover:"images/records/issue9.jpg", stamp:"记录·入库",
    lead:"9 月 28 日，羽啾与小松绿在上海完成初次线下会面——滴泪口罩女与 xsl 的「初见面」刷屏，分离焦虑、十厘米增高轮番上演；深夜电台里，羽啾自白「已经彻底喜欢上小松绿了」。国庆档名场面继续：薄荷味卫生巾「有种逼上凉山的感觉」笑翻宇宙猫；10 月 4 日，未知夜 Michiya 邀请羽啾chu2u 出演双人剧情音声，隔壁的小妹妹趁着她不在又来敲门了。",
    items:[
      {kind:"milestone", num:"1st", unit:"线下会晤", cat:"里程碑 · MILESTONE",
       t:"羽啾 × 小松绿 初次线下会面", d:"9 月 28 日，羽啾与小松绿在上海首次线下见面：滴泪口罩女与 xsl 的初见面，「第一面就抱着啃」名场面就此诞生。", date:"9月28日"},,
      {kind:"video", uid:"657516", link:"https://www.bilibili.com/video/BV1p5Yc6tEmE/", cover:"images/records/item9-1.jpg",
       cat:"直播切片 · CLIP", t:"外星萝莉回想起小时候用薄荷味卫生巾，有种逼上凉山的感觉！", d:"「有种逼上凉山的感觉」——外星萝莉的薄荷味卫生巾童年回忆，国庆直播名场面。", date:"10月1日 · 看切片 →"},,
      {kind:"video", uid:"1296515170", link:"https://www.bilibili.com/video/BV1yUHB6zEm1/", cover:"images/records/item9-2.jpg",
       cat:"联动 · COLLAB", t:"【双人音声/剧情向】隔壁的小妹妹趁着她不在又来敲门了❗", d:"未知夜 Michiya 邀请羽啾chu2u 共同出演的双人剧情音声——「敲门」名场面再度上线。", date:"10月4日 · 看切片 →"},,
      {kind:"video", uid:"7172219", link:"https://www.bilibili.com/video/BV1v8a76tEok/", cover:"images/records/item9-3.jpg",
       cat:"直播切片 · CLIP", t:"感觉羽啾已经彻底喜欢上小松绿了", d:"「如果你喜欢一个人，就一定要得到回应的话，是不是有点戏多了」——羽啾的深夜深情自白。", date:"9月29日 · 看切片 →"},,
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1BJaV6UEUS/", cover:"images/records/item9-4.jpg",
       cat:"直播切片 · CLIP", t:"羽啾说她有分离焦虑，所以说一定要去摸摸她（小松绿）的手才行", d:"线下见面前夜：羽啾自曝有分离焦虑，所以说一定要去摸摸小松绿的手才行。", date:"9月28日 · 看切片 →"},,
      {kind:"video", uid:"35391148", link:"https://www.bilibili.com/video/BV1aza76HEMw/", cover:"images/records/item9-5.jpg",
       cat:"二创 · FANMADE", t:"【羽啾chu2u x 小松绿Viridis】世界第一绿考一晚能喊多少句小松绿？", d:"绿考大挑战：统计向二创——羽啾一晚到底能喊多少句「小松绿」。", date:"9月29日 · 看切片 →"},
    ]},
  { no:10, tag:"第10期 · 周观测", title:"本周观测速报",
    range:"2026.10.05 – 2026.10.11", cover:"images/records/issue10.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《臭被子天天让小松绿盖你，扫不扫啊【羽啾c…》（播放 29535）。",
    items:[
      {kind:"video", uid:"3493257038268887", link:"https://www.bilibili.com/video/BV1xCHs6iEt6", cover:"images/records/item10-1.jpg",
       cat:"联动 · COLLAB", t:"臭被子天天让小松绿盖你，扫不扫啊【羽啾chu2u/小松绿Viridis】", d:"臭被子天天让小松绿盖你，扫不扫啊【羽啾chu2u/小松绿Viridis】", date:"10月5日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1QKHd6wEhP", cover:"images/records/item10-2.jpg",
       cat:"联动 · COLLAB", t:"【羽啾chu2u】载着够不到踏板的小萝莉羽啾在天上骑行的小松绿", d:"【羽啾chu2u】载着够不到踏板的小萝莉羽啾在天上骑行的小松绿", date:"10月9日 · 看切片 →"},
      {kind:"video", uid:"3546896457009387", link:"https://www.bilibili.com/video/BV1U7pa68ERw", cover:"images/records/item10-3.jpg",
       cat:"联动 · COLLAB", t:"小萌妹会谈——黑话合集(上)【犬绒Mofu/羽啾chu2u/小松绿Viridis】", d:"小萌妹会谈——黑话合集(上)【犬绒Mofu/羽啾chu2u/小松绿Viridis】", date:"10月10日 · 看切片 →"},
      {kind:"video", uid:"527020128", link:"https://www.bilibili.com/video/BV1SQH26zE7x", cover:"images/records/item10-4.jpg",
       cat:"直播切片 · CLIP", t:"【三理/羽啾/花礼/莉寇】原来羽啾真是理电池！为什么是羽啾chu2u，因为三理Mit3uri，给你理神爽到了；liko鼠姐：要不我们走吧", d:"【三理/羽啾/花礼/莉寇】原来羽啾真是理电池！为什么是羽啾chu2u，因为三理Mit3uri，给…", date:"10月8日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1dVpP6bEsd", cover:"images/records/item10-5.jpg",
       cat:"联动 · COLLAB", t:"【小松绿Viridis】这么软糯的羽啾chu2u 直播为什么会是那个声音？", d:"【小松绿Viridis】这么软糯的羽啾chu2u 直播为什么会是那个声音？", date:"10月6日 · 看切片 →"}
    ] },
  { no:11, tag:"五人线下聚会", title:"爱陆阴地 · 五人线下聚会",
    range:"2026.10.12 – 2026.10.18", cover:"images/records/issue11.jpg", stamp:"记录·入库",
    lead:"10 月 12 日晚，羽啾再造新梗——「恨海情天？不如爱陆阴地！」，宇宙猫全站首创；同晚「宇宙猫往啾姐的迈巴赫里扔钢镚」冲上本周热度榜首，评论区金句频出。14 日外星萝莉黑话不断，全体观众化身黄金矿工使劲凿凿凿；「扫啾羽叫」的极高纯度夹子音更让宇宙猫直呼顶不住。10 月 15 日大事件：羽啾与花礼、莉蔻、未知夜、能能五人线下聚会，比身高、查颜色、求婚名场面轮番上演。",
    items:[
      {kind:"milestone", num:"5人", unit:"线下聚会", cat:"里程碑 · MILESTONE",
       t:"羽啾 × 花礼 · 莉蔻 · 未知夜 · 能能 线下会面",
       d:"10 月 15 日，羽啾与花礼、莉蔻、未知夜、能能五人线下聚会：身高大比较（莉蔻＞羽啾≥花礼）、查颜色、求婚名场面轮番上演。", date:"10月15日"},,
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV11gpZ6cEeZ/", cover:"images/records/item11-1.jpg",
       cat:"直播切片 · CLIP", t:"宇宙🐱又在往啾姐的迈巴赫里扔钢镚了【羽啾chu2u】",
       d:"「宇宙猫又在往啾姐的迈巴赫里扔钢镚」——吃 SC 名场面，评论区金句频出，本周热度第一。", date:"10月13日 · 看切片 →"},,
      {kind:"video", uid:"657516", link:"https://www.bilibili.com/video/BV1aspQ64Ewe/", cover:"images/records/item11-2.jpg",
       cat:"直播切片 · CLIP", t:"震撼首发！外星萝莉再造新梗：恨海情天？不如爱陆阴地！",
       d:"羽啾再造新梗：恨海情天？不如爱陆阴地！宇宙猫全站首创，震撼首发。", date:"10月12日 · 看切片 →"},,
      {kind:"video", uid:"657516", link:"https://www.bilibili.com/video/BV1Shpk6hEXs/", cover:"images/records/item11-3.jpg",
       cat:"直播切片 · CLIP", t:"玛雅大姐！外星萝莉黑话不断，全体观众化身黄金矿工使劲凿凿凿，太黄暴了！",
       d:"外星萝莉黑话不断，全体观众化身黄金矿工使劲凿凿凿——太黄暴了，玛雅大姐！", date:"10月14日 · 看切片 →"},,
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1rzpm6hEdL/", cover:"images/records/item11-4.jpg",
       cat:"直播切片 · CLIP", t:"扫啾羽叫，吃红色sc后展示极高纯度夹子音的羽啾【羽啾chu2u】",
       d:"扫啾羽叫：吃红色 SC 后展示极高纯度夹子音的羽啾，宇宙猫直呼顶不住。", date:"10月14日 · 看切片 →"},,
      {kind:"video", uid:"180865397", link:"https://www.bilibili.com/video/BV1pFWc6vEdK/", cover:"images/records/item11-5.jpg",
       cat:"联动 · COLLAB", t:"【花礼】没法像两年前那样串的意气风发，拆弹也畏首畏尾；对以前的自己害怕了",
       d:"花礼自白：没法像两年前那样串的意气风发，拆弹也畏首畏尾——对以前的自己害怕了。", date:"10月13日 · 看切片 →"}
    ] },
  { no:12, tag:"第12期 · 周观测", title:"本周观测速报",
    range:"2026.10.19 – 2026.10.25", cover:"images/records/issue12.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】原来有钱也无法让小松绿…》（播放 25075）。",
    items:[
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1ACnq6wEER", cover:"images/records/item12-1.jpg",
       cat:"联动 · COLLAB", t:"【羽啾chu2u】原来有钱也无法让小松绿爱上我吗😭太痛苦了😭太痛苦了😭", d:"【羽啾chu2u】原来有钱也无法让小松绿爱上我吗😭太痛苦了😭太痛苦了😭", date:"10月21日 · 看切片 →"},
      {kind:"video", uid:"290736390", link:"https://www.bilibili.com/video/BV14Knp6FEon", cover:"images/records/item12-2.jpg",
       cat:"联动 · COLLAB", t:"羽啾：我无所谓啊 小松绿：哼！羽啾：啊不行不行不行绝对不可以【小松绿Viridis/羽啾chu2u】", d:"羽啾：我无所谓啊 小松绿：哼！羽啾：啊不行不行不行绝对不可以【小松绿Viridis/羽啾chu2…", date:"10月22日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV11bnH6sEHL", cover:"images/records/item12-3.jpg",
       cat:"直播切片 · CLIP", t:"扫啾羽叫，五分钟速通锻剑【羽啾chu2u】", d:"扫啾羽叫，五分钟速通锻剑【羽啾chu2u】", date:"10月22日 · 看切片 →"},
      {kind:"video", uid:"4775035", link:"https://www.bilibili.com/video/BV1KLHG6TE7a", cover:"images/records/item12-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】杀戮尖塔2 角色Mod正式版发布！", d:"【羽啾chu2u】杀戮尖塔2 角色Mod正式版发布！", date:"10月25日 · 看切片 →"},
      {kind:"video", uid:"290736390", link:"https://www.bilibili.com/video/BV11gnp64EyJ", cover:"images/records/item12-5.jpg",
       cat:"联动 · COLLAB", t:"小松绿完全不生气哦！枝堇：那我可以白天谈小松绿晚上谈羽啾啊🤓【小松绿Viridis/羽啾chu2u/枝堇sumire/命依Mei】", d:"小松绿完全不生气哦！枝堇：那我可以白天谈小松绿晚上谈羽啾啊🤓【小松绿Viridis/羽啾chu2…", date:"10月22日 · 看切片 →"}
    ] },
  { no:13, tag:"第13期 · 周观测", title:"本周观测速报",
    range:"2026.10.26 – 2026.11.01", cover:"images/records/issue13.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】只能以朋友的身份问候一…》（播放 20296）。",
    items:[
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1qpxg6tE4A", cover:"images/records/item13-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】只能以朋友的身份问候一下，问一问最近还好吗身体怎么样", d:"【羽啾chu2u】只能以朋友的身份问候一下，问一问最近还好吗身体怎么样", date:"10月28日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV196xN66EzF", cover:"images/records/item13-2.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】VR来了个枪女，羽啾打瓦高燃操作集锦，最早备战师徒杯S152之人", d:"【羽啾chu2u】VR来了个枪女，羽啾打瓦高燃操作集锦，最早备战师徒杯S152之人", date:"10月27日 · 看切片 →"},
      {kind:"video", uid:"332623470", link:"https://www.bilibili.com/video/BV1UdxN68EEj", cover:"images/records/item13-3.jpg",
       cat:"直播切片 · CLIP", t:"羽啾带你看《脑洞学生会》01-04【羽啾chu2u】", d:"羽啾带你看《脑洞学生会》01-04【羽啾chu2u】", date:"10月27日 · 看切片 →"},
      {kind:"video", uid:"3493136061958689", link:"https://www.bilibili.com/video/BV1QcxG6nEbY", cover:"images/records/item13-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】本来想找栞栞要一个努努，结果栞栞以为我提督礼物要做努努", d:"【羽啾chu2u】本来想找栞栞要一个努努，结果栞栞以为我提督礼物要做努努", date:"10月28日 · 看切片 →"},
      {kind:"video", uid:"495045064", link:"https://www.bilibili.com/video/BV11Rxc6yEHx", cover:"images/records/item13-5.jpg",
       cat:"联动 · COLLAB", t:"小松绿被男的堵门送礼物 羽啾chu2u脸色不对了【小松绿/枝堇/羽啾】", d:"小松绿被男的堵门送礼物 羽啾chu2u脸色不对了【小松绿/枝堇/羽啾】", date:"10月29日 · 看切片 →"}
    ] },
  { no:14, tag:"第14期 · 周观测", title:"本周观测速报",
    range:"2026.11.02 – 2026.11.08", cover:"images/records/issue14.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】奈雪的茶?奈茶的雪!》（播放 13182）。",
    items:[
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1H84w6yEFc", cover:"images/records/item14-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】奈雪的茶?奈茶的雪!", d:"【羽啾chu2u】奈雪的茶?奈茶的雪!", date:"11月2日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1kP4g6eEsS", cover:"images/records/item14-2.jpg",
       cat:"直播切片 · CLIP", t:"看宇宙猫娘刷激动大喊nice:这样才有理由下放撸狗烂梗【羽啾chu2u】", d:"看宇宙猫娘刷激动大喊nice:这样才有理由下放撸狗烂梗【羽啾chu2u】", date:"11月3日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1HVx96WEEV", cover:"images/records/item14-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】主播引导好厉害", d:"【羽啾chu2u】主播引导好厉害", date:"11月4日 · 看切片 →"},
      {kind:"video", uid:"1422126040", link:"https://www.bilibili.com/video/BV1SqWE6AEUB", cover:"images/records/item14-4.jpg",
       cat:"联动 · COLLAB", t:"【小松绿】羽啾和161私奔跳脸小松绿 绿神恐成小丑🤡", d:"【小松绿】羽啾和161私奔跳脸小松绿 绿神恐成小丑🤡", date:"11月8日 · 看切片 →"},
      {kind:"video", uid:"21300440", link:"https://www.bilibili.com/video/BV16CWH6dEcu", cover:"images/records/item14-5.jpg",
       cat:"联动 · COLLAB", t:"弥月难绷羽啾161合唱，到底喜欢哪个绿？🤣羽啾太多情了真不熟👋【弥月Mizuki】", d:"弥月难绷羽啾161合唱，到底喜欢哪个绿？🤣羽啾太多情了真不熟👋【弥月Mizuki】", date:"11月8日 · 看切片 →"}
    ] },
  { no:15, tag:"第15期 · 周观测", title:"本周观测速报",
    range:"2026.11.09 – 2026.11.15", cover:"images/records/issue15.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《好对劲的脸色啊 直播看羽啾绿绿白白和好投…》（播放 30953）。",
    items:[
      {kind:"video", uid:"495045064", link:"https://www.bilibili.com/video/BV1UtWg6TEKT", cover:"images/records/item15-1.jpg",
       cat:"联动 · COLLAB", t:"好对劲的脸色啊 直播看羽啾绿绿白白和好投稿 看完桌子大残了【小松绿Viridis】", d:"好对劲的脸色啊 直播看羽啾绿绿白白和好投稿 看完桌子大残了【小松绿Viridis】", date:"11月10日 · 看切片 →"},
      {kind:"video", uid:"504984608", link:"https://www.bilibili.com/video/BV12mWn6PE1v", cover:"images/records/item15-2.jpg",
       cat:"直播切片 · CLIP", t:"【花礼】没懂下头羽啾说的“腰上绑气球🎈”，什么意思啊？😮我看得还是太少了", d:"【花礼】没懂下头羽啾说的“腰上绑气球🎈”，什么意思啊？😮我看得还是太少了", date:"11月9日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1PoW36TEkM", cover:"images/records/item15-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】我不想叫鹰角，它把小绿夺走了，唉如果我叫鹰角小绿不就会回来考我了吗🤔🤔🤔🤓🤓🤓", d:"【羽啾chu2u】我不想叫鹰角，它把小绿夺走了，唉如果我叫鹰角小绿不就会回来考我了吗🤔🤔🤔🤓🤓🤓", date:"11月10日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1mpWb6WEZC", cover:"images/records/item15-4.jpg",
       cat:"联动 · COLLAB", t:"【羽啾chu2u】羽啾（小松绿看到这个视频会是什么反应呢🥰） 小松绿（想你了卫😙）", d:"【羽啾chu2u】羽啾（小松绿看到这个视频会是什么反应呢🥰） 小松绿（想你了卫😙）", date:"11月9日 · 看切片 →"},
      {kind:"video", uid:"3546791903496550", link:"https://www.bilibili.com/video/BV16vWB6KEMK", cover:"images/records/item15-5.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】最白的绿考子来了，给楚平方调成啥样了", d:"【羽啾chu2u】最白的绿考子来了，给楚平方调成啥样了", date:"11月13日 · 看切片 →"}
    ] },
  { no:16, tag:"第16期 · 周观测", title:"本周观测速报",
    range:"2026.11.16 – 2026.11.22", cover:"images/records/issue16.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《羽啾她不是一般的小孩，她是那种吃饭要点小…》（播放 9133）。",
    items:[
      {kind:"video", uid:"3158233", link:"https://www.bilibili.com/video/BV15FyVzdEaC", cover:"images/records/item16-1.jpg",
       cat:"直播切片 · CLIP", t:"羽啾她不是一般的小孩，她是那种吃饭要点小孩菜的小孩😚哎呀太萌了【雨纪_Ameki】", d:"羽啾她不是一般的小孩，她是那种吃饭要点小孩菜的小孩😚哎呀太萌了【雨纪_Ameki】", date:"11月22日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1rSsa6xEBf", cover:"images/records/item16-2.jpg",
       cat:"直播切片 · CLIP", t:"无语了💧朋友给羽啾发皮包啾表情包,你们真太变态了吧！【羽啾chu2u】", d:"无语了💧朋友给羽啾发皮包啾表情包,你们真太变态了吧！【羽啾chu2u】", date:"11月19日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1ZXsT6jEBh", cover:"images/records/item16-3.jpg",
       cat:"直播切片 · CLIP", t:"扫啾羽叫🥵躺在床上被女室友玩弄先导版（音声）【羽啾chu2u】", d:"扫啾羽叫🥵躺在床上被女室友玩弄先导版（音声）【羽啾chu2u】", date:"11月17日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1VFsM6kE1n", cover:"images/records/item16-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】不会让你们听我打ow的😡我能不知道你们想听什么吗", d:"【羽啾chu2u】不会让你们听我打ow的😡我能不知道你们想听什么吗", date:"11月17日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV17csA6iEfk", cover:"images/records/item16-5.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】被小孩姐问姐姐你看鬼灭吗，被当成同龄人了。姐姐你看羽啾吗？看羽啾这小孩也就废了", d:"【羽啾chu2u】被小孩姐问姐姐你看鬼灭吗，被当成同龄人了。姐姐你看羽啾吗？看羽啾这小孩也就废了", date:"11月16日 · 看切片 →"}
    ] },
  { no:17, tag:"第17期 · 周观测", title:"本周观测速报",
    range:"2026.11.23 – 2026.11.29", cover:"images/records/issue17.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】qrmf半夜喝大酒突击…》（播放 26044）。",
    items:[
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1Gs18zqETp", cover:"images/records/item17-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】qrmf半夜喝大酒突击羽啾直接把两人直播间全爆破了，你绒姐N不NB吧就问你", d:"【羽啾chu2u】qrmf半夜喝大酒突击羽啾直接把两人直播间全爆破了，你绒姐N不NB吧就问你", date:"11月28日 · 看切片 →"},
      {kind:"video", uid:"359949721", link:"https://www.bilibili.com/video/BV1L718zGELh", cover:"images/records/item17-2.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】犬绒mofu醉酒连线羽啾:你要和我创办合体吗🥺🥺🥺", d:"【羽啾chu2u】犬绒mofu醉酒连线羽啾:你要和我创办合体吗🥺🥺🥺", date:"11月28日 · 看切片 →"},
      {kind:"video", uid:"3493136061958689", link:"https://www.bilibili.com/video/BV1otyrzgEUP", cover:"images/records/item17-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】大家难道都是雏南吗？", d:"【羽啾chu2u】大家难道都是雏南吗？", date:"11月25日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1hJyQz4EWc", cover:"images/records/item17-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】宇宙猫来给羽啾的臭袜子一起施加变美味的魔法吧😽😽😽", d:"【羽啾chu2u】宇宙猫来给羽啾的臭袜子一起施加变美味的魔法吧😽😽😽", date:"11月24日 · 看切片 →"},
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV1dmyQzTE28", cover:"images/records/item17-5.jpg",
       cat:"联动 · COLLAB", t:"绿白这波拉扯你看懂了吗？【小松绿Viridis/羽啾chu2u】", d:"绿白这波拉扯你看懂了吗？【小松绿Viridis/羽啾chu2u】", date:"11月24日 · 看切片 →"}
    ] },
  { no:18, tag:"第18期 · 周观测", title:"本周观测速报",
    range:"2026.11.30 – 2026.12.06", cover:"images/records/issue18.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【道 歉 声 明】羽啾chu2u会严肃的…》（播放 15827）。",
    items:[
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV12okYzhEu3", cover:"images/records/item18-1.jpg",
       cat:"直播切片 · CLIP", t:"【道 歉 声 明】羽啾chu2u会严肃的开放自己的学历【羽啾chu2u】", d:"【道 歉 声 明】羽啾chu2u会严肃的开放自己的学历【羽啾chu2u】", date:"12月5日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1791DzMEj7", cover:"images/records/item18-2.jpg",
       cat:"直播切片 · CLIP", t:"前两个月时长白水了,爆了!绿色转了绿白二创?开心😊【羽啾chu2u】", d:"前两个月时长白水了,爆了!绿色转了绿白二创?开心😊【羽啾chu2u】", date:"11月30日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1zk1vz8EPY", cover:"images/records/item18-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】绿白be？！咋这样！我以为有爱可以跨越一切的.....", d:"【羽啾chu2u】绿白be？！咋这样！我以为有爱可以跨越一切的.....", date:"12月2日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1Kkk1z8EPc", cover:"images/records/item18-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】为了活下去 连老公都叫出来了吗 你这家伙😾😾😾😾", d:"【羽啾chu2u】为了活下去 连老公都叫出来了吗 你这家伙😾😾😾😾", date:"12月3日 · 看切片 →"},
      {kind:"video", uid:"51268685", link:"https://www.bilibili.com/video/BV1GP1QzhEyW", cover:"images/records/item18-5.jpg",
       cat:"直播切片 · CLIP", t:"她在和谁说话😨她在和谁说话😨她在和谁说话😨【羽啾chu2u】", d:"她在和谁说话😨她在和谁说话😨她在和谁说话😨【羽啾chu2u】", date:"11月30日 · 看切片 →"}
    ] },
  { no:19, tag:"第19期 · 周观测", title:"本周观测速报",
    range:"2026.12.07 – 2026.12.13", cover:"images/records/issue19.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《这个羽啾是真的考😅小松绿在大群问有没有切…》（播放 20363）。",
    items:[
      {kind:"video", uid:"495045064", link:"https://www.bilibili.com/video/BV1mQCqz5EmX", cover:"images/records/item19-1.jpg",
       cat:"联动 · COLLAB", t:"这个羽啾是真的考😅小松绿在大群问有没有切片老师可以做切片 羽啾自告奋勇：我可以免费做🙋🏻‍♂️【小松绿Viridis】", d:"这个羽啾是真的考😅小松绿在大群问有没有切片老师可以做切片 羽啾自告奋勇：我可以免费做🙋🏻‍♂️【…", date:"12月9日 · 看切片 →"},
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV1gWkXzdEP2", cover:"images/records/item19-2.jpg",
       cat:"直播切片 · CLIP", t:"我朋友给女主播表白被人家反手挂微博笑话了，我该怎么安慰她呀【羽啾chu2u】", d:"我朋友给女主播表白被人家反手挂微博笑话了，我该怎么安慰她呀【羽啾chu2u】", date:"12月7日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1D7CozuEfd", cover:"images/records/item19-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】穿了厚底鞋怕脚臭拒绝和枝堇上床", d:"【羽啾chu2u】穿了厚底鞋怕脚臭拒绝和枝堇上床", date:"12月11日 · 看切片 →"},
      {kind:"video", uid:"361336437", link:"https://www.bilibili.com/video/BV1cNkRz2EZo", cover:"images/records/item19-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】『5:20AM 』俺是荷兰嘞！羽啾已加入战场！", d:"【羽啾chu2u】『5:20AM 』俺是荷兰嘞！羽啾已加入战场！", date:"12月7日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1YSCnzrEq5", cover:"images/records/item19-5.jpg",
       cat:"联动 · COLLAB", t:"【羽啾chu2u】可是羽啾也太🐢了吧🥺十六前辈也喜欢我，小松绿喜欢喜欢我的人没问题", d:"【羽啾chu2u】可是羽啾也太🐢了吧🥺十六前辈也喜欢我，小松绿喜欢喜欢我的人没问题", date:"12月11日 · 看切片 →"}
    ] },
  { no:20, tag:"第20期 · 周观测", title:"本周观测速报",
    range:"2026.12.14 – 2026.12.20", cover:"images/records/issue20.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《287密室罗生门！看懂的能去破解费城枪击…》（播放 17724）。",
    items:[
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV1vgUczNEW4", cover:"images/records/item20-1.jpg",
       cat:"联动 · COLLAB", t:"287密室罗生门！看懂的能去破解费城枪击案了【小松绿Viridis/羽啾chu2u/枝堇Sumire】", d:"287密室罗生门！看懂的能去破解费城枪击案了【小松绿Viridis/羽啾chu2u/枝堇Sumi…", date:"12月14日 · 看切片 →"},
      {kind:"video", uid:"361336437", link:"https://www.bilibili.com/video/BV1nMUjzQEKN", cover:"images/records/item20-2.jpg",
       cat:"联动 · COLLAB", t:"羽啾脱鞋了🤮臭脚吸引粥批小松绿 这就是你的计划吗【小松绿Viridis/十六萤Izayoi/羽啾chu2u】", d:"羽啾脱鞋了🤮臭脚吸引粥批小松绿 这就是你的计划吗【小松绿Viridis/十六萤Izayoi/羽啾…", date:"12月20日 · 看切片 →"},
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1P2C9zXE5k", cover:"images/records/item20-3.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】在密室趁黑摸别人咪咪，结果没人承认被摸，难道密室真有鬼", d:"【羽啾chu2u】在密室趁黑摸别人咪咪，结果没人承认被摸，难道密室真有鬼", date:"12月14日 · 看切片 →"},
      {kind:"video", uid:"417365093", link:"https://www.bilibili.com/video/BV1zNUczBE3z", cover:"images/records/item20-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】还有隐藏款？开盲盒想开一个枼绿素结果开出来个黑色的", d:"【羽啾chu2u】还有隐藏款？开盲盒想开一个枼绿素结果开出来个黑色的", date:"12月14日 · 看切片 →"},
      {kind:"video", uid:"4805744", link:"https://www.bilibili.com/video/BV1jxmUziEUu", cover:"images/records/item20-5.jpg",
       cat:"直播切片 · CLIP", t:"《羽啾chu2u都干了哪些坏事？》（2026）", d:"《羽啾chu2u都干了哪些坏事？》（2026）", date:"12月16日 · 看切片 →"}
    ] },
  { no:21, tag:"第21期 · 周观测", title:"本周观测速报",
    range:"2026.12.21 – 2026.12.27", cover:"images/records/issue21.jpg", stamp:"记录·入库",
    lead:"本周观测站收到 5 条信号，最热的是《【羽啾chu2u】被亲戚问什么时候找男朋…》（播放 13229）。",
    items:[
      {kind:"video", uid:"523220443", link:"https://www.bilibili.com/video/BV1AoUoz3EkC", cover:"images/records/item21-1.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】被亲戚问什么时候找男朋友，找男朋友好麻烦啊还要多花钱", d:"【羽啾chu2u】被亲戚问什么时候找男朋友，找男朋友好麻烦啊还要多花钱", date:"12月21日 · 看切片 →"},
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV18RSxzNE6z", cover:"images/records/item21-2.jpg",
       cat:"直播切片 · CLIP", t:"以防你不知道，羽啾chu2u已经关注了久远澪00【羽啾chu2u】", d:"以防你不知道，羽啾chu2u已经关注了久远澪00【羽啾chu2u】", date:"12月24日 · 看切片 →"},
      {kind:"video", uid:"9553689", link:"https://www.bilibili.com/video/BV1eoSEzDEYE", cover:"images/records/item21-3.jpg",
       cat:"直播切片 · CLIP", t:"【咲间妮娜/羽啾chu2u】唉 又是slg", d:"【咲间妮娜/羽啾chu2u】唉 又是slg", date:"12月27日 · 看切片 →"},
      {kind:"video", uid:"10398336", link:"https://www.bilibili.com/video/BV1zbSHziE49", cover:"images/records/item21-4.jpg",
       cat:"直播切片 · CLIP", t:"【羽啾chu2u】看绿白二创看傻直呼太劲了：我真的爱她吗？我真的恨她吗？", d:"【羽啾chu2u】看绿白二创看傻直呼太劲了：我真的爱她吗？我真的恨她吗？", date:"12月24日 · 看切片 →"},
      {kind:"video", uid:"361336437", link:"https://www.bilibili.com/video/BV12PUCzuEL1", cover:"images/records/item21-5.jpg",
       cat:"直播切片 · CLIP", t:"哪来的死夹子😓第二人格暴力炸金😅这羽啾扎啤吧下次直播有得笑了【羽啾chu2u】", d:"哪来的死夹子😓第二人格暴力炸金😅这羽啾扎啤吧下次直播有得笑了【羽啾chu2u】", date:"12月22日 · 看切片 →"}
    ] }
];
