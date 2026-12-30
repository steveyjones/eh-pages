(function(){
  var COL={P:'var(--eh-prayer)',L:'var(--eh-learn)',H:'var(--eh-hosp)',S:'var(--eh-serv)'};
  var TXT={P:'var(--eh-prayer-t)',L:'var(--eh-learn-t)',H:'var(--eh-hosp-t)',S:'var(--eh-serv-t)'};
  var LAB={P:'Pray',L:'Learn',H:'Welcome',S:'Serve'};
  var AW='anotherway@trurocathedral.org.uk', COTE='cote@epiphanyhouse.co.uk';
  // Weekly gatherings. days: 0=Mon … 6=Sun. dur (minutes) is only used for "on now" and calendar end times.
  var WEEKLY=[
    {name:'Morning Prayer',cat:'P',days:[0,1,2,3],t:'08:30',dur:30,where:'Chapel',meta:'Monday to Thursday · hosted by Another Way & the EH team',expect:'Thirty minutes of simple shared prayer, readings and silence.'},
    {name:'Gardening',cat:'S',days:[1],t:'09:00',dur:180,where:'Epiphany House',meta:'Tuesdays · arrive any time',expect:'Outdoor jobs for all abilities. Many of us stay on for the Eucharist and shared lunch.'},
    {name:'Wednesday Prayer',org:'CotE',cat:'P',days:[2],t:'10:00',dur:60,where:'Chapel',meta:'Wednesdays',expect:'Prayer together in the chapel. Everyone is welcome to join.'},
    {name:'Sunday Gathering',org:'Another Way',cat:'P',days:[6],t:'10:30',dur:90,where:'Godrevy Room',meta:'Sundays · contact '+AW,expect:'An informal community gathering. Come as you are.'},
    {name:'Eucharist',cat:'P',days:[1],t:'12:00',dur:40,where:'Chapel',meta:'Tuesdays',expect:'A short, simple communion service in the chapel.'},
    {name:'Shared Lunch',cat:'H',days:[1],t:'12:40',dur:60,where:'Epiphany House',meta:'Every Tuesday',expect:'Bring your own picnic and eat together after the Eucharist.'},
    {name:'Examen',cat:'P',days:[3],t:'16:30',dur:45,where:'Chapel',meta:'followed by end-of-day beverages · also on Zoom',expect:'A short guided look back over the day, then a drink and a chat.'},
    {name:'Compline',org:'CotE',cat:'P',days:[3],t:'20:30',dur:30,where:'Online on Zoom',meta:'For the Zoom link, contact '+COTE,expect:'Quiet night prayer to close the day, from wherever you are.'}
  ];
  // Monthly gatherings. rule: nth weekday of the month (wd 0=Mon), or a fixed list of dates.
  var MONTHLY=[
    {name:'Worship & Intercession',cat:'P',rule:{wd:4,n:1},week:1,pat:'1st Friday',t:'22:00',dur:240,where:'Chapel',meta:'Chapel · 10pm–2am, ending with Compline',expect:'Worship and prayer for Cornwall and the world.'},
    {name:'Formation Group',org:'Another Way',cat:'L',rule:{wd:1,n:2,wk:1},week:2,pat:'Tuesday · 2nd week',t:'19:30',dur:90,where:'Epiphany House',meta:'7.30pm · '+AW,expect:'Exploring faith and discipleship together.'},
    {name:'Social Action Group',org:'Another Way',cat:'S',rule:{wd:1,n:3,wk:1},week:3,pat:'Tuesday · 3rd week',t:'19:30',dur:90,where:'Epiphany House',meta:'7.30pm · '+AW,expect:'Planning and doing practical good in our community.'},
    {name:'Community Meal',org:'Another Way',cat:'H',rule:{wd:1,n:4,wk:1},week:4,pat:'Tuesday · 4th week',t:'19:00',dur:120,where:'Epiphany House',meta:'7pm · '+AW,expect:'A shared meal for everyone. Bring a friend.'},
    {name:'Quiet Day',org:'CotE',cat:'P',dates:['2026-11-14','2026-12-12','2027-01-16','2027-02-13','2027-03-13','2027-04-10','2027-05-15','2027-06-12','2027-07-10','2027-09-11','2027-10-16','2027-11-13','2027-12-11'],week:2,pat:'Saturday · usually 2nd week',t:'10:00',dur:360,where:'Epiphany House',meta:'10am–4pm · no August date · judith.wheatley1@gmail.com',expect:'Spiritual practices, silence and time alone with God. Bring a packed lunch; tea and coffee provided.'}
  ];
  // Special days (festivals and saints' days): one-off services and events. Past dates hide themselves.
  // To feed these from a Microsoft 365 / Outlook calendar, set CALENDAR_FEED to the JSON address
  // from the WordPress snippet (see notes). Anything it returns is added to this list.
  // On the website the page reads the master list from the WordPress snippet (epiphany-rhythm-calendar.php).
  // The lists below are only a fallback for when that snippet isn't installed.
  var DATA_URL='/wp-json/eh/v1/rhythm.json';
  var CALENDAR_FEED='';
  // Public subscribe feed served by the epiphany-rhythm-calendar.php snippet.
  var SITE='https://epiphanyhouse.co.uk', SUBSCRIBE_FEED='/wp-json/eh/v1/rhythm.ics';
  // Calendar logos: upload each company's official logo to the Media Library and paste its address here.
  // Left empty, a plain coloured calendar icon is shown instead.
  var LOGOS={google:'', apple:'', outlook:'', m365:''};
  function logo(key,colour){return LOGOS[key]?'<i class="has-logo"><img src="'+LOGOS[key]+'" alt="" width="20" height="20"></i>':'<i style="background:'+colour+'">'+CALICON+'</i>'}
  var OTHER=[];   // special days come from the Outlook feed via WordPress
  var DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var DAYL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var QP={1:'M12 12 L12 1 A11 11 0 0 1 23 12 Z',2:'M12 12 L23 12 A11 11 0 0 1 12 23 Z',3:'M12 12 L12 23 A11 11 0 0 1 1 12 Z',4:'M12 12 L1 12 A11 11 0 0 1 12 1 Z'};

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function wd(d){return (d.getDay()+6)%7}
  function day0(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
  function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
  function monday(d){return addDays(day0(d),-wd(d))}
  function same(a,b){return a.getFullYear()==b.getFullYear()&&a.getMonth()==b.getMonth()&&a.getDate()==b.getDate()}
  function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  function nth(y,m,w,n,wk){var f=new Date(y,m,1);if(wk){return new Date(y,m,1+(7-wd(f))%7+7*(n-1)+w)}var off=(w-wd(f)+7)%7;return new Date(y,m,1+off+7*(n-1))}   // wk: weekday of week n, week 1 starting on the first Monday
  // England & Wales bank holidays: worked out here, plus any extra days the website sends (e.g. a coronation)
  var BHS=window.EH_BHS||{}, BHX={}, CLS=window.EH_CLS||{};
  function cls(d){var k=iso(d);return CLS[k]&&!bankHols(d.getFullYear())[k]?CLS[k]:''}
  function bankHols(y){if(BHX[y])return BHX[y];var o={};function put(d,n){if(!o[iso(d)])o[iso(d)]=n}
    var j=new Date(y,0,1);put(j,'New Year’s Day');if(wd(j)>4)put(addDays(j,7-wd(j)),'New Year’s Day (substitute)');
    var a=y%19,b=Math.floor(y/100),c=y%100,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-Math.floor(b/4)-g+15)%30,l=(32+2*e+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),x=h+l-7*m+114,ea=new Date(y,Math.floor(x/31)-1,x%31+1);
    put(addDays(ea,-2),'Good Friday');put(addDays(ea,1),'Easter Monday');
    put(nth(y,4,0,1),'Early May bank holiday');var lm=new Date(y,5,0);put(addDays(lm,-wd(lm)),'Spring bank holiday');var la=new Date(y,8,0);put(addDays(la,-wd(la)),'Summer bank holiday');
    var cd=new Date(y,11,25);put(cd,'Christmas Day');put(new Date(y,11,26),'Boxing Day');
    if(wd(cd)==5){put(new Date(y,11,27),'Christmas Day (substitute)');put(new Date(y,11,28),'Boxing Day (substitute)')}
    else if(wd(cd)==6)put(new Date(y,11,27),'Christmas Day (substitute)');
    else if(wd(cd)==4)put(new Date(y,11,28),'Boxing Day (substitute)');
    return BHX[y]=o}
  function bh(d){return BHS[iso(d)]||bankHols(d.getFullYear())[iso(d)]||''}
  function bhn(d){return bh(d).replace(/ \(substitute\)/,'').replace(/ bank holiday$/i,'')}
  function bhLine(d){return cls(d)?cls(d)+' · not meeting':'Bank holiday · '+bhn(d)}
  function ppText(d){return cls(d)?'Not meeting over the '+cls(d)+'. Back as usual afterwards.':'Not meeting for the '+bhn(d)+' bank holiday. Back as usual next time.'}
  function ppLabel(d){var k=iso(d);if(bankHols(d.getFullYear())[k]||(BHS[k]&&!CLS[k]))return 'Postponed · bank holiday';return 'Not meeting'+(CLS[k]?' · '+CLS[k]:'')}
  function isPP(g,d){return (g.days||g.rule)&&bh(d)?ppLabel(d):''}
  function onDate(g,d){
    if(g.skip&&g.skip.indexOf(iso(d))>-1) return false;
    if((g.days||g.rule)&&CLS[iso(d)]) return false;
    if(g.add&&g.add.indexOf(iso(d))>-1) return true;
    if(g.days) return g.days.indexOf(wd(d))>-1;
    if(g.dates) return g.dates.indexOf(iso(d))>-1;
    return same(nth(d.getFullYear(),d.getMonth(),g.rule.wd,g.rule.n,g.rule.wk),d);
  }
  function at(d,t){var p=t.split(':');var x=day0(d);x.setHours(+p[0],+p[1]);return x}
  function fmtT(t){if(!t)return ['TBC',''];var p=t.split(':'),h=+p[0],m=p[1];var u=h<12?'am':'pm';var hh=h%12||12;if(h==12&&m=='00')return ['12','noon'];return [hh+'.'+m,u]}
  function fmtD(d){return DAYL[wd(d)]+' '+d.getDate()+' '+MON[d.getMonth()]}
  function pad(n){return String(n).padStart(2,'0')}
  function gstamp(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00'}
  var CALS=[], CALICON='<svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><rect x="1.5" y="2.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 6h11M4.5 1v3M9.5 1v3" stroke="currentColor" stroke-width="1.4"/></svg>';
  function calLink(g,d){
    if(!g.t) return '';
    CALS.push({g:g,d:d});
    return '<button type="button" class="eh-calbtn" data-cal="'+(CALS.length-1)+'" aria-haspopup="menu" aria-expanded="false">'+CALICON+'Add to calendar</button>';
  }
  function calData(c){
    var g=c.g, s=at(c.d,g.t), e=new Date(s.getTime()+g.dur*60000);
    return {title:g.name+(g.org?' — hosted by '+g.org:'')+' · Epiphany House', s:s, e:e,
      desc:g.expect+'\n'+(g.meta||'')+'\nPlease check with the organiser before you come.',
      loc:g.away?g.where:g.where==='Online on Zoom'?'Online (Zoom)':(g.where&&g.where!=='Epiphany House'?g.where+', ':'')+'Epiphany House, Truro, Cornwall'};
  }
  function utc(d){return d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}
  function icsText(x){
    var esc2=function(t){return String(t).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\;')};
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Epiphany House//Rhythm//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',
      'UID:'+utc(x.s)+'-'+x.title.replace(/[^A-Za-z0-9]/g,'').slice(0,24)+'@epiphanyhouse.co.uk','DTSTAMP:'+utc(new Date()),
      'DTSTART:'+utc(x.s),'DTEND:'+utc(x.e),'SUMMARY:'+esc2(x.title),'DESCRIPTION:'+esc2(x.desc),'LOCATION:'+esc2(x.loc),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  }
  function calOptions(x){
    var q=encodeURIComponent, ms='?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject='+q(x.title)+'&startdt='+q(x.s.toISOString())+'&enddt='+q(x.e.toISOString())+'&body='+q(x.desc)+'&location='+q(x.loc);
    var ics='data:text/calendar;charset=utf-8,'+q(icsText(x)), file=x.title.split(' · ')[0].replace(/[^A-Za-z0-9 ]/g,'').trim().replace(/ +/g,'-')+'.ics';
    return [
      {n:'Google Calendar',k:'google',c:'#4285F4',h:'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+q(x.title)+'&dates='+utc(x.s)+'/'+utc(x.e)+'&details='+q(x.desc)+'&location='+q(x.loc)},
      {n:'Apple Calendar',k:'apple',c:'#8E8E93',h:ics,dl:file,sub:'iPhone, iPad, Mac'},
      {n:'Outlook',k:'outlook',c:'#0F6CBD',h:'https://outlook.live.com/calendar/0/deeplink/compose'+ms,sub:'Outlook.com, Hotmail'},
      {n:'Microsoft 365',k:'m365',c:'#D83B01',h:'https://outlook.office.com/calendar/0/deeplink/compose'+ms,sub:'Work or school'},
      {n:'Other calendar',c:'var(--eh-prayer)',h:ics,dl:file,sub:'Download an .ics file'}
    ];
  }
  var menu=document.createElement('div'); menu.className='eh-calmenu'; menu.setAttribute('role','menu'); menu.hidden=true;
  document.getElementById('eh-rhythm').appendChild(menu);
  var menuBtn=null;
  function closeMenu(){menu.hidden=true; if(menuBtn){menuBtn.setAttribute('aria-expanded','false')} menuBtn=null}
  function openMenu(btn){
    var x=calData(CALS[+btn.dataset.cal]);
    menu.innerHTML='<div class="eh-calmenu-h">Add to your calendar</div>'+calOptions(x).map(function(o){
      return '<a role="menuitem" href="'+o.h+'"'+(o.dl?' download="'+o.dl+'"':' target="_blank" rel="noopener"')+'>'+(o.k?logo(o.k,o.c):'<i style="background:'+o.c+'">'+CALICON+'</i>')+'<span><b>'+o.n+'</b>'+(o.sub?'<small>'+o.sub+'</small>':'')+'</span></a>'}).join('');
    var root=document.getElementById('eh-rhythm').getBoundingClientRect(), b=btn.getBoundingClientRect();
    menu.hidden=false;
    var w=menu.offsetWidth, left=Math.min(Math.max(8,b.right-root.left-w),root.width-w-8);
    var below=window.innerHeight-b.bottom>menu.offsetHeight+16;
    menu.style.left=left+'px';
    menu.style.top=(below?b.bottom-root.top+8:b.top-root.top-menu.offsetHeight-8)+'px';
    menuBtn=btn; btn.setAttribute('aria-expanded','true');
    var first=menu.querySelector('a'); if(first) first.focus();
  }
  document.getElementById('eh-rhythm').addEventListener('click',function(e){
    var b=e.target.closest('.eh-calbtn');
    if(b){e.preventDefault(); if(menuBtn===b){closeMenu()}else{openMenu(b)} return}
    if(e.target.closest('.eh-calmenu a')){setTimeout(closeMenu,50);return}
    if(!e.target.closest('.eh-calmenu')) closeMenu();
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&menuBtn){var b=menuBtn;closeMenu();b.focus()} });
  window.addEventListener('resize',closeMenu);
  function qdot(c,w,size){return '<svg class="eh-q" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="'+c+'" fill-opacity="0.28" stroke="'+c+'" stroke-width="1.5"></circle><path d="'+QP[w]+'" fill="'+c+'"></path></svg>'}

  var ALL=WEEKLY.concat(MONTHLY);
  function withOther(){return ALL.concat(OTHER.map(function(o){return Object.assign({dates:[o.date],pat:'One-off',week:1,meta:o.meta||o.where||''},o)}))}
  var today=day0(new Date()), weekStart=monday(today), sel=wd(today), F={today:'all',week:'all',month:'all',other:'all'};
  function store(k,v){try{localStorage.setItem('eh-'+k,v)}catch(e){}}
  function ok(g,sec){return F[sec]==='all'||g.cat===F[sec]}

  function itemsOn(d,sec){
    sec=sec||'today';
    return withOther().filter(function(g){return onDate(g,d)&&ok(g,sec)})
      .sort(function(a,b){return (a.t||'99')<(b.t||'99')?-1:1});
  }
  function renderDays(){
    var h='';
    for(var i=0;i<7;i++){
      var d=addDays(weekStart,i), its=withOther().filter(function(g){return onDate(g,d)&&ok(g,'today')});
      var dots=its.map(function(g){return '<i style="background:'+COL[g.cat]+(isPP(g,d)?';opacity:.3':'')+'"></i>'}).join('');
      h+='<button type="button" id="eh-day-'+i+'" class="eh-day'+(same(d,today)?' is-today':'')+'" aria-pressed="'+(i===sel)+'" data-i="'+i+'" aria-label="'+fmtD(d)+', '+its.length+' gathering'+(its.length==1?'':'s')+'"><span class="d">'+DAYS[i]+'</span><span class="n">'+d.getDate()+'</span><span class="dots">'+dots+'</span></button>';
    }
    document.getElementById('eh-days').innerHTML=h;
    var off=Math.round((weekStart-monday(today))/(7*864e5));
    var lab=off===0?'This week':off===1?'Next week':off===-1?'Last week':'w/c '+weekStart.getDate()+' '+MON[weekStart.getMonth()];
    document.querySelectorAll('#eh-rhythm .eh-weeklabel').forEach(function(x){x.textContent=lab});
    document.getElementById('eh-today').hidden=off===0&&sel===wd(today);
    document.getElementById('eh-today-wk').hidden=off===0;
  }
  function renderList(){
    var d=addDays(weekStart,sel), its=itemsOn(d), h='';
    its.forEach(function(g,i){
      var t=fmtT(g.t), monthly=!g.days&&!g.date, pp=isPP(g,d);
      h+='<article class="eh-item'+(pp?' is-pp':'')+'" style="animation-delay:'+(i*70)+'ms"><div class="eh-time">'+t[0]+'<small>'+t[1]+'</small></div><div>'
        +'<div class="eh-name">'+(monthly?qdot(COL[g.cat],g.week,14):'<i class="dot" style="background:'+COL[g.cat]+'"></i>')+(pp?'<span class="eh-strike">':'')+esc(g.name)+(g.org?' <span class="org">— hosted by '+esc(g.org)+'</span>':'')+(pp?'</span>':'')+(pp?'<span class="eh-tag eh-pp">'+esc(pp)+'</span>':(g.date?'<span class="eh-tag sp">Special</span>':(monthly?'<span class="eh-tag">Monthly</span>':'')))+'</div>'
        +(pp?'<p class="eh-expect">'+esc(ppText(d))+'</p>':'<p class="eh-expect">'+esc(g.expect)+'</p>')
        +'<div class="eh-meta"><b style="color:'+TXT[g.cat]+'">'+LAB[g.cat]+'</b> · '+esc(monthly?g.pat+' · '+g.meta:(g.where&&g.where!=='Epiphany House'?g.where+' · ':'')+g.meta)+'</div></div>'
        +'<div class="eh-calcell">'+(pp?'':calLink(g,d))+'</div></article>';
    });
    if(!its.length) h='<div class="eh-empty"><span>Nothing planned '+(same(d,today)?'today':'for '+fmtD(d))+'.</span>'+(F.today==='all'?'':'Nothing under '+LAB[F.today]+' on this day. ')+'Do look at another day, or the monthly gatherings below.</div>';
    document.getElementById('eh-list').innerHTML=h;
  }
  function nextOcc(g,from){
    for(var i=0;i<400;i++){var d=addDays(day0(from),i);if(onDate(g,d)&&!isPP(g,d)){if(!g.t||at(d,g.t).getTime()+g.dur*60000>from.getTime()||i>0)return d}}
    return null;
  }
  function addIn(g,y,m){if(!g.add)return null;for(var i=0;i<g.add.length;i++){var p=g.add[i].split('-');if(+p[0]==y&&+p[1]-1==m)return new Date(+p[0],+p[1]-1,+p[2])}return null}
  function thisMonth(g,y,m){
    var ex=addIn(g,y,m); if(ex) return ex;
    if(g.rule){var r=nth(y,m,g.rule.wd,g.rule.n,g.rule.wk); return (g.skip&&g.skip.indexOf(iso(r))>-1)?null:r;}
    for(var i=0;i<g.dates.length;i++){var p=g.dates[i].split('-');if(+p[0]==y&&+p[1]-1==m)return new Date(+p[0],+p[1]-1,+p[2])}
    return null;
  }
  function renderWeek(){
    var h='', off=Math.round((weekStart-monday(today))/(7*864e5));
    document.getElementById('eh-weekhead').innerHTML=off===0?'This <em>week</em>':off===1?'Next <em>week</em>':off===-1?'Last <em>week</em>':'Week of <em>'+weekStart.getDate()+' '+MON[weekStart.getMonth()]+'</em>';
    for(var i=0;i<7;i++){
      var d=addDays(weekStart,i), its=itemsOn(d,'week'), cls=same(d,today)?' is-today':(d<today?' is-past':'');
      h+='<div class="eh-wkcol'+cls+'"><div class="eh-wkhead"><b>'+DAYS[i]+'</b>'+(same(d,today)?'<em>Today</em>':'')+'<span>'+d.getDate()+'</span></div>'+(bh(d)?'<div class="eh-wkbh">'+esc(bhLine(d))+'</div>':'')+'<div class="eh-wkbody">'
        +(its.length?its.map(function(g){var t=fmtT(g.t),pp=isPP(g,d);return '<button type="button" class="eh-wki'+(pp?' is-pp':'')+'" data-i="'+i+'" style="--c:'+COL[g.cat]+'"><small>'+(g.t?t.join(''):'Time TBC')+'</small><span>'+esc(g.name)+(pp?'<span class="eh-tag eh-pp">'+esc(pp.split(' · ')[0])+'</span>':(g.date?'<span class="eh-tag sp">Special</span>':(!g.days?'<span class="eh-tag">Monthly</span>':'')))+'</span></button>'}).join(''):'<div class="eh-wknone">Nothing planned</div>')
        +'</div></div>';
    }
    document.getElementById('eh-wk').innerHTML=h;
  }
  function renderMonths(){
    var now=new Date(), h='';
    document.getElementById('eh-monthhead').innerHTML='This <em>month</em> <span style="font-size:.5em;color:var(--eh-muted);font-style:normal">'+['January','February','March','April','May','June','July','August','September','October','November','December'][today.getMonth()]+'</span>';
    var mlist=MONTHLY.filter(function(g){return ok(g,'month')});
    if(!mlist.length) h='<div class="eh-empty"><span>Nothing under '+LAB[F.month]+' this month.</span>Do look at the weekly gatherings above, or choose All.</div>';
    mlist.forEach(function(g){
      var dm=thisMonth(g,today.getFullYear(),today.getMonth());
      var past=dm&&(g.t?at(dm,g.t).getTime()+g.dur*60000<now.getTime():dm<today);
      var pp=dm&&isPP(g,dm);
      var d=(dm&&!past&&!pp)?dm:nextOcc(g,now);
      var t=fmtT(g.t);
      var when=pp?'<small>'+esc(pp)+'</small>'+fmtD(dm):dm?(past?'<small>Done this month</small>'+fmtD(dm):'<small>This month</small>'+fmtD(dm)):'<small>Not this month</small>'+(g.name==='Quiet Day'?'No date':'—');
      var nxt=(past||!dm||pp)&&d?'<div class="eh-meta" style="margin-top:4px">Next: '+fmtD(d)+'</div>':'';
      h+='<article class="eh-m'+(past?' is-past':'')+(pp&&!past?' is-pp':'')+'"><div class="when"><span class="pat">'+qdot(COL[g.cat],g.week,18)+esc(g.pat)+'</span>'
        +'<div class="nextd">'+when+'</div>'+nxt+'</div>'
        +'<div><div class="eh-name">'+esc(g.name)+(g.org?' <span class="org">— hosted by '+esc(g.org)+'</span>':'')+'</div>'
        +'<p class="eh-expect">'+esc(g.expect)+'</p>'
        +'<div class="eh-meta"><b style="color:'+TXT[g.cat]+'">'+LAB[g.cat]+'</b> · '+esc(g.meta)+'</div></div>'
        +'<div class="eh-calcell">'+(d?calLink(g,d):'')+'</div></article>';
    });
    document.getElementById('eh-months').innerHTML=h;
  }
  function renderOther(){
    var now=new Date(), h='';
    var list=OTHER.map(function(g){var p=g.date.split('-');return {g:g,d:new Date(+p[0],+p[1]-1,+p[2])}})
      .filter(function(o){return !o.g.t||at(o.d,o.g.t).getTime()+o.g.dur*60000>now.getTime()||o.d>=today})
      .sort(function(a,b){return a.d-b.d});
    list=list.filter(function(o){return ok(o.g,'other')});
    list.forEach(function(o){
      var g=o.g, t=fmtT(g.t);
      h+='<article class="eh-m"><div class="when"><span class="pat">'+DAYL[wd(o.d)]+'</span>'
        +'<div class="nextd">'+o.d.getDate()+' '+MON[o.d.getMonth()]+' '+o.d.getFullYear()+'<small style="margin:4px 0 0">'+t.join('')+'</small></div></div>'
        +'<div><div class="eh-name"><i class="dot" style="background:'+COL[g.cat]+'"></i>'+esc(g.name)+(g.org?' <span class="org">— hosted by '+esc(g.org)+'</span>':'')+'</div>'
        +(g.expect?'<p class="eh-expect">'+esc(g.expect)+'</p>':'')
        +'<div class="eh-meta"><b style="color:'+TXT[g.cat]+'">'+LAB[g.cat]+'</b> · '+esc(g.where||'Epiphany House')+'</div></div>'
        +'<div class="eh-calcell">'+calLink(g,o.d)+'</div></article>';
    });
    if(!list.length) h=F.other==='all'?'<div class="eh-empty"><span>More special days soon.</span>Festivals and saints\u2019 days will appear here.</div>':'<div class="eh-empty"><span>More special days to come.</span>Choose All to see every festival and saints\u2019 day.</div>';
    document.getElementById('eh-other').innerHTML=h;
  }
  function loadFeed(){
    if(!CALENDAR_FEED) return;
    fetch(CALENDAR_FEED).then(function(r){return r.json()}).then(function(evts){
      evts.forEach(function(e){
        var st=new Date(e.start), en=new Date(e.end||e.start);
        if(OTHER.some(function(o){return o.name===e.title&&o.date===iso(st)})) return;
        var c=/lunch|meal|supper|tea|breakfast|welcome|open house/i.test(e.title)?'H':/study|course|formation|lecture|learn|talk/i.test(e.title)?'L':/garden|volunteer|social action|work ?day|creation/i.test(e.title)?'S':'P';
        OTHER.push({name:e.title,cat:c,date:iso(st),t:e.allDay?null:pad(st.getHours())+':'+pad(st.getMinutes()),dur:Math.max(30,(en-st)/60000),where:e.location||'Epiphany House',expect:e.description||''});
      });
      renderOther(); renderNext();
    }).catch(function(){});
  }
  function renderNext(){
    var now=new Date(), best=null;
    for(var i=0;i<45&&!best;i++){
      var d=addDays(today,i);
      ALL.concat(OTHER.map(function(o){return Object.assign({dates:[o.date]},o)})).filter(function(g){return g.t&&onDate(g,d)&&!isPP(g,d)}).sort(function(a,b){return a.t<b.t?-1:1}).some(function(g){
        var s=at(d,g.t), e=new Date(s.getTime()+g.dur*60000);
        if(e>now){best={g:g,d:d,s:s,on:s<=now};return true}
      });
    }
    if(!best) return;
    var g=best.g, mins=Math.round((best.s-now)/60000), rel;
    if(best.on) rel='On now';
    else if(mins<60) rel='Starts in '+mins+' min';
    else if(same(best.d,today)) rel='Today · '+fmtT(g.t).join('');
    else if(same(best.d,addDays(today,1))) rel='Tomorrow · '+fmtT(g.t).join('');
    else rel=fmtD(best.d)+' · '+fmtT(g.t).join('');
    document.getElementById('eh-next-label').lastChild.textContent=best.on?'Happening now':'Next at the house';
    document.getElementById('eh-next-name').innerHTML=esc(g.name)+(g.org?' <span style="color:var(--eh-muted);font-size:.7em">— hosted by '+esc(g.org)+'</span>':'');
    document.getElementById('eh-next-when').textContent=rel+(g.where?' · '+g.where:'');
    document.getElementById('eh-next-exp').textContent=g.expect;
    var nx=document.querySelector('.eh-next'); if(nx) nx.style.setProperty('--sw',COL[g.cat]||'#D89F3A');
    document.getElementById('eh-next-cal').innerHTML=best.on?'':calLink(g,best.d);
  }
  function renderFilters(){
    document.querySelectorAll('#eh-rhythm .eh-chips').forEach(function(g){
      var sec=g.dataset.sec, h=g.querySelector('.eh-showall');
      if(F[sec]!=='all'){ if(!h){h=document.createElement('button');h.type='button';h.className='eh-showall';g.appendChild(h)} h.textContent='Showing '+LAB[F[sec]]+' only · Show all'; h.hidden=false; }
      else if(h){h.hidden=true}
    });
    document.querySelectorAll('#eh-rhythm .eh-chips').forEach(function(g){g.querySelectorAll('.eh-chip').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===F[g.dataset.sec]))})});
  }
  function dayHead(){var d=addDays(weekStart,sel);document.getElementById('eh-dayhead').innerHTML=(bh(d)?'<span class="eh-bhname">'+esc(bhLine(d))+'</span>':'')+(same(d,today)?'<em>Today</em>':DAYL[wd(d)]+' <em>'+d.getDate()+' '+MON[d.getMonth()]+'</em>')}
  function all(){renderFilters();renderDays();renderList();renderWeek();dayHead()}

  document.getElementById('eh-days').addEventListener('click',function(e){var b=e.target.closest('.eh-day');if(!b)return;sel=+b.dataset.i;renderDays();renderList();dayHead()});
  document.getElementById('eh-wk').addEventListener('click',function(e){var b=e.target.closest('.eh-wki');if(!b)return;sel=+b.dataset.i;renderDays();renderList();dayHead();
    var top=document.getElementById('eh-dayhead');try{top.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}catch(x){top.scrollIntoView()}});
  document.querySelectorAll('#eh-rhythm .eh-chips').forEach(function(grp){grp.addEventListener('click',function(e){
    var sec=grp.dataset.sec;if(e.target.closest('.eh-showall')){F[sec]='all'}else{var b=e.target.closest('.eh-chip');if(!b)return;F[sec]=b.dataset.f}
    renderFilters();
    if(sec==='today'){renderDays();renderList()}else if(sec==='week'){renderWeek()}else if(sec==='month'){renderMonths()}else{renderOther()}
  })});
  document.querySelectorAll('#eh-rhythm [data-act]').forEach(function(b){b.addEventListener('click',function(){
    var a=b.dataset.act; if(a==='prev')weekStart=addDays(weekStart,-7); else if(a==='next')weekStart=addDays(weekStart,7); else {weekStart=monday(today);sel=wd(today)}
    all();
  })});
  document.getElementById('eh-days').addEventListener('keydown',function(e){
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    sel=(sel+(e.key==='ArrowRight'?1:6))%7;renderDays();renderList();dayHead();document.getElementById('eh-day-'+sel).focus();
  });

  function renderSubscribe(){
    var cats=['P','L','H','S','X'].filter(function(c){return document.getElementById('eh-t-'+c).checked});
    var names={P:'Pray',L:'Learn',H:'Welcome',S:'Serve',X:'Special days'};
    document.getElementById('eh-t-all').checked=cats.length===5;
    var abs=(/^https?:/.test(SUBSCRIBE_FEED)?SUBSCRIBE_FEED:SITE+SUBSCRIBE_FEED)+(cats.length&&cats.length<5?'?cats='+cats.join(','):'');
    var web=abs.replace(/^https?:/,'webcal:'), q=encodeURIComponent, nm=q('Epiphany House'+(cats.length<5?' · '+cats.map(function(c){return names[c]}).join(' · '):''));
    var none=!cats.length; document.getElementById('eh-sub-none').hidden=!none;
    var opts=[
      {n:'Apple Calendar',k:'apple',sub:'iPhone, iPad, Mac',c:'#8E8E93',h:web},
      {n:'Google Calendar',k:'google',sub:'Android and web',c:'#4285F4',h:'https://calendar.google.com/calendar/render?cid='+q(web)},
      {n:'Outlook',k:'outlook',sub:'Outlook.com, Hotmail',c:'#0F6CBD',h:'https://outlook.live.com/calendar/0/addfromweb?url='+q(abs)+'&name='+nm},
      {n:'Microsoft 365',k:'m365',sub:'Work or school',c:'#D83B01',h:'https://outlook.office.com/calendar/0/addfromweb?url='+q(abs)+'&name='+nm}
    ];
    var h=opts.map(function(o){return '<a href="'+o.h+'" target="_blank" rel="noopener">'+logo(o.k,o.c)+'<span><b>'+o.n+'</b><small>'+o.sub+'</small></span></a>'}).join('')
      +'<button type="button" id="eh-sub-copy" data-url="'+abs+'"><i style="background:var(--eh-prayer)"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></i><span><b>Copy link</b><small>For any other calendar</small></span></button>';
    var box=document.getElementById('eh-sub-opts'); box.innerHTML=h; box.classList.toggle('is-off',none);
    document.getElementById('eh-sub-copy').addEventListener('click',function(){
      var b=this, u=b.dataset.url, lab=b.querySelector('b');
      var done=function(t){lab.textContent=t;setTimeout(function(){lab.textContent='Copy link'},2200)};
      try{navigator.clipboard.writeText(u).then(function(){done('Link copied')},function(){done(u)})}catch(e){done(u)}
    });
  }
  document.getElementById('eh-ticks').addEventListener('change',function(e){
    if(e.target.id==='eh-t-all'){['P','L','H','S','X'].forEach(function(c){document.getElementById('eh-t-'+c).checked=e.target.checked})}
    renderSubscribe();
  });
  function loadData(){
    if(!DATA_URL) return;
    fetch(DATA_URL,{headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
      if(!d||!d.weekly||!d.monthly) return;
      WEEKLY=d.weekly; MONTHLY=d.monthly; OTHER=d.special||[]; BHS=d.bankHolidays||{}; CLS=d.closed||{}; ALL=WEEKLY.concat(MONTHLY); CALS=[];
      all(); renderMonths(); renderOther(); renderNext();
    }).catch(function(){});
  }
  all();renderMonths();renderOther();renderNext();renderSubscribe();loadData();loadFeed();
  setInterval(function(){var t=day0(new Date());if(!same(t,today)){today=t}renderNext()},60000);
})();
/* Full-bleed: the page around the rhythm takes the rhythm's own background, so there is no pale margin.
   Only runs on the page that holds the rhythm; follows light/dark mode. */
(function(){
  var r=document.getElementById('eh-rhythm'); if(!r) return;
  function paint(){
    var bg=getComputedStyle(r).backgroundColor; if(!bg) return;
    document.documentElement.style.backgroundColor=bg; document.body.style.backgroundColor=bg;
    for(var el=r.parentElement; el&&el!==document.body; el=el.parentElement){
      var c=getComputedStyle(el).backgroundColor;
      if(c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent') el.style.backgroundColor='transparent';
    }
  }
  paint();
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){setTimeout(paint,50)})}catch(e){}
  window.addEventListener('load',paint);
})();
