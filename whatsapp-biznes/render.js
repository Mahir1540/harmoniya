const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 } });
  await p.goto('file://' + __dirname + '/dizayn-menbe.html'); await p.waitForTimeout(500);
  const out = __dirname + '/';
  const map = {profile:'1-profil-sekli.png',horiz:'2-loqo-genis.png',s1:'status-1-salam.png',s2:'status-2-islerimiz.png',s3:'status-3-komputer.png',s4:'status-4-niye-sayt.png'};
  for (const [id,f] of Object.entries(map)) await (await p.$('#'+id)).screenshot({ path: out+f });
  await b.close();
})();
