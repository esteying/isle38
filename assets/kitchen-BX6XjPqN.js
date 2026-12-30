import{ah as Dt,aj as Me,ag as le,b1 as to,ar as Vo,cf as Vt,cg as Rt,ch as nt,aH as Ro,ci as Mt,aG as jo,c2 as Bo,at as tt,a9 as H,aJ as oo,aK as no,aa as st,ab as pe,br as so,b0 as rt,cj as jt,aT as ro,ck as ao,ao as co,aU as Fo,as as de,cl as Bt,ad as Q,cm as Ao,cn as Lo,bv as io,co as _o,cp as To,aX as Uo,an as No,aY as lo,cq as it,cr as Wo,cs as Io,aB as fo,aE as uo,ct as Eo,ap as Ft,aS as Yo}from"./section-CpoXITOn.js";import{n as Ko,a as Xo}from"./tail-CVnoDkDU.js";import{s as Ho}from"./pineapple-BaZxTBia.js";function ze(e,s,t,o,n,r,i=2,f={}){return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:n,seconds:r,faces:i,...f}}function Go(e){const s=o=>{const n=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+1)];return(r[1]-n[1])/(r[0]-n[0])},t=[];for(let o=1;o<e.length;o++){const[n,r]=e[o-1],[i,f]=e[o];for(let a=0;a<4;a++){const l=a*.25,c=1-l;t.push([n+(i-n)*l,c*c*(1+2*l)*r+l*l*(1+2*c)*f+l*c*(i-n)*(c*s(o-1)-l*s(o))])}}return[...t,e.at(-1)]}function qe(e,s,t,o,n,r,i,f={}){f.pitcher&&(r=Go(r));const[a,l]=r.at(-1);return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:["饮品"],ml:n,rim:a/1e3,radius:l/1e3,profile:r,color:i,...f}}const O={73:ze(129,77,26,["捏住角签揭开封膜"],["缺口侧","脂线侧"],6.5,2,{bare:[.113,.054,.0168]}),74:ze(91,60,18,["撒上葱盐"],["舌尖","厚切段"],7.8,2,{postGrill:!0}),75:ze(99,84,39,["添蒜蓉"],["扇贝柱","裙边"],9.3,1),76:ze(168,40,39,[],["串头肉","鸡腿肉","葱段肉","签尾肉"],3.6,4),77:ze(105,61,16,[],["卷边","颈肉"],5.2),78:ze(136,69,26,["沿骨柄抽下纸套"],["肋尖肉","肉眼","脂盖"],7.5,3),79:ze(151,76,35,["沿背线分节掀甲","挤入柠檬汁"],["虾腹","虾尾"],6.1,2,{postGrill:!0}),80:ze(84,92,42,["掀开硬盖"],["甜玉米","焦香芝士","奶油玉米"],9,1),81:ze(112,51,14,["刷上照烧汁"],["菇帽","菇身"],5.4),82:ze(129,47,16,["撕开纸腰封"],["左边一支","中间一支","右边一支"],4.7),83:ze(87,87,14,["沿果纤刷蜜"],["左瓣","前瓣","右瓣","后瓣"],4.2),84:ze(66,64,34,["在菌褶间放黄油"],["菇冠","菇柄侧"],8.3,1),97:qe(135,87,123,[],0,[[6,31],[10,35],[21,39],[37,41],[56,39.5],[78,33],[95,26.5],[105,25],[117,27],[120,28]],16753178,{spout:[-48,122,1],pitcher:!0}),98:qe(75,75,137,[],0,[[11,29.6],[13,31],[36,31.8],[104,34.4],[136,35.2]],14349815),99:qe(75,75,148,["夹入白桃片","回旋搅拌"],260,[[9,27],[12,28],[144,35]],16100420),100:qe(69,91,201,["向外扳开钢扣","向上拔出软木塞"],350,[[5,26],[11,29.5],[119,29.5],[135,26],[148,15],[155,11.5],[189,11.5]],11146300,{sealed:!0}),101:qe(63,63,123,["抬拉环 · 压下金属舌"],300,[[4,24],[10,29.8],[106,29.8],[117,25],[121,25]],16746105,{sealed:!0,spout:[-14,121,0]}),102:qe(120,106,182,["拔开椰顶拉片","撕开吸管纸套","插入粗吸管"],280,[[17,25],[33,38],[74,40],[90,33],[110,12],[115,6]],15525319,{sealed:!0,straw:!0}),103:qe(77,77,154,["沿冰块淋入浓缩","转匙搅拌"],270,[[10,29],[13,32],[54,33],[153,35]],16310980,{ice:3,sealed:!0,recipe:{step:0,id:106,ml:36}}),104:qe(124,97,66,["推奶拉花"],162,[[7,20],[9,24],[17,33],[29,39],[45,43],[64,44]],10706994,{sealed:!0,recipe:{step:0,id:103,ml:44}}),105:qe(95,95,89,["轻敲粉筛","茶筅击拂","沿杯壁淋入抹茶"],188,[[14,15],[20,27],[30,34],[43,37],[87,41]],6521396,{sealed:!0,recipe:{step:2,id:105,ml:32,base:103}}),106:qe(134,98,137,["放入方糖","转匙搅拌"],360,[[5,40],[10,45],[19,45.5],[58,38],[79,30],[105,26],[122,27],[134,31]],4922634,{spout:[-48,136,0],pitcher:!0}),107:qe(65,65,136,["旋起防拆盖","拉耳揭开内膜"],235,[[6,24],[12,29],[82,29],[95,27],[109,19],[130,18]],13152217,{sealed:!0}),108:qe(66,55,161,["撕开吸管套","拉长吸管","向下刺破铝膜"],230,[[4,28],[99,28],[112,16]],7619115,{sealed:!0,straw:!0})};O[79].bare=[.14,.086,.039];O[80].bare=[.084,.084,.042];const C=(e,s=0,t=1)=>Math.max(s,Math.min(t,e)),Zo=Math.PI*2,Be=1e-8,Te=e=>Number.isFinite(e)?e:0;function Ce(e){const s=O[e.id];return s&&(e.seed??(e.seed=1),e.progress??(e.progress=0),e.step??(e.step=0),e.removed??(e.removed=[]),s.faces?(e.face??(e.face=0),e.heat??(e.heat=Array(s.faces).fill(0)),e.sears??(e.sears=[]),e.fat??(e.fat=1),e.moisture??(e.moisture=[1,1,1,1].slice(0,s.faces)),e.drips??(e.drips=0),e.temp??(e.temp=0)):(e.ml??(e.ml=e.liquid?Object.values(e.liquid).reduce((t,o)=>t+o,0):s.ml),e.liquid??(e.liquid=e.ml>0?{[s.recipe?.base||e.id]:e.ml}:{}),e.ice??(e.ice=s.ice||0),e.lime??(e.lime=!1),e.mix??(e.mix=1),e.tilt??(e.tilt=0),e.foam??(e.foam=0),e.swirl??(e.swirl=0),e.lastPour??(e.lastPour=+e.id),e.pulse??(e.pulse=0),e.jet??(e.jet=0),e.lipWet??(e.lipWet=0),e.hit??(e.hit=[0,0]),e.sipCount??(e.sipCount=0),e.lime&&(e.limeSettled??(e.limeSettled=e.ml>146||e.sipCount>0)),s.recipe&&(e.reserve??(e.reserve=e.ml<=0&&e.step>s.recipe.step?0:s.recipe.ml),At(e)))),e}function At(e){const s=O[e.id]?.recipe;if(!s||e.ml==null||e.reserve==null)return 0;const t=C(e.step+e.progress-s.step),o=s.ml*C((t-.13)/.8),n=Math.min(e.reserve,Math.max(0,o-(s.ml-e.reserve)),Math.max(0,at(e)-e.ml));if(n>Be&&(e.ml+=n,e.reserve-=n,e.reserve<Be&&(e.reserve=0),e.liquid[s.id]=(e.liquid[s.id]||0)+n,e.lastPour=s.id,e.pulse=1,e.mix=0),+e.id==103&&e.step>0){const r=C(e.step-1+e.progress);r>(e.stirred||0)&&(e.mix=Math.max(e.mix,r),e.stirred=r,e.swirl=1)}return n>Be?n:0}function zt(e){const s=O[e.id]?.faces;return!!s&&e.heat?.length>=s&&e.heat.slice(0,s).every(t=>t>=1)}function Oo(e){Ce(e);const s=O[e.id]?.faces||1;return s<2||!O[e.id].postGrill&&e.step<O[e.id].steps.length?!1:(e.face=(e.face+1)%s,!0)}function Lt(e){const s=e.face||0;return+e.id==76?s*Math.PI/2:s===2?Math.PI/2:s*Math.PI}function Jo(e,s){const t=l=>(Te(l)/.012%1+1)%1,o=t(e.x),n=t(e.z),r=Te(e.angle)%Zo,i=e.face,f=(l,c)=>Math.min(Math.abs(l-c),1-Math.abs(l-c))<.035;let a=e.sears.find(l=>l.f===i&&Math.abs(l.a-r)<.014&&f(l.x,o)&&f(l.z,n));if(!a){if(a={f:i,a:r,x:o,z:n,d:0},+e.id==73){const l=C(.5*(e.heat[0]+e.heat[1]-s));a.sx=1-.05*l,a.sz=1-.085*l}if(e.sears.push(a),e.sears.length>48){let l=0;for(let c=1;c<e.sears.length-1;c++)e.sears[c].d<e.sears[l].d&&(l=c);e.sears.splice(l,1)}}a.d+=s}function Qo(e,s,t=1,o=!1){Ce(e);const n=O[e.id];if(!n?.faces||!n.postGrill&&e.step<n.steps.length||s<=0)return{ready:!1,drip:!1,sizzle:0};const r=zt(e),i=e.face,f=C(Math.hypot(Te(e.x),Te(e.z))/.17),a=C(t)*(1.08-.48*f*f);e.temp+=(a-e.temp)*(1-Math.exp(-s*(a>e.temp?1.05:.32)));const l=a*(i===2&&+e.id==78?2.9:1)/n.seconds,c=e.heat[i],u=Math.max(0,Math.min(s*l,(o?1.22:3)-c));e.heat[i]=c+u,u>0&&(Jo(e,u),e.moisture[i]=Math.exp(-1.5*e.heat[i]));const m=e.fat,p=e.id>=81?.085:e.id===75?.21:.32;e.fat=Math.max(.02,e.fat-p*u*C((e.heat[i]-.18)*2.8));const d=Math.max(0,Math.floor((1-e.fat)*15)-Math.floor((1-m)*15));return e.drips+=d,{ready:!r&&zt(e),drip:d>0,sizzle:C(e.temp*(e.moisture[i]*.75+e.fat*.25)),burnt:e.heat[i]>=1.68}}const lt=new Map;function Pe(e){const s=+(e?.id??e);if(lt.has(s))return lt.get(s);const t=O[s].profile,o=[];let n=0;for(let i=1;i<t.length;i++){const[f,a]=t[i-1],[l,c]=t[i],u=Math.ceil(l-f),m=(l-f)/u;for(let p=0;p<u;p++){const d=f+(p+.5)*m,h=a+(c-a)*(p+.5)/u,x=Math.PI*h*h*m*.001;n+=x,o.push({y:d,r:h,dv:x,dy:m,ml:n})}}const r={samples:o,ml:n,min:t[0][0],max:t.at(-1)[0],radius:Math.max(...t.map(i=>i[1]))};return lt.set(s,r),r}function ge(e,s){const t=O[e.id].profile;if(s<=t[0][0])return t[0][1];for(let o=1;o<t.length;o++)if(s<=t[o][0]){const[n,r]=t[o-1],[i,f]=t[o];return r+(f-r)*(s-n)/(i-n)}return t.at(-1)[1]}function po(e,s,t,o){let n=0;for(const r of e){const i=(o-r.y*t)/(s*r.r);i>=1?n+=r.dv:i>-1&&(n+=r.dv*(Math.acos(-i)+i*Math.sqrt(1-i*i))/Math.PI)}return n}function mo(e){return(e.ice||0)*11.85+(e.lime?7.1:0)}function at(e,s=e.tilt||0){const t=Pe(e);let o=t.ml;if(Math.abs(s)>1e-5){const n=Math.abs(Math.sin(s)),r=Math.cos(s),i=O[e.id];o=po(t.samples,n,r,(r*i.rim-n*i.radius)*1e3)}return Math.max(0,o-mo(e))}function Ve(e,s=e.tilt||0){const t=Pe(e),o=C(e.ml+Math.min(mo(e),e.ml*1.2),0,t.ml);if(Math.abs(s)<1e-5){if(!o)return t.min/1e3;const a=t.samples.find(l=>l.ml>=o);return(a?a.y+a.dy*(.5+(o-a.ml)/a.dv):t.max)/1e3}const n=Math.abs(Math.sin(s)),r=Math.cos(s);let i=Math.min(t.min*r,t.max*r)-n*t.radius,f=Math.max(t.min*r,t.max*r)+n*t.radius;for(let a=0;a<17;a++){const l=(i+f)/2;po(t.samples,n,r,l)<o?i=l:f=l}return(i+f)/2e3}function Ue(e){const s=O[e?.id];return!!s?.profile&&!(e.crushed>0)&&(!s.sealed||(e.step||0)>=s.steps.length)}function Fe(e){let s=0,t=0,o=0,n=0;for(const[r,i]of Object.entries(e.liquid||{})){const f=O[r]?.color||16776426,a=i*(+r==98?.18:+r==106?4.3:+r==105?3.8:1);s+=(f>>>16)*a,t+=(f>>>8&255)*a,o+=(f&255)*a,n+=a}return n?Math.round(s/n)<<16|Math.round(t/n)<<8|Math.round(o/n):O[e.id]?.color}function ho(e,s=e.tilt||0){Ce(e);const t=O[e.id],[o,n,r]=t.spout||[-t.radius*1e3,t.rim*1e3,0],i=Math.sin(s),f=Math.cos(s),a=(o*f-n*i)/1e3,l=(o*i+n*f)/1e3,c=+e.id==101?.0209:t.radius,u=+e.id==107?.0036:0,m=Math.max(0,Ve(e,s)-(t.rim*f-c*i)-u),p=Math.sqrt(2*9.81*m),d=Math.min(.68,p*.62),h=C(s-1.06,0,1.2),x=!Ue(e)||t.straw||e.ml<Be||m<5e-5?0:Math.min(135,p*(t.pitcher?156:e.id==107?48:93))*C(e.ml/8,.32,1);return{x:a,y:l,z:r/1e3,vx:-d*Math.cos(h),vy:-.03-d*Math.sin(h),vz:0,rate:x,color:Fe(e)}}function $o(e,s,t){const o=Ve(s,0),n=t.y+o,r=(e.vy+Math.sqrt(e.vy*e.vy+19.62*Math.max(0,e.y-n)))/9.81,i=e.x+e.vx*r-t.x,f=e.z+e.vz*r-t.z,a=Math.max(.001,ge(s,o*1e3)*.001-.00128),l=Math.min(1,a/Math.max(1e-4,Math.hypot(i,f))),c=t.angle||0,u=Math.cos(c),m=Math.sin(c);return[l*(i*u-f*m),l*(i*m+f*u)]}function _t(e,s){const t=C(s,0,e.ml);if(!t)return 0;const o=(e.ml-t)/e.ml;for(const n in e.liquid)e.liquid[n]*=o,e.liquid[n]<Be&&delete e.liquid[n];return e.ml=Math.max(0,e.ml-t),e.ml<Be&&(e.ml=0),t}function en(e,s,t,o=0,n=0){const r=typeof e=="number";if(!r&&e&&Ce(e),s&&Ce(s),e===s||!e||!Number.isFinite(t)||t<=0||!r&&(!Ue(e)||O[e.id].straw))return{sent:0,added:0,spill:0};const i=Math.min(t,r?t:e.ml),f=s&&Ue(s)?Math.min(i,Math.max(0,at(s)-s.ml)):0;if(f>Be){const a=r?{[e]:f}:e.liquid,l=r?f:e.ml;let c=e.id||e,u=0;for(const[h,x]of Object.entries(a))s.liquid[h]=(s.liquid[h]||0)+f*x/l,x>u&&(c=+h,u=x);s.ml>0&&Object.keys(s.liquid).length>1&&(s.lastPour!==c?s.mix=0:s.mix=Math.max(0,s.mix-f*.001)),s.lastPour=c,s.hit=[Te(o),Te(n)],s.ml+=f,s.lime&&s.ml>146&&(s.limeSettled=!0),s.pulse=1,s.jet=C(Math.max(s.jet,.58+Math.min(.42,f*.17)));const m=Math.hypot(s.hit[0],s.hit[1]),p=1-.78*C(m/O[s.id].radius)**2,d=(s.liquid[98]||s.liquid[101]||0)>0;s.foam=C(s.foam+f*p*(d?.009:.001)*(s.ice?1.26:.68))}return r||(_t(e,i),i>Be&&(e.lipWet=1)),{sent:i,added:f,spill:i-f}}function tn(e,s){Ce(e);const t={spill:0,changed:!1};if(!Ue(e))return t;if(s==="stir")e.swirl=1,e.mix=C(e.mix+.35);else{if(O[e.id].radius<.024)return t;if(s==="ice"&&e.ice<3)e.ice=3,e.dropIce=.57;else if(s==="lime"&&!e.lime)e.lime=!0,e.limeSettled=e.ml>146,e.dropLime=.42;else return t}return e.pulse=1,{changed:!0,spill:_t(e,Math.max(0,e.ml-at(e)))}}function on(e,s=32){return Ce(e),!Ue(e)||!Number.isFinite(s)||s<=0||e.ml<=0||e.strawY!=null&&e.strawY>Ve(e)?0:(e.sipCount++,e.pulse=1,_t(e,s))}const nn={99:["舀起白桃片","再舀一片白桃","舀起杯底的白桃"],101:["捏扁空罐"],102:["移开吸管，掀开椰顶","沿内壁刮取椰肉"],107:["刮取瓶壁的酸奶","舀起瓶底的蓝莓"],108:["沿折线压扁纸盒"]};function xo(e){return!e||!Ue(e)||e.ml>.005||e.step<O[e.id].steps.length?"":nn[e.id]?.[e.finishStep||0]||""}function sn(e){const s=xo(e);return s?(e.finishStep=(e.finishStep||0)+1,(+e.id==101||+e.id==108)&&(e.crushed=.01),+e.id==102&&e.finishStep===1&&(e.lidLift=.01),s):""}function rn(e,s){!O[e.id]?.profile||s<=0||(e.ml==null&&Ce(e),e.dropIce>0&&(e.dropIce=Math.max(0,e.dropIce-s)),e.dropLime>0&&(e.dropLime=Math.max(0,e.dropLime-s)),e.crushed&&(e.crushed=C(e.crushed+s*2.23)),e.lidLift&&(e.lidLift=C(e.lidLift+s*1.47)),e.mix=C(1-(1-e.mix)*Math.exp(-s*(.12+e.swirl*2.5))),e.pulse=Math.max(0,e.pulse-s*1.5),e.jet=Math.max(0,(e.jet||0)-s*3.91),e.lipWet=Math.max(0,(e.lipWet||0)-s*.286),e.foam=Math.max(0,e.foam-s*.15),e.swirl=Math.max(0,e.swirl-s*.65))}function an(e,s){const t=[];function o(n){if(n.visible){if(n.userData.part===s){t.push(n);return}for(const r of n.children)o(r)}}return o(e),t}function $s(e,s){const t=new Dt;e.updateWorldMatrix(!0,!0);const o=new Me().copy(e.matrixWorld).invert(),n=new Me,r=new le;for(const a of an(e,s))a.traverseVisible(l=>{if(!l.geometry||l.userData.fx)return;n.multiplyMatrices(o,l.matrixWorld);const c=l.geometry.attributes.position;for(let u=0;u<c.count;u++)l.isMesh?l.getVertexPosition(u,r):r.fromBufferAttribute(c,u),t.expandByPoint(r.applyMatrix4(n))});if(t.isEmpty())return null;const i=t.getCenter(new le),f=t.getSize(new le);return{center:{x:i.x,y:t.min.y,z:i.z},size:[f.x,f.z,f.y].map(a=>Math.max(.002,a))}}function cn(e,s){const t=new to;if(t.name=e.name+" · 分切",s.empty)return t;function o(i){if(Number.isInteger(i.userData.part))return!s.removed.includes(i.userData.part);for(const f of[...i.children])o(f)||i.remove(f);return i.children.length?!0:(i.geometry&&!i.geometry.userData.shared&&i.geometry.dispose(),!1)}if(!o(e))return t;const n=new Dt;e.updateWorldMatrix(!0,!0);const r=new le;if(e.traverseVisible(i=>{if(!(!i.geometry||i.userData.fx))for(let f=0;f<i.geometry.attributes.position.count;f++)i.isMesh?i.getVertexPosition(f,r):r.fromBufferAttribute(i.geometry.attributes.position,f),n.expandByPoint(r.applyMatrix4(i.matrixWorld))}),!n.isEmpty()){const i=n.getCenter(r);e.position.set(-i.x,-n.min.y,-i.z)}return t.add(e),t.userData={...e.userData},t}const B=Math.PI,L=B*2,v=Math.sin,S=Math.cos,oe=(e=0,s=0,t=0)=>new le(e,s,t),Z=(e,s,t)=>e+(s-e)*t;function ne(e){let s=e|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function De(e){return e.userData.shared=!0,e}function I(e=null,s=0,t=0,o=0){const n=new to;return n.position.set(s,t,o),e&&e.add(n),n}function Ae(e){const s=I(),t=I(s);return s.name=e,t.scale.setScalar(.001),{root:s,base:t}}function ye(e,s,t,o=0,n=0,r=0){if(s.removed?.includes(t))return null;const i=I(e,o,n,r);return i.userData.part=t,i.name="bite-"+t,i}function G(e,s=.45,t=0,o={}){const n=new Vo({color:e,roughness:s,metalness:t,...o});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const ft=new Map;function Y(e,s=.45,t=0){const o=[e,s,t].join();return ft.has(o)||ft.set(o,De(G(e,s,t))),ft.get(o)}function N(e,s,t,o=0,n=0,r=0,i=0){const f=new Ro(s,typeof t=="number"?Y(t):t);return f.position.set(o,n,r),f.renderOrder=i,e?.add(f),f}function me(e,s=48,t=0,o=L){return new Bo(e.map(([n,r])=>new tt(r,n)),s,t,o)}function he(e,s,t,o=48,n=0,r=0,i=0,f=0){return N(e,me(t,o),s,n,r,i,f)}function $(e,s,t,o,n,r=48,i=0,f=0,a=0,l=6){const c=N(e,new Vt(t,o,l,r),s,i,n,f,a);return c.rotation.x=-B/2,c}function ke(e,s,t,o,n,r,i,f=18,a=0,l=t){return N(e,new Mt(t,l,o,f),s,n,r,i,a)}function ue(e,s,t,o,n,r=0,i=0,f=0,a=0,l=0,c=2){return N(e,a?new Rt(t,o,n,c,a):new nt(t,o,n),s,r,i,f,l)}const ut=new Map;function Xe(e){return ut.has(e)||ut.set(e,De(new so(1,e,Math.max(4,Math.round(e*.68))))),ut.get(e)}function Se(e,s,t,o,n,r,i,f,a=12,l=0){const c=N(e,Xe(a),s,t,o,n,l);return c.scale.set(r,i,f),c}function ve(e,s,t,o,n=18,r=6,i=!1,f=0){const a=new rt(t.map(l=>l.isVector3?l:oe(...l)),i);return N(e,new jt(a,n,o,r,i),s,0,0,0,f)}function Ne(e,s,t,o){const n=new st;return n.setAttribute("position",new pe(e,3)),s&&n.setIndex(s),t&&n.setAttribute("uv",new pe(t,2)),o&&n.setAttribute("color",new pe(o,3)),n.computeVertexNormals(),n}function J(e,s,t,o=!1){const n=[],r=[],i=[];for(let f=0;f<=s;f++)for(let a=0;a<=e;a++){const l=a/e,c=f/s;if(n.push(...t(l,c,a,f)),i.push(l,c),a===e||f===s)continue;const u=f*(e+1)+a,m=u+1,p=u+e+1,d=p+1;o?r.push(u,p,m,m,p,d):r.push(u,m,p,m,d,p)}return Ne(n,r,i)}function _e(e,s){const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=s(t.getX(o),t.getY(o),t.getZ(o),o);t.setXYZ(o,...n)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function se(e,s,t,o=0){if(!t.length)return null;const n=jo(t,!1);for(const r of t)r.userData.shared||r.dispose();return N(e,n,s,0,0,0,o)}function ie(e,s,t,o,n=6,r=0,i=null){if(t<=0)return null;const f=i||Xe(n),a=f.getAttribute("position"),l=[],c=[],u=[],m=new Me,p=new oo,d=new no,h=oe(),x=oe(),M=oe(),b=new H;for(let y=0;y<t;y++){const g=o(y);if(!g)continue;const[w,z,q,k,D=k,V=k,P=0,R=0,F=0,j]=g,A=l.length/3;m.compose(h.set(w,z,q),p.setFromEuler(d.set(P,R,F)),x.set(k,D,V)),j!=null&&b.set(j);for(let W=0;W<a.count;W++)M.fromBufferAttribute(a,W).applyMatrix4(m),l.push(M.x,M.y,M.z),j!=null&&u.push(b.r,b.g,b.b);if(f.index)for(const W of f.index.array)c.push(W+A)}return l.length?N(e,Ne(l,c.length?c:null,null,u.length?u:null),s,0,0,0,r):null}function ln(e,s,t,o=4){const n=[];for(let r=0;r<4;r++)for(let i=0;i<=o;i++){const f=(r+i/o)*B/2;n.push([(r===0||r===3?1:-1)*(e*.5-t)+t*S(f),(r<2?1:-1)*(s*.5-t)+t*v(f)])}return n}function Et(e,s,t,o=4){const n=t.map(([i,f,a,l])=>ln(f,a,l,o).map(([c,u])=>[c,i,u])),r=n[0].length;return N(e,J(r,n.length-1,(i,f,a,l)=>n[l][a%r],!0),s)}let $e;function We(){if($e)return $e;const e=256,s=ne(18301),t=new Uint8Array(e*e*4),o=Float32Array.from({length:65536},s),n=(f,a)=>o[(f&255)+((a&255)<<8)];function r(f,a,l){const c=Math.floor(f/l),u=Math.floor(a/l),m=e/l-1;let p=f/l-c,d=a/l-u;return p=p*p*(3-2*p),d=d*d*(3-2*d),Z(Z(n(c,u),n(c+1&m,u),p),Z(n(c,u+1&m),n(c+1&m,u+1&m),p),d)}for(let f=0;f<e;f++)for(let a=0;a<e;a++){const l=(f*e+a)*4,c=r(a,f,16),u=r(a,f,8),m=r(a,f,4),p=r(a,f,2);t[l]=Math.round(255*(.35*c+.23*u+.21*m+.13*p+.08*s())),t[l+1]=Math.round(255*(.35*m+.35*p+.3*s())),t[l+2]=Math.round(255*s()),t[l+3]=255}const i=De(new ro(t,e,e));return i.generateMipmaps=!0,i.minFilter=ao,i.magFilter=co,i.wrapS=i.wrapT=Fo,i.needsUpdate=!0,$e=i,$e}const qt=new WeakMap,fn=`
varying vec3 qSkin;
varying vec3 qSlope;
uniform sampler2D qField;
uniform vec4 qTexture; // amplitude, oil glints, scale, speckles
uniform vec4 qHeat;
uniform vec4 qStyle;   // sides, grate contrast, pigment, charring
uniform vec4 qSection; // lengthwise fibres, cut position, edge toast, browning rate
uniform vec3 qRoast;
#ifdef GRATE
uniform vec4 qPoses[8];
uniform vec4 qTime[8];
#endif
`,un=`
  vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;
  vec3 qFieldV=texture2D(qField,qUv).rgb;
  vec3 qDetail=texture2D(qField,qUv*2.61+vec2(.34,.26)).rgb;
  #ifdef HONEY_RING
    // The fruit wall is nearly vertical. Use its own projection instead
    // of stretching a top-face glint over the full slice thickness.
    vec3 weights=pow(abs(normalize(qSlope)),vec3(3.));
    weights/=max(.0001,dot(weights,vec3(1.)));
    qFieldV=weights.y*texture2D(qField,qSkin.xz*.0147).rgb
           +weights.x*texture2D(qField,qSkin.zy*.0152).rgb
           +weights.z*texture2D(qField,qSkin.xy*.0142).rgb;
    qDetail=mix(qDetail,qFieldV,.61);
  #endif
  float qGrain=clamp(qFieldV.r*.43+qFieldV.g*.38+qDetail.g*.19,0.,1.);
  float qNoise=(qGrain-.5)*2.;
  float qMatte=qTexture.x;
  float qStrength=0.;
  float qShade=0.;
  float qLift=0.;
  float qCut=0.;
  float qRoastedSpot=0.;
  #ifdef GRATE
    float qSides=qStyle.x;
    float qVertical=smoothstep(-.6,.6,qSlope.y);
    qStrength=qHeat.x;
    if(qSides>1.5)qStrength=mix(qHeat.x,qHeat.y,qVertical);
    if(qSides>2.5)qStrength=mix(qStrength,qHeat.z,smoothstep(.2,.86,qSlope.z));
    if(qSides>3.5){
      vec4 dirs=max(vec4(-qSlope.y,qSlope.z,qSlope.y,-qSlope.z),vec4(0.));
      qStrength=dot(qHeat,dirs)/max(.2,dot(dirs,vec4(1.)));
    }
    qStrength=clamp(qStrength*qSection.w+qNoise*.24,0.,2.4);
    qCut=(1.-smoothstep(1.93,3.11,abs(qSkin.x-qSection.y)))*smoothstep(.58,.93,abs(qSlope.x));
    float facing=1.-clamp(abs(qSlope.y),0.,1.);
    vec2 fibres=vec2(qSkin.x+.43*qSkin.z,qSkin.z+qSkin.y*1.16+1.86*sin(.17*qSkin.x+.06*qSkin.z));
    fibres+=vec2(.48,.79)*(qFieldV.rg-.43);
    vec3 muscle=texture2D(qField,fibres*vec2(.0086,.041)).rgb;
    float pressure=clamp(.54+1.93*(qFieldV.r-.49)+1.43*(qDetail.g-.48)+1.37*(muscle.g-.51),0.,1.);
    vec3 baseColour=diffuseColor.rgb;
    qLift=(muscle.g-.5)*.31+(muscle.r-.5)*.23+(qDetail.b-.5)*.127;
    qRoastedSpot=smoothstep(.561,.71,.51*qFieldV.r+.37*muscle.g+.28*qDetail.r);
    for(int j=0;j<8;j++) {
      vec4 contact=qTime[j];
      if(contact.x<.001)break;
      float touched=max(dot(qSlope.yz,vec2(-contact.y,contact.z)),0.);
      if(touched<.045)continue;
      vec4 pose=qPoses[j];
      vec2 loc=vec2(qSkin.x,qSkin.z*contact.y+qSkin.y*contact.z);
      loc=(loc+(qFieldV.rg-.45)*1.42+.34*(muscle.rg-.5)+.12*sin(loc*.72))/12.;
      vec2 world=vec2(dot(pose.xy,loc),dot(vec2(-pose.y,pose.x),loc))+pose.zw;
      vec2 grid=abs(fract(world+.5)-.5);
      float bs=.051+.113*qStrength+.071*(muscle.r-.44);
      float line=max(1.-smoothstep(.004,bs,grid.x),.38*(1.-smoothstep(.004,bs*.67,grid.y)));
      float imprint=.47+.53*smoothstep(-.94,.4,cos(floor(world.x+.5)*2.561+world.y*.314));
      float halo=.103*(1.-smoothstep(.037,bs*1.98,grid.x));
      qShade+=contact.x*touched*(imprint*line*(.13+.84*pressure)+halo);
    }
    qShade=clamp(qShade*qStyle.y*1.48,0.,.94);
    float qCooked=smoothstep(.03,1.,qStrength)*qStyle.z;
    float qTrim=smoothstep(.26,.96,qStrength)*qSection.z;
    vec3 browned=qRoast*(.88+.52*qFieldV.r+.94*(muscle.g-.5)*qSection.x);
    browned*=1.-qTrim*(.47*facing+.13*qRoastedSpot);
    browned+=vec3(.068,.021,.004)*qTrim*smoothstep(.37,.68,qDetail.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,browned,qCooked);
    #ifdef HONEY_RING
       float edge=smoothstep(33.,41.,length(qSkin.xz)+3.2*(qFieldV.g-.49));
       float dry=smoothstep(.31,.78,qFieldV.r+.27*qFieldV.g);
       float caramel=clamp(qStrength*(.16+.82*edge)*dry,0.,1.);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.432,.093,.004),caramel);
    #endif
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.037,.008,.003),qShade*.88);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.008,.002),smoothstep(1.28,2.4,qStrength)*qStyle.w);
    vec3 center=mix(baseColour,qRoast,.48*qCooked);
    diffuseColor.rgb=mix(diffuseColor.rgb,center*(.87+.31*muscle.r),qCut*.92);
    diffuseColor.rgb*=1.+qLift*qSection.x*1.54;
  #endif
  diffuseColor.rgb*=clamp(1.+qMatte*(1.16*qNoise+.32*(qDetail.b-.56)),.38,1.52);
  float qSpot=smoothstep(.65,.81,qFieldV.g*.49+qFieldV.b*.35+qDetail.r*.16);
  diffuseColor.rgb*=1.-qTexture.w*qSpot*.79;
`,pn=`
  vec3 qV=normalize(vViewPosition);
  vec3 qR=reflect(-qV,normal);
  float qSky=max(0.,dot(qR,normalize(vec3(.21,.86,-.38))));
  float qBand=pow(qSky,9.)+.34*pow(max(0.,dot(qR,normalize(vec3(-.59,.71,-.27)))),8.);
  float qPin=smoothstep(.58,.77,.52*qDetail.g+.61*qFieldV.g);
  float qDrop=smoothstep(.61,.81,.43*qDetail.r+.71*qFieldV.r);
  float qHaze=pow(max(0.,dot(qR,normalize(vec3(-.56,.72,.24)))),19.);
  float qGlint=(qBand*(qPin+.23*qDrop)+.46*qPin*qPin*qDrop)*qTexture.y;
  qGlint+=qTexture.y*qSection.z*(.59*qHaze+.86*qPin*qDrop+.23*qRoastedSpot)*clamp(qStrength,0.,1.);
  #ifdef HONEY_RING
     qGlint=mix(qGlint,qTexture.y*qBand*.47,.53);
  #endif
  qGlint*=1.-qCut*.56;
  outgoingLight+=min(1.51,qGlint)*(.83+.19*qStrength)*(1.-qShade*.63)*vec3(1.2,1.,.8);
  #include <opaque_fragment>
`;function K(e,s={}){const{pine:t=!1,rough:o=.38,metal:n=0,grain:r=.37,wet:i=.22,scale:f=1,dots:a=.14,roasted:l=null,grate:c=.75,pigment:u=1,char:m=1,fibre:p=0,cutAt:d=1e4,toast:h=.25,rate:x=1,extra:M={}}=s,b=G(e,o,n,M),y=l!=null,g={qField:{value:We()},qTexture:{value:new de(r,i,f,a)},qHeat:{value:new de(0,0,0,0)},qStyle:{value:new de(0,c,u,m)},qSection:{value:new de(p,d,h,x)},qRoast:{value:new H(l??e)}};return y&&(g.qPoses={value:Array.from({length:8},()=>new de)},g.qTime={value:Array.from({length:8},()=>new de(0,0,0,0))},qt.set(b,g)),b.customProgramCacheKey=()=>t?"isle38-pineapple":y?"isle38-searing-2":"isle38-grain-2",b.onBeforeCompile=w=>{Object.assign(w.uniforms,g);const z=(t?`#define HONEY_RING
`:"")+(y?`#define GRATE
`:"")+fn;w.vertexShader=z+(y?`attribute vec3 qRest; attribute vec3 qN;
`:"")+w.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),w.fragmentShader=z+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+un).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.085*qTexture.y+.14*qShade+.19*qNoise,.115,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+(qFieldV.gbr-.5)*qTexture.x*.39+qLift*qSection.x*vec3(.45,.29,.67));
      `).replace("#include <opaque_fragment>",pn)},b}function dn(e,s){e.updateWorldMatrix(!0,!0);const t=new Me().copy(e.matrixWorld).invert(),o=new Set;e.traverse(r=>{if(!r.isMesh||!qt.has(r.material))return;o.add(qt.get(r.material)),(r.geometry.userData.shared||r.geometry.hasAttribute("qRest"))&&(r.geometry=r.geometry.clone(),delete r.geometry.userData.shared);const i=r.geometry,f=new Me().multiplyMatrices(t,r.matrixWorld),a=new Bt().getNormalMatrix(f);i.setAttribute("qRest",i.attributes.position.clone().applyMatrix4(f)),i.setAttribute("qN",i.attributes.normal.clone().applyNormalMatrix(a))});const n=O[s.id].faces;return r=>{if(!o.size)return;const i=r.heat,f=r.sears.length>8?[...r.sears].sort((a,l)=>l.d-a.d).slice(0,8):r.sears;for(const a of o){a.qStyle.value.x=n,a.qHeat.value.set(i[0],i[1]||0,i[2]||0,i[3]||0);for(let l=0;l<8;l++){const c=f[l];if(!c){a.qTime.value[l].set(0,0,0,0);continue}const u=n===4?c.f*B*.5:c.f===2?B*.5:c.f*B;a.qPoses.value[l].set(S(c.a),v(c.a),c.x,c.z),a.qTime.value[l].set(c.d,S(u),v(u),0)}}}}function mn(e){const s=Math.max(.27,Math.hypot(e.vx,e.vy,e.vz));return C(Math.sqrt(e.rate*1e-6/(Math.PI*s)),.001,.009)}function hn(e=!1){const s=G(16755752,.14,.017,{side:Q,transparent:!0,opacity:.97,envMapIntensity:1.21}),t=new de,o=new de,n=new de(0,1,1,Number(e));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,i,f=1)=>{const a=r.color??16753178,l=a===14349311||a===14349815,c=a>>>16&255,u=a>>>8&255,m=a&255,p=C((c-m-73)/142)*C((u-60)/71);s.color.setHex(a),s.opacity=l?.54:.945,s.emissive.copy(s.color).multiplyScalar(l?.064:.156),t.set(r.x||0,r.y||0,r.z||0,i||0),o.set(r.vx||0,r.vy||0,r.vz||0,C((r.rate||0)/98)),n.set(Number(l),p,f,Number(e))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:t},r.uniforms.uJetVelocity={value:o},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:We()},r.vertexShader=`varying vec4 vJetPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vJetPoint=vec4(position,1.-step(.025,length(modelViewMatrix[0].xyz)));
    `),r.fragmentShader=`
      varying vec4 vJetPoint;
      uniform vec4 uJetOrigin;
      uniform vec4 uJetVelocity;
      uniform vec4 uJetStyle;
      uniform sampler2D uJetField;
    `+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=reflect(-eye,normal);
      float front=clamp(abs(dot(eye,normal)),0.,1.);
      float rim=pow(1.-front,1.4);
      float cold=uJetStyle.x;
      float orange=uJetStyle.y;
      float nozzle=uJetStyle.w;
      float bead=vJetPoint.w*(1.-nozzle);
      float time=uJetOrigin.w;
      vec3 d=vJetPoint.xyz*mix(1.,.001,nozzle)-uJetOrigin.xyz;
      float speed=length(uJetVelocity.xyz);
      float t=(sqrt(max(0.,speed*speed+19.62*length(d)))-speed)/9.81;
      t*=1.-2.*nozzle;
      float mark=sin((time-t)*29.+.86*sin(time*11.+t*4.1));
      vec2 dropCoords=vec2(.44*normal.x+.096*normal.z+.037*mark,(time-t)*1.94);
      vec3 field=texture2D(uJetField,dropCoords).rgb;
      float wrinkle=.56*mark+.39*sin(101.*t-time*34.+normal.x*6.)+.22*(field.r-.5);
      float crossD=normal.x+.36*normal.y+.058*wrinkle;
      float shine=1.-smoothstep(.001,.093,abs(crossD+.462));
      float core=1.-smoothstep(.01,.17,abs(crossD-.471));
      float glint=pow(max(0.,dot(ray,normalize(vec3(-.66,.48,.47)))),8.);
      float sparkle=pow(max(0.,dot(normal,normalize(vec3(.14,.72,.51)))),11.);
      float band=(.13+.57*shine+.13*core)*(1.-.71*bead)+glint*.79+sparkle*1.06;
      float pulp=smoothstep(.713,.84,.61*field.g+.39*field.b)*orange;
      float froth=smoothstep(.797,.937,field.g)*smoothstep(.19,.54,front);
      vec3 amber=mix(vec3(.672,.128,.001),vec3(1.48,.541,.003),.52+.34*front+.213*wrinkle);
      amber+=vec3(.77,.61,.062)*(rim*.74+pulp*.53)+vec3(.49,.42,.201)*band;
      vec3 tint=mix(outgoingLight,amber,.76*orange);
      vec3 probe=vec3(.68,.79,.818);
      #ifdef ENVMAP_TYPE_CUBE_UV
        vec3 angle=refract(-eye,normal,.75);
        probe=textureCubeUV(envMap,envMapRotation*inverseTransformDirection(angle,viewMatrix),.114).rgb;
      #endif
      vec3 clear=mix(vec3(.047,.083,.122),probe,.19+.51*front+.09*wrinkle);
      clear+=vec3(.86,.907,.979)*(.54*rim+.33*core+.38*shine);
      outgoingLight=mix(tint,clear,cold);
      outgoingLight+=vec3(1.,.978,.867)*(.093*shine+.37*glint+.21*sparkle+.59*froth+.06*rim);
      diffuseColor.a=mix(clamp(diffuseColor.a+.14*rim,.77,.993),
        clamp(.22+.44*rim+.53*band+.41*bead,.19,.938),cold);
      diffuseColor.a*=clamp(uJetStyle.z*2.1,.18,1.);
      if(nozzle>.5) {
        // The supply end vanishes inside the reservoir. Avoid a visible
        // rounded tube end where the flowing neck meets the still juice.
        float throat=1.-smoothstep(.009,.023,length(d));
        outgoingLight=mix(diffuseColor.rgb,outgoingLight,.17+.83*throat);
        diffuseColor.a*=throat;
      }
      #include <opaque_fragment>
    `)},s}const pt=new Map;function xn(e){const s=(e>>>0)%13;if(pt.has(s))return pt.get(s);const t=ne(12733+s*7997),o=512,n=256,r=new Uint8Array(o*n*4),i=new Float32Array(o*n);function f(d,h,x,M){const b=Math.max(0,Math.floor(d-x-1)),y=Math.min(o-1,d+x+1),g=Math.max(0,Math.floor(h-x-1)),w=Math.min(n-1,h+x+1);for(let z=g;z<=w;z++)for(let q=b;q<=y;q++){const k=C((x+.8-Math.sqrt((q-d)*(q-d)+(z-h)*(z-h)))/1.5);i[z*o+q]=Math.max(i[z*o+q],M*k)}}function a(d,h,x,M,b,y,g){const w=x;let z=0;const q=1.12;for(let k=0;k<M;k+=q){z=z*.72+(t()-.5)*.55,x=Z(x,w,.082)+.25*z,d+=S(x)*q,h+=v(x)*q;const D=b*(1-k/M)**.72*(.76+.22*S(k*.13)+t()*.25);f(d,h,Math.max(.14,D),g),y>0&&k>4&&t()<.034&&a(d,h,x+(t()>.5?-1:1)*(.48+t()*.72),M*(.1+.38*t()),D*.48,y-1,g*.95)}}const l=n*(.55+t()*.14);a(o+2,l,B+.24,392,7.7,2,.99),a(o*.8,l-20,B+.94,163,5.6,2,.96),a(o*.67,l-39,B-.79,219,4.8,2,.96),a(o+5,n*.075,B-.03,540,9,2,.98),a(-5,n*.906,.04,560,8,2,.95);for(let d=0;d<60;d++)a(t()*o,t()*n,(t()>.52?-1:1)*(.22+t()*1.05),22+t()*96,.55+t()**2*3.1,1,.45+t()*.53);for(let d=0;d<108;d++){const h=(t()>.51?1:-1)*(.45+t()*.78);a(t()*o,t()*n,h,13+t()*47,.54+t()**2*1.64,1,.27+t()*.52)}for(let d=0;d<1e3;d++){const h=t()*o,x=t()*n,M=t()**4*1.35;M>.12&&f(h,x,M,.22+t()*.62)}const c=Array.from({length:4096},t),u=(d,h)=>c[d*13+h*67&4095];function m(d,h){const x=Math.floor(d),M=Math.floor(h),b=d-x,y=h-M;return Z(Z(u(x,M),u(x+1,M),b),Z(u(x,M+1),u(x+1,M+1),b),y)}for(let d=0;d<n;d++)for(let h=0;h<o;h++){const x=d*o+h,M=h+3*m(.05*h,.052*d)+2*v(d*.19+h*.014),b=d+7*v(h*.027+d*.011)+4*m(h*.024,d*.057)+1.15*m(h*.15,d*.25),y=C(Math.round(d+(m(h*.09,d*.15)-.5)*3),0,n-1)*o+C(Math.round(h+(m(h*.16,d*.06)-.5)*3),0,o-1),g=.36*m(.018*M,.03*b)+.26*m(.037*M,.095*b)+.27*m(.09*M,.44*b)+.11*t(),w=.57*m(.075*M,.53*b)+.23*m(.18*M,.23*b)+.2*t();r[4*x]=Math.round(255*i[y]),r[4*x+1]=Math.round(255*g),r[4*x+2]=Math.round(255*C(.6*w+.3*g+.1*i[y])),r[4*x+3]=255}const p=De(new ro(r,o,n));return p.generateMipmaps=!0,p.minFilter=ao,p.magFilter=co,p.wrapS=p.wrapT=Ao,p.needsUpdate=!0,pt.set(s,p),p}const Yt=`
uniform vec2 uRoast;
uniform float uHeld;
uniform float uShine;
uniform sampler2D uMuscle;
uniform sampler2D uMoist;
uniform vec4 uPoses[10];
uniform vec4 uContact[10];
uniform vec2 uMoisture;
varying vec3 vKLocal;
varying vec3 vKNormal;
`,gn=`
vec2 localUV=(vKLocal.xz+vec2(56.,27.))/vec2(112.,54.);
float section=1.-smoothstep(.5,1.6,abs(vKLocal.x));
float endFace=smoothstep(.55,.88,abs(vKNormal.x));
float sideFace=smoothstep(.48,.94,abs(vKNormal.z));
localUV.t += .011*vKLocal.y+.09*(1.-smoothstep(-5.,4.,vKLocal.y));
vec2 endUV=vec2(vKLocal.z/77.+.54,vKLocal.y/39.+.49+.033*sin(vKLocal.z*.44));
vec2 sideUV=vec2(vKLocal.x/99.+.53,vKLocal.y/43.+.37+.024*sin(vKLocal.x*.14));
sideUV.t+=.016*sin(.14*vKLocal.z+.43*vKLocal.y);
sideUV.s+=.004*sin(.102*vKLocal.x+.61*vKLocal.y)+.002*cos(vKLocal.y*.81);
vec3 fibers=texture2D(uMuscle,localUV).rgb;
fibers=mix(fibers,texture2D(uMuscle,sideUV).rgb,sideFace);
fibers=mix(fibers,texture2D(uMuscle,endUV).rgb,endFace);
vec3 strands=texture2D(uMuscle,localUV*vec2(2.34,1.96)+vec2(.34,.91)).rgb;
vec2 pores=(vKLocal.xz+vKLocal.y*vec2(.36,1.24))*.028;
vec3 fleck=texture2D(uMoist,pores).rgb;
vec3 tiny=texture2D(uMoist,pores*1.87+vec2(.15,.21)).rgb;
float fat=smoothstep(.012,.97,fibers.r)*(.73+.27*fibers.b+.19*fleck.r);
fat=max(fat,.51*strands.r*strands.r*strands.g+.16*strands.r);
float grain=fibers.g;
float up=smoothstep(-4.,4.,vKLocal.y);
float h=mix(uRoast.x,uRoast.y,up);
float moisture=mix(uMoisture.x,uMoisture.y,up);
float edge=1.-abs(vKNormal.y);
float cut=section*endFace;
vec3 flesh=mix(vec3(.169,.004,.015),vec3(.88,.101,.094),clamp(grain*1.97-.493,0.,1.));
vec3 tallow=vec3(.96,.62,.491)*(.73+.21*strands.g+.29*fleck.r+.18*tiny.g);
flesh=mix(flesh,tallow,clamp(fat*(.82+.29*fleck.g),0.,1.));
float gHeat=clamp(h+(.55-grain)*.23,0.,1.65);
vec3 seared=mix(vec3(.103,.017,.003),vec3(.495,.125,.027),smoothstep(.29,.74,grain));
seared=mix(seared,vec3(.539,.179,.042),fat*.64);
flesh=mix(flesh,seared,smoothstep(.08,.93,gHeat));
float imprint=0.;
float roughMeat=texture2D(uMuscle,localUV*2.7).g;
float speckle=texture2D(uMuscle,localUV*4.1).b;
vec2 warpGrid=.68*(vec2(roughMeat,grain)-.5)+.22*(fleck.rg-.5)+.099*sin(vKLocal.xz*vec2(.38,.65));
float pressure=texture2D(uMuscle,localUV*.71+vec2(.29,.53)).g;
float contact=clamp(.48+(grain-.44)*1.85+(roughMeat-.51)*2.11+(pressure-.5)*1.48,0.,1.);
for (int i=0; i<10; i++) {
  if(uContact[i].x<.0001)break;
  vec4 pose=uPoses[i];
  float face=uContact[i].y;
  vec2 local=(vec2(vKLocal.x,vKLocal.z*(1.-2.*face))*uContact[i].zw+warpGrid)/12.;
  vec2 world=vec2(dot(pose.xy,local),dot(vec2(-pose.y,pose.x),local))+pose.zw;
  vec2 w=abs(fract(world+.5)-.5);
  float blur=.071+.094*h+.071*(grain-.47);
  float stripe=max(1.-smoothstep(.008,blur,w.x),.33*(1.-smoothstep(.003,blur*.68,w.y)));
  float bar=.29+.71*smoothstep(-.69,.36,sin(floor(world.x+.5)*2.83+.25*world.y));
  stripe*=bar*(.11+.94*contact);
  stripe+=.078*(1.-smoothstep(blur*.46,blur*1.91,w.x));
  stripe+=.12*bar*smoothstep(.37,.62,speckle)*(1.-smoothstep(.053,.28,w.x));
  float amount=uContact[i].x*mix(1.-up,up,face);
  imprint+=stripe*amount;
}
imprint*=smoothstep(.28,.91,abs(vKNormal.y))*clamp(1.45-grain*.83,0.,1.);
float dark=clamp(imprint*1.42+imprint*.41*(tiny.g-.5),0.,1.);
flesh=mix(flesh,vec3(.026,.005,.001),dark*.86);
flesh=mix(flesh,vec3(.027,.007,.002),smoothstep(1.23,2.45,gHeat)*.93);
float corner=clamp((abs(vKLocal.z)-19.)*.22,0.,1.)+clamp((abs(vKLocal.x)-49.)*.22,0.,1.);
float charRim=clamp(corner+.61*edge,0.,1.)*smoothstep(.24,1.03,h);
flesh*=1.-(.13+.49*smoothstep(.41,.66,strands.g))*charRim;
flesh+=.043*smoothstep(.41,.72,grain)*charRim*vec3(1.,.39,.019);
vec3 center=mix(vec3(.61,.082,.079),vec3(.28,.075,.035),smoothstep(.15,1.19,(uRoast.x+uRoast.y)*.5));
center*=.76+.48*fibers.b;
center=mix(center,vec3(.73,.39,.18),fat*.36);
flesh=mix(flesh,center,cut*(1.-smoothstep(3.,6.,abs(vKLocal.y))));
float toast=smoothstep(.11,.99,h);
float roughFibres=(fibers.b-.5)*.37+(strands.b-.5)*.36+(tiny.g-.5)*.19;
float charBreak=smoothstep(.57,.83,.64*fleck.g+.44*tiny.r);
float crust=toast*charBreak*(.29+.28*charRim+.18*dark);
float glow=.077*smoothstep(.57,.75,.64*fleck.r+.44*strands.b);
diffuseColor.rgb=flesh*clamp(1.06+roughFibres-.57*crust-.09*charRim+glow,.52,1.54);
float relief=.125*fat+.134*(fibers.b-.5)+.089*(strands.b-.5)+.11*(fleck.g-.5)-.19*dark-.057*charBreak;
relief+=toast*(.086*(tiny.r-.5)+.084*(speckle-.5));

`;function vn(e){const s=G(16777215,.34);s.bumpMap=xn(e.seed),s.bumpScale=.72,s.envMapIntensity=.79;const t={uRoast:{value:new tt},uHeld:{value:0},uShine:{value:0},uMuscle:{value:s.bumpMap},uMoist:{value:We()},uPoses:{value:Array.from({length:10},()=>new de)},uMoisture:{value:new tt(1,1)},uContact:{value:Array.from({length:10},()=>new de)}};s.customProgramCacheKey=()=>"isle38-muscle-3",s.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=Yt+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),n.fragmentShader=Yt+n.fragmentShader.replace("#include <color_fragment>",gn).replace("#include <normal_fragment_maps>",`
        vec2 tap=vec2(.00390625,.0);
        float ridgeX=texture2D(uMoist,pores+tap.xy).g-texture2D(uMoist,pores-tap.xy).g;
        float ridgeZ=texture2D(uMoist,pores+tap.yx).g-texture2D(uMoist,pores-tap.yx).g;
        vec3 grad=vec3(ridgeX,.36*ridgeX+1.24*ridgeZ,ridgeZ)*(.237+.19*toast);
        vec3 dX=normalize(dFdx(vKLocal)),dY=normalize(dFdy(vKLocal));
        vec2 slope=vec2(dot(grad,dX),dot(grad,dY));
        slope+=vec2(dFdx(relief),dFdy(relief))*.39;
        normal=perturbNormalArb(-vViewPosition,normal,slope*bumpScale,faceDirection);
      `).replace("#include <opaque_fragment>",`
        vec3 V=normalize(vViewPosition);
        vec3 R=reflect(-V,normal);
        float sky=max(0.,dot(R,normalize(vec3(.16,.89,-.51))));
        float band=pow(sky,11.)+.23*pow(max(0.,dot(R,normalize(vec3(-.52,.68,-.18)))),7.);
        float slick=smoothstep(.58,.81,.56*roughMeat+.63*speckle);
        float pin=smoothstep(.59,.77,fibers.b+.43*(roughMeat-.39));
        float bead=smoothstep(.616,.756,.41*strands.b+.39*speckle+.27*fleck.g);
        float edgeSky=pow(max(0.,dot(R,normalize(vec3(.12,.69,.51)))),11.);
        float pointLight=pow(max(0.,dot(R,normalize(vec3(-.31,.84,-.14)))),43.);
        float pearl=pow(smoothstep(.614,.757,.47*speckle+.37*fleck.g+.19*fibers.b),2.);
        float glint=band*(.36*pin+.29*slick)+.55*slick*slick*pin+bead*(.86+.85*edgeSky)+pointLight*.29;
        glint+=pearl*(.49+.47*edgeSky+.72*pointLight)*toast;
        float fresnel=pow(1.-clamp(dot(V,normal),0.,1.),4.);
        outgoingLight+=fresnel*vec3(.23,.078,.047)*(.19+.73*fat+.71*toast);
        outgoingLight+=clamp(glint*.92,0.,1.56)*(.295+1.47*uShine)*(1.-dark*.36)*vec3(1.1,.95,.77);
        #include <opaque_fragment>
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.372-.054*moisture-.123*uShine+.19*(.48-fibers.b)+.077*dark+cut*.091-.062*fat+.071*charBreak,.207,.62);
      `)};function o(n){t.uRoast.value.set(n.heat[0],n.heat[1]),t.uMoisture.value.fromArray(n.moisture),t.uHeld.value=n.step?(+n.held||0)*(n.face?-1:1):0,t.uShine.value=C(Math.max(...n.heat)*1.05)*n.fat;const r=n.sears.length>10?[...n.sears].sort((i,f)=>f.d-i.d).slice(0,10):n.sears;for(let i=0;i<10;i++){const f=r[i];f&&t.uPoses.value[i].set(S(f.a),v(f.a),f.x,f.z),t.uContact.value[i].set(f?.d||0,f?.f||0,f?.sx||1,f?.sz||1)}}return o(e),{m:s,update:o,sag:t.uHeld}}function St(e,s,t){const o=e%77,r=(20.68+4.59*s+1.27*v(s*7+o))*t+2.07*v(6*s+o)+.67*v(17*s+t*5+o)+.31*v(72*s-t*4)+.19*S(127*s+t*7);let i=-55.5+111*s;const f=Math.max(0,1-Math.abs(s-.5)*2),a=Math.max(0,Math.abs(t)-.69)/.31,l=Math.max(0,1-Math.abs(t-.21)*4.18);return i+=((.84*v(4*t+o)+2.21*t+7.16*l)*(1-s)+1.16*v(7*t)*s)*(1-f),i+=Math.sign(.5-s)*a*a*4*(1-f)**4,[i,r]}function kt(e,s,t){const o=t%37;return 6.08+.53*v(.076*e+.063*s+o)+.37*v(.12*s-.05*e+o)+.29*S(.39*s+.18*e)+.17*S(.63*s+.4*e)*v(.31*s+.67*e)+.11*v(1.05*e+.8*s)}function bn(e,s,t,o,n){const r=o*.5,i=r+.5,f=[5,14,38][n],a=[8,17,43][n],l=[2,4,8][n],c=[],u=[],m=[];function p(x,M,b,y=!1){const g=c.length/3;for(let w=0;w<=M;w++)for(let z=0;z<=x;z++){const[q,k,D]=b(z/x,w/M),[V,P]=St(t,q,k),R=C(Math.min(q,1-q)*24.3),F=C((1-Math.abs(k))*5.87),A=1.62*(1-Math.min(R,F))**1.76,W=kt(V,P,t),_=.29*v(.53*V+.39*P+.29*D)+.27*S(.31*V-.71*P+1.24*D)+.22*v(.19*V+.26*P),X=(W-A)*D+.16*v(.24*V+.17*P),U=Math.max(0,1-D*D)**.64,T=V+(1-R)*U*Math.sign(q-.5)*(1.18+_),E=P+(1-F)*U*Math.sign(k)*(1.29+_);if(c.push(T,X,E),u.push((T+56)/112,(E+27+X*.5)/54),z===x||w===M)continue;const re=g+(x+1)*w+z,ae=re+1,te=re+x+1,ce=te+1;y?m.push(re,te,ae,ae,te,ce):m.push(re,ae,te,ae,ce,te)}}for(const x of[-1,1])p(f,a,(M,b)=>[Z(r,i,M),b*2-1,x],x>0),p(f,l,(M,b)=>[Z(r,i,M),x,b*2-1],x<0);p(a,l,(x,M)=>[o?i:r,x*2-1,M*2-1],!!o);const d=m.length;p(a,l,(x,M)=>[.5,x*2-1,M*2-1],!o);const h=Ne(c,m,u);if(h.userData.exterior=d,n){const x=h.attributes.normal,M=new Map,b=new le,y=new le;for(let g=0;g<c.length;g+=3){if(Math.abs(c[g])<.001)continue;const w=Math.round(c[g]*10)+","+Math.round(c[g+1]*10)+","+Math.round(c[g+2]*10),z=M.get(w);z?z.push(g/3):M.set(w,[g/3])}for(const g of M.values())if(!(g.length<2)){b.set(0,0,0);for(const w of g)b.add(y.fromBufferAttribute(x,w));b.normalize();for(const w of g)x.setXYZ(w,b.x,b.y,b.z)}}return N(e,h,s)}function go(e,s,t=!1){const o=I(e),n=Y(10081724,.29);if(Et(o,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Et(o,Y(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])ue(o,Y(8568739,.38),94,.85,1,0,3.57,r,.3);if(t){const r=ne(1723);ie(o,G(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return o}function vo(e,s,t=!1){const o=I(e),n=G(15268340,.09,.39,{transparent:!0,opacity:.15,side:Q,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=m=>{m.vertexShader=`varying vec2 kUV;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      kUV=uv;
    `),m.fragmentShader=`varying vec2 kUV;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 V=normalize(vViewPosition);
      vec3 R=reflect(-V,normal);
      float rim=pow(clamp(1.-abs(dot(V,normal)),0.,1.),3.21);
      vec2 f=abs(kUV-.5);
      float corner=smoothstep(.33,.48,f.x)*smoothstep(.21,.49,f.y);
      float creases=sin(197.*kUV.y+43.*kUV.x+1.36*sin(44.*kUV.x))*corner;
      float tilt=R.x+.19*R.y+.04*sin(14.*kUV.x)+.043*creases;
      float mullion=1.-smoothstep(.001,.027,abs(fract(tilt+.28*kUV.y+.32)-.5));
      float band=(1.-smoothstep(.005,.094,abs(tilt+.171)))*(.34+.38*kUV.y);
      float glaze=1.-smoothstep(.0,.056,abs(kUV.x+.27*kUV.y-.812+tilt*.32));
      float stripe=clamp(mullion*.58+band*.51+.58*max(0.,creases)+.54*glaze,0.,1.);
      float side=smoothstep(.473,.499,max(f.x,f.y));
      diffuseColor.a=clamp(.023+rim*.41+stripe*.261+side*.24,.022,.57);
      outgoingLight=mix(outgoingLight,vec3(.71,.89,.94),.68)+stripe*.64;
      #include <opaque_fragment>
    `)};const r=I(o);ue(r,Y(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let m=0;m<(s?3:1);m++)ue(r,16775145,.52,.28,7,1+m*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const i=s?46:16,f=s?9:3,a=N(o,J(i,f,()=>[0,0,0],!0),n,0,0,0,9);a.frustumCulled=!1,a.userData.handle="peel";const l=N(o,J(i,1,()=>[0,0,0],!0),G(16318460,.13,.19,{transparent:!0,opacity:.65,side:Q}),0,0,0,10);l.frustumCulled=!1;let c=-1;function u(m){const p=t?1:C(m);if(c===p)return;c=p;function d(h,x){const M=1-p,b=(x-.5)*73,y=126-4.5*Math.max(0,Math.abs(x-.5)*10-4)**2,g=t?21:0;if(h<=M){const P=Math.max(0,Math.abs(x-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),R=.161*v(13.25*h+4.61*x)*v(8.41*x)+2.45*P*S(81.82*x+37.15*h);return[(h-.5)*y,19.55+v(B*h)*(.34*v(5*x)-.8)+R,b]}const w=(h-M)*y,z=7.2+.025*w,q=(M-.5)*y,k=w/z,D=z*v(k),V=z*(1-S(k));return[q+D-w*.09+g,19.7+V+v(b*.9+w*.3)*p*.62-(t?15:0),b]}for(const[h,x,M]of[[a,f,!1],[l,1,!0]]){const b=h.geometry.attributes.position;for(let y=0;y<=x;y++)for(let g=0;g<=i;g++)b.setXYZ(y*(i+1)+g,...d(g/i,M?.986+.014*y:y/f));b.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...d(1,.81)),r.rotation.z=p*126/(7.2+.025*p*126)}return u(0),u}function yn(e=2){const{root:s,base:t}=Ae("薄荷色生食托 · 余膜");return go(t,e,!0),vo(t,e,!0),s}function Kt(e,s){const t=e.onBeforeCompile,o=e.customProgramCacheKey();return e.customProgramCacheKey=()=>o+"-flex",e.onBeforeCompile=n=>{t(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},e}function Xt(e,s,t){const o=I(e),{m:n,update:r,sag:i}=vn(s),f=[],a=[];for(let c=0;c<2;c++){const u=ye(o,s,c);if(u&&(a.push(bn(u,n,s.seed,c,t)),t>0)){const m=ne(s.seed+193*c);ie(u,Kt(G(16768931,.49),i),t===2?8:3,()=>{const[p,d]=St(s.seed,c*.5+(c===0?.29:.015)+m()*.19,m()*.47-.236);return[p,kt(p,d,s.seed)+.19,d,.55,.31,1.28,m()*.2,m()*B,m()*.26]},6);for(let p=0;p<2;p++){const d=ie(u,Kt(zn(),i),t===2?48:8,()=>{const[h,x]=St(s.seed,c*.5+.03+m()*.43,m()*1.55-.775),M=.22+m()**2*.91;return[h,(kt(h,x,s.seed)+.062)*(p?1:-1)+.16*v(.24*h+.17*x),x,M,.54*M,M*.79,0,m()*B]},6,3);f.push({drops:d,k:p})}}}if(a.length===2){Mn(a[0],a[1]);for(const c of a)c.geometry.setDrawRange(0,c.geometry.userData.exterior);e.userData.openCut=()=>{for(const c of a)c.geometry.setDrawRange(0,1/0)}}let l=0;return e.userData.lift=c=>{i.value=l*c},c=>{l=c.step?c.face?-1:1:0,r(c);const u=C((c.heat[0]+c.heat[1])*.5);o.rotation.x=Lt(c),o.scale.set(1-.05*u,1+.065*u,1-.085*u),o.position.y=7.1+1.17*u;for(const{drops:m,k:p}of f)m.visible=c.heat[p]>.145,m.material.opacity=C((c.heat[p]-.14)*1.42,0,.81)*C(c.fat*2.62)}}function wn(e,s=2){const{root:t,base:o}=Ae("雪花牛小排");if(e.displayStack){for(let a=0;a<3;a++){const l=I(o,(1-a)*8,3.2+a*10.7,(1-a)*29);l.rotation.y=(a-1)*.16,l.rotation.x=.129+.05*a;const c={...e,seed:e.seed+a};Xt(l,c,Math.min(1,s))(c)}return t}const n=I(o),r=Xt(n,e,s);t.userData.biteEffect=n.userData.openCut,t.userData.lift=n.userData.lift;const i=!e.step;let f;return i&&(go(o,s),f=vo(o,s),n.position.y=3.55,t.userData.setProgress=f),t.userData.update=a=>{+a.id==73&&(r(a),f&&f(a.progress||0))},t.userData.update(e),t}function Mn(e,s){const t=new Map,o=new le,n=new le;for(const r of[e,s]){const{position:i,normal:f}=r.geometry.attributes;for(let a=0;a<i.count;a++){if(Math.abs(i.getX(a))>.002||Math.abs(f.getX(a))>.72)continue;const l=Math.round(i.getY(a)*1e3)+","+Math.round(i.getZ(a)*1e3);if(r===e)t.set(l,[f,a]);else if(t.has(l)){const[c,u]=t.get(l);o.fromBufferAttribute(f,a).add(n.fromBufferAttribute(c,u)).normalize(),c.setXYZ(u,o.x,o.y,o.z),f.setXYZ(a,o.x,o.y,o.z)}}}}function zn(){const e=G(16364602,.081,.08,{transparent:!0,opacity:.71,envMapIntensity:1.57});return e.customProgramCacheKey=()=>"isle38-beef-fat",e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float glow=pow(max(0.,dot(R,normalize(vec3(.16,.83,.21)))),11.);
      float side=pow(max(0.,dot(R,normalize(vec3(.84,.14,.51)))),7.);
      float highlight=glow+.65*side;
      float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),.69);
      float sun=pow(max(0.,dot(normal,normalize(vec3(-.36,.74,.56)))),8.);
      outgoingLight=mix(outgoingLight,vec3(.35,.087,.015),.49)+vec3(2.5,2.3,2.18)*(highlight+.94*sun);
      diffuseColor.a=clamp(diffuseColor.a*(.39+.45*rim+highlight+sun),.0,.96);
      #include <opaque_fragment>
    `)},e}function Ie(e,s,t,o,n,r,i,f,a=3,l=!1){const c=[],u=[],m=[],p=[];function d(b,y,g,w,z){const q=c.length/3;for(let k=0;k<=y;k++)for(let D=0;D<=b;D++){const[V,P,R]=g(D/b,k/y),F=n(V,P,R);if(c.push(...F),r&&u.push(...r(V,P,R,z,F)),p.push(V,(P+1)*.5),D===b||k===y)continue;const j=q+k*(b+1)+D,A=j+1,W=j+b+1,_=W+1;w?m.push(j,W,A,A,W,_):m.push(j,A,W,A,_,W)}}for(const b of[-1,1])d(i,f,(y,g)=>[Z(t,o,y),g*2-1,b],b>0,b),d(i,a,(y,g)=>[Z(t,o,y),b,g*2-1],b<0,2*b),(!l||(b<0?t===0:o===1))&&d(f,a,(y,g)=>[b>0?o:t,y*2-1,g*2-1],b>0,3*b);const h=m.length,x=c.length/3;l&&d(f,a,(b,y)=>[t===0?o:t,b*2-1,y*2-1],t===0,t===0?3:-3);const M=Ne(c,m,p,r?u:null);return l&&Object.assign(M.userData,{count:h,vertices:x}),N(e,M,s)}function qn(e){const s=new Map,t=oe(),o=oe();for(const n of e){const{position:r,normal:i}=n.attributes;for(let f=0;f<n.userData.vertices;f++){const a=Math.round(1e3*r.getX(f))+","+Math.round(1e3*r.getY(f))+","+Math.round(1e3*r.getZ(f));s.has(a)||s.set(a,[]),s.get(a).push([i,f])}e.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){t.set(0,0,0);for(const[r,i]of n)t.add(o.fromBufferAttribute(r,i));t.normalize();for(const[r,i]of n)r.setXYZ(i,t.x,t.y,t.z)}}function Ke(e,s,t,o,n=26,r=5){const i=J(n,r,(f,a)=>{const[l,c,u]=t(f),[m,p,d]=t(Math.max(0,f-.003)),[h,x,M]=t(Math.min(1,f+.003)),b=oe(h-m,x-p,M-d).normalize(),y=oe(-b.z,0,b.x).normalize(),g=oe().crossVectors(y,b).normalize(),w=typeof o=="function"?o(f):o;return oe(l,c,u).addScaledVector(y,w*S(a*L)).addScaledVector(g,w*v(a*L)).toArray()},!0);return N(e,i,s)}function Re(e,s,t){const{root:o,base:n}=Ae(s),r=I(n,0,t,0),i=[],f=[t,t,t,t];function a(){const l=[];r.traverse(p=>{p.geometry?.userData.vertices&&l.push(p.geometry)}),l.length&&(qn(l),o.userData.biteEffect=()=>{for(const p of l)p.setDrawRange(0,1/0)});const c=dn(r,e),u=+e.id,m=new Dt().setFromObject(r,!0);if(!m.isEmpty()){const p=t-m.min.y*1e3,d=m.max.y*1e3-t,h=-m.min.z*1e3,x=m.max.z*1e3;f.splice(0,4,...u===76?[p,x,d,h]:[p,d,x,h])}return o.userData.update=(p,d=0)=>{if(+p.id!==u)return;const h=u===78&&p.face===2&&!p.grilling&&!p.held;r.rotation.x=h?0:Lt(p),r.position.y=f[h?0:p.face]??t,c(p);for(const x of i)x(p,d);if(u===74||u===76||u===77){const x=Math.abs(v(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(f[p.face]??t)*x}},o.userData.setProgress=p=>o.userData.update({...e,progress:p}),o.userData.update(e),o}return{root:o,base:n,body:r,finish:a,updates:i,rest:f}}function bo(e,s,t,o,n=[11577148,5537828,7837480,14791501]){const r=ne(s.seed+3391);return ie(e,G(16777215,.34,0,{vertexColors:!0}),t,i=>{const[f,a,l]=o(r,i);return[f,a,l,.33+.82*r(),.32+.31*r(),.48+.95*r(),.36*r(),r()*B,.69*r(),n[i%n.length]]},5)}function ot(e,s,t,o=14,n=0,r=0,i=0){const f=he(e,s,t,o,n,r,i);return f.rotation.z=-B/2,f}function fe(e,s,t=18,o=5){const n=new rt(e.map(r=>oe(...r)));return new jt(n,t,s,o,!1)}function Sn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"厚切牛舌",8.38),r=K(16777215,{grain:.54,rough:.45,wet:.42,scale:1.36,roasted:9786670,grate:.78,pigment:.86,extra:{vertexColors:!0}}),i=e.seed%39;function f(l,c,u){const m=85*(l-.5),p=Math.max(.002,1-(l*2-1)**2)**.46,d=2.46*v(4.5*l+i)+c*p*(27+1.24*v(9*l)+.79*S(5*c+1.3)),h=7.8*(.58+.42*p)*(1-.24*Math.abs(c)**11),x=1-C(Math.abs((m+10)*.72+d)*.63)+(1-C(Math.abs((m+10)*.72-d)*.63)),M=C(1-Math.hypot(m+10,d)*.044)*x*2.68,b=u*h+Tt(m,d)*.57-(u>0?M:0);return[m,b,d]}function a(l,c,u,m,[p,d,h]){const x=Math.abs(Math.hypot((p+6)*.032,(h-3)*.055)-1),M=new H(11684945);return Math.abs(m)===3&&M.set(13793141),M.lerp(new H(15976091),.72*C(1-10.8*x)),M.multiplyScalar(1-.34*Math.abs(c)**7+.11*v(4*l+5*c)),M.toArray()}for(let l=0;l<2;l++){const c=ye(t,e,l);if(c&&(Ie(c,r,l*.5,.5+l*.5,f,a,[6,16,32][s],[6,13,29][s],s?5:2),s>0)){const u=[];for(const p of[-1,1]){const d=[];for(let h=0;h<=12;h++){const x=Z(l?0:-24,l?4:0,h/12),M=x/85+.5,b=(x+10)*p*.72,y=(b-2.46*v(4.5*M+i))/(Math.pow(1-(M*2-1)**2,.46)*27),g=f(M,y,1);d.push([x,Math.min(7.59,g[1]+.31),b])}u.push(fe(d,.59,15))}se(c,K(8335142,{wet:.28,roasted:5711643}),u);const m=bo(c,e,s===2?19:7,p=>f(l*.5+.14+p()*.22,p()*.72-.36,-1),[14867840,8495409,13159523,16574120]);n.push(p=>{const d=p.step?1:p.progress;m.visible=d>.02&&p.heat[0]>=.92&&p.heat[1]>=.92,m.position.y=p.face===1?-12*(1-d):12*(1-d),m.rotation.x=p.face===1?0:B,m.scale.setScalar(.69+.31*d)})}}return n.push(l=>{const c=C((l.heat[0]+l.heat[1])*.51);t.rotation.z=(+l.held||0)*.16,t.scale.set(1-.07*c,1+.05*c,1-.08*c)}),o()}function Tt(e,s){return v(e*.14+s*.17)+.45*S(s*.39+e*.23)+.14*S(s*.61-e*.31)}function kn(e,s,t,o,n,r){const i=ne(s.seed+t*179),f=[12.53,13.2,12.56,12.47][t],a=i()*B,l=(p,d)=>Math.sign(p)*Math.pow(Math.abs(p),d),c=J([8,14,28][r],[5,9,17][r],(p,d)=>{const h=p*L,x=(d-.5)*B,M=1+.041*v(4*h+a)+.055*v(6*h-4*x)+.027*S(11*h+5*x)+.024*v(14*h-9*x),b=f*l(S(x)*v(h),.49)*M,y=(12.2+2.7*Cn(t))*l(S(x)*S(h),.61)*M,g=(12.9+1.7*S(a))*l(v(x),.53)*M;return[b+.08*y,g,y+.11*b]});N(e,c,o);const u=[],m=r===2?6:r?4:2;for(let p=0;p<m;p++){const d=-f*.65+f*1.35*(p+.36*(i()-.5))/(m-1),h=[];for(let x=0;x<=9;x++){const M=-.86+2.91*x/9+.31*i();h.push([d+.92*v(M*4+a),12.16*S(M)+.63*S(d*.64),12.03*v(M)])}u.push(fe(h,1.95+i()*.67,r?12:6,r?6:4))}if(se(e,n,u),r){const p=G(16768155,.53);ie(e,p,r===2?13:5,()=>{const d=(i()-.5)*17,h=(i()-.5)*14;return[d,13.35+.46*S(d*.64)-h*h*.023,h,.47,.3,1.13,0,i()*B]},6)}}function Cn(e){return[.36,.01,.33,.11][e]}function Pn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"味噌鸡腿串",14.5),r=K(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),i=K(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),f=K(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!e.parentUid){const a=K(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});ot(t,a,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),ue(t,Y(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let l=0;l<2;l++)ue(t,Y(10577972,.5),.64,3,4.9,76+l*2,0,0,.3)}for(let a=0;a<4;a++){const l=ye(t,e,a,[-59.5,-21.2,5.9,44.4][a],0,0);if(!l)continue;const c=I(l);if(c.rotation.x=[.08,-.28,.29,-.1][a],c.rotation.z=.075*S(e.seed+a),kn(c,e,a,r,i,s),(a===0||a===2)&&(ot(l,f,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const u=[];for(let m=0;m<4;m++){const p=m*B*.5+.17;u.push(fe([[13.64,7.98*S(p),7.98*v(p)],[19,8.59*S(p),8.59*v(p)],[24.8,8.06*S(p),8.06*v(p)]],.26,6,4))}se(l,K(9350978,{roasted:7754517}),u)}}return n.push(a=>{const l=C(a.heat.reduce((c,u)=>c+u,0)*.25);t.scale.set(1,1-.048*l,1-.077*l),t.position.y=14.54-.76*l}),o()}function Dn(e,s=2){const{body:t,updates:o,finish:n}=Re(e,"柚子胡椒猪颈肉",5.67),r=K(16777215,{rough:.36,grain:.47,wet:.47,scale:1.43,dots:.15,roasted:12217397,grate:.94,pigment:.79,extra:{vertexColors:!0}});function i(a,l,c){const u=97*(a-.5)+1.87*v(l*3+a*4.2),p=(22.4-4.2*a+2.03*v(L*a*2))*(1-.2*(2*a-1)**8)*l+8*v(a*B)-3.8+.72*v(11*a+3.8*l),d=C((l-.65)*2.9),h=1.52*Math.abs(2*a-1)**9,x=c*(4.05+.46*d+.38*Tt(u,p))+h+.68*v(15*a-l*1.7);return[u,x,p]}function f(a,l,c,u,[m,p,d]){const h=new H(14515832),x=C((l-.62-.05*S(21*a))*6.86),M=C(1-Math.abs(l-.24*v(4*a)-.16*S(a*12))*11);return h.lerp(new H(16768443),Math.max(x*.94,M*.7)),h.multiplyScalar(.94+.07*v(42*a+l*2)).toArray()}for(let a=0;a<2;a++){const l=ye(t,e,a);if(!l)continue;Ie(l,r,.5*a,.5+.5*a,i,f,[6,16,33][s],[5,11,21][s],s?4:2);const c=[];for(let u=0;u<5;u++){const m=a*.5+.062+u*.088,p=[];for(let d=0;d<5;d++){const h=i(m+.006*d,.87-.15*d,1);h[1]+=.02,p.push(h)}c.push(fe(p,.34,6,4))}se(l,K(10506814,{wet:.31,roasted:7287571}),c),s&&bo(l,e,s===2?42:14,u=>{const m=i(.5*a+.025+.44*u(),u()*1.78-.89,1);return m[1]+=.27,m},[15055162,7572786,10063659,15979363,5593386])}return o.push(a=>{const l=C(Math.max(...a.heat));t.scale.set(1-.104*l,1+.17*l,1-.087*l),t.position.y=5.7+.82*l,t.rotation.z=(a.held||0)*.095}),n()}function yo(e,s){const t=I(e,-47,0,0),o=G(16774105,.66,0,{side:Q});ot(t,o,[[-19,5.1],[-18.5,5.5],[10.7,5.78],[11.2,5.41]],s?20:10);for(const n of[-13,-11])ot(t,Y(9665368,.4,.16),[[-.41,5.68],[.41,5.68]],14,n);return t.userData.handle="peel",t}function Vn(e,s=2){const{body:t,updates:o,finish:n,rest:r}=Re(e,"迷迭香羊排",11.94);r[2]=31.48;const i=K(16777215,{grain:.55,wet:.64,scale:1.18,dots:.31,roasted:9719589,grate:.94,pigment:.88,extra:{vertexColors:!0}}),f=K(15653039,{grain:.28,wet:.14,scale:1.12,roasted:12223817,pigment:.53}),a=e.seed%33;if(!e.parentUid&&(Ke(t,f,m=>[-66+87*m,-1+.52*v(4.8*m),-1.76+13.12*m*m+2.17*v(4.89*m)],m=>3.45+.66*v(B*m)+m**5*3.9,s===2?34:16,s?12:7),Se(t,f,-65.7,-1,-1.76,1.42,3.48,3.42,s?12:7),e.step===0)){const m=yo(t,s);o.push(p=>{const d=p.progress||0;m.position.set(-47-47*d,-.74+2.1*d,-.57),m.rotation.z=-.12*d})}function l(m,p,d){const h=27.8+36.2*(m*2-1),x=Math.max(.002,1-(m*2-1)**2)**.47,M=x*(29.61+.98*v(m*11+p+a)+.81*S(m*5+p*3)),b=p*M+1.61*v(m*4.73),y=d*(10.57+1.04*Tt(h,b))*(.76+.24*x)*(1-.27*Math.abs(p)**8);return[h,y,b]}function c(m,p,d,h,[x,M,b]){const y=new H(11879737),g=C(1-Math.abs(p-.39*v(m*3.71)-.16)*15),w=C((Math.abs(p)-.78)*4.26);return y.lerp(new H(15909260),Math.max(w*.56,g*.76)),y.multiplyScalar(.91+.17*v(12*m+2.78*p)).toArray()}for(let m=0;m<2;m++){const p=ye(t,e,m);if(p&&(Ie(p,i,.5*m,.5*m+.5,l,c,[5,12,25][s],[6,15,29][s],s?5:2),s>0)){const d=ne(e.seed+m*27),h=[];for(let x=0;x<(s===2?31:11);x++){const M=.5*m+.12+d()*.29,b=-.68+d()*1.39,[y,g,w]=l(M,b,1),z=d()*L;h.push(fe([[y-2*S(z),g+.1,w-2*v(z)],[y,g+.96,w],[y+3.57*S(z),g+.58,w+3.57*v(z)]],.37,5,4))}se(p,K(4348704,{grain:.41,roasted:4995347,pigment:.86}),h)}}const u=ye(t,e,2);if(u){const m=K(16042907,{grain:.42,wet:1.02,dots:.49,roasted:11956269});Ke(u,m,p=>{const[d,h,x]=l(.071+.85*p,1,0);return[d,1.16*v(p*14),x+.13]},p=>2.3+3.59*v(p*B)**.46+.41*v(p*16),s?31:13,s?12:6)}return n()}const dt=new Map;function ee(e="wall",s=!1){const t=e+(s?"B":"F");if(dt.has(t))return dt.get(t);const o={wall:[.053,.74,.56,.073],cold:[.043,.68,.63,.071],back:[.039,.35,.16,.125],rim:[.39,.69,.64,.056],heavy:[.25,.64,.58,.085],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[e],[n,r,i,f]=o,a=G(15267576,f,.07,{side:s?Lo:e==="rim"||e==="heavy"?Q:io,transparent:!0,opacity:n,envMapIntensity:1.3});if(a.customProgramCacheKey=()=>"isle38-crystal-"+t,a.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 V=normalize(vViewPosition);
      vec3 R=reflect(-V,normal);
      float grazing=pow(1.-clamp(abs(dot(V,normal)),0.,1.),2.6);
      float windowX=atan(R.x,R.z+.0001);
      float bay=abs(fract(windowX*.91+.16+.038*R.y)-.5);
      float streak=(1.-smoothstep(.009,.053,bay))*(1.-smoothstep(.29,.83,abs(R.y-.18)));
      float beam=(1.-smoothstep(.015,.078,abs(R.y-.48)))*(.45+.55*sin(4.*windowX));
      float white=clamp(max(streak,beam)+.39*pow(max(0.,R.y),13.),0.,1.);
      float darkBand=(1.-smoothstep(.01,.061,abs(bay-.093)))*(.48+.49*R.y);
      float polar=smoothstep(.11,.44,length(R.xz));
      white*=polar;
      darkBand*=polar;
      float strength=clamp((outgoingLight.r+outgoingLight.g+outgoingLight.b)*.32-.76,0.,1.);
      vec3 baseTint=mix(vec3(.037,.064,.069),vec3(.63,.87,.97),.36+.41*R.y);
      vec3 stripe=mix(baseTint,vec3(.056,.079,.071),darkBand*.82);
      outgoingLight=mix(stripe,outgoingLight,.14)+vec3(2.25,2.13,1.93)*white+strength*1.75;
      outgoingLight*=1.-grazing*.52;
      diffuseColor.a=clamp(diffuseColor.a+grazing*RIM+(white+darkBand*.85+strength)*SHINE,0.,.98);
      #include <opaque_fragment>
    `.replace("RIM",r.toFixed(3)).replace("SHINE",i.toFixed(3)))},e==="cold"){const l=a.onBeforeCompile;a.onBeforeCompile=c=>{l(c),c.vertexShader=`varying vec3 vBottle;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vBottle=position;
      `),c.fragmentShader=`varying vec3 vBottle;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        // Tiny beads below the size of the individually modelled drops.
        vec2 dew=vec2(atan(vBottle.x,vBottle.z)*14.164,vBottle.y*.383);
        vec2 cell=floor(dew);
        vec3 p3=fract(cell.xyx*vec3(.1031,.1030,.0973));
        p3+=dot(p3,p3.yzx+33.33);
        vec3 hash=fract((p3.xxy+p3.yzz)*p3.zyx);
        vec2 offset=fract(dew)-.5-(hash.xy-.5)*.58;
        offset.y*=.81;
        float r=.032+.091*hash.z*hash.z;
        float d=length(offset);
        float aa=.54*max(.004,fwidth(d));
        float drop=(1.-smoothstep(r-aa,r+aa,d))*smoothstep(.16,.47,hash.y);
        drop*=smoothstep(17.,51.,vBottle.y)*(1.-smoothstep(116.,132.,vBottle.y));
        float pinpoint=1.-smoothstep(.09,.84,length(offset/r-vec2(-.26,.23)));
        float hem=1.-smoothstep(.71,1.24,d/r);
        vec3 bead=mix(vec3(.123,.079,.023),vec3(1.09,1.08,.97),hem);
        vec3 refracted=refract(-V,normal,.65789);
        vec3 bounce=vec3(.64,.71,.77);
        #ifdef ENVMAP_TYPE_CUBE_UV
          vec3 outside=envMapRotation*inverseTransformDirection(refracted,viewMatrix);
          bounce=textureCubeUV(envMap,outside,.118).rgb;
        #endif
        float light=pow(max(0.,R.y),4.)*.083;
        outgoingLight=mix(outgoingLight,bounce,.21+light)+vec3(.078,.036,.012);
        float wet=.61*drop;
        float alpha=wet+diffuseColor.a*(1.-wet);
        outgoingLight=mix(outgoingLight,bead+2.73*pinpoint,wet/max(.001,alpha));
        diffuseColor.a=alpha;
        #include <opaque_fragment>
      `)}}return e==="cut"&&(a.onBeforeCompile=l=>{l.vertexShader=`varying vec2 vFlute;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFlute=uv;`),l.fragmentShader=`varying vec2 vFlute;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 incident=-normalize(vViewPosition);
        vec3 R=reflect(incident,normal);
        vec3 B=refract(incident,normal,.6579);
        float d=abs(vFlute.x-.5);
        float line=smoothstep(.39,.495,d);
        float arc=1.-smoothstep(.011,.064,abs(d-.348));
        float bay=pow(.5+.5*cos(17.*atan(R.x,R.z+.0001)),7.);
        float sheen=clamp(line*.41+arc*.61+bay*.47,0.,1.);
        vec3 probe=vec3(.47,.54,.67);
        #ifdef ENVMAP_TYPE_CUBE_UV
          probe=textureCubeUV(envMap,envMapRotation*inverseTransformDirection(B,viewMatrix),.097).rgb;
        #endif
        vec3 gleam=mix(vec3(.026,.071,.092),vec3(.93,.89,.79),.54+.36*R.x);
        outgoingLight=mix(gleam,probe,.34)+vec3(1.12,1.09,.94)*sheen;
        diffuseColor.a=clamp(.108+.55*line+.42*arc+.19*bay,.08,.84)*smoothstep(.0,.23,vFlute.y);
        #include <opaque_fragment>
      `)}),(e==="bubble"||e==="dew")&&(a.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*3.13+outgoingLight*.094+vec3(1.,.934,.829)*low*1.19;
        diffuseColor.a=clamp(.101+.71*ring+glint*.97+.63*low,.085,.967);
        #include <opaque_fragment>
      `)}),dt.set(t,De(a)),a}function wo(e,s){const[t,o,n]=O[s].spout,r=O[s].rim*1e3;return _e(e,(i,f,a)=>{const l=C((f-r+17)/17),c=Math.atan2(a,-i),u=l*l*Math.exp(-c*c*4.8);return[i+(t+O[s].radius*1e3)*u,f+u*(o-r),a+u*n]})}function ct(e,s,t,o,n,r){const i=me(t,o);r&&r(i),n>0&&N(e,i,ee("back",!0),0,0,0,1);const f=N(e,i,ee(),0,0,0,10),a=O[s],l=a.radius*1e3,c=a.rim*1e3,u=me([[c-1.5,l+1.84],[c-.24,l+1.83],[c+.4,l+1.6],[c+.68,l+.96],[c+.5,l+.26],[c,l],[c-1.48,l]],o);if(r&&r(u),N(e,u,ee("rim"),0,0,0,11),n>0){const m=me([[c-1.27,l],[c-.77,l]],o);r&&r(m),N(e,m,G(3693139,.19,.39,{transparent:!0,opacity:.56,side:Q}),0,0,0,12)}return f}let mt;function He(e,s,t,o,n,r,i=125){if(!t)return null;const f=ne(7961+s.seed);return mt||(mt=De(new so(1,6,3,0,L,0,B*.59).rotateX(B*.5))),ie(e,ee("dew"),t===2?i:Math.round(i*.25),()=>{const a=f()*L,l=Z(n,r,f()),c=o(l)+.14,u=.19+f()**3*1.13;return[c*v(a),l,c*S(a),u*.91,u*(.94+f()*.46+.27*(u>1.19)),u*.64,0,a]},6,13,mt)}function ht(e,s,t){const o=[18,36,72][t],n=+s.id,r=O[n].profile,i=ct(e,n,r.map(([m,p])=>[m,p+1.88]),o,t),f=r[0][0],a=r[0][1],l=me([[1.29,.001],[1.25,a-8],[.11,a-5],[.08,a-.54],[.83,a+.86],[2.05,a+1.52],[f,a+1.88],[f+.8,a],[f,.01]],o);if(N(e,l,ee("heavy"),0,0,0,2),t>0){$(e,ee("rim"),a+.2,.64,1.2,o,0,0,2),$(e,ee("rim"),a+.3,.68,f,o,0,0,2);const m=t===2?16:12,p=[],d=n===98?49:n===103?31:24;for(let h=0;h<m;h++){const x=h*L/m;p.push(J(8,7,(M,b)=>{const y=Math.round(b*7),g=[.65,.93,1,.98,.93,.86,.62,.03][y],w=[1.26,4.62,f,d*.53,d*.82,d*.93,d,d+2.7][y],z=x+(M-.5)*L*.925/m*g,q=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(M*8)],D=(w<f?Z(a+1.27,a+1.91,w/f):ge(s,w)+1.94)+g*q*(1.29+.2*v(b*B));return[D*v(z),w,D*S(z)]}))}se(e,ee("cut"),p,11)}const c=He(e,s,t,m=>ge(s,m)+1.88,14,O[n].rim*1e3-6,296),u=t===2&&n===98?ee("cold"):null;return m=>{const p=m.ml>0||m.ice>0||m.sipCount>0;c&&(c.visible=p),u&&(i.material=p?u:ee())}}function Rn(e,s,t){const o=O[s.id],[n,r,i]=o.spout,f=o.radius*1e3,a=o.rim*1e3,l=hn(!0),c=t?18:8,u=8,m=N(e,J(c,u,()=>[0,0,0]),l,0,0,0,7.88);m.name="壶口回流",m.frustumCulled=!1,m.raycast=()=>{};const p=Array.from({length:4},()=>new le),d=new _o(...p),h=new le,x=new le;return(M,b=0)=>{if(m.visible=M.ml>.005&&M.tilt>.35,!m.visible)return;const y=ho(M);if(m.visible=y.rate>.1,!m.visible)return;const g=v(M.tilt),w=S(M.tilt),z=Math.max(.001,Math.hypot(y.vx,y.vy)),q=(w*y.vx+g*y.vy)/z,k=(w*y.vy-g*y.vx)/z,D=Ve(M)*1e3,V=mn(y)*1e3,P=a-18,R=C((D-P*w)/g-.91*V,-f+2.1,-.42*f);p[0].set(R,P,0),p[1].set(-f+.27*V,a-1.72,.11),p[2].set(n-9.4*q,r-9.4*k,i),p[3].set(n+q*.95,r+k*.95,i);const F=m.geometry.attributes.position;for(let j=0;j<=c;j++){const A=j/c;d.getPoint(A,h),d.getTangent(A,x);const W=V*(.97+.043*v(b*24.1+7.31*A));for(let _=0;_<=u;_++){const X=_*L/u,U=W*S(X)*Z(.68,1,A*A),T=W*v(X)*Z(1.31,1,A);F.setXYZ(_*(c+1)+j,h.x-x.y*U,h.y+x.x*U,h.z+T)}}F.needsUpdate=!0,m.geometry.computeVertexNormals(),l.userData.setFlow({...y,x:n*.001,y:r*.001,z:i*.001},b,1)}}function Ht(e,s,t){const o=+s.id,n=[18,36,72][t],r=O[o].profile;ct(e,o,r.map(([h,x])=>[h,x+1.88]),n,t,h=>wo(h,o));const i=r[0][1],f=r[0][0];he(e,ee("heavy"),[[1.2,.02],[1.2,i-8],[.24,i-5],[.12,i-.71],[.8,i+.88],[2.6,i+1.39],[f,i+1.88],[f+.86,i],[f,.01]],n,0,0,0,2),t&&$(e,ee("rim"),i-.47,.87,.88,n,0,0,2);const a=o===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(ve(e,ee("heavy"),a,4.61,t?36:14,t===2?14:8,!1,10),t){ve(e,ee("back"),a.map(([h,x,M])=>[h+.6,x,M]),2.86,24,8,!1,9);for(const[h,x,M]of[a[0],a.at(-1)])Se(e,ee("heavy"),h,x,M,4.6,6.7,6.42,10,9)}const[l,c,u]=O[o].spout,m=Rn(e,s,t),p=I(e,l-.44,c+.28,u);let d;if(t&&(d=G(16752917,.19,.03,{transparent:!0,opacity:.62}),ve(p,d,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Se(p,d,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),o===106){he(e,Y(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),$(e,Y(7225638,.62),35.2,.82,85,n),$(e,Y(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const x=20+h*9;N(e,me([[x,ge(s,x)+2],[x+.76,ge(s,x+.76)+2]],9,-.14,.28),Y(15195580,.32))}}return(h,x)=>{d&&(p.visible=h.lipWet>.006,p.visible&&(d.color.set(Fe(h)),d.opacity=.78*h.lipWet,p.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),m(h,x)}}function Ut(e,s,t){const o=O[s.id].profile,n=[16,36,64][t];ct(e,+s.id,o.map(([f,a])=>[f,a+1.88]),n,t);const[r,i]=o[0];he(e,ee("heavy"),[[.32,.01],[.15,i],[1.57,i+1.5],[r,i+1.85],[r,.01]],n,0,0,0,2)}function jn(e,s,t){const o=ne(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][t],i=[6,15,33][t],f=I(e,0,-.72,0);f.name="扇贝 · 放射肋";function a(b,y,g){const w=(b-.5)*2,z=w*1.339+.014*v(7*b),q=S(L*n*b+.2*v(24*b)),k=70.2*(1-.51*Math.abs(w)**2.03)+1.08*q+.4*S(11*w),D=3.34+y*k,V=v(z)*(D+3.5),P=D*S(z)-33.5,R=C(Math.hypot(V*.0219,P*.025),0,1.3),j=(.45+.55*y)*(1.12*q+.22*S(L*n*2*b)+.13*v(17*b)),A=t>0?.12*v(y*61+b*4):0,W=3.15+9.8*R*R+j+A+(g<0?-1.72:0);return[V,W,P]}const l=K(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:Q}}),c=new H(16771023),u=new H(14719861),m=new H(13271146),p=new H(11227936);function d(b,y,g){const w=.5+.5*S(L*n*b+.2*v(24*b)),z=C((y-.77)*4.27),q=C(.47+.22*S(b*91)+.26*v(L*n*b)+.08*v(33*y)),k=(g>0?c:u).clone();g>0?k.lerp(p,z*(.19+.69*q)):k.lerp(m,.19+.35*q);const D=(.42+.49*w+.144*o()+.072*v(55*y))*(.66+.34*C(y*1.48));return k.multiplyScalar(D).toArray()}const h=[];for(const b of[-1,1]){const y=[],g=J(r,i,(w,z)=>(y.push(...d(w,z,b)),a(w,z,b)),b>0);g.setAttribute("color",new pe(y,3)),h.push(g)}for(const b of[0,1,2,3]){const y=[],g=J(b<2?r:i,1,(w,z)=>{const q=b===2?0:b===3?1:w,k=b<2?b:w;return y.push(...d(q,k,1)),a(q,k,z>.5?1:-1)},b%2===0);g.setAttribute("color",new pe(y,3)),h.push(g)}se(f,l,h);const x=G(15912877,.37,0,{side:Q}),M=[];for(const b of[-1,1])M.push(J(8,6,(y,g)=>{const w=b*(y*17.5+1.8),z=-35.7+g*(13-y*3)+.73*v(y*2.7);return[w,9.2+y*1.89+(1-g)*3.05+.26*v(y*23),z]},b>0));if(se(f,x,M),ue(f,Y(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),t>0){const b=[];for(let g=0;g<=r;g++)b.push(a(g/r,1,-1));ve(f,Y(16767923,.34),b,.43,r,5);const y=G(10704935,.41);ie(f,y,t===2?46:16,()=>{const g=o(),w=.72+o()*.23,[z,q,k]=a(g,w,1);return[z,q+.11,k,.19+o()*.52,.19,.35+o()*.48,0,(g-.5)*2.5]},5)}}function Bn(e,s,t){const o=ye(e,s,0,-3,6.88,3.21);if(!o)return()=>{};const n=ne(s.seed+215),r=[14,42,96][t],i=19.41,f=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],a=[],l=J(r,f.length-1,(g,w,z,q)=>{const[k,D]=f[q],V=g*L,P=.45*v(3*V)+.38*v(7*V+w)+.22*v(14*V-w)+.26*v(31*V+w*.7),R=D*(1+.084*v(V)+P*.056),F=new H(16772314).multiplyScalar(.77+.14*(k/i)+.074*v(29*V+w)+.06*n());return a.push(...F.toArray()),[R*v(V),k+.12*v(6*V)*D/16,R*S(V)*.91]});l.setAttribute("color",new pe(a,3));const c=K(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:Q}});N(o,l,c);const u=K(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:Q,vertexColors:!0}}),m=[],p=J(r,[3,5,12][t],(g,w)=>{const z=L*g,q=(13.18+.52*v(5*z)+.32*S(17*z))*w,k=new H(16773072);return k.lerp(new H(10637587),C(.81*w**2+.14*v(11*z+w*2)+n()*.42)),m.push(...k.toArray()),[q*v(z),20.28-.94*w*w+.1*v(13*z)*w,q*S(z)*.91]},!0);p.setAttribute("color",new pe(m,3));const d=N(o,p,u);if(t>0){const g=[];for(let w=0;w<(t===2?36:18);w++){const z=w/(t===2?36:18)*L,q=[];for(let k=3;k<9;k++){const[D,V]=f[k],P=k/(f.length-1),R=.45*v(3*z)+.38*v(7*z+P)+.22*v(14*z-P)+.26*v(31*z+P*.7),F=V*(1+.084*v(z)+R*.056);q.push(oe(F*v(z),D,F*S(z)*.91))}g.push(new jt(new rt(q),6,.14,4,!1))}se(o,G(15056792,.28),g)}const h=ue(o,K(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const x=Se(o,K(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),M=I(o,-5.2,20.74,-.83);if(ie(M,G(16777215,.33,0,{vertexColors:!0}),t?17:6,g=>{const w=n()*L,z=n()*4;return[v(w)*z,n()*2.75,S(w)*z,1.14,.71,.58,n(),n()*B,n()-.5,[4945702,6521912,2444050,10201660][g%4]]},5),t===2){const g=[];for(let w=0;w<5;w++)g.push(new Vt(n()*.47+1.1,.4,4,9).rotateX(B*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));se(M,Y(6591274,.34),g)}const b=new H(16774633),y=new H(16370059);return g=>{const w=g.heat[0],z=C(w*2.17),q=C((w-.29)*1.45);c.color.copy(b).lerp(y,q*.74),u.color.set(16777215).lerp(y,q*.63),d.visible=w>.36,h.visible=z<.99,h.scale.set(1-.34*z,1-z,1-.26*z),h.position.y=20.24+5.23*(1-z),x.visible=z>.14,x.scale.set(8+z*4,.35+.59*z,6+4*z),M.position.set(-6.4*(1-z)-2.1,20.61+.76*z,0),o.scale.set(1-.063*q,1-.045*q,1-.063*q)}}function Fn(e,s,t){const o=ye(e,s,1);if(!o)return()=>{};const n=K(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:Q}}),r=[16,43,86][t],i=J(r,8,(l,c)=>{const u=(-.68+l*1.64)*B,m=L*c,p=20.25+3.11*S(m)+v(u*3)+1.04*S(u*17);return[p*v(u)-2,8.86+v(m)*2.66+1.05*v(u*14),p*S(u)+2.93]});N(o,i,n);const f=Se(o,K(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,t?18:8);f.rotation.y=.58;const a=new H(14844468);return l=>n.color.set(16366195).lerp(a,C(l.heat[0]))}function An(e,s,t){const o=ne(s.seed+83),n=I(e,0,0,2.6),r=K(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:Q}}),i=[16,28,54][t];N(n,J(i,6,(l,c)=>{const u=l*L,m=c*(28.2+v(u*12)*.87);return[v(u)*m,.3*c**5+.06*S(u*7)*c,S(u)*m*.93]},!0),r,0,0,0,3);const f=I(n);ie(f,G(16777215,.32,0,{vertexColors:!0}),[8,26,56][t],l=>{const c=o()*L,u=14+o()*12;return[v(c)*u,o()*1.22,S(c)*u*.93,.77+o()*1.16,.8+o()*.5,.63+o()*.65,o(),o()*B,o(),[16042616,16769451,15116113,13734978,7245097][l%5]]},5);const a=[];if(t>0)for(let l=0;l<(t===2?3:1);l++){const c=ie(n,ee("dew"),t===2?24:16,()=>{const u=o()*L,m=17.1+o()*9.56,p=.34+o()**2*1.45;return[v(u)*m,.12,S(u)*m*.93,p,p*.69,p]},6,5);a.push(c)}return(l,c)=>{const u=C(l.heat[0]*2.28),m=C(l.temp*1.1+.23*u);n.scale.set(.69+.31*u,1,.69+.31*u),n.position.y=5.58+1.51*u,r.opacity=.49+.33*u;for(let h=0;h<a.length;h++)a[h].visible=u>.2&&m>.05,a[h].scale.y=.14+m*(.76+.69*v(c*(6+h)+3.1*h));const p=l.step?1:l.progress,d=l.removed?.length===2;f.position.y=.1+.29*u+(1-p)*16,f.visible=p>.02,f.scale.setScalar((.54+.46*p)*(d?.55:1)),n.scale.multiplyScalar(d?.57:1)}}function Ln(e,s=2){const{root:t,base:o}=Ae("蒜香黄油扇贝");e.parentUid||jn(o,e,s);const n=I(o,0,e.parentUid?-6.73:0,0),r=[Bn(n,e,s),Fn(n,e,s)];return e.parentUid||r.push(An(o,e,s)),t.userData.update=(i,f=0)=>{if(+i.id==75)for(const a of r)a(i,f)},t.userData.setProgress=i=>t.userData.update({...e,progress:i}),t.userData.update(e),t}function _n(e,s,t,o,n,r){const i=I(e,-45,0,-11);i.name="虾头 · 额剑与触须";const f=ne(s.seed+81);function a(u){return Math.max(.045,1-(u*2-1)**2)**.34*(12.4+2.43*u)}const l=[],c=J([8,14,27][t],[10,20,37][t],(u,m)=>{const p=m*L,d=a(u)*(.98+.035*v(9*p+u)),h=new H(5534317);return h.lerp(new H(15458755),.93*C(.39-.75*S(p)+f()*.12)),h.lerp(new H(3947572),.48*C(1-Math.abs(u-.71)*19)),l.push(...h.toArray()),[-19+40*u+2.42*S(p),d*S(p)-.4,v(p)*d*.86]},!0);c.setAttribute("color",new pe(l,3)),N(i,c,o);for(const u of[-1,1]){Se(i,n,-12.7,4.3,6.72*u,3.36,2,2.5,t?12:6),Se(i,Y(2628880,.14,.35),-14,5,8.31*u,2.34,2.32,2.28,t?14:7),t&&Se(i,Y(16775382,.17),-14.62,6.33,9.69*u,.56,.51,.42,6),Ke(i,r,(d=>h=>[-12-15*v(h*B)+57*h**1.74*d,2.91-13.82*v(h*B*.76),u*(6.7+18.3*v(h*B*.64)+2.91*h)])(1),d=>.75-.64*d,t===2?39:15,t?6:4),Ke(i,n,d=>[-13-15*d,1.5-2.85*v(B*d),u*(5.2+10.4*d)],d=>.57-.43*d,t?14:7,5);const p=[];for(let d=0;d<5;d++){const h=-5+d*5.6;p.push(fe([[h,-3.8,6.4*u],[h-2.1,-7.7,11.26*u],[h+1.2,-11.4,15.72*u],[h+6.4,-13.39,17.33*u],[h+10.3,-11.63,16.51*u]],.85-d*.065,t===2?14:7,t?6:4))}se(i,n,p)}if(Ke(i,r,u=>[-7-21.7*u,8.31+4.8*u-.82*v(8*u),0],u=>2.2*(1-u)+.13,t?19:8,t?7:4),t>0){const u=[];for(let m=0;m<7;m++){const p=m/8,d=-7-21.7*p,h=8.31+4.8*p-.82*v(8*p);u.push(new To(.73,3.5-p*1.18,5).rotateZ(.64).translate(d,h+1.52,0))}se(i,r,u),ie(i,G(4404261,.33),t===2?62:19,()=>{const m=.23+.55*f(),p=(f()-.5)*3.3,d=a(m)*1.005;return[-19+40*m+2.42*S(p),d*S(p)-.3,v(p)*d*.86,.24+f()*.28,.18,.28]},5)}}function Tn(e,s,t,o,n,r){const i=[3,7,14][t],f=[9,18,32][t],a=[];for(let c=0;c<2;c++){let M=function(w,z=1){const q=p.length/3,k=c*3+w/i,D=k/6,V=Math.min(5,Math.floor(k)),P=k-V;for(let R=0;R<f;R++){const F=R*L/f,j=S(F),A=v(F),W=Xo(1-D,j,A,!0),_=Ko(9*D,j*1.82,A*2.16),X=(Z(n[V],n[V+1],P)-.84)*(.961+.023*_-.044*W+.022*v(F*2+D*8.1))*z,U=X*j-.048*X*Math.exp(-13*A*A)*Math.max(0,j),T=X*A*.935,E=C((.64-j+.57*_)*.74+.62*W+.21*C(_+.24));p.push(0,U,0),x.push(1,1-.59*E*z,1-.78*E*z),h.push(D,R/f),m.push([V,P,T])}return q},b=function(w,z){for(let q=0;q<f;q++){const k=(q+1)%f;d.push(w+q,w+k,z+q,z+q,w+k,z+k)}};const u=ye(e,s,c);if(!u)continue;const m=[],p=[],d=[],h=[],x=[];let y=M(0);for(let w=1;w<=i*3;w++){const z=M(w);b(y,z),y=z}(!c||s.removed.includes(0)||s.parentUid)&&b(M(0,0),M(0)),(c||s.removed.includes(1)||s.parentUid)&&b(M(i*3),M(i*3,0));const g=Ne(p,d,h,x);N(u,g,o),a.push({geo:g,samples:m,last:y})}let l=-1;return(c,u)=>{if(l!==c){l=c;for(const{geo:m,samples:p}of a){const d=m.attributes.position;for(let h=0;h<p.length;h++){const[x,M,b]=p[h],y=u[x],g=-y.rotation.y,w=.112+c*.179+x*.013,z=g+Z(x===0?0:(.013-w)*.5,x===5?0:w*.5,M);d.setX(h,y.position.x+r[x]*M*S(g)-b*v(z)),d.setZ(h,y.position.z+r[x]*M*v(g)+b*S(z))}d.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox()}if(a.length===2){const m=a[0].geo.attributes.normal,p=a[1].geo.attributes.normal,d=oe(),h=oe();for(let x=0;x<f;x++){const M=x+a[0].last;d.fromBufferAttribute(m,M).add(h.fromBufferAttribute(p,x)).normalize(),m.setXYZ(M,d.x,d.y,d.z),p.setXYZ(x,d.x,d.y,d.z)}}}}}function Un(e,s,t,o,n,r,i){const f=[],a=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],l=[],c=[14.5,13.15,12.98,11.1,10.23,9];for(let p=0;p<6;p++){const d=I(e);d.name="腹节 "+(p+1),l.push(d);const h=c[p],x=y=>Z(a[p],a[p+1],y)+.68*v(B*y),M=a[p];if(s.parentUid)continue;const b=[];for(const y of[-1,1]){let q=function(D,V){const P=y*(.065+2.55*V),R=1.43*V-1.25*v(V*B),F=x(D)+.45*v(D*B)+.19*S(7*P+4.3*D);return[Z(-1.54,h+1.48,D)+R,F*S(P),F*v(P)*.928]};const g=I(d,0,-.42*M,0),w=I(g,0,.42*M,0);b.push({pivot:g,sign:y});const z=[],k=J([5,10,21][t],[6,11,19][t],(D,V)=>{const P=new H(8359550),R=C(1-Math.abs(D-.68-.1*v(9*V))*7.09);return P.lerp(new H(2375493),R*.97),P.lerp(new H(16446685),C((V-.42)*1.56)+.18*v(11*D)),P.multiplyScalar(.9+.25*v(18*D+V)),z.push(...P.toArray()),q(D,V)},y>0);if(k.setAttribute("color",new pe(z,3)),N(w,k,o),t){const D=[];for(let V=0;V<=12;V++)D.push(q(.995,V/12));ve(w,n,D,.41,13,4),N(w,J(7,4,(V,P)=>{const R=(P-.5)*B;return[1.5+h*.78*V,-.52*M-3.6*v(B*V)+v(R)*1.2,y*(.54*M+2.4*v(B*V)+.85*S(R))]},y>0),r)}}f.push(b)}if(!s.parentUid){const p=I(l.at(-1),c.at(-1)-1,0,0);for(let d=-2;d<=2;d++){const h=I(p);h.rotation.y=d*.44;const x=[],M=J(t?12:6,t?8:4,(b,y)=>{const g=y*2-1,w=new H(12162421);return w.lerp(new H(6325387),C(b*1.26)),w.lerp(new H(6964016),C((b-.81)*4.36)),x.push(...w.toArray()),[b*(19.7-1.45*Math.abs(d))-1.05*g*g,1.31*S(b*4.47)+1.21*Math.abs(g)+.25*v(g*9),5.57*g*v(B*b)**.37]},!0);M.setAttribute("color",new pe(x,3)),N(h,M,o),t>0&&ve(h,r,[[.81,1.3,0],[8,-.23,0],[16,-1.04,0]],.36,6,4)}}const u=Tn(e,s,t,i,a,c);function m(p){const d=C((p.heat[0]+p.heat[1])*.5);let h=-27,x=-11,M=-.02;const b=p.step>0?1:p.progress;for(let y=0;y<6;y++){const g=l[y];if(g.position.set(h,0,x),g.rotation.y=-M,h+=c[y]*S(M),x+=c[y]*v(M),M+=.112+d*.179+y*.013,f[y])for(const{pivot:w,sign:z}of f[y]){const q=s.removed.includes(y<3?0:1)?1:C(b*6-y);w.rotation.x=z*q*1.42,w.position.y=a[y]*(-.42+.37*q)}}u(d,l)}return m(s),m}function Nn(e,s,t){const o=I(e),n=G(16762142,.43,0,{side:Q}),r=K(16768870,{grain:.42,wet:.49,extra:{side:Q}}),i=B*.69,f=J(16,4,(l,c)=>{const u=(l-.5)*i;return[16.1*v(u),4+16.1*(1-S(u)),13*(c-.5)]});N(o,f,n);for(const l of[-1,1]){const c=J(18,4,(u,m)=>{const p=(u-.5)*i;return[15.8*m*v(p),19.25-m*14.68*S(p),l*6.3]});if(N(o,c,r),t>0)for(let u=0;u<6;u++){const m=(u/5-.5)*i;ve(o,Y(16775624,.3),[[0,19.39,l*6.57],[15.56*v(m),19.2-14.13*S(m),l*6.41]],.31,3,4)}}const a=ie(e,ee("dew"),9,l=>[l*3-13,0,S(l*6)*7,1.17,2.14,.86],6,6);return l=>{const c=l.step===1?l.progress:0,u=v(c*B);o.position.set(47-43*u,-3.41+u*49,-22+18*u),o.rotation.z=-.09-.37*u,o.rotation.y=.34,o.scale.z=l.step>=2?.61:1-.38*u,a.visible=c>.23&&c<.84,a.position.y=24+17*C(1-(c-.24)*1.68)}}function Wn(e,s=2){const{body:t,base:o,updates:n,finish:r}=Re(e,"柠檬大虎虾",14),i=K(16777215,{rough:.25,grain:.53,wet:.85,dots:.4,roasted:14438680,grate:.59,pigment:.81,extra:{vertexColors:!0,side:Q}}),f=K(14072219,{rough:.29,grain:.39,wet:.72,roasted:16162909,pigment:.87}),a=K(10911063,{rough:.3,grain:.44,wet:.45,roasted:14965281,grate:.48,extra:{side:Q}}),l=K(13548451,{grain:.22,rough:.365,wet:.43,roasted:16773079,grate:.09,pigment:.93,extra:{vertexColors:!0,side:Q}}),c=l.onBeforeCompile;return l.customProgramCacheKey=()=>"tiger-prawn-79",l.onBeforeCompile=u=>{c(u),u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,smoothstep(.13,.86,qStrength)*.87);
    `)},e.parentUid||_n(t,e,s,i,f,a),n.push(Un(t,e,s,i,f,a,l)),e.parentUid||n.push(Nn(o,e,s)),n.push(u=>{(u.step>0||u.progress>.01)&&(t.rotation.x=0)}),r()}function In(e,s,t){const o=ne(s.seed+206),n=[28,96,192][t],r=G(14013390,.235,.83,{side:Q}),i=me([[1.31,0],[1.29,28.47],[.28,30.77],[.21,31.85],[1.4,32.73],[7.28,34.65],[20.29,37.59],[26.19,39.41],[26.71,40.37],[27.45,40.32],[27.76,39.86]],n);if(_e(i,(a,l,c)=>{const u=Math.atan2(a,c),m=C((l-.3)/4)*C((27-l)*.55),p=(.85*S(u*(t?48:14))+.16*S(u*12+4*l)+.12*o())*m;return[a+v(u)*p,l+.14*S(u*39),c+S(u)*p]}),N(e,i,r),$(e,Y(14868958,.21,.84),39.74,.86,27.38,n),t&&($(e,Y(9865076,.29,.73),31,.58,1.89,n),$(e,Y(13088915,.24,.74),22.38,.48,1.66,n)),s.removed.length||0){const a=K(15182381,{grain:.39,wet:.8,dots:.28});ie(e,a,t?32:8,()=>{const l=L*o(),c=27*o();return[v(l)*c,1.71,S(l)*c,.9+o()*2.9,.3,.6+o()*1.83,0,o()*B]},6)}}function Mo(e,s=2){const t=I(e),o=[16,39,72][s];he(t,ee("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],o,0,0,0,8),$(t,ee("rim"),41.08,.53,.41,o,0,0,9),s&&$(t,ee("heavy"),32.81,.7,14.75,o,0,0,9);const n=ue(t,ee("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)ue(t,Y(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return t}function En(e,s,t,o){const n=ye(e,s,t);if(!n)return()=>{};const r=ne(s.seed+1271*t),i=L/3,f=t*i;if(!o){const w=K(16760892,{grain:.42,wet:.33,rough:.31,extra:{side:Q}});N(n,me([[2.45,.01],[2.6,31.2],[6,32.4],[19,35.41],[21.7,34.56],[21.93,.05]],8,f,i),w)}const a=K(16777215,{rough:.245,wet:.39,grain:.38,scale:1.74,extra:{vertexColors:!0}}),l=o===2?new Rt(1.92,1.87,1.67,1,.46):new nt(1.82,1.92,1.71);_e(l,(w,z,q)=>[w*(1+.145*z),Math.min(z,.79),q*(1-.12*w)]);const c=[14,26,37][o],u=o===2?[1,3,5,7,9,12]:o?[1,3,5,7,10]:[1,3,4,6];if(ie(n,a,c,w=>{let z=0;for(;w>=u[z];)w-=u[z++];const q=f+i*(w+.5+.28*(r()-.5))/u[z],k=(z+.54)*(34/u.length)+r()*.91,D=[4.51,3.52,3.14][o];return[v(q)*k,22.31+1.95*r()+1.79*(1-k/35),S(q)*k,D*1.03,D*1.12,D,.36*r(),q+.55*r(),.32*r(),[16762154,16768067,15972136,15309592,16764719][Math.floor(r()*5)]]},6,0,l),o){const w=ne(s.seed+4021*t),z=o===2?3:2,q=o===2?[1,3,5,8,10]:[1,3,5,8],k=q.reduce((P,R)=>P+R),D=[[0,-.91],[.69,-.82],[.95,-.28],[1.03,.37],[.93,.82],[0,.82]],V=J(o===2?7:5,D.length-1,(P,R,F,j)=>{const[A,W]=D[j],_=P*L;return[v(_)*A*(1+.15*W),W,S(_)*A*(1-.13*v(_))]});ie(n,a,z*k,P=>{const R=Math.floor(P/k),F=R/(z-1);let j=P%k,A=0;for(;j>=q[A];)j-=q[A++];const W=(j+.5+.16*(w()-.5))/q[A],_=f+W*i,X=(A+.46)*(32.15+1.85*F)/q.length+.59*w(),U=Z(o===2?5.44:7.54,o===2?17.64:16.53,F)+w()-.5,T=o===2?3.37:4.26,E=[16693801,16763442,16036130,15310107,16767567,16758831][Math.floor(w()*6)];return[X*v(_),U,X*S(_),T,T*1.23,T*1.11,.38*w(),_+.61*w(),.38*(w()-.5),E]},6,0,V),V.dispose();for(let P=0;P<2;P++){if(!s.removed.includes((t+(P?1:2))%3))continue;const R=f+i*P,F=R+(P?B/2:-B/2),j=[];for(let A=0;A<6;A++){const W=6.9+w()*20.84,_=W*v(R),X=W*S(R),U=v(F),T=S(F);j.push(fe([[_-.96*U,27.21,X-.96*T],[_+2.91*U,26.93,X+2.91*T],[_+2.49*U,24.79,X+2.49*T],[_+1.83*U,20.44+w()*4,X+1.86*T]],.38+w()*.46,7,5))}se(n,Y(16768620,.19),j)}}l.dispose();const m=I(n),p=[];for(let w=0;w<[8,21,36][o];w++){const z=f+.24+r()*(i-.48),q=8+20*r(),k=v(z)*q,D=S(z)*q,V=r()*L,P=27.94+r()*3.74,R=4.4+r()*3.32;p.push(fe([[k-R*S(V),P-.83,D-R*v(V)],[k,P,D],[k+R*S(V),P-.53,D+R*v(V)]],.69+r()*.53,o?5:3,o?5:4))}const d=K(16773038,{grain:.31,wet:.34});se(m,d,p);const h=I(n,0,26.38),x=K(16767362,{grain:.43,wet:.82,dots:.27,rough:.19,extra:{side:Q,vertexColors:!0}}),M=ne(s.seed+821),b=Array.from({length:64},()=>{const w=M()*L,z=Math.sqrt(M())*31;return[v(w)*z,S(w)*z,1.22+M()*2.35,.25+M()*.76]}),y=[],g=J([11,26,51][o],[7,13,29][o],(w,z)=>{const q=f+i*w,k=(32.39+1.51*S(q*19)+.86*v(q*25))*z,D=k*v(q),V=k*S(q),P=v(.66*D+.17*V)*.52+.45*S(.24*D-.67*V)+.17*v(1.12*V+.61*D);let R=0,F=0;for(const[W,_,X,U]of b){const T=C(1-((D-W)**2+(V-_)**2)/(X*X));R+=T*.94,F+=T*U*1.46}const j=1.87*(1-z)+P+.81*R-1.71*z**9,A=new H(16777215).lerp(new H(9845518),C(F+.13*P+.14*z));return y.push(...A.toArray()),[D,j,V]},!0);return g.setAttribute("color",new pe(y,3)),N(h,g,x),w=>{const z=C((w.heat[0]-.11)*1.26);m.visible=z<.93,m.scale.y=1-.115*z,d.color.set(16773038).lerp(new H(15384140),z),h.visible=z>.08,h.scale.set(C(z*1.16),.55+.52*z,C(z*1.16)),x.color.set(16771478).lerp(new H(16035889),z*.55)}}function Yn(e,s=2){const{root:t,base:o}=Ae("芝士玉米盅"),n=[];e.parentUid||In(o,e,s);const r=I(o,0,e.parentUid?-2.18:0,0);for(let i=0;i<3;i++)n.push(En(r,e,i,s));if(!e.step){const i=I(o,0,24.89,-39),f=Mo(i,s);f.position.z=39,n.push(a=>{const l=a.progress;i.rotation.x=-1.52*l,i.position.y=24.89+4.3*l,i.position.z=-39-8*l})}return t.userData.biteEffect=(i,f)=>Kn(o,e,i,f,s),t.userData.update=(i,f=0)=>{if(+i.id==80)for(const a of n)a(i,f)},t.userData.setProgress=i=>t.userData.update({...e,progress:i}),t.userData.update(e),t}function Kn(e,s,t,o,n){if(n<1||s.parentUid||(s.heat?.[0]||0)<.42)return;const r=L/3,i=[-1,1].filter(w=>!s.removed.includes((o+w+3)%3));if(!i.length)return;const f=ne(s.seed+3511*o),a=[],l=G(16768888,.245,.024,{side:Q}),c=6,u=9,m=(w,z,q)=>e.localToWorld(oe(z*v(w),q,z*S(w)));for(let w=0;w<(n===2?6:3);w++){const z=i[w%i.length],q=(o+(z>0?1:0))*r,k=w<2?29.32:4.31+f()*24.28,D=26.31+f()*.68,V=t.worldToLocal(m(q-z*.11,k,D)),P=m(q+z*.12,k-.42,D),R=.045+f()*.049,F=73e-5+f()*81e-5,j=[];for(let A=0;A<2;A++){const W=N(t,J(u,c,()=>[0,0,0]),l);W.frustumCulled=!1,W.raycast=()=>{},j.push(W)}a.push({free:V,plate:P,rest:R,width:F,lines:j,phase:f()*B})}const p=oe(),d=oe(),h=oe(),x=oe(),M=oe(),b=oe(),y=oe(1,0,0),g=oe(0,1,0);return w=>{t.updateWorldMatrix(!0,!1);for(const z of a){const q=t.worldToLocal(b.copy(z.plate)),k=q.distanceTo(z.free),D=C((k-z.rest)/.064);p.subVectors(q,z.free).normalize(),d.crossVectors(p,Math.abs(p.y)>.93?y:g).normalize(),h.crossVectors(p,d).normalize();for(let V=0;V<2;V++){const P=z.lines[V];if(P.visible=w>.194&&D<.993,!P.visible)continue;const R=P.geometry.attributes.position,F=.41+.16*v(z.phase);for(let j=0;j<=u;j++){const A=j/u,W=(V?1-F:F)*A*(1-D);x.lerpVectors(V?q:z.free,V?z.free:q,W),x.y-=(.0014+.043*k)*v(W*B)+.009*D*A*A,x.z+=.00134*v(z.phase+W*B)*v(W*B);const _=z.width*(1-.53*A*A)*Math.sqrt(.017/(.017+k))*(1-D*.93);for(let X=0;X<=c;X++){const U=X*L/c;M.copy(x).addScaledVector(d,_*v(U)).addScaledVector(h,_*S(U)),R.setXYZ(X*(u+1)+j,M.x,M.y,M.z)}}R.needsUpdate=!0,P.geometry.computeVertexNormals()}}}}function Gt(e){const s=Math.sqrt(Math.max(0,1-((e-.204)/.204)**2)),t=1-.26*Math.sin(B*C((e-.27)/.73));return e<.282?24*s+.19:e<.36?Z(22.34,14.7,(e-.282)/.078):15.88*t}function Xn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"照烧杏鲍菇",6.87),r=K(16777215,{grain:.36,wet:.41,rough:.37,dots:.13,roasted:12353859,pigment:.78,extra:{vertexColors:!0}}),i=K(8406315,{grain:.57,wet:.27,roasted:5386275}),[f,a,l]=[0,.42,1],c=e.seed%17;function u(h,x,M){const b=(h-.5)*108+x*1.24*S(5*h+c),y=Gt(h),g=x*y+2.87*v(6*h+c),w=M*(5.49+.41*S(h*11+x*1.7)+.12*v(14*x+8*h))*(1-.28*Math.abs(x)**9);return[b,w,g]}function m(h,x,M,b,[y,g,w]){const z=new H(h<.38?16044700:16113593),q=C((h-.32)*-19)*C((Math.abs(x)-.83)*6.47);return z.lerp(new H(7946532),Math.max(q,C(1-h*23))),z.multiplyScalar(.91+.083*v(w*2.34+.18*y)+.046*S(y*.21)),z.toArray()}const p=K(13146209,{grain:.31,wet:.54,rough:.25,roasted:7288083,pigment:.94}),d=G(11359778,.185,.04,{transparent:!0,opacity:.51,side:Q});for(let h=0;h<2;h++){const x=ye(t,e,h);if(!x)continue;const M=h?a:f,b=h?l:a;Ie(x,r,M,b,u,m,[8,17,34][s],[6,11,19][s],s?5:2),h||(N(x,J(s?36:15,6,(z,q)=>{const k=(z-.5)*B*1.25,D=.204*(1-S(k)),V=u(D,Math.sign(k),q*2-1);return[V[0]-.29*S(k),V[1],V[2]+.37*v(k)]}),i),i.side=Q);const y=[];for(let z of[-1,1]){const q=h?7:5;for(let k=0;k<q;k++){const D=M+(b-M)*(k+.5)/q,V=[];for(let P=0;P<=12;P++){const R=P/6-1,F=D+z*R*Gt(D)*.0069;if(F<=M||F>=b)continue;const j=u(F,R*.93,1);j[1]-=.076,V.push(j)}V.length>1&&y.push(fe(V,.398,V.length-1,s?5:4))}}if(se(x,p,y),s){const z=[];for(let q=0;q<(s===2?25:11);q++){const k=-.92+1.84*q/(s===2?24:10),D=[];for(let V=0;V<=10;V++){const P=u(Z(M,b,V/10),k+.014*v(V*.51+k),-1);D.push(P)}z.push(fe(D,.105,10,4))}se(x,K(15256722,{grain:.33,roasted:10971436}),z)}const g=N(x,J(26,11,(z,q)=>{const k=u(Z(M,b,z),q*1.94-.97,1);return k[1]+=.17+.12*v(z*4+q*23),k},!0),d,0,0,0,3),w=g.geometry.index.count;n.push(z=>{const q=z.step?1:z.progress;g.visible=q>.01,g.geometry.setDrawRange(0,Math.floor(11*q)*w/11),d.opacity=.49-.22*C(z.heat[1])})}return o()}function zo(e,s=2,t=!1){const o=I(e),n=G(16244911,.61,0,{side:Q}),r=t?L*.77:L,i=[14,27,48][s];N(o,J(i,4,(a,l)=>{const c=a*r+.18;return[l*17.33-8.665,7.46*S(c),22.11*v(c)]}),n);for(let a of[-1,1])N(o,J(i,1,(l,c)=>{const u=l*r+.18;return[a*6.93+c*.79,7.57*S(u),22.21*v(u)]}),G(12621131,.36,.38,{side:Q}));const f=ue(o,G(11582604,.51),12.33,.49,9.38,1.21,7.64,4.2,.2);return f.rotation.z=.03,f.userData.handle="peel",o}function Hn(e,s,t,o,n,r,i){const f=[118.6,124.7,116.3][t],a=4.61+.37*v(s.seed+t),l=s.seed+t*13;function c(b){return[(b-.5)*f,1.07*v(5*b+t),1.32*v(6*b+t)]}function u(b){return a*(1-.145*b+.061*S(4*b))*Math.max(.001,1-C((b-.863)*7.26))**.49}N(e,J([12,24,48][o],[8,13,20][o],(b,y)=>{const[g,w,z]=c(b),q=L*y,k=u(b)*(.986+.027*S(9*q+.3*v(6*b))+.023*S(10*q));return[g,w+S(q)*k,z+v(q)*k]},!0),n);const[m,p,d]=c(0),h=ke(e,Y(12773250,.49),u(0)*.979,.41,m,p,d,o?19:9);if(h.rotation.z=B/2,o){const b=[];for(let y=0;y<(o===2?12:6);y++){const g=L*y/(o===2?12:6),w=[];for(let z=0;z<=11;z++){const q=.82*z/11,[k,D,V]=c(q),P=u(q)*.988;w.push([k,D+P*S(g),V+P*v(g)])}b.push(fe(w,.081,12,4))}se(e,K(9221696,{rough:.41,grain:.28,roasted:6717994}),b),ie(e,G(16116159,.32),o===2?14:6,y=>{const g=.1+.7*(y*127%19)/19,w=Math.sin(y*23+l)*1.42,[z,q,k]=c(g);return[z,q+u(g)*S(w),k+u(g)*v(w),.31,.29,.32]},5)}const x=[],M=[];for(let b=0;b<(o===2?26:15);b++){const y=b/(o===2?25:14),g=.76+y*.207,w=b*2.394+t,[z,q,k]=c(g),D=u(g),V=9.87-4*y,P=J(o?7:4,o?5:3,(R,F)=>{const j=w+(F-.5)*1.47*v(B*R)**.57,A=D*(.87+.42*v(B*R))*(1-.46*R*y);return[z+(R-.35)*V,q+S(j)*A,k+v(j)*A]},!0);b%3===0?M.push(P):x.push(P)}for(let b=0;b<5;b++){const y=.14+b*.135,g=b*2.32,[w,z,q]=c(y),k=u(y);x.push(J(5,4,(D,V)=>{const P=g+(V-.5)*1.08*v(B*D),R=k*(.98+.13*v(B*D));return[w+(D-.5)*8.82,z+S(P)*R,q+v(P)*R]},!0))}se(e,r,x),se(e,i,M)}function Gn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"海盐芦笋",6.63),r=K(7710496,{rough:.37,grain:.49,wet:.37,scale:1.6,roasted:5867036,grate:1.12}),i=K(6325281,{grain:.36,dots:.33,roasted:4086804,extra:{side:Q}}),f=K(6313784,{grain:.46,dots:.25,roasted:4338449,extra:{side:Q}}),a=[];for(let c=0;c<3;c++){const u=ye(t,e,c,(c-1)*2.2,.63*(c%2),(c-1)*12.45);u&&(Hn(u,e,c,s,r,i,f),a.push({p:u,i:c}))}let l;return e.step||(l=zo(t,s)),n.push(c=>{const u=c.step?1:c.progress;for(const{p:m,i:p}of a)m.position.z=(p-1)*(11.46+3.74*u),m.rotation.y=(p-1)*.043*u;l&&(l.position.set(-17-54*u,1+7*u,0),l.rotation.x=2.7*u,l.scale.z=1+.07*u)}),o()}function Zn(e,s=2){const{body:t,updates:o,finish:n}=Re(e,"蜂蜜菠萝圈",6.48),r=K(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:Q}}),i=Ho(e.seed,!0),f=(a,l,c)=>{const u=L*a-B*.75,m=C((l+1)*.5),{eye:p,glow:d,body:h,channel:x,fine:M,long:b,tissue:y}=i(a,m,c),g=40.12+.919*h+.229*y-2.084*p-.516*c*c,w=12.3+.31*h+.137*y+.264*c*c,z=w+(g-w)*m,q=v(u)*z-2.13*(1-m),k=S(u)*z+1.16*(1-m),D=c*(5.81+.27*h+.17*y+.077*b+.047*M+.184*d-.463*x-.776*p)*(1-.147*Math.abs(l)**12);return[q,D,k]};for(let a=0;a<4;a++){const l=ye(t,e,a);if(!l)continue;const c=.25*a,u=c+.25;Ie(l,r,c,u,f,(x,M,b,y)=>{const g=C((M+1)*.5),{eye:w,glow:z,body:q,channel:k,long:D,tissue:V}=i(x,g,b),P=C((M-.76)*3.4),R=new H(16757781).lerp(new H(16774044),C(.692-.617*g+.279*z+.123*V+.163*D+.173*q));return R.lerp(new H(11883018),C(.584*w+.327*P+.201*k)),R.multiplyScalar(.991+.077*V-.171*k-.163*w),R.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const p=G(16229923,.179,0,{transparent:!0,opacity:.177,side:Q,depthWrite:!1}),d=N(l,J(54,11,(x,M)=>{const b=Z(c,u,M),y=i(b,.411,1),g=f(b,-.62+x*(1.18+.231*y.body)+.173*y.tissue,1);return g[1]+=.052+.131*v(x*B)*(.813+.326*y.long),g}),p,0,0,0,2),h=d.geometry.index.count;o.push(x=>{const M=C((x.step?1:x.progress)*4-a);d.visible=M>.003,d.geometry.setDrawRange(0,Math.floor(M*h/6)*6)})}return n()}function On(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"黄油香菇",14.3),r=K(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:Q}}),i=K(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:Q}}),f=K(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:Q}}),a=e.seed%41;for(let l=0;l<2;l++){let d=function(b,y){const g=u+b*B,w=30.4+.93*S(g*6+a)+1.13*v(g*3)+.49*v(g*19),z=-13.53+19.57*y**2.19+.73*v(g*7)*y,q=Math.abs(v(g*3))*y,k=C(1-q*10.6)*C((.77-y)*13),D=new H(6173471).lerp(new H(10775878),y*.62+.23*v(y*43+2*g));return D.lerp(new H(16768931),k),p.push(...D.toArray()),[v(g)*w*y,z+k*1.86,S(g)*w*y]};const c=ye(t,e,l);if(!c)continue;const u=(l-1)*B,m=[16,36,72][s],p=[],h=J(m,[8,19,32][s],d);h.setAttribute("color",new pe(p,3)),N(c,h,r),N(c,J(m,9,(b,y)=>{const g=u+b*B,w=30.4+.93*S(g*6+a)+1.13*v(g*3)+.49*v(g*19);return[v(g)*w*y,-2.46+8.55*y**1.47+.73*v(g*7)*y,S(g)*w*y]},!0),i);const x=[],M=[12,34,56][s];for(let b=0;b<M;b++){const y=u+(b+.27)/M*B;x.push(J(s?8:4,2,(g,w)=>{const z=Z(b%3===0?10.31:4.72,28.86+.37*S(y*19),g),q=y+.016*(w-.5)+.021*v(B*g);return[z*v(q),-2.13+8.46*(z/30)**1.41+2.91*v(w*B)*v(B*g)**.56+.47*v(y*7)*g,z*S(q)]},!0))}se(c,f,x),N(c,me([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,u,B),i);for(const b of[u,u+B]){const y=J(s?24:9,3,(g,w)=>{const z=g*30.31,q=-12.6+18.67*g**2.16,k=-2.21+8.32*g**1.49;return[z*v(b),Z(q,k,w),z*S(b)]});N(c,y,i)}if(l===0){const b=ue(c,K(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),y=Se(c,K(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(g=>{const w=g.step?1:g.progress,z=C(g.heat[0]*1.68);b.visible=w>.01&&z<.99,b.position.y=7.77+26*(1-w)-3.57*z,b.rotation.y=.23+(1-w)*.67,b.scale.set(1-.22*z,1-z,1-.21*z),y.visible=z>.03,y.scale.set(8.3*z,2.04*z,9.75*z)})}}return o()}const xt=new Map;function gt(e,s,t,o){e.save(),e.translate(s,t),e.rotate(-.34),e.fillStyle="#ffd3b3",e.beginPath(),e.arc(0,0,o,0,L),e.fill(),e.fillStyle="#fff1d5",e.beginPath(),e.arc(0,0,o*.94,0,L),e.fill();for(let n=0;n<10;n++){const r=L*n/10;e.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],e.beginPath(),e.moveTo(S(r)*o*.12,v(r)*o*.12),e.arc(0,0,o*.855,r+.04,r+L*.1-.04),e.closePath(),e.fill(),e.strokeStyle="#f7a17e",e.lineWidth=1.2;for(let i=0;i<7;i++){const f=r+.08+i*.062,a=i%3*.15;e.beginPath(),e.moveTo(S(f)*o*(.19+a),v(f)*o*(.19+a)),e.lineTo(S(f)*o*(.8-a*.4),v(f)*o*(.8-a*.4)),e.stroke()}}e.restore()}function vt(e,s,t,o,n){const r=e.createRadialGradient(s-.3*o,t-.4*o,1,s,t,o);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),e.fillStyle=r,e.beginPath(),e.arc(s,t,o,0,L),e.fill(),e.fillStyle="#3f344f",e.beginPath();for(let i=0;i<10;i++){const f=i*L/10+n,a=(i%2?.18:.35)*o;e.lineTo(s+.1*o+a*S(f),t-.38*o+a*v(f))}e.closePath(),e.fill()}function Jn(e){const s=document.createElement("canvas"),t=s.width=e===108?512:1536,o=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[e],[i,f,a,l,c,u]=r,m=ne(537);n.fillStyle=i,n.fillRect(0,0,t,o);const p=t/2;if(e===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(t,510),n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill();for(let d=0;d<11;d++){const h=d*160-65;n.fillStyle=d%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,o),n.lineTo(h+64,428+d%3*50),n.lineTo(h+160,o),n.closePath(),n.fill()}gt(n,p,450,121),gt(n,p-318,297,74),gt(n,p+340,495,90),n.strokeStyle="#ffdbb0";for(let d=0;d<52;d++){const h=m()*t,x=90+m()*580;Math.abs(h-p)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,x,2+m()**2*8,0,L),n.stroke())}}else if(e===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let d=0;d<=t;d+=8)n.lineTo(d,432+38*v(d*.014));n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill(),vt(n,p-62,459,79,.43),vt(n,p+54,411,70,.91),vt(n,p+40,501,74,1.17)}else if(e===100)for(let d=0;d<9;d++)n.save(),n.translate(p,454),n.rotate(d*L/9+.21),n.fillStyle=d%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let d=0;d<16;d++){n.beginPath();for(let h=0;h<=t;h+=4)n.lineTo(h,352+d*13+22*v(h*.011+d*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=f,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",p,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(l,p,200),n.font="bold 23px sans-serif",n.fillText(c,p,251),n.fillStyle=a,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",p,655),n.font="21px serif",n.fillText(u+" mL",p,703),e!==108){n.textAlign="left",n.fillStyle=f,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=f;for(let d=160;d<360;d+=17)n.fillRect(60,d,128+104*m(),2.6);for(let d=65;d<280;d+=5+5*m())n.fillRect(d,474,1.5+m()*3.6,92)}return s}function Nt(e,s=.39,t=0){if(!xt.has(e)){const o={100:14135431,101:15893877,107:15391727,108:6833202}[e];let n;typeof document<"u"&&(n=De(new Uo(Jn(e))),n.colorSpace=No,n.anisotropy=4),xt.set(e,De(G(n?16777215:o,s,t,n?{map:n}:{})))}return xt.get(e)}function qo(e,s,t,o,n,r,i=L){const f=me([[t,n],[o,n]],r,-i*.5,i);return N(e,f,Nt(s,.48))}function So(e,s,t,o=2){const n=[16,34,62][o],r=G(14867406,.26,.74,{side:Q}),i=I(e,0,s,0),f=ue(i,r,12.2,.37,10.4,t+4,.2,0,.18);f.userData.handle="peel";const a=o===2?12:5,l=N(i,J(n,a,()=>[0,0,0],!0),r);l.userData.handle="peel";const c=l.geometry.getAttribute("position"),u=I(i);ie(u,Y(15785938,.27),o?11:5,p=>[S(p*2.12)*5,-.76,v(p*2.19)*3,1.2,.51,.97],6);let m=-1;return(p,d=!0)=>{if(f.visible=d,p===m)return;m=p;const h=t-p*t*2;for(let x=0;x<=n;x++){const M=(x/n-.5)*B,b=t*v(M),y=Math.max(0,b-h),g=Math.min(B*.91,y/4.1),w=Math.max(0,y-B*.91*4.1),z=Math.min(h,b)+4.1*v(g)-w*.79,q=4.1*(1-S(g))+w*.63;for(let k=0;k<=a;k++){const D=S(M)*t*(k/a*2-1);c.setXYZ(k*(n+1)+x,z,q+.12*S(1.91*D+.77*b),D)}x===n&&(f.position.set(z+5.12*S(g),q+5.12*v(g),0),f.rotation.z=g,u.position.set(z-t*.76,q*.62,0),u.rotation.z=.79*g,u.visible=p>.38)}c.needsUpdate=!0,l.geometry.computeVertexNormals(),l.geometry.computeBoundingSphere()}}function ko(e,s=2){const t=I(e),o=[14,35,72][s],n=G(11641034,.35,0,{side:Q});if(he(t,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],o),s){const r=[],i=s===2?62:32;for(let f=0;f<i;f++){const a=L*f/i;r.push(new nt(.78,10,.51).translate(0,7.11,21.95).rotateY(a))}se(t,Y(12760538,.37),r),$(t,Y(13747935,.33),17.74,.28,15.47,o),$(t,Y(16776438,.4),7.04,.56,15.58,o),ue(t,16777198,7.92,.27,.78,0,15.61,0,.09)}return t.userData.handle="cap",t}function Qn(e,s,t){Ut(e,s,t);const o=[18,36,61][t],n=G(16315886,.41,0,{transparent:!0,opacity:.76,side:Q});he(e,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],o,0,0,0,11),qo(e,107,22.45,80.16,31.06,o),$(e,Y(12629458,.39),21.16,1.59,113.51,o),$(e,Y(15921133,.4),20.54,1.06,111.18,o);const r=I(e);if(t>0){const p=[];for(let h=0;h<=54;h++){const x=L*h/18;p.push([20.15*v(x),117.76+h*.157,20.15*S(x)])}ve(e,Y(15261144,.41),p,.64,54,5);const d=ne(s.seed+1537);ie(r,K(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=d()*L,x=d()*20+6;return[v(h)*x,11.63+d()*6.57,S(h)*x,1+d()*2.45,1.61,1.9]},6,0)}const i=I(e),f=K(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:Q}});function a(p,d){return N(i,J(t===2?48:18,8,(h,x)=>{const M=p+h*d,b=.72*v(17*M)+.69*S(25*M)+2.58*Math.max(0,v(8*M))**6,y=91.71+2.23*S(M*3.25)+1.64*C(b),g=Z(78.11-b,y,x),w=ge(s,g)-.31-.19*v(23*M+x*7);return[w*v(M),g,w*S(M)]}),f,0,0,0,6)}a(.77,L-1.54);const l=a(-.77,1.54),c=He(e,s,t,()=>31,13.09,86,62);let u,m;return s.step===0&&(u=ko(e,t)),s.step<2&&(m=So(e,130.52,19.53,t)),p=>{if(u){const d=p.step>0?1:p.progress;u.position.y=115.87+11.78*d+24.71*C((d-.73)*3.71),u.rotation.y=d*L*2.76,u.rotation.z=.42*C((d-.78)*4.54),u.visible=d<.999}c&&(c.visible=p.ml>0),i.visible=p.ml<198||p.removed?.includes(0),l.visible=!p.finishStep,r.visible=(p.finishStep||0)<2,r.position.y=p.ml<=.005?-3.69:0,m&&m(p.step===1?p.progress:0,p.step===1||p.progress>.76)}}function $n(e,s,t=2){Ut(e,s,t);const o=[15,34,61][t],n=Y(12040372,.18,.86);qo(e,100,22.17,101.71,31.59,o);const r=[];for(const m of[-1,1])r.push(fe([[12.93*m,166.68,-.2],[14.43*m,170.3,-4.8],[13.4*m,178.36,-12.8],[11.7*m,185,-14.4]],.94,14,5));if(se(e,n,r),$(e,n,13.49,.98,168.42,o),$(e,ee("rim"),13.82,1.76,183.87,o,0,0,12),$(e,ee("heavy"),13.96,1.39,158.7,o,0,0,12),t){const m=[];for(let p=0;p<31;p++){const d=p*L/31;m.push(fe([[31.4*v(d),106.33,31.4*S(d)],[31.61*v(d),116.4,31.61*S(d)],[29.2*v(d),128.1,29.2*S(d)]],.92,9,4))}se(e,ee("heavy"),m,12),He(e,s,t,p=>ge(s,p)+1.88,9.42,148,98)}const i=I(e,0,168.51,0);i.name="金属锁扣",i.userData.handle="clasp",ve(i,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,t?31:15,6);const a=I(e,0,184.4,-14.4),l=[];for(const m of[-1,1])l.push(ke(e,n,.95,1,11.7*m,184.21,-14.4,8));const c=I(a,0,3.94,14.4);c.userData.handle="cork";for(const m of[-1,1])ve(c,n,[[11.7*m,-3.4,-14.4],[13.56*m,7.61,-8.14],[13.37*m,7.69,1.11]],.96,7,5);const u=K(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return he(c,u,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],o),$(c,Y(11874080,.42),12.82,1.82,2.81,o),ke(c,n,1.02,30,0,7.52,1.11,8).rotation.z=B/2,ke(c,Y(9254976,.36),8.3,.23,0,10.63,0,o),t&&$(c,Y(15582346,.32,.16),5.82,.37,10.9,o),m=>{const p=C(m.step+m.progress),d=C(m.step-1+m.progress);i.rotation.x=-p*1.27;const h=C(d/.25)*(1-C((d-.39)/.54));a.position.y=184.4+p*.96+10.26*h,a.rotation.x=-2.79*C((d-.23)*1.39);for(const x of l)x.position.y=(184.4+a.position.y)*.5,x.scale.y=a.position.y-184.4+1.18}}function Co(e,s,t){const o=s===108,n=I(e);n.userData.handle="straw";const r=Y(o?16182234:16773839,.51),i=t?14:8,f=I(n),a=o?2.52:4.14,l=o?82.1:136.8;he(f,r,[[0,a],[l,a],[l+.26,a-.44],[l-.07,a-.56],[l-4.6,a-.56]],i);const c=I(n,0,o?11.4:l-1.25,0),u=o?77.5:26.75,m=o?1.99:4.19;if(he(c,r,[[0,m],[u,m],[u+.23,m-.46],[u,m-.57],[u-5.3,m-.57]],i),ke(c,Y(6634533,.71),m-.58,.21,0,u-4.7,0,10),t){const h=[];for(let x=0;x<8;x++)h.push(new Vt(m+.08,.22,4,i).rotateX(-B/2).translate(0,u-18+x*.91,0));se(c,Y(14733494,.42),h)}const p=I(n),d=o?ee("heavy"):G(14998203,.56);ue(p,d,o?9.26:13.7,o?94.64:162.6,o?5.7:8.51,0,o?43.2:80.4,0,1.6,13);for(const h of[-1,o?88.45:159.12])ue(p,16378321,o?9.45:14.86,3.58,1.81,0,h,0,.42);return{origin:n,inner:c,sleeve:p}}function es(e,s,t=2){const o=[12,24,48][t],n=K(15851448,{grain:.51,rough:.67,dots:.18,scale:1.2}),r=K(15060386,{grain:.59,dots:.32,scale:1.44,rough:.65}),i=me([[.16,.1],[.16,29.6],[2.71,35.27],[17.86,45.77],[38.82,49.83],[70.17,50.18],[83.78,47.59]],o,.25);_e(i,(b,y,g)=>{const w=Math.atan2(b,g),z=1+.012*S(w*8)+.008*S(w*19+y*.06);return[b*z,y,g*z]}),N(e,i,n);const f=J(o,2,(b,y)=>{const g=.25+b*L,w=47.59*(1+.012*S(g*8)+.008*S(g*19+83.78*.06)),z=48.71*S(B/6)/S((b*6%1-.5)*B/3),q=Z(w,z,y);return[q*v(g),83.78+y*2.92,q*S(g)]});N(e,f,r);const l=me([[86.7,48.71],[108.85,24.53],[110.71,21.8]],6,.25).toNonIndexed();if(l.computeVertexNormals(),N(e,l,r),t){const b=[],y=ne(s.seed+318);for(let g=0;g<(t===2?147:41);g++){const w=L*y(),z=[];for(let q=0;q<5;q++){const k=24+q*13.32+.43*y(),D=49.95-.0035*(k-55)**2+.53*S(w*8)+.46*S(w*19+k*.06);z.push([D*v(w),k,D*S(w)])}b.push(fe(z,.115+y()*.17,6,4))}se(e,G(14466957,.59),b)}const c=K(16775390,{grain:.18,wet:.64,rough:.25,extra:{side:Q}});he(e,G(14927e3,.43,0,{side:Q}),[[110.62,21.67],[110.67,18.81],[106.27,20.14],[97.3,27.3],[82,34.37],[66.7,36.46],[22,24.9],[17,.04]],o);const u=[[110.82,20.8],[110.89,17.13],[109.94,15.38],[107.13,15.59],[100.3,21.49],[90.2,29.84],[82,34]],m=N(e,me(u,o,-.19,2.47),c);N(e,me(u,o,2.28,L-2.47),c);const p=I(e,0,110.38,-20);he(p,n,[[0,22.57],[3.36,20.43],[5.44,16.64],[6.34,7.62],[6.02,5.31]],o,0,0,20);let d;if(s.step===0){d=I(p,0,6.44,20),d.userData.handle="tab",ke(d,Y(14136945,.35),6.04,5.82,0,-2.42,0,o);const b=$(d,Y(7511878,.33),6.08,.99,1.02,o,4.77);b.rotation.z=.21}const h=Co(e,102,t),{origin:x,sleeve:M}=h;return b=>{const y=b.step+b.progress,g=b.lidLift??(b.finishStep?1:0);if(m.visible=(b.finishStep||0)<2,d&&(d.position.y=6.44+28*C(y),d.rotation.z=.93*C(y)),p.rotation.x=-1.87*C((g-.39)*1.68),M.visible=y<2,M.position.y=-166*C(y-1),y<1.03)x.position.set(49.59,7.39,30.76),x.rotation.z=-.017;else{const w=C((y-1.03)*1.83),z=C(y-2),q=C((g-.44)*3.4),k=111*C(g/.42)-121*C((g-.76)/.24);x.position.set(49.59*(1-w+q),7.39+121*w-111*z+k,30.76*(1-w+q)),x.rotation.z=-.017*(1-w+q)}}}function ts(e,s,t=2){const o=I(e),n=K(14730143,{rough:.58,grain:.29,dots:.1}),r=K(6832945,{rough:.55,grain:.31,scale:1.32}),f=[N(o,new nt(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const x=N(o,new lo(62.17,101.01,8,14),Nt(108,.58),0,51.97,h*21.36);h<0&&(x.rotation.y=B),f.push(x);const M=N(o,J(1,1,(b,y)=>[(b-.5)*63.7,102.41+16.89*y,h*(1-y)*21.29]),h===1?n:r);M.material.side=Q,N(o,J(3,2,(b,y)=>[h*(31.87-8.23*v(b*B)*v(y*B)),102.39+y*16.87,(b-.5)*42.59*(1-y)]),n),ve(o,Y(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}ue(o,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)ue(o,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const a=I(o,-11.88,111.13,10.56);a.rotation.x=.683,$(a,Y(8475443,.3),4.12,.63,.21,18);const l=ke(a,G(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:c,sleeve:u,inner:m}=Co(o,108,t),p=f.map(h=>h.geometry.attributes.position.clone());let d=-1;return h=>{const x=h.step+h.progress,M=C(x),b=C(x-1),y=C(x-2),g=h.crushed?C(+h.crushed):0;if(u.visible=x<1,u.position.set(8.6*M,-35*M,0),u.rotation.z=M*.23,m.position.y=11.02+64.76*b,c.position.set(Z(25.51,-11.88,M),5.71+119.27*M-118.96*y,Z(24.3,10.56,M)),c.rotation.z=.01+.41*v(B*M),l.rotation.x=.41*y,g!==d){d=g;for(let w=0;w<f.length;w++){const z=f[w].geometry.attributes.position,q=p[w];for(let k=0;k<q.count;k++){const D=q.getX(k),V=q.getY(k),P=q.getZ(k),R=C(1-Math.abs(V)*.0194),F=R*R*(3-2*R),j=1-.33*F*g,A=(1.12*v(V*.28)+.91*v(2.27*V+D*.13))*F*g;z.setXYZ(k,D*(1+.092*F*g),V+A,w?(j-1)*21.16+A:P*j+Math.sign(P)*A)}z.needsUpdate=!0,f[w].geometry.computeVertexNormals()}}o.scale.set(1+.06*g,1-.23*g,1-.86*g)}}function os(e,s){const{root:t,base:o}=Ae("饮品拆封残件"),n=Y(12030032,.29,.48);if(e===100)$(o,n,13.73,.86,.88,21),ue(o,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(e===102&&s===0)ke(o,13874036,6.14,5.72,0,2.97,0,19),$(o,7511878,6.08,.95,6.51,18,4.77);else if(e===107&&s===0)ko(o,2);else if(e===107)So(o,1.81,18,2)(.71);else if(e===108||e===102){const r=e===108?91:151;ue(o,e===108?ee("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const i of[-1,1])ue(o,16443850,4.68,.93,10.21,i*r*.5,.65,0,.18)}else return null;return t}const bt=new Map;function ns(e){return bt.has(e)||bt.set(e,De(G(16777215,e?.28:.39,e?.71:0,{side:Q,vertexColors:!0}))),bt.get(e)}function ss(e,s,t,o){if(s.length<2)return;const n=new Me().copy(e.matrixWorld).invert(),r=new Me,i=new Bt,f=[],a=[],l=[],c=[],u=new le,m=new H;for(const h of s){const x=h.geometry,M=x.attributes,b=f.length/3;r.multiplyMatrices(n,h.matrixWorld),i.getNormalMatrix(r);for(let y=0;y<M.position.count;y++)u.fromBufferAttribute(M.position,y).applyMatrix4(r),f.push(u.x,u.y,u.z),u.fromBufferAttribute(M.normal,y).applyNormalMatrix(i),a.push(u.x,u.y,u.z),t.vertexColors&&(M.color?m.fromBufferAttribute(M.color,y):m.set(16777215),m.multiply(h.material.color),l.push(m.r,m.g,m.b));if(x.index)for(const y of x.index.array)c.push(y+b);else for(let y=0;y<M.position.count;y++)c.push(b+y);h.removeFromParent()}const p=new st;p.setAttribute("position",new pe(f,3)),p.setAttribute("normal",new pe(a,3)),l.length&&p.setAttribute("color",new pe(l,3)),p.setIndex(c);const d=N(e,p,t);o!=null&&(d.userData.part=o)}function rs(e,s,t){if(!s.owner?.startsWith("stock:")||t>1||t===1&&+s.id!=79||+s.id==73||+s.id==104)return e;const o=e.children[0],n=new Map;e.updateWorldMatrix(!0,!0);function r(i,f){if(i.visible){if(f=i.userData.part??f,i.isMesh&&!i.isInstancedMesh&&!i.children.length&&i.material?.isMeshStandardMaterial&&!i.material.transparent&&!i.material.map&&i.geometry.attributes.normal){const a=ns(i.material.metalness>.52),l=a.id+":"+f;n.has(l)||n.set(l,{part:f,m:a,list:[]}),n.get(l).list.push(i)}for(const a of i.children)r(a,f)}}r(o);for(const{list:i,m:f,part:a}of n.values())ss(o,i,f,a);return delete e.userData.setProgress,delete e.userData.update,e}const Ct={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function as(e){const s=e.dipRemoved??e.removed,t=Ct[e.id].filter((f,a)=>!s.includes(a)),o=Math.min(...t.map(f=>f[0])),n=Math.max(...t.map(f=>f[1])),r=C((n-o)*.296,7.51,28.22),i=e.dipSide===1?1:-1;return{side:i,edge:(i===1?n:-o)-r}}function Zt(e,s,t=!1){const o=G(16777215,t?.28:.13,.018,{vertexColors:!0,side:Q,envMapIntensity:1.42,transparent:!t,opacity:t?1:e===1?.46:.61});return t||(o.depthWrite=!0),o.customProgramCacheKey=()=>"isle38-glaze-"+(t?"piece":"coating"),o.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),t||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},o}const Ye=()=>({p:new le,n:new le,d:0});function et(e,s,t){const o=e.d/(e.d-s.d);return t.p.lerpVectors(e.p,s.p,o),t.n.lerpVectors(e.n,s.n,o).normalize(),t.d=0,t}function cs(e,s,t,o,n,r,i,f){const a=[],l=[],c=[],u=[],m=ne(o.seed+t*8843),p=o.sauce===1,d=new H(p?14387752:5379334),h=new H(p?16763990:11749910),x=new H,M=new Me().copy(e.matrixWorld).invert(),b=new Me,y=new Bt,g=Ye(),w=Ye(),z=Ye(),q=Ye(),k=Ye(),D=new le,V=new le,P=new le,R=o.seed%67*.24;function F(U){const{p:T,n:E,d:re}=U,ae=C(re*.162),te=.05+ae*(.15+.043*S(.51*T.z+.29*T.y));a.push(T.x+E.x*te,T.y+E.y*te,T.z+E.z*te),l.push(E.x,E.y,E.z),x.copy(d).lerp(h,.56-.39*ae+.12*v(.51*T.z+.33*T.x)).multiplyScalar(.79+m()*.35),c.push(x.r,x.g,x.b)}function j(U,T,E){if(U.n.y+T.n.y+E.n.y<-.93||(F(U),F(T),F(E),n===0||U.n.y+T.n.y+E.n.y<1.29))return;const re=.5*P.crossVectors(D.subVectors(T.p,U.p),V.subVectors(E.p,U.p)).length(),ae=Math.floor(re*(p?.066:.019)*(n===2?1:.44)+m());for(let te=0;te<ae;te++){const ce=Math.sqrt(m()),xe=m(),je=(1-ce)*U.p.x+ce*(1-xe)*T.p.x+ce*xe*E.p.x,we=(1-ce)*U.p.y+ce*(1-xe)*T.p.y+ce*xe*E.p.y,be=(1-ce)*U.p.z+ce*(1-xe)*T.p.z+ce*xe*E.p.z;u.push([je,we+.32,be])}}function A(U,T,E){j(U,et(U,T,q),et(U,E,k))}function W(U,T,E){const re=et(T,E,q),ae=et(U,E,k);j(U,T,re),j(U,re,ae)}if(s.traverseVisible(U=>{if(!U.isMesh||U.isInstancedMesh||U.material.transparent||U.material.metalness>.68)return;const T=U.geometry,E=T.attributes.position,re=T.attributes.normal,ae=T.index?.array;if(!re)return;b.multiplyMatrices(M,U.matrixWorld),y.getNormalMatrix(b);function te(xe,je){const we=ae?ae[je]:je,be=xe.p.fromBufferAttribute(E,we).applyMatrix4(b);xe.d=f*be.x-i+.22*(be.y-10)+1.65*v(.49*be.z+R)+1.47*S(.144*be.y+.31*be.z)+.52*v(.81*be.z+.54*be.y),xe.n.fromBufferAttribute(re,we).applyNormalMatrix(y)}const ce=Math.min(ae?.length||E.count,T.drawRange.count);for(let xe=0;xe<ce;xe+=3)switch(te(g,xe),te(w,xe+1),te(z,xe+2),(g.d>0?1:0)+(w.d>0?2:0)+(z.d>0?4:0)){case 1:A(g,w,z);break;case 2:A(w,z,g);break;case 4:A(z,g,w);break;case 3:W(g,w,z);break;case 5:W(z,g,w);break;case 6:W(w,z,g);break;case 7:j(g,w,z);break}}),!a.length)return;const _=I(e);_.name=p?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const X=new st;if(X.setAttribute("position",new pe(a,3)),X.setAttribute("normal",new pe(l,3)),X.setAttribute("color",new pe(c,3)),N(_,X,Zt(o.sauce,r),0,0,0,3),u.length){const U=p?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];ie(_,Zt(o.sauce,r,!0),u.length,T=>{const E=(p?.68:.46)*(.66+m());return[...u[T],E,E*.78,E*(1.12+m()),.36*m(),B*m(),.55*m(),U[T%U.length]]},n===2?6:5,4)}_.matrix.multiplyMatrices(new Me().copy(s.matrixWorld).invert(),e.matrixWorld),_.matrixAutoUpdate=!1,s.add(_)}function is(e,s,t){if(!s.sauce||!Ct[s.id]||s.removed.length>=Ct[s.id].length)return e;const o=e.children[0],{edge:n,side:r}=as(s),i={value:0};e.updateWorldMatrix(!0,!0);const f=[];o.traverseVisible(a=>{a.userData.part!=null&&f.push(a)});for(const a of f)cs(o,a,a.userData.part,s,t,i,n,r);if(+s.id==73){const a=e.userData.update,l=e.userData.lift;e.userData.lift=c=>{l?.(c),i.value=c*10.65*(.0177/.95)**2},e.userData.update=(c,u)=>{a(c,u),i.value=(+c.held||0)*10.65*(.0177/.95)**2},e.userData.update(s,0)}return e}function yt(e,s,t,o,n,r,i,f,a=.19){const l=new Io(t,{depth:o,bevelEnabled:f>0,bevelThickness:a,bevelSize:a,bevelSegments:1,curveSegments:f===2?24:10});return l.rotateX(-B/2),N(e,l,s,n,r,i)}function wt(e,s,t,o){const n=new Wo;return n.absellipse(e,s,t,o,0,L,!0),n}function ls(e,s){const t=Y(13224905,.23,.81),o=Y(6842723,.29,.64),n=Y(9145480,.31,.74),r=[20,36,72][s];he(e,t,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),$(e,o,24.68,.52,118.77,r);const i=new it;i.absarc(0,0,22.67,0,L,!1),i.holes.push(wt(-13.2,0,7.77,9.68)),yt(e,t,i,.43,0,119.05,0,s);const f=I(e,-5.66,119.52,0);f.name="压舌";const a=new it;a.absellipse(-7.6,0,7.13,9.07,0,L,!1),yt(f,n,a,.33,0,-.47,0,s,.16),Se(f,t,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const l=Se(e,G(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),c=ie(e,G(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,d=>{const h=L*d/17,x=d%2?6.17:5.8;return[-13.23+S(h)*x,118.94+.98*v(h),v(h)*x*1.16,.72,.68,.75]},5,11);$(e,o,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const m=I(e,-.71,120.96,0);m.name="拉环",m.userData.handle="tab";const p=new it;if(p.moveTo(-7.25,-3.14),p.quadraticCurveTo(-8,-.04,-7.25,3.14),p.quadraticCurveTo(-4.3,6.2,.68,5.91),p.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),p.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),p.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),p.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),p.holes.push(wt(11.77,0,5.05,4.74)),p.holes.push(wt(0,0,3.29,3.72)),yt(m,t,p,.73,0,-.34,0,s,.27),ke(e,o,2.12,1.71,-.71,120.56,0,12),Se(e,t,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){$(m,n,5.77,.44,.49,r,11.77),$(m,t,5.33,.35,.68,r,11.77);for(const d of[1,-1])ve(e,n,[[1.3,119.87,9.66*d],[8.8,119.88,12.21*d],[14.38,119.86,9.42*d]],.43,11,4)}return d=>{const h=d.step>0?1:C(d.progress||0);l.visible=h>.23,c.visible=h>.49&&d.ml>282,f.rotation.z=C((h-.18)/.58)*1.18,m.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function fs(e,s,t){const o=[19,36,72][t],n=Y(13224905,.24,.84),r=I(e);he(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],o);const i=t===2?18:t?8:2,f=Array.from({length:i+1},(M,b)=>[13+90*b/i,31.19]),a=me([[9.28,31.03],...f,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],o,-B),l=a.getAttribute("position"),c=a.getAttribute("uv");for(let M=0;M<l.count;M++)c.setY(M,(l.getY(M)-9.3)/108.48);N(r,a,Nt(101,.29,.32));const u=me([[117.95,26.24],[111.5,27.87],[105,30.21],...f.map(([M])=>[M,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],o,-B);N(r,u,Y(6381145,.38,.69));const m=ls(r,t),p=[a,u],d=p.map(M=>M.attributes.position.clone());let h=0;const x=He(r,s,t,()=>31.2,16,102,104);return M=>{m(M),x&&(x.visible=!M.crushed);const b=M.crushed?C(+M.crushed):0;if(b!==h){for(let y=0;y<p.length;y++){const g=p[y],w=g.attributes.position,z=d[y];for(let q=0;q<z.count;q++){const k=z.getX(q),D=z.getY(q),V=z.getZ(q),P=Math.atan2(V,k),R=C((D-13)/90),F=Math.sqrt(Math.max(0,v(B*R)))*b,j=v(10*B*R+.86*v(3*P))*.15,A=1+F*(j-.12+.242*S(3*P+R*B)+.097*v(9*P+.42*R));w.setXYZ(q,k*A+3.5*F,D+F*(5.1*v(6*P+3*R)+2.9*S(2*P+6*R)),V*A-2.84*F)}w.needsUpdate=!0,g.computeVertexNormals(),g.computeBoundingSphere()}h=b}r.scale.set(1+.08*b,1-.74*b,1+.06*b)}}const Ot=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,us=`
uniform vec4 uWetLevel;
uniform vec4 uBath;
uniform vec3 uIceSize;
uniform sampler2D uIceNoise;
vec3 lightFrom(vec3 v,float blur) {
  #ifdef ENVMAP_TYPE_CUBE_UV
    vec3 worldRay=inverseTransformDirection(v,viewMatrix);
    return textureCubeUV(envMap,envMapRotation*worldRay,blur).rgb;
  #else
    return vec3(.69,.81,.84);
  #endif
}
`,ps=`
  mat3 basis=mat3(vBasisX,vBasisY,vBasisZ);
  vec3 view=normalize(vViewPosition);
  vec3 I=-vec3(dot(view,vBasisX),dot(view,vBasisY),dot(view,vBasisZ));
  vec3 field=texture2D(uIceNoise,(vBox.xy+vec2(.31,-.61)*vBox.z)*.023).rgb;
  vec3 N=normalize(vLocalN+.066*(field.gbr-.5));
  float depth=uWetLevel.w-dot(uWetLevel.xyz,vBox);
  float below=smoothstep(-.23,.33,depth);
  float meniscus=1.-smoothstep(.04,.48,abs(depth));
  float eta=mix(.7634,1.0176,below);
  vec3 travel=refract(I,N,eta);
  float trapped=1.-step(.0001,dot(travel,travel));
  travel=mix(travel,reflect(I,N),trapped);
  vec3 face=sign(travel+vec3(.000001));
  vec3 span=max(vec3(.01),(uIceSize-vBox*face)/(abs(travel)+vec3(.00001)));
  float path=min(span.x,min(span.y,span.z));
  vec3 exitPoint=vBox+path*travel;
  vec3 outNormal=normalize(step(span,vec3(path+.003))*face);
  float wetExit=smoothstep(-.43,.37,uWetLevel.w-dot(uWetLevel.xyz,exitPoint));
  vec3 outDir=refract(travel,-outNormal,mix(1.31,.983,wetExit));
  float bounce=1.-step(.0001,dot(outDir,outDir));
  outDir=mix(outDir,reflect(travel,outNormal),bounce);
  vec3 forward=normalize(basis*outDir);
  vec3 reflected=normalize(basis*reflect(I,N));
  vec3 envT=lightFrom(forward,.092);
  vec3 envR=lightFrom(reflected,.071);
  vec3 coord=abs(exitPoint)/uIceSize;
  float corner=max(min(coord.x,coord.y),max(min(coord.z,coord.x),min(coord.z,coord.y)));
  float bevel=smoothstep(.72,.967,corner);
  float fresnel=pow(1.-clamp(abs(dot(N,I)),0.,1.),1.33);
  float lightBar=1.-smoothstep(.005,.041,abs(fract(1.65*forward.x+.34*forward.y+.27)-.5));
  float fracture=abs(dot(vBox,vec3(.53,.19,.16))-.76+field.r*.49);
  float crack=(1.-smoothstep(.014,.143,fracture))*(1.-smoothstep(4.,12.,abs(vBox.z)));
  float frost=(1.-smoothstep(.18,.39,length((vBox.xy-.31*vBox.z)*.04)))*smoothstep(.58,.89,field.b);
  vec3 absorb=exp(-path*vec3(.014,.005,.003));
  vec3 transmit=envT*absorb+vec3(.103,.179,.218);
  vec3 liquid=mix(vec3(.88,.945,1.),uBath.rgb,uBath.a);
  transmit=mix(transmit,transmit*liquid+.12*liquid,clamp(wetExit*.81+below*.44,0.,1.));
  float glint=meniscus*.79+bevel*(.41+.54*abs(reflected.y))+crack*.81+frost*.75;
  glint+=lightBar*(.19+.31*bevel)+.46*trapped;
  vec3 scatter=mix(transmit,envR+vec3(.03,.106,.129),.11+.64*fresnel);
  float fold=pow(1.-abs(dot(N,I)),.88);
  float strike=pow(max(.0,dot(reflected,normalize(vec3(.61,.32,-.73)))),9.);
  scatter*=max(.29,.73+.32*normal.y-.17*bounce-.28*fold);
  scatter=mix(scatter,vec3(.022,.063,.087),.73*strike);
  glint+=pow(max(0.,.5+.5*sin(forward.x*6.+forward.z*3.)),22.)*.24;
  outgoingLight=scatter+vec3(.87,.98,1.)*glint+.13*outgoingLight;
  diffuseColor.a=clamp(.469+.35*fresnel+.47*glint+.19*bounce+.092*bevel-.116*below+.13*strike,.28,.965);
  #include <opaque_fragment>
`;function ds(e){const s=G(15072252,.089,.02,{transparent:!0}),t=new de,o=new de,n=new le(.501,.482,.486).multiplyScalar(e);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:t},r.uniforms.uBath={value:o},r.uniforms.uIceNoise={value:We()},r.uniforms.uIceSize={value:n},r.vertexShader=Ot+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=Ot+r.fragmentShader.replace("void main() {",us+`
void main() {`).replace("#include <opaque_fragment>",ps)},{material:s,plane:t,tint:o,side:e}}function ms(){const e=G(14081112,.211,0,{side:Q,envMapIntensity:1.17});return e.customProgramCacheKey=()=>"isle38-lime-cells",e.onBeforeCompile=s=>{s.uniforms.uPulpField={value:We()},s.vertexShader=`varying vec3 vPulp;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPulp=position;
    `),s.fragmentShader=`uniform sampler2D uPulpField;
varying vec3 vPulp;
`+s.fragmentShader.replace("#include <color_fragment>",`
        float r=length(vPulp.xz);
        float a=atan(vPulp.x,vPulp.z);
        float wedge=fract(a*1.43239449);
        float seam=1.-smoothstep(.018,.092,min(wedge,1.-wedge));
        vec3 noise=texture2D(uPulpField,vPulp.xz*.043).rgb;
        vec2 c=vec2(a*27.6+.374*noise.r,r*.309+.32*noise.g);
        c.y+=.25*sin(c.x*.75)+.33*cos(c.x*.98);
        vec2 sac=abs(fract(c)-.5);
        float cell=1.-smoothstep(.19,.49,length(sac));
        float split=smoothstep(.41,.5,sac.x)*.29+smoothstep(.37,.5,sac.y)*.17;
        vec3 juice=mix(vec3(.423,.48,.043),vec3(.887,.719,.139),.36+.34*cos(a*9.+1.)+.26*noise.r);
        juice*=.82+.28*cell+.27*noise.g;
        float rim=smoothstep(16.75,19.63,r)*.39;
        diffuseColor.rgb=mix(juice,vec3(.964,.934,.534),clamp(split+seam*.48+rim,0.,1.));
      `).replace("#include <opaque_fragment>",`
        float fleck=cell*smoothstep(.52,.88,noise.g);
        float fresnel=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.22);
        outgoingLight+=vec3(.243,.169,.022)*(.71+.69*fresnel)+vec3(.97,.91,.42)*fleck*.87;
        #include <opaque_fragment>
      `)},e}function hs(e,s,t=2){const o=I(e);o.name="青柠薄轮";const n=ne(s.seed+491),r=[16,32,56][t],i=me([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);_e(i,(a,l,c)=>{const u=Math.atan2(a,c),m=1+.008*v(9*u)+.006*S(18*u+l*.76);return[a*m,l+.081*v(7*u+l),c*m]}),N(o,i,K(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),ke(o,Y(15726252,.38),21.21,5.52,0,0,0,r);const f=[];for(let a=0;a<2;a++){const l=a===0?1:-1;for(let c=0;c<9;c++){const u=c*L/9+.018,m=L/9-.043;f.push(J(t===2?7:3,t===2?6:3,(p,d)=>{const h=u+p*m,x=2.1+(17.8+.8*v(h*6)+.48*S(h*19))*d,M=.12+.62*v(p*B)*v(d*B);return[v(h)*x,(2.72+M)*l,S(h)*x]},a===0))}}if(se(o,ms(),f),t===2){const a=[];for(let l=0;l<9;l++){const c=l*L/9;a.push(fe([[1.17*v(c),3.21,1.17*S(c)],[8.44*v(c+.022),3.16,8.44*S(c+.022)],[13.75*v(c-.017),3.27,13.75*S(c-.017)],[20.93*v(c+.016),2.85,20.93*S(c+.016)]],.195,8,4))}se(o,Y(15789723,.27),a)}if(t>0){const a=t===2?152:42;ie(o,G(16777215,.245,0,{vertexColors:!0}),a,l=>{const c=l%9,u=L*(c+.1+n()*.8)/9,m=4.2+n()*14,p=[16120218,15265125,16772721,13160772,16446613][l%5],d=l%4===0?-1:1;return[m*v(u),d*(3.09+.27*n()),m*S(u),.19+n()*.21,.25,.84+n()*1.14,0,u,0,p]},5),ie(o,Y(16774863,.37),4,l=>{const c=L*(l*2.31+.5)/9;return[v(c)*6.3,3.36,S(c)*6.3,.67,.29,1.55,0,c]},7),ie(o,Y(11650867,.41),t===2?78:28,l=>{const c=L*n(),u=22.71*(1+.008*v(9*c));return[u*v(c),n()*3.8-1.92,u*S(c),.23,.24,.22]},5)}return o}function xs(e,s,t){const o=I(e);o.name="冰块";const n=ne(s),r=23.2+1.3*n(),i=new Rt(r,r*.96,r*.97,t===2?2:1,2.24);_e(i,(a,l,c)=>{const u=Math.max(0,(a+l+c-r*.94)/3);return[a-u+.19*v(.34*l+.53*c),l-u+.21*v(.42*a+.36*c),c-u+.18*S(.49*l+.27*a)]});const f=ds(r);if(o.contact=f,N(o,i,f.material,0,0,0,8.24),N(o,i,ee("back",!0),0,0,0,2),t){ie(o,ee("bubble"),t===2?17:7,l=>{const c=n()*16-8,u=.17+n()*.45;return[n()*7-3.5,c,n()*7-3.5,u,2*u+n()*.9,u,.17,1.4*n(),.24]},5,4);const a=J(7,3,(l,c)=>[l*15.28-7.14,(c-.5)*(1-l)*9.31+3.72*l+n()*1.42,4.14*S(l*3+c*.74)]);N(o,a,G(16777215,.27,.06,{transparent:!0,opacity:.14,side:Q}),0,0,0,3),se(o,ee("rim"),[fe([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),fe([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(t>0){const a=G(16187388,.08,.14,{transparent:!0,opacity:.45});se(o,a,[fe([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),fe([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),fe([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return o}function gs(e){const s=e.node.quaternion;e.axes[0].set(1,0,0).applyQuaternion(s),e.axes[1].set(0,1,0).applyQuaternion(s),e.axes[2].set(0,0,1).applyQuaternion(s)}function Pt(e,s){const t=e.axes,o=e.half;return Math.abs(t[0].dot(s))*o[0]+Math.abs(t[1].dot(s))*o[1]+Math.abs(t[2].dot(s))*o[2]+2.21}function vs(e,s,t){const o=e.node.position,n=s.node.position;if(t.subVectors(n,o),t.lengthSq()>1640)return;let r=1/0,i,f;for(let l=0;l<6;l++){const c=l<3?e.axes[l]:s.axes[l-3],u=t.dot(c),m=Pt(e,c)+Pt(s,c)-Math.abs(u);if(m<=0)return;m<r&&(r=m,i=c,f=u>0?1:-1)}const a=.505*r*f;o.addScaledVector(i,-a),n.addScaledVector(i,a)}function bs(e,s,t,o,n){const r=e.node.position,i=e.axes,f=e.half;for(let a=0;a<8;a++){n.copy(r);for(let u=0;u<3;u++)n.addScaledVector(i[u],(a>>u&1?1:-1)*f[u]);if(n.y>o+3&&e.falling)continue;const l=ge(s,n.y)-2.48,c=Math.hypot(n.x,n.z);c>l&&(r.x-=n.x*(1-l/c),r.z-=n.z*(1-l/c)),n.y<t+2.35&&(r.y+=t+2.35-n.y),n.y>o-2.31&&!e.falling&&(r.y-=n.y-o+2.31)}}function ys(e,s,t,o,n,r){const i=e.node.position;if(n.subVectors(i,s.position),n.lengthSq()>1960)return;let f=1/0;const a=r||n.y>0?1:-1;for(let l=0;l<9;l++){if(l<3?o.copy(e.axes[l]):l===3?o.copy(t):l<7?o.crossVectors(t,e.axes[l-4]):l===7?o.copy(n).addScaledVector(t,-n.dot(t)):o.set(0,1,0),o.lengthSq()<1e-6)continue;o.normalize();const c=o.dot(t),u=n.dot(o),p=3.34*Math.abs(c)+22.91*Math.sqrt(Math.max(0,1-c*c))+Pt(e,o);if(Math.abs(u)>=p)return;Math.abs(o.y)>.003&&(f=Math.min(f,(p-Math.sign(o.y)*a*u)/Math.abs(o.y)))}i.y+=Math.min(7.3,f+.041)*a}function ws(e,s,t){const o=[];let n,r;const i=Pe(s).min,f=Pe(s).max,l=ne(s.seed+467)()*L,c=oe(),u=oe(),m=oe(),p=new H;return(d,h=0)=>{const x=Math.min(3,d.ice||0);if(!o.length&&!n&&!d.lime&&!x)return;const M=r==null?0:Math.min(.09,Math.max(0,h-r)),b=r==null;r=h;const y=Ve(d)*1e3,g=v(d.tilt||0),w=S(d.tilt||0),z=d.pulse||0,q=d.swirl||0;if(d.lime&&!n&&(n=hs(e,d,t)),n){n.visible=!!d.lime;const P=!!d.limeSettled,R=C(y/Math.max(.27,w),i,f),F=C((R-i-(P?30:32))/(P?42:38)),j=F*F*(3-2*F),A=x&&!P?30.7:5.14,W=C(R-(x?38.74:7.2),i+5.32,f-13),_=1-C((d.dropLime||0)/.42),X=.049+(x?1.27:.43)*j;n.rotation.set(X+.017*v(h*1.5),.12+.036*v(h*.8),.05-.984*j+.11*q-.17*g),u.set(0,1,0).applyQuaternion(n.quaternion);const U=22.96*Math.sqrt(Math.max(0,1-u.y*u.y))+3.13*Math.abs(u.y),T=C(Z(i+A,W,j),i+U+.19,f-U-.35);n.position.set(16.37*j+.34*v(h*1.1),Z(f+28,T,_*_),.18+8.64*j);for(let E=0;E<32;E++){const re=(E>>1)*L/16;c.set(v(re)*22.83,(E%2?1:-1)*2.92,S(re)*22.83).applyQuaternion(n.quaternion).add(n.position);const ae=Math.hypot(c.x,c.z),te=ge(d,c.y)-.22;ae>te&&(n.position.x-=c.x*(1-te/ae),n.position.z-=c.z*(1-te/ae))}}for(;o.length<x;){const P=o.length,R=xs(e,d.seed+3+P*113,t),F=R.contact.side*.5;o.push({node:R,axes:[oe(),oe(),oe()],half:[F-2.24,F*.96-2.24,F*.97-2.24],velocity:oe(),target:oe(),falling:!1})}const[k,D]=d.hit;p.set(Fe(d));const V=d.ml>0?1-(d.liquid[98]||0)/d.ml:0;for(let P=0;P<o.length;P++){const R=o[P],F=R.node;if(F.visible=P<x,P>=x)continue;const j=(n?.visible?[1.065,-1.065,B][P]:l+P*L/Math.max(x,2))+q*.37+.037*S(h*.98+P),A=x===1?7:Math.min(16.36,ge(d,y)-14.47);let W=v(j)*A,_=S(j)*A;const X=(y-g*W-[8.34,8.67,9.49][P])/Math.max(.28,w),U=C(X+1.13*v(h*2.04+P*4)*z,i+12.3,f-12.4),T=C(1-Math.hypot(W-k*1e3,_-D*1e3)/31)*z;W+=(W-k*1e3)*T*.53,_+=(_-D*1e3)*T*.53;const E=1-C(((d.dropIce||0)-.056*(2-P))/.42);if(R.falling=E<1,R.target.set(W,Z(f+21+P*5,U,E*E),_),b||R.falling)F.position.copy(R.target);else if(M>0){const re=Math.ceil(M/.016);for(let ae=0;ae<re;ae++){const te=M/re;R.velocity.addScaledVector(c.subVectors(R.target,F.position),te*224),R.velocity.multiplyScalar(Math.exp(-te*14)),F.position.addScaledVector(R.velocity,te)}}F.rotation.set(.116*v(j)+.07*z,.17*S(2.13*j)+1.57*P+.08*q,.18*S(j)-.24*g+.073*v(2.16*j)),gs(R)}for(let P=0;P<8;P++){for(let R=0;R<x;R++){const F=o[R];for(let j=R+1;j<x;j++)vs(F,o[j],c);n?.visible&&ys(F,n,u,c,m,d.limeSettled&&!d.dropLime)}for(let R=0;R<x;R++)bs(o[R],d,i,f,c)}for(let P=0;P<x;P++){const R=o[P],F=R.node.position,j=R.node.contact,A=R.axes;c.set(g,w,0),j.plane.set(c.dot(A[0]),c.dot(A[1]),c.dot(A[2]),y-g*F.x-w*F.y),j.tint.set(p.r,p.g,p.b,.14+.46*C(V*1.48))}}}function Jt(e,s,t,o,n){const r=S(o),i=v(o);if(i<1e-6)return B*e*e*C(n-s,0,t-s)*.001;const f=C((n-t*r)/i,-e,e),a=C((n-s*r)/i,-e,e),l=p=>e*e*Math.acos(-p/e)+p*Math.sqrt(Math.max(0,e*e-p*p)),c=p=>-2/3*Math.max(0,e*e-p*p)**1.5,u=l(f),m=(n/r-s)*(l(a)-u)-i/r*(c(a)-c(f));return .001*(u*(t-s)+m)}function Ms(e,s,t,o,n,r){const i=s-1.88,f=4.19,a=B*i*i*(t-f)*.001,l=[],c=[];function u(q,k){const D=l.length/3;for(let V=0;V<=q;V++){const P=D+2*V;if(l.push(0,0,0,0,0,0),V===q)break;k?c.push(P,P+1,P+2,P+1,P+3,P+2):c.push(P,P+2,P+1,P+1,P+2,P+3)}return D}const m=u(r,!0),p=u(r/2,!0),d=u(r/2,!1),h=Ne(l,c);h.boundingSphere=new fo(new le(0,t/2,0),s+t);const x=G(n,.223,0,{side:Q,envMapIntensity:1.25}),M=N(e,h,x,0,0,0,7);M.name="配方小壶液体",M.userData.top=d;const b=N(e,J(5,7,()=>[0,0,0]),x,0,0,0,8);b.name="配方小壶导流口",b.frustumCulled=!1;let y=-1,g=0;function w(q){if(y===q)return g;y=q;let k=0,D=B*.49991;for(let V=0;V<19;V++){const P=(k+D)/2,R=t*S(P)-i*v(P);Jt(i,f,t,P,R)>q?k=P:D=P}return g=(k+D)/2,g}function z(q,k,D=0){if(M.visible=k>1e-4,b.visible=M.visible&&D>.005,!M.visible)return;const V=v(q),P=S(q);let R=t*P-i*V;if(q<1e-6)R=f+C(k/a)*(t-f);else if(!b.visible){let _=f*P-i*V,X=R;for(let U=0;U<19;U++){const T=(_+X)/2;Jt(i,f,t,q,T)>k?X=T:_=T}R=(_+X)/2}const F=V<1e-6?1:C((R-f*P)/(V*i),-1,1),j=Math.acos(F),A=h.attributes.position;for(let _=0;_<=r;_++){const X=Z(j,L-j,_/r),U=i*S(X),T=i*v(X),E=C((R-V*U)/P,f,t);A.setXYZ(m+2*_,U,f,T),A.setXYZ(m+2*_+1,U,E,T),!(_>r/2)&&(A.setXYZ(p+2*_,U,f,-T),A.setXYZ(p+2*_+1,U,f,T),A.setXYZ(d+2*_,U,E,-T),A.setXYZ(d+2*_+1,U,E,T))}if(A.needsUpdate=!0,h.computeVertexNormals(),!b.visible)return;const W=b.geometry.attributes.position;for(let _=0;_<=5;_++){const X=_/5,U=Z(-i+.63,o-.46,X),T=t-.26+.48*v(X*B);for(let E=0;E<=7;E++){const re=L*E/7;W.setXYZ(E*6+_,U,T+D*S(re),D*v(re))}}W.needsUpdate=!0,b.geometry.computeVertexNormals()}return{angle:w,fill:z}}function zs(e,s,t){const o=[18,42,88][t],n=Y(16775663,.19),r=Y(3234388,.225),i=Y(12355138,.24,.59),f=O[s.id].profile;he(e,n,[[3.02,.01],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...f].reverse(),[7,.01]],o),$(e,r,47.83,.72,59.79,o),$(e,i,47.88,.31,58.06,o),t&&($(e,r,25.02,.54,1.76,o),$(e,r,11.37,.61,2.98,o),ve(e,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const a=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],l=new rt(a.map(c=>new le(...c)));N(e,J(t?48:16,t===2?16:8,(c,u)=>{const m=l.getPoint(c),p=l.getTangent(c),d=1.36*Math.abs(c*2-1)**7,h=L*u,x=4.33+d+.28*S(9*c);return[m.x+x*v(h)*p.y,m.y-x*v(h)*p.x,6.48*S(h)*(1+.18*d)]},!0),n)}function qs(e,s,t){const o=[16,36,72][t],n=O[s.id].profile;ct(e,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([i,f])=>[i,f+1.88])],o,t);const r=me([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],o);N(e,r,ee("wall"),0,0,0,12),t&&(N(e,r,ee("back",!0),0,0,0,1),$(e,ee("heavy"),31.57,.96,1.38,o,0,0,12),$(e,ee("heavy"),20.13,.56,2.93,o,0,0,12),He(e,s,t,i=>45.68-.0015*(i-51)**2,26,74,85))}function Ss(e,s,t){const o=+s.id,n=[20,40,80][t],r=I(e),i=new de,f=ne(s.seed+13),a=G(16770755,.426,0);a.customProgramCacheKey=()=>"isle38-microfoam-"+o,a.onBeforeCompile=m=>{m.uniforms.uFroth={value:i},m.vertexShader=`varying vec2 vHead;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),m.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+m.fragmentShader.replace("#include <color_fragment>",`
      vec2 foam=vHead;
      float sip=uFroth.y;
      float radius=length(foam);
      float pour=uFroth.x;
      float t=uFroth.z;
      float a=atan(foam.x,foam.y+.0001);
      float grain=fract(sin(dot(floor(foam*96.),vec2(17.19,59.51)))*997.89);
      float specks=fract(sin(dot(floor(foam*172.),vec2(13.55,11.42)))*123.78);
      float undulate=.007*sin(12.*a)+.013*sin(21.*a)+.015*cos(5.*a)+.012*(grain-.5);
      float boundary=radius+undulate;
      float sipped=foam.y+.079*cos(7.*foam.x)+.06*sin(4.*a);
      if(sip>0. && sipped>max(.17,.93-.29*sip)+.19*abs(foam.x)) discard;
      float thin=clamp(sip*.16,0.,.78);
      #if VESSEL==104
        vec3 dark=vec3(.179,.054,.006);
        vec3 crema=vec3(.574,.229,.051);
        vec3 cream=vec3(1.,.908,.729);
        float halo=1.-smoothstep(.62,.965,boundary);
        vec3 head=mix(dark,crema,.64*halo+.21*grain+.14);
        head=mix(head,cream,.09*halo+.21*pour*(1.-smoothstep(.78,.96,boundary)));
        float skew=.181+uFroth.w*.11;
        float x=foam.x+skew*foam.y-.024*sin(7.*foam.y);
        float y=foam.y+.112-.036*sin(8.*x);
        float lobes=sqrt(abs(x))*.52;
        float heart=length(vec2(x*.9,y+lobes-.29))+.011*sin(15.*x+2.*a)+.01*(specks-.5);
        float radiusH=.595*sqrt(clamp((pour-.12)*1.43,0.,1.));
        float leaves=sin(heart*49.+2.5*sin(a*3.)+2.85);
        float ribbon=(1.-smoothstep(radiusH-.033,radiusH+.027,heart))*(.94+.077*leaves);
        float rosetta=smoothstep(-.76,.51,leaves)*(1.-smoothstep(radiusH+.014,radiusH+.12,heart));
        float thread=(1.-smoothstep(.006,.046,abs(x+.012*sin(y*5.))))*(1.-smoothstep(.58,.75,abs(y)));
        float tail=smoothstep(.69,.92,pour)*thread;
        float ink=clamp(max(tail,max(ribbon,rosetta*.41))*smoothstep(.14,.33,pour),0.,1.);
        head=mix(head,cream,ink);
        head*=.94+.095*specks-.21*smoothstep(.986,1.,grain);
      #else
        vec3 cream=vec3(.944,.862,.688);
        vec3 tea=vec3(.109,.223,.026);
        float wave=sin(56.*radius+4.*sin(a*4.)+3.*sin(a*2.)-t*.19);
        float v=.67+.08*wave+.09*grain-.13*specks;
        vec3 head=mix(cream,tea,pour*clamp(v+.17*boundary,.13,1.));
        head*=1.-.39*smoothstep(.89,.974,grain)*pour;
      #endif
      diffuseColor.rgb=head*(1.-thin*.25);
    `).replace("#if VESSEL==104","#if "+(o===104?"1":"0"))};const l=J(n,t===2?14:6,(m,p)=>[v(m*L)*p,1.46*(1-p*p)+.07*v(9*m)*p,S(m*L)*p],!0);if(N(r,l,a),t){const m=G(16777215,.36,0,{vertexColors:!0});ie(r,m,t===2?188:61,p=>{const d=.78+f()*.21,h=f()*L,x=.0023+f()**3*.013;return[d*v(h),1.46*(1-d*d),d*S(h),x,.143+.21*f(),x,0,0,0,o===104?[16768689,12087608,15910266,10376486][p%4]:[5075241,9151288,11583081,5073434][p%4]]},6)}const c=I(e),u=Ve({...s,ml:O[o].ml+O[o].recipe.ml,tilt:0})*1e3;return N(c,J(n,3,(m,p)=>{const d=m*L,h=u+1.22*v(3*d)+.33*v(13*d)-(.76+.74*S(12*d))*p,x=ge(s,h)-.148;return[x*v(d),h,x*S(d)]}),K(o===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:Q}})),(m,p,d)=>{const h=1-m.reserve/O[o].recipe.ml;i.set(h,m.sipCount,p,s.seed%32/32),r.visible=m.ml>2&&!m.removed?.includes(0)&&Math.abs(m.tilt)<.024&&(o===104||h>.06),c.visible=!!m.sipCount&&h>.5,r.position.y=d+.247;const x=ge(m,d)-.17;r.scale.set(x,o===104?.32+.88*h:.64,x)}}function ks(e,s,t,o){const n=I(e),r=s.seed*.0164+2.64*o,i=K(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),f=(m,p,d)=>{const h=(m-.5)*2.43,x=v(m*B)**.61,M=16.73+6.26*p*x+.41*S(17*m+r);return[M*v(h),(3.18+.33*S(7*m+r))*d*(.41+.59*x),M*S(h)-12.27]},a=new H(14303316),l=new H(16761483),c=new H(16773068),u=new H(15698324);return Ie(n,i,0,1,f,(m,p,d,h)=>{const x=C((p-.73)*3.76),M=a.clone().lerp(l,C(.38+v(8*m+r)*.37+.039*v(57*m))),b=C((-p-.22)*.83);return c.clone().lerp(u,b*.59).lerp(M,h===2?1:x*.86).toArray()},[8,19,35][t],t===2?12:5,3),n}function Cs(e,s,t){const o=[0,1,2].map(r=>ks(e,s,t,r)),n=Pe(s).min;return(r,i,f)=>{const a=r.step+r.progress,l=C(a-1)*L*1.72;for(let c=0;c<o.length;c++){const u=o[c],m=C((a-c*.196)*1.91);u.visible=m>.01&&!r.removed?.includes(0)&&c>=(r.finishStep||0);const p=l+L*c/3+.19*v(2.12*i+c)*(r.swirl+.19),d=Math.max(n+4.27+Math.max(0,c-(r.finishStep||0))*3.8,f-6.02-8.56*c);u.position.set(10.4*v(p),Z(171+c*5,d,m*m),10.4*S(p));const h=C(r.ml/90);u.rotation.set((.27+.2*r.swirl+.24*v(c+4*a))*h+.06,p,.21*S(4*c+.5*i)*h)}}}function Ps(e,s,t){const o=I(e),n=Y(12764869,.165,.88),r=O[s.id].rim*1e3;ve(o,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const i=ue(o,n,6.6,34,2.9,1.5,r+26,0,1.36);i.rotation.z=-.044,$(o,Y(12818515,.19,.58),1.57,.41,r+7,14);const f=J(t===2?24:12,5,(l,c)=>{const u=6.7*a(c)*v(l*L),m=9.7*a(c)*S(l*L);return[u*(1-m*.019),m,2.87*(1-c)]});function a(l){return Math.sqrt(l)}return N(o,f,G(13026492,.19,.85,{side:Q})),o}function Ds(e,s,t,o){const n=L*s*1.94,r=t.id===103?23.63:14.8,i=(1-C(s/.16))*C(1-s)+C((s-.83)/.17);e.position.set(r*v(n),Z(23.1,o+38,i),r*S(n)),e.rotation.set(.083*S(n),n,.062*v(n))}function Vs(e,s,t){const o=+s.id,n=I(e),r=I(n),i=[14,28,48][t],f=o===104,a=o===105,l=a?29:f?25:22,c=a?24:f?57:38,u=-l-(a?4:8),m=I(r,-u,-c,0),p=a?K(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):f?Y(11974321,.23,.81):ee("heavy"),d=me([[1.81,.01],[1.42,l*.6],[.42,l*.7],[.4,l*.89],[2.62,l],[.5*c,l+1.3],[c-3,l+.2],[c-.32,l+.6],[c+.56,l+.14],[c+.65,l-.91],[c,l-1.44],[.47*c,l-.9],[5,l-2],[3.54,.01]],i);if(_e(d,(g,w,z)=>{const q=Math.atan2(z,-g),k=C((w-c*.63)/(.37*c))**1.66*Math.exp(-6.1*q*q);return[g+k*(u+l),w,z]}),N(m,d,p,0,0,0,10),!a&&(ve(m,f?p:ee("rim"),[[l-.13,c*.79,0],[l+14,c*.81,0],[l+15,c*.51,0],[l+10,c*.24,0],[l,c*.21,0]],2.22,15,6,!1,10),!f))for(let g=0;g<3;g++)N(m,me([[9+g*8,l+1.76],[9.8+g*8,l+1.76]],6,-.28,.56),Y(7882032,.41));const h=f?16773077:a?6520101:7418134,x=Ms(m,l,c,u,h,i),M=N(n,J(15,7,()=>[0,0,0],!0),G(h,.17,0,{side:Q}),0,0,0,9);M.frustumCulled=!1;const b=O[s.id].rim*1e3;return{root:n,stage:(g,w,z,q)=>{const k=C((g-.13)/.8),D=C(g/.13)*(1-C((g-.93)/.07)),V=D*x.angle(q),P=C((g-.18)*2.31),R=f?Z(18,-6,k)+8*v(21*k)*v(B*k):a?24:4.78,F=f?Z(-16,19,k):-5.62,j=R+Z(22.13,5,D),A=F-2.33,W=b+Math.max(a?3:7,c*S(V))+Z(29,3,P)+14*C((k-.72)*4);r.position.set(j,W,A),r.rotation.z=V;const _=(f?Z(3.17,.86,C((k-.72)*4.1)):a?2.52:1.89)*C(k*11)*C(13*(1-k));if(x.fill(V,q,_),M.visible=g>.13&&g<.93&&q>1e-4,!M.visible)return;const X=M.geometry.attributes.position;for(let U=0;U<=15;U++){const T=U/15,E=Z(j,R,T)+.41*v(2.69*T+z*3)*v(B*T),re=Z(W,w-1.4,T**1.37),ae=Z(A,F,T),te=_*(1-.39*T+.098*v(14.4*T-z*12.7));for(let ce=0;ce<=7;ce++)X.setXYZ(ce*16+U,E+te*v(L*ce/7),re,ae+te*S(L*ce/7))}X.needsUpdate=!0,M.geometry.computeVertexNormals()},mug:m,body:r,pool:x,stream:M}}function Rs(e,s,t){const o=I(e),n=Y(12105910,.24,.77);he(o,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const c of[.63,14.1])$(o,n,22.75,.78,c,32);const r=[];for(let c=-10;c<=10;c++){const u=c*1.96,m=Math.sqrt(22.17**2-u*u);r.push(new Mt(.124,.124,2*m,4).rotateX(B/2).translate(u,.18,0)),r.push(new Mt(.136,.136,2*m,4).rotateZ(B/2).translate(0,.34,u))}se(o,n,r),ve(o,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const i=K(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),f=he(o,i,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),a=ne(s.seed+537),l=I(e);for(let c=0;c<3;c++){const u=ie(l,i,t===2?98:35,()=>{const m=a()*L,p=Math.sqrt(a())*19.41;return[p*v(m),a()*11.9,p*S(m),.18+.49*a(),.23+.66*a(),.3+.24*a()]},5);u.position.y=c*12.38}return(c,u)=>{const m=v(c*L*6)*3.46;o.position.set(m,53.47+2.63*S(c*L*4.28),0),o.rotation.z=.052*m,f.scale.y=1-.996*c,l.position.set(m*.18,10.12,0);for(let p=0;p<3;p++){const d=l.children[p];d.position.y=36.13-(p*12.04+c*176.42+u*4)%36.13,d.visible=d.position.y<30.31}}}function js(e,s,t){const o=I(e),n=K(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=t===2?44:22,i=[];for(let f=0;f<r;f++){const a=L*f/r,l=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([c,u])=>[c*v(a),u,c*S(a)]);i.push(fe(l,.396,12,4)),f%2===0&&i.push(fe([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([c,u])=>[c*v(a),u,c*S(a)]),.352,8,4))}se(o,n,i),he(o,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let f=0;f<3;f++)$(o,Y(5850927,.67),8.91,.59,34.73+f*1.11,24);return f=>{o.position.set(5.38*v(11*B*f),4.66+1.59*v(7*B*f),2.14*S(12*B*f)),o.rotation.set(.164*v(f*13),1.22*f,.094*S(f*32.14))}}function Bs(e,s,t){const o=I(e),n=K(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(ue(o,n,12.24,12.39,12.4,0,0,0,.96),t){const r=ne(s.seed+213);ie(o,Y(16774879,.58),156,i=>{const f=i%3,a=r()<.5?-1:1;return[f===0?a*5.99:r()*11.98-5.99,f===1?a*6:r()*11.91-5.96,f===2?a*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return o}const Fs={104:zs,105:qs};function As(e,s,t){const o=+s.id,n=1e3*O[o].rim,r=(o===104||o===105)&&Ss(e,s,t),i=o===99&&Cs(e,s,t),f=I(e);f.name="调饮小件";const a=I(e);if(o===106&&t){$(a,Y(6892304,.29),36.82,.91,5.21,42),$(a,Y(10247212,.36),33.74,.46,5.15,42);const x=ne(s.seed+49);ie(a,Y(6825991,.28),13,()=>{const M=x()*L,b=31+x()*9;return[b*v(M),5.31,b*S(M),.75+x(),.29,.83+x()]},5)}let l,c,u,m,p,d,h;return(x,M=0)=>{const b=x.progress,y=x.step,g=Ve(x)*1e3;r&&r(x,M,g),i&&i(x,M,g),a.visible=x.ml<.5,f.visible=t>0&&b>0&&b<1&&y<O[o].steps.length,f.visible&&(l&&(l.visible=!1),c&&(c.root.visible=!1),u&&(u.visible=!1),d&&(d.visible=!1),h&&(h.visible=!1),y===1&&[99,103,106].includes(o)&&(l??(l=Ps(f,x,t)),l.visible=!0,Ds(l,b,x,n)),o===106&&y===0&&(u??(u=Bs(f,x,t)),u.visible=!0,u.position.set(4.11*v(b*7.41),Z(n+28,13.23,C(b*1.24)**1.78),3.26*S(b*7.12)),u.rotation.set(.67*b,1.4*b,.23+.48*b),u.scale.setScalar(1-C((b-.61)*2.61))),!(!O[o].recipe||y>O[o].recipe.step)&&(c??(c=Vs(f,x,t)),c.root.visible=!0,y===O[o].recipe.step?c.stage(b,g,M,x.reserve):o===105&&(c.body.position.set(1.53,n+42.7,-3.1),c.body.rotation.z=0,c.pool.fill(0,x.reserve),c.stream.visible=!1,y===0?(d??(d=I(c.mug)),d.visible=!0,m??(m=Rs(d,x,t)),m(b,M)):y===1&&(h??(h=I(c.mug)),h.visible=!0,p??(p=js(h,x,t)),p(b)))))}}function Ls(e,s,t){const o=I(e),n=G(16764242,.115,.036,{transparent:!0,opacity:.81,side:Q,envMapIntensity:1.66}),r=t===2?44:26,i=5,f=N(o,J(r,i,()=>[0,0,0],!0),n,0,0,0,8.66);f.frustumCulled=!1;const a=ne(s.seed+1509),l=t===2?87:36,c=G(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});c.customProgramCacheKey=()=>"isle38-foam-cells",c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const u=new Ft(Xe(5),c,l);u.frustumCulled=!1,u.renderOrder=8.72,u.raycast=()=>{},e.add(u);const m=Array.from({length:l},()=>[a()*L,a(),a()**2,a()]),p=new Me,d=new H;return(h,x,M)=>{const b=h.jet||0,y=h.foam||0,g=h.ml>4&&Math.abs(h.tilt)<.04;if(o.visible=g&&b>.016,u.visible=g&&(b>.061||y>.04),!u.visible&&!o.visible)return;const w=h.hit[0]*1e3,z=h.hit[1]*1e3,q=ge(h,M)-.64;if(d.set(O[h.lastPour]?.color||Fe(h)),o.visible){const k=f.geometry.attributes.position,D=b*(1-.46*C(Math.hypot(w,z)/q));for(let V=0;V<=r;V++){const P=V*L/r,R=.48*v(P*9+x*14)+.37*S(P*3-x*7)+.21*v(P*5+x*11),F=1.12+.66*S(P*4+x*6)+1.77*Math.max(0,R)**2;for(let j=0;j<=i;j++){const A=j/i,W=2.67+4.13*A+1.93*A*A+1.33*D*R;let _=w+W*v(P),X=z+W*S(P);const U=Math.hypot(_,X);U>q&&(_*=q/U,X*=q/U);const T=[-.08,.27,.93,1.27,.22,-.36][j],E=M+D*F*T;k.setXYZ(j*(r+1)+V,_,E,X)}}k.needsUpdate=!0,f.geometry.computeVertexNormals(),n.color.copy(d),n.opacity=b*.79}if(u.visible){u.count=Math.min(l,Math.round(l*(b*.34+y*.85))),c.opacity=.32+.52*C(b+y);for(let k=0;k<u.count;k++){const[D,V,P,R]=m[k],F=(R+x*(.17+P*.23))%1,j=k%3===0,A=C(Math.min(F*7,(1-F)*11)),W=j?q-2.36*V:6.41+V*7.92+1.28*v(x*8+R*13);let _=W*v(D)+(j?0:w),X=W*S(D)+(j?0:z);const U=Math.hypot(_,X);U>q&&(_*=q/U,X*=q/U);const T=(.34+1.34*P)*A;p.makeScale(T,T*.57,T),p.setPosition(_,M+.36+.44*b*v(13.21*V+9*x),X),u.setMatrixAt(k,p)}u.instanceMatrix.needsUpdate=!0}}}function _s(e,s,t){const o=t===2?74:29,n=ne(s.seed+473),r=G(16777215,.235,0,{transparent:!0,opacity:.54}),i=new Ft(Xe(5),r,o);i.name="橙肉纤维",i.frustumCulled=!1,i.raycast=()=>{},i.renderOrder=7.37,e.add(i);const f=Array.from({length:o},(x,M)=>(i.setColorAt(M,new H([16764227,16417285,16099615,16768885][M%4])),[L*n(),.28+.67*n(),n(),n(),.19+.51*n()])),a=new oo,l=new no,c=new le,u=c.clone(),m=new Me,{min:p,max:d,radius:h}=Pe(s);return(x,M,b)=>{const y=(x.liquid[97]||0)/Math.max(1,x.ml),g=x.tilt||0,w=S(g),z=Math.abs(v(g)),q=g<0?-1:1,k=w<-.002?Math.max(p,(b+z*h)/w):p,D=w>.002?Math.min(d,(b+z*h)/w):d;if(i.visible=y>.02&&D>k+2.21,!i.visible)return;const V=Math.round(o*C(y*1.67));let P=0;for(let R=0;R<V;R++){const[F,j,A,W,_]=f[R],X=(A+.038*M*(1+W))%1,U=Z(k+1.03,D-1.18,1-X),T=F+.039*v(M*.96+W*5.91)+x.swirl*.67,E=ge(x,U)-1.09,re=z<1e-4?E:Math.min(E,(b-w*U-_*2.13)/z);if(re<=-E)continue;const ae=v(T)*j,te=Z(-E,re,.5+.5*ae),ce=Math.sqrt(Math.max(0,E*E-te*te)/(1-ae*ae));c.set(te*q,U,S(T)*j*ce),a.setFromEuler(l.set(.53*v(T),T*.87,W*L+.19*S(M+F))),u.set(_*.68,_*(1.74+W),_*.57),i.setMatrixAt(P++,m.compose(c,a,u))}i.count=P,i.instanceMatrix.needsUpdate=!0}}function Ts(e,s){const t=new H,o=new H(16771768),n={tint:{value:new H},fill:{value:0}},r=new uo({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Eo,vertexShader:`
      varying vec2 p;
      void main() {
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 tint;
      uniform float fill;
      varying vec2 p;
      void main() {
        float d=length(p);
        if(d>1.)discard;
        float a=atan(p.y,p.x);
        float ray=pow(.5+.5*cos(16.*a+1.46*cos(7.*a)+1.54*d),8.);
        float stripe=pow(.5+.5*cos(34.*a-.42*cos(11.*a)+1.54*d),7.);
        float rim=1.-smoothstep(.004,.039,abs(d-.761-.025*sin(a*7.)));
        float glow=smoothstep(.49,.77,d)*(1.-smoothstep(.794,1.,d));
        float fade=.16+.67*max(0.,cos(a+.63))+.21*cos(4.*a);
        float v=clamp(fade,0.,1.)*(.14*rim+glow*(.085+ray*.267+stripe*.17));
        gl_FragColor=vec4(tint,v*(.25+.45*fill));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=s.id===97?93.1:88.04,f=N(e,new lo(i,i),r,0,.37,0,1);return f.rotation.x=-Math.PI/2,f.raycast=()=>{},f.userData.fx=!0,a=>{f.visible=Math.abs(a.tilt||0)<.019&&!a.held,f.visible&&(n.fill.value=C((a.ml||0)/150),n.tint.value.copy(o).lerp(t.set(Fe(a)),.49))}}function Us(e,s,t){const o=t===2?131:57,n=ne(s.seed+3191),r=[],i=[],f=[],a=[];for(let d=0;d<o;d++){const h=n()*6.283,x=n(),M=n(),b=n();for(let y=0;y<4;y++)r.push(h,x,M,b),a.push(0,0,0),i.push(y%2===0?-1:1,y<2?-1:1);f.push(4*d,4*d+1,4*d+2,4*d+1,4*d+3,4*d+2)}const l=new st;l.setAttribute("position",new pe(a,3)),l.setAttribute("seed",new pe(r,4)),l.setAttribute("corner",new pe(i,2)),l.setIndex(f);const c=new de,u=new le,m=new uo({uniforms:{flow:{value:c},hit:{value:u},uField:{value:We()}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      attribute vec2 corner;
      uniform vec4 flow;
      uniform vec3 hit;
      varying vec2 tex;
      varying vec2 turn;
      varying float fraction;
      varying float alpha;
      void main(){
        float t=flow.x;
        float u=fract(seed.y+t*(.065+seed.z*.12));
        float a=seed.x+1.5*seed.z+t*(.7+seed.w*.65)+3.7*u;
        float depth=flow.w*u*(.67+.32*seed.w);
        vec2 loc=hit.xy*(1.-u*.57)+vec2(sin(a),cos(a))*(2.8+8.*seed.z+u*9.);
        loc+=vec2(3.1*sin(u*8.+t*.88),2.7*cos(u*9.-t));
        loc.y+=8.61*sin(u*5.3+seed.w*.88);
        loc.x+=5.82*cos(9.4*u+seed.z*.67+t*.49);
        loc*=min(1.,21./max(.1,length(loc)));
        float size=(3.96+7.34*seed.w)*(1.-u*.38);
        float y=max(hit.z+size,flow.y-depth-size);
        vec4 p=modelViewMatrix*vec4(loc.x,y,loc.y,1.);
        p.xy+=corner*vec2(.92,1.15)*.001*size;
        tex=corner;
        turn=seed.xy*.87+vec2(.065*u,-.033*t);
        fraction=.74*seed.z+.26*u;
        alpha=flow.z*(1.-u*.65);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D uField;
      varying vec2 tex;
      varying vec2 turn;
      varying float alpha;
      varying float fraction;
      void main(){
        float d=dot(tex,tex);
        if(d>=1.)discard;
        vec3 cloud=texture2D(uField,tex*.171+turn).rgb;
        float rim=clamp(d+.87*(cloud.r-.5)+.23*(cloud.g-.5),0.,1.);
        float concentration=alpha*(1.-smoothstep(.061,.974,rim))*(.79+.57*cloud.g);
        vec3 dye=mix(vec3(1.09,.224,.001),vec3(1.36,.62,.018),fraction+.47*(cloud.r-.5));
        gl_FragColor=vec4(dye,concentration);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),p=N(e,l,m,0,0,0,6);return p.name="果肉 · 扩散",p.frustumCulled=!1,p.raycast=()=>{},(d,h,x)=>{const M=Pe(d).min;if(p.visible=d.lastPour===97&&!!d.liquid[98]&&d.mix<.89&&x>M+20&&!d.tilt,!p.visible)return;const b=(d.liquid[97]||0)/d.ml;u.set(d.hit[0]*1e3,d.hit[1]*1e3,M);const y=C(1-b*.8),g=(t===2?.914:.97)*C(.97-d.mix)*C(b*22)*y;c.set(h,x,g,(x-M-11)*C(.63+1.29*b+d.mix*.58))}}function Ns(e,s,t,o){const n=O[e.id],r=n.profile;let i=1/0,f=-1/0;const a=(d,h)=>{if(!n.pitcher)return[-h,d];const x=C((d-n.rim*1e3+17)/17)**2;return[-h+x*(n.spout[0]+n.radius*1e3),d+x*(n.spout[1]-n.rim*1e3)]};function l(d,h,x,M){const b=s-t*d-o*h,y=s-t*x-o*M;if(b*y>0||Math.abs(b-y)<1e-9)return;const g=b/(b-y),w=o*Z(d,x,g)-t*Z(h,M,g);i=Math.min(i,w),f=Math.max(f,w)}for(let d=1;d<r.length;d++){const[h,x]=r[d-1],[M,b]=r[d];n.pitcher?l(...a(h,x),...a(M,b)):l(-x,h,-b,M),l(x,h,b,M)}const[c,u]=r[0],[m,p]=r.at(-1);return l(-u,c,u,c),l(...a(m,p),p,m),!Number.isFinite(i)||!Number.isFinite(f)?[0,0]:[i,f]}function Ws(e,s,t){const o=O[e.id],n=o.rim*1e3,r=-(o.spout[0]+o.radius*1e3);let i=0,f=B*.5,a=0,l=0;for(let c=0;c<11;c++){const u=(i+f)*.5,m=Math.exp(-4.8*u*u);let p=C((t-n+17)/17)**2*m;for(let h=0;h<2;h++)p=C((t-p*(o.spout[1]-n)-n+17)/17)**2*m;const d=ge(e,t-p*(o.spout[1]-n));-d*S(u)-p*r<s?i=u:f=u,a=d*v(u),l=o.spout[2]*p}return[a,l]}const Qt=`
uniform vec4 uPlane;
uniform vec4 uFlow;
uniform vec4 uRatio;
uniform vec4 uRecipe;
uniform vec4 uDye;
uniform vec3 uColour;
uniform vec3 uNew;
uniform vec3 uBefore;
uniform vec2 uHit;
uniform float uWidth;
uniform float uOrigin;
varying vec3 vWetPos;
varying float vWetRim;
`,Is=`
  float level=dot(uPlane.xy,vWetPos.xy);
  float depth=uPlane.z-level;
  vec2 planePos=vec2(dot(vec2(uPlane.y,-uPlane.x),vWetPos.xy),vWetPos.z);
  float t=uFlow.x;
  float uMix=uFlow.y;
  float pulse=uFlow.z;
  float foam=uFlow.w;
  float rel=clamp(depth/uPlane.w,0.,1.);
  vec2 relHit=planePos-uHit;
  #ifndef SURFACE
    if(depth<-.57) discard;
  #endif
  float windowF=abs(dot(normalize(vViewPosition),normalize(vNormal)));
  float edge=pow(1.-windowF,1.7);
  float turbulence=sin(.28*planePos.x+.097*depth+t*1.55)+.72*cos(.111*planePos.y+.162*depth-t*.82);
  float column=length(relHit+vec2(4.8*turbulence,6.*sin(planePos.x*.09+depth*.13+t*.83)));
  float fingers=1.-smoothstep(6.,29.,column);
  float cloud=sin(.22*planePos.y+cos(.136*depth+.3*turbulence)+t*.68);
  float fold=.32*turbulence+.22*cloud+.47*fingers;
  float soda=clamp(4.*min(uDye.x,uDye.y),0.,1.);
  float frontier= uRatio.x*(1.-.53*soda)+.099*fold +.137*fingers +.057*pulse;
  float layer=1.-smoothstep(frontier-.065,frontier+.11,rel);
  float plume=clamp(layer+.38*fingers*pulse,0.,1.);
  float juice=clamp(mix(mix(uRatio.z,uRatio.y,plume),uRatio.w,uMix),0.,1.);
  vec3 dye=mix(mix(uBefore,uNew,plume),uColour,uMix);
  vec3 water=vec3(.824,.909,.928);
  vec3 surface=mix(water,dye,clamp(juice*2.7,0.,1.));
  surface*=1.06-.29*rel+.054*turbulence;
  vec2 grainKey=floor((vWetPos.xy+vWetPos.z*vec2(.76,.54))*vec2(1.2,2.1));
  float grain=fract(sin(dot(grainKey,vec2(12.17,71.36)))*316.51);
  surface*=1.+juice*(.036*(grain-.5)+.18*smoothstep(.96,1.,grain));
  float orange=clamp(3.*uDye.x,0.,1.)*juice;
  surface*=vec3(1.,1.-.09*orange,1.-.22*orange);
  float milk=1.-smoothstep(0.,3.+foam*4.,depth);
  surface+=vec3(.82,.72,.44)*foam*milk*(.45+.19*cloud);
  float opacity=clamp(.085+juice*.89+edge*.21+foam*.19*milk,.095,.98);
  float mixed=float(uRatio.w<.96 && uRatio.w>.003);
  surface*=vec3(1.,1.-.19*mixed*orange,1.-.34*mixed*orange);
  opacity*=mix(1.,mix(.56,.91,uMix),mixed);
  if(orange>.01) {
    float ink=clamp(orange*mix(.53+.6*plume,1.,uMix),0.,1.);
    float glow=.71+.36*edge+.18*grain+.053*cloud;
    vec3 citrus=vec3(1.16,.476,.009)*glow;
    surface=mix(surface,citrus,ink*.79);
    opacity=max(opacity,ink*(.76+.14*plume-.26*soda*(1.-uMix)));
  }
  opacity+=.14*edge;
  // Milk scatters light throughout the body. Ribbons of espresso and
  // matcha initially descend faster than their denser, opaque base.
  vec3 original=surface;
  float translucency=opacity;
  float vessel=uRecipe.x;
  float action=uRecipe.y;
  float sidecar=uRecipe.z;
  float espresso=vessel==103.?uDye.z:0.;
  if(vessel==103.||vessel==105.) {
    float tea=float(vessel==105.);
    float progress=clamp(sidecar,0.,1.);
    float edgeT=sin(.19*planePos.x+.21*planePos.y+t*.34+1.33*cloud);
    float roots=pow(max(0.,turbulence*.29+.49),3.);
    float depthF=progress*(.084+.044*edgeT+.51*roots+.16*fingers+.053*cloud);
    float band=1.-smoothstep(depthF-.023,depthF+.096,rel);
    float curl=1.-smoothstep(.0,.054,abs(rel-depthF+.052));
    float flakes=smoothstep(.87,.968,grain)*(.33+.25*sin(planePos.y*.62));
    vec3 milkBase=vec3(.952,.82,.619)*(.984-.17*rel+.017*cloud);
    vec3 stain=mix(vec3(.069,.014,.003),vec3(.078,.148,.011),tea);
    vec3 cream=mix(vec3(.522,.259,.104),vec3(.42,.569,.147),tea);
    vec3 pale=mix(vec3(.43,.218,.089),vec3(.288,.424,.082),tea);
    vec3 drink=mix(stain,cream,.16+.084*turbulence+.31*curl);
    drink=mix(drink,stain,flakes);
    float turn=clamp(mix(uMix,uMix*.74,tea),0.,1.);
    float enters=smoothstep(.0,.075,progress);
    vec3 layered=mix(milkBase,drink,band*enters);
    surface=mix(layered,mix(milkBase,pale,progress),turn);
    surface*=.955+.083*grain+.065*cloud;
    opacity=.968-.065*espresso;
    #ifdef SURFACE
      surface=mix(surface,cream,.18*enters);
    #endif
  } else if(vessel==104.) {
    vec3 coffee=mix(vec3(.069,.017,.002),vec3(.427,.171,.041),milk);
    surface=mix(coffee,vec3(.93,.779,.556),milk*sidecar*(1.-.71*clamp(uRecipe.w,0.,1.)));
    opacity=.99;
  } else if(vessel==106.) {
    surface=mix(vec3(.016,.004,.001),vec3(.157,.026,.006),pow(edge,.62)*.71);
    surface+=milk*vec3(.045,.008,.003);
    opacity=.94;
    #ifdef SURFACE
      surface+=vec3(.064,.022,.003)*(.4+.3*turbulence);
    #endif
  } else if(vessel==107.) {
    float y=vWetPos.y;
    float jam=1.-smoothstep(14.+3.*fold,24.+5.*fold,y);
    float spots=smoothstep(.93,.99,grain)*(.2+.56*jam);
    surface=mix(vec3(.82,.697,.752),vec3(.149,.019,.212),clamp(jam*.83+spots,.0,1.));
    opacity=.982;
  } else if(vessel==100.) {
    surface=mix(vec3(.226,.001,.022),vec3(.718,.026,.081),.21+edge);
    opacity=.84;
  } else if(vessel==99.) {
    surface=mix(vec3(.51,.156,.021),vec3(1.,.51,.087),.66-.41*rel+.11*cloud);
    opacity=.54+edge*.17;
  }
  surface=mix(original,surface,uOrigin);
  opacity=min(.986,mix(translucency,opacity,uOrigin));
  // Translucent pockets under the pour scatter light from the adjacent
  // column. Keep a clear view of the fruit and the far facets of the glass.
  float sodaWall=float(vessel==98.)*clamp(3.*uDye.y,0.,1.);
  float bodyInk=clamp(4.3*uDye.x,0.,1.);
  float juiceWall=float(vessel==97.)*bodyInk;
  float sunrise=smoothstep(.59,.977,edge);
  if(sodaWall>.0) {
    float halo=exp(-.00155*column*column)*bodyInk*(1.-uMix);
    vec3 warm=mix(vec3(.835,.919,.976),vec3(1.24,.587,.091),bodyInk*.39+halo*.51);
    surface=mix(surface,warm,clamp(.27+.37*halo,0.,.73)*(1.-juice)*sodaWall);
    opacity+=sodaWall*(.074+.12*edge+.19*halo)*(1.-.84*juice);
  }
  surface+=juiceWall*(.53*sunrise+.22*edge)*vec3(.98,.72,.086);
  #ifdef SURFACE
    float amber=bodyInk*clamp(.36+plume*.94+fingers*.34,0.,1.);
    float crest=1.-smoothstep(.06,.69,abs(sin(.38*column-9.*t)));
    float ripple=crest*exp(-column*.057)*pulse;
    if(vessel==97.||vessel==98.) {
      float hot=smoothstep(.23,.95,fingers+.5*pulse);
      surface=mix(surface,vec3(1.29,.491,.003),.87*amber);
      surface+=amber*(.41*ripple+.11*hot)*vec3(1.,.81,.46);
      opacity=max(opacity,amber*(.81+.18*hot));
    }
    surface=surface*1.07+vec3(.05,.038,.023);
    opacity=clamp(opacity+.18+foam*.22,.21,.98);
    float meniscus=smoothstep(.942,.995,vWetRim);
    surface=mix(surface,vec3(1.1,1.2,1.3),meniscus*.54);
    opacity+=.49*meniscus;
    // A transparent water surface against white porcelain mainly
    // reads through the bent ray just inside the bright contact line.
    float bend=(vessel==98.?1.:0.)*(1.-juice)*smoothstep(.892,.96,vWetRim)*(1.-smoothstep(.964,.994,vWetRim));
    opacity=mix(opacity,.86,bend);
  #endif
  diffuseColor=vec4(max(vec3(.001),surface),opacity);
`;function $t(e,s=!1){const t=G(16777215,s?.12:.26,0,{side:s?Q:io,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86});return t.customProgramCacheKey=()=>"isle38-fluid-"+(s?"surface":"side"),t.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=(s?`attribute float rimFactor;
`:"")+Qt+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),o.fragmentShader=(s?`#define SURFACE 1
`:"")+Qt+o.fragmentShader.replace("#include <color_fragment>",Is).replace("#include <opaque_fragment>",`
        outgoingLight+=vec3(.07,.15,.21)*edge*.19;
        outgoingLight.g*=1.-.13*orange;
        outgoingLight.b*=1.-.42*orange;
        outgoingLight*=1.-.15*edge;
        #ifdef SURFACE
          outgoingLight+=vec3(.86,.94,1.)*meniscus;
          outgoingLight=mix(outgoingLight,vec3(.196,.416,.463),.85*bend);
          vec3 R=reflect(-normalize(vViewPosition),normal);
          float bright=pow(max(0.,dot(R,normalize(vec3(-.41,.44,-.79)))),9.);
          float sheen=pow(max(0.,dot(R,normalize(vec3(.43,.59,-.68)))),17.);
          float glint=clamp((bright+.67*sheen)*(.47+.64*pulse)+ripple*.49,0.,1.);
          outgoingLight+=vec3(.88,.827,.674)*glint*(sodaWall+juiceWall);
        #else
          float line=1.-smoothstep(.12,1.2,depth);
          float lower=1.-smoothstep(.24,1.16,vWetPos.y-11.);
          float upper=1.-smoothstep(.34,2.09,abs(depth-1.89));
          float band=sodaWall*clamp(lower*.46+upper*.38,.0,.61);
          float refractStripe=pow(.5+.5*sin(.45*planePos.x+.21*planePos.y),7.);
          outgoingLight=mix(outgoingLight,vec3(.054,.028,.013),band*.78);
          outgoingLight+=vec3(.71,.66,.54)*line;
          outgoingLight+=sodaWall*lower*refractStripe*vec3(.77,.53,.26);
          outgoingLight+=bodyInk*vec3(.174,.049,.004)*(.73+.55*juiceWall+upper);
          diffuseColor.a+=band*.54;
          diffuseColor.a=min(1.,diffuseColor.a+line*.56);
        #endif
        #include <opaque_fragment>
      `)},t}function Es(e,s){let t=e.liquid[98]||0;const o={};for(const f in e.liquid)+f!==s&&(o[f]=e.liquid[f]);const n=e.liquid[s]||0,r=n/e.ml,i=e.ml-n;return{frac:C(r),prior:Fe({id:e.id,liquid:o}),priorJuice:i<.001?0:C((1-(o[98]||0)/i)*2.15),juice:C((1-t/e.ml)*1.25)}}function Ys(e,s,t){const o=[0,74,256][t];if(!o)return null;const n=ne(s.seed+611),r=new Ft(Xe(5),ee("bubble"),o);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,e.add(r);const i=Array.from({length:o},()=>({a:n()*L,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),f=new Me,a=oe();let l,c;return(u,m,p)=>{const d=u.liquid,h=d[98]||d[101],x=Pe(u).min+1,M=p-x-1;if(r.visible=M>1.25&&Math.abs(u.tilt)<.16&&!!h,!!r.visible){r.count=o,u.lime&&!c&&(c=e.parent.getObjectByName("青柠薄轮")),u.ice&&!l&&(l=e.parent.children.filter(b=>b.name==="冰块"));for(let b=0;b<r.count;b++){const y=i[b],g=!y.anchored,w=g?(y.phase+m*y.speed*.52)%1:y.phase;let z=x+M*w;const q=y.a+u.swirl*2.7,k=(ge(u,z)-1)*(g?y.r:.984);let D=v(q)*k+.55*v(w*15+q),V=S(q)*k,P=y.b*(g?Math.min(1,w*6,(1-w)*21):.72);if(c?.visible&&b%4===1){const F=22.47*y.r;a.set(F*v(q),3.83,F*S(q)).applyQuaternion(c.quaternion).add(c.position);const j=g?w:0;D=a.x+.38*v(16*j),V=a.z,z=Z(a.y,p-.32,j),P*=1.11}else if(l?.length&&b%4===2){const F=l[b%l.length];a.set(9.28*v(q),-11.52,9.28*S(q)).applyQuaternion(F.quaternion).add(F.position),D=a.x,V=a.z,z=g?Z(a.y,p-.44,w):a.y}(z>p-.22||z<x)&&(P=0);const R=g?C((w-.937)*19):0;f.makeScale(P*(1+.51*R),P*(1-.61*R),P*(1+.51*R)),f.setPosition(D,z,V),r.setMatrixAt(b,f)}r.instanceMatrix.needsUpdate=!0}}}function Ks(e,s,t){const o=O[s.id],n=o.profile,r=I(e);r.name="液体",r.userData.part=0;const i={uPlane:{value:new de},uFlow:{value:new de},uRatio:{value:new de},uRecipe:{value:new de},uDye:{value:new de},uHit:{value:new tt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new H},uNew:{value:new H},uBefore:{value:new H}},f=[14,32,64][t],a=he(r,$t(i),[[n[0][0],.01],...n],f,0,0,0,7);o.pitcher&&wo(a.geometry,+s.id);const l=[14,28,48][t],c=[2,6,20][t],u=N(r,J(l,c,()=>[0,0,0],!0),$t(i,!0),0,0,0,8),m=new Yo(new Float32Array((l+1)*(c+1)),1);u.geometry.setAttribute("rimFactor",m),u.geometry.boundingSphere=new fo(oe(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const p=t?Ys(r,s,t):null;let d,h,x,M,b,y;return(g,w=0)=>{if(r.visible=g.ml>.005&&!g.removed?.includes(0),!r.visible)return;const z=g.tilt||0,q=v(z),k=S(z),D=Ve(g,z)*1e3,V=+g.lastPour,P=Es(g,V),R=Pe(g).min,F=g.pulse||0,j=Math.abs(z)<.04&&g.jet||0,A=g.swirl||0,W=i;W.uPlane.value.set(q,k,D,Math.max(8,D-R)),W.uWidth.value=ge(g,D),W.uFlow.value.set(w,g.mix,F,g.foam||0),W.uHit.value.set(g.hit[0]*1e3,g.hit[1]*1e3),W.uRatio.value.set(P.frac,V===98?0:1,P.priorJuice,P.juice);const _=o.recipe,X=g.step+g.progress,U=_?C(1-g.reserve/_.ml):0;W.uRecipe.value.set(+g.id,X,U,g.sipCount||0);const T=_?.base||g.id,E=(g.liquid[T]||0)+(_&&g.liquid[_.id]||0);if(W.uOrigin.value=C(E/g.ml),W.uDye.value.set((g.liquid[97]||0)/g.ml,(g.liquid[98]||0)/g.ml,(g.liquid[106]||0)/g.ml,A),W.uColour.value.set(Fe(g)),W.uBefore.value.set(P.prior),W.uNew.value.set(O[V]?.color||16759360),t>0&&g.lastPour===97&&g.liquid[98]&&!d&&(d=Us(r,g,t)),t>0&&g.jet>0&&!h&&(h=Ls(r,g,t)),t>0&&g.liquid[97]&&!x&&(x=_s(r,g,t)),d?.(g,w,D),p?.(g,w,D),h?.(g,w,D),x?.(g,w,D),D===M&&z===b&&!F&&!y&&!A&&!j)return;M=D,b=z,y=F+A+j;const[re,ae]=Ns(g,D,q,k),te=u.geometry.getAttribute("position");for(let ce=0;ce<=l;ce++){const xe=B*(ce/l-.5),je=Z(re,ae,.5+.5*v(xe)),we=k*je+q*D,be=k*D-q*je,Ge=ge(g,be);let Ze=Math.sqrt(Math.max(0,Ge*Ge-we*we)),Wt=0;if(o.pitcher&&we<0&&be>o.rim*1e3-17){const[Le,Ee]=Ws(g,we,be);Ze=Le,Wt=Ee}for(let Le=0;Le<=c;Le++){const Ee=v(B*(Le/c-.5)),Oe=Ze*Ee+Wt,Je=C(Math.sqrt(Math.max(0,1-Ze*Ze*(1-Ee*Ee)/(Ge*Ge))));m.setX(Le*(l+1)+ce,Je);const Qe=Math.hypot(we-g.hit[0]*1e3,Oe-g.hit[1]*1e3),Po=1.48*v(.47*Qe-w*18)*Math.exp(-.039*Qe),Do=.36*v(.37*we+.043*Oe-w*12.5)+.21*v(.39*Oe+.14*we-w*9.23),It=.45*Je**19+(Po*F+Do*j)*(1-Je**6)-1.41*A*(1-Je)-1.77*j*Math.exp(-Qe*Qe/64);te.setXYZ(Le*(l+1)+ce,we+q*It,be+k*It,Oe)}}te.needsUpdate=!0,m.needsUpdate=!0,u.geometry.computeVertexNormals()}}const Xs={...Fs,97:Ht,98:ht,99:ht,100:$n,101:fs,102:es,103:ht,106:Ht,107:Qn,108:ts};function Hs(e,s=2){const{root:t,base:o}=Ae("饮品 "+e.id),n=+e.id,r=I(o),i=s===2&&(n===97||n===98)?Ts(o,e):null,f=(Xs[n]||Ut)(r,e,s),a=n===108?null:Ks(r,e,s),l=ws(r,e,s),c=[99,103,104,105,106].includes(n)?As(r,e,s):null;return t.userData.update=(u,m=0)=>{+u.id===n&&(r.rotation.z=u.tilt||0,i?.(u),f?.(u,m),l(u,m),a?.(u,m),c?.(u,m))},t.userData.setProgress=u=>{e.progress=u,At(e),t.userData.update(e,0)},t.userData.update(e,0),t}const eo={73:wn,74:Sn,75:Ln,76:Pn,77:Dn,78:Vn,79:Wn,80:Yn,81:Xn,82:Gn,83:Zn,84:On};function Gs(e,s=2){Ce(e);let t;if(eo[e.id])t=is(eo[e.id](e,s),e,s);else if(e.id>=97&&e.id<=108)t=Hs(e,s);else throw new RangeError("未知的餐品编号 "+e.id);return e.parentUid?cn(t,e):rs(t,e,s)}function Zs(e,s=0){const t=+e.id;if(t===73&&s===0)return yn();const{root:o,base:n}=Ae("用过的包装");if(t===78)yo(n,1).position.set(0,5.64,0);else if(t===80)Mo(n,2);else if(t===82)zo(n,1,!0).position.y=7.31;else return os(t,s);return o}const er=Object.freeze(Object.defineProperty({__proto__:null,capacity:at,cook:Qo,cooked:zt,drinkFinish:sn,drinkTick:rn,finishHint:xo,flip:Oo,garnish:tn,impactPoint:$o,kitchenInit:Ce,kitchenModel:Gs,kitchenSpecs:O,kitchenWaste:Zs,liquidColor:Fe,pourInfo:ho,recipeWork:At,rollAngle:Lt,sip:on,surfaceHeight:Ve,transfer:en},Symbol.toStringTag,{value:"Module"}));export{rn as a,Ce as b,Qo as c,sn as d,zt as e,Oo as f,tn as g,xo as h,$o as i,an as j,O as k,Fe as l,Ve as m,hn as n,$s as o,ho as p,Zs as q,At as r,on as s,en as t,Gs as u,er as v};
