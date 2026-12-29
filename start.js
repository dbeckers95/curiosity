'use strict';
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{closeModal();reader=null;readerSerial++;tab=b.dataset.tab;render();window.scrollTo(0,0)});
render();if(!current)next();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});
