{
const P=window.PHRASES;
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IT=['執行功能訓練','感覺統合治療','心理調適功能訓練','知覺認知訓練','認知訓練','休閒活動功能訓練','社交功能訓練','手眼協調訓練','感覺運動訓練'],WD='日一二三四五六';
const CX=[[/購物|商品|限購|排隊/,[0]],[/電影/,[1,2,5]],[/歌|音樂/,[2,6]],[/牌組/,[2]],[/色鉛筆|作品/,[4,7]],[/桌遊/,[7,5,2]],[/示範動作|手部|下肢|笨拙/,[3,8]]];
const OP=[[/^話量多|言談鬆散|易跳題/,/話量少|少語|少與他人交談/],[/精神狀況佳/,/倦怠|打盹|閉眼/],[/情緒尚平穩/,/高昂|亢奮|興奮|浮躁|起伏/],[/互動合宜|互動適切|適切互動/,/互動少|互動較少|疏離|少與他人互動/],[/切題回應/,/不切題|無法切題|跳題/]];
const K='ot-note-v1',iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),D=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)},roc=s=>{const[a,b,c]=s.split('-');return a-1911+'/'+b+'/'+c};
const init=()=>({pts:[{id:'p1',code:'A01',g:0},{id:'p2',code:'A02',g:1}],sched:[[0,1,2,2,3],[4,5,6,7,7]],rec:{},cust:[]});
const good=s=>s&&Array.isArray(s.pts)&&s.pts.every(p=>typeof p.id=='string'&&typeof p.code=='string'&&(p.g===0||p.g===1))&&Array.isArray(s.sched)&&s.sched.length==2&&s.sched.every(a=>Array.isArray(a)&&a.length==5&&a.every(n=>IT[n]))&&s.rec&&typeof s.rec=='object'&&Object.values(s.rec).every(r=>r&&IT[r.item]&&Array.isArray(r.sel)&&r.sel.every(x=>typeof x.t=='string')&&typeof r.text=='string')&&Array.isArray(s.cust)&&s.cust.every(x=>typeof x=='string');
let S=init(),date=iso(new Date()),cur,view='d',open={},undo=null,tm;
try{const x=JSON.parse(localStorage.getItem(K));if(good(x))S=x;localStorage.setItem(K+'t','1')}catch(e){$('warn').hidden=false}
cur=S.pts[0]?.id;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){$('warn').hidden=false}};
const pt=()=>S.pts.find(p=>p.id==cur),key=(i=cur,d=date)=>d+'|'+i;
const auto=p=>{const n=D(date).getDay();return p&&n>0&&n<6?S.sched[p.g][n-1]:null};
const get=(i=cur)=>S.rec[key(i)]||{item:auto(S.pts.find(p=>p.id==i)),sel:[],text:'',ed:false,done:false};
const mut=f=>{if(!pt())return;const r=structuredClone(get());f(r);if(r.item==null)r.item=S.sched[pt().g][0];if(!r.text.trim())r.done=false;if(r.sel.length||r.text||S.rec[key()]||r.pick)S.rec[key()]=r;save()};
const clean=t=>t.replace(/^個案/,'');
const build=s=>{if(!s.length)return'';const b=s.map((x,i)=>(i?(x.but?'，但':'，'):'')+clean(x.t)).join('');return(clean(s[0].t).includes('個案')?'':'個案')+b+'。'};
const toast=(t,u)=>{undo=u||null;$('tt').textContent=t;$('tu').hidden=!u;$('toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('toast').hidden=true,u?7000:2500)};
const snap=()=>{const j=JSON.stringify(S),c=cur;return()=>{S=JSON.parse(j);cur=c;save();all()}};
const bi=t=>{t=t.replace(/[，。、\s]|個案/g,'');const s=new Set;for(let i=0;i<t.length-1;i++)s.add(t.slice(i,i+2));return s};
const sim=(a,b)=>{const x=bi(a),y=bi(b);let n=0;x.forEach(v=>y.has(v)&&n++);return x.size+y.size?2*n/(x.size+y.size):0};
const hist=(id=cur)=>Object.entries(S.rec).filter(([k,r])=>k.endsWith('|'+id)&&r.text.trim()).map(([k,r])=>({d:k.split('|')[0],id,r})).sort((a,b)=>b.d.localeCompare(a.d));

function top(){const t=iso(new Date()),n=D(date).getDay();$('date').value=date;$('dl').textContent=roc(date)+' 週'+WD[n]+(date==t?'':'（不是今天）')+(n%6?'':'，週末沒有預設項目');
 $('pts').innerHTML=S.pts.map(p=>{const r=get(p.id);return`<button class="pt ${r.done?'ok':''}" data-p="${E(p.id)}" aria-pressed="${p.id==cur}">${E(p.code)}<i>${r.done?'完':r.text?'草稿':'未寫'}</i></button>`}).join('')+'<button id="ap">＋ 個案</button>';
 const d=S.pts.filter(p=>get(p.id).done).length;$('prog').textContent=S.pts.length?`已完成 ${d} 位，共 ${S.pts.length} 位`:'還沒有個案，請先新增代號。'}
function bank(){const it=get().item,q=$('q').value.trim(),fits=t=>$('all').checked||it==null||CX.every(([x,a])=>!x.test(t)||a.includes(it)),on=new Set(get().sel.map(x=>x.t));
 const chip=t=>`<button class="c" data-t="${E(t)}" aria-pressed="${on.has(t)}">${E(t)}</button>`;
 const h=Object.entries(P).map(([a,g])=>{const s=Object.entries(g).map(([b,l])=>{l=l.filter(t=>on.has(t)||(q?t.includes(q)||b.includes(q):fits(t)));if(!l.length)return'';const k=a+b,f=q||open[k]?l:l.filter((t,i)=>i<5||on.has(t)),m=l.length-f.length;return`<div class="st"><b>${E(b)}</b><div class="ch">${f.map(chip).join('')}${m?`<button class="more" data-k="${E(k)}">還有 ${m} 句</button>`:''}</div></div>`}).join('');return s&&`<div class="asp"><h3>${E(a)}</h3>${s}</div>`}).join('');
 $('bank').innerHTML=h||'<p>找不到符合的句子，可以在下方加入自訂句子。</p>';
 $('cust').innerHTML=S.cust.map((t,i)=>`<span class="s">${chip(t)}<button data-x="${i}" aria-label="刪除自訂句子 ${E(t)}">×</button></span>`).join('')}
function out(keep){const p=pt(),r=get();$('item').innerHTML=(r.item==null?'<option value="">請選擇項目</option>':'')+IT.map((t,i)=>`<option value="${i}" ${i===r.item?'selected':''}>${t}</option>`).join('');
 $('wn').textContent=p?p.code+'　'+(IT[r.item]||'未選項目'):'尚未新增個案';$('stt').textContent=r.done?'已完成':r.text?'草稿':'';
 $('sel').innerHTML=r.sel.map((x,i)=>`<span class="s">${E(x.t)}${i?`<button data-b="${i}" class="${x.but?'on':''}" aria-pressed="${!!x.but}" aria-label="前面加「但」">但</button><button data-l="${i}" aria-label="往前移">←</button>`:''}<button data-r="${i}" aria-label="移除 ${E(x.t)}">×</button></span>`).join('');
 if(!keep)$('txt').value=r.text;
 const m=[],o=OP.find(([a,b])=>r.sel.some(x=>a.test(x.t)&&!b.test(x.t))&&r.sel.some(x=>b.test(x.t)));if(o)m.push('選到的句子可能互相矛盾，請再看一次。');
 const h=hist().filter(x=>x.d<date),c=r.text.trim()&&h.slice(0,5).map(x=>[sim(r.text,x.r.text),x.d]).sort((a,b)=>b[0]-a[0])[0];if(c&&c[0]>=.8)m.push(`與 ${roc(c[1])} 的紀錄很相近，請確認寫的是當天的觀察。`);
 $('msg').textContent=m.join('');$('last').textContent=h[0]?`上次 ${roc(h[0].d)}：${h[0].r.text}`:'';
 for(const i of['done','copy','clr'])$(i).disabled=!r.text.trim()&&!(i=='clr'&&r.sel.length);for(const i of['txt','item'])$(i).disabled=!p}
const rows=()=>view=='d'?S.pts.filter(p=>get(p.id).text.trim()).map(p=>({d:date,id:p.id,r:get(p.id)})):hist();
function list(){const l=rows();$('lt').textContent=view=='d'?roc(date)+' 的紀錄':(pt()?.code||'')+' 的歷次紀錄';$('vd').setAttribute('aria-pressed',view=='d');$('vp').setAttribute('aria-pressed',view=='p');$('ca').disabled=!l.length;
 $('tb').innerHTML=l.map((x,i)=>`<tr><td>${roc(x.d)}</td><td>${E(S.pts.find(p=>p.id==x.id)?.code||'')}</td><td>${IT[x.r.item]}</td><td>${E(x.r.text)}${x.r.done?'':'（草稿）'}</td><td><button data-c="${i}">複製</button> <button data-e="${i}">修改</button></td></tr>`).join('');$('em').textContent=l.length?'':'還沒有紀錄。寫好的內容會列在這裡。'}
function set(){$('pl').innerHTML=S.pts.map((p,i)=>`<div class="row"><input id="code${i}" data-i="${i}" value="${E(p.code)}" aria-label="代號"><select data-g="${i}" aria-label="${E(p.code)} 的排程"><option value="0">排程 1</option><option value="1" ${p.g?'selected':''}>排程 2</option></select><button data-d="${i}">刪除</button></div>`).join('');
 $('sc').innerHTML=S.sched.map((a,g)=>`<b>排程 ${g+1}</b><div class="wk">${a.map((v,d)=>`<label>週${WD[d+1]}<select id="w${g}${d}" data-w="${g}${d}">${IT.map((t,i)=>`<option value="${i}" ${i==v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')}</div>`).join('')}

const NS='*',tag=(e,n)=>[...e.getElementsByTagNameNS(NS,n)],kid=(e,n)=>[...e.children].filter(c=>c.localName==n),sq=t=>t.normalize('NFKC').replace(/\s/g,'');
const tx=e=>tag(e,'t').map(t=>t.textContent).join(''),num=(e,n)=>{const x=e&&kid(e,n)[0];return x?+x.getAttributeNS(x.namespaceURI,'val')||0:0};
const tcs=e=>[...e.children].flatMap(c=>c.localName=='tc'?[c]:['sdt','sdtContent','ins'].includes(c.localName)?tcs(c):[]);
const pd=t=>{t=sq(t);let m=t.match(/^(\d{2,4})[.\/\-年](\d{1,2})[.\/\-月](\d{1,2})/);if(m)return{y:+m[1]<1911?+m[1]+1911:+m[1],m:+m[2],d:+m[3]};m=t.match(/^(\d{1,2})[.\/\-月](\d{1,2})/);return m?{y:0,m:+m[1],d:+m[2]}:null};
function scan(x){const L=[];let sets=null,last=null;for(const tr of tag(x,'tr')){let g=num(kid(tr,'trPr')[0],'gridBefore');const c=tcs(tr).map(e=>{const pr=kid(e,'tcPr')[0],o={e,g,t:sq(tx(e)),vm:pr&&kid(pr,'vMerge')[0]};g+=num(pr,'gridSpan')||1;return o});
 const h=c.filter(o=>/^綜合表現/.test(o.t)&&o.t.length<14);if(h.length){sets=h.map(p=>{const b=c.filter(o=>o.g<p.g).reverse();return{p:p.g,i:b.find(o=>/項目/.test(o.t)&&o.t.length<10)?.g,d:b.find(o=>/^(年|日期|月|時間)/.test(o.t)&&o.t.length<10)?.g}});continue}
 const at=n=>c.find(o=>o.g==n);for(const s of sets||(c.length>2&&pd(c[0].t)?[{d:c[0].g,i:c[1].g,p:c[2].g}]:[])){const d=at(s.d),i=at(s.i),p=at(s.p);if(!d||!p)continue;let dt=pd(d.t);if(dt)last=dt;else if(d.vm&&d.vm.getAttributeNS(d.vm.namespaceURI,'val')!='restart'&&!d.t)dt=last;
 L.push({d,i,p,dt,it:i?i.t:'',tx:p.t,full:p.t||tag(p.e,'drawing').length||tag(p.e,'pict').length})}}return L}
function put(L,c,k,text){const e=c.e,x=e.ownerDocument,W=e.namespaceURI,q=e.prefix?e.prefix+':':'',mk=n=>x.createElementNS(W,q+n),ps=tag(e,'p'),p=ps[0];if(!p)return false;
 const own=tag(e,'r').find(r=>kid(r,'rPr')[0]),near=L.filter(l=>l[k]&&l[k].t&&l[k]!=c).flatMap(l=>tag(l[k].e,'r')).find(r=>tx(r).trim()&&kid(r,'rPr')[0]),pp=kid(p,'pPr')[0],mark=pp&&kid(pp,'rPr')[0];
 let rp=own?kid(own,'rPr')[0]:near?kid(near,'rPr')[0]:mark;rp=rp&&rp.cloneNode(true);if(rp)for(const b of[...rp.children])if(['ins','del','moveFrom','moveTo','rPrChange'].includes(b.localName))b.remove();
 ps.slice(1).forEach(y=>y.remove());[...p.childNodes].forEach(y=>{if(y!==pp)y.remove()});const r=mk('r');if(rp)r.append(rp);text.trim().split(/\s*\n\s*/).forEach((l,i)=>{if(i)r.append(mk('br'));const t=mk('t');t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');t.textContent=l;r.append(t)});p.append(r);return true}
let F=null,JZ;const lib=()=>JZ||=window.JSZip?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='jszip.min.js';s.onload=ok;s.onerror=()=>{JZ=null;no(new Error('lib'))};document.head.append(s)});

let FS=[],seq=0;
const cn=t=>t.normalize('NFKC').toUpperCase().replace(/[床號]/g,'').trim(),bed=n=>(n.normalize('NFKC').toUpperCase().match(/[A-Z0-9]+(?:-[A-Z0-9]+)*/)||[''])[0];
const byBed=b=>{const m=b?S.pts.filter(p=>cn(p.code)==b):[];return m.length==1?m[0].id:''};
const grp=L=>{const c=g=>L.filter(l=>S.sched[g].some(i=>IT[i]==l.it)).length;return c(1)>c(0)?1:0};
function plan(f,dup){const L=f.L,used=new Set,ld=L.reduce((a,l,i)=>l.dt?i:a,-1);return hist(f.id).reverse().map(({d,r})=>{const[y,m,dd]=d.split('-').map(Number),it=IT[r.item],k=f.id+d+r.text+it,c=L.map((l,i)=>({l,i})).filter(({l,i})=>!used.has(i)&&l.dt&&(!l.dt.y||l.dt.y==y)&&l.dt.m==m&&l.dt.d==dd);
 let h=c.find(({l})=>l.it==it)||c.find(({l})=>!l.it)||c[0];const o={d,r,it,k,ok:true,on:r.done,n:[]};
 if(!h){const i=L.findIndex((l,i)=>i>ld&&!used.has(i)&&!l.d.t&&!l.dt&&!l.it&&!l.full);if(i<0)return{...o,ok:false,on:false,n:['表格裡找不到這一天，也沒有空白列']};h={l:L[i],i};o.nw=true;if(dup)o.on=false;o.n.push('表格沒有印這一天，會填在下一個空白列')}
 const l=h.l;o.i=h.i;if(l.tx&&l.tx==sq(r.text)){used.add(h.i);return{...o,ok:false,on:false,same:true}}
 if(l.it&&l.it!=it){o.on=false;o.n.push(`項目不同：表格印的是「${l.it}」`)}if(l.full){o.on=false;o.n.push(l.tx?`格子已有文字：「${l.tx}」，勾選會取代`:'格子裡有圖片，勾選會取代')}
 if(!r.done)o.n.push('這筆還是草稿');if(k in f.pick)o.on=f.pick[k];if(!o.nw||o.on)used.add(h.i);return o})}
const miss=()=>[...new Map(FS.filter(f=>!f.id&&f.bed&&!bad(f.bed,-1)&&!byBed(f.bed)).map(f=>[f.bed,f])).values()];
function word(){for(const f of FS)if(f.id&&!S.pts.some(p=>p.id==f.id))f.id='';$('wx').hidden=!FS.length;if(!FS.length)return;
 const m=miss();let n=0,fn=0;$('wb').hidden=!m.length;$('wb').textContent=`用檔名的床號新增 ${m.length} 位個案（${m.slice(0,4).map(f=>f.bed).join('、')}${m.length>4?'…':''}）`;
 $('wr').innerHTML=FS.map((f,i)=>{const dup=f.id&&FS.some(g=>g!=f&&g.id==f.id);f.plan=f.id?plan(f,dup):[];const on=f.plan.filter(o=>o.on).length,same=f.plan.filter(o=>o.same).length;n+=on;fn+=on?1:0;const p=S.pts.find(p=>p.id==f.id);
 return`<div class="f"><h3>${E(f.name)}</h3><p>${f.head?'檔案開頭：'+E(f.head):'檔案開頭沒有文字'}</p><div class="fa"><label>個案<select id="fs${i}" data-f="${i}"><option value="">請指定</option>${S.pts.map(p=>`<option value="${E(p.id)}" ${p.id==f.id?'selected':''}>${E(p.code)}</option>`).join('')}</select></label><button data-o="${i}" ${on?'':'disabled'}>只下載這份</button><button data-q="${i}" aria-label="移除 ${E(f.name)}">移除</button></div>
 ${!f.id?'<em>還沒有對應的個案，這份不會填寫。</em>':''}${p&&f.bed&&cn(p.code)!=f.bed?`<em>檔名的床號是 ${E(f.bed)}，和指定的 ${E(p.code)} 不同，請再確認。</em>`:''}${dup?'<em>另一個檔案也指定給同一位個案，請確認是否正確。</em>':''}
 <ul>${f.plan.map((o,j)=>o.same?'':`<li><label><input type="checkbox" id="wk${i}-${j}" data-f="${i}" data-i="${j}" ${o.on?'checked':''} ${o.ok?'':'disabled'}><div><b>${roc(o.d)}　${o.it}</b><span>${E(o.r.text)}</span>${o.n.length?`<em class="${o.ok?'':'k'}">${E(o.n.join('；'))}</em>`:''}</div></label></li>`).join('')}</ul>${same?`<em class="k">另有 ${same} 筆已經在表格裡。</em>`:''}${f.id&&!f.plan.length?'<em class="k">這位個案還沒有寫好的紀錄。</em>':''}</div>`}).join('');
 $('wn2').textContent=`已讀取 ${FS.length} 個檔案，其中 ${fn} 個有內容要填，共 ${n} 筆。下載前請核對每個檔名的姓名和床號。`;$('ws').disabled=!n;$('ws').textContent=fn>1?`下載 ${fn} 個填好的檔案（zip）`:'下載填好的 Word 檔'}
const zfix=x=>new XMLSerializer().serializeToString(x).replace(/^<\?xml[^>]*\?>\s*/,'');
async function read(f){const buf=await f.arrayBuffer(),z=await JSZip.loadAsync(buf),path='word/document.xml',x=new DOMParser().parseFromString(await z.file(path).async('string'),'application/xml');if(tag(x,'parsererror').length)throw 0;const L=scan(x);if(!L.length)return null;
 let hd='';for(const n of Object.keys(z.files).filter(n=>/^word\/header\d*\.xml$/.test(n)))hd+=tx(new DOMParser().parseFromString(await z.file(n).async('string'),'application/xml'))+' ';
 for(const c of tag(x,'body')[0].children){if(c.localName=='tbl')break;hd+=tx(c)+' '}const b=bed(f.name.replace(/\.docx$/i,''));return{id:byBed(b),bed:b,name:f.name,buf,path,L,pick:{},head:hd.replace(/\s+/g,' ').trim().slice(0,80)}}
async function fill(f){const z=await JSZip.loadAsync(f.buf),x=new DOMParser().parseFromString(await z.file(f.path).async('string'),'application/xml'),L=scan(x);
 for(const o of f.plan.filter(o=>o.on)){const l=L[o.i];if(o.nw){put(L,l.d,'d',roc(o.d));if(l.i)put(L,l.i,'i',o.it)}else if(l.i&&!l.it)put(L,l.i,'i',o.it);if(!put(L,l.p,'p',o.r.text))throw 0}
 z.file(f.path,'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+zfix(x));return z.generateAsync({type:'blob',compression:'DEFLATE'})}
$('wi').onchange=async e=>{const fs=[...e.target.files],q=++seq,er=[];if(!fs.length)return;$('wm').textContent='正在讀取…';
 try{await lib()}catch(x){$('wm').textContent='讀取 Word 需要的元件載入失敗，請重新整理頁面再試，或先用複製貼上。';$('wi').value='';return}
 for(const[i,f]of fs.entries()){if(q!=seq)return;$('wm').textContent=`正在讀取 ${i+1} / ${fs.length}…`;if(/^~\$/.test(f.name))continue;if(/\.doc$/i.test(f.name)){er.push(`${f.name}：舊的 .doc 格式，請先在 Word 另存成 .docx`);continue}
 try{const r=await read(f);if(q!=seq)return;if(!r)er.push(`${f.name}：找不到有「年、項目、綜合表現」欄位的表格`);else{FS=FS.filter(g=>g.name!=f.name);FS.push(r)}}catch(x){er.push(`${f.name}：無法讀取，請確認是 .docx，而且沒有設定開啟密碼`)}}
 $('wi').value='';$('wm').textContent=er.join('。');word()};
$('wr').onchange=e=>{const d=e.target.dataset,f=FS[d.f];if(d.i!=null)f.pick[f.plan[d.i].k]=e.target.checked;else f.id=e.target.value;const id=e.target.id;word();$(id)?.focus()};
async function dl(fs,btn){btn.disabled=true;let msg;try{const d={save:async({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};
 const c=fs.reduce((a,f)=>a+f.plan.filter(o=>o.on).length,0),nm=f=>f.name.replace(/(_已填)*\.docx$/i,'')+'_已填.docx';if(fs.length==1)await d.save({filename:nm(fs[0]),data:await fill(fs[0])});
 else{const z=new JSZip;for(const f of fs)z.file(nm(f),await fill(f));await d.save({filename:`活動紀錄_已填_${roc(iso(new Date())).replaceAll('/','')}.zip`,data:await z.generateAsync({type:'blob'})})}
 msg=`已填好 ${fs.length} 個檔案，共 ${c} 筆。請打開檔案核對姓名、日期和內容後再簽章。`}
 catch(e){msg='填寫時發生問題，沒有產生檔案。請先用複製貼上。'}finally{word();$('wm').textContent=msg}}
$('ws').onclick=()=>dl(FS.filter(f=>f.plan.some(o=>o.on)),$('ws'));
$('wr').onclick=e=>{const d=e.target.dataset;if(d.o)dl([FS[d.o]],e.target);if(d.q){FS.splice(+d.q,1);$('wm').textContent='';word()}};
$('wc').onclick=()=>{seq++;FS=[];$('wm').textContent='';word()};
$('wb').onclick=()=>{const u=snap(),m=miss(),t=Date.now();S.pts=S.pts.filter(p=>!(/^(p1|p2)$/.test(p.id)&&/^A0[12]$/.test(p.code)&&!Object.keys(S.rec).some(k=>k.endsWith('|'+p.id))));m.forEach((f,i)=>S.pts.push({id:'p'+t+i,code:f.bed,g:grp(f.L)}));FS.forEach(f=>{if(!f.id)f.id=byBed(f.bed)});if(!pt())cur=S.pts[0]?.id;save();all();toast(`已新增 ${m.length} 位個案，請到設定核對排程`,u)};
const all=()=>{top();bank();out();list();set();word()},lite=k=>{top();out(k);list();word()};
const marks=()=>{const on=new Set(get().sel.map(x=>x.t));document.querySelectorAll('.c').forEach(b=>b.setAttribute('aria-pressed',on.has(b.dataset.t)))};
const LV=Object.values(P)[0]['參與程度'];
function toggle(t){if(!pt())return toast('請先新增個案代號');mut(r=>{const i=r.sel.findIndex(x=>x.t==t),cut=x=>{r.sel=r.sel.filter(y=>y!==x);if(r.ed){const c=clean(x.t);for(const s of['，但'+c,'，'+c,c+'，',c])if(r.text.includes(s)){r.text=r.text.replace(s,'');break}}};
 if(i>=0)cut(r.sel[i]);else{if(LV.includes(t))r.sel.filter(x=>LV.includes(x.t)).forEach(cut);r.sel.push({t});if(r.ed)r.text=r.text.trim()?r.text.trim().replace(/[。，]$/,'')+'，'+clean(t)+'。':build([{t}])}
 if(!r.ed)r.text=build(r.sel);r.done=false});marks();lite()}
function copy(t,h){const ok=()=>toast('已複製，可以貼到 Word'),no=()=>{$('bk').value=t;$('bk').closest('details').open=true;$('bk').focus();$('bk').select();toast('瀏覽器不允許自動複製，請手動複製選取的文字')};
 const plain=()=>{try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}};
 if(h&&window.ClipboardItem&&navigator.clipboard?.write)try{navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([h],{type:'text/html'}),'text/plain':new Blob([t],{type:'text/plain'})})]).then(ok,plain)}catch(e){plain()}else plain()}
const go=d=>{if(d){date=d;all()}},step=n=>{const x=D(date);do x.setDate(x.getDate()+n);while(x.getDay()%6==0);go(iso(x))};
const bad=(c,i)=>!c?'請輸入床號或代號。':/^[一-鿿．·]{2,}$/.test(c)?'這看起來像姓名，請改用床號或代號。':/^[A-Za-z]?\d{6,}$/.test(c)?'這看起來像病歷號或證號，請改用自訂的短代號。':S.pts.some((p,j)=>j!=i&&p.code==c)?'這個代號已經有了。':'';

$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('today').onclick=()=>go(iso(new Date()));$('date').onchange=e=>go(e.target.value);
$('pts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='ap'){$('dp').open=true;$('pc').focus();return}cur=b.dataset.p;all()};
$('bank').onclick=$('cust').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.t!=null)toggle(d.t);else if(d.k){open[d.k]=1;bank()}else if(d.x){const u=snap();S.cust.splice(+d.x,1);save();bank();toast('已刪除自訂句子',u)}};
$('q').oninput=bank;$('all').onchange=bank;
$('item').onchange=e=>{if(e.target.value==='')return;mut(r=>{r.item=+e.target.value;r.pick=1});all()};
$('cf').onsubmit=e=>{e.preventDefault();const t=$('ci').value.trim().replace(/[。，]+$/,'');if(!t)return;if(!S.cust.includes(t)&&!Object.values(P).some(g=>Object.values(g).some(l=>l.includes(t))))S.cust.push(t);save();$('ci').value='';if(!get().sel.some(x=>x.t==t))toggle(t);bank()};
$('sel').onclick=e=>{const d=e.target.dataset;if(d.r)return toggle(get().sel[d.r].t);if(!d.b&&!d.l)return;const ed=get().ed,u=snap();mut(r=>{if(d.b)r.sel[d.b].but=!r.sel[d.b].but;else{const i=+d.l;[r.sel[i-1],r.sel[i]]=[r.sel[i],r.sel[i-1]];if(i==1)r.sel[0].but=false}r.text=build(r.sel);r.ed=false;r.done=false});lite();if(ed)toast('已重新組句，手動修改的文字被取代',u)};
$('txt').oninput=e=>{mut(r=>{r.text=e.target.value;r.ed=true;r.done=false;r.sel=r.sel.filter(x=>r.text.includes(clean(x.t)));if(!r.text)r.ed=false});marks();lite(1)};
$('done').onclick=()=>{if(get().item==null)return toast('請先選擇訓練項目');mut(r=>r.done=true);const i=S.pts.findIndex(p=>p.id==cur),n=[...S.pts.slice(i+1),...S.pts.slice(0,i)].find(p=>!get(p.id).done);if(n){cur=n.id;toast('已完成，換下一位 '+n.code)}else toast('這一天的個案都寫完了');$('q').value='';all()};
$('copy').onclick=()=>copy(get().text);
$('clr').onclick=()=>{const u=snap();delete S.rec[key()];save();all();toast('已清空這筆紀錄',u)};
$('vd').onclick=()=>{view='d';list()};$('vp').onclick=()=>{view='p';list()};
$('tb').onclick=e=>{const d=e.target.dataset,l=rows();if(d.c)copy(l[d.c].r.text);if(d.e){const x=l[d.e];cur=x.id;date=x.d;all();$('pts').scrollIntoView()}};
$('ca').onclick=()=>{const l=[...rows()].sort((a,b)=>a.d.localeCompare(b.d)),dy=view=='d',hd=['年',...(dy?['個案']:[]),'項目','綜合表現','治療師簽章'],b=l.map(x=>[roc(x.d),...(dy?[S.pts.find(p=>p.id==x.id).code]:[]),IT[x.r.item],x.r.text,'']);
 copy([hd,...b].map(r=>r.map(c=>c.replace(/\s*\n\s*/g,' ')).join('\t')).join('\n'),`<table border="1" style="border-collapse:collapse;font-family:標楷體;font-size:12pt">${[hd,...b].map(r=>'<tr>'+r.map(c=>`<td>${E(c)}</td>`).join('')+'</tr>').join('')}</table>`)};
$('pf').onsubmit=e=>{e.preventDefault();const c=$('pc').value.trim(),m=bad(c,-1);$('pm').textContent=m;if(m)return;const id='p'+Date.now();S.pts.push({id,code:c,g:+$('pg').value});cur=cur&&pt()?cur:id;save();$('pc').value='';all();$('pc').focus()};
$('pl').onchange=e=>{const d=e.target.dataset;if(d.i){const c=e.target.value.trim(),m=bad(c,+d.i);$('pm').textContent=m;if(m){e.target.value=S.pts[d.i].code;return}S.pts[d.i].code=c}if(d.g)S.pts[d.g].g=+e.target.value;save();all()};
$('pl').onclick=e=>{const i=e.target.dataset.d;if(i==null)return;const u=snap(),p=S.pts.splice(+i,1)[0];for(const k in S.rec)if(k.endsWith('|'+p.id))delete S.rec[k];if(cur==p.id)cur=S.pts[0]?.id;save();all();toast('已刪除 '+p.code+' 和這位個案的紀錄',u)};
$('sc').onchange=e=>{const w=e.target.dataset.w;S.sched[w[0]][w[1]]=+e.target.value;save();all()};
$('bc').onclick=()=>copy(JSON.stringify(S));
$('br').onclick=()=>{let x;try{x=JSON.parse($('bk').value)}catch(e){}if(!good(x))return toast('這段文字不是有效的備份，沒有變更任何資料');const u=snap();S=x;cur=S.pts[0]?.id;save();$('bk').value='';all();toast('已還原備份',u)};
$('bx').onclick=()=>{const u=snap();S=init();cur='p1';save();all();toast('已清除全部資料',u)};
$('tu').onclick=()=>{undo?.();$('toast').hidden=true};
document.addEventListener('visibilitychange',top);
all();
}
