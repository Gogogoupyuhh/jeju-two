const islandMap=(()=>{
 let map,pins,entries,selected,observer,settings,mode,focusLine
 const pos=p=>[p.lat,p.lng]
 const sheet=()=>document.getElementById('placesMap')
 function close(){
  if(sheet().open)sheet().close()
 }
 function cleanup(){
  observer.disconnect()
  map.remove()
  map=null
  sheet().replaceChildren()
 }
 function all(){
  map.fitBounds(entries.map(x=>pos(x.p)),{paddingTopLeft:[50,76],paddingBottomRight:[50,50],maxZoom:16,animate:false})
 }
 function segment(){
  if(selected===0){all();return}
  const origin=mode==='near'?0:selected-1
  map.fitBounds([pos(entries[origin].p),pos(entries[selected].p)],{paddingTopLeft:[54,80],paddingBottomRight:[56,62],maxZoom:17,animate:false})
 }
 function place(){
  const occupied=[]
  pins.forEach(({pin,leader},i)=>{
   const coords=pos(entries[i].p),xy=map.latLngToLayerPoint(coords)
   let at=xy
   for(let n=0;n<96&&occupied.some(pt=>pt.distanceTo(at)<39);n++){
    const a=n*Math.PI/4,r=43+Math.floor(n/8)*22
    at=xy.add([Math.cos(a)*r,Math.sin(a)*r])
   }
   occupied.push(at)
   const ll=map.layerPointToLatLng(at)
   pin.setLatLng(ll)
   leader.setLatLngs([coords,ll])
  })
  tag()
 }
 function tag(){
  // The label can sit above or below a pin. Leave the start and neighboring pins tappable.
  const pin=pins[selected].pin
  const {x,y}=map.latLngToContainerPoint(pin.getLatLng())
  const size=map.getSize(),half=Math.min(96,entries[selected].title.length*7+14)
  const clear=sign=>x>half&&x<size.x-half&&y+sign*42>16&&y+sign*42<size.y-16&&pins.every(({pin:other},i)=>{
   const p=map.latLngToContainerPoint(other.getLatLng())
   return selected===i||Math.abs(p.x-x)>half+20||Math.abs(p.y-y-sign*42)>38
  })
  const sign=clear(-1)?-1:clear(1)?1:0
  const direction=sign<0?'top':'bottom'
  if(sign&&pin.getTooltip()?.options.direction===direction)return
  pin.unbindTooltip()
  if(sign)pin.bindTooltip(esc(entries[selected].title),{permanent:true,direction,offset:[0,sign*20],className:'pinTag'}).openTooltip()
 }
 function locate(which,pan=true){
  selected=which
  const {p,line,pic,more}=entries[which]
  pins.forEach(({pin},i)=>{
   const active=i===which
   if(!active)pin.unbindTooltip()
   pin.getElement().classList.toggle('focused',active)
   pin.getElement().setAttribute('aria-pressed',String(active))
   pin.setZIndexOffset(active?1000:0)
  })
  if(pan)map.panTo(pos(p),{animate:false})
  if(mode==='near')focusLine.setLatLngs([pos(entries[0].p),pos(p)])
  $('mapStops').innerHTML=entries.map((x,i)=>`<button aria-pressed="${i===selected}" onclick="islandMap.locate(${i})">${i||'起'} · ${esc(x.title)}</button>`).join('')
  const active=$('mapStops').children[which]
  $('mapStops').scrollLeft=active.offsetLeft-($('mapStops').clientWidth-active.offsetWidth)/2
  $('mapInfo').innerHTML=`<div class="pinLead">${pic?`<img src="${pic}" alt="">`:''}<div><b>${esc(p.name)}</b><p>${esc(line)}</p></div></div>
   <div class="mapAct"><a href="${mapLink(p)}" target="_blank" rel="noopener">Naver 导航</a>
    <button class="primary" onclick="islandMap.use()">${esc(more)}</button></div>`
  tag()
 }
 function basemap(){
  const base=map.createPane('island')
  base.style.zIndex=170;base.style.pointerEvents='none'
  L.polygon(coast.map(([lng,lat])=>[lat,lng]),{pane:'island',weight:1,color:'#9bc6bd',fillColor:'#e9efd9',fillOpacity:1,interactive:false}).addTo(map)
  const shape=document.createElementNS('http://www.w3.org/2000/svg','svg')
  shape.setAttribute('viewBox','-5000 -5000 52000 8600')
  shape.setAttribute('preserveAspectRatio','none')
  shape.innerHTML=`<path d="${udoShore}" fill="#e9efd9"/><g fill="none">${[...cityRoads,udoRoads].map((d,i)=>`<path d="${d}" stroke="${i===2?'#efc373':'#fff'}" stroke-width="${i===2?4:2}" vector-effect="non-scaling-stroke"/>`).join('')}</g>`
  L.svgOverlay(shape,[[33.49-3600/111000,126.49-5000/93000],[33.49+5000/111000,126.49+47000/93000]],{pane:'island',interactive:false}).addTo(map)
  if(location.protocol!=='https:'){$('mapSource').textContent='离线方位图 · 连线表示顺序';return}
  const label=$('mapSource')
  const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:8,maxZoom:18,keepBuffer:1,updateWhenIdle:true,referrerPolicy:'strict-origin-when-cross-origin'})
  layer.on('tileload',()=>label.textContent='拖动或双指缩放 · 连线仅示方向')
  layer.on('tileerror',()=>label.textContent='部分道路未加载 · 保留地点方位')
  layer.addTo(map)
 }
 function switchTo(next){
  mode=next
  entries=settings[mode]
  selected=mode==='day'?Math.min(settings.at+1,entries.length-1):settings.choice+1
  $('mapTabs').innerHTML=Object.keys(settings).filter(k=>Array.isArray(settings[k])).map(k=>`<button onclick="islandMap.switchTo('${k}')" aria-pressed="${k===mode}">${k==='day'?'当天路线':'附近备选'}</button>`).join('')
  if(map){observer.disconnect();map.remove()}
  map=L.map('realMap',{zoomControl:false,attributionControl:false,zoomAnimation:false,minZoom:8,maxZoom:18})
  L.control.attribution({prefix:false}).addTo(map).addAttribution('<a target="_blank" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>')
  L.control.zoom({position:'bottomright',zoomInTitle:'放大一级',zoomOutTitle:'缩小一级'}).addTo(map)
  all();basemap()
  focusLine=L.polyline([],{weight:3,dashArray:'5 6',color:'#cf642b',interactive:false}).addTo(map)
  if(mode==='day')L.polyline(entries.map(x=>pos(x.p)),{weight:3,dashArray:'6 7',color:'#15786d',interactive:false}).addTo(map)
  pins=entries.map(({p,title},i)=>{
   const ll=pos(p),leader=L.polyline([],{color:'#365954',weight:1.6,interactive:false}).addTo(map)
   L.circleMarker(ll,{radius:3,color:'#08524e',fillOpacity:1,interactive:false}).addTo(map)
   const pin=L.marker(ll,{icon:L.divIcon({html:i||'起点',className:'jejuMarker'+(i?'':' startMarker'),iconSize:[36,36]}),title,keyboard:true,riseOnHover:true}).addTo(map)
   pin.getElement().setAttribute('aria-label','地图 · '+title)
   pin.on('click',()=>locate(i))
   return {pin,leader}
  })
  map.on('zoomend moveend',place)
  place();locate(selected,false)
  const current=map
  observer=new ResizeObserver(()=>{current.invalidateSize({pan:false});place()})
  observer.observe($('realMap'))
  map.invalidateSize({pan:false});all()
 }
 function open(data,initial){
  settings=data
  const d=sheet()
  d.innerHTML=`<div class="mapHead"><div id="mapTabs"></div><button class="circle" aria-label="关闭地图" onclick="islandMap.close()">×</button></div>
  <div class="mapCanvas"><div id="realMap" aria-label="地图"></div><div class="mapFit"><button onclick="islandMap.all()">全览</button><button onclick="islandMap.segment()">放大这段</button></div></div>
  <div class="mapBase"><small id="mapSource">正在加载街道 · 可双指缩放</small><div id="mapStops"></div><div id="mapInfo"></div></div>`
  d.onclose=cleanup
  d.showModal()
  switchTo(initial)
 }
 function use(){const act=entries[selected].action;close();act()}
 return {open,close,all,locate,use,switchTo,segment}
})()
