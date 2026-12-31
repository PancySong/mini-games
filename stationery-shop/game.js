/* 店名都在這裡改 */
const SHOP = { name: '蘅 紙筆手作', stampTop: '蘅', stampBottom: '紙筆手作', seal: '蘅' };
const SAVE_KEY = 'heng-stationery';

const $ = (i) => document.getElementById(i);
const K = {
  黑: '#1d1d22',
  藍: '#1f49c4',
  紅: '#d8232a',
  藍黑: '#1f3358',
  桃紅: '#e0317f',
  墨綠: '#14604a',
  石墨: '#4a4a50',
  檸檬: '#ffe92e',
  蜜桃: '#ff9f9a',
  薄荷: '#7fe8c4',
  朱紅: '#cf2e1c',
  金: '#d9a62b',
  銀: '#b4bac6',
  玫瑰金: '#e39a8f',
  奶油黃: '#ffe08a',
  粉藍: '#9cc7f5',
  粉紅: '#ffb3cb',
  紅格紋: '#e5574a',
  綠點點: '#2f9c93',
  橘條紋: '#f0982c',
  透明: '#cfe6ff',
  白: '#f1f3fa',
  星星: '#ffc21f',
  貓咪: '#8a76d8',
  小花: '#ff86ab',
  謝謝: '#d8232a',
  加油: '#1f49c4',
  已閱: '#14604a',
  藍封面: '#6f9bf0',
  紅封面: '#e5574a',
  鵝黃: '#fff0a0',
  淺粉: '#ffcfdc',
  純白: '#f7f7f4',
  全黑: '#191a22',
  嫩黃: '#ffe45c',
  亮粉: '#ff9cc0',
  天藍: '#8fd3f5',
  甲上: '#d8232a',
  優: '#d8232a',
  再想想: '#1f49c4',
  貓掌: '#e07a3a',
  兔子: '#d9568a',
  青蛙: '#2f8a4c',
  開心: '#e0317f',
  想睡: '#5a55b5',
  生氣: '#d8232a',
  珍奶: '#8a5230',
  飯糰: '#26324f',
  荷包蛋: '#d98a12',
  急件: '#d8232a',
  下班: '#14604a',
  不是我: '#1f49c4',
  小花邊: '#d9568a',
  愛心邊: '#d8232a',
  波浪邊: '#1f6fb5',
  驚喜: '#7a4fc0',
};
// l: 圖層 0螢光 1不怕抹不怕水 2會抹髒 3鉛筆 4金屬 6怕水 7粉彩(怕水)
const P = [
  { n: '咻咻原子筆', p: 15, k: 'ball', l: 1, c: ['藍', '紅', '黑'], d: '老闆娘說她記帳都用這枝。', dry: 1, water: 1 },
  { n: '雲朵鋼珠筆', p: 45, k: 'gel', l: 2, c: ['藍黑', '桃紅', '墨綠'], d: '滑到會不小心多寫一行。', smooth: 1, water: 1 },
  { n: '針尖代針筆', p: 55, k: 'fine', l: 1, c: ['黑', '藍黑'], d: '0.1 mm，請溫柔對待。', thin: 1, dry: 1, water: 1 },
  { n: '胖胖鉛筆', p: 12, k: 'pencil', l: 3, c: ['石墨'], d: '2B，國小的味道。', erase: 1 },
  { n: '喀喀自動筆', p: 39, k: 'mech', l: 3, c: ['石墨'], d: '按起來很紓壓，寫起來也不錯。', erase: 1, thin: 1 },
  { n: '果凍螢光筆', p: 28, k: 'hi', l: 0, c: ['檸檬', '蜜桃', '薄荷'], d: '疊兩層會更濃。', hi: 1 },
  { n: '阿嬤軟毛筆', p: 65, k: 'brush', l: 6, c: ['黑', '朱紅'], d: '快慢不一樣，字就不一樣。', vary: 1, dry: 1 },
  {
    n: '星屑金屬筆',
    p: 49,
    k: 'metal',
    l: 4,
    c: ['金', '銀', '玫瑰金'],
    d: '白紙上普通，換張紙再說。',
    opaque: 1,
    shine: 1,
    dry: 1,
    water: 1,
  },
  { n: '奶油粉彩筆', p: 42, k: 'pastel', l: 7, c: ['奶油黃', '粉藍', '粉紅'], d: '粉粉厚厚，蓋得很滿。', opaque: 1, soft: 1, dry: 1 },
  { n: '出清神祕筆', p: 9, k: 'skip', l: 6, c: ['藍', '紅', '黑'], d: '便宜有便宜的原因，偶爾會沒水。', dry: 1 },
  { n: '撕撕紙膠帶', p: 35, k: 'washi', t: 1, c: ['紅格紋', '綠點點', '橘條紋'], d: '貼歪了也不要緊。', peel: 1, deco: 1 },
  { n: '亮亮透明膠帶', p: 18, k: 'clear', t: 1, c: ['透明'], d: '貼上去就是一輩子。', seal: 1 },
  { n: '裝沒事修正帶', p: 29, k: 'cover', t: 1, c: ['白'], d: '剛剛什麼都沒發生。', cover: 1 },
  { n: '獎勵貼紙', p: 25, k: 'stick', t: 1, c: ['星星', '貓咪', '小花'], d: '大人拿到也會開心。', stick: 1 },
  { n: '連蓋印章', p: 59, k: 'stamp', t: 1, l: 2, word: 1, c: ['謝謝', '加油', '已閱'], d: '喀、喀、喀，停不下來。', stamp: 1 },
  { n: '方格筆記本', p: 49, k: 'grid', t: 2, c: ['藍封面', '紅封面'], d: '一格一個字，強迫症友善。', book: 1, grid: 1 },
  { n: '橫線筆記本', p: 45, k: 'line', t: 2, c: ['藍封面', '紅封面'], d: '上課、開會、假裝有在聽。', book: 1 },
  { n: '薄薄便條紙', p: 15, k: 'thin', t: 2, c: ['鵝黃', '淺粉'], d: '薄到會透光，便宜又大疊。', thinp: 1 },
  { n: '厚厚明信片', p: 38, k: 'thick', t: 2, c: ['純白'], d: '摸起來沙沙的，很有份量。', thick: 1 },
  { n: '黑黑卡片', p: 30, k: 'black', t: 2, c: ['全黑'], d: '什麼筆寫得上去，自己試。', black: 1 },
  { n: '黃黃便利貼', p: 20, k: 'note', t: 1, c: ['嫩黃', '亮粉', '天藍'], d: '貼了又貼，正事還是忘記。', note: 1 },
  { n: '老師評語章', p: 65, k: 'stamp', t: 1, c: ['甲上', '優', '再想想'], d: '蓋下去，威嚴就有了。', stamp: 1, word: 1, mark: 1 },
  { n: '轉轉日期章', p: 79, k: 'stamp', t: 1, c: ['紅', '藍', '黑'], d: '自動跳到今天，不用自己轉。', stamp: 1, date: 1 },
  { n: '動物園章', p: 49, k: 'stamp', t: 1, c: ['貓掌', '兔子', '青蛙'], d: '貓掌那個比較快賣完。', stamp: 1, animal: 1 },
  { n: '心情章', p: 45, k: 'stamp', t: 1, c: ['開心', '想睡', '生氣'], d: '懶得講話的時候用。', stamp: 1, mood: 1 },
  { n: '好餓章', p: 55, k: 'stamp', t: 1, c: ['珍奶', '飯糰', '荷包蛋'], d: '半夜不要試這個。', stamp: 1, food: 1 },
  { n: '上班族章', p: 69, k: 'stamp', t: 1, c: ['急件', '下班', '不是我'], d: '老闆娘的女兒推薦的。', stamp: 1, word: 1, office: 1 },
  { n: '花邊滾輪章', p: 75, k: 'stamp', t: 1, c: ['小花邊', '愛心邊', '波浪邊'], d: '按住，滾過去。', stamp: 1, roll: 1 },
  { n: '刻字名章', p: 99, k: 'stamp', t: 1, c: ['朱紅', '黑', '藍'], d: '現場刻，最多四個字。', stamp: 1, name: 1 },
  { n: '驚喜章', p: 39, k: 'stamp', t: 1, c: ['驚喜'], d: '蓋之前，誰也不知道是什麼。', stamp: 1, luck: 1 },
];
const tabOf = (p) => p.z,
  canTry = (p) => p.k != 'g';
const has = (b, f) => b.some((i) => f(P[i.p], P[i.p].c[i.c]));
/* 筆本身防水，或是寫完貼上透明膠帶 */
const proof = (b, k) =>
  has(b, (p, c) => p.water && (!k || c == k)) || (has(b, (p) => p.seal) && has(b, (p, c) => !p.t && !p.erase && !p.hi && (!k || c == k)));
const cols = (b, f) => new Set(b.filter((i) => f(P[i.p])).map((i) => P[i.p].c[i.c])).size;
const M = [
  {
    n: '阿哲，國中生',
    h: ['#2b2320', 0, '#4b7be0'],
    t: '明天段考！算式我一定會改來改去。作文規定用黑筆，偏偏我手汗超多。課本還整本白的，救命。',
    q: [
      ['算式能擦掉重來', (b) => has(b, (p) => p.erase), '算錯只能劃掉，整張考卷黑黑的。'],
      ['手汗也抹不糊的黑筆', (b) => has(b, (p, c) => p.dry && c == '黑'), '作文被我的手抹成一片雲。'],
      ['課本能畫重點', (b) => has(b, (p) => p.hi), '課本還是一片空白。'],
    ],
  },
  {
    n: '陳姐，網拍賣家',
    h: ['#7a3b1d', 1, '#2f8f86'],
    t: '包裹寫地址用黑的，「易碎」兩個字用紅的。上禮拜下雨，司機說整張都看不懂。預算很緊喔。',
    q: [
      ['淋雨也看得懂的黑字', (b) => proof(b, '黑'), '地址淋到雨就化開了。'],
      ['淋雨也看得懂的紅字', (b) => proof(b, '紅'), '「易碎」化成一攤紅色，更嚇人。'],
    ],
  },
  {
    n: '小敏，左撇子',
    h: ['#7a3b1d', 1, '#e0317f'],
    t: '我用左手寫字，手掌會一路掃過剛寫好的字。紅的、藍的各要一枝，還要一枝能塞進超小格子的。',
    q: [
      ['紅字掃過不髒', (b) => has(b, (p, c) => p.dry && c == '紅'), '紅色那邊還是沒解決。'],
      ['藍字掃過不髒', (b) => has(b, (p, c) => p.dry && c == '藍'), '藍色那邊還是沒解決。'],
      ['小格子寫得下，也不髒', (b) => has(b, (p) => p.thin && p.dry), '格子太小，字全擠在一起。'],
    ],
  },
  {
    n: '許先生，要寄謝卡',
    h: ['#9a9aa2', 2, '#3c4a6b'],
    t: '卡片要寫得有味道，像以前老師的字。我手抖，會先打草稿。信封地址不用鉛筆，郵差常常淋雨送信。',
    q: [
      ['草稿擦得掉', (b) => has(b, (p) => p.erase), '底稿留在卡片上，有點尷尬。'],
      ['字有粗有細', (b) => has(b, (p) => p.vary), '字從頭到尾一樣粗，像印的。'],
      ['信封淋雨也看得懂', (b) => proof(b), '信被退回來了，地址糊掉。'],
    ],
  },
  {
    n: '安安，做卡片的人',
    h: ['#1c1c26', 1, '#8a55c8'],
    t: '黑色卡紙要寫兩種顏色，而且是貼在浴室門上的，每天都有水氣。上次那張三天就花了。',
    q: [
      ['黑卡紙上有兩個看得到的顏色', (b) => cols(b, (p) => p.opaque) > 1, '看得到的顏色不夠兩個。'],
      ['兩個顏色都不怕水氣', (b) => cols(b, (p) => p.opaque && p.water) > 1, '三天後，又花了一半。'],
    ],
  },
  {
    n: '林老師，改作業中',
    h: ['#4a332a', 2, '#c9703a'],
    t: '我改完一本就直接疊上去，紅字常常印到下一本。評語想用墨綠色，看起來比較不兇。好句子我會畫起來。',
    q: [
      ['疊上去也不沾的紅筆', (b) => has(b, (p, c) => p.dry && c == '紅'), '每一本都印到前一本的紅字。'],
      ['墨綠色評語', (b) => has(b, (p, c) => c == '墨綠'), '學生說評語看起來很兇。'],
      ['好句子畫得起來', (b) => has(b, (p) => p.hi), '好句子都沒被看見。'],
    ],
  },
  {
    n: '阿凱，速寫社',
    h: ['#c98a2b', 0, '#2f8f86'],
    t: '我先抓很輕很細的形，最後要全部擦掉。再描線，線也要細。最後整張刷水彩，線不能跑掉。',
    q: [
      ['底稿夠細又擦得掉', (b) => has(b, (p) => p.erase && p.thin), '底稿太粗，畫面髒髒的。'],
      ['細線刷水彩不會跑', (b) => has(b, (p) => p.thin && p.water), '水彩一刷，線就不見了。'],
    ],
  },
  {
    n: '妞妞，六歲',
    h: ['#2b2320', 1, '#ffcf3d'],
    t: '卡片是黑色的！我要亮晶晶，還要粉粉的！我的名字很難寫，會寫錯很多次。錢你數數看。',
    q: [
      ['亮晶晶', (b) => has(b, (p) => p.shine), '沒有亮晶晶…（癟嘴）'],
      ['粉粉的', (b) => has(b, (p) => p.soft), '沒有粉粉的…（癟嘴）'],
      ['名字寫錯可以重來', (b) => has(b, (p) => p.erase), '名字寫錯了，擦不掉…'],
    ],
  },
  {
    n: '小雨，手帳控',
    h: ['#5a2f52', 1, '#ffb3cb'],
    t: '今年手帳要分三個顏色寫，卡卡的筆我寫兩天就會放棄。封面是全黑的，我想在上面寫年份。',
    q: [
      ['三個滑順的顏色', (b) => cols(b, (p) => p.smooth) > 2, '滑順的顏色不到三個，沒辦法分類。'],
      ['黑色封面寫得出來', (b) => has(b, (p) => p.opaque), '封面寫了等於沒寫。'],
    ],
  },
  {
    n: '阿鹿，畫漫畫的',
    h: ['#3d5a4a', 2, '#33405a'],
    t: '鉛筆稿之後會擦。主角的黑色輪廓線要有力道變化，背景要很細的線，之後還會用水彩上色。月底了，請省著點。',
    q: [
      ['鉛筆稿擦得掉', (b) => has(b, (p) => p.erase), '稿子擦不掉，編輯會生氣。'],
      ['黑色輪廓有力道', (b) => has(b, (p, c) => p.vary && c == '黑'), '主角看起來像用尺畫的。'],
      ['背景細線不怕水彩', (b) => has(b, (p) => p.thin && p.water), '背景一上色就糊掉。'],
    ],
  },
  {
    n: '小琪，剛搬家',
    h: ['#8a4a2b', 1, '#2e8fb8'],
    t: '想把照片貼在牆上，但房東說退租時牆面不能有痕跡。照片背面要寫日期，我寫完就會整疊收起來。',
    q: [
      ['離開時牆上沒痕跡', (b) => has(b, (p) => p.peel), '牆壁被撕掉一塊漆，押金飛了。'],
      ['日期不會沾到別張', (b) => has(b, (p) => p.dry), '照片背面全部印到隔壁的日期。'],
    ],
  },
  {
    n: '小宇，班長',
    h: ['#1f1a17', 0, '#e8743b'],
    t: '老師規定抄寫只能用藍筆，寫錯不准劃掉，要看起來像沒錯過。字還要每個一樣大，我真的沒辦法。',
    q: [
      ['藍色的筆', (b) => has(b, (p, c) => !p.t && c == '藍'), '不是藍色，被退回來重寫。'],
      ['寫錯可以蓋掉', (b) => has(b, (p) => p.cover), '寫錯的地方超明顯。'],
      ['字能寫得一樣大', (b) => has(b, (p) => p.grid), '字越寫越大，最後擠出去。'],
    ],
  },
  {
    n: '黃主任，補習班',
    h: ['#55504e', 2, '#7a4fa0'],
    t: '每天三十本作業，每本都要寫同樣兩個字，手快斷了。考一百分的小朋友，想給他們一點好看的。',
    q: [
      ['不用再手寫三十次', (b) => has(b, (p) => p.word), '手還是快斷了。'],
      ['一百分有獎勵', (b) => has(b, (p) => p.stick), '小朋友考一百分，只得到一個點頭。'],
    ],
  },
  {
    n: '阿福伯，早餐店',
    h: ['#a5a5ab', 2, '#f3f3f3'],
    t: '要重寫價目表，字要像老招牌那樣有粗有細。可是就貼在煎台旁邊，水一直噴，上次一個早上就糊光光。',
    q: [
      ['字有老招牌的味道', (b) => has(b, (p) => p.vary), '字太秀氣，不像早餐店。'],
      ['水噴到也不會糊', (b) => has(b, (p) => p.seal), '蛋餅又變成一團黑的。'],
    ],
  },
  {
    n: '阿青，環島中',
    h: ['#3a2a20', 0, '#3f8f5a'],
    t: '我要自己畫水彩寄回家，上次紙整張皺掉。地址要撐過下雨天。給妹妹的那張，想加個小圖案，我不會畫。',
    q: [
      ['刷水彩也不皺', (b) => has(b, (p) => p.thick), '紙皺得像鹹菜。'],
      ['地址撐過下雨天', (b) => proof(b), '明信片在路上迷路了。'],
      ['有現成的小圖案', (b) => has(b, (p) => p.stick), '妹妹說怎麼只有字。'],
    ],
  },
  {
    n: '小冬，要結婚了',
    h: ['#2a1d1a', 1, '#c94f6d'],
    t: '喜帖想做全黑的，名字用金色寫。背面都要有「謝謝」，一百張，我不想一張一張寫。',
    q: [
      ['全黑的卡片', (b) => has(b, (p) => p.black), '喜帖不是黑的，少了氣勢。'],
      ['金色的名字', (b) => has(b, (p, c) => c == '金'), '名字不是金色的。'],
      ['「謝謝」不用手寫', (b) => has(b, (p, c) => c == '謝謝'), '寫到第四十張，手抽筋了。'],
    ],
  },
  {
    n: '阿寶，寫日記的',
    h: ['#6a4a8a', 1, '#4aa3c7'],
    t: '我要一本日記，配一枝很滑的筆。上次貪便宜買的紙，字全部暈開，像在水裡寫的。',
    q: [
      ['筆很滑', (b) => has(b, (p) => p.smooth), '卡卡的，日記停在第三天。'],
      ['一本不會暈的本子', (b) => has(b, (p) => p.book), '又暈開了，或是根本不成一本。'],
    ],
  },
  {
    n: '米米老師，幼兒園',
    h: ['#5b3a26', 1, '#f0a23a'],
    t: '聯絡簿一天二十本，每本都要寫今天幾號，再寫一句好棒棒的評語。我寫到連作夢都在寫。',
    q: [
      ['日期不用手寫', (b) => has(b, (p) => p.date), '日期寫到第十本就寫錯天了。'],
      ['評語不用手寫', (b) => has(b, (p) => p.mark), '評語還是要自己寫，手好痠。'],
    ],
  },
  {
    n: '阿國，上班族',
    h: ['#26262b', 2, '#5c6b86'],
    t: '同事一直把事情往我桌上丟。我想禮貌、快速又清楚地表達立場。文件裡的重點，我會順手畫起來給他看。',
    q: [
      ['立場表達得很清楚', (b) => has(b, (p) => p.office), '桌上的文件又多了一疊。'],
      ['重點畫得起來', (b) => has(b, (p) => p.hi), '他說他沒看到重點。'],
    ],
  },
  {
    n: '小蓮，擺市集的',
    h: ['#3b2520', 1, '#5f9e6e'],
    t: '牛皮紙袋太素了，想要一整排花邊，我有兩百個袋子要弄。角落還想像老師傅那樣，落個自己的款。',
    q: [
      ['花邊一次搞定', (b) => has(b, (p) => p.roll), '花邊畫到第三個袋子就放棄了。'],
      ['有自己的落款', (b) => has(b, (p) => p.name), '客人不知道是誰做的。'],
    ],
  },
  {
    n: '布布，四歲',
    h: ['#4a2d1c', 0, '#7fc4e8'],
    t: '我要小動物！還要吃的！要「喀」一下就跑出來的那種。媽媽說不可以再把東西黏在冰箱上。',
    q: [
      ['喀一下就有小動物', (b) => has(b, (p) => p.animal), '沒有小動物…（躺在地上）'],
      ['喀一下就有吃的', (b) => has(b, (p) => p.food), '沒有吃的…（躺在地上）'],
    ],
  },
];
const MORE = window.MORE,
  ZN = MORE.ZN;
Object.assign(K, MORE.K);
P.push(...MORE.P);
P.forEach((p) => {
  if (p.k == 'g') p.t = 1;
  p.z ??= !p.t
    ? 0
    : ['washi', 'clear', 'cover'].includes(p.k)
      ? 3
      : p.k == 'stick' || p.k == 'stamp'
        ? 4
        : p.k == 'thick' || p.k == 'black'
          ? 7
          : 2;
});
P.find((p) => p.k == 'cover').z = 6;
const canDry = (p) => !p.t || p.k == 'stamp';
const isBad = (i) => S.bad.includes(i.p + '-' + i.c);
const OK = ['每枝都沒有斷水', (b) => b.every((i) => !isBad(i)), '有一枝寫到一半就沒水了！'];
/* 每位客人：隨機有幾枝快沒水，再算出最便宜的解法當預算 */
function deal() {
  const q = M[S.m].q,
    all = P.flatMap((p, a) => p.c.map((_, c) => ({ p: a, c })));
  for (let t = 0; t < 200; t++) {
    S.bad = all.filter((i) => canDry(P[i.p]) && Math.random() < (P[i.p].k == 'skip' ? 0.35 : 0.08)).map((i) => i.p + '-' + i.c);
    const g = all
      .filter((i) => !isBad(i) && (!P[i.p].t || P[i.p].seal || q.some((x) => x[1]([i]))))
      .sort((a, b) => P[a.p].p - P[b.p].p)
      .filter((i, _, A) => {
        const p = P[i.p],
          c = p.c[i.c],
          { n, p: _p, d, c: _c, g: _g, l, w, z, ...f } = p,
          k = JSON.stringify(f) + (['紅', '藍', '黑', '墨綠', '金', '謝謝'].includes(c) ? c : '');
        return (A[k] = (A[k] || 0) + 1) <= (p.t ? 1 : 3);
      });
    let best = 1e9;
    const go = (n, b, sum) => {
      if (sum >= best) return;
      if (b.length && q.every((x) => x[1](b))) {
        best = sum;
        return;
      }
      if (b.length < 4) for (let j = n; j < g.length && sum + P[g[j].p].p < best; j++) go(j + 1, [...b, g[j]], sum + P[g[j].p].p);
    };
    go(0, [], 0);
    if (best < 1e9) {
      S.cash = best + Math.floor(Math.random() * 7);
      return;
    }
  }
  S.bad = [];
  S.cash = 200;
}
M.push(...MORE.M(has, cols, proof));
M.forEach((m, i) => {
  m.h = [m.h[0], /太太/.test(m.n) ? 4 : m.h[1], m.h[2], /六歲|四歲/.test(m.n) ? 1 : 0, i];
});
const FREE = {
  n: '今天沒有客人',
  h: ['#2b2320', 2, '#2e57c9'],
  m: 500,
  t: '口袋裡有 500 元，愛買什麼就買什麼。試寫不用錢，老闆娘不會趕人。',
  q: [],
};

let S = { m: 0, b: [], free: false, bad: [], cash: 0, again: false, nm: SHOP.seal, z: 1 },
  run = 0,
  best = 0,
  seen = [],
  tab = 0,
  wp = 1,
  wc = 0,
  shop = null,
  hist = [1, 0],
  own = [],
  pen = 1,
  ci = 0,
  tool = 'pen',
  mine = false,
  sndOn = true;
try {
  const s = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
  own = (s.own || []).filter((i) => P[i.p] && P[i.p].c[i.c]);
  S.m = (s.m | 0) % M.length;
  if (typeof s.nm == 'string') S.nm = s.nm.slice(0, 4);
  if (s.z) S.z = +s.z || 1;
  run = s.run | 0;
  best = s.best | 0;
  seen = s.seen || (s.m != null ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : []);
} catch {}
const save = () => {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ own, m: S.m, run, best, seen, nm: S.nm, z: S.z }));
  } catch {}
};
const cur = () => (S.free ? FREE : { ...M[S.m], m: S.cash, q: [...M[S.m].q, OK] }),
  tot = () => S.b.reduce((a, i) => a + P[i.p].p, 0),
  hex = (i) => K[P[i.p].c[i.c]];

/* 淡墨：太深的顏色往灰藍提亮，留出水彩的層次 */
const dilute = (c) => {
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
    t = v[0] + v[1] + v[2];
  if (!(t < 300)) return c;
  const k = 0.52 - (0.3 * t) / 300;
  return (
    '#' +
    v
      .map((x, i) =>
        Math.round(x + ([138, 146, 170][i] - x) * k)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
/* 人物：繪本感的小豆眼。h = [髮色, 類型 0男 1女 2長輩男 3老闆娘 4長輩女, 衣服, 是否小孩, 編號] */
const tone = (c) =>
  /^#[0-9a-f]{6}$/i.test(c)
    ? '#' +
      [1, 3, 5]
        .map((i, k) =>
          Math.round(parseInt(c.slice(i, i + 2), 16) * 0.72 + [232, 222, 205][k] * 0.28)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    : c;
const HF = [
  'M38 45Q33 14 61 13Q88 14 82.500 46Q81 36 75 29Q62 32 53 24Q47 34 41 37Q39 40 38 45z',
  'M37.500 47Q32 13 60 12.500Q88 13 82.500 47Q81 42 80 36Q75 41 70 38Q65 42 60 39Q55 42 50 38Q45 41 40 36Q39 42 37.500 47z',
  'M37.500 48Q32 13 60 13Q88 13 82.500 48Q80 31 61 22Q41 31 37.500 48z',
  'M38 43Q31 23 45 16Q57 8 72 13Q88 19 82 43Q80 39 79 32Q72 30 68 24Q58 33 44 30Q41 35 38 43z',
  'M37.500 44Q29 25 43 17Q50 8 61 12Q74 7 80 18Q89 28 82.500 44Q81 36 77 31Q73 35 69 28Q63 35 56 29Q51 36 45 32Q40 37 37.500 44z',
  'M38 44Q30 20 48 14Q64 8 76 16Q87 24 82 44Q80 36 76 30Q66 22 50 28Q42 32 38 44z',
];
const HB = [
  'M33 44Q29 9 60 9T87 44Q90 62 82 73Q74 77 70 68H50Q46 77 38 73Q30 62 33 44z',
  'M33 44Q29 9 60 9T87 44Q88 78 92 100Q85 108 78 100Q74 106 68 100H50Q44 107 38 100Q33 107 28 99Q32 78 33 44z',
  'M34 44Q30 9 60 9T86 44Q87 58 80 66H40Q33 58 34 44zM76 62Q90 66 90 88Q90 106 80 116Q82 96 72 76z',
  'M35 42Q31 10 60 10T85 42Q86 58 79 64H41Q34 58 35 42z',
  'M34 44Q30 9 60 9T86 44Q87 58 80 66H40Q33 58 34 44z',
  'M33 42Q29 9 60 9T87 42Q95 51 88 61Q96 71 88 82Q80 90 72 81H48Q40 90 32 82Q24 71 32 61Q25 51 33 42z',
];
function body(st, c, c2, v, kid) {
  const A = (d, f) =>
      `<path d="${d}" fill="none" stroke-width="13.500" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="11" stroke-linecap="round"/>`,
    sk = '#f8d2b8',
    hand = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.600" ry="5.400" fill="${sk}"/>`,
    leg = (y, sock) =>
      `<path d="M48 ${y}h8.500l-1 52h-6.500zM63.500 ${y}H72l-1 52h-6.500z" fill="${sk}"/><path d="M48.800 ${y + 34}h7.200l-.500 18h-6.200zM64 ${y + 34}h7.200l-.500 18h-6.200z" fill="${sock}"/>`,
    shoe = (f) =>
      `<path d="M56 276q1-8-4-9-5 0-7 4-7 2-8 7 0 3 4 3h12q3 0 3-5zM64 276q-1-8 4-9 5 0 7 4 7 2 8 7 0 3-4 3H67q-3 0-3-5z" fill="${f}"/>`;
  const girl = st == 1 || st == 4,
    pants = (f) => `<path d="M38 156Q60 164 82 156L78 268H65L60 188L55 268H42z" fill="${f}"/><path d="M60 164v24" fill="none"/>`,
    top = 'M49 80Q60 87 71 80Q84 83 86 97L83 160Q60 167 37 160L34 97Q36 83 49 80z';
  let b = '',
    front = '';
  if (girl && v % 3 == 0) {
    b =
      leg(216, '#fff') +
      shoe(c2) +
      `<path d="M49 80Q60 87 71 80Q82 83 84 96L78 138Q90 182 95 214Q60 224 25 214Q30 182 42 138L36 96Q38 83 49 80z" fill="${c}"/><path d="M42 138Q60 144 78 138M46 160l-6 50M60 162v54M74 160l6 50" fill="none" stroke-width="1"/><path d="M48 79l12 12 12-12 3 8-13 12h-4L45 87z" fill="#fffdf6"/>`;
  } else if (girl && v % 3 == 1) {
    b =
      leg(222, c2) +
      shoe('#a98467') +
      `<path d="M39 152Q60 160 81 152L95 226Q60 236 25 226z" fill="${c2}"/><path d="M48 164l-8 60M60 166v64M72 164l8 60" fill="none" stroke-width="1"/><path d="${top}" fill="#fffaf0"/><path d="M49 80L54 84L50 165Q42 164 36 161L34 97Q36 83 49 80zM71 80L66 84L70 165Q78 164 84 161L86 97Q84 83 71 80z" fill="${c}"/><g fill="${c2}"><circle cx="52" cy="108" r="1.500"/><circle cx="51.500" cy="126" r="1.500"/><circle cx="51" cy="144" r="1.500"/></g>`;
  } else {
    b =
      pants(c2) +
      shoe(st == 2 ? '#8a6f58' : '#f4efe4') +
      `<path d="${top}" fill="${c}"/>` +
      (v % 3 == 1
        ? `<path d="M50 80l10 10 10-10 5 7-11 10-4-5-4 5-11-10z" fill="#fffdf6"/><path d="M60 92v70" fill="none" stroke-width="1"/><g stroke="none" fill="#33405a"><circle cx="62.500" cy="108" r="1.200"/><circle cx="62.500" cy="124" r="1.200"/><circle cx="62.500" cy="140" r="1.200"/></g>`
        : v % 3 == 2
          ? `<path d="M46 80Q60 96 74 80L78 86Q60 106 42 86z" fill="${c2}"/><path d="M55 94v16M65 94v16" fill="none"/><path d="M46 132h28l4 18H42z" fill="${c}" stroke-width="1"/>`
          : `<path d="M50 80Q60 92 70 80" fill="#fffdf6"/><path d="M37 118Q60 125 84 118M36.500 126Q60 133 83.500 126" fill="none" stroke="#fffdf6" stroke-width="4"/>`);
  }
  /* 手臂與手上的東西 */
  const p = kid ? 3 : v % 5;
  if (p == 0) {
    front =
      `<path d="M22 158h26l3 38H19z" fill="#f3e6c8"/><path d="M27 158Q35 136 43 158" fill="none"/><path d="M30 176q5-6 5 0 0-6 5 0 0 5-5 9-5-4-5-9z" fill="#d9959a" stroke-width="1"/>` +
      A('M40 92Q27 112 30 136L34 148', c) +
      hand(35, 154) +
      A('M80 92Q92 110 90 132L87 148', c) +
      hand(86, 154);
  } else if (p == 1) {
    front =
      `<path d="M46 116l30-5 6 34-30 6z" fill="${c2}"/><path d="M50 119l26-4" stroke="#fffdf6" stroke-width="2"/>` +
      A('M40 92Q28 110 34 128Q42 138 54 134', c) +
      hand(59, 133) +
      A('M80 92Q92 110 87 128Q82 140 72 144', c) +
      hand(67, 146);
  } else if (p == 2) {
    front =
      A('M40 92Q27 112 30 136L34 150', c) +
      hand(35, 156) +
      `<path d="M46 82L80 150" fill="none" stroke="#a98467" stroke-width="3.500"/><path d="M68 138q18-6 28 4l-2 26q-14 6-28-2z" fill="#c9a27c"/><path d="M68 146q14 8 27 2" fill="none"/>` +
      A('M80 92Q93 108 92 128L88 140', c) +
      hand(87, 146);
  } else if (p == 3) {
    front = A('M40 92Q27 112 30 136L34 150', c) + hand(35, 156) + A('M80 93Q98 102 100 80L100 72', c) + hand(100, 65);
  } else front = A('M40 92Q26 108 32 126Q42 144 56 146', c) + A('M80 92Q94 108 88 126Q78 144 64 146', c) + hand(60, 147);
  return b + front;
}
function figure(h, mood) {
  const st = h[1],
    kid = h[3],
    n = h[4] ?? [...(h[0] + h[2])].reduce((a, x) => a + x.charCodeAt(0), 0),
    hair = dilute(h[0]),
    c = tone(h[2]),
    c2 = tone(['#6f86a6', '#b98a6a', '#7f9c86', '#a5788a', '#8a7fae', '#c2a25a'][(n * 5 + 1) % 6]),
    girl = st == 1 || st == 3 || st == 4,
    old = st == 2 || st == 4,
    sk = '#f9d5bc';
  const bi = st == 3 ? 4 : st == 4 ? 4 : n % 6,
    bk = girl ? HB[bi] : '',
    fr = HF[girl ? (st == 4 ? 5 : (n * 2 + (n > 5 ? 1 : 0)) % 3) : old ? 5 : 3 + (n % 2)];
  const bun =
      girl && bi == 4 ? `<circle cx="60" cy="8" r="11" fill="${hair}"/><path d="M54 5q6-4 11 1" fill="none" stroke-width="1"/>` : '',
    br =
      girl && bi == 3
        ? [40, 80]
            .map(
              (x, k) =>
                `<g fill="${hair}"><ellipse cx="${x + (k ? 4 : -4)}" cy="72" rx="6" ry="7.500"/><ellipse cx="${x + (k ? 5 : -5)}" cy="84" rx="5.500" ry="7"/><ellipse cx="${x + (k ? 5 : -5)}" cy="95" rx="4.800" ry="6.500"/></g><path d="M${x + (k ? 1 : -9)} 101h8l1 9h-10z" fill="${hair}"/><path d="M${x + (k ? 1 : -9)} 101h8" stroke="#c9727c" stroke-width="3"/>`,
            )
            .join('')
        : '';
  const eye =
    old || mood == 'joy'
      ? '<path d="M47.500 51q3.500-3.500 7 0M65.500 51q3.500-3.500 7 0" fill="none" stroke-width="1.700" stroke-linecap="round"/>'
      : `<g fill="#33405a" stroke="none"><ellipse cx="51" cy="50.500" rx="2.100" ry="2.900"/><ellipse cx="69" cy="50.500" rx="2.100" ry="2.900"/></g>${girl ? '<path d="M48.300 49q-1.500-.500-2-1.800M71.700 49q1.500-.500 2-1.800" fill="none" stroke-width="1.100" stroke-linecap="round"/>' : ''}`;
  const head = `${bun}${bk ? `<path d="${bk}" fill="${hair}"/>` : ''}${br}<path d="M55 66h10v15q-5 5-10 0z" fill="${sk}"/>`,
    face0 = `${bk && bi != 4 && bi != 3 ? '' : `<ellipse cx="38.500" cy="50" rx="3.400" ry="4.800" fill="${sk}"/><ellipse cx="81.500" cy="50" rx="3.400" ry="4.800" fill="${sk}"/>`}<path d="M39 41Q38 62 49 70Q60 77 71 70Q82 62 81 41Q80 19 60 19T39 41z" fill="${sk}"/><g fill="#e58f86" stroke="none" opacity=".75"><ellipse cx="46.500" cy="58" rx="5" ry="3.200"/><ellipse cx="73.500" cy="58" rx="5" ry="3.200"/></g>${eye}<path d="M47.500 43.500q3-1.600 6-.500M66.500 43q3-1.100 6 .500" fill="none" stroke="${hair}" stroke-width="1.400" stroke-linecap="round"/><path d="M60 54.500q1.500 1.800-.300 2.600" fill="none" stroke-width="1.100" stroke-linecap="round"/>${mood == 'sad' ? '<path d="M56 64.500q4-2.800 8 0" fill="none" stroke-width="1.400" stroke-linecap="round"/>' : kid ? '<path d="M55.500 61.500q4.500 1.600 9 0-.600 5-4.500 5t-4.500-5z" fill="#d9808a" stroke-width="1.100"/>' : '<path d="M55.500 62q4.500 3.800 9 0" fill="none" stroke-width="1.400" stroke-linecap="round"/>'}
<path d="${fr}" fill="${hair}"/><path d="M47 24q4-5 11-6M66 19q6 1 9 6" fill="none" stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".5"/>${st == 3 || (old && n % 2) ? `<g fill="none" stroke="${st == 3 ? '#b4535f' : '#33405a'}" stroke-width="1.400"><circle cx="51" cy="51" r="6.500"/><circle cx="69" cy="51" r="6.500"/><path d="M57.500 50q2.500-1.500 5 0"/></g>` : ''}${st == 2 && n % 2 == 0 ? `<path d="M53 60.500q7-4 14 0-7 1.800-14 0z" fill="${hair}" stroke-width="1"/>` : ''}${girl && st == 1 && n % 3 == 1 ? `<path d="M75 25l9-4v9zM75 25l-7-6-1 9z" fill="#d9959a"/>` : ''}`;
  let bd = body(st == 3 ? 0 : st, st == 3 ? '#fffaf0' : c, c2, st == 3 ? 0 : n, kid);
  if (st == 3)
    bd += `<path d="M47 82L49 112H71L73 82" fill="none" stroke-width="2.500"/><path d="M46 110H74L82 168Q60 176 38 168z" fill="${c}"/><path d="M50 138h20v14q-10 5-20 0z" fill="#fffaf0"/>`;
  return kid
    ? `<g transform="translate(0 50)">${head}<g transform="translate(23.400 31.200) scale(.61)">${bd}</g>${face0}</g>`
    : `${head}<g transform="translate(4.800 11.200) scale(.92 .86)">${bd}</g>${face0}`;
}
function face(h, mood) {
  const k = h[3];
  return `<svg viewBox="${k ? '22 48 76 82' : '20 -2 80 87'}" width="100%" height="100%" aria-hidden="true" stroke="#33405a" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round">${figure(h, mood)}</svg>`;
}
const BOSS = ['#7d7a92', 3, '#c98f8c', 0, 3];

const star = (x, y, r) =>
  'M' +
  [...Array(10)]
    .map((_, i) => {
      const a = i * 0.6283 - 1.5708,
        q = i % 2 ? r * 0.5 : r;
      return (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1);
    })
    .join('L') +
  'z';
/* 印章圖案：單色，q.F 填滿、q.H 挖空、q.L 線條 */
const DR = {
  貓掌: (F) => {
    F(0, 9, 14, 12);
    F(-17, -5, 5.5, 7.5);
    F(-6.5, -15, 5.5, 8);
    F(6.5, -15, 5.5, 8);
    F(17, -5, 5.5, 7.5);
  },
  兔子: (F, H, l, hl) => {
    F(-8, -17, 5.5, 14);
    F(8, -17, 5.5, 14);
    F(0, 8, 19, 16);
    H(-8, -18, 2, 8);
    H(8, -18, 2, 8);
    H(-7, 5, 2, 2.8);
    H(7, 5, 2, 2.8);
    hl('M-4 11q2 3 4 0q2 3 4 0', 1.8);
  },
  青蛙: (F, H, l, hl) => {
    F(-11, -12, 9, 9);
    F(11, -12, 9, 9);
    F(0, 5, 24, 17);
    H(-11, -12, 5, 5);
    H(11, -12, 5, 5);
    F(-10, -12, 2.5, 2.5);
    F(10, -12, 2.5, 2.5);
    hl('M-13 6q13 12 26 0', 2.4);
  },
  開心: (F, H, l) => {
    l('M0 -24a24 24 0 1 1-.1 0z', 3);
    l('M-14 -4q4-7 8 0M6 -4q4-7 8 0', 3);
    F(0, 8, 10, 7);
    H(0, 3, 11, 5);
  },
  想睡: (F, H, l) => {
    l('M0 -24a24 24 0 1 1-.1 0z', 3);
    l('M-14 -2q4 4 8 0M5 -2q4 4 8 0M-3 10h7', 2.8);
    l('M17 -30h9l-9 10h9', 2.6);
  },
  生氣: (F, H, l) => {
    l('M0 -24a24 24 0 1 1-.1 0z', 3);
    l('M-15 -10l9 5M15 -10l-9 5M-8 13q8-9 16 0', 3);
    F(-8, 0, 2.4, 2.4);
    F(8, 0, 2.4, 2.4);
  },
  珍奶: (F, H, l) => {
    l('M-15 -10L-10 25H10L15 -10M-18 -10H18M3 -11L9 -29', 3.2);
    l('M-12 0q6 4 12 0t12 0', 2.2);
    [
      [-5, 19],
      [3, 20],
      [-2, 12],
      [6, 13],
      [-7, 11],
    ].forEach((a) => F(a[0], a[1], 3, 3));
  },
  飯糰: (F, H, l, hl, f) => {
    f('M0 -24Q6 -24 10 -17L24 11Q28 23 17 23H-17Q-28 23 -24 11L-10 -17Q-6 -24 0 -24z');
    hl('M-9 24V9H9V24', 2);
    H(-7, -3, 2, 2.6);
    H(7, -3, 2, 2.6);
    hl('M-3 2q3 3 6 0', 1.8);
  },
  荷包蛋: (F, H, l) => {
    l('M-6 -22Q8 -27 13 -15Q28 -10 23 4Q24 21 8 20Q-6 28 -14 16Q-29 10 -23 -4Q-23 -19 -6 -22z', 3);
    F(0, -1, 10.5, 10.5);
    H(-4, -5, 2.5, 2);
  },
};
Object.assign(DR, {
  幽靈: (F, H, l, hl, f) => {
    f('M-19 24V-4Q-19 -26 0 -26T19 -4V24L12 17L6 24L0 17L-6 24L-12 17z');
    H(-7, -6, 2.8, 4);
    H(7, -6, 2.8, 4);
    H(0, 5, 3, 3.6);
  },
  雲朵: (F, H, l, hl) => {
    F(-13, 5, 13, 11);
    F(1, -5, 15, 15);
    F(15, 6, 12, 10);
    H(-4, 1, 1.8, 2.4);
    H(7, 1, 1.8, 2.4);
    hl('M-1 6q2.500 3 5 0', 1.8);
  },
  太陽: (F, H, l, hl) => {
    F(0, 0, 14, 14);
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785;
      l(`M${Math.cos(a) * 19} ${Math.sin(a) * 19}L${Math.cos(a) * 27} ${Math.sin(a) * 27}`, 4);
    }
    H(-5, -2, 1.9, 2.5);
    H(5, -2, 1.9, 2.5);
    hl('M-5 4q5 5 10 0', 2);
  },
  蛋糕: (F, H, l, hl, f) => {
    f('M-24 0H24V20Q24 23 21 23H-21Q-24 23 -24 20z');
    hl('M-24 6q4 6 8 0t8 0t8 0t8 0t8 0t8 0', 2.2);
    l('M0 -3V-13', 4);
    F(0, -20, 3.5, 5.5);
  },
  小魚: (F, H, l, hl, f) => {
    f('M-26 0Q-10 -20 10 0L25 -13V13L10 0Q-10 20 -26 0z');
    H(-14, -3, 2.3, 2.3);
    hl('M-5 -7q5 7 0 14', 2);
  },
  仙人掌: (F, H, l, hl, f) => {
    l('M0 12V-18', 13);
    l('M-5 4H-15V-7', 7);
    l('M5 -1H15V-13', 7);
    f('M-13 13H13L9 27H-9z');
    hl('M-13 13H13', 2);
    H(-3, -9, 1.5, 2);
    H(4, -9, 1.5, 2);
  },
});
const mini = {
  小花邊: (F) => {
    for (let i = 0; i < 5; i++) F(6 * Math.cos(i * 1.257 - 1.57), 6 * Math.sin(i * 1.257 - 1.57), 4, 4);
  },
  愛心邊: (F, H, l, hl, f) => f('M0 8Q-11 0 -9 -5Q-5 -11 0 -4Q5 -11 9 -5Q11 0 0 8z'),
  波浪邊: (F, H, l) => {
    l('M-10 3q5-11 10 0t10 0', 3);
    F(0, -7, 1.8, 1.8);
  },
};
const ymd = () => {
  const d = new Date(),
    z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${z(d.getMonth() + 1)}.${z(d.getDate())}`;
};
/* 印面畫在自己的小畫布上，單位 ±40 */
function face2(p, c, u, o = {}) {
  if (p.luck && !o.icon) {
    const ks = Object.keys(DR);
    c = ks[Math.floor(Math.random() * ks.length)];
  }
  const t = document.createElement('canvas');
  t.width = t.height = Math.ceil(84 * u);
  const q = t.getContext('2d');
  q.scale(u, u);
  q.translate(42, 42);
  q.fillStyle = q.strokeStyle = K[c];
  q.lineCap = q.lineJoin = 'round';
  const cut = (f) => {
      q.globalCompositeOperation = 'destination-out';
      f();
      q.globalCompositeOperation = 'source-over';
    },
    F = (x, y, a, b) => {
      q.beginPath();
      q.ellipse(x, y, a, b, 0, 0, 7);
      q.fill();
    },
    H = (...a) => cut(() => F(...a)),
    l = (d, w) => {
      q.lineWidth = w;
      q.stroke(new Path2D(d));
    },
    hl = (...a) => cut(() => l(...a)),
    f = (d) => q.fill(new Path2D(d)),
    T = (w, x, y, z, ff = '"LXGW WenKai TC","Noto Sans TC",cursive', g = 700) => {
      q.font = `${g} ${z}px ${ff}`;
      q.textAlign = 'center';
      q.textBaseline = 'middle';
      q.fillText(w, x, y);
    },
    sans = '"Noto Sans TC",sans-serif';
  if (p.roll) {
    if (o.icon)
      for (const x of [-24, 0, 24]) {
        q.save();
        q.translate(x, 0);
        mini[c](F, H, l, hl, f);
        q.restore();
      }
    else mini[c](F, H, l, hl, f);
  } else if (DR[c]) DR[c](F, H, l, hl, f);
  else if (p.luck) T('？', 0, 2, 52, sans, 900);
  else if (p.mark) {
    l('M0 -29a29 29 0 1 1-.1 0z', 2.6);
    l('M0 -25a25 25 0 1 1-.1 0z', 1);
    T(c, 0, 1, c.length > 2 ? 15 : c.length > 1 ? 21 : 32);
  } else if (p.date) {
    l('M0 -32a32 32 0 1 1-.1 0z', 2.4);
    l('M-31 -8H31M-31 9H31', 1.8);
    T(SHOP.stampTop, 0, -18, 13);
    T(ymd(), 0, 1, 10.8, sans);
    T(SHOP.stampBottom, 0, 19, SHOP.stampBottom.length > 3 ? 9.5 : 11);
  } else if (p.name) {
    const w = [...(S.nm.trim() || SHOP.seal)],
      n = w.length;
    f('M-25 -27H26Q28 -27 28 -24V25Q28 28 25 28H-26Q-28 28 -28 25V-25Q-28 -27 -25 -27z');
    hl('M-23.500 -23.500H23.500V23.500H-23.500z', 1.4);
    cut(() => {
      if (n == 1) T(w[0], 0, 1, 40);
      else if (n == 2) {
        T(w[0], 0, -11, 22);
        T(w[1], 0, 12, 22);
      } else if (n == 3) {
        T(w[0], 11, 0, 21);
        T(w[1], -11, -11, 21);
        T(w[2], -11, 12, 21);
      } else w.forEach((v, i) => T(v, i < 2 ? 11 : -11, i % 2 ? 12 : -11, 21));
    });
  } else if (p.office) {
    const w = c.length * 21 + 16;
    l(`M${-w / 2} -17H${w / 2}V17H${-w / 2}z`, 3.4);
    T(c, 0, 1.5, 22, sans, 900);
  } else {
    l('M-27 -16H27V16H-27z', 2.4);
    T(c, 0, 1, 21);
  }
  if (!o.icon)
    cut(() => {
      for (let i = 0; i < (o.bad ? 1500 : 330); i++) {
        q.globalAlpha = rnd(0.4, 1);
        const e = o.bad ? 2.6 : 1;
        q.fillRect(rnd(-40, 40), rnd(-40, 40), e, e);
      }
      q.globalAlpha = 1;
    });
  return t;
}
const icons = {};
function icon(p, c) {
  const k = p.n + c + (p.name ? S.nm : '') + (p.date ? ymd() : '');
  return icons[k] || (icons[k] = face2(p, c, 2, { icon: 1 }).toDataURL());
}
function goods(p, c) {
  const h = K[c],
    k = p.k;
  let s;
  if (k == 'washi' || k == 'clear')
    s = `<circle cx="32" cy="120" r="29" fill="${h}"/><path d="M32 91a29 29 0 0 1 0 58z" fill="#0002"/><circle cx="32" cy="120" r="18" fill="#c99a62"/><circle cx="32" cy="120" r="14" fill="#fff3f8"/><g fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="${k == 'washi' ? '4 5' : '14 200'}"><circle cx="32" cy="120" r="24"/></g>`;
  else if (k == 'cover')
    s = `<path d="M6 112q0-20 24-20t28 24v24q0 8-8 8H22L4 136z" fill="#5cc3dd"/><path d="M34 92q24 2 24 24v24q0 8-8 8h-8z" fill="#0002"/><circle cx="34" cy="120" r="15" fill="#fff"/><circle cx="34" cy="120" r="6" fill="#e23d2e"/><path d="M4 136l14 12-13 1z" fill="#fff"/>`;
  else if (k == 'stick')
    s = `<rect x="7" y="72" width="50" height="76" rx="4" fill="#fff"/><path d="M40 72h13q4 0 4 4v68q0 4-4 4H40z" fill="#0001"/>${[
      [92],
      [92],
      [113],
      [113],
      [134],
      [134],
    ]
      .map((q) =>
        DR[c]
          ? `<image href="${icon({ n: '' }, c)}" x="${q[0] - 12}" y="${q[1] - 12}" width="24" height="24"/>`
          : c == '星星'
            ? `<path d="${star(q[0], q[1], 9)}" fill="${h}"/>`
            : c == '貓咪'
              ? `<path d="M${q[0] - 8} ${q[1] - 8}l5 3h6l5-3v10q-1 6-8 6t-8-6z" fill="${h}"/>`
              : `<g fill="${h}">${[0, 1, 2, 3, 4].map((a) => `<circle cx="${q[0] + 5 * Math.cos(a * 1.257)}" cy="${q[1] + 5 * Math.sin(a * 1.257)}" r="4"/>`).join('')}</g><circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#ffd84a"/>`,
      )
      .join('')}`;
  else if (k == 'stamp')
    s = `<g class="ic"><rect x="3" y="${p.roll ? 28 : 2}" width="58" height="${p.roll ? 34 : 60}" rx="4" fill="#fff"/><image href="${icon(p, c)}" x="4" y="${p.roll ? 17 : 4}" width="56" height="56"/></g>${p.roll ? `<path d="M28 74h8v30h-8z" fill="#c98b4e"/><path d="M14 104h36v22" fill="none" stroke="#8d95ad" stroke-width="5"/><path d="M14 104v22" stroke="#8d95ad" stroke-width="5"/><circle cx="32" cy="130" r="18" fill="#e0a566"/><circle cx="32" cy="130" r="18" fill="none" stroke="${h}" stroke-width="5" stroke-dasharray="6 4"/><circle cx="32" cy="130" r="4" fill="#8d95ad"/>` : `<path d="M24 98q-5-26 8-26t8 26l3 22H21z" fill="#c98b4e"/><path d="M34 72q11 2 6 26l3 22h-7z" fill="#0002"/><rect x="10" y="118" width="44" height="19" rx="4" fill="#e0a566"/><rect x="13" y="137" width="38" height="11" fill="${h}"/>`}`;
  else if (k == 'note')
    s = `<path d="M8 98h46v46q0 4-4 4H8z" fill="${h}"/><path d="M8 98h46v9H8z" fill="#0001"/><path d="M8 142h46v2q0 4-4 4H8z" fill="#0002"/><path d="M16 118h28M16 127h20" stroke="#33405a66" stroke-width="2.5"/>`;
  else if (k == 'g') return `<svg class="g" viewBox="0 0 64 64" aria-hidden="true">${p.g.replaceAll('~', h)}</svg>`;
  else if (k == 'gao')
    s = `<rect x="8" y="80" width="48" height="66" fill="#fffdf5" stroke="#c5cae0"/><path d="M14 86v54M24 86v54M34 86v54M44 86v54M14 86h30M14 95h30M14 104h30M14 113h30M14 122h30M14 131h30M14 140h30" stroke="#5fa57a" stroke-width="1.200"/>`;
  else if (k == 'thin')
    s = `<path d="M8 100l48-4v48l-48 4z" fill="${h}"/><path d="M8 142l48-4v6l-48 5z" fill="#0002"/><path d="M16 112l30-2M16 121l22-2" stroke="#33405a66" stroke-width="2.5"/>`;
  else if (k == 'thick' || k == 'black')
    s = `<rect x="4" y="104" width="50" height="38" fill="${k == 'black' ? '#3a3c4c' : '#d9d9d2'}" transform="rotate(-6 30 124)"/><rect x="7" y="106" width="52" height="40" fill="${h}"/>${k == 'black' ? '<path d="M18 126q6-10 10 0t10 0 10 0" fill="none" stroke="#d9a62b" stroke-width="2.4"/>' : '<path d="M34 112v28M40 126h14M40 133h14" stroke="#9aa3bd" stroke-width="1.6"/><rect x="46" y="110" width="9" height="11" fill="#e23d2e"/>'}`;
  else
    s = `<path d="M10 76h44q3 0 3 3v66q0 3-3 3H10z" fill="${h}"/><rect x="10" y="76" width="8" height="72" fill="#0003"/><rect x="24" y="88" width="26" height="24" fill="#fff"/>${k == 'grid' ? '<path d="M24 96h26M24 104h26M32.600 88v24M41.300 88v24" stroke="#6f9bf0"/>' : '<path d="M27 95h20M27 101h20M27 107h20" stroke="#6f9bf0" stroke-width="1.6"/>'}`;
  return k == 'stamp'
    ? `<svg viewBox="0 0 64 150" aria-hidden="true">${s}</svg>`
    : `<svg class="g" viewBox="0 66 64 84" aria-hidden="true">${s}</svg>`;
}
function art(p, c) {
  if (p.t) return goods(p, c);
  const k = p.k,
    h = K[c],
    W = { mark: 16, crayon: 15, brush: 12, pastel: 17, hi: 18, pencil: 11, mech: 11 }[k] || 12,
    x = 20 - W / 2,
    sh = `<rect x="${20 + W * 0.18}" y="10" width="${W * 0.32}" height="112" fill="#0003"/><rect x="${x + 2}" y="14" width="2" height="104" fill="#fff9"/>`;
  let s;
  if (k == 'crayon')
    s = `<rect x="${x}" y="12" width="15" height="114" rx="3" fill="${h}"/><rect x="${x}" y="34" width="15" height="78" fill="#fff"/><path d="M${x} 42h15M${x} 104h15" stroke="${h}" stroke-width="4"/>${sh}<path d="M${x + 1} 126h13l-4 22h-5z" fill="${h}"/>`;
  else if (k == 'mark')
    s = `<rect x="${x}" y="8" width="16" height="116" rx="4" fill="#fff"/><rect x="${x}" y="8" width="16" height="16" rx="4" fill="${h}"/><rect x="${x}" y="52" width="16" height="40" fill="${h}"/>${sh}<path d="M14 124h12v10H14z" fill="#d6dae6"/><path d="M15.500 134h9l-2 14h-5z" fill="${h}"/>`;
  else if (k == 'pencil')
    s = `<rect x="${x}" y="4" width="11" height="12" rx="3" fill="${c == '石墨' ? '#f79aa8' : h}"/><rect x="${x}" y="14" width="11" height="8" fill="#c7ccd8"/><rect x="${x}" y="22" width="11" height="104" fill="${c == '石墨' ? '#ffcf3d' : h}"/>${sh}<path d="M${x} 124h11l-4 20h-3z" fill="#f1cfa0"/><path d="M17.6 137h4.8l-2.4 13z" fill="${h}"/>`;
  else if (k == 'mech')
    s = `<rect x="17" y="2" width="6" height="12" rx="2" fill="#f4f6ff"/><rect x="${x}" y="12" width="11" height="112" rx="3" fill="#7fd0e8"/>${sh}<rect x="${x}" y="88" width="11" height="30" fill="#274a68"/><path d="M${x} 124h11l-4 16h-3z" fill="#cfd5e2"/><path d="M20 138v12" stroke="${h}" stroke-width="1.6"/><path d="M27 18v34" stroke="#cfd5e2" stroke-width="3"/>`;
  else if (k == 'brush')
    s = `<rect x="${x}" y="6" width="12" height="114" rx="4" fill="#23242e"/>${sh}<rect x="${x}" y="100" width="12" height="7" fill="${h == '#1d1d22' ? '#d9a62b' : h}"/><path d="M15 120h10v7H15z" fill="#d6dae6"/><path d="M15 127h10q0 12-5 23-5-11-5-23z" fill="${h}"/>`;
  else if (k == 'hi' || k == 'pastel')
    s = `<rect x="${x}" y="8" width="${W}" height="112" rx="5" fill="${h}"/>${sh}<rect x="${x}" y="46" width="${W}" height="34" fill="#fff"/><path d="M${x + 4} 56h${W - 8}M${x + 4} 64h${W - 8}" stroke="${k == 'hi' ? '#33405a' : h}" stroke-width="3"/><rect x="${x + 2}" y="120" width="${W - 4}" height="12" fill="#f4f6ff"/><path d="${k == 'hi' ? `M14 132h12v10l-12 8z` : `M14 132h12v10q-6 14-12 0z`}" fill="${h}"/>`;
  else {
    const body = { gel: '#eef3ff', ball: '#fff3cf', fine: '#2a2d3d', metal: '#3a2f55', skip: '#cfcabb', sign: '#23242e', nib: '#23242e' }[
      k
    ];
    s = `<rect x="17" y="3" width="6" height="12" rx="2" fill="${h}"/><rect x="${x}" y="12" width="12" height="112" rx="3" fill="${body}"/>${k == 'gel' ? `<rect x="18" y="42" width="4" height="80" fill="${h}"/>` : ''}${sh}<rect x="${x}" y="${k == 'skip' ? 70 : 96}" width="12" height="${k == 'skip' ? 14 : 24}" fill="${k == 'skip' ? '#e23d2e' : h}"/>${k == 'metal' ? `<g fill="${h}"><circle cx="18" cy="40" r="1.6"/><circle cx="23" cy="56" r="2"/><circle cx="17" cy="72" r="1.6"/></g>` : ''}<path d="M27.5 16v36" stroke="${h}" stroke-width="3.4" stroke-linecap="round"/><path d="M14 124h12l-4 18h-4z" fill="#d3d8e4"/><path d="M20 140v10" stroke="${h}" stroke-width="${k == 'fine' ? 1.4 : 3}"/>`;
  }
  return `<svg viewBox="4 0 32 150" aria-hidden="true">${s}</svg>`;
}

function mission() {
  const m = cur();
  $('face').innerHTML = face(m.h);
  $('nm').textContent = m.n + (S.free ? '' : `，帶了 ${m.m} 元` + (run ? `　連續滿意 ${run} 位` : ''));
  $('ask').textContent = m.t;
  $('free').textContent = S.free ? '接客人' : '自己逛';
  $('who').classList.remove('min');
  shop?.customer(m.h, S.free);
}
function rack() {
  $('tabs').innerHTML = ZN.map((n, i) => `<button data-t="${i}" aria-pressed="${i == tab}">${n}</button>`).join('');
  $('rack').innerHTML = P.map((p, i) =>
    tabOf(p) != tab
      ? ''
      : `<button data-i="${i}" aria-pressed="${i == pen}">${art(p, p.c[i == pen ? ci : 0])}<i>${p.n}<em>${p.p} 元</em></i></button>`,
  ).join('');
}
function info() {
  const p = P[pen];
  $('pn').textContent = `${p.n}　${p.p} 元`;
  $('desc').textContent = p.d;
  $('cols').innerHTML = p.c
    .map((c, i) =>
      p.t
        ? p.c.length > 1
          ? `<button class="tx" data-c="${i}" aria-pressed="${i == ci}">${c}</button>`
          : ''
        : `<button data-c="${i}" aria-pressed="${i == ci}" aria-label="${c}" title="${c}"><span style="background:${K[c]}"></span></button>`,
    )
    .join('');
  $('hold').innerHTML = tool == 'pen' && !P[wp].t ? art(P[wp], P[wp].c[wc]) : '';
  $('swap').hidden = !canDry(p);
  $('opt').hidden = p.k != 'stamp';
  $('nml').hidden = !p.name;
  if (document.activeElement != $('nmi')) $('nmi').value = S.nm;
  document.querySelectorAll('#szs button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.z == S.z));
  for (const t of ['pen', 'rub', 'era', 'wat', 'peel']) $('t-' + t).setAttribute('aria-pressed', tool == t);
}
/* 手上的商品 */
function hand() {
  const p = P[pen];
  $('sa').innerHTML = art(p, p.c[ci]);
  $('sn').innerHTML = `${p.n}　<em>${p.p} 元</em>`;
  $('sd').textContent = p.d;
  $('sv2').innerHTML =
    p.c.length > 1
      ? p.c
          .map(
            (c, i) =>
              `<button data-c="${i}" aria-pressed="${i == ci}">${(p.k == 'stamp' && !p.name && !p.date) || p.k == 'stick' ? '' : `<span class="dot" style="background:${K[c]}"></span>`}${c}</button>`,
          )
          .join('')
      : '';
  $('try').hidden = !canTry(p);
  $('sheet').classList.add('open');
}
function recent() {
  $('recent').innerHTML = hist
    .filter((i) => canTry(P[i]))
    .slice(0, 8)
    .map((i) => `<button data-i="${i}" aria-pressed="${i == pen}" aria-label="${P[i].n}">${art(P[i], P[i].c[i == pen ? ci : 0])}</button>`)
    .join('');
}
const tuck = () => {
  if (innerWidth < 900) $('who').classList.add('min');
};
const grab = (i, c) => {
  tuck();
  pen = i;
  ci = c;
  hist = [i, ...hist.filter((x) => x != i)].slice(0, 14);
  hand();
};
const desk = () => {
  if (!canTry(P[pen])) {
    pen = wp;
    ci = wc;
  }
  hist = [pen, ...hist.filter((x) => x != pen)];
  tool = 'pen';
  use();
  info();
  recent();
  $('sheet').classList.remove('open');
  $('desk').classList.add('open');
  size();
};
const putIn = () => {
  if (S.b.length >= 8) return false;
  S.b.push({ p: pen, c: ci });
  basket();
  audio();
  tick(0.6);
  return true;
};
function basket() {
  const m = cur(),
    t = tot();
  $('items').innerHTML = S.b.length
    ? S.b
        .map(
          (i, n) =>
            `<button data-n="${n}" aria-label="把${P[i.p].n}放回去"><span class="dot" style="background:${hex(i)}"></span>${P[i.p].n}<span aria-hidden="true">✕</span></button>`,
        )
        .join('')
    : '籃子是空的';
  $('sum').innerHTML = `${t} <small>/ ${m.m} 元</small>`;
  $('sum').className = t > m.m ? 'over' : '';
  $('pay').disabled = !S.b.length;
  $('items').scrollLeft = 9999;
  document.documentElement.style.setProperty('--bh', $('bar').offsetHeight + 'px');
}
function kase() {
  $('ct').textContent = `我的鉛筆盒${own.length ? `（${own.length} 樣）` : ''}`;
  $('zip').innerHTML = own.length
    ? own.map((i) => `<span title="${P[i.p].n}（${P[i.p].c[i.c]}）">${art(P[i.p], P[i.p].c[i.c])}</span>`).join('')
    : '還是空的。客人滿意的話，老闆娘會送你一樣同款的；自己逛買的也會收進來。';
}

/* 試寫紙 */
const pad = $('pad'),
  N = [0, 1, 2, 3, 4, 5, 6, 7, 8],
  Z = [8, 0, 1, 2, 6, 3, 7, 4],
  PAPERS = 0,
  L = N.map((i) => $('L' + i)),
  X = L.map((c) => c.getContext('2d'));
let R = 1,
  PW = 0,
  PH = 0,
  big = 1;
function size() {
  const r = Math.min(3, devicePixelRatio || 1),
    w = Math.max(PW, pad.clientWidth),
    h = Math.max(PH, pad.clientHeight);
  if (w == PW && h == PH) return;
  L.forEach((c, i) => {
    let t;
    if (PW) {
      t = document.createElement('canvas');
      t.width = c.width;
      t.height = c.height;
      t.getContext('2d').drawImage(c, 0, 0);
    }
    c.width = w * r;
    c.height = h * r;
    c.style.width = w + 'px';
    c.style.height = h + 'px';
    if (t) X[i].drawImage(t, 0, 0);
    X[i].setTransform(r, 0, 0, r, 0, 0);
    X[i].lineCap = X[i].lineJoin = 'round';
  });
  R = r;
  PW = w;
  PH = h;
}
const rnd = (a, b) => a + Math.random() * (b - a),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* 固定的紙紋：同一個位置永遠是同一顆粒，鉛筆疊畫才會慢慢填滿 */
const GR = 128,
  grain = (() => {
    const a = Float32Array.from({ length: GR * GR }, Math.random);
    return a.map((v, i) => (v * 2 + a[(i + 1) % a.length] + a[(i + GR) % a.length]) / 4);
  })();
const tooth = (x, y) => grain[((y * 1.6) & 127) * GR + ((x * 1.6) & 127)];
let st = null;
function begin(p, c, x, y, bad) {
  const hi = p.k == 'hi';
  L[5].className = hi ? 'hl' : '';
  st = {
    p,
    h: K[c],
    x,
    y,
    px: x,
    py: y,
    mx: x,
    my: y,
    v: 0.3,
    w: p.k == 'brush' ? 2 : 0,
    go: 0,
    bad,
    run: rnd(12, 60),
    on: true,
    hi,
    g: hi ? X[5] : X[p.l],
    a: 0,
  };
  step(x, y, x + 0.2, y, 0.6);
}
/* 手指訊號先平滑，再用曲線接起來 */
function move(x, y, v, pr) {
  const s = st;
  s.v += (v - s.v) * 0.25;
  s.px0 = s.px;
  s.py0 = s.py;
  const nx = s.px + (x - s.px) * 0.62,
    ny = s.py + (y - s.py) * 0.62,
    ex = (s.px + nx) / 2,
    ey = (s.py + ny) / 2,
    len = Math.hypot(ex - s.mx, ey - s.my),
    n = Math.max(1, Math.ceil(len / 1.3));
  let ax = s.mx,
    ay = s.my;
  const f = pr ? clamp(0.35 + pr * 1.3, 0.4, 1.5) : clamp(1.2 - s.v * 0.4, 0.6, 1.2);
  for (let i = 1; i <= n; i++) {
    const t = i / n,
      u = 1 - t,
      bx = u * u * s.mx + 2 * u * t * s.px + t * t * ex,
      by = u * u * s.my + 2 * u * t * s.py + t * t * ey;
    step(ax, ay, bx, by, f * Math.min(1, 0.55 + s.go / 16), pr);
    ax = bx;
    ay = by;
  }
  s.mx = ex;
  s.my = ey;
  s.px = nx;
  s.py = ny;
  s.x = x;
  s.y = y;
}
function dots(g, x0, y0, x1, y1, rad, n, lim, a) {
  for (let i = 0; i < n; i++) {
    const t = Math.random(),
      q = Math.random() * 6.283,
      d = rad * Math.sqrt(Math.random()),
      x = x0 + (x1 - x0) * t + Math.cos(q) * d,
      y = y0 + (y1 - y0) * t + Math.sin(q) * d;
    if (tooth(x, y) < lim) {
      g.globalAlpha = a;
      g.fillRect(x, y, 0.8, 0.8);
    }
  }
}
function step(x0, y0, x1, y1, f, pr) {
  const s = st,
    g = s.g,
    k = s.p.k,
    d = Math.hypot(x1 - x0, y1 - y0),
    b = big * (s.p.w || 1);
  s.go += d;
  let thin = 1;
  if (s.bad) {
    s.run -= d;
    if (s.run < 0) {
      s.on = !s.on;
      s.run = s.on ? rnd(12, 60) : rnd(14, 55);
    }
    if (!s.on) {
      if (Math.random() > 0.12) return;
      thin = 0.4;
    }
  }
  g.strokeStyle = g.fillStyle = s.h;
  g.globalAlpha = thin;
  const line = (w) => {
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();
  };
  if (k == 'gel' || k == 'sign') line(3 * b * (0.75 + f * 0.3));
  else if (k == 'mark') line(7.5 * b);
  else if (k == 'nib') {
    const a = Math.atan2(y1 - y0, x1 - x0);
    line((1.1 + 3.6 * Math.abs(Math.sin(a + 0.6)) * (0.6 + f * 0.4)) * b);
  } else if (k == 'crayon') {
    dots(g, x0, y0, x1, y1, 6 * b, (d + 0.3) * 46 * b, 0.5, 0.75);
  } else if (k == 'ball' || k == 'skip') {
    line(1.1 * b * f);
    dots(g, x0, y0, x1, y1, 1.15 * b * f, (d + 0.3) * 7 * b, 0.62, 0.75 * thin);
  } else if (k == 'fine') line(0.95 * b);
  else if (k == 'pencil') dots(g, x0, y0, x1, y1, 2.7 * b * (0.8 + f * 0.3), (d + 0.3) * 17 * b * b * f, 0.3 + f * 0.22, 0.5 * thin);
  else if (k == 'mech') dots(g, x0, y0, x1, y1, 0.8 * b, (d + 0.3) * 9 * b * f, 0.68, 0.62 * thin);
  else if (k == 'hi') {
    const nx = 3.2 * b,
      ny = 9 * b;
    g.beginPath();
    g.moveTo(x0 - nx, y0 + ny);
    g.lineTo(x0 + nx, y0 - ny);
    g.lineTo(x1 + nx, y1 - ny);
    g.lineTo(x1 - nx, y1 + ny);
    g.closePath();
    g.fill();
    g.lineWidth = 2.5;
    g.stroke();
  } else if (k == 'brush') {
    const goal = (pr ? 2 + pr * 24 : clamp(17 - s.v * 13, 2, 17)) * b;
    s.w += (goal - s.w) * Math.min(1, d * 0.055 + 0.01);
    line(Math.max(1.2, s.w));
    if (s.v > 0.9 && !pr) {
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 0.8;
      for (let i = 0; i < 2; i++) {
        const o = Math.sin(i * 2.4 + 1) * s.w * 0.35;
        g.globalAlpha = 0.55;
        g.beginPath();
        g.moveTo(x0, y0 + o);
        g.lineTo(x1, y1 + o);
        g.stroke();
      }
      g.globalCompositeOperation = 'source-over';
    }
  } else if (k == 'metal') {
    line(4.2 * b);
    for (let i = 0; i < d * 0.9; i++) {
      g.fillStyle = Math.random() < 0.65 ? '#fff' : '#0005';
      g.globalAlpha = 0.85 * thin;
      const q = 2 * b;
      g.fillRect(rnd(x0, x1) + rnd(-q, q), rnd(y0, y1) + rnd(-q, q), 1.2, 1.2);
    }
  } else if (k == 'pastel') {
    line(9 * b);
    dots(g, x0, y0, x1, y1, 6.6 * b, (d + 0.3) * 9, 0.5, 0.9 * thin);
  }
  if (paper == 'thin' && ['gel', 'brush', 'mark', 'sign', 'nib'].includes(k)) {
    dots(g, x0, y0, x1, y1, (k == 'brush' ? s.w * 0.5 + 5 : 5) * b, (d + 0.3) * 16 * b, 0.5, 0.5);
    if (k == 'gel') dots(g, x0, y0, x1, y1, 2.6 * b, (d + 0.3) * 14 * b, 0.7, 0.6);
  }
  g.globalAlpha = 1;
}
function finish() {
  if (!st) return;
  const s = st,
    k = s.p.k;
  if (s.go > 0.5) {
    step(s.mx, s.my, s.px, s.py, 0.9);
    if (k == 'brush') {
      const dx = s.px - s.px0 || 0,
        dy = s.py - s.py0 || 0,
        l = Math.hypot(dx, dy);
      if (l > 1.5 && s.v > 0.25) {
        const T = Math.min(26, s.w * 1.5 + 6);
        let x = s.px,
          y = s.py,
          w = s.w;
        for (let i = 0; i < 14; i++) {
          const a = x + ((dx / l) * T) / 14,
            c = y + ((dy / l) * T) / 14;
          s.g.strokeStyle = s.h;
          s.g.lineWidth = Math.max(0.5, w * (1 - (i + 1) / 14));
          s.g.beginPath();
          s.g.moveTo(x, y);
          s.g.lineTo(a, c);
          s.g.stroke();
          x = a;
          y = c;
        }
      }
    }
    if (k == 'gel' && !s.bad) {
      const g = s.g;
      g.fillStyle = s.h;
      g.beginPath();
      g.arc(s.px, s.py, 1.9 * big, 0, 7);
      g.fill();
    }
  }
  if (s.hi) {
    const g = X[0];
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 0.5;
    g.globalCompositeOperation = 'multiply';
    g.drawImage(L[5], 0, 0);
    g.restore();
    X[5].clearRect(0, 0, PW, PH);
  }
  st = null;
}
function path(p, c, f, n, bad) {
  const a = f(0),
    o = big;
  big = 1;
  begin(P[p], c, a[0], a[1], bad);
  for (let i = 1; i <= n; i++) {
    const q = f(i / n);
    move(q[0], q[1], 0.5);
  }
  finish();
  big = o;
}
function sheet(old) {
  objs = [];
  PW = PH = 0;
  size();
  mine = false;
  if (!old) return;
  const w = PW,
    h = pad.clientHeight;
  path(0, '藍', (t) => [w - 62 + t * 30 * Math.cos(t * 26), 58 + t * 30 * Math.sin(t * 26)], 140);
  path(1, '桃紅', (t) => [24 + t * 110, h - 34 + 9 * Math.sin(t * 34)], 120);
  path(5, '檸檬', (t) => [24 + t * 100, 34], 20);
  path(9, '黑', (t) => [w - 150 + t * 120, h - 30 + 6 * Math.sin(t * 20)], 70, true);
  const g = X[1];
  g.font = '700 24px "LXGW WenKai TC","Noto Sans TC",cursive';
  g.fillStyle = '#1f3358';
  g.fillText('你好你好', 26, 43);
  g.font = '700 18px "LXGW WenKai TC","Noto Sans TC",cursive';
  g.fillStyle = '#d8232a';
  g.fillText('好想下班', w - 104, 116);
}
/* 膠帶、貼紙、修正帶：把底下的筆跡封進底層，新的筆跡會寫在上面 */
let objs = [],
  paper = 'grid',
  tp = null;
const tw = (k) => ({ washi: 22, clear: 22, cover: 14 })[k] * big;
function strip(g, o) {
  const l = Math.hypot(o.x1 - o.x, o.y1 - o.y),
    h = o.w / 2,
    n = 6;
  g.translate(o.x, o.y);
  g.rotate(Math.atan2(o.y1 - o.y, o.x1 - o.x));
  g.beginPath();
  g.moveTo(0, -h);
  g.lineTo(l, -h);
  const z = o.k == 'cover' || o.k == 'note' ? 0 : 2.6;
  for (let i = 1; i <= n; i++) g.lineTo(l + (i % 2 ? z : 0), -h + (o.w * i) / n);
  for (let i = n; i >= 0; i--) g.lineTo(i % 2 ? -z : 0, -h + (o.w * i) / n);
  g.closePath();
  return l;
}
function shape(g, o) {
  if (o.w) return strip(g, o);
  g.translate(o.x, o.y);
  g.rotate(o.a);
  g.beginPath();
  g.arc(0, 0, o.r, 0, 7);
  return 0;
}
function paint(g, o) {
  g.save();
  const l = shape(g, o),
    h = K[o.c],
    w = o.w;
  if (o.k == 'washi') {
    g.clip();
    g.fillStyle = h;
    g.globalAlpha = 0.93;
    g.fillRect(-4, -w, l + 8, 2 * w);
    g.fillStyle = '#fff';
    g.globalAlpha = 0.55;
    if (o.c == '紅格紋') {
      for (let i = 0; i < l; i += 12) g.fillRect(i, -w / 2, 5, w);
      g.fillRect(-4, -w * 0.32, l + 8, w * 0.2);
      g.fillRect(-4, w * 0.14, l + 8, w * 0.2);
    } else if (o.c == '綠點點') {
      for (let i = 4, j = 0; i < l; i += 8, j++) {
        g.beginPath();
        g.arc(i, j % 2 ? w * 0.22 : -w * 0.22, 2.5, 0, 7);
        g.fill();
      }
    } else
      for (let i = -w; i < l + w; i += 13) {
        g.beginPath();
        g.moveTo(i, w / 2);
        g.lineTo(i + 6, w / 2);
        g.lineTo(i + 6 + w * 0.6, -w / 2);
        g.lineTo(i + w * 0.6, -w / 2);
        g.fill();
      }
  } else if (o.k == 'clear') {
    g.globalAlpha = 0.3;
    g.fillStyle = '#9cc4f2';
    g.fill();
    g.globalAlpha = 0.7;
    g.strokeStyle = '#86a9d4';
    g.lineWidth = 0.8;
    g.stroke();
    g.globalAlpha = 0.75;
    g.fillStyle = '#fff';
    g.fillRect(4, -w * 0.32, Math.max(0, l - 8), w * 0.12);
  } else if (o.k == 'note') {
    g.shadowColor = '#0004';
    g.shadowBlur = 5 * R;
    g.shadowOffsetY = 2 * R;
    g.fillStyle = h;
    g.fill();
    g.shadowColor = '#0000';
    g.fillStyle = '#0000000d';
    g.fillRect(0, -w / 2, l, w * 0.16);
  } else if (o.k == 'cover') {
    g.fillStyle = '#fff';
    g.fill();
    g.strokeStyle = '#c3cbe0';
    g.lineWidth = 0.8;
    g.stroke();
  } else sticker(g, o, h);
  g.restore();
}
function sticker(g, o, h) {
  if (DR[o.c] && !['貓咪'].includes(o.c)) {
    const r = o.r * 0.94;
    g.shadowColor = '#0004';
    g.shadowBlur = 3 * R;
    g.shadowOffsetY = 1.5 * R;
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(0, 0, r, 0, 7);
    g.fill();
    g.shadowColor = '#0000';
    const q = face2({}, o.c, 3, { icon: 1 }),
      z = r * 1.95;
    g.drawImage(q, -z / 2, -z / 2, z, z);
    return;
  }
  const u = o.r / 26,
    B = new Path2D(
      o.c == '星星'
        ? star(0, 0, 21)
        : o.c == '貓咪'
          ? 'M-17 -18L-8 -11H8L17 -18V4Q15 18 0 18T-17 4z'
          : [0, 1, 2, 3, 4]
              .map((i) => {
                const x = 11 * Math.cos(i * 1.257 - 1.57),
                  y = 11 * Math.sin(i * 1.257 - 1.57);
                return `M${x + 9} ${y}a9 9 0 1 1-18 0a9 9 0 1 1 18 0z`;
              })
              .join(''),
    );
  g.scale(u, u);
  g.lineJoin = 'round';
  g.shadowColor = '#0004';
  g.shadowBlur = 3 * R;
  g.shadowOffsetY = 1.5 * R;
  g.strokeStyle = '#fff';
  g.lineWidth = 8;
  g.stroke(B);
  g.shadowColor = '#0000';
  g.fillStyle = h;
  g.fill(B);
  const E = (x, y, r, f) => {
    g.fillStyle = f;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  if (o.c == '小花') E(0, 0, 7, '#ffd84a');
  else {
    E(-5, 0, 1.9, '#33405a');
    E(5, 0, 1.9, '#33405a');
    g.strokeStyle = '#33405a';
    g.lineWidth = 1.6;
    g.lineCap = 'round';
    g.beginPath();
    if (o.c == '貓咪') g.arc(-2.5, 5, 2.5, 0, 3.14), g.moveTo(5, 5), g.arc(2.5, 5, 2.5, 0, 3.14);
    else g.arc(0, 3, 3.6, 0.2, 2.94);
    g.stroke();
  }
}
function box(o) {
  const m = (o.w || 0) / 2 + o.r + 5 || o.w / 2 + 16,
    p = o.r ? o.r + 5 : m,
    q = (a, b, M) => {
      const lo = Math.max(0, Math.floor((Math.min(a, b) - p) * R)),
        hi = Math.min(M, Math.ceil((Math.max(a, b) + p) * R));
      return [lo, Math.max(1, hi - lo)];
    },
    [x, w] = q(o.x, o.x1 ?? o.x, L[8].width),
    [y, h] = q(o.y, o.y1 ?? o.y, L[8].height);
  return [x, y, w, h];
}
const raw = (g, f) => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  f();
  g.setTransform(R, 0, 0, R, 0, 0);
};
const clipped = (g, o, f) => {
  g.save();
  shape(g, o);
  g.clip();
  raw(g, f);
  g.restore();
};
function place(o) {
  const [x, y, w, h] = (o.b = box(o));
  o.s = N.map((i) => {
    const t = document.createElement('canvas');
    t.width = w;
    t.height = h;
    t.getContext('2d').drawImage(L[i], x, y, w, h, 0, 0, w, h);
    return t;
  });
  const dark = pad.classList.contains('dark'),
    g = X[8];
  clipped(g, o, () => {
    for (const i of Z.slice(1)) {
      g.globalAlpha = dark && i != 4 && i != 7 ? 0.16 : 1;
      g.globalCompositeOperation = i ? 'source-over' : 'multiply';
      g.drawImage(o.s[i], x, y);
    }
  });
  for (const i of Z.slice(1)) clipped(X[i], o, () => X[i].clearRect(x, y, w, h));
  paint(g, o);
  objs.push(o);
}
const say = (t) => ($('desc').textContent = t);
function peel(x, y) {
  for (let j = objs.length - 1; j >= 0; j--) {
    const o = objs[j];
    let d;
    if (o.w) {
      const dx = o.x1 - o.x,
        dy = o.y1 - o.y,
        t = clamp(((x - o.x) * dx + (y - o.y) * dy) / (dx * dx + dy * dy), 0, 1);
      d = Math.hypot(x - o.x - dx * t, y - o.y - dy * t) - o.w / 2;
    } else d = Math.hypot(x - o.x, y - o.y) - o.r;
    if (d > 8) continue;
    if (o.k == 'cover') return say('修正帶黏死了，撕不起來。');
    const [bx, by, w, h] = o.b,
      ll = Math.hypot(o.x1 - o.x, o.y1 - o.y) || 1,
      ux = ((o.x1 - o.x) / ll) * 2,
      uy = ((o.y1 - o.y) / ll) * 2,
      wide = o.w && {
        ...o,
        w: o.w + (o.k == 'note' ? 26 : 3),
        x: o.x - ux * (o.k == 'note' ? 6 : 1),
        y: o.y - uy * (o.k == 'note' ? 6 : 1),
        x1: o.x1 + ux * (o.k == 'note' ? 6 : 1),
        y1: o.y1 + uy * (o.k == 'note' ? 6 : 1),
      };
    for (const i of [8, ...Z.slice(1)]) {
      const g = X[i],
        p = () => {
          g.clearRect(bx, by, w, h);
          g.drawImage(o.s[i], bx, by);
        };
      if (o.w) clipped(g, wide, p);
      else raw(g, p);
    }
    objs.splice(j, 1);
    if (o.k == 'washi' || o.k == 'note') return say('輕輕一撕就起來，紙好好的。');
    for (let n = 0; n < (o.w ? Math.ceil(Math.hypot(o.x1 - o.x, o.y1 - o.y) / 16) : 5); n++) {
      const t = Math.random(),
        q = o.w ? o.w * 0.3 : o.r * 0.5,
        a = (o.w ? o.x + (o.x1 - o.x) * t : o.x) + rnd(-q, q),
        c = (o.w ? o.y + (o.y1 - o.y) * t : o.y) + rnd(-q, q),
        z = rnd(4, 8) * big,
        pts = [...Array(9)].map((_, i) => {
          const e = i * 0.698,
            u = z * rnd(0.6, 1.3);
          return [a + Math.cos(e) * u, c + Math.sin(e) * u];
        }),
        pa = (g) => {
          g.beginPath();
          pts.forEach((v) => g.lineTo(...v));
          g.closePath();
        };
      for (const i of Z.slice(1)) {
        const g = X[i];
        g.save();
        pa(g);
        g.clip();
        g.clearRect(a - 20, c - 20, 40, 40);
        g.restore();
      }
      const g = X[8];
      pa(g);
      g.fillStyle = '#e9e4da';
      g.fill();
      g.strokeStyle = '#c4bba9';
      g.lineWidth = 1;
      g.stroke();
    }
    return say(o.k == 'clear' ? '嘶——紙被撕破了，字也跟著走了。' : '貼紙背面黏了一層紙，留下痕跡。');
  }
  say('這裡沒有東西可以撕。');
}
function ink(p, x, y, c, bad, a) {
  const z = big * S.z,
    t = face2(p, c, z * R, { bad }),
    h = 42 * z,
    g = X[2];
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.globalAlpha = rnd(0.86, 1);
  g.drawImage(t, -h, -h, 2 * h, 2 * h);
  g.restore();
}
function stamp(x, y, p, c, bad) {
  ink(p, x, y, c, bad, p.office ? rnd(-0.3, -0.1) : rnd(-0.14, 0.14));
  $('hit').style.transform = `translate(${x}px,${y}px)`;
  $('hit').innerHTML = art(p, c);
  const im = $('hit').querySelector('.ic');
  if (im) im.remove();
  try {
    navigator.vibrate?.(18);
  } catch {}
}
/* 滾輪：每走一格蓋一個 */
let ro2 = null;
function roll(x, y) {
  const o = ro2,
    gap = 21 * big * S.z;
  for (;;) {
    const dx = x - o.x,
      dy = y - o.y,
      d = Math.hypot(dx, dy);
    if (d < gap) return;
    const a = Math.atan2(dy, dx);
    if (o.first) {
      ink(o.p, o.x, o.y, o.c, o.bad, a);
      o.first = 0;
    }
    o.x += (dx / d) * gap;
    o.y += (dy / d) * gap;
    ink(o.p, o.x, o.y, o.c, o.bad, a);
    if (++o.n % 2) tick(0.25);
  }
}
function setPaper(k, c) {
  paper = k;
  pad.dataset.p = k == 'thin' ? k + c : k;
  pad.classList.toggle('dark', k == 'black');
  $('card').setAttribute('aria-pressed', k == 'black');
}

/* 滴水：只有怕水的墨會化開 */
function drop(x, y) {
  const r = 26;
  for (const i of [0, 6, 7]) {
    const g = X[i],
      t = document.createElement('canvas'),
      D = 2 * r * R;
    t.width = t.height = D;
    t.getContext('2d').drawImage(L[i], (x - r) * R, (y - r) * R, D, D, 0, 0, D, D);
    g.save();
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.clip();
    g.globalCompositeOperation = 'destination-out';
    g.globalAlpha = 0.6;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 0.13;
    for (let j = 0; j < 26; j++) {
      const a = j * 2.4,
        d = j * 0.55;
      g.drawImage(t, x - r + Math.cos(a) * d, y - r + Math.sin(a) * d, 2 * r, 2 * r);
    }
    g.restore();
  }
  const g = X[1];
  g.save();
  g.fillStyle = '#4f9bff';
  g.globalAlpha = 0.1;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
  g.globalAlpha = 0.35;
  g.strokeStyle = '#4f9bff';
  g.lineWidth = 1;
  g.stroke();
  if (paper != 'thick') {
    g.strokeStyle = '#5b6684';
    g.globalAlpha = paper == 'thin' ? 0.5 : 0.22;
    for (let i = 0; i < (paper == 'thin' ? 5 : 3); i++) {
      const o = rnd(-14, 14);
      g.beginPath();
      g.moveTo(x - 20, y + o);
      g.quadraticCurveTo(x + rnd(-8, 8), y + o + rnd(-12, 12), x + 20, y + o + rnd(-5, 5));
      g.stroke();
    }
  }
  g.restore();
}

/* 聲音 */
let ac, ng, nf;
function audio() {
  if (ac || !sndOn) return;
  try {
    ac = new (window.AudioContext || webkitAudioContext)();
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource();
    n.buffer = b;
    n.loop = true;
    nf = ac.createBiquadFilter();
    nf.type = 'bandpass';
    ng = ac.createGain();
    ng.gain.value = 0;
    n.connect(nf).connect(ng).connect(ac.destination);
    n.start();
  } catch {
    ac = null;
  }
}
const F = {
  pencil: [2600, 0.16],
  mech: [4200, 0.12],
  ball: [3400, 0.07],
  gel: [1800, 0.04],
  fine: [5200, 0.09],
  hi: [1000, 0.09],
  brush: [700, 0.06],
  metal: [2200, 0.06],
  pastel: [1200, 0.08],
  skip: [3900, 0.15],
};
function hiss(v) {
  if (!ac || !sndOn) return;
  const f = (tool == 'pen' && F[P[wp].k]) || [600, 0.08];
  nf.frequency.value = f[0];
  ng.gain.setTargetAtTime(Math.min(1, v) * f[1], ac.currentTime, 0.03);
}
function tick(v = 1) {
  if (!ac || !sndOn) return;
  const o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime;
  o.frequency.setValueAtTime(220, t);
  o.frequency.exponentialRampToValueAtTime(70, t + 0.08);
  g.gain.setValueAtTime(0.3 * v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + 0.1);
}
function ding() {
  if (!ac || !sndOn) return;
  [1320, 1760].forEach((f, i) => {
    const o = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime + i * 0.12;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + 0.5);
  });
}

let id = null,
  lx,
  ly,
  lt,
  still;
let lift = false;
const pos = (e) => {
  const r = pad.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top - (lift && e.pointerType == 'touch' && tool == 'pen' ? 52 : 0)];
};
const hold = (x, y) => {
  $('hold').style.cssText = `display:block;transform:translate(${x}px,${y}px)`;
};
function rub(x, y) {
  const g = X[2],
    r = 15,
    D = 2 * r;
  g.save();
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.clip();
  g.globalAlpha = 0.5;
  const sx = Math.max(0, lx - r),
    sy = Math.max(0, ly - r),
    sw = Math.min(D, PW - sx),
    sh = Math.min(D, PH - sy);
  if (sw > 0 && sh > 0) g.drawImage(L[2], sx * R, sy * R, sw * R, sh * R, x - r + (sx - lx + r), y - r + (sy - ly + r), sw, sh);
  g.restore();
}
function era(x, y) {
  const g = X[3];
  g.save();
  g.globalCompositeOperation = 'destination-out';
  g.lineWidth = 24;
  g.beginPath();
  g.moveTo(lx, ly);
  g.lineTo(x + 0.1, y);
  g.stroke();
  g.restore();
}
const blob = () => {
  if (st?.p.k == 'gel' && id != null) {
    if (st.bad || st.p.l == 4) return;
    st.r = Math.min(6 * big, (st.r || 1.6 * big) + 0.12);
    const g = st.g;
    g.fillStyle = st.h;
    g.beginPath();
    g.arc(st.px, st.py, st.r, 0, 7);
    g.fill();
  }
};
pad.addEventListener('pointerdown', (e) => {
  if (id != null || e.button) return;
  e.preventDefault();
  audio();
  ac?.resume();
  id = e.pointerId;
  try {
    pad.setPointerCapture(id);
  } catch {}
  if (e.pointerType != 'mouse') {
    big = e.pointerType == 'touch' ? 1.35 : 1.1;
    $('lift').hidden = e.pointerType != 'touch';
  } else big = 1;
  [lx, ly] = pos(e);
  lt = e.timeStamp;
  hold(lx, ly);
  if (tool == 'pen' && P[wp].t) {
    mine = true;
    const k = P[wp].k,
      c = P[wp].c[wc];
    if (k == 'stick') place({ k, c, x: lx, y: ly, r: 26 * big, a: rnd(-0.25, 0.25) });
    else if (P[wp].roll) ro2 = { p: P[wp], c, x: lx, y: ly, first: 1, n: 0, bad: isBad({ p: wp, c: wc }) };
    else if (k == 'stamp') stamp(lx, ly, P[wp], c, isBad({ p: wp, c: wc }));
    else if (k == 'note') {
      const e = 34 * big,
        a = rnd(-0.07, 0.07);
      place({ k, c, x: lx - e * Math.cos(a), y: ly - e * Math.sin(a), x1: lx + e * Math.cos(a), y1: ly + e * Math.sin(a), w: 2 * e });
    } else tp = { k, c, x: lx, y: ly, x1: lx + 1, y1: ly, w: tw(k) };
    if (!tp && !ro2) tick();
  } else if (tool == 'pen') {
    mine = true;
    begin(P[wp], P[wp].c[wc], lx, ly, isBad({ p: wp, c: wc }));
    still = setInterval(() => {
      if (performance.now() - lt > 90) {
        blob();
        hiss(0);
      }
    }, 40);
  } else if (tool == 'era') era(lx, ly);
  else if (tool == 'wat') drop(lx, ly);
  else if (tool == 'peel') peel(lx, ly);
});
pad.addEventListener('pointermove', (e) => {
  const q = pos(e);
  hold(...q);
  if (e.pointerId !== id) return;
  const ev = e.getCoalescedEvents?.() || [];
  for (const c of ev.length ? ev : [e]) {
    const [x, y] = pos(c),
      d = Math.hypot(x - lx, y - ly),
      v = d / Math.max(1, c.timeStamp - lt);
    if (!d) continue;
    if (ro2) {
      roll(x, y);
      lx = x;
      ly = y;
      lt = c.timeStamp;
      continue;
    }
    if (tp) {
      tp.x1 = x;
      tp.y1 = y;
      L[5].className = '';
      X[5].clearRect(0, 0, PW, PH);
      paint(X[5], tp);
      lx = x;
      ly = y;
      lt = c.timeStamp;
      hiss(v + 0.25);
      continue;
    }
    if (tool == 'wat' || tool == 'peel' || (tool == 'pen' && !st)) continue;
    if (st) {
      st.r = 0;
      move(x, y, v, c.pointerType == 'pen' ? c.pressure : 0);
    } else if (tool == 'rub') {
      const n = Math.max(1, Math.ceil(d / 5)),
        ox = lx,
        oy = ly;
      for (let i = 1; i <= n; i++) {
        const a = ox + ((x - ox) * i) / n,
          b = oy + ((y - oy) * i) / n;
        rub(a, b);
        lx = a;
        ly = b;
      }
    } else era(x, y);
    lx = x;
    ly = y;
    lt = c.timeStamp;
    hiss(v + 0.25);
  }
});
const up = (e) => {
  if (e.pointerId !== id) return;
  id = null;
  clearInterval(still);
  if (ro2) {
    if (ro2.first) say('按住，再往旁邊滾過去。');
    ro2 = null;
  }
  if (tp) {
    X[5].clearRect(0, 0, PW, PH);
    if (Math.hypot(tp.x1 - tp.x, tp.y1 - tp.y) > 12) place(tp);
    else say('按住拖一段，才貼得出來。');
    tp = null;
  }
  finish();
  hiss(0);
  if (e.pointerType != 'mouse') $('hold').style.display = 'none';
};
pad.addEventListener('pointerup', up);
pad.addEventListener('pointercancel', up);
pad.addEventListener('pointerleave', () => {
  if (id == null) $('hold').style.display = 'none';
});

/* 操作 */
const use = () => {
  if (P[pen].k == 'g') return;
  if (P[pen].t == 2) setPaper(P[pen].k, ci);
  else {
    wp = pen;
    wc = ci;
  }
};
$('tabs').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    tab = +b.dataset.t;
    rack();
  }
};
$('rack').onclick = (e) => {
  const b = e.target.closest('[data-i]');
  if (!b) return;
  const i = +b.dataset.i;
  $('shelf').classList.remove('open');
  if (!shop || !shop.find(i, 0)) {
    grab(i, 0);
  }
};
$('cols').onclick = (e) => {
  const b = e.target.closest('[data-c]');
  if (!b) return;
  ci = +b.dataset.c;
  tool = 'pen';
  use();
  info();
  recent();
  $('cols').children[ci].focus();
};
for (const t of ['pen', 'rub', 'era', 'wat', 'peel'])
  $('t-' + t).onclick = () => {
    tool = t;
    info();
  };
$('card').onclick = () => {
  const d = pad.classList.toggle('dark');
  $('card').setAttribute('aria-pressed', d);
};
$('new').onclick = () => sheet();
$('lift').onclick = () => {
  lift = !lift;
  $('lift').setAttribute('aria-pressed', lift);
};
$('full').onclick = () => {
  $('desk').classList.remove('open');
  if (shop) hand();
  else $('shelf').classList.add('open');
};
$('recent').onclick = (e) => {
  const b = e.target.closest('[data-i]');
  if (b) {
    pen = +b.dataset.i;
    ci = 0;
    tool = 'pen';
    use();
    info();
    recent();
  }
};
$('sv2').onclick = (e) => {
  const b = e.target.closest('[data-c]');
  if (b) {
    ci = +b.dataset.c;
    if (!shop?.find(pen, ci)) hand();
  }
};
$('try').onclick = desk;
$('sadd').onclick = () => {
  if (putIn()) {
    const b = $('sadd');
    b.textContent = '放好了';
    setTimeout(() => (b.textContent = '放進籃子'), 900);
  } else $('sd').textContent = '籃子滿了，先放回去幾樣。';
};
$('sx').onclick = () => {
  $('sheet').classList.remove('open');
  shop?.clear();
};
$('cat').onclick = () => {
  tab = P[pen].z;
  rack();
  $('shelf').classList.add('open');
};
$('cx').onclick = () => $('shelf').classList.remove('open');
$('cs').onclick = () => {
  kase();
  $('case').classList.add('open');
};
$('kx').onclick = () => $('case').classList.remove('open');
$('say').onclick = $('face').onclick = () => $('who').classList.toggle('min');
$('zones').onclick = (e) => {
  const b = e.target.closest('[data-z]');
  if (b && shop) {
    $('tip').hidden = true;
    tuck();
    shop.goZone(+b.dataset.z);
  }
};
addEventListener('keydown', (e) => {
  if (e.key == 'Escape') {
    for (const i of ['desk', 'shelf', 'case']) $(i).classList.remove('open');
  }
});
if (matchMedia('(pointer:coarse)').matches) $('lift').hidden = false;
$('add').onclick = () => {
  say(putIn() ? '放進籃子了。' : '籃子滿了，先放回去幾樣。');
};
$('szs').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    S.z = +b.dataset.z;
    save();
    info();
  }
};
$('nmi').oninput = (e) => {
  S.nm = [...e.target.value].slice(0, 4).join('');
  tool = 'pen';
  save();
  if (!e.isComposing) rack();
};
$('nmi').addEventListener('compositionend', () => rack());
$('nmi').onblur = () => {
  $('nmi').value = S.nm;
  rack();
};
$('swap').onclick = () => {
  const k = pen + '-' + ci,
    bad = S.bad.includes(k),
    again = bad && P[pen].k == 'skip' && Math.random() < 0.3;
  if (!again) S.bad = S.bad.filter((x) => x != k);
  tool = 'pen';
  info();
  $('desc').textContent = bad ? '老闆娘：「歹勢，這個新的給你試。」' : '老闆娘：「剛剛那個好好的啊，好啦，換給你。」';
};
$('items').onclick = (e) => {
  const b = e.target.closest('[data-n]');
  if (b) {
    S.b.splice(+b.dataset.n, 1);
    basket();
  }
};
$('snd').onclick = () => {
  sndOn = !sndOn;
  $('snd').textContent = sndOn ? '有聲' : '靜音';
  $('snd').setAttribute('aria-pressed', sndOn);
};
$('free').onclick = () => {
  S.free = !S.free;
  S.b = [];
  S.again = false;
  if (S.free) S.bad = [];
  else deal();
  mission();
  basket();
};

/* 櫃檯 */
const D = $('dlg');
const top_ = (h, t, mood) => `<div class="top"><div>${face(h, mood)}</div><p>${t}</p></div>`;
$('pay').onclick = () => {
  $('desk').classList.remove('open');
  $('sheet').classList.remove('open');
  audio();
  shop.goCounter(checkout);
};
const checkout = () => {
  if (D.open) return;
  if (!S.b.length) {
    $('tip').hidden = false;
    $('tip').textContent = '老闆娘：「籃子空空的，再去逛逛。」';
    return;
  }
  const m = cur(),
    t = tot(),
    lack = t - m.m;
  D.innerHTML =
    top_(
      BOSS,
      lack > 0 ? `一共 ${t} 元。欸，你還差 ${lack} 元喔，要不要放回去一樣？` : `一共 ${t} 元，收你 ${m.m} 元。都試寫過了齁？`,
      lack > 0 ? 'sad' : '',
    ) +
    `<div class="in"><ul>${S.b.map((i) => `<li><span class="dot" style="background:${hex(i)}"></span><span>${P[i.p].n}（${P[i.p].c[i.c]}）</span><b>${P[i.p].p} 元</b></li>`).join('')}</ul><div class="tot"><span>總計</span><span>${t} 元</span></div><div class="row"><button class="lite" id="bk">再逛一下</button>${lack > 0 ? '' : '<button class="go" id="ok">付錢</button>'}</div></div>`;
  D.showModal();
  $('bk').onclick = () => D.close();
  if (lack <= 0) $('ok').onclick = done;
};
let settled = false;
const saveImage = (blob, filename) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
async function done() {
  const m = cur(),
    b = S.b,
    t = tot(),
    res = m.q.map((q) => ({ t: q[0], ok: !!q[1](b), no: q[2] })),
    good = res.filter((r) => r.ok).length,
    all = good == res.length;
  if (S.free) own.push(...b);
  else if (all) {
    own.push(b[0]);
    if (!S.again) best = Math.max(best, ++run);
  } else run = 0;
  own = own.slice(-40);
  settled = true;
  ding();
  save();
  kase();
  const word = S.free
    ? '今天買得很開心。'
    : all
      ? S.again
        ? '這次對了，謝謝你！'
        : '太神了，就是我要的！'
      : good * 2 >= res.length
        ? '嗯…算有幫上一半的忙。'
        : '呃，謝謝你的心意…';
  D.innerHTML = `<div class="in"><div id="slip"><canvas id="rc" width="580" role="img" aria-label="收據，總計 ${t} 元，找零 ${m.m - t} 元"></canvas></div><div class="fb"><p style="margin:0 0 6px;font-size:19px;font-weight:900">${S.free ? '' : m.n.split('，')[0] + '：'}${word}</p><ul>${res.map((r) => `<li class="${r.ok ? '' : 'no'}"><strong>${r.ok ? '做到了' : '沒做到'}</strong><span>${r.ok ? r.t : r.no}</span></li>`).join('')}</ul>${all && !S.free ? `<p style="margin:0 0 12px">老闆娘送你同款的${P[b[0].p].n}，已經放進鉛筆盒。${S.again ? '' : `連續滿意 ${run} 位，最高紀錄 ${best} 位。`}</p>` : ''}</div><div class="row"><button class="lite" id="sv">存收據圖片</button>${all ? '' : '<button class="lite" id="re">重新挑</button>'}<button class="go" id="nx">${S.free ? '繼續逛' : '下一位客人'}</button></div></div>`;
  $('nx').onclick = () => D.close();
  if ($('re'))
    $('re').onclick = () => {
      settled = false;
      S.again = true;
      mission();
      D.close();
    };
  $('sv').onclick = () =>
    $('rc').toBlob((f) => {
      saveImage(f, SHOP.name + ' 收據.png');
      $('sv').textContent = '存好了';
    });
  receipt(m, b.slice(), t, word);
}
D.addEventListener('close', () => {
  if (!settled) return;
  settled = false;
  if (!S.free) {
    seen.push(S.m);
    let q = M.map((_, i) => i).filter((i) => !seen.includes(i));
    if (!q.length) {
      seen = [S.m];
      q = M.map((_, i) => i).filter((i) => i != S.m);
    }
    S.m = q[Math.floor(Math.random() * q.length)];
    S.again = false;
    deal();
  }
  S.b = [];
  save();
  mission();
  basket();
  sheet();
  shop?.goDoor();
});
function receipt(m, b, t, word) {
  const c = $('rc'),
    W = 580,
    sc = Math.min(500 / PW, 460 / PH),
    dw = PW * sc,
    ph = Math.round(PH * sc),
    H = 330 + b.length * 42 + ph + (m.m >= 0 ? 130 : 0);
  c.height = H;
  const g = c.getContext('2d'),
    f = (s, w = 400) => (g.font = `${w} ${s}px "Noto Sans TC","Microsoft JhengHei",sans-serif`),
    now = new Date();
  g.fillStyle = '#fff';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#33405a';
  g.textAlign = 'center';
  f(44, 900);
  g.fillText(SHOP.name, W / 2, 70);
  f(22);
  g.fillText(`${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()} ${now.toTimeString().slice(0, 5)}　遊戲收據`, W / 2, 106);
  let y = 150;
  const rule = () => {
      g.setLineDash([8, 6]);
      g.strokeStyle = '#33405a';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(40, y);
      g.lineTo(W - 40, y);
      g.stroke();
      g.setLineDash([]);
      y += 40;
    },
    r = (a, z) => {
      g.textAlign = 'left';
      g.fillText(a, 40, y);
      g.textAlign = 'right';
      g.fillText(z, W - 40, y);
      y += 42;
    };
  y = 130;
  rule();
  f(26);
  b.forEach((i) => r(`${P[i.p].n}（${P[i.p].c[i.c]}）`, P[i.p].p));
  y -= 16;
  rule();
  f(32, 900);
  r('總計', t + ' 元');
  f(24);
  r(`收 ${m.m} 元`, `找 ${m.m - t} 元`);
  y -= 10;
  const dark = pad.classList.contains('dark');
  g.save();
  g.translate(40, y);
  g.fillStyle = dark ? '#191a22' : { thin0: '#fff3a6', thin1: '#ffdbe5' }[pad.dataset.p] || '#fff';
  g.fillRect(0, 0, 500, ph);
  Z.forEach((i) => {
    g.globalAlpha = dark && ![4, 7, 8].includes(i) ? 0.16 : 1;
    g.globalCompositeOperation = i ? 'source-over' : 'multiply';
    g.drawImage(L[i], (500 - dw) / 2, 0, dw, ph);
  });
  g.restore();
  g.strokeStyle = '#33405a';
  g.lineWidth = 3;
  g.strokeRect(40, y, 500, ph);
  y += ph + 34;
  g.textAlign = 'center';
  f(22);
  g.fillText(mine ? '↑ 今日試寫' : '↑ 這位客人一筆都沒試', W / 2, y);
  y += 48;
  g.font = '700 30px "LXGW WenKai TC","Noto Sans TC",cursive';
  g.fillText(word, W / 2, y);
}

/* 開店 */
function start(d) {
  if (d && d.b) {
    S = {
      m: (d.m | 0) % M.length,
      b: d.b.filter((i) => P[i.p]?.c[i.c]),
      free: !!d.free,
      bad: Array.isArray(d.bad) ? d.bad : [],
      cash: d.cash | 0,
      again: !!d.again,
      nm: typeof d.nm == 'string' ? d.nm.slice(0, 4) : S.nm,
      z: +d.z || S.z,
    };
  }
  if (!S.free && !S.cash) deal();
  mission();
  rack();
  info();
  basket();
  kase();
  sheet(true);
  const ro = new ResizeObserver(() => size());
  ro.observe(pad);
  document.fonts
    ?.load('700 24px "LXGW WenKai TC"', '你好想下班')
    .then(() => {
      for (const k in icons) delete icons[k];
      rack();
      if ($('desk').classList.contains('open')) recent();
      if (!mine && !pad.dataset.f) {
        pad.dataset.f = 1;
        sheet(true);
      }
    })
    .catch(() => {});
}
const person = (h) =>
  `<svg viewBox="0 -6 120 265" aria-hidden="true" stroke="#33405a" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round">${figure(h)}</svg>`;
$('zones').innerHTML = ZN.map(
  (n, i) =>
    `<button data-z="${i}" style="--c:${['#c3d8e3', '#ecccbf', '#c9dcc8', '#efdcab', '#e9cdd0', '#d2d0e4', '#d6dfb9', '#e2cedd'][i]}">${n}</button>`,
).join('');
const TIP = '左右滑動逛貨架，點商品拿起來看';
shop = window.Mart({
  lift: dilute,
  P,
  K,
  ZN,
  art,
  person,
  boss: BOSS,
  host: $('mart'),
  onPick: grab,
  onClear: () => $('sheet').classList.remove('open'),
  onMove: () => {
    $('tip').hidden = true;
  },
  onCounter: () => checkout(),
  onDesk: desk,
  onCustomer: () => $('who').classList.toggle('min'),
  onZone: (z) => {
    document.querySelectorAll('#zones button').forEach((b) => {
      const on = +b.dataset.z == z;
      if (on && b.getAttribute('aria-pressed') != 'true')
        $('zones').scrollTo({ left: b.offsetLeft - $('zones').clientWidth / 2 + b.offsetWidth / 2 });
      b.setAttribute('aria-pressed', on);
    });
    if (z >= 0) {
      $('who').classList.add('min');
      $('tip').hidden = true;
    }
  },
});
$('tip').textContent = TIP;
setTimeout(() => {
  $('tip').hidden = true;
}, 9000);
$('pv').onclick = () => shop.step(-1);
$('nxz').onclick = () => shop.step(1);
addEventListener('keydown', (e) => {
  if (D.open || /INPUT/.test(e.target.tagName) || ['desk', 'shelf', 'case'].some((i) => $(i).classList.contains('open'))) return;
  if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') {
    shop.step(e.key == 'ArrowRight' ? 1 : -1);
    e.preventDefault();
  }
});
start();
