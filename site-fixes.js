/* Nasheed Library site fixes: cookie consent, analytics, feedback validation/spam,
   broken-link + HTTPS repair, alt text, lazy images, contrast and mobile tweaks. */
(function(){
'use strict';
if(location.protocol==='http:'&&/\.github\.io$/.test(location.hostname))location.replace('https://'+location.host+location.pathname+location.search+location.hash);
var css=document.createElement('style');
css.textContent=':focus-visible{outline:3px solid #f59e0b;outline-offset:2px}'+'#sf-nav{position:fixed;left:10px;bottom:10px;z-index:9998;background:#052e22;color:#fff;border-radius:999px;padding:7px 12px;font:600 13px system-ui;box-shadow:0 4px 18px #0005}'+'#sf-nav a,#sf-nav button{color:#fff;background:none;border:0;font:inherit;cursor:pointer;text-decoration:underline;margin:0 4px}'+'#sf-cookie{position:fixed;left:12px;right:12px;bottom:52px;z-index:9999;max-width:560px;margin:auto;background:#fff;color:#10231b;border:2px solid #065f46;border-radius:14px;padding:14px;font:15px/1.5 system-ui;box-shadow:0 10px 35px #0006}'+'#sf-cookie button{background:#065f46;color:#fff;border:0;border-radius:8px;padding:9px 14px;margin:6px 6px 0 0;font-weight:700;cursor:pointer}'+'#sf-cookie button.alt{background:#e5e7eb;color:#111}'+'#sf-dlg{border:2px solid #065f46;border-radius:16px;max-width:min(92vw,480px);font:15px system-ui;color:#10231b}'+'#sf-dlg label{display:block;margin:10px 0}'+'#sf-dlg input,#sf-dlg textarea{width:100%;box-sizing:border-box;padding:10px;margin-top:4px;border:1px solid #6b7280;border-radius:8px}'+'#sf-dlg .err{color:#b91c1c;font-weight:700}'+'@media(max-width:640px){#sf-nav{font-size:12px;left:6px;bottom:6px}body{overflow-x:hidden}img,video{max-width:100%;height:auto}}'+'@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}';
document.head.appendChild(css);
function fix(root){
 (root||document).querySelectorAll('a[href]').forEach(function(a){
  var h=a.getAttribute('href');if(!h)return;
  h=h.replace('https://nasheed1.github.io','https://nasheedulislam.github.io').replace('http://nasheed1.github.io','https://nasheedulislam.github.io').replace('https://github.com/nasheed1/','https://github.com/nasheedulislam/').replace(/^http:\/\/(?=[^/]*(github\.io|github\.com))/,'https://');
  if(h!==a.getAttribute('href'))a.setAttribute('href',h);
  if(a.target==='_blank')a.rel='noopener noreferrer';
 });
 (root||document).querySelectorAll('img').forEach(function(im){
  if(!im.hasAttribute('alt'))im.alt=(im.title||'Nasheed Library illustration');
  im.loading=im.loading||'lazy';im.decoding='async';
 });
}
fix(document);
new MutationObserver(function(){fix(document)}).observe(document.documentElement,{childList:true,subtree:true});
function analytics(){
 try{var k='sf-pageviews';localStorage.setItem(k,String((+localStorage.getItem(k)||0)+1))}catch(e){}
 window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'page_view',page_path:location.pathname});
}
var consent=null;try{consent=localStorage.getItem('sf-consent')}catch(e){}
if(consent==='yes')analytics();
var nav=document.createElement('nav');nav.id='sf-nav';nav.setAttribute('aria-label','Site links');
nav.innerHTML='<a href="/privacy.html">Privacy</a>·<a href="/terms.html">Terms</a>·<button type="button" id="sf-open">Feedback</button>';
document.body.appendChild(nav);
if(!consent){
 var b=document.createElement('div');b.id='sf-cookie';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie consent');
 b.innerHTML='We store a consent choice and, only if you accept, aggregate analytics. See <a href="/privacy.html">Privacy Policy</a>.<br><button id="sf-yes">Accept</button><button class="alt" id="sf-no">Decline</button>';
 document.body.appendChild(b);
 b.querySelector('#sf-yes').onclick=function(){try{localStorage.setItem('sf-consent','yes')}catch(e){}b.remove();analytics()};
 b.querySelector('#sf-no').onclick=function(){try{localStorage.setItem('sf-consent','no')}catch(e){}b.remove()};
}
var dlg=document.createElement('dialog');dlg.id='sf-dlg';var opened=0;
dlg.innerHTML='<form method="dialog" id="sf-form" novalidate><h2>Feedback</h2>'+
'<label>Name <input name="name" required minlength="2" maxlength="60" autocomplete="name"></label>'+
'<label>Email <input name="email" type="email" required maxlength="120" autocomplete="email"></label>'+
'<label>Message <textarea name="message" required minlength="10" maxlength="2000" rows="5"></textarea></label>'+
'<label style="position:absolute;left:-9999px" aria-hidden="true">Leave blank <input name="website" tabindex="-1" autocomplete="off"></label>'+
'<p class="err" id="sf-err" role="alert"></p><button value="cancel">Cancel</button> <button id="sf-send" value="send">Send via GitHub</button></form>';
document.body.appendChild(dlg);
document.getElementById('sf-open').onclick=function(){opened=Date.now();dlg.showModal()};
dlg.querySelector('#sf-form').addEventListener('submit',function(ev){
 if(ev.submitter&&ev.submitter.value==='cancel')return;
 ev.preventDefault();
 var f=ev.target,err=dlg.querySelector('#sf-err');
 var name=f.name.value.trim(),email=f.email.value.trim(),msg=f.message.value.trim();
 var links=(msg.match(/https?:\/\//g)||[]).length;
 var bad='';
 if(f.website.value)bad='Spam check failed.';
 else if(Date.now()-opened<3000)bad='Please take a moment to complete the form.';
 else if(name.length<2)bad='Please enter your name.';
 else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))bad='Please enter a valid email address.';
 else if(msg.length<10)bad='Message must be at least 10 characters.';
 else if(links>2)bad='Too many links (spam protection).';
 if(bad){err.textContent=bad;return}
 err.textContent='';
 var url='https://github.com/nasheedulislam/nasheedulislam.github.io/issues/new?title='+encodeURIComponent('Feedback from '+name)+'&body='+encodeURIComponent(msg+'\n\nContact: '+email);
 window.open(url,'_blank','noopener');dlg.close();
});
})();
