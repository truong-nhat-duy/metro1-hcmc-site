"use strict";
/* Two interactive GIS maps (Hanoi, Ho Chi Minh City) for growth poles, planned TOD and the schematic master-plan layer. */
(function(){
var Lf=window.L;if(!Lf||!window.Geo||!window.PLAN)return;
var done={};
function make(id,city,center,zoom,opts){var el=document.getElementById(id);if(!el||done[id])return;done[id]=1;
 var map=Lf.map(el,{minZoom:7}).setView(center,zoom);Geo.init(map,city,{nolegend:true});
 // Poles and axes ON by default; rings, hubs and stations OFF (explicit in the control panel).
 var planOpts=Object.assign({on:true,city:city,z:true,a:true,po:true,tp:false,r:false,h:false,st:false,rl:false},opts||{});
 PLAN.attach(map,Object.assign({pos:"topright",tod:true},planOpts));
 var tg=function(id,fn){var c=document.getElementById(id);if(!c)return;c.addEventListener("change",function(){var g=fn();if(this.checked)g.addTo(map);else map.removeLayer(g)})};
 // Growth-pole markers (circles in PLAN.GRAPH for poles and hubs) stay on by default through z/a.
 setTimeout(function(){map.invalidateSize()},300);return map}
function go(){make("mapPlanHn","hn",[21.03,105.80],10);make("mapPlanHcm","hcm",[10.80,106.72],10)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
