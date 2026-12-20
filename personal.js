const personal=(()=>{
 const storageKey='jeju-together-personal-prep'
 const defaults=tripPrep.flatMap(g=>g.items)
 const base=new Map(defaults.map(t=>[t.id,t]))
 let records,visible
 const task=id=>({...base.get(id),...records[id],id})
 const ids=()=>[...new Set([...Object.keys(records).filter(id=>!base.has(id)),...base.keys()])]
 const removed=()=>ids().filter(id=>records[id]?.deleted)
 const endpoint='https://jeju-two-sync-9ccb31.chenguangtao251.chatgpt.site/prep/fccab709fd2d9312496ea82f31087894'
 const online=location.protocol==='https:'
 let saved={},pending={},busy=false
 const merge=(a,b)=>{for(const [id,patch] of Object.entries(b))a[id]={...a[id],...patch};return a}
 function setup(){
  let raw
  try{raw=localStorage.getItem(storageKey)}catch(e){storageError(e)}
  const cache=raw?JSON.parse(raw):{records:Object.fromEntries((state.prepared||[]).map(id=>[id,{checked:true}])),pending:{}}
  records=cache.records;pending=cache.pending
  persist();renderList();setupSwipe()
  if(!online){$('prepStatus').textContent='离线版 · 仅保存在本机';return}
  if(location.hash.startsWith('#prep=')){
   const snapshot=location.hash.slice(6)
   history.replaceState(null,'',location.pathname+location.search+'#home')
   pop('收到一份清单', '<p>导入后会合并对方的清单修改，相同事项以对方发来的版本为准。</p><button class="primary full" id="loadSnapshot">导入这份清单</button><p id="taskError" role="alert"></p>')
   $('loadSnapshot').onclick=()=>{
    try{restore(new Blob([Uint8Array.from(atob(snapshot),x=>x.charCodeAt(0))]))}
    catch(e){$('taskError').textContent='清单链接不完整，请重新发送。'}
   }
  }
  sync()
  setInterval(()=>{if(!document.hidden)sync()},18000)
  window.addEventListener('online',sync)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
 }
 function storageError(e){
  $('prepStatus').textContent='本机存储失败，请导出备份。'+e.name
 }
 function persist(){
  saved=structuredClone(records)
  try{localStorage.setItem(storageKey,JSON.stringify({records,pending}))}
  catch(e){storageError(e)}
 }
 function saveList(){
  const edits={}
  for(const [id,row] of Object.entries(records)){
   const patch=Object.entries(row).filter(([k,v])=>v!==saved[id]?.[k])
   if(patch.length)edits[id]=Object.fromEntries(patch)
  }
  merge(pending,edits);persist()
  if(online)sync()
 }
 async function sync(){
  if(busy||!online)return
  const post=Object.keys(pending).length>0
  const body=JSON.stringify(pending)
  busy=true
  if(post)$('prepStatus').textContent='正在同步…'
  let ok=false
  try{
   const res=await fetch(endpoint,{method:post?'POST':'GET',body:post?body:undefined,cache:'no-store',signal:AbortSignal.timeout(9500)})
   if(!res.ok)throw Error('HTTP '+res.status)
   const data=await res.json()
   if(post)for(const [id,row] of Object.entries(JSON.parse(body))){
    for(const [k,v] of Object.entries(row))if(pending[id][k]===v)delete pending[id][k]
    if(!Object.keys(pending[id]).length)delete pending[id]
   }
   const incoming=merge(data.records,pending)
   // A check made before sharing was enabled remains on this device until either person changes it.
   for(const [id,row] of Object.entries(records))if(!incoming[id]&&base.has(id)&&row.checked)incoming[id]={checked:true}
   const changed=JSON.stringify(incoming)!==JSON.stringify(records)
   records=incoming
   $('prepStatus').textContent='已同步 · 点击刷新'
   if(changed)renderList()
   persist();ok=true
  }catch(e){
   $('prepStatus').textContent='待同步 · 点此重试'
   $('prepStatus').title=e.message
  }finally{busy=false}
  if(ok&&Object.keys(pending).length)sync()
 }
 function progress(){
  const count=visible.filter(id=>records[id]?.checked).length
  const left=visible.filter(id=>task(id).urgent&&!records[id]?.checked).length
  for(const group of $('prepList').querySelectorAll('.prepGroup')){
   const n=group.querySelectorAll('input:checked').length,m=group.querySelectorAll('input').length
   group.querySelector('summary small').textContent=n+' / '+m
  }
  $('prepCount').textContent=count+' / '+visible.length
  $('prepProgress').max=Math.max(1,visible.length)
  $('prepProgress').value=count
  $('prepLeft').textContent=left?'还有 '+left+' 项重点待办':'重点已完成'
 }
 function setupSwipe(){
  const list=$('prepList')
  let drag,swiped
  function close(){
   list.querySelector('.revealed')?.classList.remove('revealed')
  }
  document.addEventListener('pointerdown',e=>{
   swiped=null
   if(!e.target.closest('.taskRow.revealed'))close()
  },true)
  list.addEventListener('pointerdown',e=>{
   const face=e.target.closest('.taskFace')
   if(!face||!e.isPrimary||e.button!==0)return
   const row=face.parentElement
   const width=row.querySelector('.swipeDelete').offsetWidth
   drag={row,face,width,id:e.pointerId,x:e.clientX,y:e.clientY,start:row.classList.contains('revealed')?width:0}
  })
  list.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(!swiped){
    if(Math.max(Math.abs(dx),Math.abs(dy))<8)return
    if(Math.abs(dx)<=Math.abs(dy)){drag=null;return}
    swiped=drag.row
    swiped.classList.add('dragging')
    drag.face.setPointerCapture(e.pointerId)
   }
   drag.offset=Math.min(drag.width,Math.max(0,drag.start+dx))
   drag.face.style.transform='translateX('+drag.offset+'px)'
  })
  function finish(e){
   if(drag?.id!==e.pointerId)return
   if(swiped){
    if(e.type==='pointerup')swiped.classList.toggle('revealed',drag.offset>=drag.width/2)
    swiped.classList.remove('dragging')
    drag.face.style.removeProperty('transform')
   }
   drag=null
  }
  list.addEventListener('pointerup',finish)
  list.addEventListener('pointercancel',finish)
  list.addEventListener('click',e=>{
   const row=e.target.closest('.taskRow')
   if(!row||e.target.closest('.swipeDelete'))return
   if(row===swiped&&e.detail||row.classList.contains('revealed')){
    e.preventDefault()
    e.stopPropagation()
    if(row!==swiped)close()
    swiped=null
   }
  },true)
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 }
 function renderList(){
  visible=ids().filter(id=>!records[id]?.deleted)
  const list=$('prepList'),opened=new Set([...list.querySelectorAll('.taskRow details[open]')].map(node=>node.closest('.taskRow').dataset.task))
  const openGroups=new Set([...list.querySelectorAll('.prepGroup[open]')].map(g=>g.dataset.num))
  const row=id=>{
   const t=task(id)
   return `<li class="taskRow${t.urgent?' important':''}" data-task="${id}">
    <button type="button" class="swipeDelete" aria-label="删除 ${esc(t.title)}" onclick="personal.remove('${id}')">删除</button>
    <div class="taskFace">
    <input type="checkbox" aria-label="${esc(t.title)}" value="${id}" ${t.checked?'checked':''} onchange="personal.tick(this)">
    <details ${opened.has(id)?'open':''}><summary>${t.urgent?'<em>重点</em>':''}<span>${esc(t.title)}</span></summary>
    <p>${esc(t.detail)}</p>${t.url?sourceLink(t.url,t.source):''}
    ${id==='paper'||id==='hotel'?'<button class="link" onclick="driver(&quot;hotel&quot;)">查看酒店韩文地址</button>':''}
    </details>
    <button class="pen" aria-label="编辑 ${esc(t.title)}" onclick="personal.edit('${id}')">编辑</button>
    </div>
   </li>`
  }
  const groups=[{name:'我们新增的事项',items:visible.filter(id=>!base.has(id)).map(id=>({id}))},...tripPrep]
  const urgent=list.classList.contains('urgentOnly')
  list.innerHTML=urgent?'<ul>'+visible.filter(id=>task(id).urgent).map(row).join('')+'</ul>':groups.map((group,i)=>{
   const members=group.items.map(t=>t.id).filter(id=>visible.includes(id))
   if(!members.length)return ''
   return `<details class="prepGroup" data-num="${i}" ${openGroups.has(String(i))||i===0?'open':''}>
    <summary><strong>${group.name}</strong><small></small></summary>
    <ul>${members.map(row).join('')}</ul></details>`
  }).join('')
  $('prepTrash').textContent='已删除 ('+removed().length+')'
  $('prepEmpty').hidden=visible.some(id=>!list.classList.contains('urgentOnly')||task(id).urgent)
  progress()
 }
 function tick(box){
  const id=box.value
  records[id]={...records[id],checked:box.checked}
  saveList();progress()
 }
 function toggle(){
  const on=$('prepList').classList.toggle('urgentOnly')
  $('onlyUrgent').setAttribute('aria-pressed',String(on))
  $('onlyUrgent').textContent=on?'查看全部':'先看重点'
  renderList()
 }
 function edit(id){
  const old=id?task(id):{title:'',detail:'',urgent:false}
  pop(id?'编辑事项':'新增事项',`<form id="prepForm">
   <small>扫码的人都能看到修改，请勿填写隐私信息。</small><label>标题<input id="taskName" maxlength="90" required value="${esc(old.title)}"></label>
   <label>详情<textarea id="taskDetail" maxlength="1500" rows="5">${esc(old.detail)}</textarea></label>
   <label class="priority"><input type="checkbox" id="taskFlag" ${old.urgent?'checked':''}>标记为重点</label>
   <button class="primary full">保存</button>
   ${id?`<div class="line"><button type="button" class="issue" onclick="personal.remove('${id}')">删除这项</button>${base.has(id)?`<button type="button" onclick="personal.reset('${id}')">恢复原文</button>`:''}</div>`:''}
  </form>`)
  $('prepForm').onsubmit=e=>{
   e.preventDefault()
   const title=$('taskName').value.trim()
   if(!title){$('taskName').focus();return}
   const key=id||'mine-'+crypto.randomUUID()
   const row={...records[key],title,detail:$('taskDetail').value.trim(),urgent:$('taskFlag').checked}
   records[key]=row
   if(!row.urgent&&$('prepList').classList.contains('urgentOnly'))toggle()
   saveList();renderList();modal.close()
   const rowEl=$('prepList').querySelector('[data-task="'+key+'"]')
   const group=rowEl.closest('.prepGroup')
   if(group)group.open=true
   rowEl.scrollIntoView({block:'nearest'})
  }
 }
 function remove(id){
  records[id]={...records[id],deleted:true}
  saveList();renderList();modal.close();toast('已移到「已删除」，可以恢复')
 }
 function reset(id){
  const t=base.get(id);records[id]={checked:!!records[id].checked,title:t.title,detail:t.detail,urgent:!!t.urgent}
  saveList();renderList();modal.close()
 }
 function trash(){
  const deleted=removed()
  pop('已删除的事项',deleted.length?deleted.map(id=>`<div class="line trashItem"><span>${esc(task(id).title)}</span><button class="outline" onclick="personal.recover('${id}')">恢复</button></div>`).join(''):'<p>还没有删除事项。</p>')
 }
 function recover(id){
  records[id].deleted=false
  saveList();renderList();trash()
 }
 function backup(){
  pop('备份我的清单',`<p>网页版会同步清单，拿到链接的人都能查看和编辑。不要填证件号等隐私信息。离线版仅在本机保存。</p>
   <button class="primary full" onclick="personal.exportFile()">下载清单备份</button>
   <button class="outline full" onclick="personal.copyList()">复制清单给对方</button><p id="copyListStatus" role="status"></p>
   <small>如果一直显示待同步，可把这份快照发给对方，打开后点导入。链接包含你的清单修改，请只发给同行的人。</small>
   <p>导入会合并到现有清单，同一项以备份为准。</p>
   <input type="file" accept=".json,application/json" onchange="personal.restore(this.files[0])"><p id="taskError" role="alert"></p>`)
 }
 async function copyList(){
  const payload=btoa(Array.from(new TextEncoder().encode(JSON.stringify({jejuPrep:1,records})),n=>String.fromCharCode(n)).join(''))
  const url='https://gogogoupyuhh.github.io/jeju-two/index.html?v=trip3#prep='+payload
  const status=$('copyListStatus')
  if(url.length>7600){status.textContent='修改较多，请下载备份文件发送。';return}
  try{await navigator.clipboard.writeText(url);status.textContent='已复制这份清单的链接。'}
  catch(e){status.innerHTML='<textarea readonly aria-label="清单链接"></textarea>';status.firstChild.value=url;status.firstChild.select()}
 }
 function exportFile(){download('济州岛-我的清单.json',JSON.stringify({jejuPrep:1,records}),'application/json')}
 async function restore(file){
  if(!file)return
  try{
   const data=JSON.parse(await file.text())
   if(data.jejuPrep!==1||!data.records||typeof data.records!=='object'||Array.isArray(data.records))throw Error('请选用清单备份文件')
   for(const [id,r] of Object.entries(data.records)){
    if(!(base.has(id)||/^mine-[a-f0-9-]{36}$/.test(id))||!r||typeof r!=='object'||Array.isArray(r)||
      Object.keys(r).some(k=>!['checked','deleted','urgent','title','detail'].includes(k))||
      ['checked','deleted','urgent'].some(k=>k in r&&typeof r[k]!=='boolean')||
      (('title' in r||!base.has(id))&&(typeof r.title!=='string'||!r.title.trim()||r.title.length>90||typeof r.detail!=='string'||r.detail.length>1500)))throw Error('事项格式错误')
   }
   records=merge(records,data.records)
   saveList();renderList();modal.close();toast('备份已导入')
  }catch(e){$('taskError').textContent='无法导入。'+e.message}
 }
 return {setup,sync,copyList,tick,toggle,edit,remove,reset,recover,trash,backup,exportFile,restore}
})()
