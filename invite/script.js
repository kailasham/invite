'use strict';
const address = 'Kailasham Bungalow 36, Phase 1, Golden City, Jatkhedi, Hoshangabad Road, Bhopal';
const target = Date.parse('2026-12-22T16:00:00+05:30');
const welcome = document.getElementById('welcome');
let previouslyOpened = false;
try { previouslyOpened = sessionStorage.getItem('guruji-invite-opened') === '1'; } catch (_) {}
function closeWelcome(){ if(welcome.open) welcome.close(); try { sessionStorage.setItem('guruji-invite-opened','1'); } catch (_) {} }
for(const id of ['open-invite','skip-invite']) document.getElementById(id).addEventListener('click', closeWelcome);
welcome.addEventListener('close',()=>{try{sessionStorage.setItem('guruji-invite-opened','1');}catch(_){}});
if(!previouslyOpened && typeof welcome.showModal === 'function') {try { welcome.showModal(); } catch (_) {}}
const ids=['days','hours','minutes','seconds'];
function tick(){ const remaining=Math.max(0,Math.ceil((target-Date.now())/1000)); const parts=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60]; parts.forEach((part,i)=>{document.getElementById(ids[i]).textContent=String(part).padStart(2,'0');});document.getElementById('digits').hidden=remaining===0;document.getElementById('arrived').hidden=remaining!==0; }
tick();document.getElementById('countdown').hidden=false;setInterval(tick,1000);
const notice=document.getElementById('notice');let noticeTimer;
function showNotice(message){notice.textContent=message;notice.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{notice.hidden=true;},3000);}
function pageLink(){return new URL('./',window.location.href).href;}
async function copy(text){try{await navigator.clipboard.writeText(text);showNotice('Copied successfully.');}catch(_){window.prompt('Copy this text:',text);}}
function shareText(){return 'Jai Guru Ji 🙏\n\nWith Guru Ji’s grace and blessings, you are warmly invited to Guru Ji’s Satsang.\nTuesday, 22 December 2026 · 4:00 PM IST\n'+address+'\n\nShukrana Guru Ji 🙏';}
function whatsapp(){window.open('https://wa.me/?text='+encodeURIComponent(shareText()+'\n\n'+pageLink()),'_blank','noopener,noreferrer');}
async function share(){if(navigator.share){try{await navigator.share({title:'Guru Ji’s Satsang',text:shareText(),url:pageLink()});return;}catch(e){if(e && e.name==='AbortError')return;}}whatsapp();}
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',()=>copy(button.dataset.copy==='address'?address:pageLink())));
document.querySelectorAll('[data-share]').forEach(button=>button.addEventListener('click',share));document.querySelectorAll('[data-whatsapp]').forEach(button=>button.addEventListener('click',whatsapp));
document.querySelectorAll('.js-only').forEach(el=>el.hidden=false);
