const reading={
  bgm:'frost',
  title:'雪夜书房',mascot:'claude',start:'2026-12-18',
  days:[
    {title:'先挑一本书',text:'把书架搬到壁灯下面，书脊上的烫金全都亮了。',at:[44,88]},
    {title:'给窗边留个座',text:'挑了张能窝进去的沙发。',at:[55,90]},
    {title:'今晚读到哪儿',text:'可可在小桌上。翻翻书架，里面夹了张纸条。',at:[65,94]}
  ],
  items:[
    {asset:'shelf',x:59,y:69,w:24,day:1,note:'最顺手的那一格留给你。',gift:{day:3,title:'一张书签',text:'愿你每晚都能留一点只属于自己的时间。'}},
    {asset:'fire',x:84,y:73,w:27,day:1},
    {asset:'rug',x:42,y:96,w:55,h:25,day:2,z:0},
    {asset:'sofa',x:21,y:78,w:37,day:2},
    {asset:'table',x:39,y:88,w:15,day:3,note:'加了两颗棉花糖。'},
    {asset:'globe',x:58,y:24,w:6,day:3}
  ]
};
const pine={
  bgm:'bells',
  title:'松针与铃铛',mascot:'gemini',start:'2026-12-18',
  days:[
    {title:'窗边的树',text:'今晚从山里搬来一棵树。',at:[48,89]},
    {title:'一颗星',text:'站远一点，星尖刚好挨着横梁。',at:[53,92]},
    {title:'圣诞早晨',text:'请拆开树下的礼物。',at:[63,93]}
  ],
  items:[
    {asset:'rug',x:52,y:97,w:68,h:27,day:1,z:0},
    {asset:'fir',x:35,y:79,w:33,day:1,note:'叶子上还有一点松香。'},
    {asset:'star',x:35,y:18,w:6,day:2},
    {asset:'fire',x:76,y:74,w:31,day:1},
    {asset:'socks',x:68,y:55,w:10,z:390,day:2},
    {asset:'dog',x:82,y:91,w:16,day:2,note:'嘘，睡着了。'},
    {asset:'gifts',x:38,y:92,w:19,day:3,gift:{day:3,title:'山里的第一场雪',text:'我数到第一百片的时候，你就来了。'}}
  ]
};
const music={
  bgm:'midnight',
  title:'听雪唱片室',mascot:'gpt',start:'2026-12-18',
  days:[
    {title:'试音',text:'唱机摆在窗边。落针前留三秒，听听外面的雪。',at:[43,90]},
    {title:'多了一位听众',text:'才弹了四个和弦，第一排已经有人睡着了。',at:[59,92]},
    {title:'唱片的 B 面',text:'今晚最后一首歌留给你。唱机旁边的信封，拆开看看？',at:[46,94]}
  ],
  items:[
    {asset:'rug',x:51,y:97,w:72,h:30,day:1,z:0},
    {asset:'vinyl',x:16,y:73,w:17,day:1,note:'从靠左的格子抽一张吧，那里全是慢歌。'},
    {asset:'lamp',x:33,y:70,w:12,day:1},
    {asset:'chair',x:38,y:79,w:21,day:1},
    {asset:'piano',x:71,y:73,w:32,day:2},
    {asset:'guitar',x:89,y:79,w:10,day:2},
    {asset:'cat',x:70,y:91,w:16,day:2,note:'呼噜声倒是很合拍。'},
    {asset:'wreath',x:61,y:31,w:14,day:3},
    {asset:'moon',x:42,y:38,w:8,day:3},
    {asset:'letter',x:21,y:83,w:10,day:3,gift:{day:3,title:'双人演出票',text:'座位：窗边，靠在一起。\n开场：你把耳机分给我的那一刻。'}}
  ]
};
window.examples=[reading,pine,music];

// Keep the original three sample IDs stable for existing links.
reading.background='paris.webp';
music.background='loft.webp';
for(const sample of [reading,music]){
 for(const item of sample.items){
  if(item.y>=67&&item.y<80)item.y=Math.max(item.y,sample===reading?78:76);
 }
}
reading.items.find(i=>i.asset==='globe').y=31;
const northern={
 title:'极光玻璃屋',background:'aurora.webp',mascot:'deepseek',bgm:'frost',start:'2026-12-18',
 days:[
  {title:'把天花板留给夜空',text:'窗前留了好大一片空地，方便你躺下来看天。',at:[46,87]},
  {title:'往北一点',text:'调好了镜头。试试点一下望远镜。',at:[58,86]},
  {title:'湖上来信',text:'有一份小东西落在了地毯上，系着金丝带。',at:[41,92]}
 ],
 items:[
  {asset:'rug',x:50,y:97,w:65,h:24,z:0,day:1},
  {asset:'chair',x:25,y:80,w:19,day:1,note:'把椅背往后放一点，就能看见屋顶的星星。'},
  {asset:'telescope',x:71,y:78,w:17,day:2,note:'第一颗星星刚好落在了湖里。'},
  {asset:'lantern',x:16,y:87,w:7,day:2},
  {asset:'bear',x:32,y:91,w:10,day:3,note:'小熊也来等极光。'},
  {asset:'parcel',x:55,y:89,w:11,day:3,gift:{day:3,title:'一张极光明信片',text:'湖水结了冰，天上的绿丝带还在游。寄给今晚和我一起抬头的人。'}}
 ]
};
const garden={
 title:'京都雪庭',background:'kyoto.webp',mascot:'grok',bgm:'midnight',start:'2026-12-18',
 days:[
  {title:'初雪落在石灯上',text:'推开半扇纸门，庭院里就多了一幅画。',at:[54,90]},
  {title:'午睡的客人',text:'猫在门口挑了一个最暖的位置。',at:[68,92]},
  {title:'纸门边的冬天',text:'我想把这座庭院缩小，装进一个玻璃球送给你。',at:[48,90]}
 ],
 items:[
  {asset:'lantern',x:50,y:79,w:6,day:1},
  {asset:'easel',x:75,y:80,w:19,day:1,note:'画里还缺几笔雪，等风停了再补。'},
  {asset:'cat',x:28,y:90,w:17,day:2,note:'听，呼噜声比落雪响一点。'},
  {asset:'poinsettia',x:89,y:87,w:11,day:2},
  {asset:'globe',x:60,y:91,w:10,day:3,gift:{day:3,title:'掌心的雪庭',text:'摇一摇，石灯笼又戴上了一顶白帽子。'}}
 ]
};
pine.items.find(i=>i.asset==='star').z=405;
window.examples.push(northern,garden);
window.roomTypes=['巴黎公寓','雪山木屋','纽约阁楼','极光玻璃屋','京都雪庭'];
