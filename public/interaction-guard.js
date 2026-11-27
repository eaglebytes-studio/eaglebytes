(()=>{
 document.addEventListener('contextmenu',event=>event.preventDefault());
 document.addEventListener('keydown',event=>{
  const key=event.key.toLowerCase(),modifier=event.ctrlKey||event.metaKey;
  const devtools=event.shiftKey&&(key==='i'||key==='j'||key==='c')||event.altKey&&event.metaKey&&(key==='i'||key==='j'||key==='c');
  if(key==='f12'||modifier&&(devtools||key==='u'))event.preventDefault()
 })
})();
