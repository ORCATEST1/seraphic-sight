const fs=require('node:fs')
fs.cpSync('assets','dist',{recursive:true})
fs.cpSync('media','dist/media',{recursive:true})
fs.writeFileSync('dist/media/inland.mp4',Buffer.concat(fs.readdirSync('parts').sort().map(p=>fs.readFileSync('parts/'+p))))
for(const [src,dest] of [['map.webp','site-mapping.webp'],['jordan.jpg','jordan-progress.jpg'],['jordan.mp4','jordan-progress.mp4']])fs.copyFileSync('dist/media/'+src,'dist/'+dest)
fs.cpSync('pages','dist',{recursive:true})
{
 let key=process.env.REACT_APP_TURNSTILE_SITE_KEY || '0x4AAAAAACseEo-rHq3RJalk'
 if(!key||!/^[a-zA-Z0-9_-]+$/.test(key))throw Error('Missing public Turnstile key')
 let path='dist/contact/index.html'
 fs.writeFileSync(path,fs.readFileSync(path,'utf8').replace('<meta http-equiv="Content-Security-Policy" content="script-src \'self\'; frame-src \'none\'; connect-src \'self\'">', '').replace('/sight.js?v=1222d','/sight.js?v=quote-review1').replace('</head>','<meta name="challenge" content="'+key+'"></head>'))
}
