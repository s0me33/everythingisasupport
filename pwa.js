let deferredPrompt=null;const ib=document.querySelector('#installBtn');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;ib.hidden=false});
ib?.addEventListener('click',async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;ib.hidden=true}else{alert('На iPhone: Поделиться → На экран «Домой». На Android: меню браузера → Установить приложение.')}});
window.addEventListener('appinstalled',()=>{if(ib)ib.hidden=true});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js'));
