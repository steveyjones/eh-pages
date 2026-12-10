(function(){
  // The Contact page's message form. Sends exactly what the Get involved pop-up's "Send a message" form sends.
  var root=document.getElementById('eh-contact'); if(!root) return;
  var WEBHOOK='https://services.leadconnectorhq.com/hooks/CQDKuqnaUyXKiJycrMKJ/webhook-trigger/ee0d27b7-7f6e-4993-9e83-e2b52efc81b8';
  var form=root.querySelector('form'), err=root.querySelector('.ehct-err'), btn=root.querySelector('.ehct-go');
  function fail(m){err.textContent=m; err.hidden=false;}
  form.addEventListener('submit',function(e){
    e.preventDefault(); err.hidden=true;
    if(!form.checkValidity()){
      root.classList.add('tried');
      var bad=form.querySelector('input:invalid,textarea:invalid,select:invalid');
      fail(bad.name==='consent'?'Please tick the box so we can reply to you.':bad.type==='email'?'Please check your email address.':'Please fill in the highlighted details.');
      bad.focus(); return;
    }
    if(form.elements.website.value) return;   // spam trap
    var data={form:'message',page:location.href,sent:new Date().toISOString()};
    new FormData(form).forEach(function(v,k){ if(k!=='website') data[k]=v; });
    var nm=String(data.name||'').trim().split(/\s+/); data.first_name=nm.shift()||''; data.last_name=nm.join(' ');
    data.form_title='Message';
    // Newsletter box ticked: after the message, send the same sign-up the homepage newsletter form sends (GHL tags it eh-newsletter).
    var news=null;
    if(data.newsletter) news={form:'newsletter',form_title:'Newsletter',tags:'eh-newsletter',tag:'eh-newsletter',first_name:data.first_name,last_name:data.last_name,
      name:String(data.name).trim(),email:data.email,consent:'yes',consent_text:root.querySelector('.ehct-news span').textContent.replace(/ \(Optional\)$/,'').trim(),
      consent_at:data.sent,page:data.page,sent:data.sent,source:'Contact page form'};
    function post(d){return fetch(WEBHOOK,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(d).toString()});}
    function sendNews(){ if(!news) return; var d=news; news=null; post(d).catch(function(){}); }
    btn.disabled=true; btn.textContent='Sending…';
    post(data)
      .then(function(){
        var signed=!!news;
        if(news){ setTimeout(sendNews,3000); window.addEventListener('pagehide',sendNews); }   // a pause, so GHL creates one contact, not two
        root.innerHTML='<div role="status" tabindex="-1"><h3>Thank you</h3><p>Your message is with us and we’ll reply soon.'+(signed?' You’re on the newsletter list too.':'')+'</p></div>';
        root.firstChild.focus(); root.scrollIntoView({block:'center'});
      })
      .catch(function(){btn.disabled=false; btn.textContent='Send message'; fail('That didn’t send. Please try again, or email the house directly.');});
  });
})();
