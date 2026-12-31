// 一页电台：一根指针、一个旋钮，调到哪儿听到哪儿。
// 频率是为了好调摆在刻度上的位置，不一定是各台真实的 FM 频率（很多是网络流）。
const STATIONS=[
 {f:93.0,n:'北京文艺',s:'北京广播电视台 · 文艺',u:'https://brtv-radiolive.rbc.cn/alive/fm876.m3u8'},
 {f:90.0,n:'音乐之声',s:'中央广播电视总台 · 流行音乐',u:'https://satellitepull.cnr.cn/live/wxyyzs/playlist.m3u8'},
 {f:88.7,n:'环球资讯',s:'中国国际广播电台 · 新闻',u:'http://sk.cri.cn/905.m3u8'},
 {f:94.5,n:'历史的温度',s:'馒头说 · 讲历史',u:'https://rscdn.ajmide.com/r_3172/nglive_3172.m3u8'},
 {f:96.6,n:'经济之声',s:'中央广播电视总台 · 财经',u:'https://satellitepull.cnr.cn/live/wxjjzs/playlist.m3u8'},
 {f:97.1,n:'飞扬971',s:'深圳广播电台 · 音乐',u:'https://satellitepull.cnr.cn/live/wxszfy971/playlist.m3u8'},
 {f:99.6,n:'中国交通',s:'中央广播电视总台 · 路况',u:'https://satellitepull.cnr.cn/live/wxzgjtgb/playlist.m3u8'},
 {f:101.8,n:'经典音乐',s:'中央广播电视总台 · 古典',u:'https://satellitepull.cnr.cn/live/wxdszs/playlist.m3u8'},
 {f:103.6,n:'文艺之声',s:'中央广播电视总台 · 曲艺',u:'https://satellitepull.cnr.cn/live/wxwyzs/playlist.m3u8'},
 {f:106.1,n:'中国之声',s:'中央人民广播电台 · 新闻综合',u:'https://satellitepull.cnr.cn/live/wxzgzs/playlist.m3u8'},
 {f:88.1,n:'华语环球',s:'中国国际广播电台 · 华语',u:'http://sk.cri.cn/hyhq.m3u8'},
 {f:89.4,n:'北京新闻',s:'北京广播电视台 · 新闻',u:'https://satellitepull.cnr.cn/live/wxbjxwgb/playlist.m3u8'},
 {f:90.7,n:'江苏经典流行',s:'江苏广电 · 老歌',u:'http://lzlive.vojs.cn/2wtSfrS/92/live.m3u8'},
 {f:91.4,n:'香港之声',s:'中央广播电视总台 · 粤语',u:'https://satellitepull.cnr.cn/live/wxxgzs/playlist.m3u8'},
 {f:92.1,n:'老年之声',s:'中央广播电视总台 · 戏曲养生',u:'https://satellitepull.cnr.cn/live/wxlnzs/playlist.m3u8'},
 {f:93.7,n:'天籁国风',s:'河南广播 · 国风音乐',u:'http://play-radio-stream3.hndt.com/now/UzPxbRaT/chunklist.m3u8'},
 {f:95.2,n:'民族之声',s:'中央广播电视总台 · 民族',u:'https://satellitepull.cnr.cn/live/wxmzzs/playlist.m3u8'},
 {f:95.9,n:'PlayFM',s:'江苏 · 流行音乐',u:'https://lzlive.vojs.cn/jAmO6Ng/92/live.m3u8'},
 {f:98.2,n:'真爱946',s:'佛山电台 · 音乐',u:'https://radiopull.radiofoshan.com.cn/live/1400389414_BSID_46_audio.m3u8'},
 {f:98.9,n:'891音乐台',s:'线上音乐 · 高清',u:'https://live.fm891.net/192k.aac'},
 {f:100.3,n:'新闻听天下',s:'阿基米德 · 新闻',u:'https://rscdn.ajmide.com/r_3067/nglive_3067.m3u8'},
 {f:101.0,n:'文化中国',s:'上海纪实 · 广播版',u:'https://rscdn.ajmide.com/r_3171/nglive_3171.m3u8'},
 {f:102.5,n:'历史档案',s:'阿基米德 · 讲史',u:'https://rscdn.ajmide.com/r_3179/nglive_3179.m3u8'},
 {f:104.3,n:'凤凰卫视',s:'凤凰卫视 · 伴音',u:'http://playtv-live.ifeng.com/live/06OLEGEGM4G_audio.m3u8'},
 {f:105.0,n:'CCTV新闻',s:'央视新闻频道 · 伴音',u:'https://piccpndali.v.myalicdn.com/audio/cctv13_2.m3u8'},
 {f:106.8,n:'CCTV综合',s:'央视综合频道 · 伴音',u:'https://piccpndali.v.myalicdn.com/audio/cctv1_2.m3u8'},
 {f:107.5,n:'电影频道',s:'央视电影频道 · 伴音',u:'https://piccpndali.v.myalicdn.com/audio/cctv6_2.m3u8'},
];
const PRESETS=[106.1,90.0,101.8,93.0,97.1];
const $=id=>document.getElementById(id);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const KEY='yiye-fm:';
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(KEY+k));return v??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch{}};

let favs=load('favs',PRESETS);
let f=load('f',106.1),vol=load('vol',.6),home=load('home',106.1),power=false;
let current=null,hls=null,loadTimer=0,status='idle',ctx=null,noise=null,glide=0;
const air=$('air');

function svg(tag,a){return '<'+tag+' '+a+'/>'}
function mount(){
 let lines='',digits='';
 for(let i=0;i<=100;i++){
  const big=i%10===0,half=i%5===0,x=i*6;
  lines+=svg('path','d="M'+x+' 78v-'+(big?31:half?23:13)+' M'+x+' 86v'+(big?15:half?11:6)+'" stroke-width="'+(big?2.3:1.5)+'"');
  if(big)digits+='<text x="'+x+'" y="33">'+(88+i/5)+'</text>';
 }
 $('ruler').innerHTML='<g stroke="#f9d68e" opacity=".94">'+lines+'</g><g fill="#ffe5ac" font-family="Arial,sans-serif" font-size="22" font-weight="600" text-anchor="middle">'+digits+'</g>';
 for(const id of ['volume','tuner']){
  let ticks='';
  for(let i=0;i<=24;i++)ticks+=svg('path','transform="rotate('+(i*11-132)+' 75 75)" d="M75 2v'+(i%3?5:10)+'" stroke-width="'+(i%3?1.45:2.3)+'"');
  $(id).insertAdjacentHTML('afterbegin','<div class="knob"><svg class="teeth" viewBox="0 0 150 150" stroke="#ffe6af">'+ticks+'<g class="pointer"><rect x="71.1" y="29.8" width="7.8" height="23" rx="1.6" fill="#823512" stroke="#fff2b5" stroke-width="1"/><rect x="72" y="30.7" width="6" height="21" rx="1" fill="#dc4221" stroke="#a22811" stroke-width="1"/><path d="M73 32v18" stroke="#fe8051" stroke-width="1"/></g></svg><div class="seat"><div class="skirt"><div class="knurl"></div><div class="cap"></div></div></div></div>');
 }
 $('beacon').style.display='none';
 $('station').insertAdjacentHTML('beforeend','<button id="fav" hidden></button>');
 // 刻度上只印预设台的名字，全印会挤成一团
 const lab=document.createElement('div');lab.id='names';
 lab.innerHTML=STATIONS.filter(s=>PRESETS.includes(s.f)).map(s=>`<span style="left:${(s.f-88)/20*100}%;top:-24%">${s.n}</span>`).join('');
 $('axis').append(lab);
 $('keyboard').innerHTML='<div id="strip"></div><button id="seek"><i></i><span>回老家</span></button>';
 renderKeys();
}
// 琴键条：收藏的台一个个排开，多了可以左右滑；最后一个键收藏或取消当前台
function renderKeys(){
 const keep=$('strip').scrollLeft;
 $('strip').innerHTML=favs.map(p=>{const s=STATIONS.find(x=>x.f===p);return s?`<button data-f="${p}"><i></i>${s.n}</button>`:''}).join('');
 $('strip').scrollLeft=keep;
}
// 提示停 1.6 秒，不然马上被「信号满格」盖掉
let sayUntil=0;function say(t){$('hint').textContent=t;sayUntil=Date.now()+1600;setTimeout(paint,1700)}
function nearest(){let b=STATIONS[0];for(const s of STATIONS)if(Math.abs(s.f-f)<Math.abs(b.f-f))b=s;return b}
function strengthOf(s){return Math.pow(clamp(1-Math.abs(s.f-f)/.35),1.6)}
function rotate(id,v){const a=v*264-132;$(id).querySelector('.pointer').setAttribute('transform','rotate('+a+' 75 75)')}

// 沙沙声：一段白噪声过带通，像中波收音机没对上台
function ensureAudio(){
 if(ctx)return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 ctx=new AC();
 const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
 const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2400;bp.Q.value=.6;
 noise=ctx.createGain();noise.gain.value=0;
 src.connect(bp).connect(noise).connect(ctx.destination);src.start();
}
function haptic(ms=8){try{navigator.vibrate&&navigator.vibrate(ms)}catch{}}

function tuneTo(s){
 if(current===s)return;
 current=s;status='loading';
 if(hls){hls.destroy();hls=null}
 air.pause();air.removeAttribute('src');air.load();
 if(!power)return;
 const m3u8=/m3u8/.test(s.u);
 // 安卓 Chrome 自称能直接播 HLS，实际很多台播不了，所以只要支持就一律走 hls.js
 if(m3u8&&window.Hls&&Hls.isSupported()){
  hls=new Hls({lowLatencyMode:false,maxBufferLength:12});
  hls.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal&&current===s){status='fail';paint()}});
  hls.loadSource(s.u);hls.attachMedia(air);
 }else air.src=s.u;
 air.play().catch(()=>{if(current===s){status='fail';paint()}});
 if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:s.n,artist:s.s,album:'一页电台'});
}
air.addEventListener('playing',()=>{status='on';paint()});
air.addEventListener('waiting',()=>{if(status==='on'){status='loading';paint()}});
air.addEventListener('error',()=>{if(current&&air.src){status='fail';paint()}});

function paint(){
 f=clamp(f,88,108);
 const p=(f-88)/20,s=nearest(),st=strengthOf(s);
 $('axis').style.setProperty('--pos',(p*100)+'%');
 rotate('tuner',p);rotate('volume',vol);
 $('mhz').textContent=f.toFixed(1);
 $('magic').style.setProperty('--gap',(120*(1-(power?st:0))+.04)+'deg');
 $('magic').style.setProperty('--glow',(power?.69+st*.31:.25).toFixed(3));
 $('radio').classList.toggle('on',power&&st>.97&&status==='on');
 const close=st>.05;
 if(!power){$('where').textContent='关机';$('sname').textContent='一页电台';$('ssub').textContent='点一下音量旋钮开机';$('hint').textContent='';}
 else if(close){
  $('where').textContent=status==='on'?'正在收听':status==='fail'?'这个台暂时没信号':'正在连接…';
  $('sname').textContent=s.n;$('ssub').textContent=s.s;
  if(Date.now()>sayUntil)$('hint').textContent=st>.97?(status==='on'?'信号满格':''):(f<s.f?'再往右一点':'再往左一点');
 }else{$('where').textContent='调谐中';$('sname').textContent='· · ·';$('ssub').textContent='转动右边旋钮找台';$('hint').textContent='';}
 $('tell').textContent=!power?'关':close&&st>.97?'对准':'调谐';
 // 声音：越对准电台越清楚，偏了就混进沙沙声
 air.volume=power?clamp(vol*Math.max(st,.0)):0;
 if(noise)noise.gain.setTargetAtTime(power?vol*.32*(1-st)*(status==='on'||!close?1:.6):0,ctx.currentTime,.03);
 for(const b of document.querySelectorAll('#keyboard [data-f]'))b.classList.toggle('down',power&&+b.dataset.f===s.f&&st>.97);
 // 玻璃窗右上角的星：调准了才亮，实心表示已收藏
 const tuned=power&&st>.97;$('fav').hidden=!tuned;$('fav').textContent=favs.includes(s.f)?'★ 已收藏':'☆ 收藏';
 // 靠近哪个台就预先连上它，离开太远就断开省流量
 clearTimeout(loadTimer);
 if(power&&close&&current!==s)loadTimer=setTimeout(()=>tuneTo(s),180);
 if(power&&!close&&current){current=null;if(hls){hls.destroy();hls=null}air.pause();status='idle'}
}
function save(){store('f',+f.toFixed(2));store('vol',vol);store('home',home)}

function setPower(v){
 power=v;ensureAudio();ctx&&ctx.resume();haptic(15);
 if(!power){current=null;if(hls){hls.destroy();hls=null}air.pause();status='idle'}
 paint();
}
// 松手后慢慢滑进最近的台，像老收音机的自动频率微调
function settle(){
 const s=nearest();if(Math.abs(s.f-f)>.3)return save();
 cancelAnimationFrame(glide);
 const step=()=>{f+=(s.f-f)*.18;if(Math.abs(s.f-f)<.01){f=s.f;paint();haptic(10);save();return}paint();glide=requestAnimationFrame(step)};
 step();
}
function glideTo(target){
 cancelAnimationFrame(glide);
 const step=()=>{f+=(target-f)*.14;if(Math.abs(target-f)<.01){f=target;paint();save();return}paint();glide=requestAnimationFrame(step)};
 step();
}

// 旋钮：按住绕圈转。调台旋钮一圈走 4 MHz，手指细调也不会跳台
function knob(id,onTurn,onTap,onEnd){
 const el=$(id);let last=null,moved=0,cx=0,cy=0;
 el.addEventListener('pointerdown',e=>{
  const r=el.querySelector('.knob').getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;
  last=Math.atan2(e.clientY-cy,e.clientX-cx);moved=0;el.setPointerCapture(e.pointerId);cancelAnimationFrame(glide);
 });
 el.addEventListener('pointermove',e=>{
  if(last===null)return;
  const a=Math.atan2(e.clientY-cy,e.clientX-cx);let d=a-last;
  if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;
  last=a;moved+=Math.abs(d);onTurn(d/(2*Math.PI));
 });
 const up=()=>{if(last===null)return;last=null;if(moved<.12)onTap&&onTap();else onEnd&&onEnd()};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
}
let tick=Math.round(f*10);
function turnFreq(dv){
 if(!power)setPower(true);
 f=clamp(f+dv,88,108);
 const t=Math.round(f*10);if(t!==tick){tick=t;if(t%2===0)haptic(3)}
 paint();
}
function bind(){
 knob('tuner',turns=>turnFreq(turns*4),null,settle);
 knob('volume',turns=>{vol=clamp(vol+turns*1.4);if(!power&&vol>0)setPower(true);paint()},()=>setPower(!power),save);
 // 直接拖玻璃窗里的刻度：手指在哪，指针就在哪附近
 const band=$('band');let bx=null,bf=0,vx=0,lt=0,lx=0;
 band.addEventListener('pointerdown',e=>{bx=e.clientX;bf=f;lx=e.clientX;lt=performance.now();vx=0;band.setPointerCapture(e.pointerId);cancelAnimationFrame(glide)});
 band.addEventListener('pointermove',e=>{
  if(bx===null)return;const w=$('axis').getBoundingClientRect().width;
  const now=performance.now();vx=(e.clientX-lx)/Math.max(1,now-lt);lx=e.clientX;lt=now;
  turnFreq(bf+(e.clientX-bx)/w*20-f);
 });
 const bup=()=>{
  if(bx===null)return;bx=null;
  const w=$('axis').getBoundingClientRect().width;let v=vx*16/w*20;
  // 甩一下有惯性
  if(Math.abs(v)>.05){const step=()=>{f=clamp(f+v,88,108);v*=.9;paint();if(Math.abs(v)>.01)glide=requestAnimationFrame(step);else settle()};step()}else settle();
 };
 band.addEventListener('pointerup',bup);band.addEventListener('pointercancel',bup);
 $('fav').addEventListener('click',()=>{{
   const s=nearest();if(!power||strengthOf(s)<.97){say('先调准一个台');return}
   haptic(20);
   if(favs.includes(s.f)){favs=favs.filter(x=>x!==s.f);say('取消收藏 '+s.n)}
   else{favs=[...favs,s.f];say('收藏了 '+s.n);requestAnimationFrame(()=>$('strip').scrollTo({left:$('strip').scrollWidth,behavior:'smooth'}))}
   store('favs',favs);renderKeys();paint();
  }});
 $('strip').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(!power)setPower(true);haptic(12);glideTo(+b.dataset.f);
 });
 // 回老家：点一下回去，长按把当前台设成老家
 const seek=$('seek');let hold=0,held=false;
 seek.addEventListener('pointerdown',()=>{held=false;hold=setTimeout(()=>{held=true;const s=nearest();if(strengthOf(s)>.5){home=s.f;save();haptic(40);say('老家设成 '+s.n)}},800)});
 seek.addEventListener('pointerup',()=>{clearTimeout(hold);if(!held){if(!power)setPower(true);haptic(12);glideTo(home)}});
 seek.addEventListener('pointerleave',()=>clearTimeout(hold));
 addEventListener('keydown',e=>{if(e.key==='ArrowRight')turnFreq(.1),settle();if(e.key==='ArrowLeft')turnFreq(-.1),settle();if(e.key===' ')setPower(!power)});
}
addEventListener('DOMContentLoaded',()=>{mount();bind();paint()});
window.fm={get f(){return f},get status(){return status},get power(){return power},setPower,glideTo};
