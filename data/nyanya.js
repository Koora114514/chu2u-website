/* ============================================================
   羽啾chu2u · 猫猫宇宙论特辑！数据（每周一自动更新维护）
   ============================================================
   条目结构（新条目在前，数组开头 = 最新）：
   { kind:"video|art|meme|ai", uid:"发布者BID", link:"B站视频/动态链接",
     cover:"本地预览图（images/nyan/，统一 4:3 672x504）",
     t:"标题", d:"发布者昵称", date:"发布日期（XXXX年X月X日）" }
   kind: video=二创视频（歌切/手书/二创游戏等创作类），art=绘画二创，
         meme=表情包（以 GIF 图帖为主），ai=AI生图（AI 生成的图片二创）

   规则：
   - 本栏目只从 B 站话题「猫猫宇宙论」(topic_id=1345548) 抓取，
     展示话题里的优秀二创：绘画、AI生图、二创视频、表情包。
   - 不收录：直播切片/回放（标题含 切片/直播/联动/回放 或判定为直播剪辑）、
     纯剪辑类视频（2026-09-20 用户定：把直播片段重新剪一遍的「剪辑内容」不算粉丝二创，
     如 误解向/合集/纯享/互动 等，标题含这类词的收前要仔细甄别）、
     风景照/纯壁纸、羽啾本人（mid 2138961136）发的动态；
     《人是猫》这类创意二创归入视频类。
     **2026-11-09 用户新增：AI 生图不再排除，归入 ai 分类；AI 视频仍不收。**
   - 手工绘画默认入选（2026-09-20 用户定）：只要是手工绘制的二创图就收，
     不再按完成度/质量筛「宁缺毋滥」——照片仍排除；AI 图归入 ai 分类。
   - pin:true = 置顶加精（页面卡片左上角显示 👑，加精内容排最前）。
   - kind 除了 video/art/meme/ai，还可为 fanpower（「粉丝发电」tag，如 Mod、
     站宣贴纸这类粉丝发电内容；fanpower 只在「全部」筛选里出现）。
   - 屏蔽名单（两位 B 站用户）与观测记录同一份，加密存在 index.html 里，
     页面运行时解密后自动过滤；这里的条目 uid 不要收录那两位用户。
   - 本人账号的 uid 字段一律写密文 "aWJqYm1vamI="（不写明文），
     与观测记录同一份加密。
   - 收录视频类前尽量抽 2~3 帧目检，确认不是直播录播素材。
   - 只收质量高的作品（人工把关「优秀」）；新条目前插到数组开头，
     总条数上限 48，超出删掉最旧条目。
   - 预览图本地缓存在 chu2u/site/images/nyan/，统一 4:3（672x504）：
     按 4:3 中心裁切后 Pillow LANCZOS 缩放，图片不拉伸变形。
   - 更新本文件后，把 index.html 里 data/nyanya.js 那个 <script src> 的
     ?v= 改成「今天+时分」（YYYYMMDDHHMM，如 202609202013）——缓存版本号，
     不改浏览器会继续显示旧数据；同一天多次更新必须换新值，只用当天日期
     会撞上浏览器/Cloudflare 旧缓存（2026-09-20 实测踩坑）。 */
window.CHU2U_CAT_UPDATED = "2026-11-30";
window.CHU2U_CAT = [
  {kind:"art", uid:"395564870", link:"//www.bilibili.com/opus/1276167614151786502", cover:"images/nyan/a137.jpg",
   t:"“一起去征服宝可梦道馆吧！”", d:"武旦骑士", date:"2026年11月30日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1275239841080016905", cover:"images/nyan/a138.jpg",
   t:"什么？羽啾居然3w粉了！", d:"海圻圻圻", date:"2026年11月27日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1274943617166737413", cover:"images/nyan/a139.jpg",
   t:"好喜欢羽啾唱歌……", d:"海圻圻圻", date:"2026年11月26日"},
  {kind:"art", uid:"297578981", link:"//www.bilibili.com/opus/1274508206267170820", cover:"images/nyan/a140.jpg",
   t:"🤍🤍🤍", d:"千束和泷奈贴贴贴", date:"2026年11月25日"},
  {kind:"art", uid:"297578981", link:"//www.bilibili.com/opus/1272659965867196419", cover:"images/nyan/a133.jpg",
   t:"🤍🤍", d:"千束和泷奈贴贴贴", date:"2026年11月20日"},
  {kind:"art", uid:"359949721", link:"//www.bilibili.com/opus/1271348974348926981", cover:"images/nyan/a134.jpg",
   t:"纪念一下在舰百天！！！", d:"御坂11369", date:"2026年11月17日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1247591706363166721", cover:"images/nyan/a135.jpg",
   t:"好可爱一羽啾", d:"-海圻-", date:"2026年9月14日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1245610833082318850", cover:"images/nyan/a136.jpg",
   t:"萌萌的q版羽啾", d:"-海圻-", date:"2026年9月8日"},
  {kind:"art", uid:"3493257038268887", link:"//www.bilibili.com/opus/1270480416020627456", cover:"images/nyan/a127.jpg",
   t:"100 Days", d:"十六契灵命异事务所", date:"2026年11月14日"},
  {kind:"art", uid:"15378481", link:"//www.bilibili.com/opus/1270397729270398979", cover:"images/nyan/a128.jpg",
   t:"👽", d:"久弥紀伊", date:"2026年11月14日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1270230569196716053", cover:"images/nyan/a129.jpg",
   t:"不知不觉就百天了耶！", d:"海圻圻圻", date:"2026年11月14日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1267653713354293267", cover:"images/nyan/a130.jpg",
   t:"倏忽秋逝，又是立冬", d:"海圻圻圻", date:"2026年11月7日"},
  {kind:"art", uid:"32959784", link:"//www.bilibili.com/opus/1241314581585854466", cover:"images/nyan/a131.jpg",
   t:"约了表情包发一下", d:"霜枫醉弈", date:"2026年8月28日"},
  {kind:"art", uid:"299513326", link:"//www.bilibili.com/opus/1239675085193740306", cover:"images/nyan/a132.jpg",
   t:"", d:"猫头虫尾", date:"2026年8月23日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1265773097469870087", cover:"images/nyan/a123.jpg",
   t:"又是新的一月", d:"海圻圻圻", date:"2026年11月2日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1263923882137485320", cover:"images/nyan/a124.jpg",
   t:"小羽啾快跟宇宙猫回家", d:"海圻圻圻", date:"2026年10月28日"},
  {kind:"art", uid:"417365093", link:"//www.bilibili.com/opus/1259354913119404069", cover:"images/nyan/a125.jpg",
   t:"正常吹风扇的小羽啾", d:"千矢咲", date:"2026年10月15日"},
  {kind:"art", uid:"3546839049571170", link:"//www.bilibili.com/opus/1258702571980193809", cover:"images/nyan/a126.jpg",
   t:"宇宙猫娘！震撼来袭！", d:"魔法褥子", date:"2026年10月13日"},
  {kind:"meme", uid:"702229167", link:"//www.bilibili.com/opus/1236702001475092485", cover:"images/nyan/m6.jpg",
   t:"", d:"nakuu_骷", date:"2026年8月15日"},
  {kind:"meme", uid:"490589965", link:"//www.bilibili.com/opus/1235244444203089937", cover:"images/nyan/m7.jpg",
   t:"羽啾EmoteLab表情包", d:"芋泥咕咕茶", date:"2026年8月11日"},
  {kind:"art", uid:"33747490", link:"//www.bilibili.com/opus/1264511549657055238", cover:"images/nyan/a117.jpg",
   t:"提前祝大家万圣节快乐", d:"海圻圻圻", date:"2026年10月29日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1264195959746723849", cover:"images/nyan/a118.jpg",
   t:"", d:"白濑玲_", date:"2026年10月28日"},
  {kind:"art", uid:"91783", link:"//www.bilibili.com/opus/1263895183194325015", cover:"images/nyan/a119.jpg",
   t:"陪一根", d:"人造BBX", date:"2026年10月27日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1263806144199000065", cover:"images/nyan/a120.jpg",
   t:"", d:"白濑玲_", date:"2026年10月27日"},
  {kind:"art", uid:"297578981", link:"//www.bilibili.com/opus/1263767139440918528", cover:"images/nyan/a121.jpg",
   t:"🤍", d:"千束和泷奈贴贴贴", date:"2026年10月27日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1263096456687910967", cover:"images/nyan/a122.jpg",
   t:"", d:"白濑玲_", date:"2026年10月25日"},
  {kind:"art", uid:"8032568", link:"//www.bilibili.com/opus/1262636658975571975", cover:"images/nyan/a111.jpg",
   t:"宇宙人降临我身边？", d:"小云梦yume", date:"2026年10月24日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1261748287919095811", cover:"images/nyan/a112.jpg",
   t:"", d:"白濑玲_", date:"2026年10月22日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1259060849602986009", cover:"images/nyan/a113.jpg",
   t:"", d:"白濑玲_", date:"2026年10月14日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1257662893558595588", cover:"images/nyan/a114.jpg",
   t:"", d:"白濑玲_", date:"2026年10月11日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1256350656519733268", cover:"images/nyan/a115.jpg",
   t:"", d:"白濑玲_", date:"2026年10月7日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1255201877291696162", cover:"images/nyan/a116.jpg",
   t:"", d:"白濑玲_", date:"2026年10月4日"},
  {kind:"video", pin:true, uid:"", link:"https://www.bilibili.com/video/BV1ksah6uE8H/?spm_id_from=333.1035.list.card_archive.click&vd_source=2570f11e8b42cd12fbe163d425e594b3", cover:"images/nyan/v9.jpg",
   t:"【GPT-6 Astra】羽啾的魔术之心/トリックハート/TRICK HEART", d:"白濑玲_", date:"2026年09月27日"},
  {kind:"fanpower", pin:true, uid:"2034200085", link:"https://www.bilibili.com/video/BV1Pmeq6vEYu", cover:"images/nyan/v7.jpg",
   t:"【羽啾chu2u】杀戮尖塔2 角色Mod测试版发布！", d:"老美のNASA", date:"2026年9月20日"},
  {kind:"fanpower", pin:true, uid:"aWJqYm1vamI=", link:"https://www.bilibili.com/opus/1249212218989346823", cover:"images/nyan/m5.jpg",
   t:"浏览器搜索chu2u.com 均可进站访问", d:"_可乐乐乐乐乐", date:"2026年9月18日"},
  {kind:"video", pin:true, uid:"3546957431704396", link:"https://www.bilibili.com/video/BV1myb76TEMx/", cover:"images/nyan/v1.jpg",
   t:"【羽啾chu2u】人是猫？！", d:"yuyu_925", date:"2026年9月6日"},
  {kind:"art", pin:true, uid:"2420982", link:"https://www.bilibili.com/opus/1239943048228503559", cover:"images/nyan/a25.jpg",
   t:"换了袜子", d:"鱼豆腐盖飯", date:"2026年8月24日"},
  {kind:"art", pin:true, uid:"33747490", link:"https://www.bilibili.com/opus/1260086251564826624", cover:"images/nyan/a106.jpg",
   t:"如果忧郁是种天赋……", d:"海圻圻圻", date:"2026年10月17日"},
  {kind:"art", uid:"775550", link:"https://www.bilibili.com/opus/1259826818362376194", cover:"images/nyan/a107.jpg",
   t:"（图帖·无文字，上传前请改标题）", d:"白濑玲_", date:"2026年10月16日"},
  {kind:"art", uid:"33747490", link:"https://www.bilibili.com/opus/1259378101654126597", cover:"images/nyan/a108.jpg",
   t:"二值笔小头像一枚", d:"海圻圻圻", date:"2026年10月15日"},
  {kind:"art", uid:"33747490", link:"https://www.bilibili.com/opus/1258938425838403604", cover:"images/nyan/a109.jpg",
   t:"羽啾是真的挺呆萌", d:"海圻圻圻", date:"2026年10月14日"},
  {kind:"art", uid:"296292552", link:"//www.bilibili.com/opus/1257600633695895604", cover:"images/nyan/a41.jpg",
   t:"很烂的偷摸画一个", d:"Cube-Hato", date:"2026年10月10日"},
  {kind:"art", uid:"475817687", link:"//www.bilibili.com/opus/1255997507120398336", cover:"images/nyan/a43.jpg",
   t:"画了绿白", d:"vertsgh", date:"2026年10月6日"},
  {kind:"art", uid:"351007984", link:"//www.bilibili.com/opus/1255745980968468482", cover:"images/nyan/a44.jpg",
   t:"宇宙最强🐱✋️", d:"糖分补足", date:"2026年10月5日"},
  {kind:"art", uid:"393767790", link:"//www.bilibili.com/opus/1255399308371427347", cover:"images/nyan/a45.jpg",
   t:"", d:"瞬噬魔王点肠粉LZX", date:"2026年10月5日"},
  {kind:"art", uid:"33747490", link:"https://www.bilibili.com/opus/1254583891648315392", cover:"images/nyan/a110.jpg",
   t:"尼古啾啾", d:"海圻圻圻", date:"2026年10月2日"},
  {kind:"art", uid:"354415366", link:"//www.bilibili.com/opus/1252695050905714713", cover:"images/nyan/a32.jpg",
   t:"羽啾 chu2u", d:"夜明けと蛍光", date:"2026年9月27日"},
  {kind:"art", uid:"775550", link:"//www.bilibili.com/opus/1252671926835347473", cover:"images/nyan/a33.jpg",
   t:"", d:"白濑玲_", date:"2026年9月27日"},
  {kind:"art", uid:"137700370", link:"https://www.bilibili.com/opus/1252280049735827506", cover:"images/nyan/a26.jpg",
   t:"羽啾chu2u", d:"黄鱼鼠条", date:"2026年9月26日"},
  {kind:"art", uid:"33747490", link:"https://www.bilibili.com/opus/1251989898898964483", cover:"images/nyan/a27.jpg",
   t:"祝大家中秋快乐呀！", d:"海圻圻圻", date:"2026年9月25日"},
  {kind:"art", uid:"23237220", link:"https://www.bilibili.com/opus/1251988120759435268", cover:"images/nyan/a28.jpg",
   t:"宇宙猫月饼！应该是什么口味的？", d:"灲秘书", date:"2026年9月25日"},
  {kind:"art", uid:"393767790", link:"https://www.bilibili.com/opus/1250566185955622917", cover:"images/nyan/a29.jpg",
   t:"（图帖·无文字，上传前请改标题）", d:"瞬噬魔王点肠粉LZX", date:"2026年9月22日"},
];