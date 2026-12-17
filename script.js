const DATA={
 brand:"Japo", fullName:"Jaspher Jules S. Sales",
 heroDesc:"I build websites and apps with code, and I design T-shirts and graphics. This is where both sides of my work live.",
 about:{
  intro:"[YOUR BIO] — a few sentences on your interest in technology, design and learning.",
  fields:[["Full name","[YOUR FULL NAME]"],["Location","[YOUR LOCATION]"],["Education","[YOUR EDUCATION]"],["Specialization","[YOUR CURRENT ROLE OR SPECIALIZATION]"],["Interests","Web development, graphic design, T-shirt design, minimalist aesthetics (add more)"],["Hobbies","[YOUR HOBBIES]"]]},
 // Built from github.com/japowww. Set image:"url" to show a screenshot, live:"url" for a demo link.
 projects:[
  {name:"Event-Driven Applets",cat:"Interactive apps",desc:"A set of small browser applets built around events: a Leaflet map, a weather lookup using the OpenWeather API, a to-do list, basic events, dynamic cards, a gallery and an event logger.",tech:["HTML","JavaScript","Bootstrap","Leaflet","OpenWeather API"],repo:"https://github.com/japowww/IT24B_EVENT-DRIVEN",live:"",image:""},
  {name:"Food Findings",cat:"Websites",desc:"A multi-page Bootstrap website with separate pages and photo sets for each listed food place, plus About, Contact and Members pages.",tech:["HTML","CSS","JavaScript","Bootstrap"],repo:"https://github.com/japowww/WEBSITE",live:"",image:""},
  {name:"EXIF Photo Plotter",cat:"Maps & data",desc:"A Leaflet page that reads EXIF data from uploaded photos and plots them on a map with road paths between them.",tech:["HTML","JavaScript","Leaflet","OSRM routing","Bootstrap"],repo:"https://github.com/japowww/Practice-101",live:"",image:""},
  {name:"Sales & Tribute Pages",cat:"Practice",desc:"JavaScript practice built on classes such as FoodRating and NBAPlayer, alongside an HTML/CSS tribute page.",tech:["HTML","CSS","JavaScript"],repo:"https://github.com/japowww/IT24B-SALESJ",live:"",image:""},
  {name:"Student Information",cat:"Practice",desc:"JavaScript data-structure practice, shown on a Student Information page.",tech:["HTML","JavaScript"],repo:"https://github.com/japowww/IT21B",live:"",image:""}],
 designIntro:"[YOUR DESIGN STATEMENT] — what you make, who it’s for, and the ideas behind it.",
 tees:[
  {title:"[DESIGN TITLE 1]",kind:"Typography tee",tone:"#E5E5E5",ink:"#252525",desc:"[DESIGN DESCRIPTION]",tools:"[TOOLS USED]",front:"",back:""},
  {title:"[DESIGN TITLE 2]",kind:"Graphic artwork",tone:"#252525",ink:"#F2F2F2",desc:"[DESIGN DESCRIPTION]",tools:"[TOOLS USED]",front:"",back:""},
  {title:"[DESIGN TITLE 3]",kind:"Design experiment",tone:"#C0C0C0",ink:"#252525",desc:"[DESIGN DESCRIPTION]",tools:"[TOOLS USED]",front:"",back:""}],
 skills:{
  Development:[["Languages","HTML","CSS","JavaScript"],["Frontend","Bootstrap","Leaflet maps","DOM events"],["Backend","[ADD IF APPLICABLE]"],["Web technologies","Fetch / public APIs (OpenWeather), JSON"],["Tools","Git, GitHub","[ADD MORE]"]],
  Design:[["Graphic design","[ADD YOUR TOOLS]"],["Typography","[ADD]"],["Layout composition","[ADD]"],["T-shirt & apparel design","[ADD]"],["Visual communication","[ADD]"]]},
 process:[["Discover","Understanding the idea and its purpose."],["Explore","Researching and experimenting with concepts."],["Create","Turning ideas into functional or visual work."],["Refine","Improving details and polishing the result."]],
 email:"[YOUR EMAIL]",
 social:[["GitHub","https://github.com/japowww"],["Facebook","[YOUR FACEBOOK]"],["Instagram","[YOUR INSTAGRAM]"],["LinkedIn","[YOUR LINKEDIN]"],["Other","[OTHER PLATFORM]"]]
};
/* ================================================== */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isUrl=u=>/^https?:\/\//.test(u);
$("#brand").textContent=DATA.brand;$("#fbrand").textContent=DATA.brand;
$("#heroName").textContent=DATA.fullName;$("#heroDesc").textContent=DATA.heroDesc;
$("#copy").textContent="© "+new Date().getFullYear()+" "+DATA.fullName;
$("#aboutIntro").textContent=DATA.about.intro;
$("#aboutList").innerHTML=DATA.about.fields.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${/^\[/.test(v)?`<span class="ph">${esc(v)}</span>`:esc(v)}</dd></div>`).join("");
$("#designIntro").textContent=DATA.designIntro;
const nav=[["About","about"],["Works","works"],["Design","design"],["Skills","skills"],["Process","process"],["Contact","contact"]];
$("#links").innerHTML=nav.map(([l,id])=>`<li><a href="#${id}">${l}</a></li>`).join("");
/* projects */
const cats=["All",...new Set(DATA.projects.map(p=>p.cat))];
$("#filters").innerHTML=cats.map((c,i)=>`<button aria-pressed="${i==0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
$("#workGrid").innerHTML=DATA.projects.map(p=>`<article class="card" data-c="${esc(p.cat)}"><div class="shot">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)} screenshot" loading="lazy">`:`<div class="pv">[PROJECT PREVIEW IMAGE]<br>Add a screenshot of ${esc(p.name)}</div>`}</div><span class="cat">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><ul class="tags">${p.tech.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><div class="lnk"><a href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub repo</a>${p.live?`<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo</a>`:`<span class="off">Live demo: [ADD LINK]</span>`}</div></article>`).join("");
$("#workNote").textContent="Projects are drawn from my public GitHub repositories. Descriptions come from each repo’s files; none of these repos has a README with more detail, so add screenshots and live links in the data block at the top of this file.";
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 document.querySelectorAll("#filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
 document.querySelectorAll(".card").forEach(c=>c.hidden=b.dataset.c!=="All"&&c.dataset.c!==b.dataset.c)});
/* tees */
function tee(t,side){
 if(side==="front"&&t.front)return`<img src="${esc(t.front)}" alt="${esc(t.title)} front" style="width:100%;height:100%;object-fit:cover">`;
 if(side==="back"&&t.back)return`<img src="${esc(t.back)}" alt="${esc(t.title)} back" style="width:100%;height:100%;object-fit:cover">`;
 const body=side==="front"?`<text x="200" y="215" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-weight="700" font-size="28" fill="${t.ink}">[YOUR</text><text x="200" y="247" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-weight="700" font-size="28" fill="${t.ink}">DESIGN]</text><rect x="168" y="266" width="64" height="8" fill="#E8D44D"/>`:`<rect x="150" y="150" width="100" height="1.5" fill="${t.ink}"/><text x="200" y="185" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" fill="${t.ink}">[BACK PRINT]</text>`;
 return`<svg viewBox="0 0 400 440" role="img" aria-label="${esc(t.title)} ${side} placeholder mockup"><path d="M135 50l-100 55 38 62 40-22v225h174V145l40 22 38-62-100-55q-15 30-65 30t-65-30z" fill="${t.tone}" stroke="#454545" stroke-width="2"/>${body}</svg>`}
$("#teeGrid").innerHTML=DATA.tees.map((t,i)=>`<article class="tee" data-i="${i}" data-s="front"><div class="stage">${tee(t,"front")}</div><div class="row"><h3>${esc(t.title)}</h3><button class="flip" aria-pressed="false">View back</button></div><p>${esc(t.kind)}. ${esc(t.desc)}</p><p>Tools: ${esc(t.tools)}</p></article>`).join("");
$("#teeGrid").addEventListener("click",e=>{const b=e.target.closest(".flip");if(!b)return;const a=b.closest(".tee"),s=a.dataset.s==="front"?"back":"front";a.dataset.s=s;a.querySelector(".stage").innerHTML=tee(DATA.tees[a.dataset.i],s);b.textContent=s==="front"?"View back":"View front";b.setAttribute("aria-pressed",s==="back")});
/* skills */
$("#skillGrid").innerHTML=Object.entries(DATA.skills).map(([k,g])=>`<div><h3>${k}</h3>${g.map(([n,...v])=>`<div class="grp"><b>${esc(n)}</b>${v.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`).join("")}</div>`).join("");
$("#steps").innerHTML=DATA.process.map(([t,d],i)=>`<li><div class="n">${i+1}</div><h3>${t}</h3><p>${d}</p></li>`).join("");
/* contact */
const m=$("#mail");m.textContent=DATA.email;m.href=DATA.email.includes("@")?"mailto:"+DATA.email:"#contact";
const soc=DATA.social.map(([n,u])=>isUrl(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`:`<a href="#contact" title="Add your link in DATA.social">${n} ${esc(u)}</a>`);
$("#soc").innerHTML=soc.map(s=>`<li>${s}</li>`).join("");
$("#fsoc").innerHTML=DATA.social.filter(s=>isUrl(s[1])).map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
$("#toTop").onclick=()=>scrollTo({top:0});
/* mobile nav */
const bg=document.querySelector(".burger"),ul=$("#links");
bg.onclick=()=>{const o=ul.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
ul.addEventListener("click",e=>{if(e.target.closest("a")){ul.classList.remove("open");bg.setAttribute("aria-expanded",false)}});
/* active section indicator */
const links=[...document.querySelectorAll(".links a")];
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe&&document.querySelectorAll("main section[id]").forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+s.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe(s));
/* cursor dot (mouse only) */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const d=$("#dot");
 addEventListener("mousemove",e=>{d.style.opacity=1;d.style.left=e.clientX+"px";d.style.top=e.clientY+"px"});
 document.addEventListener("mouseover",e=>d.classList.toggle("big",!!e.target.closest(".shot,.stage")))}