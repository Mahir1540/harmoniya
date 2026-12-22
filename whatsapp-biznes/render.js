const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 } });
  await p.goto('file://' + __dirname + '/dizayn-menbe.html'); await p.waitForTimeout(500);
  const out = __dirname + '/';
  const map = {profile:'1-profil-sekli.png',horiz:'2-loqo-genis.png',s1:'status-1-salam.png',s2:'status-2-islerimiz.png',s3:'status-3-komputer.png',s4:'status-4-niye-sayt.png',p1:'post-1-salam.jpg',p2:'post-2-islerimiz.jpg',p3:'post-3-komputer.jpg',p4:'post-4-niye-sayt.jpg',sq:'post-0-loqo.jpg',p5:'post-5-sayt-hazirlanmasi.jpg',s5:'status-5-sayt-hazirlanmasi.png',p6:'post-6-qiymetler.jpg',s6:'status-6-qiymetler.png',h1:'status-7-el-isi-harmoniya.png',h2:'status-8-el-isi-dentalove.png',h3:'status-9-el-isi-dr-gunel.png',ad1:'reklam-1x1-qiymetler.jpg',hk:'post-7-instagram-var-sayt.jpg',hq:'post-7-kvadrat.jpg'};
  for (const [id,f] of Object.entries(map)) await (await p.$('#'+id)).screenshot(f.endsWith('.jpg')?{ path: out+f, type:'jpeg', quality:92 }:{ path: out+f });
  await b.close();
})();
