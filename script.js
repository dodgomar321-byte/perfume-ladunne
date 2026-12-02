(function(){var t;function endIntro(){try{clearTimeout(t);var e=document.getElementById("intro");document.body.style.overflow="";if(!e)return;e.classList.add("out");e.style.pointerEvents="none";setTimeout(function(){try{e.remove()}catch(x){e.style.display="none"}},700)}catch(x){var q=document.getElementById("intro");if(q)q.style.display="none"}}window.endIntro=endIntro;try{document.body.style.overflow="hidden";t=setTimeout(endIntro,3800);var k=document.querySelector("#intro .sk");if(k){k.addEventListener("click",endIntro);k.addEventListener("touchend",function(ev){ev.preventDefault();endIntro()})}}catch(x){endIntro()}})();
[].forEach.call(document.querySelectorAll("[data-s]"),function(e){var u=IMG[e.getAttribute("data-s")];if(e.tagName=="IMG")e.src=u;else e.style.backgroundImage="url("+u+")"});document.documentElement.style.setProperty("--story","url("+IMG["scene_oud.jpg"]+")");;
// ===== Edit these =====
var WHATSAPP="201025006335"; // shop number, international format, no +
var CUR="EGP";
var P=[
{id:5,cols:[0],n:"Aurore",nA:"أورور",c:"w",b:"aurore",d:"A floating amber flacon with a swept gold cap. Warm jasmine and rose open over a glowing golden amber base.",dA:"قارورة عنبرية بغطاء ذهبي منحني. ياسمين وورد دافي فوق قاعدة عنبر ذهبي مشعة.",nt:"Rose · Jasmine · Golden amber",ntA:"ورد · ياسمين · عنبر ذهبي",p:[1750,2800],tag:"Signature",tagA:"التوقيع"},
{id:1,cols:[0],n:"Oud Royal",nA:"عود رويال",c:"u",b:"oud",d:"Deep oud softened by amber and smooth leather. Rich, warm and built to last from morning to midnight.",dA:"عود عميق بنعومة العنبر والجلد. غني ودافي وثابت من الصبح لنص الليل.",nt:"Oud · Amber · Leather",ntA:"عود · عنبر · جلد",p:[1450,2400],tag:"Best seller",tagA:"الأكثر مبيعاً"},
{id:2,cols:[0],n:"Noir Intense",nA:"نوار إنتنس",c:"m",b:"noir",d:"Black oud and cool vetiver wrapped in gold musk. Dark, confident and made for the evening.",dA:"عود أسود وفيتيفر منعش ملفوف بمسك ذهبي. غامض وواثق ومناسب للسهرة.",nt:"Black oud · Vetiver · Gold musk",ntA:"عود أسود · فيتيفر · مسك ذهبي",p:[1650,2700]},
{id:3,cols:[0],n:"Diamant",nA:"دياما",c:"w",b:"diamant",d:"A faceted crystal bottle that catches the light. Rose and jasmine over soft white amber.",dA:"زجاجة كريستال بأوجه تلمع مع الضوء. ورد وياسمين فوق عنبر أبيض ناعم.",nt:"Rose · Jasmine · White amber",ntA:"ورد · ياسمين · عنبر أبيض",p:[1850,2950],tag:"New",tagA:"جديد"},
{id:4,cols:[0,3,1],n:"Ambré Soie",nA:"أمبريه سواي",c:"u",b:"ambre",d:"Saffron and tonka bean melt into a smooth amber trail. Soft, golden and easy to wear every day.",dA:"زعفران وتونكا يدوبوا في أثر عنبر ناعم. دافي وذهبي وخفيف للاستعمال اليومي.",nt:"Amber · Tonka · Saffron",ntA:"عنبر · تونكا · زعفران",p:[1350,2200]},
];
var COL=[{k:"",n:"Amber",nA:"عنبري",h:"#d99b45"},{k:"_rose",n:"Rose",nA:"وردي",h:"#e58aa6"},{k:"_blue",n:"Blue",nA:"أزرق",h:"#5b8fe0"},{k:"_gold",n:"Gold",nA:"ذهبي",h:"#e6cf8e"}];
function imgsrc(k){return window.IMG?IMG[k]:k}
function pimg(p,k){return imgsrc("b_"+p.b+COL[k].k+".png")}
function pk(id){return selC[id]!==undefined?selC[id]:(P.find(function(x){return x.id==id}).dk||0)}
var T={
en:{ab:"Anatomy of a flacon",ah:"Every detail, on purpose.",a1t:"Atomiser",a1d:"Fine mist, even spray",a2t:"Collar",a2d:"Brushed brass, set by hand",a3t:"Label",a3d:"Linen-textured paper",a4t:"Glass",a4d:"Faceted, heavy, catches the light",db:"What happens on skin",nav1:"Collection",nav2:"Our Story",nav3:"Why Us",nav4:"FAQ",cart:"Cart",eb:"Maison de Parfum · Since 2026",h1:"The scent<br>that <em>speaks</em><br>before you do.",hp:"Rare oud, amber and musk, blended in small batches and made to last from morning to midnight.",shop:"Shop the collection",colh:"The Collection",colp:"Eau de Parfum · 50 ml / 100 ml",f0:"All",f1:"For Him",f2:"For Her",f3:"Unisex",sb:"Our Story",sh:"Crafted slowly. Worn boldly.",s1:"Every LADUNNE fragrance starts with raw materials chosen one by one: Cambodian oud, Bulgarian rose, Indian sandalwood.",s2:"We blend in small batches and rest each one for 30 days, so the scent opens soft and stays with you for 12 hours or more.",shop2:"Find your scent",p1:"Top",p1d:"Bergamot · Saffron · Pink pepper",p2:"Heart",p2d:"Rose · Jasmine · Leather",p3:"Base",p3d:"Oud · Amber · Musk · Vanilla",wh:"Why LADUNNE",w1:"12h+ Longevity",w1d:"High oil concentration",w2:"100% Original",w2d:"Sealed, authentic bottles",w3:"Gift Ready",w3d:"Premium box and card",w4:"Fast Delivery",w4d:"Across Egypt, 2 to 4 days",fh:"Questions",q1:"How long does the scent last?",a1:"On skin, 8 to 12 hours. On clothes, longer.",q2:"How do I order?",a2:"Add to cart, then send the order on WhatsApp. We confirm and arrange delivery.",q3:"Can I exchange a bottle?",a3:"Yes, within 7 days if the bottle is unopened.",ft:"Luxury perfumes, made to be remembered.",total:"Total",co:"Order on WhatsApp",add:"Add to cart",empty:"Your cart is empty",tk:["Free shipping over 3000 EGP","100% original","Gift packaging","Cash on delivery"],msg:"Hello LADUNNE, I would like to order:",tl:"Total",D:[["8:00","Bright <em>opening</em>","Bergamot, saffron and pink pepper, fresh and sparkling."],["13:00","Warm <em>heart</em>","Rose and jasmine open, with a soft leather edge."],["20:00","A warm <em>afterglow</em>","Oud, amber and musk. Dry, deep, and it stays when everything else is gone."]]},
ar:{ab:"تفاصيل الزجاجة",ah:"كل تفصيلة بقصد.",a1t:"البخاخ",a1d:"رذاذ ناعم ومتوازن",a2t:"الطوق",a2d:"نحاس مصقول، متركّب بإيد",a3t:"الليبل",a3d:"ورق بملمس الكتان",a4t:"الزجاج",a4d:"مُسنّن وتقيل وبيلمع مع الضوء",db:"إيه اللي بيحصل على الجلد",nav1:"المجموعة",nav2:"قصتنا",nav3:"ليه احنا",nav4:"أسئلة",cart:"السلة",eb:"دار عطور · من 2026",h1:"ريحة<br><em>تتكلم</em> قبل<br>ما تتكلم.",hp:"عود وعنبر ومسك نادر، متحضّر على دفعات صغيرة ويفضل معاك من الصبح لحد آخر الليل.",shop:"تسوّق المجموعة",colh:"المجموعة",colp:"أو دو بارفان · 50 مل / 100 مل",f0:"الكل",f1:"رجالي",f2:"حريمي",f3:"للجنسين",sb:"قصتنا",sh:"بتتصنع بهدوء. وبتتلبس بثقة.",s1:"كل عطر من لادون بيبدأ بخامات مختارة واحدة واحدة: عود كمبودي، ورد بلغاري، وصندل هندي.",s2:"بنحضّر على دفعات صغيرة وبنسيب كل دفعة 30 يوم، فالريحة تفتح هادية وتفضل 12 ساعة أو أكتر.",shop2:"اكتشف ريحتك",p1:"القمة",p1d:"برغموت · زعفران · فلفل وردي",p2:"القلب",p2d:"ورد · ياسمين · جلد",p3:"القاعدة",p3d:"عود · عنبر · مسك · فانيليا",wh:"ليه لادون",w1:"ثبات +12 ساعة",w1d:"تركيز زيوت عالي",w2:"أصلي 100%",w2d:"زجاجات أصلية مقفولة",w3:"جاهز هدية",w3d:"علبة فاخرة وكارت",w4:"توصيل سريع",w4d:"لكل مصر، من 2 لـ 4 أيام",fh:"أسئلة شائعة",q1:"الريحة بتثبت قد إيه؟",a1:"على الجلد من 8 لـ 12 ساعة، وعلى الهدوم أكتر.",q2:"أطلب إزاي؟",a2:"ضيف للسلة وابعت الطلب على واتساب، هنأكد معاك ونرتب التوصيل.",q3:"ممكن أستبدل الزجاجة؟",a3:"أيوه خلال 7 أيام لو الزجاجة لسه مفتوحة ما اتفتحتش.",ft:"عطور فاخرة، متعملة عشان تتفتكر.",total:"الإجمالي",co:"اطلب على واتساب",add:"أضف للسلة",empty:"السلة فاضية",tk:["شحن مجاني فوق 3000 جنيه","أصلي 100%","تغليف هدايا","الدفع عند الاستلام"],msg:"أهلاً لادون، عايز أطلب:",tl:"الإجمالي",D:[["8:00","افتتاحية <em>منعشة</em>","برغموت وزعفران وفلفل وردي، فريش ولامع."],["13:00","قلب <em>دافي</em>","الورد والياسمين بيفتحوا مع لمسة جلد ناعمة."],["20:00","وهج <em>دافي</em> في الآخر","عود وعنبر ومسك. عميقة وناشفة وبتفضل لما كل حاجة تروح."]]}
};
var lang="en",flt="all",cart=[],sel={},selC={};
function bt(c,id){var p=P.find(function(x){return x.id==id});return '<img class="pb" src="'+pimg(p,pk(id))+'" alt="">'}
function btOld(c,id){return '<svg viewBox="0 0 100 160"><rect x="40" y="6" width="20" height="24" rx="2" fill="#b08a4e"/><rect x="36" y="28" width="28" height="8" fill="#8a6a3a"/><rect x="14" y="36" width="72" height="116" rx="9" fill="'+c+'" stroke="#c9a66b" stroke-width="1"/><rect x="21" y="44" width="6" height="100" rx="3" fill="#fff" opacity=".1"/><rect x="30" y="70" width="40" height="46" fill="none" stroke="#c9a66b" stroke-width=".7"/><text x="50" y="96" text-anchor="middle" font-family="Georgia" font-size="9" letter-spacing="2" fill="#e8d3a6">LADUNNE</text><text x="50" y="108" text-anchor="middle" font-family="Georgia" font-size="4" letter-spacing="1.5" fill="#c9a66b">N° 0'+id+'</text></svg>'}
function fmt(n){return n.toLocaleString("en-US")+" "+(lang=="ar"?"ج.م":CUR)}
function grid(){var h="";P.forEach(function(p){if(flt!="all"&&p.c!=flt)return;var s=sel[p.id]||0;
h+='<div class="card rv in" onclick="openM('+p.id+')">'+(p.tag?'<span class="tag">'+(lang=="ar"?p.tagA:p.tag)+'</span>':'')+bt(p.col,p.id)+'<h3>'+(lang=="ar"?p.nA:p.n)+'</h3><div class="nt">'+(lang=="ar"?p.ntA:p.nt)+'</div><div class="sz"><button class="'+(s==0?'on':'')+'" onclick="sz('+p.id+',0)">50ml</button><button class="'+(s==1?'on':'')+'" onclick="sz('+p.id+',1)">100ml</button></div><div class="pr">'+fmt(p.p[s])+'</div><button class="btn sm" onclick="add('+p.id+')">'+T[lang].add+'</button></div>'});
document.getElementById("grid").innerHTML=h}
function sz(id,i){sel[id]=i;grid()}
function add(id,q){q=q||1;var s=sel[id]||0,k=pk(id),f=cart.find(function(x){return x.id==id&&x.s==s&&x.k==k});if(f)f.q+=q;else cart.push({id:id,s:s,k:k,q:q});closeM();draw();document.getElementById("dr").classList.add("open")}
function draw(){var h="",t=0,n=0;cart.forEach(function(c,i){var p=P.find(function(x){return x.id==c.id});var l=p.p[c.s]*c.q;t+=l;n+=c.q;h+='<div class="it"><div>'+(lang=="ar"?p.nA:p.n)+' <small>'+COL[c.k||0][lang=="ar"?"nA":"n"]+' · '+(c.s?"100ml":"50ml")+' × '+c.q+'</small></div><div>'+fmt(l)+' <button onclick="rm('+i+')">✕</button></div></div>'});
document.getElementById("items").innerHTML=h||'<p style="color:var(--mut)">'+T[lang].empty+'</p>';document.getElementById("tt").textContent=fmt(t);var b=document.getElementById("cc");b.textContent=n;b.style.display=n?"flex":"none"}
function rm(i){cart.splice(i,1);draw()}
function wa(txt){return "https://wa.me/"+WHATSAPP+(txt?"?text="+encodeURIComponent(txt):"")}
document.getElementById("co").onclick=function(){if(!cart.length)return;var m=T[lang].msg+"\n",t=0;cart.forEach(function(c){var p=P.find(function(x){return x.id==c.id});t+=p.p[c.s]*c.q;m+="- "+(lang=="ar"?p.nA:p.n)+" ("+COL[c.k||0][lang=="ar"?"nA":"n"]+", "+(c.s?"100ml":"50ml")+") x"+c.q+"\n"});m+=T[lang].tl+": "+fmt(t);window.open(wa(m),"_blank")};
function setLang(l){lang=l;if(document.getElementById("md").classList.contains("open"))drawM();if(window.reelTxt)reelTxt();var d=document.documentElement;d.lang=l;d.dir=l=="ar"?"rtl":"ltr";document.body.className=l=="ar"?"ar":"";
document.querySelectorAll("[data-t]").forEach(function(e){var k=e.getAttribute("data-t");if(T[l][k]!==undefined&&typeof T[l][k]=="string")e.innerHTML=T[l][k]});
document.getElementById("lang").textContent=l=="ar"?"EN":"عربي";
var tk=T[l].tk.map(function(x){return "<span>"+x+"</span>"}).join("");document.getElementById("tk").innerHTML=tk+tk+tk+tk;
var f=document.querySelectorAll("#flt button");f.forEach(function(b){b.className=b.dataset.f==flt?"on":""});grid();draw()}

var ML={en:{col:"Colour",size:"Size",qty:"Quantity",add:"Add to cart",sim:"Similar scents",close:"Close"},ar:{col:"اللون",size:"الحجم",qty:"الكمية",add:"أضف للسلة",sim:"عطور مشابهة",close:"إغلاق"}};
var mid=0,mq=1;
function openM(id){mid=id;mq=1;drawM();document.getElementById("md").classList.add("open");document.body.style.overflow="hidden"}
function closeM(){document.getElementById("md").classList.remove("open");document.body.style.overflow=""}
function drawM(){var p=P.find(function(x){return x.id==mid}),a=lang=="ar",t=ML[lang],s=sel[mid]||0,k=pk(mid);
var sw=p.cols.map(function(i){var c=COL[i];return '<button class="sw'+(i==k?' on':'')+'" style="background:'+c.h+'" title="'+(a?c.nA:c.n)+'" onclick="mc('+i+')"></button>'}).join("");
var sim=P.filter(function(x){return x.id!=mid}).slice(0,4).map(function(x){return '<button class="sm" onclick="openM('+x.id+')"><img src="'+pimg(x,x.dk||0)+'" alt=""><span>'+(a?x.nA:x.n)+'</span></button>'}).join("");
document.getElementById("mdb").innerHTML='<div class="mi"><img id="mimg" src="'+pimg(p,k)+'" alt=""></div><div class="mt">'+(p.tag?'<div class="k">'+(a?p.tagA:p.tag)+'</div>':'')+'<h3>'+(a?p.nA:p.n)+'</h3><div class="nt">'+(a?p.ntA:p.nt)+'</div>'+(p.cols.length>1?'<div class="lb">'+t.col+' · <b>'+(a?COL[k].nA:COL[k].n)+'</b></div><div class="sws">'+sw+'</div>':'')+'<div class="lb">'+t.size+'</div><div class="sz"><button class="'+(s==0?'on':'')+'" onclick="ms(0)">50ml</button><button class="'+(s==1?'on':'')+'" onclick="ms(1)">100ml</button></div><div class="pr">'+fmt(p.p[s]*mq)+'</div><div class="qr"><div class="qt"><button onclick="mqq(-1)">−</button><b>'+mq+'</b><button onclick="mqq(1)">+</button></div><button class="btn fill" onclick="add('+mid+','+mq+')">'+t.add+'</button></div><div class="lb" style="margin-top:22px">'+t.sim+'</div><div class="sims">'+sim+'</div></div>';
document.getElementById("mdx").setAttribute("aria-label",t.close)}
function mc(i){selC[mid]=i;grid();drawM()}
function ms(i){sel[mid]=i;grid();drawM()}
function mqq(d){mq=Math.max(1,Math.min(9,mq+d));drawM()}
document.getElementById("md").onclick=function(e){if(e.target.id=="md")closeM()};document.getElementById("mdx").onclick=closeM;
addEventListener("keydown",function(e){if(e.key=="Escape")closeM()});
(function(){var el=document.getElementById("mdb");el.addEventListener("pointermove",function(e){var i=document.getElementById("mimg");if(!i||e.pointerType=="touch")return;var r=i.parentNode.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(Math.abs(x)>.7)return;i.style.transform="perspective(700px) rotateY("+x*18+"deg) rotateX("+-y*12+"deg)"});el.addEventListener("pointerleave",function(){var i=document.getElementById("mimg");if(i)i.style.transform=""})})();
document.getElementById("lang").onclick=function(){setLang(lang=="en"?"ar":"en")};
document.getElementById("flt").onclick=function(e){if(e.target.dataset.f){flt=e.target.dataset.f;setLang(lang)}};
document.getElementById("cb").onclick=function(){document.getElementById("dr").classList.add("open")};
document.getElementById("cl").onclick=function(){document.getElementById("dr").classList.remove("open")};
document.getElementById("wab").href=wa("");document.getElementById("fwa").href=wa("");
window.addEventListener("scroll",function(){document.getElementById("nav").classList.toggle("sc",scrollY>40)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
setLang("en");

function day(){var v=+document.getElementById("rg").value,i=v<34?0:v<67?1:2,d=T[lang].D[i];
document.getElementById("clk").textContent=d[0];document.getElementById("dtt").innerHTML=d[1];document.getElementById("ddd").textContent=d[2];
var path=document.querySelector(".curve path"),L=path.getTotalLength(),pt=path.getPointAtLength(L*v/100),dot=document.getElementById("dot");dot.setAttribute("cx",pt.x);dot.setAttribute("cy",pt.y)}
document.getElementById("rg").oninput=day;
var _sl=setLang;setLang=function(l){_sl(l);day()};
// scroll film: bottle and petals react to scroll
var hero=document.querySelector(".hero"),bs=document.querySelector(".stage"),pet=[],tx=0,ty=0,cx=0,cy=0;
var cv=document.createElement("canvas");cv.id="dust";hero.insertBefore(cv,hero.firstChild);var g=cv.getContext("2d"),W=0,H=0,mob=innerWidth<900,N=mob?12:28,ps=[];
function rs(){var r=hero.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height}rs();addEventListener("resize",rs);
for(var k=0;k<N;k++)ps.push({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.00025+.00008,a:Math.random()*.6+.2,z:Math.random()});
for(var i=0;i<(mob?4:7);i++){var e=document.createElement("div");e.className="petal";e.style.left=(8+i*13)+"%";e.style.top=(10+(i*37)%70)+"%";e.style.opacity=.25+(i%3)*.15;hero.appendChild(e);pet.push(e)}
hero.style.perspective="1200px";
var bts=document.querySelectorAll(".bt"),NM=["Aurore","Oud Royal","Noir Intense","Diamant","Ambré Soie"],cur=0,hn=document.getElementById("hn");
function show(n){bts[cur].classList.remove("on");cur=n%bts.length;bts[cur].classList.add("on");hn.textContent=NM[cur]}show(0);
setInterval(function(){if(vis&&!document.hidden)show(cur+1)},3800);
addEventListener("pointermove",function(e){if(e.pointerType=="touch")return;tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
addEventListener("deviceorientation",function(e){if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/25));ty=Math.max(-1,Math.min(1,(e.beta-50)/25))},{passive:true});
var vis=true;var io2=new IntersectionObserver(function(es){vis=es[0].isIntersecting});io2.observe(hero);
var t0=0;
var fr=0;function film(t){requestAnimationFrame(film);if(!vis||document.hidden)return;if(mob&&(fr++&1))return;
cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;var y=Math.min(scrollY,900),sw=Math.sin(t/1400);
bs.style.transform="translate3d("+(cx*16)+"px,"+(Math.sin(t/900)*8-y*.15)+"px,0) rotateY("+(cx*14+sw*6)+"deg) rotateX("+(-cy*8)+"deg) rotate("+(y*.01)+"deg)";
var gl=document.querySelector(".glow");gl.style.transform="translate3d(calc(-50% + "+(-cx*30)+"px),calc(-50% + "+(-cy*20)+"px),0)";
pet.forEach(function(e,i){var d=1+i*.35;e.style.transform="translate3d("+(Math.sin(t/1500+i)*14-cx*20*d)+"px,"+(-y*(.1+i*.05)+Math.cos(t/1200+i)*10-cy*14*d)+"px,0) rotate("+(i*40+y*.2+t*.01)+"deg)"});
g.clearRect(0,0,W,H);for(var q=0;q<ps.length;q++){var p=ps[q];p.y-=p.v*16;if(p.y<0){p.y=1;p.x=Math.random()}
var px=p.x*W-cx*30*p.z,py=p.y*H-cy*20*p.z;g.globalAlpha=p.a*(.5+.5*Math.sin(t/700+q));g.fillStyle="#e8d3a6";g.beginPath();g.arc(px,py,p.r,0,6.283);g.fill()}}
requestAnimationFrame(film);
day();
(function(){var rl=document.getElementById("reel"),rb=[].slice.call(rl.querySelectorAll(".rb")),bg=[].slice.call(rl.querySelectorAll(".rbg")),ar=rl.querySelectorAll(".rarc"),dots=rl.querySelectorAll("#rn i"),rk=document.getElementById("rk"),rh=document.getElementById("rh"),rp=document.getElementById("rp"),rt=rl.querySelector(".rt"),order=[5,1,2,3,4],ra=false,rcur=-1,rv=false;
new IntersectionObserver(function(e){rv=e[0].isIntersecting;if(rv)rq()}).observe(rl);
function txt(i){var p=P.filter(function(x){return x.id==order[i]})[0],a=lang=="ar";rk.textContent=p.tag?(a?p.tagA:p.tag):"";rh.textContent=a?p.nA:p.n;rp.textContent=a?p.ntA:p.nt}
window.reelTxt=function(){if(rcur>=0)txt(rcur)};
function upd(){ra=false;var r=rl.getBoundingClientRect(),h=r.height-innerHeight,pr=Math.max(0,Math.min(1,-r.top/h)),n=rb.length,f=pr*(n-1),idx=Math.round(f);
for(var i=0;i<n;i++){var d=i-f,ad=Math.abs(d),o=Math.max(0,Math.min(1,(.75-ad)/.4));var x=d*34,z=-ad*260,ry=d*-40;
rb[i].style.visibility=o>.02?"visible":"hidden";rb[i].style.opacity=o;rb[i].style.transform="translate3d("+x+"vw,"+(ad*4)+"vh,"+z+"px) rotateY("+ry+"deg) scale("+(1.08-ad*.25)+")"}
for(var j=0;j<bg.length;j++){bg[j].classList.toggle("on",j==Math.min(idx,3))}
ar[0].style.transform="translate3d("+(-pr*6)+"vw,0,-120px) scale("+(1+pr*.3)+")";ar[1].style.transform="translate3d(0,"+(pr*-3)+"vh,0) scale("+(1+pr*.12)+")";
rt.style.opacity=1-Math.min(1,Math.abs(f-idx)*2.2);rt.style.transform="translate3d(0,"+((f-idx)*40)+"px,0)";
if(idx!=rcur){rcur=idx;txt(idx);for(var k=0;k<dots.length;k++)dots[k].classList.toggle("on",k==idx)}}
function rq(){if(!ra){ra=true;requestAnimationFrame(upd)}}
addEventListener("scroll",function(){if(rv)rq()},{passive:true});addEventListener("resize",rq);rq()})();