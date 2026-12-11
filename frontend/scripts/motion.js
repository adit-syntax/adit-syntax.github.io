const menu = document.querySelector(".menu");
const toggle = byId("menu-toggle");
const veil = document.querySelector(".veil");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const island = create("span", "", "island");
island.innerHTML = '<span></span><small><b></b><i class="ring"></i></small>';
toggle.append(island);
const menuItems = [...byId("menu-links").children];
function updateMenu() {
  const open = toggle.getAttribute("aria-expanded") === "true";
  menu.classList.toggle("open", open);
  veil.hidden = !open;
  document.querySelector("main").inert = open;
}
new MutationObserver(updateMenu).observe(toggle, {attributes:true, attributeFilter:["aria-expanded"]});
veil.onclick = () => { setMenu(false); toggle.focus(); };
document.addEventListener("pointermove", event => {
  const eye = menu.querySelector(".mascot").getBoundingClientRect();
  const dx = event.clientX - eye.left - eye.width/2, dy = event.clientY - eye.top - eye.height/2;
  const distance = Math.max(60, Math.hypot(dx,dy));
  menu.style.setProperty("--ex", 5*dx/distance+"px");
  menu.style.setProperty("--ey", 5*dy/distance+"px");
});
const titles = ["Software Developer","Full-Stack Developer","AI Developer","Competitive Programmer"];
const role = document.querySelector(".role");
role.setAttribute("aria-label",titles.join(", "));
let roleIndex = 0;
const title = create("span","","role-layer");
title.setAttribute("aria-hidden","true");
function paintTitle(value) {
  title.replaceChildren(...Array.from(value, letter => create("span",letter)));
}
paintTitle(titles[0]);
role.replaceChildren(title);
const clearTitle = {opacity:1,filter:"blur(0px)"};
const blurredTitle = {opacity:0,filter:"blur(4px)"};
function animateLetters(entering) {
  const frames = entering ? [blurredTitle,clearTitle] : [clearTitle,blurredTitle];
  return Promise.all(Array.from(title.children, (letter,index) =>
    letter.animate(frames, {
      duration: entering ? 220 : 160,
      delay: index * 16,
      easing: entering ? "ease-out" : "ease-in",
      fill: entering ? "backwards" : "forwards"
    }).finished
  ));
}
let changingTitle = false;
async function rotateTitle() {
  if (changingTitle || reduced.matches || document.hidden) return;
  changingTitle = true;
  try {
    await animateLetters(false);
    roleIndex = (roleIndex + 1) % titles.length;
    paintTitle(titles[roleIndex]);
    await animateLetters(true);
  } finally {
    changingTitle = false;
  }
}
setInterval(rotateTitle,2600);
document.querySelectorAll(".timeline details").forEach(details => {
  const row = create("article"), button = create("button","","work-trigger"), reveal = create("div","","reveal"), inner=create("div");
  button.append(...details.querySelector("summary").childNodes);
  inner.append(details.querySelector("p")); reveal.append(inner); row.append(button,reveal); details.replaceWith(row);
  let hover=false,pinned=false;
  function paint(){row.classList.toggle("expanded",hover||pinned);button.setAttribute("aria-expanded",hover||pinned);}
  row.onpointerenter = e => {hover=e.pointerType==="mouse";paint()};
  row.onpointerleave = () => {hover=false;paint()};
  button.onclick=()=>{pinned=!pinned;paint()}; paint();
});
const quote=document.querySelector("#thought blockquote");
const quotations = [
  ["What I cannot create, I do not understand.", "Richard Feynman"],
  ["We can only see a short distance ahead, but we can see plenty there that needs to be done.", "Alan Turing"],
  ["Thus, programs must be written for people to read, and only incidentally for machines to execute.", "Harold Abelson and Gerald Jay Sussman"],
  ["Simple is better than complex.", "Tim Peters"],
  ["The test of all knowledge is experiment.", "Richard Feynman"]
];
let previousQuote;
try { previousQuote = localStorage.getItem("portfolio-last-quote"); } catch {}
const candidates = quotations.filter(([line]) => line !== previousQuote);
const [line,author] = candidates[Math.floor(Math.random()*candidates.length)];
try { localStorage.setItem("portfolio-last-quote",line); } catch {}
document.querySelector("#thought figcaption").textContent = author;
const words = ("“"+line+"”").split(" ").map(word => create("span",word));
quote.replaceChildren(...words.flatMap((word,index) => index ? [" ",word] : [word]));
const sections=[...document.querySelectorAll("main>section,footer")];
function progress(){
  const fraction=Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
  const current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).at(-1);
  const label=current?.querySelector("h2")?.textContent||"Home";
  island.firstChild.textContent=(current?.id==="contact"?"Contact":label);
  island.querySelector("b").textContent=Math.round(100*fraction)+"%";
  document.documentElement.style.setProperty("--progress",fraction*360+"deg");
  menu.classList.toggle("scrolled",scrollY>170);
  menuItems.forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+(current?.id||"main")||a.hash==="#main"&&label==="Home"));
  byId("page-up").hidden=scrollY<320;
  const fill=(innerHeight*.88-quote.getBoundingClientRect().top)/Math.max(100,innerHeight*.25);
  words.forEach((w,i)=>w.style.setProperty("--tone",Math.round(55+200*Math.min(1,Math.max(0,fill*words.length-i)))));
}
addEventListener("scroll",progress,{passive:true});addEventListener("resize",progress);progress();
byId("page-up").onclick=()=>window.scrollTo({top:0,behavior:reduced.matches?"instant":"smooth"});
const notes = [
  ["RailFlow","Reserving the last seat","What happens when two booking requests compete for the same inventory?","RailFlow is my in-progress reservation engine. A booking touches both seat inventory and payment. Redis locks coordinate competing requests, and an optimistic version check lets the inventory service detect a stale write. Kafka carries changes between services. When a later step fails, a compensating action can release the seat."],
  ["ResolvAI","When two tickets describe one outage","How incident similarity and live updates fit into the helpdesk.","An outage can produce several reports with different wording. ResolvAI uses similarity search to surface related tickets. Once a ticket changes state, Redis Pub/Sub carries the event between backend instances and WebSockets deliver it to connected clients. The ticket record and the live notification serve different purposes."],
  ["InterQ","From a job description to a study plan","Turning a résumé and a role into targeted interview practice.","InterQ combines a job description with text parsed from a résumé. Gemini uses that context to generate technical questions, behavioral prompts, and a preparation roadmap. Parsing PDF and DOCX uploads asynchronously lets the interface show progress while the document is processed."],
  ["N-Queen Explorer","Watching a solver backtrack","Why a failed branch is worth showing on the board.","A queen rules out its column and both diagonals. As the search visits each row, a candidate either preserves those constraints or closes that branch. Showing placements and removals makes the return to an earlier decision visible, which a final solved board alone cannot convey."]
];
const track=byId("article-track"), articleDots=byId("article-dots");
let selectedArticle=0;
function articleState(index){
  selectedArticle=index;
  byId("article-prev").disabled=index===0;
  byId("article-next").disabled=index===notes.length-1;
  [...articleDots.children].forEach((b,i)=>b.setAttribute("aria-current",i===index));
}
function chooseArticle(index){
  const target=Math.max(0,Math.min(notes.length-1,index));
  track.scrollTo({left:track.children[target].offsetLeft-track.children[0].offsetLeft,behavior:reduced.matches?"instant":"smooth"});
  articleState(target);
}
notes.forEach(([project,title,excerpt,body],i)=>{
  const card=create("button","","credential");
  card.append(create("small",project+" · Engineering note"),create("strong",title),create("small",excerpt));
  card.onclick=()=>showDetail(title,body,project,[["View project repository",projects.find(p=>p.name===project)?.repo]]);
  card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.setProperty("--x",e.clientX-r.left+"px");card.style.setProperty("--y",e.clientY-r.top+"px")};
  track.append(card);
  const dot=create("button");dot.setAttribute("aria-label",title);dot.onclick=()=>chooseArticle(i);articleDots.append(dot);
});
track.addEventListener("scrollend",()=>articleState(Math.min(notes.length-1,Math.round(track.scrollLeft/(track.children[1].offsetLeft-track.children[0].offsetLeft)))));
byId("article-prev").onclick=()=>chooseArticle(selectedArticle-1);
byId("article-next").onclick=()=>chooseArticle(selectedArticle+1);
byId("article-all").onclick=e=>{
  const expanded=track.classList.toggle("expanded");
  e.currentTarget.textContent=expanded?"Show carousel":"See all";
  e.currentTarget.setAttribute("aria-expanded",expanded);
  track.nextElementSibling.style.display=expanded?"none":"";
  if(!expanded)chooseArticle(0);
};
articleState(0);
const portrait = document.querySelector(".portrait");
let dragOrigin, holdTimer, jiggleTimer;
function jigglePortrait(){
  if(reduced.matches)return;
  portrait.classList.add("jiggle");
  clearTimeout(jiggleTimer);
  jiggleTimer=setTimeout(()=>portrait.classList.remove("jiggle"),1700);
}
portrait.onpointerdown=e=>{
  if(e.button!==0)return;
  dragOrigin=[e.clientX,e.clientY];portrait.setPointerCapture(e.pointerId);
  portrait.classList.add("dragging");holdTimer=setTimeout(jigglePortrait,550);
};
portrait.onpointermove=e=>{
  if(!dragOrigin)return;
  const dx=e.clientX-dragOrigin[0],dy=e.clientY-dragOrigin[1];
  if(Math.hypot(dx,dy)>6)clearTimeout(holdTimer);
  if(!reduced.matches){
    portrait.style.setProperty("--dx",Math.max(-35,Math.min(35,dx*.2))+"px");
    portrait.style.setProperty("--dy",Math.max(-35,Math.min(35,dy*.2))+"px");
  }
};
portrait.onlostpointercapture=()=>{
  dragOrigin=null;clearTimeout(holdTimer);portrait.classList.remove("dragging");
  portrait.style.removeProperty("--dx");portrait.style.removeProperty("--dy");
};
portrait.ondblclick=jigglePortrait;
portrait.onclick=e=>{if(e.detail===0)jigglePortrait()};

async function displayVisitorCount() {
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    const customDomain = /^(?:www\.)?aditsyntax\.(?:me|tech)$/.test(location.hostname);
    const endpoint = customDomain ? "https://aditsyntax.me/api/visitors" : "/api/visitors";
    const visitId = crypto.randomUUID();
    const options = {method:"POST", body:visitId, cache:"no-store", keepalive:true};
    let response;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        response = await fetch(endpoint, options);
        if (response.status < 500) break;
      } catch (error) {
        if (attempt) throw error;
      }
    }
    if (!response.ok) return;
    const {total} = await response.json();
    if (!Number.isSafeInteger(total) || total < 1) return;
    const category = new Intl.PluralRules("en", {type:"ordinal"}).select(total);
    const suffix = {one:"st", two:"nd", few:"rd", other:"th"}[category];
    const pill = document.getElementById("visits");
    pill.textContent = "You are the " + total.toLocaleString("en-US") + suffix + " visitor";
    pill.hidden = false;
  } catch { /* Keep the counter hidden until a real total is available. */ }
}
displayVisitorCount();
