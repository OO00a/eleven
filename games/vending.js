// 冰卷飲料販賣機：window.Games.vending
(function(){
const CSS="\n:host{display:block;--bg:#dfeef0;--ink:#12343b;box-sizing:border-box;}\n@media(prefers-color-scheme:dark){}\n\n*{box-sizing:border-box}\n.wrap{margin:0;background:var(--bg);color:var(--ink);font-family:Huninn,\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;padding:16px 8px}\nbutton{font:inherit;cursor:pointer}button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}\n.machine{max-width:720px;margin:auto;padding:14px 14px 26px;border-radius:120px 120px 46px 46px/70px 70px 46px 46px;background:linear-gradient(105deg,#075e6b,#0b8c8f 30%,#0a6e78 70%,#054550);box-shadow:inset 0 0 0 5px #bfe9e3,inset 0 0 0 9px #ff7a59,0 24px 40px #0004}\nheader{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff;height:120px;margin:6px 20px 12px;border-radius:90px 90px 24px 24px/56px 56px 24px 24px;background:#ff7a59}\nheader svg.wave{position:absolute;bottom:0;left:0;width:100%;height:52px}\nheader>.logo,header>div{position:relative}\nh1{margin:0;font-size:32px;letter-spacing:.12em;line-height:1.1}\n#ad{font-size:14px}\n.body{display:grid;grid-template-columns:1fr 190px;gap:12px}\n.inside{position:relative;background:linear-gradient(#f4fffd,#cdeae8);border-radius:26px 26px 30px 30px;border:6px solid #06343d;overflow:hidden;align-self:start;color:#12343b}\n.row{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:8px 4px 0}\n.slot{display:flex;flex-direction:column;align-items:center;min-width:0}\n.stack{position:relative;width:86px;height:132px}\n.box svg{display:block;width:100%;height:100%}\n.track{position:absolute;left:0;bottom:0}\n.box,.pusher{position:absolute;left:2px;bottom:6px;width:50px;height:96px;transition:transform .7s ease-in-out,filter .7s}\n.pusher{height:68px;background:repeating-linear-gradient(#ff7a59 0 8px,#d9542f 8px 11px);border:2px solid #7c2c14;border-radius:4px}\ncanvas{position:absolute;inset:0;width:100%;height:100%;z-index:2;cursor:pointer}\n.glass{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(115deg,transparent 20%,#fff3 28%,transparent 36% 62%,#fff2 66%,transparent 74%)}\n.tray{height:145px;background:linear-gradient(#021317,#0d3a42);border-top:8px solid #ff7a59;color:#8fc;font-size:12px;text-align:center;padding-top:3px}\n.pick{position:relative;z-index:3;width:74px;border:0;border-radius:10px;padding:1px;margin:2px 0 4px;background:#35545a;color:#cfe;font-size:11px;line-height:1.25}\n.pick i{display:block;font-style:normal;font-size:13px;height:16px;color:#789}\n.pick.ok{background:#14803c;color:#fff;box-shadow:0 0 10px #39e575}\n.pick.ok i{color:#b6ffcd;animation:nod .7s infinite alternate}\n.pick.jam{background:#ffd23f;color:#3b2a00;animation:blink 1s step-end infinite}.pick.jam i{color:inherit}\n@keyframes blink{0%{background:#ffd23f;color:#3b2a00;box-shadow:0 0 12px #ffd23f}70%{background:#4d3f0c;color:#94854a;box-shadow:none}}\n.pick.out{background:#c4222b;color:#fff;box-shadow:0 0 10px #ff5a63}.pick.out i{color:#fff;font-size:11px}\n@keyframes nod{to{transform:translateY(3px)}}\n.panel{grid-row:span 2;background:#06343d;color:#e8fffb;border-radius:60px 24px 60px 24px;padding:18px 12px;align-self:start;text-align:center}\n.led{background:#021b1f;border-radius:12px;padding:8px;color:#7fffd4}\n.led b{display:block;font-size:34px}#msg{font-size:13px;min-height:3em;display:block}\n.coins{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;justify-items:center}\n.coin{width:60px;height:60px;border-radius:50%;border:4px double #0005;font-size:20px;color:#3b2a05;background:radial-gradient(circle at 35% 30%,#fff6c4,#d9a520)}\n.c1,.c10{background:radial-gradient(circle at 35% 30%,#fff,#a9b4bb)}.c5{background:radial-gradient(circle at 35% 30%,#ffe3cb,#c27b45)}\n.act{width:100%;border:0;border-radius:20px;padding:9px;margin-top:6px;background:#ff7a59;color:#2b0d04}\n@media(prefers-reduced-motion:reduce){.pick,.pick i{animation:none!important}}\n#jam{overflow:hidden;white-space:nowrap;background:#000;border:2px solid #ffd23f;border-radius:10px;margin-top:8px;padding:6px 0;color:#ffd23f;font-size:24px;text-align:left}\n#jam[hidden]{display:none}\n#jam span{display:inline-block;min-width:100%;animation:run 9s linear infinite}\n@keyframes run{from{transform:translateX(100%)}to{transform:translateX(-100%)}}\n@media(prefers-reduced-motion:reduce){#jam{white-space:normal;text-align:center}#jam span{animation:none}}\n.machine{max-width:none;width:500px;position:relative;border-radius:90px 90px 36px 36px/60px 60px 36px 36px}\nheader{margin:4px 8px 10px}.body{grid-template-columns:1fr 142px;gap:8px}.row{gap:0}\n.panel{grid-row:auto;position:relative;padding:14px 8px;border-radius:40px 18px 40px 18px}.coin{width:52px;height:52px}.coins{gap:8px}\n#queue{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;justify-content:flex-end;pointer-events:none}#queue.lock{pointer-events:auto;cursor:not-allowed}#queue[hidden]{display:none}\n.line{position:sticky;bottom:0;height:600px;overflow:hidden}\n.stu{position:absolute;bottom:0;width:250px;transform:translateY(48%);transition:left 1.7s linear,transform .5s,opacity .4s}\n.stu svg{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 8px #0006)}\n.stu.front,.stu.walking{transform:none}.stu.dim{opacity:.6}\n.walking .leg{animation:step .5s ease-in-out infinite alternate;transform-origin:58px 140px}.walking .leg.b{animation-direction:alternate-reverse}\n@keyframes step{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}\n.say{position:absolute;bottom:100%;left:35px;right:35px;background:#fff;color:#12343b;border:2px solid #12343b;border-radius:14px;padding:6px;text-align:center;font-size:18px}\n.say:empty{display:none}\n";
const HTML="\n<main class=\"machine\">\n<header>\n<svg class=\"wave\" viewBox=\"0 0 600 52\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M0 30C150-10 260 60 420 26S560 8 600 18V52H0Z\" fill=\"#ffd23f\"/><path d=\"M0 44C160 14 300 66 600 30V52H0Z\" fill=\"#0b8c8f\"/></svg>\n<svg class=\"logo\" width=\"66\" height=\"66\" viewBox=\"0 0 66 66\" role=\"img\" aria-label=\"冰卷冰淇淋商標\"><circle cx=\"33\" cy=\"33\" r=\"32\" fill=\"#fff\"/><path d=\"M20 35H46L33 62Z\" fill=\"#e3a14f\"/><path d=\"M24 40L39 50M42 40L28 50\" stroke=\"#a86a24\" stroke-width=\"2\"/><path d=\"M17 36c-4-8 3-13 8-12-2-8 4-12 9-12-1-4 1-7 5-8-1 5 6 7 5 14 6 1 9 10 5 18Z\" fill=\"#ff8fac\"/><path d=\"M26 26q9 5 18-2M31 16q5 3 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>\n<div><h1>冰卷</h1><div id=\"ad\" aria-live=\"off\">冰冰涼涼，一卷入心</div></div>\n</header>\n<div id=\"queue\" hidden><div class=\"line\" id=\"line\"></div></div>\n<div class=\"body\">\n<section class=\"inside\" id=\"inside\" aria-label=\"商品櫃\"><div id=\"shelf\"></div><div class=\"tray\" id=\"tray\">取物口（點飲料拿走）</div><canvas id=\"cv\" aria-label=\"掉落與取物口的飲料\"></canvas><div class=\"glass\"></div></section>\n<aside class=\"panel\">\n<div class=\"led\"><b id=\"money\">$0</b><span id=\"msg\" role=\"status\">請投幣</span></div>\n<div id=\"jam\" role=\"alert\" hidden><span>⚠ 請先將取物口商品取出，以免商品無法順利出貨</span></div>\n<div class=\"coins\" id=\"coins\"></div>\n<div class=\"acts\"><button class=\"act\" id=\"take\">取出一瓶</button><button class=\"act\" id=\"refund\">退幣</button><button class=\"act\" id=\"restock\">補滿商品</button></div>\n</aside>\n</div>\n</main>\n";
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
["綠豆沙","豆豆庄","#a9c95a","#26380a",35,5],["木瓜牛奶","木木姨","#ffa23a","#4a2200",45,6],["芋頭鮮奶","芋見你","#a98bd0","#2a1247",45,4],
["鮮奶","白雲牧場","#f7fbff","#1456a0",40,7],["草莓牛奶","莓好日","#ff8fac","#59001c",40,6],["巧克力牛奶","可可熊","#7a4a31","#fff0dc",40,4],
["紅茶","金玉湖","#a8321f","#fff1df",30,6],["綠茶","青嵐","#3f9b57","#f4fff0",30,6],["烏龍茶","雲頂","#8a6a22","#fff5d0",35,4],
["蘋果汁","蘋蘋安","#d8343f","#fff",35,6],["柳橙汁","橙太陽","#ffc21c","#4b2b00",35,5],["冬瓜茶","冬冬號","#c79a6b","#33200d",30,4]];
const $=id=>root.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
let money=0,busy=false,stock=D.map(d=>d[5]);
const carton=([n,b,c,t])=>`<svg xmlns="http://www.w3.org/2000/svg" width="132" height="252" viewBox="4 1 44 84" font-family="sans-serif" aria-hidden="true">
<path d="M4 20L12 6H40L48 20Z" fill="${c}" stroke="#0004"/><path d="M12 1H40V7H12Z" fill="${c}" stroke="#0004"/>
<rect x="4" y="20" width="44" height="65" rx="3" fill="${c}" stroke="#0004"/><rect x="39" y="20" width="9" height="65" fill="#0002"/>${/牛奶|芋頭/.test(n)?'<path d="M4 65q11-9 22-1t22-2V82q0 3-3 3H7q-3 0-3-3Z" fill="#fff6e3"/><path d="M4 20L12 6H40L48 20Z" fill="#fff6e3"/>':''}
<ellipse cx="26" cy="32" rx="19" ry="7" fill="#fff"/><text x="26" y="35" font-size="${b.length>3?8:9}" text-anchor="middle" fill="#12343b">${b}</text>
<g fill="${t}" text-anchor="middle"><text x="26" y="55" font-size="${n.length>4?8.4:n.length>3?10:12}" font-weight="bold">${n}</text><text x="26" y="80" font-size="7" fill="${/牛奶|芋頭/.test(n)?'#4a2a18':t}">冰卷 400ml</text></g>
<path d="M22 67H30L26 75Z" fill="#e3a14f"/><circle cx="26" cy="65" r="5" fill="#ffd9e3"/><path d="M23 65q3 3 6-1" fill="none" stroke="#ff7a59" stroke-width="1.5"/></svg>`;
const place=k=>`translate(${k*9}px,${-k*9}px)`;
const track='<svg class="track" width="90" preserveAspectRatio="none" height="48" viewBox="0 0 84 48" aria-hidden="true"><path d="M0 44L40 4H84L48 44Z" fill="#9db8bc"/><path d="M6 44L46 4M42 44L82 4" stroke="#35545a" stroke-width="3"/><path d="M9 36H45M18 27H54M27 18H63M36 9H72" stroke="#eef" stroke-width="2"/><rect y="43" width="49" height="5" fill="#35545a"/></svg>';
function arrange(i){const s=$('s'+i);[...s.querySelectorAll('.box')].reverse().forEach((el,k)=>{el.style.transform=place(k);el.style.filter=`brightness(${1-k*.14})`});s.querySelector('.pusher').style.transform=place(Math.min(stock[i],4))}
function build(){
$('shelf').innerHTML=[0,1,2,3].map(r=>'<div class="row">'+[0,1,2].map(c=>{const i=r*3+c;return `<div class="slot"><div class="stack" id="s${i}">${track}<div class="pusher"></div>${`<div class="box">${carton(D[i])}</div>`.repeat(Math.min(stock[i],4))}</div><button class="pick" id="p${i}" data-i="${i}"></button></div>`}).join('')+'</div>').join('');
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
const a=front.getBoundingClientRect(),o=$('inside').getBoundingClientRect(),z=o.width/$('inside').offsetWidth;
const b=Bodies.rectangle((a.left+a.width/2-o.left)/z-6,(a.top+a.height/2-o.top)/z-6,50,96,{restitution:.12,friction:.8,frictionStatic:1.2,frictionAir:.012});
b.drink=d;b.img=new Image();b.img.src='data:image/svg+xml,'+encodeURIComponent(carton(d));await b.img.decode().catch(()=>{});
front.remove();
if(stock[i]>=4){const n=document.createElement('div');n.className='box';n.innerHTML=carton(d);n.style.transform=place(3);$('s'+i).querySelector('.pusher').after(n)}
arrange(i);
Body.setAngularVelocity(b,(Math.random()-.5)*.09);Body.setVelocity(b,{x:(Math.random()-.5)*2,y:1});
drinks.push(b);Composite.add(engine.world,b);wake();
for(let n=0;n<30&&running;n++)await wait(100);
busy=false;update();
say(`購買成功！餘額 ${money} 元`)}
function take(b){if(!b)return say('取物口沒有飲料');Composite.remove(engine.world,b);drinks=drinks.filter(x=>x!==b);drinks.forEach(x=>Sleeping.set(x,false));wake();update();say('請慢用 '+b.drink[0])}
cv.onclick=e=>{if(queue)return;const o=cv.getBoundingClientRect(),hit=Query.point(drinks,{x:(e.clientX-o.left)*W/o.width,y:(e.clientY-o.top)*H/o.height});if(hit.length)take(hit[hit.length-1])};
$('take').onclick=()=>queue||take([...drinks].sort((a,b)=>a.position.y-b.position.y)[0]);
[1,5,10,50].forEach(v=>{const b=document.createElement('button');b.className='coin c'+v;b.textContent=v;b.setAttribute('aria-label','投入'+v+'元');
b.onclick=()=>{if(queue)return;if(money+v>1000)return say('最多投 1000 元');money+=v;say(`投入 ${v} 元`);update()};$('coins').append(b)});
$('shelf').onclick=e=>{const p=e.target.closest('.pick');if(p&&!queue)buy(+p.dataset.i)};
$('refund').onclick=()=>{if(busy||queue)return;if(!money)return say('目前沒有餘額');let m=money;const out=[50,10,5,1].map(v=>{const n=Math.floor(m/v);m%=v;return n?`${v}元×${n}`:''}).filter(Boolean);money=0;update();say('退幣：'+out.join('、'))};
$('restock').onclick=()=>{if(busy||queue)return;stock=D.map(d=>d[5]);build();say('商品已補滿')};
const ads=['冰冰涼涼，一卷入心','芋見你，今天也要甜一下','金玉湖紅茶，一口回到放學後','白雲牧場鮮奶，冰冰上市'];let a=0;
const iv=setInterval(()=>$('ad').textContent=ads[++a%ads.length],4000);
const pick=a=>a[Math.random()*a.length|0],rand=(a,b)=>a+Math.random()*(b-a);
const SKIN='#e8b893',svg=(label,body)=>`<svg viewBox="0 0 120 220" role="img" aria-label="${label}">${body}</svg>`;
function back(p){return svg((p.girl?'女':'男')+'同學背影',`<path d="M40 144h14v70H40zm26 0h14v70H66z" fill="${p.girl?SKIN:'#2c3550'}"/>
<path d="M36 212h20v8H36zm28 0h20v8H64z" fill="#1c1c22"/>
<path d="M22 82Q60 62 98 82L104 140L92 142L88 108V150H32V108L28 142L16 140Z" fill="#f4f6fa" stroke="#9aa6b8" stroke-width="2"/>
<path d="${p.girl?'M32 142H88L98 180H22Z':'M32 142H88V158H32Z'}" fill="#31426e"/>
<rect x="36" y="82" width="48" height="60" rx="14" fill="${p.bag}"/><rect x="44" y="112" width="32" height="22" rx="7" fill="#0003"/>
<rect x="52" y="56" width="16" height="20" fill="${SKIN}"/><circle cx="31" cy="44" r="6" fill="${SKIN}"/><circle cx="89" cy="44" r="6" fill="${SKIN}"/>
<circle cx="60" cy="40" r="30" fill="${p.hair}"/>${p.girl?`<path d="M60 40Q96 60 76 108Q58 88 52 50Z" fill="${p.hair}"/><circle cx="62" cy="48" r="7" fill="#ff8fac"/>`:''}`)}
function side(p,flip,sip){const leg=c=>`<g class="leg ${c}"><path d="M51 140h15v72H51z" fill="${p.girl?SKIN:c?'#232a40':'#2c3550'}"/><path d="M50 210h26q4 9-2 10H50z" fill="#1c1c22"/></g>`;
return svg((p.girl?'女':'男')+'同學拿著飲料',`<g ${flip?'transform="translate(120 0) scale(-1 1)"':''}>${leg('b')}${leg('')}
<rect x="24" y="82" width="28" height="58" rx="13" fill="${p.bag}"/>
<path d="M44 76Q66 68 76 82L78 146H42Z" fill="#f4f6fa" stroke="#9aa6b8" stroke-width="2"/><path d="${p.girl?'M42 140H78L86 176H34Z':'M42 140H78V158H42Z'}" fill="#31426e"/>
<circle cx="62" cy="42" r="28" fill="${SKIN}"/><path d="M89 40l7 10-9 3z" fill="${SKIN}"/>
<path d="M34 46Q28 8 66 12Q92 16 90 34Q66 26 58 46Q52 66 36 60Z" fill="${p.hair}"/>${p.girl?`<path d="M38 36Q6 50 18 100Q34 80 46 56Z" fill="${p.hair}"/>`:''}
<circle cx="78" cy="41" r="3" fill="#1c1c22"/><path d="M78 57q5 3 9 0" stroke="#8a3b2a" stroke-width="2" fill="none"/>
<path d="${sip?'M60 90L78 116L94 78':'M60 90L68 122L94 118'}" fill="none" stroke="${SKIN}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="${sip?'translate(96 66) rotate(-55)':'translate(98 108)'}"><path d="M-10-14L-6-24H6L10-14V20H-10Z" fill="${p.cup[2]}" stroke="#0006"/><rect x="-7" y="-7" width="14" height="11" rx="3" fill="#fff"/></g></g>`)}
let queue=false,serving=false,lastAct=0,due=rand(45,60),talkAt=0;const list=[];
const alive=()=>$('inside').isConnected;
const talk=(p,t,ms=2500)=>{const b=p.el.querySelector('.say');b.textContent=t;clearTimeout(p.tm);p.tm=setTimeout(()=>b.textContent='',ms)};
const show=(p,html)=>{p.el.querySelector('.fig').innerHTML=html};
function layout(){list.forEach((p,k)=>{if(!p.ready)return;p.el.style.left=10+k*58+'px';p.el.style.zIndex=p.el.classList.contains('front')?9:k+1});$('queue').hidden=!$('line').children.length}
const edge=()=>Math.random()<.5?-260:510;
async function walk(p,from,to,sip){p.el.classList.add('walking');show(p,side(p,to<from,sip));p.el.style.left=to+'px';await wait(1750);p.el.classList.remove('walking')}
async function arrive(){const p={girl:Math.random()<.5,hair:pick(['#2b1b14','#4a2c1d','#171a2b']),bag:pick(['#e4572e','#2f6fb0','#3f8f5a','#8a4fa8']),cup:pick(D),el:document.createElement('div'),ready:false};
p.el.className='stu';p.el.innerHTML='<div class="say"></div><div class="fig"></div>';
const full=list.length>=5,from=edge();if(!full)list.push(p);
const to=full?130:10+list.indexOf(p)*58;p.el.style.left=from+'px';p.el.style.zIndex=10;$('line').append(p.el);layout();
show(p,side(p,to<from));p.el.getBoundingClientRect();await walk(p,from,to);
if(full){talk(p,'人太多了，下次再買');await wait(1300);return leave(p)}
show(p,back(p));p.ready=true;layout()}
async function leave(p,sip){const k=list.indexOf(p);if(k>=0)list.splice(k,1);p.ready=false;layout();
p.el.classList.remove('front','dim');const at=parseFloat(p.el.style.left),to=edge();
if(sip){p.el.classList.add('front');show(p,side(p,to<at,true));talk(p,'咕嚕～好喝！',1400);await wait(1500);p.el.classList.remove('front')}
await walk(p,at,to);p.el.remove();layout()}
async function serve(p){serving=queue=true;$('queue').className='lock';p.el.classList.add('front');layout();let got=false;
const can=D.map((d,i)=>i).filter(i=>stock[i]>0);
if(!can.length){talk(p,'全部賣完了！');await wait(1500)}
else{const i=pick(can),d=D[i];let coins=[50];if(Math.random()<.3){coins=[];for(let r=d[4];r>0;){const v=r>=10?10:5;coins.push(v);r-=v}}
for(const v of coins){money+=v;update();talk(p,'投幣 '+v+' 元');say('同學投入 '+v+' 元');await wait(650)}
talk(p,'我要'+d[0]+'！');await wait(900);await buy(i);const mine=drinks[drinks.length-1];
if(money){talk(p,'找零 '+money+' 元');say('找零 '+money+' 元');money=0;update();await wait(1000)}
if(mine){take(mine);p.cup=d;got=true;talk(p,'拿到了～');await wait(800)}}
queue=false;$('queue').className='';say('請投幣');update();await leave(p,got&&Math.random()<.5);serving=false}
setInterval(function tick(){if(!alive())return;const now=Date.now();
if(--due<=0){due=rand(45,60);const n=1+(Math.random()*3|0);for(let k=0;k<n;k++)setTimeout(()=>alive()&&arrive(),k*900)}
const p=list[0],jam=jammed();list.forEach(q=>q.el.classList.toggle('dim',jam));
if(!p||!p.ready||serving)return;
if(jam){if(now>talkAt){talkAt=now+3500;talk(pick(list.filter(q=>q.ready)),pick(['快點拿飲料啦！','取物口塞住了，快拿走～','後面還在排隊耶！','幫忙拿一下飲料嘛！']),2800)}return}
if(!busy&&!money&&now-lastAct>5000)serve(p);
else if(money&&now-lastAct>20000&&now>talkAt){talkAt=now+8000;talk(p,'還沒選好嗎～')}},1000);
$('inside').closest('.machine').addEventListener('click',()=>{if(!queue)lastAct=Date.now()},true);
const machine=$('inside').closest('.machine');
const fit=()=>{if(!alive())return;const w=machine.parentElement.clientWidth-8;machine.style.zoom=Math.min(1,w/500);machine.style.margin='auto'};
new ResizeObserver(fit).observe(machine.parentElement);fit();
build();setup();requestAnimationFrame(t=>{last=t;loop(t)});

offs.push(()=>clearInterval(iv));
};
if(window.Matter)run();else{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js';s.onload=run;s.onerror=()=>api.fail('物理引擎載入失敗，請重新整理頁面');document.head.append(s)}
},
unmount(){if(stop){stop();stop=null}}
};
})();
