const islandMap=(()=>{
 let map,box,points,markers=[],line,observer
 const coords=p=>[p.lat,p.lng]
 function fit(){
  map.fitBounds(points.map(coords),{paddingTopLeft:[55,55],paddingBottomRight:[58,65],maxZoom:16,animate:false})
 }
 function full(){
  const root=box.parentElement
  root.classList.toggle('wideMap')
  const open=root.classList.contains('wideMap')
  document.body.classList.toggle('mapOpen',open)
  root.querySelector('.wideButton').textContent=open?'退出大图':'放大地图'
  map.invalidateSize();fit()
 }
 function close(){if(document.body.classList.contains('mapOpen'))full()}
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 function place(){
  const occupied=[]
  // Keep each original pin anchored when two nearby places share a pixel.
  markers.forEach(({button,leader},i)=>{
   const xy=map.latLngToLayerPoint(coords(points[i]))
   let pin=xy
   for(let n=0;n<60&&occupied.some(p=>p.distanceTo(pin)<39);n++){
    const a=n*Math.PI/4,r=43+Math.floor(n/8)*19
    pin=xy.add([Math.cos(a)*r,Math.sin(a)*r])
   }
   occupied.push(pin)
   const ll=map.layerPointToLatLng(pin)
   button.setLatLng(ll)
   leader.setLatLngs([coords(points[i]),ll])
  })
 }
 function mount(node,pts,n){
  if(map){observer.disconnect();map.remove()}
  box=node;points=pts;markers=[]
  const panel=box.parentElement
  map=L.map(box,{zoomControl:false,scrollWheelZoom:false,attributionControl:false,zoomAnimation:false,minZoom:8,maxZoom:18})
  L.control.zoom({position:'topleft',zoomInTitle:'放大一级',zoomOutTitle:'缩小一级'}).addTo(map)
  L.control.attribution({prefix:false}).addTo(map).addAttribution('<a target="_blank" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>')
  fit()
  const base=map.createPane('island')
  base.style.zIndex=170;base.style.pointerEvents='none'
  L.polygon(coast.map(([lng,lat])=>[lat,lng]),{pane:'island',weight:1,color:'#9bc6bd',fillColor:'#e9efd9',fillOpacity:1,interactive:false}).addTo(map)
  const shape=document.createElementNS('http://www.w3.org/2000/svg','svg')
  shape.setAttribute('viewBox','-5000 -5000 52000 8600')
  shape.setAttribute('preserveAspectRatio','none')
  shape.innerHTML=`<path d="${udoShore}" fill="#e9efd9"/><g fill="none">${[...cityRoads,udoRoads].map((d,i)=>`<path d="${d}" stroke="${i===2?'#efc373':'#fff'}" stroke-width="${i===2?4:2}" vector-effect="non-scaling-stroke"/>`).join('')}</g>`
  L.svgOverlay(shape,[[33.49-3600/111000,126.49-5000/93000],[33.49+5000/111000,126.49+47000/93000]],{pane:'island',interactive:false}).addTo(map)
  line=L.polyline([],{weight:3,dashArray:'6 6',color:'#c46119',interactive:false}).addTo(map)
  pts.forEach((p,i)=>{
   const ll=coords(p)
   const leader=L.polyline([],{color:'#365954',weight:1.6,interactive:false}).addTo(map)
   L.circleMarker(ll,{radius:3,color:'#08524e',fillOpacity:1,interactive:false}).addTo(map)
   const button=L.marker(ll,{icon:L.divIcon({html:i||'起点',className:'jejuMarker'+(i?'':' startMarker'),iconSize:[36,36]}),title:p.name,keyboard:true,riseOnHover:true}).addTo(map)
   button.getElement().setAttribute('aria-label','地图 · '+p.name)
   button.on('click',()=>{if(i)homeUI.select(i-1);else fit()})
   markers.push({button,leader})
  })
  map.on('zoomend moveend',place)
  map.on('focus',()=>map.scrollWheelZoom.enable())
  map.on('blur',()=>map.scrollWheelZoom.disable())
  place();focus(n)
  const hint=panel.querySelector('.mapHint')
  const size=new ResizeObserver(()=>{map.invalidateSize({pan:false})})
  size.observe(node)
  const inView=new IntersectionObserver(entries=>{
   if(!entries.some(e=>e.isIntersecting))return
   inView.disconnect()
   if(location.protocol!=='https:'){hint.textContent='离线方位图 · 可双指缩放';return}
   const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:8,maxZoom:18,keepBuffer:1,updateWhenIdle:true,referrerPolicy:'strict-origin-when-cross-origin'})
   layer.on('tileload',()=>hint.textContent='拖动或双指缩放 · 虚线为方向')
   layer.on('tileerror',()=>hint.textContent='部分街道未载入 · 保留方位图')
   layer.addTo(map)
  })
  inView.observe(node)
  observer={disconnect(){size.disconnect();inView.disconnect()}}
 }
 function focus(n){
  markers.forEach(({button},i)=>{
   const active=i===n+1
   button.getElement().classList.toggle('focused',active)
   button.getElement().setAttribute('aria-pressed',String(active))
   button.setZIndexOffset(active?1000:0)
  })
  line.setLatLngs([coords(points[0]),coords(points[n+1])])
  const pt=points[n+1]
  if(!map.getBounds().pad(-.08).contains(coords(pt)))map.panTo(coords(pt),{animate:false})
  box.parentElement.querySelector('.mapName').textContent=(n+1)+' · '+pt.name
 }
 function show(points,n){
  const node=$('realMap')
  if(node!==box)mount(node,points,n)
  else focus(n)
 }
 return {show,fit,full,close}
})()
