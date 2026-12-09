(function(){
  var root=document.getElementById('eh-news'); if(!root) return;
  var WEBHOOK='https://services.leadconnectorhq.com/hooks/CQDKuqnaUyXKiJycrMKJ/webhook-trigger/ee0d27b7-7f6e-4993-9e83-e2b52efc81b8';
  var TAG='eh-newsletter';
  var form=root.querySelector('.ehn-form'), err=root.querySelector('.ehn-err'), btn=root.querySelector('.ehn-go');
  function fail(m){err.textContent=m; err.hidden=false;}
  form.addEventListener('submit',function(e){
    e.preventDefault(); err.hidden=true;
    var fd=new FormData(form);
    if(fd.get('website')) return;                                   // spam trap
    var first=String(fd.get('first_name')||'').trim(), email=String(fd.get('email')||'').trim();
    if(!first){fail('Please add your first name.'); form.first_name.focus(); return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail('Please check your email address.'); form.email.focus(); return;}
    if(!fd.get('consent')){fail('Please tick the box so we can email you.'); return;}
    var consentText=root.querySelector('.ehn-consent span').textContent.trim();
    var data={form:'newsletter', form_title:'Newsletter', tags:TAG, tag:TAG, first_name:first, last_name:String(fd.get('last_name')||'').trim(),
      name:(first+' '+String(fd.get('last_name')||'')).trim(), email:email, consent:'yes', consent_text:consentText,
      consent_at:new Date().toISOString(), page:location.href, sent:new Date().toISOString(), source:'Website newsletter form'};
    btn.disabled=true; btn.textContent='Signing you up…';
    fetch(WEBHOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data).toString()})
      .then(function(){
        root.querySelector('.ehn-box').innerHTML='<div class="ehn-done" role="status"><h3>Thank you, '+first.replace(/[<>&"]/g,'')+'</h3><p>You’re on the list. Look out for our next newsletter.</p></div>';
      })
      .catch(function(){btn.disabled=false; btn.textContent='Sign me up'; fail('That didn’t send. Please try again in a moment.');});
  });
})();
