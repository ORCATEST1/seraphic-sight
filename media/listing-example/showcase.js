(()=>{
const mount=document.querySelector('ss-listing-example')
if(!mount||mount.shadowRoot)return
const root=mount.attachShadow({mode:'open'})
root.innerHTML="<style>\n:host{display:block;background:#0b2230;color:#fcfaf4;--au:#ffcf82;--mut:#b5c5cc;--rule:#36505e;font:16px/1.55 DM,sans-serif}\n*{box-sizing:border-box}h2,p{margin:0}button,a,input{cursor:pointer}button,a{font:inherit;color:inherit;padding:0;background:none;border:none;text-decoration:none}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #ffcf82;outline-offset:4px}\n.wrap{max-width:1720px;margin:auto;padding:clamp(52px,6.25vw,110px) 5vw;display:grid;grid-template-columns:0.85fr 1.85fr;gap:5vw;align-items:center}\n.kicker,.caption,.quote,.counter{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1.8px}.kicker{color:var(--au);display:flex;align-items:center;gap:12px}.kicker:before{content:\"\";width:25px;height:1px;background:currentColor}\nh2{font:400 clamp(45px,4.45vw,78px)/1.04 Lora,Georgia,serif;letter-spacing:-.054em;margin:24px 0 22px;text-wrap:balance}em{color:var(--au)}.copy{color:#d2dde0;max-width:36ch;font-size:clamp(16px,1.27vw,20px);line-height:1.58}\n.quote{display:inline-flex;align-items:center;gap:14px;min-height:48px;border-bottom:1px solid var(--au);margin-top:30px;color:var(--au);letter-spacing:1.1px}.quote svg{transition:transform .18s}.quote:hover svg{transform:translate(3px,-3px)}\n.demo{min-width:0}.bar{display:flex;gap:clamp(16px,2.5vw,48px);border-bottom:1px solid var(--rule);margin-bottom:20px;align-items:center}\n.bar button{font-size:16px;position:relative;min-height:46px;padding-bottom:10px;color:var(--mut);white-space:nowrap}\n.bar button[aria-pressed=true],.bar button:hover{color:var(--au)}\n.bar button[aria-pressed=true]:after{content:\"\";position:absolute;bottom:-1px;left:0;width:100%;height:2px;background:var(--au)}\n.counter{margin-left:auto;color:var(--mut);padding-bottom:9px}\n.stage{position:relative;isolation:isolate;aspect-ratio:16/9;overflow:hidden;background:#132e3b}\n.stage img,.stage video,.stage .plan{width:100%;height:100%;object-fit:cover;display:block}\n.start{position:absolute;inset:0;width:100%;height:100%;display:grid;place-items:center;background:#081c2815}\n.start span,.gallery button{border-radius:50%;display:grid;place-items:center;width:clamp(56px,5vw,82px);aspect-ratio:1;background:#ffcf82;color:#0b2230;transition:transform .2s}\n.start:hover span{transform:scale(1.07)}.start svg{transform:translateX(2px)}.start:focus-visible{outline-offset:-4px}\n.gallery{display:flex;gap:9px;position:absolute;right:16px;bottom:16px}.gallery button{width:46px;background:#0b2230ed;color:white;font-size:21px}.gallery button:hover{background:var(--au);color:#0b2230}\n.caption{display:flex;justify-content:space-between;gap:12px;margin-top:16px;align-items:baseline;letter-spacing:1.25px;font-size:10.5px;color:var(--mut)}\n.caption span:first-child{color:#fcfaf4}.caption span:last-child{text-align:right}\n.pano{width:100%;height:100%;overflow:hidden;cursor:ew-resize;touch-action:pan-y}.pano img{width:auto;max-width:none;pointer-events:none;user-select:none}\n.slider{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:flex;gap:12px;align-items:center;background:#0b2230ed;padding:0 17px;height:45px;white-space:nowrap;font-size:12px;border-radius:28px;max-width:92%}\ninput{accent-color:#ffcf82;width:clamp(76px,13vw,220px);min-height:35px;min-width:0;margin:0}\n@media(max-width:960px){.wrap{grid-template-columns:1fr;gap:26px}.copy{max-width:54ch}.quote{margin:12px 0 0}h2{margin:14px 0}.bar{margin-bottom:12px;gap:23px}.bar button{padding-bottom:4px}.caption{margin-top:12px}}\n@media(max-width:560px){.wrap{padding:36px 5vw 42px;gap:17px}.bar{justify-content:space-between;gap:0}.bar button{font-size:14px}.counter{display:none}.caption{letter-spacing:1px;font-size:9px}.kicker,.quote{font-size:10px}.stage{aspect-ratio:1.48}.stage video{object-fit:contain}.gallery{bottom:10px;right:10px}.slider{height:39px;bottom:3%}h2{font-size:clamp(35px,9.6vw,46px)}.copy{font-size:15px}.quote{min-height:42px;margin-top:9px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{height:0;padding-bottom:56.25%}.stage>img,.stage>video,.stage>.plan,.stage>.pano{position:absolute;top:0;left:0}.stage .plan{height:88%;top:0}.stage:has(.plan){background:#f2f1e9}\n@media(max-width:560px){.stage{padding-bottom:67.57%}}\n.stage.layers{height:auto;aspect-ratio:auto;padding:0;background:radial-gradient(ellipse at 65% 45%,#17394a,transparent 70%)}\n.layers .model{width:100%;height:clamp(410px,42vw,660px);display:block}\n.layers .model[hidden]{display:none}\n.layers .model text{font-family:Lora,Georgia,serif}\n.layers .model text[font-size=\"38\"]{font-family:DM,sans-serif}\n.layerTools{max-width:450px;margin:4px auto 0;padding:0 5px}\n.layerTools label,.modelBtns{display:flex;gap:14px;align-items:center;font-size:13px;color:#d5e1e5}\n.layerTools input{flex:1;min-height:44px;cursor:ew-resize}\n.modelBtns{margin-top:6px}\n.modelBtns button{font-size:15px;min-height:46px;flex:1;border-radius:30px;border:1px solid #77919e;color:white}\n.modelBtns button:first-child{background:#ffcf82;color:#0b2230;border-color:transparent;font-weight:600}\n.modelBtns button:hover{border-color:#ffcf82}\n@media(max-width:960px){.layers .model{height:auto;aspect-ratio:1500/1540;max-height:52svh}.wrap:has(.layers){gap:16px}.modelBtns button{font-size:14px}.wrap:has(.layers) .quote{margin:0}}\n</style>\n<section class=\"wrap\" aria-label=\"Hosted property page example\">\n<div>\n<div class=\"kicker\">Interactive site model</div>\n<h2>Explore the <em>property</em></h2>\n<p class=\"copy\">Drag the slider to see how the homes, pool and streets fit together. We can include a model like this on your listing page alongside photos, video and a brochure.</p>\n<a class=\"quote\" href=\"/contact?type=property-marketing&interest=hosted\">Request a custom quote <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" aria-hidden=\"true\"><path d=\"M2 14 14 2M3 2h11v11\"/></svg></a>\n</div>\n<div class=\"demo\">\n<div role=\"group\" aria-label=\"Sample views\" class=\"bar\"><button type=\"button\">Film</button><button type=\"button\">Photos</button><button type=\"button\">Panorama</button><button type=\"button\">Site model</button><span class=\"counter\" aria-hidden=\"true\"></span></div>\n<div class=\"stage\"></div><div class=\"caption\" role=\"status\"></div>\n</div></section>\n"
const src={"cover":"/media/listing-example/cover.webp","deck":"/media/listing-example/deck.webp","fallback":"/media/listing-example/fallback.webm","horizon":"/media/listing-example/horizon.webp","orbit":"/media/listing-example/orbit.mp4","row":"/media/listing-example/row.webp","street":"/media/listing-example/street.webp"},find=s=>root.querySelector(s),stage=find('.stage'),bar=[...root.querySelectorAll('.bar button')]
function cap(a,b){find('.caption').innerHTML='<span>'+a+'</span><span>'+b+'</span>'}
let pos=0
const frames=[['street','A palm-lined residential street seen at ground level','Street view'],['row','Aerial showing the street and front parking bays','Street access'],['deck','Aerial detail of the community pool and sun deck','Pool deck']]
function pic(n){
 pos=(n+frames.length)%frames.length
 const [srcName,alt,label]=frames[pos],el=find('.still')
 el.alt=alt;el.src=src[srcName];cap(label,'0'+(pos+1)+' / 03')
}
let drawings
async function model(){
 cap('Illustrative site model','Not to scale')
 const pane=document.createElement('div')
 stage.replaceChildren(pane)
 pane.textContent='Loading site model…'
 try{
 drawings??=Promise.all([0,1].map(async i=>{
  const res=await fetch('/media/listing-example/layers-'+i+'.svg')
  if(!res.ok)throw Error()
  const svg=new DOMParser().parseFromString(await res.text(),'image/svg+xml').documentElement
  if(svg.localName!=='svg'||!svg.querySelector('.base'))throw Error()
  return svg
 }))
 const shapes=await drawings
 if(!pane.isConnected)return
 const models=shapes.map(x=>document.importNode(x,true))
 pane.innerHTML='<div class="layerTools"><label>Assembled<input type="range" min="0" max="100" value="100" aria-label="Separate model layers">Exploded</label><div class="modelBtns"><button type="button">Assemble</button><button type="button">Reverse view ↻</button></div></div>'
 pane.prepend(...models)
 const slider=pane.querySelector('input'),[motion,angle]=pane.querySelectorAll('button')
 let view=0,raf
 function drawScene(){
  const v=slider.value/100,m=models[view],pick=c=>m.querySelector('.'+c)
  models.forEach((svg,i)=>svg.toggleAttribute('hidden',i!==view))
  pick('base').setAttribute('transform','translate(0 '+480*v+')')
  pick('top').setAttribute('transform','translate(0 '+(-480*v)+')')
  pick('lines').setAttribute('opacity',Math.max(0,2*v-1))
  pick('labels').setAttribute('opacity',Math.max(0,(v-.92)*12.5))
  pick('wash').setAttribute('opacity',Math.min(1,v*1.35))
  m.setAttribute('viewBox',457*(1-v)+' '+(300+360*(1-v))+' '+(1050+450*v)+' '+(810+730*v))
  motion.textContent=v>.5?'Assemble':'Explode'
  slider.setAttribute('aria-valuetext',slider.value+'% separated')
 }
 slider.oninput=()=>{cancelAnimationFrame(raf);drawScene()}
 angle.onclick=()=>{view=1-view;angle.textContent=view?'Original view ↺':'Reverse view ↻';drawScene()}
 motion.onclick=()=>{
  cancelAnimationFrame(raf)
  const a=+slider.value,b=a>50?0:100,t=performance.now()
  function step(now){if(!pane.isConnected)return;let k=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(now-t)/1300);slider.value=a+(b-a)*k*k*(3-2*k);drawScene();if(k<1)raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step)
 }
 drawScene()
 }catch{drawings=null;if(pane.isConnected){pane.innerHTML='<button type="button">Reload site model</button>';pane.querySelector('button').onclick=model}}
}
function draw(n){
 stage.classList.toggle('layers',n===3)
 if(n!==3){find('.kicker').textContent='Branded listing pages';find('h2').innerHTML='Explore the <em>property</em>';find('.copy').textContent='Buyers can watch the film, browse photos and explore the neighborhood on a page that carries your branding and contact details.'}
 else {find('.kicker').textContent='Interactive site model';find('h2').innerHTML='Explore the <em>property</em>';find('.copy').textContent='Drag the slider to see how the homes, pool and streets fit together. We can include a model like this on your listing page alongside photos, video and a brochure.'}
 const old=find('video');if(old)old.pause()
 bar.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
 find('.counter').textContent='0'+(n+1)+' / 04'
 if(n===0){
 stage.innerHTML='<img alt="Aerial view of a community pool" loading="lazy" src="'+src.cover+'"><button type="button" class="start" aria-label="Play silent property film excerpt"><span><svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor" aria-hidden="true"><path d="M2 1 21 12 2 23Z"/></svg></span></button>'
 cap('Pool courtyard','Film excerpt · 0:08')
 find('.start').onclick=()=>{const useMp4=document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"');stage.innerHTML='<video controls muted playsinline aria-label="Silent aerial orbit of the pool" poster="'+src.cover+'" ><source src="'+(useMp4?src.orbit:src.fallback)+'" type="'+(useMp4?"video/mp4":"video/webm")+'"></video>'
 const v=find('video');v.focus();v.muted=true;v.play().catch(err=>{if(err.name==="AbortError"&&v.isConnected&&v.currentTime===0){const start=()=>{if(v.isConnected&&v.paused&&v.currentTime===0)v.play().catch(()=>{})};if(v.readyState>=3)start();else v.addEventListener("canplay",start,{once:true})}})}
 }else if(n===1){stage.innerHTML='<img class="still" alt=""><div class="gallery"><button aria-label="Previous photo" type="button">←</button><button aria-label="Next photo" type="button">→</button></div>'
 pic(pos);find('.gallery button').onclick=()=>pic(pos-1);find('.gallery button:last-child').onclick=()=>pic(pos+1)
 }else if(n===2){
 stage.innerHTML='<div class="pano"><img src="'+src.horizon+'" alt="Tidal flats on the coast, viewed from the air" draggable="false"></div><label class="slider">Left<input type="range" min="0" max="100" aria-label="Pan across coastal view" value="45">Right</label>'
 const im=find('img'),view=find('.pano'),slider=find('input')
 function move(){im.style.transform='translateX('+(-(im.clientWidth-view.clientWidth)*slider.value/100)+'px)'}
 let start
 view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);start=[e.clientX,+slider.value]}
 view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId)&&start){slider.value=start[1]+100*(start[0]-e.clientX)/Math.max(1,im.clientWidth-view.clientWidth);move()}}
 im.onload=move;slider.oninput=move;move();cap('Coastal context','Drag to explore')
 }else model()
}
bar.forEach((b,i)=>b.onclick=()=>draw(i))
new ResizeObserver(()=>{const input=find('.pano + .slider input');if(input)input.oninput()}).observe(stage)
draw(3)
if(location.hash==='#site-model')requestAnimationFrame(()=>mount.scrollIntoView({block:'start',behavior:'instant'}))
})()
