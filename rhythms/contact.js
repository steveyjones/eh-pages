/* Built from rhythms/src by rhythms/build.py. Edit the sources, not this file. */
(function(){
  var s=document.currentScript, host=document.getElementById("eh-contact-mount");
  if(!host){host=document.createElement('div');host.id="eh-contact-mount";s.parentNode.insertBefore(host,s);}
  if(host.getAttribute('data-ready'))return; host.setAttribute('data-ready','1');
  host.innerHTML="<link rel=\"stylesheet\" href=\"https://use.typekit.net/mij0hjr.css\">\n<style>\n#eh-contact{--ink:#0E2A2B;--muted:#3E5653;--c:#9E3E3A;font-family:'soleil','Helvetica Neue',Arial,sans-serif;font-size:16px;font-weight:400;line-height:1.5;color:var(--ink);background:#F7F9F7;border-radius:16px;padding:clamp(22px,4vw,44px);width:100%;max-width:1280px;margin:0 auto;box-sizing:border-box;position:relative;text-align:left}\n#eh-contact *{box-sizing:border-box}\n#eh-contact h3{font-family:'nocturne-serif-lights',Georgia,serif!important;font-weight:300!important;font-size:clamp(32px,4vw,42px)!important;line-height:1.1!important;letter-spacing:0!important;text-transform:none!important;margin:0 0 6px!important;color:var(--ink)!important}\n#eh-contact h3 em{font-style:italic;color:var(--c)!important}\n#eh-contact p{margin:0}\n#eh-contact .ehct-lead{color:var(--muted);margin:0 0 20px}\n#eh-contact form{margin:0;display:block}\n#eh-contact .ehct-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n#eh-contact .full{grid-column:1/-1}\n#eh-contact .ehct-f label{display:block;font:600 12px/1.3 'soleil','Helvetica Neue',Arial,sans-serif!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:var(--muted)!important;margin:0 0 8px!important;padding:0}\n#eh-contact .ehct-f input,#eh-contact .ehct-f select,#eh-contact .ehct-f textarea{font:400 16px/1.4 'soleil','Helvetica Neue',Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--ink)!important;background-color:#fff!important;border:1.5px solid #B9C6C1!important;border-radius:8px!important;padding:11px 12px!important;width:100%!important;height:auto!important;min-height:48px;margin:0!important;box-shadow:none!important}\n#eh-contact .ehct-f textarea{min-height:150px;resize:vertical;display:block}\n#eh-contact .ehct-f input:focus,#eh-contact .ehct-f select:focus,#eh-contact .ehct-f textarea:focus{border-color:var(--c)!important;outline:2px solid var(--c)!important;outline-offset:1px}\n#eh-contact.tried .ehct-f :invalid{border-color:var(--c)!important}\n#eh-contact .ehct-consent{display:flex;align-items:flex-start;gap:10px;font:400 15px/1.45 'soleil','Helvetica Neue',Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--ink)!important;margin:18px 0 0!important;cursor:pointer}\n#eh-contact .ehct-consent input{width:20px!important;height:20px!important;margin:1px 0 0!important;flex:none;accent-color:#0E2A2B;cursor:pointer}\n#eh-contact .ehct-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}\n#eh-contact .ehct-err{color:#B23A22;font-size:15px;margin:14px 0 0}\n#eh-contact [hidden]{display:none!important}\n#eh-contact button.ehct-go{font:600 16px/1.2 'soleil','Helvetica Neue',Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:#EEF2EF!important;background:#0E2A2B!important;border:0!important;border-radius:999px!important;padding:14px 26px!important;margin:22px 0 0!important;min-height:48px;width:auto;cursor:pointer;box-shadow:none!important;-webkit-appearance:none;appearance:none}\n#eh-contact button.ehct-go:hover{background:#1D4546!important}\n#eh-contact button.ehct-go:focus-visible{outline:2px solid var(--c)!important;outline-offset:3px}\n#eh-contact button.ehct-go:disabled{opacity:.6;cursor:default}\n#eh-contact button.ehct-go::before,#eh-contact button.ehct-go::after{display:none!important;content:none!important}\n@media (max-width:600px){#eh-contact .ehct-grid{grid-template-columns:1fr}}\n</style>\n<section id=\"eh-contact\" aria-labelledby=\"ehct-h\">\n  <form novalidate>\n    <h3 id=\"ehct-h\">Send a <em>message</em></h3>\n    <p class=\"ehct-lead\">We read every message. If it's urgent, please call the house.</p>\n    <div class=\"ehct-grid\">\n      <div class=\"ehct-f full\"><label for=\"ehct-topic\">What's it about?</label><select id=\"ehct-topic\" name=\"topic\"><option>General question</option><option>Bookings</option><option>Prayer request</option><option>Volunteering</option><option>Press or partnership</option></select></div>\n      <div class=\"ehct-f\"><label for=\"ehct-name\">Your name</label><input id=\"ehct-name\" name=\"name\" type=\"text\" required autocomplete=\"name\"></div>\n      <div class=\"ehct-f\"><label for=\"ehct-email\">Email</label><input id=\"ehct-email\" name=\"email\" type=\"email\" required autocomplete=\"email\"></div>\n      <div class=\"ehct-f full\"><label for=\"ehct-msg\">Your message</label><textarea id=\"ehct-msg\" name=\"msg\" required></textarea></div>\n    </div>\n    <div class=\"ehct-hp\" aria-hidden=\"true\"><label>Leave this empty<input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n    <label class=\"ehct-consent\"><input type=\"checkbox\" name=\"consent\" value=\"yes\" required><span>I'm happy for Epiphany House to use these details to reply to me. We never share them.</span></label>\n    <label class=\"ehct-consent ehct-news\"><input type=\"checkbox\" name=\"newsletter\" value=\"yes\"><span>Yes, please also email me news and events from Epiphany House. I can unsubscribe at any time using the link in every email. (Optional)</span></label>\n    <p class=\"ehct-err\" role=\"alert\" hidden></p>\n    <button type=\"submit\" class=\"ehct-go\">Send message</button>\n  </form>\n</section>\n";
})();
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
    btn.disabled=true; btn.textContent='Sending\u2026';
    post(data)
      .then(function(){
        var signed=!!news;
        if(news){ setTimeout(sendNews,3000); window.addEventListener('pagehide',sendNews); }   // a pause, so GHL creates one contact, not two
        root.innerHTML='<div role="status" tabindex="-1"><h3>Thank you</h3><p>Your message is with us and we\u2019ll reply soon.'+(signed?' You\u2019re on the newsletter list too.':'')+'</p></div>';
        root.firstChild.focus(); root.scrollIntoView({block:'center'});
      })
      .catch(function(){btn.disabled=false; btn.textContent='Send message'; fail('That didn\u2019t send. Please try again, or email the house directly.');});
  });
})();

