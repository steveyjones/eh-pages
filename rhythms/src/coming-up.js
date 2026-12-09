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
      if(n.on) rel='Happening now'; else if(mins<60) rel='Starts in '+mins+' min'; else rel=relDay(n.d,today)+' · '+fmtT(g.t);
      f='<div class="ehc-feat" style="--c:'+(TXT[g.cat]||TXT.P)+'">'
        +'<svg class="ehc-rings" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="44"/></svg>'
        +'<p class="ehc-flabel">'+(n.on?'<i class="ehc-pulse"></i>Happening now':'Next at the house')+'</p>'
        +'<h3>'+esc(g.name)+'</h3>'+(g.org?'<p class="ehc-forg">Hosted by '+esc(g.org)+'</p>':'')
        +'<p class="ehc-fwhen">'+(n.on?fmtT(g.t)+' · '+relDay(n.d,today):rel)+'</p>'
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
    root.querySelector('.ehc-range').textContent=OFF===0?'Next '+CFG.week+' days':a.getDate()+' '+MON[a.getMonth()]+' – '+b.getDate()+' '+MON[b.getMonth()];
    root.querySelector('.ehc-prev').hidden=OFF===0;
    root.querySelector('.ehc-next').innerHTML='Next '+CFG.week+' days &rarr;';
    root.querySelector('.ehc-prev').innerHTML='&larr; '+(OFF===CFG.week?'Back to today':'Previous '+CFG.week+' days');
    // Special days ahead
    var sp=(data.special||[]).map(function(s){var p=s.date.split('-');return {g:s,d:new Date(+p[0],+p[1]-1,+p[2])}})
      .filter(function(o){return new Date(at(o.d,o.g.t).getTime()+(o.g.dur||60)*60000)>now})
      .sort(function(a,b){return a.d-b.d}).slice(0,3);
    root.querySelector('.ehc-special').innerHTML=sp.map(function(o){
      return '<div class="ehc-sp"><div class="ehc-spd"><small>'+MON[o.d.getMonth()]+'</small><b>'+o.d.getDate()+'</b></div><div><p class="ehc-spk">Special day · '+DAYL[wd(o.d)]+'</p><p class="ehc-spn">'+esc(o.g.name)+'</p><p class="ehc-spm">'+fmtT(o.g.t)+' · '+esc(whereOf(o.g))+'</p></div></div>'}).join('');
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
