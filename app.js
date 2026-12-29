{
const P=window.PHRASES;
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IT=['執行功能訓練','感覺統合治療','心理調適功能訓練','知覺認知訓練','認知訓練','休閒活動功能訓練','社交功能訓練','手眼協調訓練','感覺運動訓練','職業復健'],WD='日一二三四五六';
const CX=[[/購物|商品|限購|排隊/,[0]],[/電影/,[1,2,5]],[/歌|音樂/,[2,6]],[/牌組/,[2]],[/色鉛筆|作品/,[4,7]],[/桌遊/,[7,5,2]],[/示範動作|手部|下肢|笨拙/,[3,8]]];
const OP=[[/^話量多|言談鬆散|易跳題/,/話量少|少語|少與他人交談/],[/精神狀況佳/,/倦怠|打盹|閉眼/],[/情緒尚平穩/,/高昂|亢奮|興奮|浮躁|起伏/],[/互動合宜|互動適切|適切互動/,/互動少|互動較少|疏離|少與他人互動/],[/切題回應/,/不切題|無法切題|跳題/]];
const K='ot-note-v1',iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),D=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)},roc=s=>{const[a,b,c]=s.split('-');return a-1911+'/'+b+'/'+c};
const init=()=>({pts:[{id:'p1',code:'A01',g:0},{id:'p2',code:'A02',g:1}],sched:[[0,1,2,2,3],[4,5,6,7,7]],rec:{},cust:[],ev:{},evc:{},evh:['參、個案問題','肆、復健目標與計劃']});
const EVB=window.EVAL_BANK,ok2=a=>Array.isArray(a)&&a.every(x=>x&&typeof x.t=='string'),gev=s=>(s.ev==null||typeof s.ev=='object'&&Object.values(s.ev).every(m=>m&&typeof m=='object'&&Object.values(m).every(a=>a&&Array.isArray(a.pr)&&Array.isArray(a.go)&&a.pr.every(p=>typeof p.c=='string'&&ok2(p.it))&&a.go.every(g=>typeof g.n=='string'&&ok2(g.it)))))&&(s.evc==null||typeof s.evc=='object'&&Object.values(s.evc).every(a=>Array.isArray(a)&&a.every(x=>typeof x=='string')))&&(s.evh==null||Array.isArray(s.evh)&&s.evh.length==2&&s.evh.every(x=>typeof x=='string'));
const good=s=>s&&gev(s)&&(s.auto==null||typeof s.auto=='boolean')&&(s.evg==null||Array.isArray(s.evg)&&s.evg.every(g=>g&&typeof g.k=='string'&&typeof g.n=='string'))&&(s.evp==null||Array.isArray(s.evp)&&s.evp.every(x=>typeof x=='string'))&&(s.wl==null||typeof s.wl=='object'&&Object.values(s.wl).every(x=>typeof x=='string'))&&Array.isArray(s.pts)&&s.pts.every(p=>typeof p.id=='string'&&typeof p.code=='string'&&(p.g===0||p.g===1))&&Array.isArray(s.sched)&&s.sched.length==2&&s.sched.every(a=>Array.isArray(a)&&a.length==5&&a.every(n=>IT[n]))&&s.rec&&typeof s.rec=='object'&&Object.values(s.rec).every(r=>r&&IT[r.item]&&Array.isArray(r.sel)&&r.sel.every(x=>typeof x.t=='string')&&typeof r.text=='string')&&Array.isArray(s.cust)&&s.cust.every(x=>typeof x=='string');
let S=init(),date=iso(new Date()),cur,view='d',open={},undo=null,tm;
try{const x=JSON.parse(localStorage.getItem(K));if(good(x))S=x;localStorage.setItem(K+'t','1')}catch(e){$('warn').hidden=false}
let mig=0,lf='all';const fix=()=>{S.ev||={};S.wl||={};S.evg||=[];S.evp||=[];S.evc||={};S.evh||=['參、個案問題','肆、復健目標與計劃'];for(const k of Object.keys(S.rec)){const a=k.split('|');if(a.length==2){const n=a[0]+'|am|'+a[1];if(!S.rec[n]){S.rec[n]=S.rec[k];mig++}delete S.rec[k]}}};fix();const nowm=new Date();let slot=nowm.getHours()*60+nowm.getMinutes()<750?'am':'pm';const SL={am:'上午',pm:'下午'},SI=s=>s=='am'?0:1;cur=S.pts[0]?.id;let mode='d';try{if(localStorage.getItem(K+'m')=='e')mode='e'}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){$('warn').hidden=false}};
const pt=()=>S.pts.find(p=>p.id==cur),key=(i=cur,d=date,s=slot)=>d+'|'+s+'|'+i;
const auto=(p,s=slot)=>{const n=D(date).getDay();return p&&n>0&&n<6?S.sched[SI(s)][n-1]:null};
const get=(i=cur,s=slot)=>S.rec[key(i,date,s)]||{item:auto(S.pts.find(p=>p.id==i),s),sel:[],text:'',ed:false,done:false};
const mut=f=>{if(!pt())return;const r=structuredClone(get());f(r);if(r.item==null)r.item=S.sched[SI(slot)][0];if(!r.text.trim())r.done=false;if(r.sel.length||r.text||S.rec[key()]||r.pick)S.rec[key()]=r;save()};
const clean=t=>t.replace(/^個案/,'');
const build=s=>{if(!s.length)return'';const b=s.map((x,i)=>(i?(x.but?'，但':'，'):'')+clean(x.t)).join('');return(clean(s[0].t).includes('個案')?'':'個案')+b+'。'};
const toast=(t,u,lb)=>{undo=u||null;$('tt').textContent=t;$('tu').textContent=lb||'復原';$('tu').hidden=!u;$('toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('toast').hidden=true,u?7000:2500)};
const snap=()=>{const j=JSON.stringify(S),c=cur;return()=>{S=JSON.parse(j);fix();cur=c;save();all()}};
const bi=t=>{t=t.replace(/[，。、\s]|個案/g,'');const s=new Set;for(let i=0;i<t.length-1;i++)s.add(t.slice(i,i+2));return s};
const sim=(a,b)=>{const x=bi(a),y=bi(b);let n=0;x.forEach(v=>y.has(v)&&n++);return x.size+y.size?2*n/(x.size+y.size):0};
const hist=(id=cur)=>Object.entries(S.rec).filter(([k,r])=>k.endsWith('|'+id)&&r.text.trim()).map(([k,r])=>({d:k.split('|')[0],s:k.split('|')[1],id,r})).sort((a,b)=>b.d.localeCompare(a.d)||b.s.localeCompare(a.s));

function top(){const t=iso(new Date()),n=D(date).getDay();$('date').value=date;$('dl').textContent=roc(date)+' 週'+WD[n]+(mode=='e'?'':' '+SL[slot])+(date==t?'':'（不是今天）')+(n%6||mode=='e'?'':'，週末沒有預設項目');$('seg').hidden=mode=='e';$('sam').setAttribute('aria-pressed',slot=='am');$('spm').setAttribute('aria-pressed',slot=='pm');
 if(mode=='e')return etop();
 $('pts').innerHTML=S.pts.map(p=>{const r=get(p.id);return`<button class="pt ${r.done?'ok':''}" data-p="${E(p.id)}" aria-pressed="${p.id==cur}">${E(p.code)}<i>${r.done?'完':r.text?'草稿':'未寫'}</i></button>`}).join('')+'<button id="ap">＋ 個案</button>';
 const c=s=>S.pts.filter(p=>get(p.id,s).done).length;$('prog').textContent=S.pts.length?`${SL[slot]}已完成 ${c(slot)} 位，共 ${S.pts.length} 位（${SL[slot=='am'?'pm':'am']}已完成 ${c(slot=='am'?'pm':'am')} 位）`:'還沒有個案，請先新增代號。'}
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
 $('msg').textContent=m.join('');$('last').textContent=h[0]?`上次 ${roc(h[0].d)} ${SL[h[0].s]}：${h[0].r.text}`:'';
 for(const i of['done','copy','clr'])$(i).disabled=!r.text.trim()&&!(i=='clr'&&r.sel.length);for(const i of['txt','item'])$(i).disabled=!p}
const rows=()=>view=='d'?['am','pm'].flatMap(s=>S.pts.map(p=>({d:date,s,id:p.id,r:get(p.id,s)}))).filter(x=>x.r.text.trim()).filter(x=>lf=='all'||x.s==lf):hist().filter(x=>lf=='all'||x.s==lf);
function list(){const l=rows();const sl=lf=='all'?'':SL[lf];$('lt').textContent=view=='d'?roc(date)+' '+sl+'的紀錄':(pt()?.code||'')+' '+sl+'的歷次紀錄';document.querySelectorAll('#lseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lf==lf));$('ca').textContent=lf=='all'?'複製整張表':'複製'+sl+'的表';$('vd').setAttribute('aria-pressed',view=='d');$('vp').setAttribute('aria-pressed',view=='p');$('ca').disabled=!l.length;
 $('tb').innerHTML=l.map((x,i)=>`<tr><td>${roc(x.d)}</td><td>${SL[x.s]}</td><td>${E(S.pts.find(p=>p.id==x.id)?.code||'')}</td><td>${IT[x.r.item]}</td><td>${E(x.r.text)}${x.r.done?'':'（草稿）'}</td><td><button data-c="${i}">複製</button> <button data-e="${i}">修改</button></td></tr>`).join('');$('em').textContent=l.length?'':'還沒有紀錄。寫好的內容會列在這裡。'}
function set(){$('pl').innerHTML=S.pts.map((p,i)=>`<div class="row"><input id="code${i}" data-i="${i}" value="${E(p.code)}" aria-label="代號"><button data-d="${i}">刪除</button></div>`).join('');
 $('sc').innerHTML=S.sched.map((a,g)=>`<b>${['上午','下午'][g]}</b><div class="wk">${a.map((v,d)=>`<label>週${WD[d+1]}<select id="w${g}${d}" data-w="${g}${d}">${IT.map((t,i)=>`<option value="${i}" ${i==v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')}</div>`).join('')}

const NS='*',tag=(e,n)=>[...e.getElementsByTagNameNS(NS,n)],kid=(e,n)=>[...e.children].filter(c=>c.localName==n),sq=t=>t.normalize('NFKC').replace(/\s/g,'');
const tx=e=>tag(e,'t').map(t=>t.textContent).join(''),num=(e,n)=>{const x=e&&kid(e,n)[0];return x?+x.getAttributeNS(x.namespaceURI,'val')||0:0};
const fields=e=>{const out=[];let c=null;for(const r of tag(e,'r')){const fc=kid(r,'fldChar')[0],ty=fc&&fc.getAttributeNS(fc.namespaceURI,'fldCharType'),it=kid(r,'instrText')[0];
 if(ty=='begin')c={beg:r,ff:tag(fc,'ffData')[0],ins:'',res:[],st:1};else if(c&&it&&c.st==1)c.ins+=it.textContent;else if(c&&ty=='separate'){c.st=2;c.sep=r}else if(c&&ty=='end'){c.end=r;c.type=/FORMDROPDOWN/.test(c.ins)?'dd':/FORMTEXT/.test(c.ins)?'tx':'';out.push(c);c=null}else if(c&&c.st==2&&!fc)c.res.push(r)}return out};
const av=(x,n)=>x?x.getAttributeNS(x.namespaceURI,n):null,ddl=f=>f.ff&&tag(f.ff,'ddList')[0],ents=f=>ddl(f)?tag(ddl(f),'listEntry').map(x=>av(x,'val')):[];
const isPH=s=>tag(s,'showingPlcHdr').length>0,sdl=e=>tag(e,'sdt').find(s=>{const p=kid(s,'sdtPr')[0];return p&&(tag(p,'dropDownList').length||tag(p,'comboBox').length)});
const ct=e=>{let t;if(tag(e,'sdt').some(isPH)){const c=e.cloneNode(true);for(const s of tag(c,'sdt').filter(isPH))for(const y of tag(s,'t'))y.textContent='';t=tx(c)}else t=tx(e);
 if(!sq(t)){const f=fields(e).find(f=>f.type=='dd'),d=f&&ddl(f);if(d){const rs=kid(d,'result')[0]||kid(d,'default')[0];t=ents(f)[rs?+av(rs,'val'):0]||''}}return t};
const dd0=e=>{const f=fields(e).find(f=>f.type=='dd'),d=f&&ddl(f);return!!d&&!kid(d,'result')[0]&&!sq(tx(e))};
const tcs=e=>[...e.children].flatMap(c=>c.localName=='tc'?[c]:['sdt','sdtContent','ins'].includes(c.localName)?tcs(c):[]);
const pd=t=>{t=sq(t);let m=t.match(/^(\d{2,4})[.\/\-年](\d{1,2})[.\/\-月](\d{1,2})/);if(m)return{y:+m[1]<1911?+m[1]+1911:+m[1],m:+m[2],d:+m[3]};m=t.match(/^(\d{1,2})[.\/\-月](\d{1,2})/);return m?{y:0,m:+m[1],d:+m[2]}:null};
function scan(x){const L=[];let sets=null,last=null;const tb=e=>{while(e&&e.localName!='tbl')e=e.parentNode;return e};for(const tr of tag(x,'tr')){let g=num(kid(tr,'trPr')[0],'gridBefore');const c=tcs(tr).map(e=>{const pr=kid(e,'tcPr')[0],o={e,g,u:dd0(e),t:sq(ct(e)),vm:pr&&kid(pr,'vMerge')[0]};g+=num(pr,'gridSpan')||1;return o});
 const h=c.filter(o=>/^綜合表現/.test(o.t)&&o.t.length<14);if(h.length){sets=h.map(p=>{const b=c.filter(o=>o.g<p.g).reverse();return{p:p.g,i:b.find(o=>/項目/.test(o.t)&&o.t.length<10)?.g,d:b.find(o=>/^(年|日期|月|時間)/.test(o.t)&&o.t.length<10)?.g}});continue}
 const at=n=>c.find(o=>o.g==n);for(const s of sets||(c.length>2&&pd(c[0].t)?[{d:c[0].g,i:c[1].g,p:c[2].g}]:[])){const d=at(s.d),i=at(s.i),p=at(s.p);if(!d||!p)continue;let dt=pd(d.t);if(dt)last=dt;else if(d.vm&&d.vm.getAttributeNS(d.vm.namespaceURI,'val')!='restart'&&!d.t)dt=last;
 L.push({d,i,p,dt,si:sets&&sets.length>1?sets.indexOf(s):null,tb:tb(tr),it:i?(i.u&&!d.t?'':i.t):'',tx:p.t,full:p.t||tag(p.e,'drawing').length||tag(p.e,'pict').length})}}if(L.every(l=>l.si==null)){const t=[...new Set(L.map(l=>l.tb))];if(t.length==2)L.forEach(l=>l.si=t.indexOf(l.tb))}return L}
function put(L,c,k,text){const e=c.e,x=e.ownerDocument,W=e.namespaceURI,q=e.prefix?e.prefix+':':'',mk=n=>x.createElementNS(W,q+n),A=(el,n,v)=>el.setAttributeNS(W,q+n,v);if(!tag(e,'p')[0])return false;
 const one=text.trim().split(/\s*\n\s*/),wr=r=>{for(const y of[...r.childNodes])if(['t','br','tab','cr'].includes(y.localName))y.remove();one.forEach((l,i)=>{if(i)r.append(mk('br'));const t=mk('t');t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');t.textContent=l;r.append(t)})};
 for(const s of tag(e,'sdtPr'))for(const h of kid(s,'showingPlcHdr'))h.remove();
 let F=fields(e),dd=F.find(f=>f.type=='dd'),sd=sdl(e);
 if(!dd&&!sd&&k=='i'){const me=L.find(l=>l[k]===c),src=L.filter(l=>l[k]&&l[k]!==c).sort((a,b)=>(b.tb===me?.tb)-(a.tb===me?.tb)).map(l=>l[k].e).find(ce=>fields(ce).some(f=>f.type=='dd')||sdl(ce));
  if(src){const sp=tag(src,'p')[0],p=tag(e,'p')[0],pp=kid(p,'pPr')[0];tag(e,'p').slice(1).forEach(y=>y.remove());[...p.childNodes].forEach(y=>{if(y!==pp)y.remove()});
   for(const y of[...sp.childNodes])if(!['pPr','bookmarkStart','bookmarkEnd'].includes(y.localName))p.append(y.cloneNode(true));
   for(const n of tag(e,'name'))if(n.parentNode.localName=='ffData')n.remove();for(const i of tag(e,'id'))if(i.parentNode.localName=='sdtPr')A(i,'val',String(Math.floor(Math.random()*2e9)-1e9));
   F=fields(e);dd=F.find(f=>f.type=='dd');sd=sdl(e)}}
 if(dd&&ddl(dd)){const d=ddl(dd),es=ents(dd);let i=es.findIndex(v=>sq(v||'')==sq(one[0]));if(i<0&&es.length<25){const le=mk('listEntry');A(le,'val',one[0]);d.append(le);i=es.length}
  if(i>=0){let rs=kid(d,'result')[0];if(!rs){rs=mk('result');d.insertBefore(rs,d.firstChild)}A(rs,'val',String(i));if(dd.res.length){wr(dd.res[0]);dd.res.slice(1).forEach(y=>y.remove())}return true}}
 if(sd){const pr=kid(sd,'sdtPr')[0],dl=tag(pr,'dropDownList')[0]||tag(pr,'comboBox')[0];let li=kid(dl,'listItem').find(y=>sq(av(y,'displayText')||av(y,'value')||'')==sq(one[0]));
  if(!li){li=mk('listItem');A(li,'displayText',one[0]);A(li,'value',one[0]);dl.append(li)}A(dl,'lastValue',av(li,'value')||one[0]);
  const cn2=kid(sd,'sdtContent')[0];let rr=tag(cn2,'r')[0];if(!rr){rr=mk('r');(tag(cn2,'p')[0]||cn2).append(rr)}wr(rr);tag(cn2,'r').slice(1).forEach(y=>y.remove());
  const rp=kid(rr,'rPr')[0];if(rp)for(const b of kid(rp,'rStyle'))if(/Placeholder/i.test(av(b,'val')||''))b.remove();return true}
 const tf=F.find(f=>f.type=='tx');if(tf){if(tf.res.length){wr(tf.res[0]);tf.res.slice(1).forEach(y=>y.remove())}else{if(!tf.sep){const sr=mk('r'),fc=mk('fldChar');A(fc,'fldCharType','separate');sr.append(fc);tf.end.parentNode.insertBefore(sr,tf.end)}const rr=mk('r'),bp=kid(tf.beg,'rPr')[0];if(bp)rr.append(bp.cloneNode(true));wr(rr);tf.end.parentNode.insertBefore(rr,tf.end)}return true}
 const ps=tag(e,'p'),p=ps[0];
 const own=tag(e,'r').find(r=>kid(r,'rPr')[0]),near=L.filter(l=>l[k]&&l[k].t&&l[k]!=c).flatMap(l=>tag(l[k].e,'r')).find(r=>tx(r).trim()&&kid(r,'rPr')[0]),pp=kid(p,'pPr')[0],mark=pp&&kid(pp,'rPr')[0];
 let rp=own?kid(own,'rPr')[0]:near?kid(near,'rPr')[0]:mark;rp=rp&&rp.cloneNode(true);if(rp)for(const b of[...rp.children])if(['ins','del','moveFrom','moveTo','rPrChange'].includes(b.localName)||b.localName=='rStyle'&&/Placeholder/i.test(av(b,'val')||''))b.remove();
 ps.slice(1).forEach(y=>y.remove());[...p.childNodes].forEach(y=>{if(y!==pp)y.remove()});const r=mk('r');if(rp)r.append(rp);text.trim().split(/\s*\n\s*/).forEach((l,i)=>{if(i)r.append(mk('br'));const t=mk('t');t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');t.textContent=l;r.append(t)});p.append(r);return true}
let F=null,JZ;const lib=()=>JZ||=window.JSZip?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='jszip.min.js';s.onload=ok;s.onerror=()=>{JZ=null;no(new Error('lib'))};document.head.append(s)});

let FS=[],seq=0;
const cn=t=>t.normalize('NFKC').toUpperCase().replace(/[床號]/g,'').trim(),bed=n=>(n.normalize('NFKC').toUpperCase().match(/[A-Z0-9]+(?:-[A-Z0-9]+)*/)||[''])[0];
const byBed=b=>{const m=b?S.pts.filter(p=>cn(p.code)==b):[];return m.length==1?m[0].id:''};
const grp=L=>{const c=g=>L.filter(l=>S.sched[g].some(i=>IT[i]==l.it)).length;return c(1)>c(0)?1:0};
function plan(f,dup){const L=f.L,used=new Set,ld=L.reduce((a,l,i)=>l.dt?i:a,-1);return hist(f.id).reverse().map(({d,s,r})=>{const x=SI(s),sl=l=>l.si==null||l.si==x;const[y,m,dd]=d.split('-').map(Number),it=IT[r.item],k=f.id+d+s+r.text+it,c=L.map((l,i)=>({l,i})).filter(({l,i})=>!used.has(i)&&l.dt&&(!l.dt.y||l.dt.y==y)&&l.dt.m==m&&l.dt.d==dd);
 let h=c.find(({l})=>l.it==it&&sl(l))||c.find(({l})=>l.it==it)||c.find(({l})=>!l.it&&sl(l))||c.find(({l})=>sl(l))||c[0];const o={d,s,r,it,k,ok:true,on:r.done,n:[]};
 if(!h){const fr=(l,i)=>i>L.reduce((a,m,j)=>m.dt&&m.tb===l.tb?j:a,-1)&&!used.has(i)&&!l.d.t&&!l.dt&&!l.it&&!l.full;let i=L.findIndex((l,i)=>fr(l,i)&&sl(l));if(i<0)i=L.findIndex(fr);if(i<0)return{...o,ok:false,on:false,n:['表格裡找不到這一天，也沒有空白列']};h={l:L[i],i};o.nw=true;if(dup)o.on=false;o.n.push('表格沒有印這一天，會填在下一個空白列')}
 const l=h.l;o.i=h.i;if(l.tx&&l.tx==sq(r.text)){used.add(h.i);return{...o,ok:false,on:false,same:true}}
 if(l.it&&l.it!=it){o.on=false;o.n.push(`項目不同：表格印的是「${l.it}」`)}if(l.full){o.on=false;o.n.push(l.tx?`格子已有文字：「${l.tx}」，勾選會取代`:'格子裡有圖片，勾選會取代')}
 if(!r.done)o.n.push('這筆還是草稿');if(k in f.pick)o.on=f.pick[k];if(!o.nw||o.on)used.add(h.i);return o})}
const miss=()=>[...new Map(FS.filter(f=>!f.id&&f.bed&&!bad(f.bed,-1)&&!byBed(f.bed)).map(f=>[f.bed,f])).values()];
function word(){for(const f of FS)if(f.id&&!S.pts.some(p=>p.id==f.id))f.id='';$('wx').hidden=!FS.length;if(!FS.length)return;
 const m=miss();let n=0,fn=0;$('wb').hidden=!m.length;$('wb').textContent=`用檔名的床號新增 ${m.length} 位個案（${m.slice(0,4).map(f=>f.bed).join('、')}${m.length>4?'…':''}）`;
 $('wr').innerHTML=FS.map((f,i)=>{const dup=f.id&&FS.some(g=>g!=f&&g.id==f.id);f.plan=f.id?plan(f,dup):[];const on=f.plan.filter(o=>o.on).length,same=f.plan.filter(o=>o.same).length;n+=on;fn+=on?1:0;const p=S.pts.find(p=>p.id==f.id);
 return`<div class="f"><h3>${E(f.name)}</h3><p>${f.head?'檔案開頭：'+E(f.head):'檔案開頭沒有文字'}</p><div class="fa"><label>個案<select id="fs${i}" data-f="${i}"><option value="">請指定</option>${S.pts.map(p=>`<option value="${E(p.id)}" ${p.id==f.id?'selected':''}>${E(p.code)}</option>`).join('')}</select></label><button data-o="${i}" ${on?'':'disabled'}>只下載這份</button><button data-q="${i}" aria-label="移除 ${E(f.name)}">移除</button></div>
 ${!f.id?'<em>還沒有對應的個案，這份不會填寫。</em>':''}${p&&f.bed&&cn(p.code)!=f.bed?`<em>檔名的床號是 ${E(f.bed)}，和指定的 ${E(p.code)} 不同，請再確認。</em>`:''}${dup?'<em>另一個檔案也指定給同一位個案，請確認是否正確。</em>':''}
 <ul>${f.plan.map((o,j)=>o.same?'':`<li><label><input type="checkbox" id="wk${i}-${j}" data-f="${i}" data-i="${j}" ${o.on?'checked':''} ${o.ok?'':'disabled'}><div><b>${roc(o.d)} ${SL[o.s]}　${o.it}</b><span>${E(o.r.text)}</span>${o.n.length?`<em class="${o.ok?'':'k'}">${E(o.n.join('；'))}</em>`:''}</div></label></li>`).join('')}</ul>${same?`<em class="k">另有 ${same} 筆已經在表格裡。</em>`:''}${f.id&&!f.plan.length?'<em class="k">這位個案還沒有寫好的紀錄。</em>':''}</div>`}).join('');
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
$('wb').onclick=()=>{const u=snap(),m=miss(),t=Date.now();S.pts=S.pts.filter(p=>!(/^(p1|p2)$/.test(p.id)&&/^A0[12]$/.test(p.code)&&!Object.keys(S.rec).some(k=>k.endsWith('|'+p.id))));m.forEach((f,i)=>S.pts.push({id:'p'+t+i,code:f.bed,g:grp(f.L)}));FS.forEach(f=>{if(!f.id)f.id=byBed(f.bed)});if(!pt())cur=S.pts[0]?.id;save();all();toast(`已新增 ${m.length} 位個案`,u)};

const today=()=>iso(new Date()),addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)},addM=(s,n)=>{const d=D(s),y=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(y,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const evs=(id=cur)=>S.ev[id]||{},cev=()=>evs()[date]||{pr:[],go:[],done:false},last=(id,b)=>Object.keys(evs(id)).filter(d=>evs(id)[d].done&&(!b||d<b)).sort().pop();
const stat=id=>{const l=last(id),t=today();if(!l)return['尚未評估','w2',null,l];const d=addM(l,2);return d<t?['逾期','x',d,l]:d<=addD(t,14)?['即將到期','w2',d,l]:['未到期','',d,l]};
const need=id=>['尚未評估','逾期','即將到期'].includes(stat(id)[0]),txt=a=>a.pr.flatMap(p=>p.it.map(x=>x.t)).join(''),PR=()=>[...EVB.pr,...S.evp.map(c=>({c,l:[],cu:1}))],GO=()=>[...EVB.go,...S.evg.map(g=>({k:g.k,n:g.n,al:[],c:[],l:[],cu:1}))],GB=k=>GO().find(g=>g.k==k);
const sugg=a=>{const c=a.pr.map(p=>p.c),t=txt(a);return EVB.go.filter(g=>g.c.some(x=>c.includes(x))||g.x&&a.pr.length&&new RegExp(g.x).test(t)).map(g=>g.k)};
const dflt=(g,a)=>{const t=txt(a);return g.l.filter(p=>p.d||(p.x&&new RegExp(p.x).test(t)&&!(p.nx&&new RegExp(p.nx).test(t)))).map(p=>({s:p.t,t:p.t}))};
function emut(f){if(!pt())return toast('請先新增個案床號');const a=structuredClone(cev());a.done=false;f(a);a.pr=a.pr.filter(p=>p.it.length);S.ev[cur]||={};if(a.pr.length||a.go.length)S.ev[cur][date]=a;else delete S.ev[cur][date];if(!Object.keys(S.ev[cur]).length)delete S.ev[cur];save()}
function etop(){$('pts').innerHTML=S.pts.map(p=>{const d=evs(p.id)[date]?.done,s=stat(p.id);return`<button class="pt ${d?'ok':''}" data-p="${E(p.id)}" aria-pressed="${p.id==cur}">${E(p.code)}<i>${d?'完':s[0]=='未到期'?'':s[0]=='尚未評估'?'未評':s[0]}</i></button>`}).join('')+'<button id="ap">＋ 個案</button>';
 const n=S.pts.filter(p=>need(p.id)),x=n.filter(p=>stat(p.id)[0]=='逾期').length;$('prog').textContent=S.pts.length?(n.length?`需要評估 ${n.length} 位`+(x?`，其中逾期 ${x} 位`:''):'目前沒有需要評估的個案'):'還沒有個案，請先新增床號。'}
const chip=(t,on,d,extra='')=>`<button class="c l" ${d} aria-pressed="${on}">${E(t)}</button>${extra}`;
function ebank(){const a=cev(),sel=new Set(a.pr.flatMap(p=>p.it.map(x=>p.c+'|'+x.s))),gs=new Set(a.go.flatMap(g=>g.it.map(x=>g.k+'|'+x.s))),sg=sugg(a);
 const cus=(k,f)=>(S.evc[k]||[]).map((t,i)=>`<div class="sb">${f(t)}<button data-xc="${E(k)}" data-i="${i}" aria-label="刪除自訂句子">×</button></div>`).join('');
 $('eb1').innerHTML=PR().map(p=>`<div class="asp"><div class="gh"><h3 style="margin:0">${E(p.c)}</h3>${p.cu?`<button class="more" data-dp="${E(p.c)}">刪除這個類別</button>`:''}</div><div class="ch v">${p.l.map(t=>chip(t,sel.has(p.c+'|'+t),`data-c="${E(p.c)}" data-s="${E(t)}"`)).join('')}${cus('p:'+p.c,t=>chip(t,sel.has(p.c+'|'+t),`data-c="${E(p.c)}" data-s="${E(t)}"`))}</div></div>`).join('');
 $('eb2').innerHTML=GO().map(g=>{const on=a.go.some(x=>x.k==g.k);return`<div class="asp"><div class="gh"><button class="gt" data-g="${g.k}" aria-pressed="${on}">${on?'✓ ':''}${E(g.n)}</button>${g.cu?`<button class="more" data-dg="${g.k}">刪除這個目標</button>`:''}${sg.includes(g.k)?'<span class="tag">建議</span>':''}</div><div class="ch v">${g.l.map(p=>chip(p.t,gs.has(g.k+'|'+p.t),`data-g="${g.k}" data-s="${E(p.t)}"`)).join('')}${cus('g:'+g.k,t=>chip(t,gs.has(g.k+'|'+t),`data-g="${g.k}" data-s="${E(t)}"`))}</div></div>`}).join('');
 $('ecc').innerHTML='<optgroup label="個案問題的原因">'+PR().map(p=>`<option value="p:${E(p.c)}">${p.c}</option>`).join('')+'</optgroup><optgroup label="職能治療計畫">'+GO().map(g=>`<option value="g:${g.k}">${g.n}</option>`).join('')+'</optgroup>'}
const row=(i,j,t,n,k)=>`<div class="ei"><span class="n">${n>1?j+1+'.':''}</span><textarea id="et${k}${i}-${j}" data-k="${k}" data-i="${i}" data-j="${j}" rows="2" aria-label="第 ${j+1} 句">${E(t)}</textarea><div class="sb">${j?`<button data-up="${k}" data-i="${i}" data-j="${j}" aria-label="往上移">↑</button>`:''}<button data-rm="${k}" data-i="${i}" data-j="${j}" aria-label="移除這句">×</button></div></div>`;
function eed(){const a=cev(),p=pt();$('ewn').textContent=p?p.code:'尚未新增個案';$('ewd').textContent=p?'評估日 '+roc(date)+(a.done?'　已完成':a.pr.length||a.go.length?'　草稿':''):'';
 const s=p?stat(cur):null,l=p&&last(cur,date);$('est').innerHTML=!p?'':a.done?`下次應於 <b>${roc(addM(date,2))}</b> 前重新評估`:l?`上次評估 ${roc(l)}，應於 <span class="${addM(l,2)<date?'x':''}">${roc(addM(l,2))}</span> 前重新評估`:'這位個案還沒有完成過評估';
 $('eed').innerHTML=`<h3>${E(S.evh[0])}</h3>`+(a.pr.length?a.pr.map((q,i)=>`<div class="ec"><div class="eh"><b>${E(q.c)}</b>${i?`<button data-cu="p" data-i="${i}" aria-label="類別往上移">↑</button>`:''}</div>${q.it.map((x,j)=>row(i,j,x.t,q.it.length,'p')).join('')}</div>`).join(''):'<p class="em">點選左側的原因。</p>')
 +`<h3>${E(S.evh[1])}</h3>`+(a.go.length?a.go.map((g,i)=>`<div class="ec"><div class="eh"><input id="egn${i}" data-gn="${i}" value="${E(g.n)}" list="gal" aria-label="職能治療目標">${i?`<button data-cu="g" data-i="${i}" aria-label="目標往上移">↑</button>`:''}<button data-gx="${i}" aria-label="移除目標">×</button></div>${g.it.map((x,j)=>row(i,j,x.t,g.it.length,'g')).join('')||'<p class="em">還沒有計畫，請點選左側的計畫。</p>'}</div>`).join(''):'<p class="em">點選左側的目標。</p>');
 $('gal').innerHTML=GO().flatMap(g=>[g.n,...g.al]).map(n=>`<option value="${E(n)}">`).join('');emsg();
 const any=a.pr.length||a.go.length;for(const i of['edn','ecp','ec1','ec2','ex'])$(i).disabled=!any;$('ec1').disabled=!a.pr.length;$('ec2').disabled=!a.go.length;$('el').disabled=!p||!Object.keys(evs()).some(d=>d<date)}
function emsg(){const a=cev(),m=[],ks=a.go.map(g=>g.k);if(!a.pr.length&&!a.go.length)return $('emsg').textContent='';
 for(const g of a.go)if(!g.it.some(x=>x.t.trim()))m.push(`「${g.n}」還沒有計畫。`);
 for(const q of a.pr){const s=EVB.go.filter(g=>g.c.includes(q.c));if(s.length&&!s.some(g=>ks.includes(g.k)))m.push(`${q.c}還沒有對應的目標，可考慮「${s.map(g=>g.n).join('」或「')}」。`)}
 const set=x=>new Set([...x.pr.flatMap(p=>p.it.map(i=>i.t.trim())),...x.go.flatMap(g=>g.it.map(i=>i.t.trim()))]),me=set(a),jac=(x,y)=>{let n=0;x.forEach(v=>y.has(v)&&n++);return n/(x.size+y.size-n||1)};
 const l=last(cur,date);if(l&&me.size>2&&jac(me,set(evs()[l]))==1)m.push(`與上次評估（${roc(l)}）完全相同；若個案狀況有變化，請更新內容。`);
 const o=S.pts.filter(p=>p.id!=cur).map(p=>{const d=Object.keys(evs(p.id)).sort().pop();return d&&[p.code,jac(me,set(evs(p.id)[d]))]}).filter(x=>x&&x[1]>=.85&&me.size>2);if(o.length)m.push(`與 ${o.map(x=>x[0]).join('、')} 的評估幾乎相同，請確認內容符合這位個案。`);
 $('emsg').textContent=m.join('')}
function esch(){const t=[...S.pts].sort((a,b)=>(stat(a.id)[2]||'0').localeCompare(stat(b.id)[2]||'0'));
 $('etb').innerHTML=t.map(p=>{const s=stat(p.id);return`<tr><td>${E(p.code)}</td><td>${s[3]?roc(s[3]):'—'}</td><td>${s[2]?roc(s[2]):'—'}</td><td class="${s[1]}">${s[0]}</td><td><button data-go="${E(p.id)}">前往評估</button></td></tr>`}).join('')||'<tr><td colspan="5">還沒有個案。</td></tr>';
 const h=Object.entries(evs()).sort((a,b)=>b[0].localeCompare(a[0]));$('eht').textContent=(pt()?.code||'')+' 的歷次評估';
 $('ehb').innerHTML=h.map(([d,a])=>`<tr><td>${roc(d)}${a.done?'':'（草稿）'}</td><td>${E(a.pr.map(p=>p.c).join('、'))}</td><td>${E(a.go.map(g=>g.n).join('、'))}</td><td><button data-od="${d}">開啟</button> <button data-cd="${d}">複製</button></td></tr>`).join('');$('ehe').textContent=h.length?'':'這位個案還沒有評估。'}
const fin=t=>{t=t.trim();return t&&!/[。！？]$/.test(t)?t+'。':t};
function tb(h,rows){rows=rows.map(([a,b])=>[a,b.map(x=>fin(x.t)).filter(Boolean)]);const st='border:1px solid #000;padding:4px 6px;vertical-align:top';
 return[h.join('\t')+'\n'+rows.map(([a,b])=>a+'\t'+b.map((t,j)=>(b.length>1?j+1+'. ':'')+t).join(' ')).join('\n'),
 `<table style="border-collapse:collapse;font-family:標楷體;font-size:12pt"><tr>${h.map(x=>`<th style="${st};text-align:center">${x}</th>`).join('')}</tr>${rows.map(([a,b])=>`<tr><td style="${st}">${E(a)}</td><td style="${st}">${b.map((t,j)=>`<p style="margin:0${b.length>1?';margin-left:2em;text-indent:-2em':''}">${b.length>1?j+1+'.　':''}${E(t)}</p>`).join('')}</td></tr>`).join('')}</table>`]}
function ecopy(a,w){const p=tb(['問題','造成問題的原因'],a.pr.map(q=>[q.c,q.it])),g=tb(['職能治療目標','職能治療計畫'],a.go.map(x=>[x.n,x.it])),H=t=>`<p style="font-family:標楷體;font-size:12pt;font-weight:bold;margin:6pt 0">${E(t)}</p>`;
 if(w==1)return copy(...p);if(w==2)return copy(...g);copy(S.evh[0]+'\n'+p[0]+'\n\n'+S.evh[1]+'\n'+g[0],H(S.evh[0])+p[1]+H(S.evh[1])+g[1])}
$('alrn').onchange=e=>{S.auto=e.target.checked;save();toast(S.auto?'已開啟自動加入新句子':'已關閉自動加入新句子')};
function eall(){$('alrn').checked=S.auto!==false;ebank();eed();esch();$('eh0').value=S.evh[0];$('eh1').value=S.evh[1]}

const AWOK=(()=>{try{return'showDirectoryPicker'in window&&isSecureContext&&window.self===window.top}catch(e){return false}})();
const AW={dir:null,on:false,files:[],log:[],q:Promise.resolve(),saved:null,busy:false};
const idb=(m,v)=>new Promise(ok=>{try{const o=indexedDB.open('ot-note-fs',1);o.onupgradeneeded=()=>o.result.createObjectStore('h');o.onerror=()=>ok(null);o.onsuccess=()=>{try{const t=o.result.transaction('h',m=='get'?'readonly':'readwrite'),st=t.objectStore('h'),q=m=='get'?st.get('dir'):m=='put'?st.put(v,'dir'):st.delete('dir');q.onsuccess=()=>ok(q.result??null);q.onerror=()=>ok(null)}catch(e){ok(null)}}}catch(e){ok(null)}});
const hm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const wk=(id,o)=>id+'|'+o.d+'|'+o.s,code=id=>S.pts.find(p=>p.id==id)?.code||'';
function alog(t,cls,retry){AW.log.unshift({t:hm()+'',m:t,c:cls||'',r:retry||''});AW.log=AW.log.slice(0,30);awr()}
function awr(){const b=mode=='e'?$('awe'):$('aw');(mode=='e'?$('aw'):$('awe')).innerHTML='';if(!AWOK){b.innerHTML='<h3>自動寫入</h3><p class="em" style="margin:0">自動寫入需要在電腦上用 <b>Chrome 或 Edge</b> 直接開啟網站（例如 Vercel 網址）。這個畫面不支援，請先用下方的手動方式。</p>';return}
 const L=AW.log.length?'<ul class="al">'+AW.log.map((x,i)=>`<li class="${x.c}"><time>${x.t}</time>${E(x.m)}${x.r?` <button data-ar="${i}">重試</button>`:''}</li>`).join('')+'</ul>':'',kd=f=>[f.rec&&'活動紀錄',f.ev&&'評估表'].filter(Boolean).join('、');
 if(AW.on){const n=AW.files.filter(f=>f.id).length;b.innerHTML=`<h3><span class="on" aria-hidden="true"></span>自動寫入中</h3><p class="em" style="margin:0">資料夾「${E(AW.dir.name)}」，${n} 個檔案已對應到個案。${mode=='e'?'按「完成評估」後，會把這次評估寫進該個案<b>空白的</b>評估表；已寫好的舊評估表不會被改動。重新評估前，請先在資料夾放一份這位個案的新評估表（檔名開頭是床號）。':'按「完成，下一位」後，會把這位個案已完成的紀錄寫進他的活動紀錄檔。'}第一次修改某個檔案前，會先在「紀錄小幫手備份」資料夾留一份當天的備份。</p><div class="row"><button class="p" id="awall">${mode=='e'?'寫入 '+roc(date)+' 完成的評估':'立即寫入所有已完成的紀錄'}</button><button id="awre">重新讀取資料夾</button><button id="awoff">停止自動寫入</button></div>${L}`;return}
 if(AW.files.length){b.innerHTML=`<h3>確認每個檔案是哪位個案</h3><p class="em">資料夾「${E(AW.dir.name)}」。請核對檔名和檔案開頭的文字，確認後才會開始寫入。對應錯誤會把資料寫進別人的檔案。</p><div class="scroll"><table><thead><tr><th>檔案</th><th>類型</th><th>檔案開頭</th><th>個案</th></tr></thead><tbody>${AW.files.map((f,i)=>`<tr><td>${E(f.name)}</td><td>${f.ok?kd(f):''}</td><td>${f.ok?E(f.head||'（沒有文字）'):'<span class="x">找不到紀錄表或評估表，不會寫入</span>'}</td><td>${f.ok?`<select id="awf${i}" data-af="${i}" aria-label="${E(f.name)} 的個案"><option value="">不寫入</option>${S.pts.map(p=>`<option value="${E(p.id)}" ${p.id==f.id?'selected':''}>${E(p.code)}</option>`).join('')}</select>${adup(f)?'<div class="x">另一個活動紀錄檔也指定給這位個案</div>':''}${nev(f)>1?`<div class="em">這位個案有 ${nev(f)} 份評估表，寫入時會選空白的那一份</div>`:''}${f.id&&f.bed&&cn(code(f.id))!=f.bed?'<div class="x">和檔名的床號不同</div>':''}`:''}</td></tr>`).join('')}</tbody></table></div><div class="row"><button class="p" id="awgo" ${AW.files.some(adup)||!AW.files.some(f=>f.id)?'disabled':''}>確認，開始自動寫入</button><button id="awoff">取消</button></div>${L}`;return}
 b.innerHTML=`<h3>自動寫入 Word 檔（建議）</h3><p class="em">選一次放 Word 檔的資料夾，活動紀錄和評估表可以放在一起。之後每日紀錄按「完成，下一位」、個案評估按「完成評估」，就會直接寫進該個案的檔案。寫入前請先在 Word 關閉那個檔案。</p><div class="row"><button class="p" id="awpick">選擇 Word 檔所在的資料夾</button>${AW.saved?`<button id="awback">繼續使用資料夾「${E(AW.saved.name)}」</button>`:''}</div>${L}`}
const adup=f=>f.id&&f.rec&&AW.files.some(g=>g!==f&&g.id==f.id&&g.rec),nev=f=>f.id&&f.ev?AW.files.filter(g=>g.id==f.id&&g.ev).length:0;
const evT=x=>{let p=null,g=null;for(const t of tag(x,'tbl')){const tr=kid(t,'tr')[0];if(!tr)continue;const h=tcs(tr).map(c=>sq(ct(c)));if(h.includes('問題')&&h.some(v=>/造成問題的原因/.test(v)))p=t;if(h.some(v=>/職能治療目標/.test(v))&&h.some(v=>/職能治療計[畫劃]/.test(v)))g=t}return{p,g}};
async function peek(file){const z=await JSZip.loadAsync(await file.arrayBuffer()),x=new DOMParser().parseFromString(await z.file('word/document.xml').async('string'),'application/xml');if(tag(x,'parsererror').length)throw 0;const T=evT(x);
 let hd='';for(const n of Object.keys(z.files).filter(n=>/^word\/header\d*\.xml$/.test(n)))hd+=tx(new DOMParser().parseFromString(await z.file(n).async('string'),'application/xml'))+' ';for(const c of tag(x,'body')[0].children){if(c.localName=='tbl')break;hd+=tx(c)+' '}
 const b=bed(file.name.replace(/\.docx$/i,''));return{rec:scan(x).length>0,ev:!!(T.p||T.g),id:byBed(b),bed:b,head:hd.replace(/\s+/g,' ').trim().slice(0,80)}}
function fillT(t,rows){const x=t.ownerDocument,W=t.namespaceURI,q=t.prefix?t.prefix+':':'',mk=n=>x.createElementNS(W,q+n),A=(el,n,v)=>el.setAttributeNS(W,q+n,v),ind=()=>{const i=mk('ind');A(i,'left','480');A(i,'hanging','480');return i};
 const trs=kid(t,'tr'),hd=trs[0],body=trs.slice(1),src=body.find(r=>sq(tx(r)))||body[0],tpl=(src||hd).cloneNode(true);for(const v of tag(tpl,'vMerge'))v.remove();if(!src){for(const v of[...tag(tpl,'tblHeader'),...tag(tpl,'shd'),...tag(tpl,'b')])v.remove()}
 const rpOf=c=>{const r=tag(c,'r').find(r=>kid(r,'rPr')[0]&&tx(r).trim())||tag(c,'r').find(r=>kid(r,'rPr')[0]);if(r)return kid(r,'rPr')[0];const pp=tag(c,'pPr')[0];return pp&&kid(pp,'rPr')[0]};
 const cw=(c,ls,num)=>{const p0=tag(c,'p')[0],pp=p0&&kid(p0,'pPr')[0],rp=rpOf(c),hn=pp&&tag(pp,'numPr').length,many=num&&ls.length>1;for(const y of[...c.children])if(y.localName!='tcPr')y.remove();
  (ls.length?ls:['']).forEach((l,j)=>{const p=mk('p'),pr=pp?pp.cloneNode(true):mk('pPr');if(many&&!hn&&!kid(pr,'ind')[0])pr.append(ind());if(pr.childNodes.length)p.append(pr);
   if(l){const r=mk('r');if(rp){const rc=rp.cloneNode(true);for(const b of[...rc.children])if(['ins','del','rPrChange'].includes(b.localName))b.remove();r.append(rc)}const t2=mk('t');t2.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');t2.textContent=(many&&!hn?(j+1)+'.　':'')+l;r.append(t2);p.append(r)}c.append(p)})};
 body.forEach(r=>r.remove());const an=hd.nextSibling;for(const[a,its]of rows){const r=tpl.cloneNode(true),cs=tcs(r);if(cs.length<2)return false;cw(cs[0],[a],false);cw(cs[1],its,true);cs.slice(2).forEach(c=>cw(c,[],false));t.insertBefore(r,an)}return true}
const esig=T=>[T.p,T.g].filter(Boolean).map(t=>kid(t,'tr').slice(1).map(r=>sq(tx(r))).join('')).join('|');
async function evBuild(buf,a,k,force){const z=await JSZip.loadAsync(buf),path='word/document.xml',x=new DOMParser().parseFromString(await z.file(path).async('string'),'application/xml');if(tag(x,'parsererror').length)throw 0;const T=evT(x);if(!T.p&&!T.g)return{err:'找不到「問題｜造成問題的原因」或「職能治療目標｜職能治療計畫」表格'};
 const old=esig(T),empty=!old.replace(/\|/g,''),upd=!empty&&S.wl[k]===old;if(!empty&&!upd&&!force)return{err:'評估表已有其他內容，沒有覆蓋',busy:true};
 if(T.p&&!fillT(T.p,a.pr.map(q=>[q.c,q.it.map(i=>fin(i.t)).filter(Boolean)])))throw 0;if(T.g&&!fillT(T.g,a.go.map(g=>[g.n,g.it.map(i=>fin(i.t)).filter(Boolean)])))throw 0;
 z.file(path,'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+zfix(x));return{blob:await z.generateAsync({type:'blob',compression:'DEFLATE'}),sig:esig(evT(x)),upd:!empty,miss:[!T.p&&'個案問題',!T.g&&'復健目標與計劃'].filter(Boolean)}}
async function scanDir(dir){AW.dir=dir;AW.on=false;AW.files=[];alog('正在讀取資料夾…');try{await lib()}catch(e){AW.log.shift();return alog('讀取 Word 需要的元件載入失敗，請重新整理頁面再試。','x')}
 const out=[];for await(const[n,h]of dir.entries()){if(h.kind!='file'||!/\.docx$/i.test(n)||/^~\$/.test(n))continue;try{const f=await peek(await h.getFile());out.push(f.rec||f.ev?{name:n,...f,ok:true}:{name:n,ok:false})}catch(e){out.push({name:n,ok:false})}}
 AW.log.shift();out.sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'));AW.files=out;if(!out.length)alog('這個資料夾裡沒有 .docx 檔。','x');awr()}
async function perm(h){try{if(await h.queryPermission?.({mode:'readwrite'})=='granted')return true;return await h.requestPermission?.({mode:'readwrite'})=='granted'}catch(e){return false}}
async function backup(fh,file){const d=await AW.dir.getDirectoryHandle('紀錄小幫手備份',{create:true}),n=file.name.replace(/\.docx$/i,'')+'_'+today().replaceAll('-','')+'.docx';try{await d.getFileHandle(n);return}catch(e){}const b=await d.getFileHandle(n,{create:true}),w=await b.createWritable();await w.write(file);await w.close()}
async function aw1(e){const c=code(e.id);let got=0;try{const fh=await AW.dir.getFileHandle(e.name),file=await fh.getFile();got=1;const f=await read(file);if(!f)return alog(`${c}：${e.name} 找不到紀錄表格，沒有寫入。`,'x');f.id=e.id;f.plan=plan(f,false);
 for(const o of f.plan){const l=f.L[o.i],w=S.wl[wk(f.id,o)];if(!o.on&&o.ok&&!o.same&&o.r.done&&l&&l.tx&&w&&sq(w)==l.tx&&(!l.it||l.it==o.it)){o.on=true;o.rep=1}}
 const todo=f.plan.filter(o=>o.on),man=f.plan.filter(o=>!o.on&&!o.same&&o.r.done);
 if(todo.length){await backup(fh,file);const blob=await fill(f),w=await fh.createWritable();await w.write(blob);await w.close();todo.forEach(o=>S.wl[wk(f.id,o)]=o.r.text);save()}
 const t=todo.map(o=>roc(o.d).slice(4)+SL[o.s]+(o.rep?'（更新）':'')).join('、');
 alog(`${c}：${todo.length?'已寫入 '+t:'沒有新的紀錄要寫入'}${man.length?`；${man.length} 筆需要手動處理（${man.map(o=>roc(o.d).slice(4)+SL[o.s]+'：'+(o.n.join('；').replace(/，勾選會取代/g,'')||'找不到位置')).join('／')}），請用下方手動方式處理`:''}`,man.length?'x':'')}
 catch(x){const lock=x&&/NoModificationAllowed|InvalidState|NotReadable/.test(x.name);alog(`${c}：${lock?'檔案可能正在 Word 中開啟，請先關閉再按重試':!got?'找不到 '+e.name+'，檔案可能被移動或改名，請重新讀取資料夾':'寫入失敗，沒有變更檔案'}。`,'x',e.name)}}
const awq=e=>{AW.q=AW.q.then(()=>aw1(e))};
function awAfter(id){if(!AW.on)return;const e=AW.files.filter(f=>f.id==id&&f.rec);if(!e.length)return alog(`${code(id)}：資料夾裡沒有這位個案的活動紀錄檔，沒有寫入。`,'x');e.forEach(awq)}
async function ae1(e,id,d){const c=code(id),a=evs(id)[d];if(!a?.done)return;let got=0;try{const fh=await AW.dir.getFileHandle(e.name),file=await fh.getFile();got=1;const k='ev|'+id+'|'+d,o=await evBuild(await file.arrayBuffer(),a,k);
 if(o.err)return alog(`${c}：${e.name} ${o.err}。${o.busy?'重新評估時請準備一份空白的評估表，或改用下方手動方式。':''}`,'x');
 await backup(fh,file);const w=await fh.createWritable();await w.write(o.blob);await w.close();S.wl[k]=o.sig;save();alog(`${c}：已寫入 ${roc(d)} 的評估${o.upd?'（更新）':''}${o.miss.length?`；檔案裡沒有「${o.miss.join('」「')}」表，這部分沒有寫入`:''}。`,o.miss.length?'x':'')}
 catch(x){const lock=x&&/NoModificationAllowed|InvalidState|NotReadable/.test(x.name);alog(`${c}：${lock?'檔案可能正在 Word 中開啟，請先關閉再按重試':!got?'找不到 '+e.name+'，請重新讀取資料夾':'寫入評估失敗，沒有變更檔案'}。`,'x',['ev',e.name,id,d].join('\n'))}}
function evAfter(id,d){if(!AW.on)return;AW.q=AW.q.then(()=>aeg(id,d))}
async function aeg(id,d){const c=code(id),a=evs(id)[d];if(!a?.done)return;const k='ev|'+id+'|'+d,R=['evg',id,d].join('\n'),names=new Set(AW.files.filter(f=>f.id==id&&f.ev).map(f=>f.name)),skip=new Set(AW.files.filter(f=>f.id?f.id!=id:f.ok).map(f=>f.name));
 try{for await(const[n,h]of AW.dir.entries())if(h.kind=='file'&&/\.docx$/i.test(n)&&!/^~\$/.test(n)&&!skip.has(n)&&byBed(bed(n.replace(/\.docx$/i,'')))==id)names.add(n)}catch(x){}
 const info=[];for(const n of names){try{const fh=await AW.dir.getFileHandle(n),file=await fh.getFile(),o=await evBuild(await file.arrayBuffer(),a,k);info.push({n,fh,file,o})}catch(x){}}
 const ok=info.filter(i=>!i.o.err),t=ok.find(i=>i.o.upd)||ok.sort((x,y)=>y.file.lastModified-x.file.lastModified)[0];
 const nb=info.filter(i=>i.o.busy).length;if(!t)return alog(nb?`${c}：沒有空白的評估表可以寫入（${nb>1?nb+' 份都已有內容':'現有的評估表已有內容'}）。請在資料夾放一份這位個案的新評估表，檔名開頭是床號 ${c}，再按重試。`:`${c}：資料夾裡沒有這位個案的評估表。請放一份檔名開頭是床號 ${c} 的評估表，再按重試。`,'x',R);
 try{await backup(t.fh,t.file);const w=await t.fh.createWritable();await w.write(t.o.blob);await w.close();S.wl[k]=t.o.sig;save();
  alog(`${c}：已把 ${roc(d)} 的評估寫入 ${t.n}${t.o.upd?'（更新）':''}${!t.o.upd&&ok.length>1?`；有 ${ok.length} 份空白評估表，寫入了最新的一份`:''}${t.o.miss.length?`；檔案裡沒有「${t.o.miss.join('」「')}」表，這部分沒有寫入`:''}。`,t.o.miss.length||(!t.o.upd&&ok.length>1)?'x':'')}
 catch(x){const lock=x&&/NoModificationAllowed|InvalidState|NotReadable/.test(x.name);alog(`${c}：${lock?t.n+' 可能正在 Word 中開啟，請先關閉再按重試':'寫入評估失敗，沒有變更檔案'}。`,'x',R)}}
async function sv(n,b){const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
const awClick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id=='awpick'){let d;try{d=await showDirectoryPicker({id:'ot-notes',mode:'readwrite'})}catch(x){return}if(!await perm(d))return alog('沒有取得寫入權限，請再選一次並允許編輯。','x');AW.saved=d;idb('put',d);scanDir(d)}
 else if(b.id=='awback'){if(!await perm(AW.saved))return alog('沒有取得寫入權限。','x');scanDir(AW.saved)}
 else if(b.id=='awgo'){AW.on=true;alog('開始自動寫入。');}
 else if(b.id=='awoff'){AW.on=false;AW.files=[];AW.log=[];awr()}
 else if(b.id=='awre')scanDir(AW.dir);
 else if(b.id=='awall'){if(mode=='e')S.pts.forEach(p=>{if(evs(p.id)[date]?.done)evAfter(p.id,date)});else AW.files.filter(f=>f.id&&f.rec).forEach(awq)}
 else if(b.dataset.ar){const n=AW.log[b.dataset.ar].r.split('\n');if(n[0]=='evg')evAfter(n[1],n[2]);else if(n[0]=='ev'){const f=AW.files.find(x=>x.name==n[1]);if(f)AW.q=AW.q.then(()=>ae1(f,n[2],n[3]))}else{const f=AW.files.find(x=>x.name==n[0]);if(f)awq(f)}}};
$('aw').onclick=$('awe').onclick=awClick;
$('aw').onchange=$('awe').onchange=e=>{const i=e.target.dataset.af;if(i!=null){AW.files[i].id=e.target.value;awr();$('awf'+i)?.focus()}};
let EF=null;
async function ewRun(force){const f=EF,a=cev(),p=pt();$('ewf').hidden=true;if(!f||!p)return;if(!a.pr.length&&!a.go.length){$('ewm').textContent='這位個案在 '+roc(date)+' 還沒有評估內容。';return}
 try{await lib()}catch(e){$('ewm').textContent='讀取 Word 需要的元件載入失敗，請重新整理頁面再試。';return}
 try{const o=await evBuild(await f.arrayBuffer(),a,'ev|'+cur+'|'+date,force);if(o.err){$('ewm').textContent=`${f.name}：${o.err}。`+(o.busy?'確定要用這次的評估取代嗎？':'');$('ewf').hidden=!o.busy;return}
  const b=bed(f.name.replace(/\.docx$/i,''));await sv(f.name.replace(/(_已填)*\.docx$/i,'')+'_已填.docx',o.blob);$('ewm').textContent=`已填好 ${p.code} ${roc(date)} 的評估${b&&cn(p.code)!=b?`。注意：檔名的床號是 ${b}，目前個案是 ${p.code}`:''}${o.miss.length?`。檔案裡沒有「${o.miss.join('」「')}」表`:''}。請打開檔案核對。`}
 catch(e){$('ewm').textContent=e?.code=='nodl'?'這個畫面不能下載檔案。':e?.code=='declined'?'已取消下載。':'填寫時發生問題，沒有產生檔案。請確認是 .docx，且沒有設定密碼。'}}
$('ewi').onchange=e=>{EF=e.target.files[0]||null;e.target.value='';ewRun(false)};$('ewf').onclick=()=>ewRun(true);
if(AWOK)idb('get').then(h=>{if(h){AW.saved=h;awr()}});
let IM=[];
const kz=t=>t.replace(/[\s，,。、；;：:．.！!？?「」]/g,'');
const nz=t=>{t=t.replace(/\s+/g,' ').trim().replace(/^\d+\s*[.．、)）]?\s*/,'').replace(/([\u3400-\u9fff])\s*,\s*/g,'$1，').replace(/,\s*([\u3400-\u9fff])/g,'，$1').trim();const inc=/[，,、；;]$/.test(t);t=t.replace(/[，,、；;\s]+$/,'');if(t&&!/[。！？]$/.test(t))t+='。';return{t,inc}};
function parseText(s){const out=[];let sec='p',cur=null;const isN=x=>/^\d+\s*[.．、)）]?(\s|$)/.test(x)||/^\d+\s*[.．、)）]\S/.test(x);
 for(const ln0 of s.split(/\r?\n/)){const ln=ln0.replace(/\u00a0/g,' '),raw=ln.trim();if(!raw)continue;
  if(/個案問題/.test(raw)&&raw.length<12||/^問題\s+造成問題的原因/.test(raw)){sec='p';cur=null;continue}
  if(/復健目標與計[畫劃]/.test(raw)&&raw.length<14||/^職能治療目標\s+職能治療計[畫劃]/.test(raw)){sec='g';cur=null;continue}
  if(/^(問題|造成問題的原因|職能治療目標|職能治療計[畫劃])$/.test(raw))continue;
  const ps=ln.split('\t').map(x=>x.trim()).filter(Boolean),nm=x=>!isN(x)&&x.length<=20&&!/[。，,；;]/.test(x)&&(sec=='g'||/障礙$/.test(x)||!cur);let name=null,rest=raw;
  if(ps.length>1&&nm(ps[0])){name=ps[0];rest=ps.slice(1).join(' ')}else if(nm(raw)){name=raw;rest=''}
  if(name){cur={type:sec,name,items:[]};out.push(cur)}
  if(rest){if(!cur){cur={type:sec,name:'',items:[]};out.push(cur)}const n=nz(rest);if(n.t.length>1)cur.items.push(n)}}
 return out}
function parseDoc(x){const out=[];for(const t of tag(x,'tbl')){const rows=kid(t,'tr'),h=rows[0]?tcs(rows[0]).map(c=>sq(ct(c))):[],ty=h.includes('問題')&&h.some(v=>/造成問題的原因/.test(v))?'p':h.some(v=>/職能治療目標/.test(v))&&h.some(v=>/職能治療計[畫劃]/.test(v))?'g':'';if(!ty)continue;
  for(const r of rows.slice(1)){const cs=tcs(r);if(cs.length<2)continue;const name=tx(cs[0]).trim(),items=tag(cs[1],'p').map(p=>nz(tx(p))).filter(n=>n.t.length>1);if(name||items.length)out.push({type:ty,name,items})}}
 if(out.length)return out;const L=[];for(const b of tag(x,'body')[0].children){if(b.localName=='p')L.push(tx(b));if(b.localName=='tbl')for(const r of kid(b,'tr'))L.push(tcs(r).map(c=>tag(c,'p').map(tx).join('\n')).join('\t'))}return parseText(L.join('\n'))}
const imKey=g=>g.map.startsWith('+')?g.map.slice(1):g.map,have=k=>{const[a,b]=[k[0],k.slice(2)];return[...(a=='p'?(PR().find(p=>p.c==b)?.l||[]):(GB(b)?.l||[]).map(p=>p.t)),...(S.evc[k]||[])]};
function imMap(g){const n=g.name;if(g.type=='p'){const m=PR().find(p=>p.c==n);return m?'p:'+m.c:n?'+p:'+n:''}const m=GO().find(x=>x.n==n||x.al.includes(n));return m?'g:'+m.k:n?'+g:'+n:''}
function imStat(g){const k=g.map&&!g.map.startsWith('+')?g.map:null,ex=k?have(k):[],all=[...PR().flatMap(p=>[...p.l,...(S.evc['p:'+p.c]||[])]),...GO().flatMap(x=>[...x.l.map(p=>p.t),...(S.evc['g:'+x.k]||[])])];
 g.items.forEach(it=>{const z=kz(it.t);it.st=ex.some(e=>kz(e)==z)?'dup':it.inc?'inc':all.some(e=>sim(e,it.t)>=.85)?'near':'new';if(it.on==null)it.on=it.st=='new'})}
function imr(){$('eiab').hidden=!IM.length;if(!IM.length){$('eir').innerHTML='';return}IM.forEach(imStat);let n=0;
 $('eir').innerHTML=IM.map((g,i)=>{const opts=g.type=='p'?PR().map(p=>[`p:${p.c}`,p.c]):GO().map(x=>[`g:${x.k}`,x.n]);if(g.name&&!opts.some(o=>o[1]==g.name))opts.push([`+${g.type}:${g.name}`,`新增${g.type=='p'?'問題類別':'目標'}「${g.name}」`]);opts.push(['','不匯入']);
  return`<div class="imh"><b>${g.type=='p'?'問題':'目標'}：${E(g.name||'（沒有名稱）')}</b><select id="imm${i}" data-im="${i}" aria-label="${E(g.name)} 要加到哪裡">${opts.map(([v,t])=>`<option value="${E(v)}" ${v==g.map?'selected':''}>${v&&!v.startsWith('+')?'加到：':''}${E(t)}</option>`).join('')}</select></div>`+g.items.map((it,j)=>{const ok=g.map&&it.st!='dup';if(ok&&it.on)n++;return`<div class="imr"><input type="checkbox" id="imc${i}-${j}" data-ic="${i}-${j}" ${ok&&it.on?'checked':''} ${ok?'':'disabled'} aria-label="加入這句"><div><input type="text" id="imt${i}-${j}" data-it="${i}-${j}" value="${E(it.t)}" aria-label="句子內容"><em class="${it.st=='inc'||it.st=='near'?'w':''}">${{dup:'句庫已經有這句，會略過',inc:'句子好像沒寫完，請修改後再勾選',near:'和句庫裡的句子很像，需要的話再勾選',new:'新的句子'}[it.st]}</em></div></div>`}).join('')}).join('');
 $('eia').textContent=`加入勾選的 ${n} 句`;$('eia').disabled=!n}
function imLoad(groups,src){groups=groups.filter(g=>g.items.length);if(!groups.length){$('eim2').textContent=`${src}裡找不到「問題」或「目標」的內容。請確認有包含「參、個案問題」或「復健目標與計劃」的表格內容。`;return}
 IM=groups.map(g=>({...g,map:imMap(g),items:g.items.map(it=>({...it,on:null}))}));imr();const c=IM.reduce((a,g)=>a+g.items.filter(it=>it.st=='new').length,0);$('eim2').textContent=`找到 ${IM.length} 組、${IM.reduce((a,g)=>a+g.items.length,0)} 句，其中 ${c} 句是新的。請檢查後按下方按鈕加入。`}
$('eip').onclick=()=>{const t=$('eit').value;if(!t.trim())return $('eim2').textContent='請先貼上內容。';imLoad(parseText(t),'貼上的內容')};
$('eif').onchange=async e=>{const fs=[...e.target.files];e.target.value='';if(!fs.length)return;let all=[];$('eim2').textContent='正在讀取…';
 for(const f of fs){try{if(/\.txt$/i.test(f.name))all=all.concat(parseText(await f.text()));else if(/\.docx$/i.test(f.name)){await lib();const z=await JSZip.loadAsync(await f.arrayBuffer()),x=new DOMParser().parseFromString(await z.file('word/document.xml').async('string'),'application/xml');if(tag(x,'parsererror').length)throw 0;all=all.concat(parseDoc(x))}else{$('eim2').textContent=f.name+' 不是 .docx 或 .txt 檔。';return}}catch(x){$('eim2').textContent=`無法讀取 ${f.name}，請確認是 .docx 或 .txt，且沒有設定密碼。`;return}}
 const m=new Map;for(const g of all){const k=g.type+'|'+g.name;if(!m.has(k))m.set(k,{type:g.type,name:g.name,items:[]});const t=m.get(k);for(const it of g.items)if(!t.items.some(y=>kz(y.t)==kz(it.t)))t.items.push(it)}imLoad([...m.values()],'檔案')};
$('eir').onchange=e=>{const d=e.target.dataset;if(d.im!=null){IM[d.im].map=e.target.value;IM[d.im].items.forEach(it=>it.on=null)}else if(d.ic){const[i,j]=d.ic.split('-');IM[i].items[j].on=e.target.checked}else return;const id=e.target.id;imr();$(id)?.focus()};
$('eir').oninput=e=>{const d=e.target.dataset;if(!d.it)return;const[i,j]=d.it.split('-'),it=IM[i].items[j],n=nz(e.target.value);it.t=n.t||e.target.value;it.inc=false;const z=kz(it.t),ex=IM[i].map&&!IM[i].map.startsWith('+')?have(IM[i].map):[];it.st=ex.some(x=>kz(x)==z)?'dup':'new';const c=$('imc'+i+'-'+j);c.disabled=it.st=='dup'||!IM[i].map;if(!c.disabled&&!it.on){it.on=true;c.checked=true}let n2=0;IM.forEach(g=>g.map&&g.items.forEach(x=>{if(x.on&&x.st!='dup')n2++}));$('eia').textContent=`加入勾選的 ${n2} 句`;$('eia').disabled=!n2};
$('eia').onclick=()=>{const u=snap();let n=0;IM.forEach((g,i)=>{if(!g.map)return;let k=g.map;const pick=g.items.filter(it=>it.on&&it.st!='dup'&&it.t.trim());if(!pick.length)return;
  if(k.startsWith('+p:')){const c=k.slice(3);if(!S.evp.includes(c)&&!EVB.pr.some(p=>p.c==c))S.evp.push(c);k='p:'+c}else if(k.startsWith('+g:')){const nm=k.slice(3),ex=GO().find(x=>x.n==nm);if(ex)k='g:'+ex.k;else{const gk='c'+Date.now()+i;S.evg.push({k:gk,n:nm});k='g:'+gk}}
  const ex=have(k);S.evc[k]||=[];for(const it of pick){const t=nz(it.t).t;if(!ex.some(e=>kz(e)==kz(t))&&!S.evc[k].some(e=>kz(e)==kz(t))){S.evc[k].push(t);n++}}if(!S.evc[k].length)delete S.evc[k]});
 save();IM=[];$('eit').value='';$('eim2').textContent=`已加入 ${n} 句，可以在上方點選使用。`;imr();eall();toast(`已加入 ${n} 句`,u)};
$('eic').onclick=()=>{IM=[];$('eim2').textContent='';imr()};
const kn=t=>t.replace(/[\s，,。、；;：:．.！!？?「」()（）]/g,'');
function learnDay(text){if(S.auto===false||!text)return[];const known=[...Object.values(P).flatMap(g=>Object.values(g).flat()),...S.cust].map(clean).filter(x=>x.length>1).sort((a,b)=>b.length-a.length),kk=known.map(kn);let t=text;for(const c of known)t=t.split(c).join('｜');
 const out=[];for(let c of t.split(/[｜，,。；;！!？?\n]/)){c=c.trim().replace(/^(個案|但|且|並|而)+/,'').trim();const z=kn(c);if(z.length<4||z.length>60||!/[\u3400-\u9fff]/.test(z))continue;if(kk.some(k=>k.includes(z))||out.some(o=>kn(o)==z))continue;out.push(c)}
 out.forEach(c=>{if(!S.cust.includes(c))S.cust.push(c)});if(out.length)save();return out}
function learnEv(a){if(S.auto===false)return[];const out=[];const add=(k,its)=>{const ex=have(k);for(const it of its){const t=nz(it.t||'').t,z=kn(t);if(z.length<4||ex.some(e=>kn(e)==z))continue;(S.evc[k]||=[]).push(t);ex.push(t);out.push([k,t])}};
 for(const q of a.pr)if(PR().some(p=>p.c==q.c))add('p:'+q.c,q.it);for(const g of a.go)if(GB(g.k))add('g:'+g.k,g.it);if(out.length)save();return out}
function setMode(m){mode=m;$('vday').hidden=m!='d';$('veval').hidden=m!='e';$('m1').setAttribute('aria-pressed',m=='d');$('m2').setAttribute('aria-pressed',m=='e');document.querySelector('h1').textContent=m=='e'?'個案評估':'活動紀錄';try{localStorage.setItem(K+'m',m)}catch(e){}all()}
const all=()=>{top();bank();out();list();set();word();eall();awr()},lite=k=>{top();out(k);list();word()};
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
$('done').onclick=()=>{if(get().item==null)return toast('請先選擇訓練項目');mut(r=>r.done=true);awAfter(cur);const LN=learnDay(get().text),tl=LN.length?`。新說法已加入選項：${LN.join('、').slice(0,40)}${LN.join('、').length>40?'…':''}`:'',ul=LN.length?()=>{S.cust=S.cust.filter(x=>!LN.includes(x));save();all()}:null;const i=S.pts.findIndex(p=>p.id==cur),n=[...S.pts.slice(i+1),...S.pts.slice(0,i)].find(p=>!get(p.id).done);if(n){cur=n.id;toast('已完成，換下一位 '+n.code+tl,ul,'不要加入')}else toast(SL[slot]+'的個案都寫完了'+(slot=='am'?'，下午記得切到「下午」':'')+tl,ul,'不要加入');$('q').value='';all()};
$('copy').onclick=()=>copy(get().text);
$('clr').onclick=()=>{const u=snap();delete S.rec[key()];save();all();toast('已清空這筆紀錄',u)};
$('lseg').onclick=e=>{const f=e.target.dataset.lf;if(f){lf=f;list()}};
$('vd').onclick=()=>{view='d';list()};$('vp').onclick=()=>{view='p';list()};
$('tb').onclick=e=>{const d=e.target.dataset,l=rows();if(d.c)copy(l[d.c].r.text);if(d.e){const x=l[d.e];cur=x.id;date=x.d;slot=x.s;all();$('pts').scrollIntoView()}};
$('ca').onclick=()=>{const l=[...rows()].sort((a,b)=>a.d.localeCompare(b.d)||a.s.localeCompare(b.s)),dy=view=='d',one=lf!='all',hd=['年',...(one?[]:['時段']),...(dy?['個案']:[]),'項目','綜合表現','治療師簽章'],b=l.map(x=>[roc(x.d),...(one?[]:[SL[x.s]]),...(dy?[S.pts.find(p=>p.id==x.id).code]:[]),IT[x.r.item],x.r.text,'']);
 copy([hd,...b].map(r=>r.map(c=>c.replace(/\s*\n\s*/g,' ')).join('\t')).join('\n'),`<table border="1" style="border-collapse:collapse;font-family:標楷體;font-size:12pt">${[hd,...b].map(r=>'<tr>'+r.map(c=>`<td>${E(c)}</td>`).join('')+'</tr>').join('')}</table>`)};
$('pf').onsubmit=e=>{e.preventDefault();const c=$('pc').value.trim(),m=bad(c,-1);$('pm').textContent=m;if(m)return;const id='p'+Date.now();S.pts.push({id,code:c,g:0});cur=cur&&pt()?cur:id;save();$('pc').value='';all();$('pc').focus()};
$('pl').onchange=e=>{const d=e.target.dataset;if(d.i){const c=e.target.value.trim(),m=bad(c,+d.i);$('pm').textContent=m;if(m){e.target.value=S.pts[d.i].code;return}S.pts[d.i].code=c}if(d.g)S.pts[d.g].g=+e.target.value;save();all()};
$('pl').onclick=e=>{const i=e.target.dataset.d;if(i==null)return;const u=snap(),p=S.pts.splice(+i,1)[0];for(const k in S.rec)if(k.endsWith('|'+p.id))delete S.rec[k];delete S.ev[p.id];for(const k in S.wl)if(k.startsWith(p.id+'|')||k.startsWith('ev|'+p.id+'|'))delete S.wl[k];if(cur==p.id)cur=S.pts[0]?.id;save();all();toast('已刪除 '+p.code+' 和這位個案的紀錄與評估',u)};
$('sc').onchange=e=>{const w=e.target.dataset.w;S.sched[w[0]][w[1]]=+e.target.value;save();all()};
$('bc').onclick=()=>copy(JSON.stringify(S));
$('br').onclick=()=>{let x;try{x=JSON.parse($('bk').value)}catch(e){}if(!good(x))return toast('這段文字不是有效的備份，沒有變更任何資料');const u=snap();S=x;fix();cur=S.pts[0]?.id;save();$('bk').value='';all();toast('已還原備份',u)};
$('bx').onclick=()=>{const u=snap();S=init();fix();cur='p1';save();all();toast('已清除全部資料',u)};
$('sam').onclick=()=>{slot='am';$('q').value='';all()};$('spm').onclick=()=>{slot='pm';$('q').value='';all()};
$('m1').onclick=()=>setMode('d');$('m2').onclick=()=>setMode('e');
$('veval').onclick=e=>{const b=e.target.closest('button');if(!b||b.closest('form'))return;const d=b.dataset;
 if(d.c&&d.s!=null){emut(a=>{let p=a.pr.find(p=>p.c==d.c);const i=p?p.it.findIndex(x=>x.s==d.s):-1;if(i>=0)p.it.splice(i,1);else{if(!p){p={c:d.c,it:[]};a.pr.push(p)}p.it.push({s:d.s,t:d.s})}});eall()}
 else if(d.g&&d.s!=null){emut(a=>{let g=a.go.find(g=>g.k==d.g);const i=g?g.it.findIndex(x=>x.s==d.s):-1;if(i>=0)g.it.splice(i,1);else{if(!g){g={k:d.g,n:GB(d.g).n,it:[]};a.go.push(g)}g.it.push({s:d.s,t:d.s})}});eall()}
 else if(d.g){const u=snap(),had=cev().go.find(g=>g.k==d.g);emut(a=>{if(had)a.go=a.go.filter(g=>g.k!=d.g);else a.go.push({k:d.g,n:GB(d.g).n,it:dflt(GB(d.g),a)})});eall();if(had)toast('已移除目標「'+had.n+'」',u)}
 else if(d.dp){const u=snap();S.evp=S.evp.filter(c=>c!=d.dp);delete S.evc['p:'+d.dp];save();eall();toast('已刪除類別「'+d.dp+'」和它的句子',u)}
 else if(d.dg){const u=snap(),g=S.evg.find(x=>x.k==d.dg);S.evg=S.evg.filter(x=>x.k!=d.dg);delete S.evc['g:'+d.dg];save();eall();toast('已刪除目標「'+(g?.n||'')+'」和它的計畫',u)}
 else if(d.xc){const u=snap();S.evc[d.xc].splice(+d.i,1);if(!S.evc[d.xc].length)delete S.evc[d.xc];save();eall();toast('已刪除自訂句子',u)}
 else if(d.rm){emut(a=>{(d.rm=='p'?a.pr:a.go)[d.i].it.splice(+d.j,1)});eall()}
 else if(d.up){emut(a=>{const l=(d.up=='p'?a.pr:a.go)[d.i].it,j=+d.j;[l[j-1],l[j]]=[l[j],l[j-1]]});eall()}
 else if(d.cu){emut(a=>{const l=d.cu=='p'?a.pr:a.go,i=+d.i;[l[i-1],l[i]]=[l[i],l[i-1]]});eall()}
 else if(d.gx){const u=snap(),n=cev().go[d.gx].n;emut(a=>a.go.splice(+d.gx,1));eall();toast('已移除目標「'+n+'」',u)}
 else if(d.go){cur=d.go;all();$('pts').scrollIntoView()}
 else if(d.od){date=d.od;all();$('pts').scrollIntoView()}
 else if(d.cd)ecopy(evs()[d.cd]);
 else if(b.id=='ecp')ecopy(cev());else if(b.id=='ec1')ecopy(cev(),1);else if(b.id=='ec2')ecopy(cev(),2);
 else if(b.id=='ex'){const u=snap();emut(a=>{a.pr=[];a.go=[]});all();toast('已清空這次評估',u)}
 else if(b.id=='el'){const l=Object.keys(evs()).filter(x=>x<date).sort().pop();if(!l)return;const u=snap(),c=cev().pr.length||cev().go.length;emut(a=>{const p=structuredClone(evs()[l]);a.pr=p.pr;a.go=p.go});all();toast(`已帶入 ${roc(l)} 的評估，請依這次的評估修改`,c?u:null)}
 else if(b.id=='edn'){emut(a=>{a.done=true});evAfter(cur,date);const LN=learnEv(cev()),tl=LN.length?`。${LN.length} 句新寫法已加入選項`:'',ul=LN.length?()=>{LN.forEach(([k,t])=>{S.evc[k]=(S.evc[k]||[]).filter(x=>x!=t);if(!S.evc[k].length)delete S.evc[k]});save();all()}:null;const i=S.pts.findIndex(p=>p.id==cur),n=[...S.pts.slice(i+1),...S.pts.slice(0,i)].find(p=>need(p.id)&&!evs(p.id)[date]?.done);if(n){cur=n.id;toast('已完成，換下一位 '+n.code+tl,ul,'不要加入')}else toast('需要評估的個案都完成了'+tl,ul,'不要加入');all()}};
$('eed').oninput=e=>{const d=e.target.dataset;emut(a=>{if(d.gn!=null)a.go[d.gn].n=e.target.value;else (d.k=='p'?a.pr:a.go)[d.i].it[d.j].t=e.target.value});etop();ebank();emsg();esch();$('ewd').textContent='評估日 '+roc(date)+'　草稿'};
$('eed').addEventListener('focusout',e=>{const d=e.target.dataset;if(d.k&&!e.target.value.trim()){emut(a=>(d.k=='p'?a.pr:a.go)[d.i].it.splice(+d.j,1));eall()}});
$('ecf').onsubmit=e=>{e.preventDefault();const t=$('eci').value.trim(),k=$('ecc').value;if(!t)return;const c=t.replace(/[。]?$/,'。');S.evc[k]||=[];const inb=k[0]=='p'?(PR().find(p=>p.c==k.slice(2))?.l||[]).includes(c):(GB(k.slice(2))?.l||[]).some(p=>p.t==c);if(!inb&&!S.evc[k].includes(c))S.evc[k].push(c);if(!S.evc[k].length)delete S.evc[k];save();$('eci').value='';
 emut(a=>{if(k[0]=='p'){let p=a.pr.find(p=>p.c==k.slice(2));if(!p){p={c:k.slice(2),it:[]};a.pr.push(p)}if(!p.it.some(x=>x.s==c))p.it.push({s:c,t:c})}else{const gk=k.slice(2);let g=a.go.find(g=>g.k==gk);if(!g){g={k:gk,n:GB(gk).n,it:[]};a.go.push(g)}if(!g.it.some(x=>x.s==c))g.it.push({s:c,t:c})}});eall()};
$('eh0').onchange=$('eh1').onchange=()=>{S.evh=[$('eh0').value.trim()||'參、個案問題',$('eh1').value.trim()||'肆、復健目標與計劃'];save();eall()};
$('tu').onclick=()=>{undo?.();$('toast').hidden=true};
document.addEventListener('visibilitychange',top);
setMode(mode);if(mig){save();toast(`先前的 ${mig} 筆紀錄沒有分時段，已先歸到「上午」，請確認`)}
}
