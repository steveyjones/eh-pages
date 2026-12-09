/* Built from rhythms/src by rhythms/build.py. Edit the sources, not this file. */
(function(){
  var s=document.currentScript, host=document.getElementById("eh-coming-mount");
  if(!host){host=document.createElement('div');host.id="eh-coming-mount";s.parentNode.insertBefore(host,s);}
  if(host.getAttribute('data-ready'))return; host.setAttribute('data-ready','1');
  host.innerHTML="<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300&family=Space+Grotesk:wght@400;500;600&display=swap\" rel=\"stylesheet\">\n<style>#eh-coming{--p:#135C3C;--ink:#0E2A2B;--muted:#3E5653;--line:#B9C6C1;--bg:#EEF2EF;--panel:#E2EAE5;font-family:'Space Grotesk','Helvetica Neue',Arial,sans-serif;color:var(--ink);background:var(--bg);border-radius:16px;padding:clamp(24px,4vw,48px);max-width:1280px;width:100%;margin:0 auto;font-size:16px;line-height:1.45;box-sizing:border-box;overflow:hidden}\n#eh-coming *{box-sizing:border-box}\n#eh-coming p{margin:0}\n#eh-coming .ehc-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px 24px;flex-wrap:wrap;margin-bottom:28px}\n#eh-coming .ehc-kicker{font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}\n#eh-coming h2{font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:clamp(40px,6vw,68px);line-height:.98;margin:6px 0 0;color:var(--ink);letter-spacing:-.01em;text-transform:none}\n#eh-coming h2 em{color:var(--p);font-style:italic}\n#eh-coming .ehc-key{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;color:var(--muted)}\n#eh-coming .ehc-key span::before{content:\"\";display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;background:var(--c);vertical-align:-1px}\n#eh-coming .ehc-grid{display:grid;grid-template-columns:minmax(260px,1fr) minmax(0,2.6fr);gap:20px;align-items:stretch}\n#eh-coming .ehc-feat{position:relative;height:100%;min-height:300px;background:var(--c);color:#fff;border-radius:14px;padding:28px 26px;overflow:hidden;display:flex;flex-direction:column;gap:6px}\n#eh-coming .ehc-rings{position:absolute;right:-70px;bottom:-70px;width:230px;height:230px;pointer-events:none}\n#eh-coming .ehc-rings circle{fill:none;stroke:#fff;stroke-opacity:.22;stroke-width:1.4}\n#eh-coming .ehc-flabel{font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;opacity:.85;display:flex;align-items:center;gap:8px}\n#eh-coming .ehc-pulse{width:9px;height:9px;border-radius:50%;background:#fff;animation:ehc-pulse 1.6s ease-in-out infinite}\n#eh-coming .ehc-feat h3{font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:clamp(32px,3.4vw,44px);line-height:1.02;margin:10px 0 0;color:#fff;text-transform:none;letter-spacing:-.01em}\n#eh-coming .ehc-forg{font-size:15px;opacity:.85}\n#eh-coming .ehc-fwhen{font-size:19px;font-weight:500;margin-top:auto !important;padding-top:18px}\n#eh-coming .ehc-fwhere{font-size:15px;opacity:.85}\n#eh-coming .ehc-fcat{align-self:flex-start;margin-top:12px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;background:rgba(255,255,255,.18);padding:4px 10px;border-radius:99px;position:relative}\n#eh-coming .ehc-stripwrap{display:flex;flex-direction:column;gap:10px;min-width:0}\n#eh-coming .ehc-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}\n#eh-coming .ehc-range{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}\n#eh-coming .ehc-navbtns{display:flex;gap:8px}\n#eh-coming .ehc-nav a{display:inline-block;font-family:'Space Grotesk',Arial,sans-serif;font-size:14px;font-weight:500;letter-spacing:0;text-transform:none;text-decoration:none;color:var(--p);background:#fff;border:1px solid var(--line);padding:7px 14px;border-radius:99px;line-height:1.2;box-shadow:none}\n#eh-coming .ehc-nav a:hover{border-color:var(--p);background:#fff;color:var(--p)}\n#eh-coming .ehc-nav a[hidden]{display:none}\n#eh-coming .ehc-strip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;flex:1}\n#eh-coming .ehc-col{background:var(--panel);border-radius:12px;padding:12px 8px 10px;display:flex;flex-direction:column;min-width:0}\n#eh-coming .ehc-col.is-today{background:#fff;box-shadow:0 0 0 2px var(--p) inset}\n#eh-coming .ehc-colh{display:flex;flex-direction:column;align-items:center;padding-bottom:10px;margin-bottom:8px;border-bottom:1px solid var(--line)}\n#eh-coming .ehc-colh span{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}\n#eh-coming .is-today .ehc-colh span{color:var(--p)}\n#eh-coming .ehc-colh b{font-family:'Fraunces',Georgia,serif;font-weight:400;font-size:30px;line-height:1.05}\n#eh-coming .ehc-colh small{font-size:12px;color:var(--muted)}\n#eh-coming .ehc-tiles{display:flex;flex-direction:column;gap:6px}\n#eh-coming .ehc-tile{background:#fff;border-left:4px solid var(--c);border-radius:6px;padding:6px 7px;opacity:0;animation:ehc-in .45s ease forwards}\n#eh-coming .is-today .ehc-tile{background:var(--bg)}\n#eh-coming .ehc-tile small{display:block;font-size:11.5px;font-weight:600;color:var(--muted)}\n#eh-coming .ehc-tile span{display:block;font-size:13.5px;line-height:1.25;overflow-wrap:anywhere}\n#eh-coming .ehc-tile.is-sp{background:#FBF3E0;border-left-color:#D99A1E}\n#eh-coming .ehc-tile.is-past{opacity:.45 !important;animation:none}\n#eh-coming .ehc-none{font-size:13px;color:var(--muted);text-align:center;padding:10px 0;font-style:italic}\n#eh-coming .ehc-specialwrap{margin-top:20px}\n#eh-coming .ehc-specialwrap[hidden]{display:none}\n#eh-coming .ehc-special{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}\n#eh-coming .ehc-sp{display:flex;gap:16px;align-items:center;background:#FBF3E0;border-radius:12px;padding:14px 16px}\n#eh-coming .ehc-spd{flex:none;width:58px;height:62px;border-radius:10px;background:#D99A1E;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}\n#eh-coming .ehc-spd small{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}\n#eh-coming .ehc-spd b{font-family:'Fraunces',Georgia,serif;font-weight:400;font-size:28px;margin-top:2px}\n#eh-coming .ehc-spk{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8A5A00}\n#eh-coming .ehc-spn{font-family:'Fraunces',Georgia,serif;font-size:20px;line-height:1.2}\n#eh-coming .ehc-spm{font-size:14px;color:var(--muted)}\n#eh-coming .ehc-foot{margin-top:24px;display:flex;justify-content:flex-end;align-items:center;gap:12px;flex-wrap:wrap}\n#eh-coming a.ehc-app{display:inline-block;font-family:'Space Grotesk',Arial,sans-serif;font-size:16px;font-weight:500;letter-spacing:0;text-transform:none;text-decoration:none;color:var(--p);background:#fff;border:1px solid var(--line);padding:11px 20px;border-radius:99px;line-height:1.2;box-shadow:none}\n#eh-coming a.ehc-app:hover{border-color:var(--p);color:var(--p);background:#fff}\n#eh-coming a.ehc-more{display:inline-block;background:var(--p);color:#fff;text-decoration:none;font-family:'Space Grotesk',Arial,sans-serif;font-size:16px;font-weight:500;letter-spacing:0;text-transform:none;padding:12px 22px;border-radius:99px;line-height:1.2;border:0;box-shadow:none}\n#eh-coming a.ehc-more:hover{background:#0E4A30;color:#fff}\n#eh-coming a.ehc-more:focus-visible{outline:2px solid var(--p);outline-offset:3px}\n@keyframes ehc-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes ehc-pulse{0%,100%{opacity:1}50%{opacity:.3}}\n@media (prefers-reduced-motion:reduce){#eh-coming .ehc-tile{animation:none;opacity:1}#eh-coming .ehc-pulse{animation:none}}\n@media (max-width:960px){#eh-coming .ehc-grid{grid-template-columns:1fr}#eh-coming .ehc-feat{min-height:220px}\n#eh-coming .ehc-strip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch}\n#eh-coming .ehc-col{flex:0 0 160px;scroll-snap-align:start}}</style>\n<section id=\"eh-coming\" data-days=\"5\" data-link=\"/rhythms/\" aria-labelledby=\"ehc-h\">\n<div class=\"ehc-top\"><div><p class=\"ehc-kicker\">Rhythm of the house</p><h2 id=\"ehc-h\">Coming <em>up</em></h2></div>\n<div class=\"ehc-key\"><span style=\"--c:#135C3C\">Pray</span><span style=\"--c:#D99A1E\">Learn</span><span style=\"--c:#D6452C\">Welcome</span><span style=\"--c:#5B9BE6\">Serve</span></div></div>\n<div class=\"ehc-grid\"><div class=\"ehc-featwrap\"></div><div class=\"ehc-stripwrap\"><div class=\"ehc-nav\"><span class=\"ehc-range\"></span><span class=\"ehc-navbtns\"><a href=\"#\" class=\"ehc-prev\" role=\"button\" hidden></a><a href=\"#\" class=\"ehc-next\" role=\"button\"></a></span></div><div class=\"ehc-strip\"></div></div></div>\n<div class=\"ehc-specialwrap\" hidden><div class=\"ehc-special\"></div></div>\n<div class=\"ehc-foot\"><a class=\"ehc-app\" href=\"/app/\">Get the app</a><a class=\"ehc-more\" href=\"/rhythms/\">See the full rhythm &rarr;</a></div>\n</section>\n";
})();
(function(){
  var root=document.getElementById('eh-coming'); if(!root) return;
  var OFF=0;
  var CFG={week:+(root.dataset.days||5), url:root.dataset.link||'/rhythms/', feed:root.dataset.feed||'/wp-json/eh/v1/rhythm.json'};
  var COL={P:'#135C3C',L:'#D99A1E',H:'#D6452C',S:'#5B9BE6'}, TXT={P:'#135C3C',L:'#8A5A00',H:'#B23A22',S:'#2366B5'};
  var LAB={P:'Pray',L:'Learn',H:'Welcome',S:'Serve'};
  var DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  // Fallback copy (used only if the live feed can't be reached).
  var DATA={weekly:[
    {name:'Morning Prayer',cat:'P',days:[0,1,2,3],t:'08:30',dur:30,where:'Chapel'},
    {name:'Gardening',cat:'S',days:[1],t:'09:00',dur:180,where:'Epiphany House'},
    {name:'Wednesday Prayer',org:'CotE',cat:'P',days:[2],t:'10:00',dur:60,where:'Chapel'},
    {name:'Sunday Gathering',org:'Another Way',cat:'P',days:[6],t:'10:30',dur:90,where:'Godrevy Room'},
    {name:'Eucharist',cat:'P',days:[1],t:'12:00',dur:40,where:'Chapel'},
    {name:'Shared Lunch',cat:'H',days:[1],t:'12:40',dur:60,where:'Epiphany House'},
    {name:'Examen',cat:'P',days:[3],skip:['2026-12-10'],t:'16:30',dur:45,where:'Chapel'},
    {name:'Compline',org:'CotE',cat:'P',days:[3],t:'20:30',dur:30,where:'Online on Zoom'}
  ],monthly:[
    {name:'Worship & Intercession',cat:'P',rule:{wd:4,n:1},t:'22:00',dur:240,where:'Chapel'},
    {name:'Formation Group',org:'Another Way',cat:'L',rule:{wd:1,n:2,wk:1},dur:90,where:'Epiphany House'},
    {name:'Social Action Group',org:'Another Way',cat:'S',rule:{wd:1,n:3,wk:1},t:'19:30',dur:90,where:'Epiphany House'},
    {name:'Community Meal',org:'Another Way',cat:'H',rule:{wd:1,n:4,wk:1},dur:120,where:'Epiphany House'},
    {name:'Quiet Day',org:'CotE',cat:'P',dates:['2026-12-12','2027-01-16','2027-02-13','2027-03-13','2027-04-10','2027-05-15','2027-06-12','2027-07-10','2027-09-11','2027-10-16','2027-11-13','2027-12-11'],t:'10:00',dur:360,where:'Epiphany House'}
  ],special:[
    {name:'Christmas Carol Service',cat:'P',date:'2026-12-17',t:'14:00',dur:60,where:'Epiphany House'},
    {name:'Epiphany Service',cat:'P',date:'2027-01-06',t:'12:00',dur:60,where:'Epiphany House'}
  ]};

  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function wd(d){return (d.getDay()+6)%7}
  function day0(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
  function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
  function same(a,b){return a.getFullYear()==b.getFullYear()?(a.getMonth()==b.getMonth()?a.getDate()==b.getDate():false):false}
  function pad(n){return String(n).padStart(2,'0')}
  function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function nth(y,m,w,n){var f=new Date(y,m,1);return new Date(y,m,1+(w-wd(f)+7)%7+7*(n-1))}
  // 'Tuesday of week n', where week 1 starts on the month's first Monday (matches the master list's wk:1)
  function wkDay(y,m,w,n){var f=new Date(y,m,1);return new Date(y,m,1+(7-wd(f))%7+7*(n-1)+w)}
  var OFFD={}, CLSD={};
  function onDate(g,d){
    if(g.skip) if(g.skip.indexOf(iso(d))>-1) return false;
    if(g.days||g.rule) if(OFFD[iso(d)]) return false;
    if(g.add) if(g.add.indexOf(iso(d))>-1) return true;
    if(g.days) return g.days.indexOf(wd(d))>-1;
    if(g.dates) return g.dates.indexOf(iso(d))>-1;
    if(g.date) return g.date===iso(d);
    if(g.rule) return same(g.rule.wk?wkDay(d.getFullYear(),d.getMonth(),g.rule.wd,g.rule.n):nth(d.getFullYear(),d.getMonth(),g.rule.wd,g.rule.n),d);
    return false;
  }
  function at(d,t){var x=day0(d);if(!t)return x;var p=t.split(':');x.setHours(+p[0],+p[1]);return x}
  function fmtT(t){if(!t)return 'Time to be confirmed';var p=t.split(':'),h=+p[0],m=p[1];if(h==12)if(m=='00')return '12 noon';return (h%12||12)+(m=='00'?'':'.'+m)+(h>11?'pm':'am')}

  function itemsOn(all,d){return all.filter(function(g){return onDate(g,d)}).sort(function(a,b){return (a.t||'99')>(b.t||'99')?1:-1})}
  function allOf(data){return [].concat(data.weekly||[],data.monthly||[],(data.special||[]).map(function(s){return Object.assign({special:true},s)}))}
  function nextUp(all){
    var now=new Date(), today=day0(now);
    for(var i=0;i<45;i++){var d=addDays(today,i), its=itemsOn(all,d);
      for(var j=0;j<its.length;j++){var g=its[j];if(!g.t)continue;var s=at(d,g.t),e=new Date(s.getTime()+(g.dur||60)*60000);if(e>now)return {g:g,d:d,s:s,on:s<=now}}}
    return null;
  }
  function relDay(d,today){return same(d,today)?'Today':(same(d,addDays(today,1))?'Tomorrow':DAYL[wd(d)]+' '+d.getDate()+' '+MON[d.getMonth()])}
  var DAYL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  function whereOf(g){return g.where==='Online on Zoom'?'Online (Zoom)':(g.where||'Epiphany House')}

  function render(data){
    OFFD=Object.assign({},data.bankHolidays||{},data.closed||{}); CLSD=data.closed||{};
    var all=allOf(data), now=new Date(), today=day0(now);
    // Featured: next or current gathering
    var n=nextUp(all), f='';
    if(n){
      var g=n.g, mins=Math.round((n.s-now)/60000), rel;
      if(n.on) rel='Happening now'; else if(mins<60) rel='Starts in '+mins+' min'; else rel=relDay(n.d,today)+' \u00b7 '+fmtT(g.t);
      f='<div class="ehc-feat" style="--c:'+(TXT[g.cat]||TXT.P)+'">'
        +'<svg class="ehc-rings" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="44"/></svg>'
        +'<p class="ehc-flabel">'+(n.on?'<i class="ehc-pulse"></i>Happening now':'Next at the house')+'</p>'
        +'<h3>'+esc(g.name)+'</h3>'+(g.org?'<p class="ehc-forg">Hosted by '+esc(g.org)+'</p>':'')
        +'<p class="ehc-fwhen">'+(n.on?fmtT(g.t)+' \u00b7 '+relDay(n.d,today):rel)+'</p>'
        +'<p class="ehc-fwhere">'+esc(whereOf(g))+'</p>'
        +'<span class="ehc-fcat">'+(LAB[g.cat]||'')+'</span></div>';
    }
    root.querySelector('.ehc-featwrap').innerHTML=f;
    // Seven-day strip
    var h='';
    for(var i=0;i<CFG.week;i++){
      var d=addDays(today,OFF+i), its=itemsOn(all,d), isT=same(d,today);
      h+='<div class="ehc-col'+(isT?' is-today':'')+'"><div class="ehc-colh"><span>'+(isT?'Today':DAYS[wd(d)])+'</span><b>'+d.getDate()+'</b><small>'+MON[d.getMonth()]+'</small></div><div class="ehc-tiles">'
        +(its.length?its.map(function(g,k){
          var past=g.t?new Date(at(d,g.t).getTime()+(g.dur||60)*60000)<now:false;
          return '<div class="ehc-tile'+(g.special?' is-sp':'')+(past?' is-past':'')+'" style="--c:'+(COL[g.cat]||COL.P)+';animation-delay:'+(i*50+k*30)+'ms"><small>'+fmtT(g.t)+'</small><span>'+esc(g.name)+'</span></div>'}).join('')
          :'<div class="ehc-none">'+(CLSD[iso(d)]?esc(CLSD[iso(d)]):((data.bankHolidays||{})[iso(d)]?'Bank holiday':'Nothing planned'))+'</div>')
        +'</div></div>';
    }
    root.querySelector('.ehc-strip').innerHTML=h;
    var a=addDays(today,OFF), b=addDays(today,OFF+CFG.week-1);
    root.querySelector('.ehc-range').textContent=OFF===0?'Next '+CFG.week+' days':a.getDate()+' '+MON[a.getMonth()]+' \u2013 '+b.getDate()+' '+MON[b.getMonth()];
    root.querySelector('.ehc-prev').hidden=OFF===0;
    root.querySelector('.ehc-next').innerHTML='Next '+CFG.week+' days &rarr;';
    root.querySelector('.ehc-prev').innerHTML='&larr; '+(OFF===CFG.week?'Back to today':'Previous '+CFG.week+' days');
    // Special days ahead
    var sp=(data.special||[]).map(function(s){var p=s.date.split('-');return {g:s,d:new Date(+p[0],+p[1]-1,+p[2])}})
      .filter(function(o){return new Date(at(o.d,o.g.t).getTime()+(o.g.dur||60)*60000)>now})
      .sort(function(a,b){return a.d-b.d}).slice(0,3);
    root.querySelector('.ehc-special').innerHTML=sp.map(function(o){
      return '<div class="ehc-sp"><div class="ehc-spd"><small>'+MON[o.d.getMonth()]+'</small><b>'+o.d.getDate()+'</b></div><div><p class="ehc-spk">Special day \u00b7 '+DAYL[wd(o.d)]+'</p><p class="ehc-spn">'+esc(o.g.name)+'</p><p class="ehc-spm">'+fmtT(o.g.t)+' \u00b7 '+esc(whereOf(o.g))+'</p></div></div>'}).join('');
    root.querySelector('.ehc-specialwrap').hidden=!sp.length;
    root.querySelector('.ehc-more').setAttribute('href',CFG.url);
  }

  root.querySelector('.ehc-nav').addEventListener('click',function(e){
    var t=e.target.closest('a'); if(!t) return; e.preventDefault();
    OFF=Math.max(0,OFF+(t.classList.contains('ehc-next')?CFG.week:-CFG.week)); render(DATA);
  });
  render(DATA);
  try{
    fetch(CFG.feed,{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
      if(d&&d.weekly&&d.monthly){DATA=d;render(DATA)}
    }).catch(function(){});
  }catch(e){}
  setInterval(function(){render(DATA)},60000);
})();

