"use strict";
(() => {
  const theme = document.getElementById("theme");
  const preferred = matchMedia("(prefers-color-scheme: light)");
  let choice;
  try { choice = localStorage.getItem("portfolio-theme"); } catch {}
  function applyTheme() {
    const light = choice ? choice === "light" : preferred.matches;
    document.documentElement.dataset.theme = light ? "light" : "dark";
    theme.title = light ? "Switch to dark mode" : "Switch to light mode";
    theme.setAttribute("aria-label", theme.title);
    document.querySelector('meta[name="theme-color"]').content = light ? "#faf9f7" : "#000000";
  }
  theme.onclick = () => {
    choice = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("portfolio-theme", choice); } catch {}
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }
    const bounds = theme.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2, y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
    const root = document.documentElement;
    root.style.setProperty("--theme-origin", x + "px " + y + "px");
    root.style.setProperty("--theme-radius", Math.ceil(radius) + "px");
    document.startViewTransition(applyTheme);
  };
  preferred.addEventListener("change", applyTheme);
  applyTheme();

  const toolkit = [["C++", "assets/tool-logos/cplusplus.svg"], ["JavaScript", "assets/tool-logos/javascript.svg"], ["TypeScript", "assets/tool-logos/typescript.svg"], ["React", "assets/tool-logos/react.svg"], ["Next.js", "assets/tool-logos/nextjs.svg"], ["Node.js", "assets/tool-logos/nodejs.svg"], ["Express", "assets/tool-logos/express.svg"], ["FastAPI", "assets/tool-logos/fastapi.svg"], ["Django", "assets/tool-logos/django.svg"], ["Tailwind CSS", "assets/tool-logos/tailwindcss.svg"], ["LangChain", "assets/tool-logos/langchain.png"], ["LangGraph", "assets/tool-logos/langgraph.png"], ["Gemini", "assets/tool-logos/gemini.svg"], ["PostgreSQL", "assets/tool-logos/postgresql.svg"], ["MongoDB", "assets/tool-logos/mongodb.svg"], ["Firebase", "assets/tool-logos/firebase.svg"], ["Git", "assets/tool-logos/git.svg"], ["GitHub", "assets/tool-logos/github.svg"], ["Docker", "assets/tool-logos/docker.svg"], ["Linux", "assets/tool-logos/linux.svg"], ["Postman", "assets/tool-logos/postman.svg"], ["Vite", "assets/tool-logos/vitejs.svg"], ["Java", "assets/tool-logos/java.svg"], ["MySQL", "assets/tool-logos/mysql.svg"], ["Apache Kafka", "assets/tool-logos/apachekafka.svg"], ["Redis", "assets/tool-logos/redis.svg"], ["Elasticsearch", "assets/tool-logos/elasticsearch.svg"], ["Socket.IO", "assets/tool-logos/socketio.svg"], ["Flask", "assets/tool-logos/flask.svg"], ["Ollama", "assets/tool-logos/ollama.svg"], ["Streamlit", "assets/tool-logos/streamlit.svg"], ["n8n", "assets/tool-logos/n8n.png"], ["Chroma", "assets/tool-logos/chroma.png"], ["Python", "assets/tool-logos/python.svg"]];
  const logos = new Map(toolkit);
  const domains = {
    "Languages": ["C++", "Python", "JavaScript", "TypeScript", "SQL", "Java"],
    "Full-Stack Development": ["React", "Next.js", "Node.js", "Express", "FastAPI", "Django", "Tailwind CSS", "Flask", "Socket.IO"],
    "Generative AI": ["LangChain", "LangGraph", "Gemini", "RAG", "Ollama", "Streamlit"],
    "Databases": ["MongoDB", "PostgreSQL", "Firebase", "MySQL", "Redis", "Elasticsearch", "Chroma"],
    "Tools & DevOps": ["Git", "GitHub", "Docker", "Linux", "Postman", "Vite", "Apache Kafka", "n8n"]
  };
  byId("explore-toolkit").onclick = () => {
    const title = create("h2", "Stack & tools");
    title.id = "detail-title";
    const body = byId("detail-body");
    body.replaceChildren(title);
    for (const [domain, names] of Object.entries(domains)) {
      const group = create("div", "", "tool-group");
      const grid = create("ul", "", "tool-grid");
      for (const name of names) {
        const item = create("li");
        if (logos.has(name)) {
          const image = create("img");
          image.src = logos.get(name);
          image.alt = "";
          item.append(image);
        }
        item.append(create("span", name));
        grid.append(item);
      }
      group.append(create("h3", domain), grid);
      body.append(group);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  const orbit = document.getElementById("orbit");
  const slots = toolkit.map(([name,src]) => {
    const tile = document.createElement("span");
    tile.className = "orbit-tile";
    const mark = document.createElement("img");
    mark.src = src; mark.alt = "";
    const label = document.createElement("small");
    label.textContent = name;
    tile.append(mark,label); orbit.append(tile);
    return tile;
  });
  const autoSpeed = 0.72;
  let position = 0, speed = autoSpeed, frame = 0, previousTime = 0;
  let visible = false, touching = false, touchX = 0, resumeAt = 0;
  const shell = orbit.closest(".orbit-shell");
  function draw() {
    const spread = orbit.clientWidth < 360 ? 2.6 : 4.2;
    const n = slots.length;
    slots.forEach((tile,i) => {
      const offset = ((i-position+n*1.5)%n+n)%n-n/2;
      tile.hidden = Math.abs(offset) > spread;
      if (tile.hidden) return;
      const angle = offset/spread*Math.PI*.55;
      const depth = Math.max(0,Math.cos(angle));
      const x = Math.sin(angle)*(orbit.clientWidth/2-26);
      tile.style.transform = "translate(-50%,-50%) translate("+x+"px,"+(1-depth)*-13+"px) scale("+(.5+.5*depth)+")";
      tile.style.opacity = String(Math.min(1,(spread-Math.abs(offset))*1.25)*(.32+.68*depth));
      tile.style.zIndex = String(Math.round(depth*100));
    });
  }
  function step(t) {
    if (previousTime && t >= resumeAt) {
      position = (position + speed * Math.min(50,t-previousTime)/1000 + slots.length) % slots.length;
      draw();
    }
    previousTime=t;
    frame=requestAnimationFrame(step);
  }
  function syncMotion() {
    const play = visible && !reduced.matches && !document.hidden && !touching && speed !== 0 && !shell.contains(document.activeElement);
    if (play && !frame) frame=requestAnimationFrame(step);
    if (!play && frame) {
      cancelAnimationFrame(frame);
      frame=previousTime=0;
    }
  }
  new IntersectionObserver(([entry]) => {
    const entering = entry.isIntersecting && entry.intersectionRatio >= 0.5;
    if (entering && !visible) {
      position=0;
      speed=autoSpeed;
      resumeAt=performance.now()+700;
      draw();
    }
    visible=entering;
    syncMotion();
  }, {threshold:[0,0.5]}).observe(orbit);
  orbit.onpointermove = e => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    const r=orbit.getBoundingClientRect(), axis=(e.clientX-r.left)/r.width*2-1;
    speed=Math.sign(axis)*Math.max(0,Math.abs(axis)-.14)*4;
    resumeAt=0;
    syncMotion();
  };
  orbit.onpointerleave=()=>{speed=autoSpeed;syncMotion()};
  document.addEventListener("visibilitychange",syncMotion);
  reduced.addEventListener("change",syncMotion);
  shell.addEventListener("focusin",syncMotion);
  shell.addEventListener("focusout",()=>queueMicrotask(syncMotion));
  orbit.ontouchstart=e=>{touching=true;touchX=e.touches[0].clientX;syncMotion()};
  orbit.ontouchmove=e=>{const x=e.touches[0].clientX;position+=(touchX-x)/58;touchX=x;draw()};
  orbit.ontouchend=orbit.ontouchcancel=()=>{touching=false;resumeAt=performance.now()+700;syncMotion()};
  function shift(n) { position=Math.round(position)+n;resumeAt=performance.now()+700;draw(); }
  document.getElementById("orbit-prev").onclick=()=>shift(-1);
  document.getElementById("orbit-next").onclick=()=>shift(1);
  orbit.onkeydown=e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();shift(e.key==="ArrowLeft"?-1:1)}};
  new ResizeObserver(draw).observe(orbit); draw();

  function mountCalendar(days) {
    const dates=Object.keys(days).sort();
    const calendar=document.getElementById("calendar");
    const github=document.getElementById("gh-source"), cp=document.getElementById("cp-source");
    const previousDate=calendar.querySelector('[tabindex="0"]')?.dataset.date;
    const hadFocus=calendar.contains(document.activeElement);
    const previousPeriod=document.getElementById("period").value;
    calendar.replaceChildren();
    let selected=dates.includes(previousDate)?dates.indexOf(previousDate):dates.length-1;
    const calendarDates = dates.map(date => new Date(date+"T00:00:00Z"));
    const firstWeekday = calendarDates[0].getUTCDay();
    const weeks = Math.ceil((dates.length + firstWeekday)/7);
    const monthNames = new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"});
    const dayNames = new Intl.DateTimeFormat("en",{weekday:"short",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"});
    const months = document.getElementById("months");
    months.replaceChildren();
    months.parentElement.style.setProperty("--weeks", weeks);
    const period = document.getElementById("period");
    period.length=1;
    const longMonth = new Intl.DateTimeFormat("en",{month:"long",year:"numeric",timeZone:"UTC"});
    calendarDates.forEach((date,i) => {
      if (i && date.getUTCDate() !== 1) return;
      const month = document.createElement("span");
      month.textContent = monthNames.format(date);
      month.style.gridColumn = String(1+Math.floor((firstWeekday+i)/7));
      months.append(month);
      period.add(new Option(longMonth.format(date),dates[i].slice(0,7)));
    });
    const cells=dates.map((date,i)=>{
      const b=document.createElement("button");
      b.dataset.date=date;
      if(!i)b.style.gridRowStart=String(new Date(date+"T00:00:00Z").getUTCDay()+1);
      b.onclick=()=>selectDay(i); b.onfocus=()=>selectDay(i);
      b.onpointerenter=()=>detail(i); b.onpointerleave=()=>detail(selected);
      b.onkeydown=e=>{
        const moves=period.value ? {ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7} : {ArrowLeft:-7,ArrowRight:7,ArrowDown:1,ArrowUp:-1};
        if(e.key in moves){e.preventDefault();const target=cells[i+moves[e.key]];if(target&&!target.hidden)target.focus()}
      };
      calendar.append(b); return b;
    });
    function detail(i) {
      document.getElementById("day-info").textContent=cells[i].title;
    }
    function selectDay(i) { cells[selected].tabIndex=-1; selected=i; cells[i].tabIndex=0; detail(i); }
    function render() {
      let total=0, activeDays=0;
      dates.forEach((date,i)=>{
        const [g,f,l,c]=days[date];
        const value=(github.checked?g:0)+(cp.checked?f+l+c:0);
        if (cells[i].hidden) return;
        total+=value;
        if(value) activeDays++;
        cells[i].dataset.level=value===0?0:value<3?1:value<7?2:value<15?3:4;
        cells[i].title=[dayNames.format(calendarDates[i]),github.checked&&g+" GitHub contributions",cp.checked&&f+" Codeforces submissions",cp.checked&&l+" LeetCode submissions",cp.checked&&c+" CodeChef activities"].filter(Boolean).join(" · ");
        cells[i].setAttribute("aria-label",cells[i].title);cells[i].tabIndex=-1;
      });
      github.disabled=github.checked&&!cp.checked;cp.disabled=cp.checked&&!github.checked;
      document.getElementById("calendar-total").textContent=total.toLocaleString()+" activities";
      document.getElementById("active-days").textContent = activeDays + " active days";
      selectDay(selected);
    }
    period.onchange = () => {
      const month = period.value;
      months.parentElement.classList.toggle("single-month", Boolean(month));
      cells.forEach((cell, i) => {
        cell.hidden = !!month && !dates[i].startsWith(month);
        cell.textContent = month ? String(calendarDates[i].getUTCDate()) : "";
        cell.style.gridRowStart = !month && !i ? firstWeekday + 1 : "";
        cell.style.gridColumnStart = month && calendarDates[i].getUTCDate() === 1 ? calendarDates[i].getUTCDay()+1 : "";
      });
      if (cells[selected].hidden) selectDay(cells.findIndex(cell => !cell.hidden));
      render();
    };
    github.onchange=cp.onchange=render;
    period.value=previousPeriod;
    period.onchange();
    if (hadFocus) cells[selected].focus({preventScroll:true});
  }
  mountCalendar(activityDays);
  let refreshing=false;
  let lastAttempt=0;
  const interval=15*60*1000;
  async function refreshActivity() {
    if (refreshing || document.hidden || !/^https?:$/.test(location.protocol) || Date.now()-lastAttempt<interval) return;
    refreshing=true;
    lastAttempt=Date.now();
    try {
      const response=await fetch("/api/activity",{signal:AbortSignal.timeout(65000)});
      if (!response.ok) throw new Error("Activity endpoint unavailable");
      const {start,end,feeds}=await response.json();
      if (!feeds?.some(feed=>feed.days)) throw new Error("Using saved activity");
      const days={};
      for (let stamp=Date.parse(start);stamp<=Date.parse(end);stamp+=86400000) {
        const day=new Date(stamp).toISOString().slice(0,10);
        days[day]=feeds.map((feed,index)=>feed.days ? feed.days[day]??0 : activityDays[day]?.[index]??0);
      }
      mountCalendar(days);
      const dates=feeds.filter(f=>f.synced).map(f=>f.synced);
      const last=new Date(Math.max(...dates));
      const stale=feeds.filter(f=>f.stale || !f.days).map(f=>f.source);
      const dateLabel=last.toLocaleString("en",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
      document.getElementById("feed-date").textContent="Updated "+dateLabel+(stale.length?" · Showing saved activity for "+stale.join(", "):"");
    } catch {
      const label=document.getElementById("feed-date");
      if (!label.textContent.includes("Refresh unavailable")) label.textContent+=" · Refresh unavailable";
    } finally { refreshing=false; }
  }
  refreshActivity();
  setInterval(refreshActivity,interval);
  document.addEventListener("visibilitychange",refreshActivity);
})();
