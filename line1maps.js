"use strict";
/* Interactive Line 1 maps with full boundaries (Geo.init): (1) station-level price premia, (2) land value capture zones.
   Data: data/station_premia.json (f3_station_premia.csv, run 20261101_tonghop; 800 m premium by station, stations with >=20 listings),
   data/valhalla_geo.json (isochrones, 1,000-m buffers, TOD area outside the walk zone; run 20261115_valhalla_access). Descriptive, not causal. */
(function(){
var Lf=window.L,$=function(i){return document.getElementById(i)},L=document.documentElement.lang==="vi"?"vi":"en";
try{var s0=localStorage.getItem("lang");if(s0==="vi"||s0==="en")L=s0}catch(e){}
var T={en:{sp_h:"Station premia on the map (Metro Line 1)",sp_p:"Price premium within 800 m of each station, against listings farther away in the same 2-km cell. Green = positive (p < 0.10), red = negative, grey = not significant, hollow = fewer than 20 listings. Click a station for the estimate and 95% confidence interval; tick the layers to add boundaries, rings and the other lines.",
 pos:"Positive (p < 0.10)",neg:"Negative (p < 0.10)",ns:"Not significant",na:"Insufficient sample (<20)",est:"Premium (log points)",ci:"95% CI",pv:"p",pct:"approx.",
 r800:"800 m rings",r1k:"1,000 m rings",all:"Other metro lines",cap:"Descriptive; the gradient is conditional and not a causal effect of the Metro. The three stations with the largest positive premia (Thảo Điền–An Phú–Thủ Đức) lie in the eastern growth corridor.",
 lv_h:"Value capture zones (Metro Line 1)",lv_p:"The two bases used in the LVC arithmetic: the union of 1,000-m station buffers (35.1 km², an upper bound from the legal maximum) and the 10-minute walking zone on the OSM network (13.4 km²). Red = TOD area outside the walking zone. Switch on boundaries and rings as on the other maps.",
 iso:"10-min walk zones (13.4 km²)",buf:"1,000-m buffers (35.1 km²)",ov:"TOD area outside the walk zone",stn:"Stations",lvcap:"Zones are geographic bases for the scenario arithmetic, not approved TOD boundaries."},
vi:{sp_h:"Chênh lệch giá theo ga trên bản đồ (Metro số 1)",sp_p:"Chênh lệch giá trong 800 m quanh từng ga so với tin ở xa hơn trong cùng ô 2 km. Xanh = dương (p < 0,10), đỏ = âm, xám = chưa có ý nghĩa, rỗng = dưới 20 tin. Bấm vào ga để xem ước lượng và KTC 95%; bật lớp để thêm ranh hành chính, vành và các tuyến khác.",
 pos:"Dương (p < 0,10)",neg:"Âm (p < 0,10)",ns:"Chưa có ý nghĩa",na:"Mẫu không đủ (<20)",est:"Chênh lệch (điểm log)",ci:"KTC 95%",pv:"p",pct:"xấp xỉ",
 r800:"Vành 800 m",r1k:"Vành 1.000 m",all:"Các tuyến metro khác",cap:"Mang tính mô tả; độ dốc là có điều kiện, không phải tác động nhân quả của Metro. Ba ga có chênh lệch dương lớn nhất (Thảo Điền, An Phú, Thủ Đức) nằm ở hành lang phía Đông.",
 lv_h:"Vùng tính LVC (Metro số 1)",lv_p:"Hai cơ sở diện tích dùng trong phép tính LVC: hợp vòng 1.000 m quanh ga (35,1 km², cận trên theo mức tối đa pháp lý) và vùng đi bộ 10 phút trên mạng OSM (13,4 km²). Đỏ = vùng TOD nằm ngoài vùng đi bộ. Bật ranh hành chính và vành như các bản đồ khác.",
 iso:"Vùng đi bộ 10 phút (13,4 km²)",buf:"Vòng 1.000 m (35,1 km²)",ov:"Vùng TOD nằm ngoài vùng đi bộ",stn:"Nhà ga",lvcap:"Các vùng là cơ sở địa lý cho phép tính kịch bản, không phải ranh TOD đã duyệt."}};
var nf=function(x,k){if(x==null)return"–";var v=(+x).toFixed(k==null?3:k);return L==="vi"?v.replace(".",","):v};
var SP=null,LV=null,PREM=null,VG=null,SPX=[];
function txt(){var t=T[L];document.querySelectorAll("[data-l1]").forEach(function(n){var k=n.getAttribute("data-l1");if(t[k]!=null)n.textContent=t[k]})}
function cls(s){if(s.est==null)return"na";if(s.p<0.1)return s.est>0?"pos":"neg";return"ns"}
var COL={pos:"#1B7837",neg:"#B2182B",ns:"#9aa3ad",na:"#ffffff"};
function boundaryCtl(map,G,prefix,layers){
 return}
function drawSP(){if(!PREM)return;var t=T[L];var gs=[];if(SP)gs.push(SP.grp);SPX.forEach(function(g){gs.push(g)});gs.forEach(function(G){G.clearLayers()});
 gs.forEach(function(G){PREM.forEach(function(s){var c=cls(s),m=Lf.circleMarker([s.lat,s.lng],{radius:c==="na"?6:7+Math.min(8,Math.abs(s.est||0)*14),color:"#111",weight:1.2,fillColor:COL[c],fillOpacity:c==="na"?1:.9});
  var nm=L==="vi"?s.vi:s.en,body="<b>"+nm+"</b> ("+s.id+")<br>"+(s.est==null?t.na:t.est+": <b>"+nf(s.est,3)+"</b> ("+t.pct+" "+nf((Math.exp(s.est)-1)*100,1)+"%)<br>"+t.ci+": "+nf(s.lo,3)+" … "+nf(s.hi,3)+"<br>"+t.pv+" = "+(s.p<0.001?"<0.001":nf(s.p,3)));
  m.bindPopup(body).bindTooltip(nm+(s.est==null?"":" ("+(s.est>0?"+":"")+nf(s.est,2)+")"),{permanent:true,direction:"right",offset:[6,0],className:"stl"});m.addTo(G)})});
 var lg=$("spLg");if(lg)lg.innerHTML=["pos","neg","ns","na"].map(function(k){return"<span><i class='dot' style='background:"+COL[k]+";border:1px solid #111'></i>"+t[k]+"</span>"}).join("")}
function mkMap(id,view){var el=$(id);if(!el)return null;
 var map=Lf.map(el,{minZoom:9}).setView(view,12);var G=Geo.init(map,"hcm",{nolegend:true,bands:false,cat:true,ext:false});
 return{map:map,G:G,el:el}}
function initSP(){var el=$("mapSP");if(!el||SP||!Lf||!window.Geo)return;
 fetch("data/station_premia.json").then(function(r){return r.json()}).then(function(P){PREM=P;
  var o=mkMap("mapSP",[10.81,106.75]);if(!o)return;SP=o;SP.grp=Lf.layerGroup().addTo(o.map);
  var N=window.NETALL&&NETALL.hcm;SP.other=Lf.layerGroup();
  if(N)N.lines.forEach(function(l){if(l.code==="h-1a")return;l.ls.forEach(function(seg){Lf.polyline(seg,{color:l.st==="uc"?"#dc2626":"#64748b",weight:1.4,opacity:.7,dashArray:l.st==="uc"?"7 5":"2 5",interactive:false}).addTo(SP.other)})});
  SP.r8=Lf.layerGroup();SP.r1=Lf.layerGroup();PREM.forEach(function(s){Lf.circle([s.lat,s.lng],{radius:800,color:"#d97706",weight:1,fillOpacity:.05,interactive:false}).addTo(SP.r8);Lf.circle([s.lat,s.lng],{radius:1000,color:"#2563eb",weight:1,dashArray:"4 4",fill:false,interactive:false}).addTo(SP.r1)});
  SP.r8.addTo(o.map);
  var bind=function(id,get){var c=$(id);if(!c)return;c.addEventListener("change",function(){var l=get();if(!l)return;if(c.checked)l.addTo(o.map);else o.map.removeLayer(l)})};
  bind("spDist",function(){return o.G.dist});bind("spWard",function(){return o.G.ward});bind("spCur",function(){return o.G.cur});bind("spCurW",function(){return o.G.curW});bind("spR8",function(){return SP.r8});bind("spR1",function(){return SP.r1});bind("spOther",function(){return SP.other});
  drawSP();setTimeout(function(){o.map.invalidateSize()},200)})}
function initLV(){var el=$("mapLV");if(!el||LV||!Lf||!window.Geo)return;
 fetch("data/valhalla_geo.json").then(function(r){return r.json()}).then(function(V){VG=V;
  var o=mkMap("mapLV",[10.81,106.75]);if(!o)return;LV=o;var map=o.map;
  LV.iso=Lf.geoJSON(V.iso,{style:{color:"#16a34a",weight:1.5,fillColor:"#16a34a",fillOpacity:.22}}).addTo(map);
  LV.buf=Lf.geoJSON(V.buf,{style:{color:"#2563eb",weight:1.5,dashArray:"5 4",fillColor:"#2563eb",fillOpacity:.08}}).addTo(map);
  LV.ov=Lf.geoJSON(V.ov,{style:{color:"#dc2626",weight:1.2,fillColor:"#dc2626",fillOpacity:.22}}).addTo(map);
  LV.stn=Lf.layerGroup().addTo(map);(window.NETALL&&NETALL.hcm?NETALL.hcm.stations.filter(function(s){return s.code==="h-1a"}):[]).forEach(function(s){Lf.circleMarker([s.lat,s.lng],{radius:4.5,color:"#0079b8",weight:2,fillColor:"#fff",fillOpacity:1}).bindTooltip(s.n,{direction:"right"}).addTo(LV.stn)});
  LV.other=Lf.layerGroup();var N=window.NETALL&&NETALL.hcm;if(N)N.lines.forEach(function(l){if(l.code==="h-1a")return;l.ls.forEach(function(seg){Lf.polyline(seg,{color:l.st==="uc"?"#dc2626":"#64748b",weight:1.4,opacity:.7,dashArray:l.st==="uc"?"7 5":"2 5",interactive:false}).addTo(LV.other)})});
  var bind=function(id,get){var c=$(id);if(!c)return;c.addEventListener("change",function(){var l=get();if(!l)return;if(c.checked)l.addTo(map);else map.removeLayer(l)})};
  bind("lvIso",function(){return LV.iso});bind("lvBuf",function(){return LV.buf});bind("lvOv",function(){return LV.ov});bind("lvStn",function(){return LV.stn});bind("lvDist",function(){return o.G.dist});bind("lvWard",function(){return o.G.ward});bind("lvCur",function(){return o.G.cur});bind("lvOther",function(){return LV.other});
  setTimeout(function(){map.invalidateSize()},200)})}
function loadPrem(cb){if(PREM)return cb();fetch("data/station_premia.json").then(function(r){return r.json()}).then(function(P){PREM=P;cb()})}
function initSP3(){var el=$("mapSP3");if(!el||el._i||!Lf||!window.Geo)return;el._i=1;
 loadPrem(function(){var o=mkMap("mapSP3",[10.81,106.75]);var g=Lf.layerGroup().addTo(o.map);SPX.push(g);drawSP();
  var bd=Lf.layerGroup();PREM.forEach(function(s){Lf.circle([s.lat,s.lng],{radius:800,color:"#d97706",weight:1,fillOpacity:.05,interactive:false}).addTo(bd)});bd.addTo(o.map);
  var lg=$("spLg3");if(lg)lg.innerHTML=$("spLg")?$("spLg").innerHTML:"";
  setTimeout(function(){o.map.invalidateSize()},200)})}
var L2I=0;
function initL2(id){var el=$(id);if(!el||el._i||!Lf||!window.Geo||!window.NETALL)return;el._i=1;
 var o=mkMap(id,[10.81,106.72]),map=o.map,N=NETALL.hcm,C={"h-1a":"#0079b8","h-2a":"#dc2626"};
 N.lines.forEach(function(l){if(!C[l.code])return;l.ls.forEach(function(seg){Lf.polyline(seg,{color:C[l.code],weight:l.code==="h-1a"?4:3,dashArray:l.code==="h-2a"?"8 5":null,opacity:.9}).bindPopup("<b>"+(l.name||l.code)+"</b>").addTo(map)})});
 N.stations.forEach(function(s){if(!C[s.code])return;Lf.circle([s.lat,s.lng],{radius:1000,color:C[s.code],weight:1,fillColor:C[s.code],fillOpacity:.05,interactive:false}).addTo(map);Lf.circleMarker([s.lat,s.lng],{radius:4.5,color:C[s.code],weight:2,fillColor:"#fff",fillOpacity:1}).bindTooltip(s.n,{direction:"right"}).addTo(map)});
 var lg=$(id+"Lg");if(lg)lg.innerHTML="<span><i class='dot' style='background:#0079b8'></i>"+(L==="vi"?"Tuyến 1 (vận hành): độ dốc −0,153":"Line 1 (operating): slope −0.153")+"</span><span><i class='dot' style='background:#dc2626'></i>"+(L==="vi"?"Tuyến 2 (đang thi công): độ dốc −0,035":"Line 2 (under construction): slope −0.035")+"</span>";
 setTimeout(function(){map.invalidateSize()},200)}
function render(){txt();drawSP();["mapL2a","mapL2b"].forEach(function(i){var e=$(i);if(e&&e._i){var l=$(i+"Lg");if(l)l.innerHTML="<span><i class='dot' style='background:#0079b8'></i>"+(L==="vi"?"Tuyến 1 (vận hành): độ dốc −0,153":"Line 1 (operating): slope −0.153")+"</span><span><i class='dot' style='background:#dc2626'></i>"+(L==="vi"?"Tuyến 2 (đang thi công): độ dốc −0,035":"Line 2 (under construction): slope −0.035")+"</span>"}})}
var lb=$("lang");if(lb)lb.addEventListener("click",function(){setTimeout(function(){L=document.documentElement.lang==="vi"?"vi":"en";render()},30)});
txt();
var lazy=function(id,fn){var el=$(id);if(!el)return;if(!("IntersectionObserver" in window)){fn();return}var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();fn()}},{rootMargin:"300px"});o.observe(el)};
lazy("mapSP",initSP);lazy("mapSP3",initSP3);lazy("mapL2a",function(){initL2("mapL2a")});lazy("mapL2b",function(){initL2("mapL2b")});lazy("mapLV",initLV);
})();
