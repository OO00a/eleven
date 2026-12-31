// 冰卷飲料販賣機：window.Games.vending
(function(){
const CSS="\n:host{display:block;--bg:#dfeef0;--ink:#12343b;box-sizing:border-box;}\n@media(prefers-color-scheme:dark){}\n\n*{box-sizing:border-box}\n.wrap{margin:0;background:var(--bg);color:var(--ink);font-family:Huninn,\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;padding:16px 8px}\nbutton{font:inherit;cursor:pointer}button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}\n.machine{max-width:720px;margin:auto;padding:14px 14px 26px;border-radius:120px 120px 46px 46px/70px 70px 46px 46px;background:linear-gradient(105deg,#075e6b,#0b8c8f 30%,#0a6e78 70%,#054550);box-shadow:inset 0 0 0 5px #bfe9e3,inset 0 0 0 9px #ff7a59,0 24px 40px #0004}\nheader{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff;height:120px;margin:6px 20px 12px;border-radius:90px 90px 24px 24px/56px 56px 24px 24px;background:#ff7a59}\nheader svg.wave{position:absolute;bottom:0;left:0;width:100%;height:52px}\nheader>.logo,header>div{position:relative}\nh1{margin:0;font-size:32px;letter-spacing:.12em;line-height:1.1}\n#ad{font-size:14px}\n..wrap{display:grid;grid-template-columns:1fr 190px;gap:12px}\n.inside{position:relative;background:linear-gradient(#f4fffd,#cdeae8);border-radius:26px 26px 30px 30px;border:6px solid #06343d;overflow:hidden;align-self:start;color:#12343b}\n.row{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:8px 4px 0}\n.slot{display:flex;flex-direction:column;align-items:center;min-width:0}\n.stack{position:relative;width:86px;height:132px}\n.box svg{display:block;width:100%;height:100%}\n.track{position:absolute;left:0;bottom:0}\n.box,.pusher{position:absolute;left:2px;bottom:6px;width:50px;height:96px;transition:transform .7s ease-in-out,filter .7s}\n.pusher{height:68px;background:repeating-linear-gradient(#ff7a59 0 8px,#d9542f 8px 11px);border:2px solid #7c2c14;border-radius:4px}\ncanvas{position:absolute;inset:0;width:100%;height:100%;z-index:2;cursor:pointer}\n.glass{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(115deg,transparent 20%,#fff3 28%,transparent 36% 62%,#fff2 66%,transparent 74%)}\n.tray{height:145px;background:linear-gradient(#021317,#0d3a42);border-top:8px solid #ff7a59;color:#8fc;font-size:12px;text-align:center;padding-top:3px}\n.pick{position:relative;z-index:3;width:74px;border:0;border-radius:10px;padding:1px;margin:2px 0 4px;background:#35545a;color:#cfe;font-size:11px;line-height:1.25}\n.pick i{display:block;font-style:normal;font-size:13px;height:16px;color:#789}\n.pick.ok{background:#14803c;color:#fff;box-shadow:0 0 10px #39e575}\n.pick.ok i{color:#b6ffcd;animation:nod .7s infinite alternate}\n.pick.jam{background:#ffd23f;color:#3b2a00;animation:blink 1s step-end infinite}.pick.jam i{color:inherit}\n@keyframes blink{0%{background:#ffd23f;color:#3b2a00;box-shadow:0 0 12px #ffd23f}70%{background:#4d3f0c;color:#94854a;box-shadow:none}}\n.pick.out{background:#c4222b;color:#fff;box-shadow:0 0 10px #ff5a63}.pick.out i{color:#fff;font-size:11px}\n@keyframes nod{to{transform:translateY(3px)}}\n.panel{grid-row:span 2;background:#06343d;color:#e8fffb;border-radius:60px 24px 60px 24px;padding:18px 12px;align-self:start;text-align:center}\n.led{background:#021b1f;border-radius:12px;padding:8px;color:#7fffd4}\n.led b{display:block;font-size:34px}#msg{font-size:13px;min-height:3em;display:block}\n.coins{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;justify-items:center}\n.coin{width:60px;height:60px;border-radius:50%;border:4px double #0005;font-size:20px;color:#3b2a05;background:radial-gradient(circle at 35% 30%,#fff6c4,#d9a520)}\n.c1,.c10{background:radial-gradient(circle at 35% 30%,#fff,#a9b4bb)}.c5{background:radial-gradient(circle at 35% 30%,#ffe3cb,#c27b45)}\n.act{width:100%;border:0;border-radius:20px;padding:9px;margin-top:6px;background:#ff7a59;color:#2b0d04}\n@media(max-width:600px){.wrap{padding:8px 4px}.machine{padding:12px 10px 20px;border-radius:70px 70px 30px 30px}header{margin:4px 8px 10px;height:110px}h1{font-size:26px}\n..wrap{display:flex;flex-direction:column}.panel{position:sticky;bottom:env(safe-area-inset-bottom,0px);z-index:5;border-radius:24px;padding:8px;align-self:stretch}\n.led b{font-size:24px;display:inline;margin-right:8px}#msg{display:inline;min-height:0}.coins{grid-template-columns:repeat(4,1fr);margin:8px 0}.coin{width:52px;height:52px}.acts{display:flex;gap:6px}}\n@media(prefers-reduced-motion:reduce){.pick,.pick i{animation:none!important}}\n#jam{overflow:hidden;white-space:nowrap;background:#000;border:2px solid #ffd23f;border-radius:10px;margin-top:8px;padding:6px 0;color:#ffd23f;font-size:24px;text-align:left}\n#jam[hidden]{display:none}\n#jam span{display:inline-block;min-width:100%;animation:run 9s linear infinite}\n@keyframes run{from{transform:translateX(100%)}to{transform:translateX(-100%)}}\n@media(prefers-reduced-motion:reduce){#jam{white-space:normal;text-align:center}#jam span{animation:none}}\n";
const HTML="\n<main class=\"machine\">\n<header>\n<svg class=\"wave\" viewBox=\"0 0 600 52\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 30C150-10 260 60 420 26S560 8 600 18V52H0Z\" fill=\"#ffd23f\"/><path d=\"M0 44C160 14 300 66 600 30V52H0Z\" fill=\"#0b8c8f\"/></svg>\n<svg class=\"logo\" width=\"66\" height=\"66\" viewBox=\"0 0 66 66\" role=\"img\" aria-label=\"冰卷冰淇淋商標\"><circle cx=\"33\" cy=\"33\" r=\"32\" fill=\"#fff\"/><path d=\"M20 35H46L33 62Z\" fill=\"#e3a14f\"/><path d=\"M24 40L39 50M42 40L28 50\" stroke=\"#a86a24\" stroke-width=\"2\"/><path d=\"M17 36c-4-8 3-13 8-12-2-8 4-12 9-12-1-4 1-7 5-8-1 5 6 7 5 14 6 1 9 10 5 18Z\" fill=\"#ff8fac\"/><path d=\"M26 26q9 5 18-2M31 16q5 3 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>\n<div><h1>冰卷</h1><div id=\"ad\" aria-live=\"off\">冰冰涼涼，一卷入心</div></div>\n</header>\n<div class=\"body\">\n<section class=\"inside\" id=\"inside\" aria-label=\"商品櫃\"><div id=\"shelf\"></div><div class=\"tray\" id=\"tray\">取物口（點飲料拿走）</div><canvas id=\"cv\" aria-label=\"掉落與取物口的飲料\"></canvas><div class=\"glass\"></div></section>\n<aside class=\"panel\">\n<div class=\"led\"><b id=\"money\">$0</b><span id=\"msg\" role=\"status\">請投幣</span></div>\n<div id=\"jam\" role=\"alert\" hidden><span>⚠ 請先將取物口商品取出，以免商品無法順利出貨</span></div>\n<div class=\"coins\" id=\"coins\"></div>\n<div class=\"acts\"><button class=\"act\" id=\"take\">取出一瓶</button><button class=\"act\" id=\"refund\">退幣</button><button class=\"act\" id=\"restock\">補滿商品</button></div>\n</aside>\n</div>\n</main>\n";
let stop=null;
window.Games=window.Games||{};
window.Games.vending={
name:"冰卷飲料販賣機",icon:'🧃',desc:"免代幣，投幣模擬買飲料",
mount(el,api){
this.unmount();
const host=document.createElement('div');el.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+CSS+'</style><div class="wrap">'+HTML+'</div>';
let dead=false;const offs=[];
stop=()=>{dead=true;offs.forEach(f=>f());host.remove()};
const font='https://fonts.googleapis.com/css2?family=Huninn&display=swap';
if(!document.querySelector('link[href="'+font+'"]'))document.head.append(Object.assign(document.createElement('link'),{rel:'stylesheet',href:font}));
const run=()=>{if(dead)return;

// [口味, 假商標, 盒色, 字色, 價格, 庫存]
const D=[
["綠豆沙","豆豆庄","#a9c95a","#26380a",35,3],["木瓜牛奶","木木姨","#ffa23a","#4a2200",45,3],["芋頭鮮奶","芋見你","#a98bd0","#2a1247",45,2],
["鮮奶","白雲牧場","#f7fbff","#1456a0",40,4],["草莓牛奶","莓好日","#ff8fac","#59001c",40,3],["巧克力牛奶","可可熊","#7a4a31","#fff0dc",40,1],
["紅茶","金玉湖","#a8321f","#fff1df",30,4],["綠茶","青嵐","#3f9b57","#f4fff0",30,3],["烏龍茶","雲頂","#8a6a22","#fff5d0",35,2],
["蘋果汁","蘋蘋安","#d8343f","#fff",35,3],["柳橙汁","橙太陽","#ffc21c","#4b2b00",35,3],["冬瓜茶","冬冬號","#c79a6b","#33200d",30,2]];
const $=id=>root.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
let money=0,busy=false,stock=D.map(d=>d[5]);
const carton=([n,b,c,t])=>`<svg xmlns="http://www.w3.org/2000/svg" width="132" height="252" viewBox="4 1 44 84" font-family="sans-serif" aria-hidden="true">
<path d="M4 20L12 6H40L48 20Z" fill="${c}" stroke="#0004"/><path d="M12 1H40V7H12Z" fill="${c}" stroke="#0004"/>
<rect x="4" y="20" width="44" height="65" rx="3" fill="${c}" stroke="#0004"/><rect x="39" y="20" width="9" height="65" fill="#0002"/>${/牛奶|芋頭/.test(n)?'<path d="M4 65q11-9 22-1t22-2V82q0 3-3 3H7q-3 0-3-3Z" fill="#fff6e3"/><path d="M4 20L12 6H40L48 20Z" fill="#fff6e3"/>':''}
<ellipse cx="26" cy="32" rx="19" ry="7" fill="#fff"/><text x="26" y="35" font-size="${b.length>3?8:9}" text-anchor="middle" fill="#12343b">${b}</text>
<g fill="${t}" text-anchor="middle"><text x="26" y="55" font-size="${n.length>4?8.4:n.length>3?10:12}" font-weight="bold">${n}</text><text x="26" y="80" font-size="7" fill="${/牛奶|芋頭/.test(n)?'#4a2a18':t}">冰卷 250ml</text></g>
<path d="M22 67H30L26 75Z" fill="#e3a14f"/><circle cx="26" cy="65" r="5" fill="#ffd9e3"/><path d="M23 65q3 3 6-1" fill="none" stroke="#ff7a59" stroke-width="1.5"/></svg>`;
const place=k=>`translate(${k*9}px,${-k*9}px)`;
const track='<svg class="track" width="90" preserveAspectRatio="none" height="48" viewBox="0 0 84 48" aria-hidden="true"><path d="M0 44L40 4H84L48 44Z" fill="#9db8bc"/><path d="M6 44L46 4M42 44L82 4" stroke="#35545a" stroke-width="3"/><path d="M9 36H45M18 27H54M27 18H63M36 9H72" stroke="#eef" stroke-width="2"/><rect y="43" width="49" height="5" fill="#35545a"/></svg>';
function arrange(i){const s=$('s'+i);[...s.querySelectorAll('.box')].reverse().forEach((el,k)=>{el.style.transform=place(k);el.style.filter=`brightness(${1-k*.14})`});s.querySelector('.pusher').style.transform=place(stock[i])}
function build(){
$('shelf').innerHTML=[0,1,2,3].map(r=>'<div class="row">'+[0,1,2].map(c=>{const i=r*3+c;return `<div class="slot"><div class="stack" id="s${i}">${track}<div class="pusher"></div>${`<div class="box">${carton(D[i])}</div>`.repeat(stock[i])}</div><button class="pick" id="p${i}" data-i="${i}"></button></div>`}).join('')+'</div>').join('');
D.forEach((d,i)=>arrange(i));update()}
const warn=[];
// 物理世界：座標即商品櫃內的像素
const {Engine,Bodies,Body,Composite,Query,Sleeping}=Matter;
const engine=Engine.create({enableSleeping:true,positionIterations:10,velocityIterations:8});
const cv=$('cv'),g=cv.getContext('2d');let W,H,drinks=[],running=false,steps=0,last=0,acc=0;
const jammed=()=>drinks.some(b=>b.speed<1&&b.bounds.min.y<H-$('tray').offsetHeight);
function setup(){W=$('inside').clientWidth;H=$('inside').clientHeight;const r=devicePixelRatio||1;cv.width=W*r;cv.height=H*r;g.scale(r,r);
const o={isStatic:true,friction:1};Composite.add(engine.world,[Bodies.rectangle(W/2,H+96,W*2,200,o),Bodies.rectangle(-100,H/2,200,H*3,o),Bodies.rectangle(W+100,H/2,200,H*3,o)])}
const S=50/44,shape=[[-22,-23],[-14,-37],[-14,-42],[14,-42],[14,-37],[22,-23],[22,42],[-22,42]].map(([x,y])=>[x*S,y*S]);
function draw(){g.clearRect(0,0,W,H);for(const b of drinks){
const c=Math.cos(b.angle),s=Math.sin(b.angle),P=shape.map(([x,y])=>[b.position.x+x*c-y*s,b.position.y+x*s+y*c]);
P.forEach((a,k)=>{const z=P[(k+1)%P.length];if((z[1]-a[1])*9+(z[0]-a[0])*8<=0)return;
g.beginPath();g.moveTo(...a);g.lineTo(...z);g.lineTo(z[0]+8,z[1]-9);g.lineTo(a[0]+8,a[1]-9);g.closePath();
g.fillStyle=b.drink[2];g.fill();g.fillStyle=z[1]-a[1]>Math.abs(z[0]-a[0])?'#0006':'#0003';g.fill();g.strokeStyle='#0004';g.stroke()});
g.save();g.translate(b.position.x,b.position.y);g.rotate(b.angle);g.drawImage(b.img,-25,-48,50,96);g.restore()}}
function loop(t){acc+=Math.min(t-last,50);last=t;
while(acc>=1000/60){acc-=1000/60;if(!running)continue;Engine.update(engine,1000/60);
if(++steps>600||drinks.every(b=>b.isSleeping)){running=false;update()}}
draw();if(!dead)requestAnimationFrame(loop)}
const wake=()=>{steps=0;running=true};
function update(){
$('money').textContent='$'+money;const jam=jammed();$('jam').hidden=!jam;
D.forEach((d,i)=>{const p=$('p'+i),out=!stock[i],ok=!out&&money>=d[4],w=ok&&jam&&warn[i]>Date.now();p.className='pick'+(out?' out':w?' jam':ok?' ok':'');
p.innerHTML=out?`<i>●賣完</i>$${d[4]}`:`<i>${w?'⚠':'▼'}</i>$${d[4]}，剩${stock[i]}`;p.setAttribute('aria-label',`${d[0]} ${d[4]}元 ${out?'賣完':ok?(jam?'取物口堵塞':'可購買'):'金額不足'}`)})}
const say=t=>$('msg').textContent=t;
async function buy(i){
const d=D[i];if(busy)return;
if(!stock[i])return say(d[0]+'賣完了，請選其他口味');
if(money<d[4])return say(`${d[0]} ${d[4]} 元，還差 ${d[4]-money} 元`);
if(jammed()){warn[i]=Date.now()+3000;update();setTimeout(update,3050);return say(d[0]+'暫時無法出貨')}
busy=true;money-=d[4];stock[i]--;say('出貨中，請稍候…');update();
const boxes=$('s'+i).querySelectorAll('.box'),front=boxes[boxes.length-1];
front.style.transform='translate(-2px,5px) scale(1.04)';await wait(750);
const a=front.getBoundingClientRect(),o=$('inside').getBoundingClientRect(),k=W/$('inside').clientWidth;
const b=Bodies.rectangle((a.left+a.width/2-o.left-6)*k,(a.top+a.height/2-o.top-6)*k,50,96,{restitution:.12,friction:.8,frictionStatic:1.2,frictionAir:.012});
b.drink=d;b.img=new Image();b.img.src='data:image/svg+xml,'+encodeURIComponent(carton(d));await b.img.decode().catch(()=>{});
front.remove();arrange(i);
Body.setAngularVelocity(b,(Math.random()-.5)*.09);Body.setVelocity(b,{x:(Math.random()-.5)*2,y:1});
drinks.push(b);Composite.add(engine.world,b);wake();
for(let n=0;n<30&&running;n++)await wait(100);
busy=false;update();
say(`購買成功！餘額 ${money} 元`)}
function take(b){if(!b)return say('取物口沒有飲料');Composite.remove(engine.world,b);drinks=drinks.filter(x=>x!==b);drinks.forEach(x=>Sleeping.set(x,false));wake();update();say('請慢用 '+b.drink[0])}
cv.onclick=e=>{const o=cv.getBoundingClientRect(),hit=Query.point(drinks,{x:(e.clientX-o.left)*W/o.width,y:(e.clientY-o.top)*H/o.height});if(hit.length)take(hit[hit.length-1])};
$('take').onclick=()=>take([...drinks].sort((a,b)=>a.position.y-b.position.y)[0]);
[1,5,10,50].forEach(v=>{const b=document.createElement('button');b.className='coin c'+v;b.textContent=v;b.setAttribute('aria-label','投入'+v+'元');
b.onclick=()=>{if(money+v>1000)return say('最多投 1000 元');money+=v;say(`投入 ${v} 元`);update()};$('coins').append(b)});
$('shelf').onclick=e=>{const p=e.target.closest('.pick');if(p)buy(+p.dataset.i)};
$('refund').onclick=()=>{if(busy)return;if(!money)return say('目前沒有餘額');let m=money;const out=[50,10,5,1].map(v=>{const n=Math.floor(m/v);m%=v;return n?`${v}元×${n}`:''}).filter(Boolean);money=0;update();say('退幣：'+out.join('、'))};
$('restock').onclick=()=>{if(busy)return;stock=D.map(d=>d[5]);build();say('商品已補滿')};
const ads=['冰冰涼涼，一卷入心','芋見你，今天也要甜一下','金玉湖紅茶，一口回到放學後','白雲牧場鮮奶，冰冰上市'];let a=0;
const iv=setInterval(()=>$('ad').textContent=ads[++a%ads.length],4000);
build();setup();requestAnimationFrame(t=>{last=t;loop(t)});

offs.push(()=>clearInterval(iv));
};
if(window.Matter)run();else{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js';s.onload=run;s.onerror=()=>api.fail('物理引擎載入失敗，請重新整理頁面');document.head.append(s)}
},
unmount(){if(stop){stop();stop=null}}
};
})();
