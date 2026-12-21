(()=>{
const mount=document.querySelector('ss-listing-example')
if(!mount||mount.shadowRoot)return
const root=mount.attachShadow({mode:'open'})
root.innerHTML="<style>\n:host{display:block;background:#0b2230;color:#fcfaf4;--au:#ffcf82;--mut:#b5c5cc;--rule:#36505e;font:16px/1.55 DM,sans-serif}\n*{box-sizing:border-box}h2,p{margin:0}button,a,input{cursor:pointer}button,a{font:inherit;color:inherit;padding:0;background:none;border:none;text-decoration:none}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #ffcf82;outline-offset:4px}\n.wrap{max-width:1720px;margin:auto;padding:clamp(52px,6.25vw,110px) 5vw;display:grid;grid-template-columns:0.85fr 1.85fr;gap:5vw;align-items:center}\n.kicker,.caption,.quote,.counter{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1.8px}.kicker{color:var(--au);display:flex;align-items:center;gap:12px}.kicker:before{content:\"\";width:25px;height:1px;background:currentColor}\nh2{font:400 clamp(45px,4.45vw,78px)/1.04 Lora,Georgia,serif;letter-spacing:-.054em;margin:24px 0 22px;text-wrap:balance}em{color:var(--au)}.copy{color:#d2dde0;max-width:36ch;font-size:clamp(16px,1.27vw,20px);line-height:1.58}\n.quote{display:inline-flex;align-items:center;gap:14px;min-height:48px;border-bottom:1px solid var(--au);margin-top:30px;color:var(--au);letter-spacing:1.1px}.quote svg{transition:transform .18s}.quote:hover svg{transform:translate(3px,-3px)}\n.demo{min-width:0}.bar{display:flex;gap:clamp(16px,2.5vw,48px);border-bottom:1px solid var(--rule);margin-bottom:20px;align-items:center}\n.bar button{font-size:16px;position:relative;min-height:46px;padding-bottom:10px;color:var(--mut);white-space:nowrap}\n.bar button[aria-pressed=true],.bar button:hover{color:var(--au)}\n.bar button[aria-pressed=true]:after{content:\"\";position:absolute;bottom:-1px;left:0;width:100%;height:2px;background:var(--au)}\n.counter{margin-left:auto;color:var(--mut);padding-bottom:9px}\n.stage{position:relative;isolation:isolate;aspect-ratio:16/9;overflow:hidden;background:#132e3b}\n.stage img,.stage video,.stage .plan{width:100%;height:100%;object-fit:cover;display:block}\n.start{position:absolute;inset:0;width:100%;height:100%;display:grid;place-items:center;background:#081c2815}\n.start span,.gallery button{border-radius:50%;display:grid;place-items:center;width:clamp(56px,5vw,82px);aspect-ratio:1;background:#ffcf82;color:#0b2230;transition:transform .2s}\n.start:hover span{transform:scale(1.07)}.start svg{transform:translateX(2px)}.start:focus-visible{outline-offset:-4px}\n.gallery{display:flex;gap:9px;position:absolute;right:16px;bottom:16px}.gallery button{width:46px;background:#0b2230ed;color:white;font-size:21px}.gallery button:hover{background:var(--au);color:#0b2230}\n.caption{display:flex;justify-content:space-between;gap:12px;margin-top:16px;align-items:baseline;letter-spacing:1.25px;font-size:10.5px;color:var(--mut)}\n.caption span:first-child{color:#fcfaf4}.caption span:last-child{text-align:right}\n.pano{width:100%;height:100%;overflow:hidden;cursor:ew-resize;touch-action:pan-y}.pano img{width:auto;max-width:none;pointer-events:none;user-select:none}\n.slider{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:flex;gap:12px;align-items:center;background:#0b2230ed;padding:0 17px;height:45px;white-space:nowrap;font-size:12px;border-radius:28px;max-width:92%}\ninput{accent-color:#ffcf82;width:clamp(76px,13vw,220px);min-height:35px;min-width:0;margin:0}\n@media(max-width:960px){.wrap{grid-template-columns:1fr;gap:26px}.copy{max-width:54ch}.quote{margin:12px 0 0}h2{margin:14px 0}.bar{margin-bottom:12px;gap:23px}.bar button{padding-bottom:4px}.caption{margin-top:12px}}\n@media(max-width:560px){.wrap{padding:36px 5vw 42px;gap:17px}.bar{justify-content:space-between;gap:0}.bar button{font-size:14px}.counter{display:none}.caption{letter-spacing:1px;font-size:9px}.kicker,.quote{font-size:10px}.stage{aspect-ratio:1.48}.stage video{object-fit:contain}.gallery{bottom:10px;right:10px}.slider{height:39px;bottom:3%}h2{font-size:clamp(35px,9.6vw,46px)}.copy{font-size:15px}.quote{min-height:42px;margin-top:9px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n.stage{height:0;padding-bottom:56.25%}.stage>img,.stage>video,.stage>.plan,.stage>.pano{position:absolute;top:0;left:0}.stage .plan{height:88%;top:0}.stage:has(.plan){background:#f2f1e9}\n@media(max-width:560px){.stage{padding-bottom:67.57%}}\n</style>\n<section class=\"wrap\" aria-label=\"Hosted property page example\">\n<div>\n<div class=\"kicker\">Hosted property pages</div>\n<h2>One link for<br>the <em>whole listing.</em></h2>\n<p class=\"copy\">Give buyers a closer look before they visit. Share a branded page with your property film, gallery, interactive views and brochure.</p>\n<a class=\"quote\" href=\"/contact?type=property-marketing&interest=hosted\">Request a custom quote <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" aria-hidden=\"true\"><path d=\"M2 14 14 2M3 2h11v11\"/></svg></a>\n</div>\n<div class=\"demo\">\n<div role=\"group\" aria-label=\"Sample views\" class=\"bar\"><button type=\"button\">Film</button><button type=\"button\">Photos</button><button type=\"button\">Panorama</button><button type=\"button\">Site model</button><span class=\"counter\" aria-hidden=\"true\"></span></div>\n<div class=\"stage\"></div><div class=\"caption\" role=\"status\"></div>\n</div></section>\n"
const src={"cover":"/media/listing-example/cover.webp","deck":"/media/listing-example/deck.webp","fallback":"/media/listing-example/fallback.webm","horizon":"/media/listing-example/horizon.webp","orbit":"/media/listing-example/orbit.mp4","row":"/media/listing-example/row.webp","street":"/media/listing-example/street.webp"},find=s=>root.querySelector(s),stage=find('.stage'),bar=[...root.querySelectorAll('.bar button')]
function cap(a,b){find('.caption').innerHTML='<span>'+a+'</span><span>'+b+'</span>'}
let pos=0
const frames=[['street','A palm-lined residential street seen at ground level','Street view'],['row','Aerial showing the street and front parking bays','Street access'],['deck','Aerial detail of the community pool and sun deck','Pool deck']]
function pic(n){
 pos=(n+frames.length)%frames.length
 const [srcName,alt,label]=frames[pos],el=find('.still')
 el.alt=alt;el.src=src[srcName];cap(label,'0'+(pos+1)+' / 03')
}
function model(){
 const pts=(x,y,z)=>[500+(x-y)*3.20,282+(x+y)*1.36-z*2.43]
 const poly=(points,c,stroke='none',sw=1)=>'<polygon points="'+points.map(p=>pts(...p).join(',')).join(' ')+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>'
 const flat=(x,y,w,h,z,c,s)=>poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],c,s)
 function box(x,y,w,h,d,c,side,front,z=0){
 return poly([[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z+d],[x,y+h,z+d]],front)+poly([[x+w,y+h,z],[x+w,y,z],[x+w,y,z+d],[x+w,y+h,z+d]],side)+flat(x,y,w,h,z+d,c,'#f8efda')}
 let base=box(-60,-49,120,98,4,'#b8c8bb','#738986','#8fa39a',-4),upper='',garden=''
 base+=flat(-58,-47,116,94,0,'#506972')
 for(let row of [-42,-12,18])for(let i=0;i<5;i++){
  let x=-53+i*22,y=row
  if(row===-12&&i===2){garden+=flat(x,y,18,23,0,'#f2c88a')+flat(x+2,y+2,14,16,1,'#55bfcb','#fff');continue}
  base+=flat(x,y,18,23,0,'#dcd8c6','#f8ebd3')
  upper+=box(x+1,y+1,13,20,8,'#fff8e8','#b1946b','#dec7a5')+flat(x+2,y+2,11,18,8.2,'#f8e6c8','#d8bd95')+box(x+4,y+6,4,3,1.5,'#fffaf0','#a98f69','#b9a996',8.2)
  garden+=flat(x+14,y+1,4,21,0,'#82ae88')
  let [a,b]=pts(x+16,y+5,3)
  garden+='<ellipse cx="'+a+'" cy="'+b+'" rx="9" ry="8" fill="#326955"/><circle cx="'+(a-2)+'" cy="'+(b-3)+'" r="6" fill="#80a888"/>'
 }
 let guides=''
 for(let x of [-60,60])for(let y of [-49,49]){let [a,b]=pts(x,y,0);guides+='<path d="M'+a+' '+b+'v-175" stroke="#4c767c" stroke-dasharray="4 5" opacity=".54"/>'}
 stage.innerHTML='<svg class="plan" viewBox="0 0 1000 563" style="background:#f2f1e9" role="img" aria-label="Fictional site model with buildings, landscape and streets in separate layers"><g class="base">'+base+'</g><g class="guides">'+guides+'</g><g class="green">'+garden+'</g><g class="homes">'+upper+'</g></svg><label class="slider">Assemble<input aria-label="Separate site layers" type="range" min="0" max="100" value="80">Separate</label>'
 function move(){let d=Number(find('input').value)/100;for(let [s,h] of [['.base',62],['.green',-23],['.homes',-105],['.guides',64]])find(s).setAttribute('transform','translate(0 '+d*h+')')
 find('.guides').style.opacity=d}
 find('input').oninput=move;move();cap('Illustrative model','Fictional layout')
}
function draw(n){
 stage.style.backgroundColor=n===3?'#f2f1e9':'';const old=find('video');if(old)old.pause()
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
draw(0)
})()
