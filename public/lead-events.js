(function(){
 var GA4_ID='G-JNMHJTC4KR';
 function send(name, params){
  window.dataLayer=window.dataLayer||[];
  var payload=params||{};
  payload.send_to=GA4_ID;
  if(typeof window.gtag==='function'){
   window.gtag('event', name, payload);
  }else{
   window.dataLayer.push({event:name, form_name:payload.form_name||'', method:payload.method||''});
  }
 }
 window.mcgrathTrackLead=function(formName){
  send('generate_lead',{form_name:formName||'form', currency:'USD', value:0});
 };
 document.addEventListener('click', function(e){
  var a=e.target.closest && e.target.closest('a');
  if(!a) return;
  var href=a.getAttribute('href')||'';
  if(href.indexOf('tel:')===0) send('phone_click',{method:'tel'});
  else if(href.indexOf('sms:')===0) send('text_click',{method:'sms'});
  else if(href.indexOf('calendar.app.google')!==-1 || href.indexOf('calendar.google.com')!==-1) send('book_call',{method:'calendar'});
 }, true);
})();
