'use strict';
(()=>{
 const $=s=>document.querySelector(s), main=$('#main'), query=$('#query'), dialog=$('#detail'), body=$('#body');
 const sections={recipes:'Crafting recipes',items:'Items & blocks',skills:'Skills & tips',recovery:'Uncrafter calculator',saved:'Saved items'};
 const storage='su-guide-favorites-v1', saved=new Set();
 try{for(const k of JSON.parse(localStorage.getItem(storage)||'[]'))if(order.includes(k))saved.add(k)}catch{}
 let section='recipes',category='All',az=false,timer;
 const slug=id=>id.split(':').pop();
 const title=s=>s[0].toUpperCase()+s.slice(1).replaceAll('_',' ');
 const name=id=>catalog[slug(id)]?.name||({signs:'Any sign',planks:'Any planks',redstone:'Redstone dust',ender_eye:'Eye of Ender',experience_bottle:"Bottle o’ Enchanting"})[slug(id)]||title(slug(id));
 const norm=s=>s.toLowerCase().replace(/['’]/g,'').replace(/[_-]/g,' ');
 function message(text){
  clearTimeout(timer);const el=dialog.open?$('#flash'):$('#toast');el.textContent=text;el.hidden=false;
  timer=setTimeout(()=>el.hidden=true,2300)
 }
 function star(k){
  const on=saved.has(k);
  return `<button type="button" class="star" data-save="${k}" aria-label="Save ${name(k)}" aria-pressed="${on}" title="${on?'Remove from saved':'Save item'}">${on?'★':'☆'}</button>`
 }
 const link=k=>`<a class="pill" href="#item/${k}">${icon(k)}${name(k)}</a>`;
 function recipe(d,big=false){
  const list=new Map();
  const grid=d.grid.map((id,i)=>{
   if(id)list.set(id,(list.get(id)||0)+1);
   const label=id?name(id):'Empty';
   return `<span class="slot" title="${label}" role="img" aria-label="Row ${1+Math.floor(i/3)}, column ${1+i%3}, ${label}">${id?icon(id):''}</span>`
  }).join('');
  return `<div class="recipe"><div class="grid" role="group" aria-label="Crafting grid">${grid}</div>
  <ul>${[...list].map(([id,n])=>`<li><b>${n}×</b> ${big&&catalog[slug(id)]?`<a href="#item/${slug(id)}">${name(id)}</a>`:name(id)}</li>`).join('')}</ul></div>`
 }
 function card(k,compact){
  const d=catalog[k];
  return `<article class="card${compact?' compact':''}"><div class="row">${icon(k)}
   <div><small>${d.group}</small><h3><a href="#item/${k}">${d.name}</a></h3></div>${star(k)}</div>
   ${compact?`<p>${d.short}</p>`:recipe(d)}
   <div class="bottom">${d.grid?`${d.loose?'Shapeless':'Shaped'} · Makes ${d.count}`:d.group==='Legacy'?'Auto-converts':'No recipe'}<b>Details <span>→</span></b></div></article>`
 }
 function lesson([id,item,title,a,b,...keys]){
  return `<article class="lesson" id="tip-${id}"><div class="row">${icon(keys[0])}<h3>${title}</h3></div><p>${a}</p><p>${b}</p><div class="links">${keys.map(link).join('')}${id==='salvage'?calcLink:''}</div></article>`
 }
 const calcLink='<a class="pill" href="#recovery">Calculate returns →</a>';
 function tankPreview(){
  return `<div class="tank-demo">
   ${icon('xp_storage')}
   <div><label for="tank-points">Tank preview <output id="tank-count" for="tank-points"></output></label>
   <input id="tank-points" type="range" min="0" max="1395" value="930" step="1">
   <div id="tank-state"></div></div></div>`;
 }
 function updateTank(){
  const points=Number($('#tank-points').value);
  const fill=points?Math.max(1,Math.floor(points*15/1395)):0;
  const tank=$('.tank-demo .tank');
  tank.style.setProperty('--level',fill*100/15+'%');
  tank.classList.toggle('idle',points===0);
  $('#tank-count').textContent=points.toLocaleString('en-US')+' / 1,395 XP';
  $('#tank-state').textContent='Light '+Math.min(14,fill)+' · Redstone '+(fill===15?'1 · Full':'0');
 }
 function details(k){
  const d=catalog[k];
  const uses=order.filter(i=>catalog[i].grid?.includes(d.id));
  const related=lessons.filter(l=>l.slice(5).includes(k)).map(l=>`<a class="pill" href="#tip-${l[0]}">${l[2]} →</a>`);
  $('#inside').innerHTML=`<div class="row">${icon(k)}<div><small>${d.group}</small><h2 id="detailName">${d.name}</h2></div>${star(k)}<button id="close" aria-label="Close details" autofocus>×</button></div>
  ${d.grid?`<h4>${d.loose?'Shapeless · Use any slots':'Crafting grid'} · Makes ${d.count}</h4>`+recipe(d,true):''}
  <h4>${d.grid?'How to use it':'How it works'}</h4>
  ${k==='home_charm'?`<div class="states">${['Unbound','Bound','Locked'].map((v,i)=>`<span>${icon(['home_charm','home_charm_bound','home_charm_bound_locked'][i])}${v}</span>`).join('')}</div>`:''}
  ${d.tips.map(s=>`<p>${s}</p>`).join('')}
  ${k==='xp_storage'?tankPreview()+`<p>Drag to preview the default settings. The green level rises with stored XP. The tank gives off up to level 14 light and emits a redstone signal only when full.</p>
  <details class="tank-settings"><summary>Server settings</summary>
  <p>Edit <code>config/survivalutilities.json</code> and restart the server. In single-player, edit your local file and restart the game.</p>
  <p><code>xpStorageCapacity</code> defaults to 1,395 XP points. Use a whole number from 1 to 2,147,483,647. If you reduce the limit below the stored amount, withdraw enough to go below the new limit before depositing more.</p>
  <p><code>xpStorageRedstonePower</code> defaults to 1. Choose a strength from 0 to 15. Set it to 0 to disable the full signal.</p></details>`:''}
  ${uses.length?`<h4>Used to make</h4><div class="links">${uses.map(link).join('')}</div>`:''}
  <div class="links">${k.endsWith('_xp_recycler')?link('xp_storage'):''}${related.join('')}${k.endsWith('_uncrafter')?calcLink:''}</div>
  <div class="end"><code>${d.id}</code><button id="copy">Copy link</button></div><div id="flash" role="status" hidden></div>`;
  $('#close').onclick=()=>dialog.close();
  if(k==='xp_storage'){$('#tank-points').oninput=updateTank;updateTank()}
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);message('Link copied')}catch{message('Copy the address from your browser.')}};
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;applyVariants()
 }
 function calculator(){
  const tools={Pickaxe:[3,2],Axe:[3,2],Shovel:[1,2],Hoe:[2,2],Sword:[2,1]};
  body.innerHTML=`<div class="lesson calc"><div><div class="row">${icon('diamond_uncrafter')}<h3>What comes back?</h3></div>
   <p>Choose a plain tool that your station accepts. Remove enchantments first. Gear enchanted at an anvil can be uncrafted after disenchanting. These estimates use the mod defaults, before any Glitched Uncrafter bonus.</p>
   <label for="tool">Tool</label><select id="tool">${['Iron','Diamond'].flatMap(m=>Object.keys(tools).map(t=>`<option>${m} ${t}</option>`)).join('')}</select>
   <label for="wear">Durability left <output id="pct"></output></label><input id="wear" type="range" min="1" max="100" value="10">
   </div><div><small>Expected return</small><div id="result" aria-live="polite"></div>
   <p>At 50% durability or above, all ingredients return. Below 50%, halve each ingredient count and round up separately. Server settings can change these rates.</p>
   <div class="links">${link('diamond_uncrafter')}<a class="pill" href="#tip-salvage">Recovery tips →</a></div></div></div>`;
  function compute(){
   const [m,t]=$('#tool').value.split(' '),pct=Number($('#wear').value);
   $('#pct').textContent=pct+'%';
   $('#result').innerHTML=tools[t].map((count,i)=>{
    const key=i?'stick':m==='Iron'?'iron_ingot':'diamond';
    const n=pct<50?Math.ceil(count/2):count;
    return `<div class="return">${icon(key)}<strong>${n} ${name(key).toLowerCase()}${n===1?'':'s'}</strong><span>of ${count}</span></div>`
   }).join('')
  }
  $('#wear').oninput=$('#tool').onchange=compute;compute()
 }
 function render(){
  const q=norm(query.value.trim()), mode=q?'search':section;
  $('#clear').hidden=!query.value;$('#find kbd').hidden=!!query.value;
  $('#saved b').textContent=saved.size;
  document.querySelectorAll('header a:not(.brand)').forEach(a=>a.getAttribute('href')==='#'+mode?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#heading').textContent=q?'Search results':sections[section];
  $('#sort').hidden=['skills','recovery'].includes(mode);
  $('#sort').textContent=az?'↓ A–Z':q?'↓ Relevance':'↓ Featured';
  const words=q.split(/\s+/),matches=s=>words.every(w=>norm(s).includes(w));
  let all=order.filter(k=>mode==='recipes'?catalog[k].grid:mode==='saved'?saved.has(k):!['skills','recovery'].includes(mode));
  if(q)all=all.filter(k=>{const d=catalog[k];return matches([d.name,d.id,d.group,d.short,...d.tips,...(d.grid||[]).filter(Boolean).map(name),k==='xp_storage'?'XP tank redstone signal light capacity server settings xpStorageCapacity xpStorageRedstonePower':''].join(' '))});
  if(az)all.sort((a,b)=>name(a).localeCompare(name(b)));
  else if(q)all.sort((a,b)=>Number(matches(name(b)))-Number(matches(name(a))));
  const keys=all.filter(k=>category==='All'||catalog[k].group===category);
  const tips=mode==='skills'?lessons:q&&category==='All'?lessons.filter(l=>matches(l.join(' '))):[];
  $('#total').textContent=mode==='recovery'?'':String(keys.length+tips.length);
  $('#filters').innerHTML=all.length?['All',...Object.keys(groups)].map(g=>{
   const n=g==='All'?all.length+tips.length:all.filter(k=>catalog[k].group===g).length;
   return n?`<button data-filter="${g}" aria-pressed="${g===category}">${g} <span>${n}</span></button>`:''
  }).join(''):'';
  if(mode==='recovery')calculator();
  else body.innerHTML=(keys.length?`<div class="cards">${keys.map(k=>card(k,mode!=='recipes')).join('')}</div>`:'')+
   (tips.length?`<div class="lessons">${tips.map(lesson).join('')}</div>`:'')+
   (keys.length+tips.length?'':`<div class="empty">${mode==='saved'?'Select the star on any item to save it in this browser.':'No matches. Try a shorter item or ingredient name.'} <a href="#recipes">Browse recipes →</a></div>`);
  applyVariants()
 }
 function navigate(hash,scroll=true){
  if(hash.startsWith('item/')&&order.includes(hash.slice(5))){details(hash.slice(5));return}
  if(dialog.open)dialog.close();
  if(hash==='main'){main.focus();return}
  const tip=lessons.some(l=>'tip-'+l[0]===hash);
  section=tip?'skills':Object.hasOwn(sections,hash)?hash:'recipes';
  category='All';query.value='';render();
  if(scroll)(tip?document.getElementById(hash):hash==='top'?document.body:main).scrollIntoView()
 }
 document.addEventListener('click',e=>{
  const starBtn=e.target.closest('[data-save]'),filter=e.target.closest('[data-filter]'),a=e.target.closest('a[href^="#"]');
  if(starBtn){
   const k=starBtn.dataset.save;
   if(saved.has(k))saved.delete(k);else saved.add(k);
   try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{message('Saved only until this tab closes')}
   if(dialog.open){starBtn.outerHTML=star(k);$('#inside .star').focus({preventScroll:true})}
   render();if(!dialog.open)document.querySelector(`[data-save="${k}"]`)?.focus({preventScroll:true})
  }else if(filter){category=filter.dataset.filter;render();$('[data-filter][aria-pressed=true]').focus({preventScroll:true})}
  else if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();const hash=a.hash.slice(1);
   if(location.hash!==a.hash)history.pushState(null,'',a.hash);
   navigate(hash)
  }
 });
 dialog.addEventListener('close',()=>{if(location.hash.startsWith('#item/'))history.replaceState(null,'','#'+section)});
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 window.onpopstate=()=>{if(dialog.open&&location.hash==='#'+section){dialog.close();return}navigate(location.hash.slice(1))};
 $('#sort').onclick=()=>{az=!az;render()};
 query.oninput=()=>{category='All';render()};
 $('#find').onsubmit=e=>{e.preventDefault();query.blur();main.scrollIntoView()};
 $('#clear').onclick=()=>{query.value='';query.oninput();query.focus()};
 window.addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==query){e.preventDefault();query.focus();query.select()}
  if(e.key==='Escape'&&document.activeElement===query){e.preventDefault();$('#clear').click()}
 });
 render();variants();
 if(location.hash)navigate(location.hash.slice(1))
})();
