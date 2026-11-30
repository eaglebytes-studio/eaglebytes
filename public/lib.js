const h=(t,a,...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a||{})){if(n==='class')e.className=v;else if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else if(v===true)e.setAttribute(n,'');else if(v!==false&&v!=null)e.setAttribute(n,v)}for(const c of k.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e};
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)'),connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
const watchedVideos=new WeakSet,visibleVideos=new Map;let activeVideo=null,autoplayFrame=0;
const automaticPlaybackAllowed=()=>!reducedMotion.matches&&!connection?.saveData;
const mobilePreview=video=>video.dataset.videoPreviewOnHover==='true'&&matchMedia('(hover: none)').matches;
function videoSource(video){
 const mobile=matchMedia('(max-width: 700px)').matches,format=mobile?'Mobile':'Desktop';
 const webm=video.dataset['videoWebm'+format],mp4=video.dataset['videoSrc'+format];
 if(webm&&video.canPlayType('video/webm'))return webm;
 return mp4||video.dataset.videoSrc||video.dataset[mobile?'mobileSrc':'desktopSrc']||'';
}
function setVideoSource(video){
 if(video.dataset.videoInitialized==='true')return true;
 const src=videoSource(video);if(!src)return false;
 video.dataset.videoInitialized='true';video.preload='none';video.src=src;video.load();return true;
}
function pauseOtherVideos(video){
 if(activeVideo&&activeVideo!==video){const previous=activeVideo;activeVideo=null;previous.pause()}
 activeVideo=video;
}
function playVideo(video,interaction){
 if(!interaction&&!automaticPlaybackAllowed())return Promise.resolve(false);
 if(!setVideoSource(video))return Promise.resolve(false);
 pauseOtherVideos(video);
 return Promise.resolve(video.play()).then(()=>true).catch(error=>{if(error.name!=='NotAllowedError'&&error.name!=='AbortError')console.warn('Video playback failed',error);return false});
}
function scheduleAutoplay(){
 if(autoplayFrame||!automaticPlaybackAllowed())return;
 autoplayFrame=requestAnimationFrame(()=>{
  autoplayFrame=0;
  const candidate=[...visibleVideos.entries()].filter(([video])=>video.dataset.videoAutoplay==='true'||mobilePreview(video)).sort((a,b)=>b[1]-a[1])[0]?.[0];
  if(candidate)playVideo(candidate,false);
 });
}
function manageVideo(video){
 if(!(video instanceof HTMLVideoElement)||watchedVideos.has(video))return;
 watchedVideos.add(video);video.dataset.ebManagedVideo='true';video.preload='none';
 video.addEventListener('play',()=>pauseOtherVideos(video));
 video.addEventListener('pause',()=>{if(activeVideo===video)activeVideo=null});
 if(video.dataset.videoPreviewOnHover==='true'){
  video.addEventListener('pointerenter',()=>playVideo(video,true));
  video.addEventListener('pointerleave',()=>video.pause());
 }
 if(video.controls&&video.dataset.videoLoadOnView!=='true'){
  video.addEventListener('pointerdown',()=>setVideoSource(video),{once:true});
  video.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' ')setVideoSource(video)});
 }
 if('IntersectionObserver'in window){
  if(!manageVideo.observer)manageVideo.observer=new IntersectionObserver(entries=>{
   for(const entry of entries){const target=entry.target;
    if(entry.isIntersecting){
     visibleVideos.set(target,entry.intersectionRatio);
     if(target.dataset.videoAutoplay==='true'||mobilePreview(target))scheduleAutoplay();
     else if(target.dataset.videoLoadOnView==='true')setVideoSource(target);
    }else{
     visibleVideos.delete(target);
     if(activeVideo===target)target.pause();
    }
   }
  },{rootMargin:'0px',threshold:[0,.2,.5,.75]});
  manageVideo.observer.observe(video);
 }else if(video.dataset.videoAutoplay==='true'||mobilePreview(video)){
  if(!activeVideo)playVideo(video,false);
 }else if(video.dataset.videoLoadOnView==='true')setVideoSource(video);
}
window.EaglebytesMedia={register:manageVideo,load:setVideoSource,play:video=>playVideo(video,true),automaticPlaybackAllowed};
document.querySelectorAll('video[data-video-autoplay],video[data-video-load-on-view],video[data-video-src],video[data-desktop-src]').forEach(manageVideo);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='f12'||(e.ctrlKey&&e.shiftKey&&['i','j','c'].includes(k))||(e.ctrlKey&&k==='u')){e.preventDefault();e.stopPropagation()}},true);
async function api(u,o={}){const r=await fetch('/api'+u,{credentials:'same-origin',method:o.method||'GET',body:o.body===undefined?undefined:JSON.stringify(o.body),headers:o.body===undefined?undefined:{'Content-Type':'application/json'}});const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.error||'Request failed');e.status=r.status;e.data=d;throw e}return d}
const fmt=d=>d?new Date(d).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'';
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const mediaEl=(m,o={})=>{if(m.kind==='video'){
 const optimization=m.optimization||{},poster=optimization.poster?.url||'/media/video-poster-placeholder.svg';
 const controls=o.controls||o.autoplay&&!window.EaglebytesMedia.automaticPlaybackAllowed();
 const e=h('video',{muted:true,playsinline:true,loop:o.loop,controls,preload:'none',poster,'aria-label':o.alt||'Video preview',
  'data-video-src':'/uploads/'+m.file,'data-video-src-desktop':optimization.desktop?.url,'data-video-src-mobile':optimization.mobile?.url,
  'data-video-autoplay':o.autoplay?'true':'false','data-video-load-on-view':o.loadOnView?'true':'false',
  'data-video-preview-on-hover':o.previewOnHover?'true':'false'});
 e.muted=true;window.EaglebytesMedia.register(e);return e}
 return h('img',{src:'/uploads/'+m.file,alt:o.alt||'',loading:'lazy',decoding:'async'})};
