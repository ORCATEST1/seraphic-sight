import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import vm from 'node:vm'
import contact from '../api/contact.js'
const read=p=>readFileSync(p,'utf8')
const csp=JSON.parse(read('vercel.json')).routes[0].headers['Content-Security-Policy']
assert(csp.includes("script-src-attr 'none'"))
assert(!csp.match(/script-src[^;]*unsafe/))
for(const path of ['assets/worldcup.html',...readdirSync('pages',{recursive:true}).filter(p=>p.endsWith('.html')).map(p=>'pages/'+p)]){
 const html=read(path)
 assert(html.includes('href="/privacy"')||path==='pages/privacy/index.html',path)
 assert(!/\son\w+="|<script[^>]+src="https?:|fonts.googleapis.com/i.test(html),path)
}
const js=read('pages/sight.js')
const form=js.slice(js.indexOf("if($('form')){"),js.indexOf('let [legacy,arg]')).trim().slice(0,-1)
for(const required of [false,true]){
 const scripts=[],submit={},accept={},notice={},box={querySelector:()=>accept}
 const f={querySelector:()=>submit,elements:{Service:{selectedIndex:1}},reset(){}}
 const document={querySelector:()=>required?{content:'example'}:null,createElement:()=>({}),head:{append:s=>scripts.push(s)}}
 const window={turnstile:{render:(el,options)=>options.callback()}}
 let sent
 vm.runInNewContext(form,{document,window,$:s=>({form:f,'#notice':notice,'#verify':box,'#copy':{}})[s],
  FormData:class{constructor(){return Object.entries({Name:'Test',Email:'demo@example.com',Site:'Example','cf-turnstile-response':required?'dummy':''})}},
  packs:[],AbortSignal,fetch:async(url,opts)=>{sent={url,...opts};return {ok:true,json:async()=>({ok:true})}}})
 assert.equal(scripts.length,0)
 if(required){
  assert(submit.disabled)
  accept.onclick()
  assert.equal(scripts.length,1)
  assert.equal(new URL(scripts[0].src).hostname,'challenges.cloudflare.com')
  scripts[0].onload()
  assert(!submit.disabled)
 }
 await f.onsubmit({preventDefault(){}})
 assert.equal(sent.url,'/api/contact')
 assert.equal(sent.method,'POST')
 assert.match(notice.textContent,/Request sent/)
}
for(const [method,site,status] of [['GET','same-origin',405],['POST','cross-site',403],['POST','same-origin',415]]){
 let code,headers={}
 const res={setHeader:(k,v)=>headers[k]=v,status(n){code=n;return this},json(){},end(){}}
 await contact({method,headers:{'sec-fetch-site':site}},res)
 assert.equal(code,status)
 assert.equal(headers['Cache-Control'],'no-store')
}
console.log('Privacy checks passed')
