"use strict";
/* Interactive polycentric-city / full-network map for HCMC and Hanoi.
   Data: data_netall.js (lines by status, stations, ring roads from OSM) and plan.js poles (schematic positions).
   Station and line positions outside Line 1 are partly unverified; see the caveat under the map. */
(function(){
var Lf=window.L,NA=window.NETALL,$=function(i){return document.getElementById(i)},L=document.documentElement.lang==="vi"?"vi":"en";
try{var s=localStorage.getItem("lang");if(s==="vi"||s==="en")L=s}catch(e){}
var T={en:{h:"Polycentric city: growth poles, full metro network and ring roads",
 p:"Cities are not one centre with concentric rings: price surfaces have several peaks, and every station sits inside several overlapping access zones. Choose a city, then switch layers: the 5-km study envelope around Line 1 (HCMC) or Lines 2A and 3 (Hanoi), 800 m and 1,000 m TOD rings, every line by status, and ring roads.",
 city:"City:",lines:"Metro lines by status",stn:"Stations",ring:"Ring roads (OSM)",pole:"Growth poles (schematic)",e5:"5 km envelope around operating lines",t800:"800 m rings, operating stations",t1k:"1,000 m rings, operating stations",
 op:"Operating",uc:"Under construction",pl:"Planned",n_l:"Lines",n_s:"Stations",n_o:"Operating",n_u:"Under construction",n_p:"Planned",
 cav:"Lines other than operating ones are drawn from public maps (derived or approximate geometry), not approved alignments; station positions marked unverified. Growth-pole positions are schematic. Rings are conventions of the research (geographic groups), not assignment thresholds.",
 line:"Line",status:"Status",quality:"Geometry",unv:"unverified",lgt:"Legend"},
vi:{h:"Thành phố đa cực: cực tăng trưởng, mạng metro toàn tuyến và vành đai",
 p:"Thành phố không chỉ có một trung tâm với các vành đồng tâm: bề mặt giá có nhiều đỉnh và mỗi ga nằm trong nhiều vùng tiếp cận chồng nhau. Chọn thành phố rồi bật/tắt lớp: vành bao 5 km quanh Tuyến 1 (TP.HCM) hoặc Tuyến 2A và 3 (Hà Nội), vành TOD 800 m và 1.000 m, mọi tuyến theo tình trạng, và đường vành đai.",
 city:"Thành phố:",lines:"Tuyến metro theo tình trạng",stn:"Nhà ga",ring:"Đường vành đai (OSM)",pole:"Cực tăng trưởng (sơ đồ)",e5:"Vành bao 5 km quanh tuyến đang vận hành",t800:"Vành 800 m, ga đang vận hành",t1k:"Vành 1.000 m, ga đang vận hành",
 op:"Đang vận hành",uc:"Đang thi công",pl:"Quy hoạch",n_l:"Tuyến",n_s:"Ga",n_o:"Đang vận hành",n_u:"Đang thi công",n_p:"Quy hoạch",
 cav:"Các tuyến chưa vận hành vẽ theo bản đồ công khai (hình học suy ra hoặc xấp xỉ), không phải tim tuyến đã duyệt; vị trí ga đánh dấu chưa xác minh. Vị trí cực tăng trưởng chỉ mang tính sơ đồ. Các vành là quy ước nghiên cứu (nhóm địa lý), không phải ngưỡng phân công.",
 line:"Tuyến",status:"Tình trạng",quality:"Hình học",unv:"chưa xác minh",lgt:"Chú giải"}};
var COL={op:"#0079b8",uc:"#dc2626",pl:"#7c8795"};
var VIEW={hcm:{c:[10.80,106.72],z:11},hn:{c:[21.02,105.80],z:11}};
var POLES={hcm:[[10.78,106.70,"Trung tâm","Centre"],[10.85,106.77,"Thủ Đức","Thủ Đức"],[10.68,106.57,"Bình Chánh","Bình Chánh"],[10.93,106.54,"Củ Chi – Hóc Môn","Củ Chi – Hóc Môn"],[10.70,106.73,"Quận 7 – Nhà Bè","District 7 – Nhà Bè"],[10.41,106.96,"Cần Giờ","Cần Giờ"]],
 hn:[[21.03,105.85,"Trung tâm","Centre"],[21.02,105.66,"Phía Tây","West"],[21.26,105.86,"Phía Bắc","North"],[20.80,105.90,"Phía Nam","South"],[21.14,105.48,"Sơn Tây – Ba Vì","Sơn Tây – Ba Vì"]]};
var NS=null,city="hcm";
function txt(){var t=T[L];document.querySelectorAll("[data-na]").forEach(function(n){var k=n.getAttribute("data-na");if(t[k]!=null)n.textContent=t[k]})}
function hav(a,b,c,d){var r=Math.PI/180,x=(c-a)*r,y=(d-b)*r*Math.cos((a+c)*r/2);return Math.sqrt(x*x+y*y)*6371000}
function build(){
 var t=T[L],D=NA[city],map=NS.map,g=NS.g;
 Object.keys(g).forEach(function(k){g[k].clearLayers()});
 D.lines.forEach(function(l){var st=l.st,o=st==="op";l.ls.forEach(function(seg){Lf.polyline(seg,{color:COL[st],weight:o?4:st==="uc"?3:2,opacity:o?.95:.8,dashArray:o?null:st==="uc"?"8 5":"2 6"}).bindPopup("<b>"+(l.name||l.code)+"</b><br>"+t.status+": "+t[st]+(l.q?"<br>"+t.quality+": "+l.q:"")).addTo(g.lines)})});
 D.stations.forEach(function(s){var op=s.st==="op";Lf.circleMarker([s.lat,s.lng],{radius:op?5:3,color:COL[s.st],weight:op?2:1,fillColor:op?"#fff":COL[s.st],fillOpacity:op?1:.7}).bindPopup("<b>"+(s.n||"–")+"</b><br>"+(s.line?t.line+" "+s.line+"<br>":"")+t.status+": "+t[s.st]+(s.ver===false?"<br><i>"+t.unv+"</i>":"")).addTo(g.stn)});
 (D.rings||[]).forEach(function(r){r.ls.forEach(function(seg){Lf.polyline(seg,{color:"#a16207",weight:2.2,opacity:.75}).bindTooltip(r.n||"",{sticky:true}).addTo(g.ring)})});
 (POLES[city]||[]).forEach(function(p){Lf.circle([p[0],p[1]],{radius:2500,color:"#7c3aed",weight:2,fillColor:"#7c3aed",fillOpacity:.12}).bindTooltip(L==="vi"?p[2]:p[3],{permanent:true,direction:"center",className:"stl"}).addTo(g.pole)});
 var ops=D.stations.filter(function(s){return s.st==="op"});
 ops.forEach(function(s){Lf.circle([s.lat,s.lng],{radius:800,color:"#fde68a",weight:1,fill:false,opacity:.9,interactive:false}).addTo(g.t800);Lf.circle([s.lat,s.lng],{radius:1000,color:"#38bdf8",weight:1,fill:false,opacity:.8,interactive:false}).addTo(g.t1k)});
 /* 5 km envelope = union of 5 km circles around operating stations (drawn as light circles; overlap forms the envelope) */
 ops.forEach(function(s){Lf.circle([s.lat,s.lng],{radius:5000,color:"#0079b8",weight:0,fillColor:"#0079b8",fillOpacity:.05,interactive:false}).addTo(g.e5)});
 var cnt=function(k){return D.lines.filter(function(l){return l.st===k}).length},sc=function(k){return D.stations.filter(function(s){return s.st===k}).length};
 $("naStat").innerHTML="<span><b>"+D.lines.length+"</b> "+t.n_l+"</span><span><b>"+D.stations.length+"</b> "+t.n_s+"</span><span style='color:"+COL.op+"'><b>"+sc("op")+"</b> "+t.n_o+"</span><span style='color:"+COL.uc+"'><b>"+sc("uc")+"</b> "+t.n_u+"</span><span style='color:"+COL.pl+"'><b>"+sc("pl")+"</b> "+t.n_p+"</span>";
 $("naLg").innerHTML="<b>"+t.lgt+"</b> <i style='background:"+COL.op+"'></i>"+t.op+" <i style='background:"+COL.uc+"'></i>"+t.uc+" <i style='background:"+COL.pl+"'></i>"+t.pl+" <i style='background:#a16207'></i>"+t.ring+" <i style='background:#7c3aed'></i>"+t.pole;
 sync();var v=VIEW[city];map.setView(v.c,v.z)}
function bnd(){var G=NS.G&&NS.G[city],other=NS.G&&NS.G[city==="hcm"?"hn":"hcm"];if(!G)return;
 [["na_dist","dist"],["na_ward","ward"],["na_cur","cur"],["na_curW","curW"]].forEach(function(p){var c=$(p[0]);[other&&other[p[1]]].forEach(function(l){if(l&&NS.map.hasLayer(l))NS.map.removeLayer(l)});var l=G[p[1]];if(!c||!l)return;if(c.checked)l.addTo(NS.map);else NS.map.removeLayer(l)})}
function sync(){bnd();["lines","stn","ring","pole","e5","t800","t1k"].forEach(function(k){var c=$("na_"+k),g=NS.g[k];if(!c||!g)return;if(c.checked)g.addTo(NS.map);else NS.map.removeLayer(g)})}
var SIM={
 l1_m1d:{city:"hcm",code:"h-1a",r:5000,col:"#0079b8",en:"Metro 1 (14 stations) · M1d within 5 km, 2-km cell FE: β = −0.059 (p_CR1 = 0.085, wild bootstrap p = 0.218). Control: >2,000 m in same 2-km cell (7,723 listings in 2,000–5,000 m).",vi:"Metro 1 (14 ga) · M1d trong 5 km, FE ô 2 km: β = −0,059 (p_CR1 = 0,085, wild bootstrap p = 0,218). Đối chứng: >2.000 m trong cùng ô 2 km (7.723 tin trong 2.000–5.000 m)."},
 l1_f5:{city:"hcm",code:"h-1a",r:5000,col:"#ea580c",en:"Metro 1 · F5 (5-km cell FE): β = −0.153; within 500 m (2-km FE) +17.6% (β = 0.162, p < 0.001). Rough gradient mixes corridor location.",vi:"Metro 1 · F5 (FE ô 5 km): β = −0,153; trong 500 m (FE ô 2 km) +17,6% (β = 0,162, p < 0,001). Độ dốc gộp cả lợi thế vị trí hành lang."},
 l1_val:{city:"hcm",code:"h-1a",r:1000,col:"#16a34a",en:"Metro 1 · Valhalla (exploratory, 15 Nov 2026): walk-time elasticity −0.254 (Euclid −0.152); 10-min walk covers 13.4 km² vs 35.1 km² for 1,000-m buffers.",vi:"Metro 1 · Valhalla (thăm dò, 15/11/2026): độ co giãn thời gian đi bộ −0,254 (đường thẳng −0,152); đi bộ 10 phút phủ 13,4 km² so với 35,1 km² vòng 1.000 m."},
 l2_5k:{city:"hcm",code:"h-2a",r:5000,col:"#dc2626",en:"Metro 2 (11 stations, under construction from 15 Jan 2026) · ≤5 km: F5 −0.035 (p = 0.007), F2 −0.037, M1d −0.028 (Webb p = 0.052). 8,885 listings in 2,000–5,000 m.",vi:"Metro 2 (11 ga, khởi công 15/01/2026) · ≤5 km: F5 −0,035 (p = 0,007), F2 −0,037, M1d −0,028 (Webb p = 0,052). 8.885 tin trong 2.000–5.000 m."},
 l2_noov:{city:"hcm",code:"h-2a",r:1000,col:"#7c3aed",en:"Metro 2 without Bến Thành overlap: T1−T2 gap drops from −0.118 to −0.047 (p = 0.241). Not robust as anticipation evidence.",vi:"Metro 2 loại vùng chồng lấn Bến Thành: chênh lệch T1−T2 giảm từ −0,118 xuống −0,047 (p = 0,241). Không đủ bền làm bằng chứng kỳ vọng."}
};
var simLayer=null,curSim="l1_m1d";
function drawSim(k){
 curSim=k;var s=SIM[k];if(!s||!NS)return;
 if(city!==s.city){city=s.city;$("naCity").value=city;build()}
 if(simLayer)simLayer.clearLayers();else simLayer=Lf.layerGroup().addTo(NS.map);
 var stns=NA.hcm.stations.filter(function(x){return x.code===s.code});
 stns.forEach(function(x){
  if(k==="l2_noov"&&/Bến Thành|Tao Đàn/i.test(x.n))return;
  Lf.circle([x.lat,x.lng],{radius:s.r,color:s.col,weight:1.2,fillColor:s.col,fillOpacity:.06,interactive:false}).addTo(simLayer);
  Lf.circle([x.lat,x.lng],{radius:1000,color:s.col,weight:1,dashArray:"4 4",fill:false,opacity:.7,interactive:false}).addTo(simLayer)
 });
 var box=$("naSimInfo");if(box)box.textContent=s[L];
 document.querySelectorAll("#naSimCtl [data-sim]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-sim")===k)});
}
function vgMap(){
 var el=$("mapVg");if(!el||el._vg||!Lf)return;el._vg=1;
 fetch("data/valhalla_geo.json").then(function(r){return r.json()}).then(function(V){
  var map=Lf.map(el,{minZoom:10}).setView([10.81,106.75],12);
  Lf.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:16,attribution:"Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors"}).addTo(map);
  var iso=Lf.geoJSON(V.iso,{style:{color:"#16a34a",weight:1.5,fillColor:"#16a34a",fillOpacity:.22}}).addTo(map);
  var buf=Lf.geoJSON(V.buf,{style:{color:"#2563eb",weight:1.5,dashArray:"5 4",fillColor:"#2563eb",fillOpacity:.08}});
  var ov=Lf.geoJSON(V.ov,{style:{color:"#dc2626",weight:1.2,fillColor:"#dc2626",fillOpacity:.22}}).addTo(map);
  if(NA&&NA.hcm){NA.hcm.stations.filter(function(s){return s.code==="h-1a"}).forEach(function(s){Lf.circleMarker([s.lat,s.lng],{radius:4.5,color:"#0079b8",weight:2,fillColor:"#fff",fillOpacity:1}).bindTooltip(s.n,{direction:"right"}).addTo(map)})}
  var tg=function(id,ly){var c=$(id);if(c)c.addEventListener("change",function(){this.checked?ly.addTo(map):map.removeLayer(ly)})};
  tg("vgIso",iso);tg("vgBuf",buf);tg("vgOv",ov);
 });
}
function init(){var el=$("mapNetAll");if(!el||NS||!Lf||!NA)return;
 var map=Lf.map(el,{minZoom:8}).setView(VIEW.hcm.c,VIEW.hcm.z);
 NS={map:map,g:{},G:{}};
 if(window.Geo&&window.GEO){["hcm","hn"].forEach(function(c){if(!GEO[c])return;var G=Geo.init(map,c,{nolegend:true,ext:false});NS.G[c]=G;[G.dist,G.ward,G.lines,G.ext,G.cur,G.curW,G.cat].forEach(function(l){if(l&&map.hasLayer(l))map.removeLayer(l)})});
  NS.G.hcm&&NS.G.hn&&(NS.baseCtl=true)}
 else Lf.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:16,attribution:"Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors"}).addTo(map);["lines","stn","ring","pole","e5","t800","t1k"].forEach(function(k){NS.g[k]=Lf.layerGroup()});
 ["lines","stn","ring","pole","e5","t800","t1k","dist","ward","cur","curW"].forEach(function(k){var c=$("na_"+k);if(c)c.addEventListener("change",sync)});
 $("naCity").addEventListener("change",function(){city=this.value;build()});
 document.querySelectorAll("#naSimCtl [data-sim]").forEach(function(b){b.addEventListener("click",function(){drawSim(this.getAttribute("data-sim"))})});
 txt();build();drawSim("l1_m1d")}
function render(){txt();if(NS){build();drawSim(curSim)}}
var lb=$("lang");if(lb)lb.addEventListener("click",function(){setTimeout(function(){L=document.documentElement.lang==="vi"?"vi":"en";render()},30)});
txt();
var lazy=function(id,fn){var el=$(id);if(!el)return;if(!("IntersectionObserver" in window)){fn();return}var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();fn()}},{rootMargin:"300px"});o.observe(el)};
lazy("mapNetAll",init);lazy("mapVg",vgMap);
window.XNA=function(){return NS};
})();
