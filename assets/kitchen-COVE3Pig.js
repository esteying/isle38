import{ai as ut,ak as Se,ah as le,b3 as ho,aw as Pn,ch as go,ci as en,cj as xo,aK as Vn,ck as ro,aJ as jn,c4 as An,ax as Ct,aa as Y,aM as Pt,aN as Vt,ab as pt,ac as fe,bt as tn,b2 as mt,cl as vo,aV as bo,cm as yo,ar as wo,aW as on,an as xe,cn as Mo,ae as ne,cc as dt,as as ht,co as _n,cp as nn,cq as Rn,bx as qo,cr as Bn,cs as Ln,aZ as In,aq as Tn,a_ as sn,ct as Tt,cu as Nn,cv as Wn,av as rn,aH as an,cw as Un,at as zo}from"./section-DOV_94J7.js";import{O as ze,ab as Yn,D as En,X as Hn,E as Nt,M as Xn}from"./tail-BjxCSKIV.js";import{s as Gn,a as On,W as Zn,D as Kn}from"./silverSpoon-D_9xBWGq.js";import{s as $n}from"./pineapple-nyutbrQ5.js";function je(e,s,t,o,n,r,a=2,c={}){return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:n,seconds:r,faces:a,...c}}function Jn(e){const s=o=>{const n=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+1)];return(r[1]-n[1])/(r[0]-n[0])},t=[];for(let o=1;o<e.length;o++){const[n,r]=e[o-1],[a,c]=e[o];for(let i=0;i<4;i++){const f=i*.25,l=1-f;t.push([n+(a-n)*f,l*l*(1+2*f)*r+f*f*(1+2*l)*c+f*l*(a-n)*(l*s(o-1)-f*s(o))])}}return[...t,e.at(-1)]}function Ae(e,s,t,o,n,r,a,c={}){c.pitcher&&(r=Jn(r));const[i,f]=r.at(-1);return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:["饮品"],ml:n,rim:i/1e3,radius:f/1e3,profile:r,color:a,...c}}const Q={73:je(129,77,26,["捏住角签揭开封膜"],["缺口侧","脂线侧"],6.5,2,{bare:[.113,.054,.0168]}),74:je(91,60,18,["撒上葱盐"],["舌尖","厚切段"],7.8,2,{postGrill:!0}),75:je(99,84,39,["添蒜蓉"],["扇贝柱","裙边"],9.3,1),76:je(168,40,39,[],["串头肉","鸡腿肉","葱段肉","签尾肉"],3.6,4),77:je(105,61,16,[],["卷边","颈肉"],5.2),78:je(136,69,26,["沿骨柄抽下纸套"],["肋尖肉","肉眼","脂盖"],7.5,3),79:je(151,76,35,["沿背线分节掀甲","挤入柠檬汁"],["虾腹","虾尾"],6.1,2,{postGrill:!0}),80:je(84,92,42,["掀开硬盖"],["甜玉米","焦香芝士","奶油玉米"],9,1),81:je(112,51,14,["刷上照烧汁"],["菇帽","菇身"],5.4),82:je(129,47,16,["撕开纸腰封"],["左边一支","中间一支","右边一支"],4.7),83:je(87,87,14,["沿果纤刷蜜"],["左瓣","前瓣","右瓣","后瓣"],4.2),84:je(66,64,34,["在菌褶间放黄油"],["菇冠","菇柄侧"],8.3,1),97:Ae(135,87,123,[],0,[[6,31],[10,35],[21,39],[37,41],[56,39.5],[78,33],[95,26.5],[105,25],[117,27],[120,28]],16753178,{spout:[-48,122,1],pitcher:!0}),98:Ae(75,75,137,[],0,[[11,29.6],[13,31],[36,31.8],[104,34.4],[136,35.2]],14349815),99:Ae(75,75,148,["夹入白桃片","回旋搅拌"],260,[[9,27],[12,28],[144,35]],16100420),100:Ae(69,91,201,["向外扳开钢扣","向上拔出软木塞"],350,[[5,26],[11,29.5],[119,29.5],[135,26],[148,15],[155,11.5],[189,11.5]],11146300,{sealed:!0}),101:Ae(63,63,123,["抬拉环 · 压下金属舌"],300,[[4,24],[10,29.8],[106,29.8],[117,25],[121,25]],16746105,{sealed:!0,spout:[-14,121,0]}),102:Ae(120,106,182,["拔开椰顶拉片","撕开吸管纸套","插入粗吸管"],280,[[17,25],[33,38],[74,40],[90,33],[110,12],[115,6]],15525319,{sealed:!0,straw:!0}),103:Ae(77,77,154,["沿冰块淋入浓缩","转匙搅拌"],270,[[10,29],[13,32],[54,33],[153,35]],16310980,{ice:3,sealed:!0,recipe:{step:0,id:106,ml:36}}),104:Ae(124,97,66,["推奶拉花"],162,[[7,20],[9,24],[17,33],[29,39],[45,43],[64,44]],10706994,{sealed:!0,recipe:{step:0,id:103,ml:44}}),105:Ae(95,95,89,["轻敲粉筛","茶筅击拂","沿杯壁淋入抹茶"],188,[[14,15],[20,27],[30,34],[43,37],[87,41]],6521396,{sealed:!0,recipe:{step:2,id:105,ml:32,base:103}}),106:Ae(134,98,137,["放入方糖","转匙搅拌"],360,[[5,40],[10,45],[19,45.5],[58,38],[79,30],[105,26],[122,27],[134,31]],4922634,{spout:[-48,136,0],pitcher:!0}),107:Ae(65,65,136,["旋起防拆盖","拉耳揭开内膜"],235,[[6,24],[12,29],[82,29],[95,27],[109,19],[130,18]],13152217,{sealed:!0}),108:Ae(66,55,161,["撕开吸管套","拉长吸管","向下刺破铝膜"],230,[[4,28],[99,28],[112,16]],7619115,{sealed:!0,straw:!0})};Q[79].bare=[.14,.086,.039];Q[80].bare=[.084,.084,.042];const D=(e,s=0,t=1)=>Math.max(s,Math.min(t,e)),Qn=Math.PI*2,Ge=1e-8,rt=e=>Number.isFinite(e)?e:0;function Te(e){const s=Q[e.id];return s&&(e.seed??(e.seed=1),e.progress??(e.progress=0),e.step??(e.step=0),e.removed??(e.removed=[]),s.faces?(e.face??(e.face=0),e.heat??(e.heat=Array(s.faces).fill(0)),e.sears??(e.sears=[]),e.fat??(e.fat=1),e.moisture??(e.moisture=[1,1,1,1].slice(0,s.faces)),e.drips??(e.drips=0),e.temp??(e.temp=0)):(e.ml??(e.ml=e.liquid?Object.values(e.liquid).reduce((t,o)=>t+o,0):s.ml),e.liquid??(e.liquid=e.ml>0?{[s.recipe?.base||e.id]:e.ml}:{}),e.ice??(e.ice=s.ice||0),e.lime??(e.lime=!1),e.mix??(e.mix=1),e.tilt??(e.tilt=0),e.foam??(e.foam=0),e.swirl??(e.swirl=0),e.lastPour??(e.lastPour=+e.id),e.pulse??(e.pulse=0),e.jet??(e.jet=0),e.lipWet??(e.lipWet=0),e.hit??(e.hit=[0,0]),e.sipCount??(e.sipCount=0),e.lime&&(e.limeSettled??(e.limeSettled=e.ml>146||e.sipCount>0)),s.recipe&&(e.reserve??(e.reserve=e.ml<=0&&e.step>s.recipe.step?0:s.recipe.ml),ko(e)))),e}function ko(e){const s=Q[e.id]?.recipe;if(!s||e.ml==null||e.reserve==null)return 0;const t=D(e.step+e.progress-s.step),o=s.ml*D((t-.13)/.8),n=Math.min(e.reserve,Math.max(0,o-(s.ml-e.reserve)),Math.max(0,jt(e)-e.ml));if(n>Ge&&(e.ml+=n,e.reserve-=n,e.reserve<Ge&&(e.reserve=0),e.liquid[s.id]=(e.liquid[s.id]||0)+n,e.lastPour=s.id,e.pulse=1,e.mix=0),+e.id==103&&e.step>0){const r=D(e.step-1+e.progress);r>(e.stirred||0)&&(e.mix=Math.max(e.mix,r),e.stirred=r,e.swirl=1)}return n>Ge?n:0}function ao(e){const s=Q[e.id]?.faces;return!!s&&e.heat?.length>=s&&e.heat.slice(0,s).every(t=>t>=1)}function es(e){Te(e);const s=Q[e.id]?.faces||1;return s<2||!Q[e.id].postGrill&&e.step<Q[e.id].steps.length?!1:(e.face=(e.face+1)%s,!0)}function So(e){const s=e.face||0;return+e.id==76?s*Math.PI/2:s===2?Math.PI/2:s*Math.PI}function ts(e,s){const t=f=>(rt(f)/.012%1+1)%1,o=t(e.x),n=t(e.z),r=rt(e.angle)%Qn,a=e.face,c=(f,l)=>Math.min(Math.abs(f-l),1-Math.abs(f-l))<.035;let i=e.sears.find(f=>f.f===a&&Math.abs(f.a-r)<.014&&c(f.x,o)&&c(f.z,n));if(!i){if(i={f:a,a:r,x:o,z:n,d:0},+e.id==73){const f=D(.5*(e.heat[0]+e.heat[1]-s));i.sx=1-.05*f,i.sz=1-.085*f}if(e.sears.push(i),e.sears.length>48){let f=0;for(let l=1;l<e.sears.length-1;l++)e.sears[l].d<e.sears[f].d&&(f=l);e.sears.splice(f,1)}}i.d+=s}function os(e,s,t=1,o=!1){Te(e);const n=Q[e.id];if(!n?.faces||!n.postGrill&&e.step<n.steps.length||s<=0)return{ready:!1,drip:!1,sizzle:0};const r=ao(e),a=e.face,c=D(Math.hypot(rt(e.x),rt(e.z))/.17),i=D(t)*(1.08-.48*c*c);e.temp+=(i-e.temp)*(1-Math.exp(-s*(i>e.temp?1.05:.32)));const f=i*(a===2&&+e.id==78?2.9:1)/n.seconds,l=e.heat[a],d=Math.max(0,Math.min(s*f,(o?1.22:3)-l));e.heat[a]=l+d,d>0&&(ts(e,d),e.moisture[a]=Math.exp(-1.5*e.heat[a]));const p=e.fat,u=e.id>=81?.085:e.id===75?.21:.32;e.fat=Math.max(.02,e.fat-u*d*D((e.heat[a]-.18)*2.8));const m=Math.max(0,Math.floor((1-e.fat)*15)-Math.floor((1-p)*15));return e.drips+=m,{ready:!r&&ao(e),drip:m>0,sizzle:D(e.temp*(e.moisture[a]*.75+e.fat*.25)),burnt:e.heat[a]>=1.68}}const Wt=new Map;function Ne(e){const s=+(e?.id??e);if(Wt.has(s))return Wt.get(s);const t=Q[s].profile,o=[];let n=0;for(let a=1;a<t.length;a++){const[c,i]=t[a-1],[f,l]=t[a],d=Math.ceil(f-c),p=(f-c)/d;for(let u=0;u<d;u++){const m=c+(u+.5)*p,h=i+(l-i)*(u+.5)/d,x=Math.PI*h*h*p*.001;n+=x,o.push({y:m,r:h,dv:x,dy:p,ml:n})}}const r={samples:o,ml:n,min:t[0][0],max:t.at(-1)[0],radius:Math.max(...t.map(a=>a[1]))};return Wt.set(s,r),r}function ve(e,s){const t=Q[e.id].profile;if(s<=t[0][0])return t[0][1];for(let o=1;o<t.length;o++)if(s<=t[o][0]){const[n,r]=t[o-1],[a,c]=t[o];return r+(c-r)*(s-n)/(a-n)}return t.at(-1)[1]}function cn(e,s,t,o){let n=0;for(const r of e){const a=(o-r.y*t)/(s*r.r);a>=1?n+=r.dv:a>-1&&(n+=r.dv*(Math.acos(-a)+a*Math.sqrt(1-a*a))/Math.PI)}return n}function ln(e){return(e.ice||0)*11.85+(e.lime?7.1:0)}function jt(e,s=e.tilt||0){const t=Ne(e);let o=t.ml;if(Math.abs(s)>1e-5){const n=Math.abs(Math.sin(s)),r=Math.cos(s),a=Q[e.id];o=cn(t.samples,n,r,(r*a.rim-n*a.radius)*1e3)}return Math.max(0,o-ln(e))}function Ue(e,s=e.tilt||0){const t=Ne(e),o=D(e.ml+Math.min(ln(e),e.ml*1.2),0,t.ml);if(Math.abs(s)<1e-5){if(!o)return t.min/1e3;const i=t.samples.find(f=>f.ml>=o);return(i?i.y+i.dy*(.5+(o-i.ml)/i.dv):t.max)/1e3}const n=Math.abs(Math.sin(s)),r=Math.cos(s);let a=Math.min(t.min*r,t.max*r)-n*t.radius,c=Math.max(t.min*r,t.max*r)+n*t.radius;for(let i=0;i<17;i++){const f=(a+c)/2;cn(t.samples,n,r,f)<o?a=f:c=f}return(a+c)/2e3}function at(e){const s=Q[e?.id];return!!s?.profile&&!(e.crushed>0)&&(!s.sealed||(e.step||0)>=s.steps.length)}function Oe(e){let s=0,t=0,o=0,n=0;for(const[r,a]of Object.entries(e.liquid||{})){const c=Q[r]?.color||16776426,i=a*(+r==98?.18:+r==106?4.3:+r==105?3.8:1);s+=(c>>>16)*i,t+=(c>>>8&255)*i,o+=(c&255)*i,n+=i}return n?Math.round(s/n)<<16|Math.round(t/n)<<8|Math.round(o/n):Q[e.id]?.color}function fn(e,s=e.tilt||0){Te(e);const t=Q[e.id],[o,n,r]=t.spout||[-t.radius*1e3,t.rim*1e3,0],a=Math.sin(s),c=Math.cos(s),i=(o*c-n*a)/1e3,f=(o*a+n*c)/1e3,l=+e.id==101?.0209:t.radius,d=+e.id==107?.0036:0,p=Math.max(0,Ue(e,s)-(t.rim*c-l*a)-d),u=Math.sqrt(2*9.81*p),m=Math.min(.68,u*.62),h=D(s-1.06,0,1.2),x=!at(e)||t.straw||e.ml<Ge||p<5e-5?0:Math.min(135,u*(t.pitcher?156:e.id==107?48:93))*D(e.ml/8,.32,1);return{x:i,y:f,z:r/1e3,vx:-m*Math.cos(h),vy:-.03-m*Math.sin(h),vz:0,rate:x,color:Oe(e)}}function ns(e,s,t){const o=Ue(s,0),n=t.y+o,r=(e.vy+Math.sqrt(e.vy*e.vy+19.62*Math.max(0,e.y-n)))/9.81,a=e.x+e.vx*r-t.x,c=e.z+e.vz*r-t.z,i=Math.max(.001,ve(s,o*1e3)*.001-.00128),f=Math.min(1,i/Math.max(1e-4,Math.hypot(a,c))),l=t.angle||0,d=Math.cos(l),p=Math.sin(l);return[f*(a*d-c*p),f*(a*p+c*d)]}function Co(e,s){const t=D(s,0,e.ml);if(!t)return 0;const o=(e.ml-t)/e.ml;for(const n in e.liquid)e.liquid[n]*=o,e.liquid[n]<Ge&&delete e.liquid[n];return e.ml=Math.max(0,e.ml-t),e.ml<Ge&&(e.ml=0),t}function ss(e,s,t,o=0,n=0){const r=typeof e=="number";if(!r&&e&&Te(e),s&&Te(s),e===s||!e||!Number.isFinite(t)||t<=0||!r&&(!at(e)||Q[e.id].straw))return{sent:0,added:0,spill:0};const a=Math.min(t,r?t:e.ml),c=s&&at(s)?Math.min(a,Math.max(0,jt(s)-s.ml)):0;if(c>Ge){const i=r?{[e]:c}:e.liquid,f=r?c:e.ml;let l=e.id||e,d=0;for(const[h,x]of Object.entries(i))s.liquid[h]=(s.liquid[h]||0)+c*x/f,x>d&&(l=+h,d=x);s.ml>0&&Object.keys(s.liquid).length>1&&(s.lastPour!==l?s.mix=0:s.mix=Math.max(0,s.mix-c*.001)),s.lastPour=l,s.hit=[rt(o),rt(n)],s.ml+=c,s.lime&&s.ml>146&&(s.limeSettled=!0),s.pulse=1,s.jet=D(Math.max(s.jet,.58+Math.min(.42,c*.17)));const p=Math.hypot(s.hit[0],s.hit[1]),u=1-.78*D(p/Q[s.id].radius)**2,m=(s.liquid[98]||s.liquid[101]||0)>0;s.foam=D(s.foam+c*u*(m?.009:.001)*(s.ice?1.26:.68))}return r||(Co(e,a),a>Ge&&(e.lipWet=1)),{sent:a,added:c,spill:a-c}}function rs(e,s){Te(e);const t={spill:0,changed:!1};if(!at(e))return t;if(s==="stir")e.swirl=1,e.mix=D(e.mix+.35);else{if(Q[e.id].radius<.024)return t;if(s==="ice"&&e.ice<3)e.ice=3,e.dropIce=.57;else if(s==="lime"&&!e.lime)e.lime=!0,e.limeSettled=e.ml>146,e.dropLime=.42;else return t}return e.pulse=1,{changed:!0,spill:Co(e,Math.max(0,e.ml-jt(e)))}}function as(e,s=32){return Te(e),!at(e)||!Number.isFinite(s)||s<=0||e.ml<=0||e.strawY!=null&&e.strawY>Ue(e)?0:(e.sipCount++,e.pulse=1,Co(e,s))}const cs={99:["舀起白桃片","再舀一片白桃","舀起杯底的白桃"],101:["捏扁空罐"],102:["移开吸管，掀开椰顶","沿内壁刮取椰肉"],107:["刮取瓶壁的酸奶","舀起瓶底的蓝莓"],108:["沿折线压扁纸盒"]};function un(e){return!e||!at(e)||e.ml>.005||e.step<Q[e.id].steps.length?"":cs[e.id]?.[e.finishStep||0]||""}function is(e){const s=un(e);return s?(e.finishStep=(e.finishStep||0)+1,(+e.id==101||+e.id==108)&&(e.crushed=.01),+e.id==102&&e.finishStep===1&&(e.lidLift=.01),s):""}function ls(e,s){!Q[e.id]?.profile||s<=0||(e.ml==null&&Te(e),e.dropIce>0&&(e.dropIce=Math.max(0,e.dropIce-s)),e.dropLime>0&&(e.dropLime=Math.max(0,e.dropLime-s)),e.crushed&&(e.crushed=D(e.crushed+s*2.23)),e.lidLift&&(e.lidLift=D(e.lidLift+s*1.47)),e.mix=D(1-(1-e.mix)*Math.exp(-s*(.12+e.swirl*2.5))),e.pulse=Math.max(0,e.pulse-s*1.5),e.jet=Math.max(0,(e.jet||0)-s*3.91),e.lipWet=Math.max(0,(e.lipWet||0)-s*.286),e.foam=Math.max(0,e.foam-s*.15),e.swirl=Math.max(0,e.swirl-s*.65))}function fs(e,s){const t=[];function o(n){if(n.visible){if(n.userData.part===s){t.push(n);return}for(const r of n.children)o(r)}}return o(e),t}function ea(e,s){const t=new ut;e.updateWorldMatrix(!0,!0);const o=new Se().copy(e.matrixWorld).invert(),n=new Se,r=new le;for(const i of fs(e,s))i.traverseVisible(f=>{if(!f.geometry||f.userData.fx)return;n.multiplyMatrices(o,f.matrixWorld);const l=f.geometry.attributes.position;for(let d=0;d<l.count;d++)f.isMesh?f.getVertexPosition(d,r):r.fromBufferAttribute(l,d),t.expandByPoint(r.applyMatrix4(n))});if(t.isEmpty())return null;const a=t.getCenter(new le),c=t.getSize(new le);return{center:{x:a.x,y:t.min.y,z:a.z},size:[c.x,c.z,c.y].map(i=>Math.max(.002,i))}}function us(e,s){const t=new ho;if(t.name=e.name+" · 分切",s.empty)return t;function o(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const c of[...a.children])o(c)||a.remove(c);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!o(e))return t;const n=new ut;e.updateWorldMatrix(!0,!0);const r=new le;if(e.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let c=0;c<a.geometry.attributes.position.count;c++)a.isMesh?a.getVertexPosition(c,r):r.fromBufferAttribute(a.geometry.attributes.position,c),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);e.position.set(-a.x,-n.min.y,-a.z)}return t.add(e),t.userData={...e.userData},t}const N=Math.PI,B=N*2,M=Math.sin,S=Math.cos,oe=(e=0,s=0,t=0)=>new le(e,s,t),Z=(e,s,t)=>e+(s-e)*t;function ce(e){let s=e|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function We(e){return e.userData.shared=!0,e}function H(e=null,s=0,t=0,o=0){const n=new ho;return n.position.set(s,t,o),e&&e.add(n),n}function Ze(e){const s=H(),t=H(s);return s.name=e,t.scale.setScalar(.001),{root:s,base:t}}function De(e,s,t,o=0,n=0,r=0){if(s.removed?.includes(t))return null;const a=H(e,o,n,r);return a.userData.part=t,a.name="bite-"+t,a}function X(e,s=.45,t=0,o={}){const n=new Pn({color:e,roughness:s,metalness:t,...o});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const Ut=new Map;function O(e,s=.45,t=0){const o=[e,s,t].join();return Ut.has(o)||Ut.set(o,We(X(e,s,t))),Ut.get(o)}function U(e,s,t,o=0,n=0,r=0,a=0){const c=new Vn(s,typeof t=="number"?O(t):t);return c.position.set(o,n,r),c.renderOrder=a,e?.add(c),c}function Me(e,s=48,t=0,o=B){return new An(e.map(([n,r])=>new Ct(r,n)),s,t,o)}function we(e,s,t,o=48,n=0,r=0,a=0,c=0){return U(e,Me(t,o),s,n,r,a,c)}function ie(e,s,t,o,n,r=48,a=0,c=0,i=0,f=6){const l=U(e,new go(t,o,f,r),s,a,n,c,i);return l.rotation.x=-N/2,l}function Ye(e,s,t,o,n,r,a,c=18,i=0,f=t){return U(e,new ro(t,f,o,c),s,n,r,a,i)}function he(e,s,t,o,n,r=0,a=0,c=0,i=0,f=0,l=2){return U(e,i?new en(t,o,n,l,i):new xo(t,o,n),s,r,a,c,f)}const Yt=new Map;function gt(e){return Yt.has(e)||Yt.set(e,We(new tn(1,e,Math.max(4,Math.round(e*.68))))),Yt.get(e)}function Ie(e,s,t,o,n,r,a,c,i=12,f=0){const l=U(e,gt(i),s,t,o,n,f);return l.scale.set(r,a,c),l}function Ce(e,s,t,o,n=18,r=6,a=!1,c=0){const i=new mt(t.map(f=>f.isVector3?f:oe(...f)),a);return U(e,new vo(i,n,o,r,a),s,0,0,0,c)}function Ke(e,s,t,o){const n=new pt;return n.setAttribute("position",new fe(e,3)),s&&n.setIndex(s),t&&n.setAttribute("uv",new fe(t,2)),o&&n.setAttribute("color",new fe(o,3)),n.computeVertexNormals(),n}function $(e,s,t,o=!1){const n=[],r=[],a=[];for(let c=0;c<=s;c++)for(let i=0;i<=e;i++){const f=i/e,l=c/s;if(n.push(...t(f,l,i,c)),a.push(f,l),i===e||c===s)continue;const d=c*(e+1)+i,p=d+1,u=d+e+1,m=u+1;o?r.push(d,u,p,p,u,m):r.push(d,p,u,p,m,u)}return Ke(n,r,a)}function xt(e,s){const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=s(t.getX(o),t.getY(o),t.getZ(o),o);t.setXYZ(o,...n)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function de(e,s,t,o=0){if(!t.length)return null;const n=jn(t,!1);for(const r of t)r.userData.shared||r.dispose();return U(e,n,s,0,0,0,o)}function pe(e,s,t,o,n=6,r=0,a=null){if(t<=0)return null;const c=a||gt(n),i=c.getAttribute("position"),f=[],l=[],d=[],p=new Se,u=new Pt,m=new Vt,h=oe(),x=oe(),y=oe(),b=new Y;for(let v=0;v<t;v++){const g=o(v);if(!g)continue;const[w,q,z,k,C=k,P=k,F=0,V=0,A=0,j]=g,R=f.length/3;p.compose(h.set(w,q,z),u.setFromEuler(m.set(F,V,A)),x.set(k,C,P)),j!=null&&b.set(j);for(let W=0;W<i.count;W++)y.fromBufferAttribute(i,W).applyMatrix4(p),f.push(y.x,y.y,y.z),j!=null&&d.push(b.r,b.g,b.b);if(c.index)for(const W of c.index.array)l.push(W+R)}return f.length?U(e,Ke(f,l.length?l:null,null,d.length?d:null),s,0,0,0,r):null}function ps(e,s,t,o=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=o;a++){const c=(r+a/o)*N/2;n.push([(r===0||r===3?1:-1)*(e*.5-t)+t*S(c),(r<2?1:-1)*(s*.5-t)+t*M(c)])}return n}function Bo(e,s,t,o=4){const n=t.map(([a,c,i,f])=>ps(c,i,f,o).map(([l,d])=>[l,a,d])),r=n[0].length;return U(e,$(r,n.length-1,(a,c,i,f)=>n[f][i%r],!0),s)}let yt;function ot(){if(yt)return yt;const e=256,s=ce(18301),t=new Uint8Array(e*e*4),o=Float32Array.from({length:65536},s),n=(c,i)=>o[(c&255)+((i&255)<<8)];function r(c,i,f){const l=Math.floor(c/f),d=Math.floor(i/f),p=e/f-1;let u=c/f-l,m=i/f-d;return u=u*u*(3-2*u),m=m*m*(3-2*m),Z(Z(n(l,d),n(l+1&p,d),u),Z(n(l,d+1&p),n(l+1&p,d+1&p),u),m)}for(let c=0;c<e;c++)for(let i=0;i<e;i++){const f=(c*e+i)*4,l=r(i,c,16),d=r(i,c,8),p=r(i,c,4),u=r(i,c,2);t[f]=Math.round(255*(.35*l+.23*d+.21*p+.13*u+.08*s())),t[f+1]=Math.round(255*(.35*p+.35*u+.3*s())),t[f+2]=Math.round(255*s()),t[f+3]=255}const a=We(new bo(t,e,e));return a.generateMipmaps=!0,a.minFilter=yo,a.magFilter=wo,a.wrapS=a.wrapT=on,a.needsUpdate=!0,yt=a,yt}const co=new WeakMap,ms=`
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
`,ds=`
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
    // Dry spots take colour first. Broad changes in water content
    // interrupt each print, leaving just a few thin, darker crests.
    float pressure=smoothstep(.167,.798,.472+2.63*(qFieldV.r-.49)
            +.614*(qDetail.g-.48)+1.047*(muscle.g-.51)+.857*(qFieldV.b-.493));
    float bloom=0.;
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
      // contact.w is the support distance of this face in millimetres.
      // Its profile comes from the same rest transform as the flip, so
      // upswept corners and gaps do not get the darkest imprint.
      float air=max(.0,contact.w+dot(qSkin.yz,vec2(contact.y,-contact.z)));
      float spring=1.-smoothstep(.071,2.13+contact.w*.171,air);
      float press=pressure*(.126+.874*spring);
      float bs=max(.039,.047+.072*press+.036*min(1.43,qStrength)+.068*(muscle.r-.48));
      float line=max(1.-smoothstep(.003,bs,grid.x),.2*(1.-smoothstep(.003,bs*.61,grid.y)));
      float imprint=.28+.72*smoothstep(-.84,.392,cos(floor(world.x+.5)*2.561+world.y*.73+qFieldV.g*2.1));
      float halo=1.-smoothstep(.043,bs*2.38,grid.x);
      float energy=contact.x*touched*(.086+.914*spring)*imprint;
      qShade+=energy*line*(.083+1.086*press);
      bloom+=energy*halo*(.244+.328*pressure);
    }
    qShade=.948*(1.-exp(-qShade*qStyle.y*1.49));
    bloom=clamp(bloom*qStyle.y,.0,.67);
`,hs=`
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
    diffuseColor.rgb*=1.-bloom*vec3(.29,.76,.93);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.041,.009,.002),qShade*.94);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.008,.002),smoothstep(1.28,2.4,qStrength)*qStyle.w);
    vec3 center=mix(baseColour,qRoast,.48*qCooked);
    diffuseColor.rgb=mix(diffuseColor.rgb,center*(.87+.31*muscle.r),qCut*.92);
    diffuseColor.rgb*=1.+qLift*qSection.x*1.54;
  #endif
  diffuseColor.rgb*=clamp(1.+qMatte*(1.16*qNoise+.32*(qDetail.b-.56)),.38,1.52);
  float qSpot=smoothstep(.65,.81,qFieldV.g*.49+qFieldV.b*.35+qDetail.r*.16);
  diffuseColor.rgb*=1.-qTexture.w*qSpot*.79;
`,gs=`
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
  #ifdef ISLE_DINING
    vec3 ray=(vec4(qR,0.)*viewMatrix).xyz;
    float skin=qTexture.y*clamp(.217+.51*qFieldV.g+.407*qPin+.354*qDrop,.0,1.0);
    float glisten=skin*(1.-qCut*.597)*(1.-qShade*.84);
    float hot=qSection.z*clamp(qStrength,.0,1.)*qRoastedSpot;
    vec3 sheen=buffetFilm(ray,clamp(roughnessFactor*.69,.084,.547));
    outgoingLight+=(.31+.379*qPin+.244*hot)*glisten*sheen;
    outgoingLight+=min(.83,qGlint)*(.077+.104*hot)*(1.-qShade*.56)*vec3(1.,.81,.58);
  #else
    outgoingLight+=min(1.51,qGlint)*(.83+.19*qStrength)*(1.-qShade*.63)*vec3(1.2,1.,.8);
  #endif
  #include <opaque_fragment>
`;function se(e,s={}){const{pine:t=!1,rough:o=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:c=1,dots:i=.14,roasted:f=null,grate:l=.75,pigment:d=1,char:p=1,fibre:u=0,cutAt:m=1e4,toast:h=.25,rate:x=1,extra:y={}}=s,b=X(e,o,n,y),v=f!=null,g=ds+(s.joint?s.joint+`
#endif
`:hs),w={qField:{value:ot()},qTexture:{value:new xe(r,a,c,i)},qHeat:{value:new xe(0,0,0,0)},qStyle:{value:new xe(0,l,d,p)},qSection:{value:new xe(u,m,h,x)},qRoast:{value:new Y(f??e)}};return v&&(w.qPoses={value:Array.from({length:8},()=>new xe)},w.qTime={value:Array.from({length:8},()=>new xe(0,0,0,0))},co.set(b,w)),b.customProgramCacheKey=()=>t?"isle38-pineapple":v?"isle38-searing-2":"isle38-grain-2",b.onBeforeCompile=q=>{Object.assign(q.uniforms,w);const z=(t?`#define HONEY_RING
`:"")+(v?`#define GRATE
`:"")+ms;q.vertexShader=z+(v?`attribute vec3 qRest; attribute vec3 qN;
`:"")+q.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),q.fragmentShader=z+q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+g).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",gs)},b}function xs(e,s,t){e.updateWorldMatrix(!0,!0);const o=new Se().copy(e.matrixWorld).invert(),n=new Set;e.traverse(a=>{if(!a.isMesh||!co.has(a.material))return;n.add(co.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const c=a.geometry,i=new Se().multiplyMatrices(o,a.matrixWorld),f=new Mo().getNormalMatrix(i);c.setAttribute("qRest",c.attributes.position.clone().applyMatrix4(i)),c.setAttribute("qN",c.attributes.normal.clone().applyNormalMatrix(f))});const r=Q[s.id].faces;return a=>{if(!n.size)return;const c=a.heat,i=a.sears.length>8?[...a.sears].sort((f,l)=>l.d-f.d).slice(0,8):a.sears;for(const f of n){f.qStyle.value.x=r,f.qHeat.value.set(c[0],c[1]||0,c[2]||0,c[3]||0);for(let l=0;l<8;l++){const d=i[l];if(!d){f.qTime.value[l].set(0,0,0,0);continue}const p=r===4?d.f*N*.5:d.f===2?N*.5:d.f*N;f.qPoses.value[l].set(S(d.a),M(d.a),d.x,d.z),f.qTime.value[l].set(d.d,S(p),M(p),t[d.f]??0)}}}}function vs(e){const s=Math.max(.27,Math.hypot(e.vx,e.vy,e.vz));return D(Math.sqrt(e.rate*1e-6/(Math.PI*s)),.001,.009)}function bs(e=!1){const s=X(16755752,.14,.017,{side:ne,transparent:!0,opacity:.97,envMapIntensity:1.21}),t=new xe,o=new xe,n=new xe(0,1,1,Number(e));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,c=1)=>{const i=r.color??16753178,f=i===14349311||i===14349815,l=i>>>16&255,d=i>>>8&255,p=i&255,u=D((l-p-73)/142)*D((d-60)/71);s.color.setHex(i),s.opacity=f?.54:.945,s.emissive.copy(s.color).multiplyScalar(f?.064:.156),t.set(r.x||0,r.y||0,r.z||0,a||0),o.set(r.vx||0,r.vy||0,r.vz||0,D((r.rate||0)/98)),n.set(Number(f),u,c,Number(e))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:t},r.uniforms.uJetVelocity={value:o},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:ot()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const Et=new Map;function ys(e){const s=(e>>>0)%13;if(Et.has(s))return Et.get(s);const t=ce(12733+s*7997),o=512,n=256,r=new Uint8Array(o*n*4),a=new Float32Array(o*n);function c(m,h,x,y){const b=Math.max(0,Math.floor(m-x-1)),v=Math.min(o-1,m+x+1),g=Math.max(0,Math.floor(h-x-1)),w=Math.min(n-1,h+x+1);for(let q=g;q<=w;q++)for(let z=b;z<=v;z++){const k=D((x+.8-Math.sqrt((z-m)*(z-m)+(q-h)*(q-h)))/1.5);a[q*o+z]=Math.max(a[q*o+z],y*k)}}function i(m,h,x,y,b,v,g){const w=x;let q=0;const z=1.12;for(let k=0;k<y;k+=z){q=q*.72+(t()-.5)*.55,x=Z(x,w,.082)+.25*q,m+=S(x)*z,h+=M(x)*z;const C=b*(1-k/y)**.72*(.76+.22*S(k*.13)+t()*.25);c(m,h,Math.max(.14,C),g),v>0&&k>4&&t()<.034&&i(m,h,x+(t()>.5?-1:1)*(.48+t()*.72),y*(.1+.38*t()),C*.48,v-1,g*.95)}}const f=n*(.55+t()*.14);i(o+2,f,N+.24,392,7.7,2,.99),i(o*.8,f-20,N+.94,163,5.6,2,.96),i(o*.67,f-39,N-.79,219,4.8,2,.96),i(o+5,n*.075,N-.03,540,9,2,.98),i(-5,n*.906,.04,560,8,2,.95);for(let m=0;m<60;m++)i(t()*o,t()*n,(t()>.52?-1:1)*(.22+t()*1.05),22+t()*96,.55+t()**2*3.1,1,.45+t()*.53);for(let m=0;m<108;m++){const h=(t()>.51?1:-1)*(.45+t()*.78);i(t()*o,t()*n,h,13+t()*47,.54+t()**2*1.64,1,.27+t()*.52)}for(let m=0;m<1e3;m++){const h=t()*o,x=t()*n,y=t()**4*1.35;y>.12&&c(h,x,y,.22+t()*.62)}const l=Array.from({length:4096},t),d=(m,h)=>l[m*13+h*67&4095];function p(m,h){const x=Math.floor(m),y=Math.floor(h),b=m-x,v=h-y;return Z(Z(d(x,y),d(x+1,y),b),Z(d(x,y+1),d(x+1,y+1),b),v)}for(let m=0;m<n;m++)for(let h=0;h<o;h++){const x=m*o+h,y=h+3*p(.05*h,.052*m)+2*M(m*.19+h*.014),b=m+7*M(h*.027+m*.011)+4*p(h*.024,m*.057)+1.15*p(h*.15,m*.25),v=D(Math.round(m+(p(h*.09,m*.15)-.5)*3),0,n-1)*o+D(Math.round(h+(p(h*.16,m*.06)-.5)*3),0,o-1),g=.36*p(.018*y,.03*b)+.26*p(.037*y,.095*b)+.27*p(.09*y,.44*b)+.11*t(),w=.57*p(.075*y,.53*b)+.23*p(.18*y,.23*b)+.2*t();r[4*x]=Math.round(255*a[v]),r[4*x+1]=Math.round(255*g),r[4*x+2]=Math.round(255*D(.6*w+.3*g+.1*a[v])),r[4*x+3]=Math.round(255*D(.39*p(h*.031,m*.043)+.323*p(y*.073,b*.089)+.201*p(b*.213,y*.191)+.086*t()))}const u=We(new bo(r,o,n));return u.generateMipmaps=!0,u.minFilter=yo,u.magFilter=wo,u.wrapS=u.wrapT=_n,u.needsUpdate=!0,Et.set(s,u),u}const Lo=`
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
varying float vSteakInterior;
`,ws=`
// One atlas shared by both halves. All coordinates precede shrink,
// turning and pickup; a patch of rendered fat keeps its place.
vec2 localUV=(vKLocal.xz+vec2(56.,27.))/vec2(112.,54.);
float endFace=smoothstep(.51,.84,abs(vKNormal.x));
float sideFace=smoothstep(.47,.93,abs(vKNormal.z));
float cut=clamp(vSteakInterior,0.,1.);
vec2 broad=localUV+vec2(.0009,.0038)*vKLocal.y;
vec2 flank=vec2(vKLocal.x/116.+.53,vKLocal.y/28.+.47+vKLocal.z*.0089);
vec2 endUV=vec2(vKLocal.z/69.+.52,vKLocal.y/30.+.48+vKLocal.x*.0029);
vec4 muscle=texture2D(uMuscle,broad);
muscle=mix(muscle,texture2D(uMuscle,flank),sideFace);
muscle=mix(muscle,texture2D(uMuscle,endUV),endFace);
vec2 pores=(vKLocal.xz+vKLocal.y*vec2(.36,1.24))*.027;
vec3 fleck=texture2D(uMoist,pores).rgb;
vec3 tiny=texture2D(uMoist,pores*1.996+vec2(.15,.21)).rgb;
// Never interpolate UV coordinates across a rounded edge. Projections
// are blended by value above. This secondary field winds through the edge.
vec2 path=broad+vec2(.013,.017)*vKLocal.y;
path+=.018*(fleck.rg-.47);
vec4 bundle=texture2D(uMuscle,path*vec2(1.67,1.41)+vec2(.34,.911));
float fat=clamp((muscle.r+.178*bundle.r)*(.78+.333*fleck.r),0.,1.);
float grain=muscle.g;
float sinew=bundle.b-.5;
float up=smoothstep(-4.,4.,vKLocal.y);
float h=mix(uRoast.x,uRoast.y,up);
float moisture=mix(uMoisture.x,uMoisture.y,up);
float toast=smoothstep(.075,.837,h);
float edge=1.-abs(vKNormal.y);
float tone=clamp(.427+1.59*(grain-.5)+.51*sinew+.386*(fleck.r-.5),0.,1.);
vec3 raw=mix(vec3(.15,.006,.014),vec3(.773,.084,.071),tone);
vec3 tendon=vec3(.928,.661,.541)*(.64+.313*bundle.g+.318*fleck.r+.132*tiny.g);
raw=mix(raw,tendon,smoothstep(.054,.87,fat));
// Contact pressure is coherent over several millimetres. A furrow,
// fold or fat pocket can lift clear of a hot wire even in the same row.
float spot=muscle.a;
float reliefZone=.742*spot+.143*fleck.r+.115*bundle.a;
float pressure=smoothstep(.416,.583,reliefZone+.183*(tiny.g-.49)-.071*fat);
vec2 warpGrid=vec2(.836*(spot-.5),.912*(grain-.494))+.598*(fleck.rg-.5)+.343*(bundle.gb-.5);
float imprint=0.;
for(int i=0;i<10;i++){
  if(uContact[i].x<.0001)break;
  vec4 pose=uPoses[i];
  float face=uContact[i].y;
  vec2 local=(vec2(vKLocal.x,vKLocal.z*(1.-2.*face))*uContact[i].zw+warpGrid)/12.;
  vec2 world=vec2(dot(pose.xy,local),dot(vec2(-pose.y,pose.x),local))+pose.zw;
  vec2 w=abs(fract(world+.5)-.5);
  float width=.047+.032*min(1.,h)+.135*pressure+.086*(bundle.b-.52);
  float trace=max(1.-smoothstep(.007,width,w.x),.284*(1.-smoothstep(.003,width*.68,w.y)));
  float edgeLine=1.-smoothstep(width*.51,width*1.68,w.x);
  float amount=uContact[i].x*mix(1.-up,up,face);
  imprint+=amount*(trace*(.111+.905*pressure)+.071*edgeLine);
}
float burn=smoothstep(.492,.657,reliefZone+.331*(tiny.g-.5)+.19*(bundle.g-.5));
float contact=imprint*smoothstep(.31,.89,abs(vKNormal.y));
float charred=smoothstep(.056,.948,contact+.833*burn*toast+.239*(tiny.r-.5));
float crust=clamp(.415+2.24*(grain-.462)+1.37*(spot-.468)+.854*sinew,0.,1.);
float edgeCrust=toast*smoothstep(.102,.866,edge)*(.463+.415*burn);
// Three distinct browning colours. Dry dark patches, an umber matrix
// and little pale apricot streaks of rendering connective tissue.
vec3 bark=mix(vec3(.349,.086,.029),vec3(.061,.011,.006),crust);
bark=mix(bark,vec3(.703,.29,.088),fat*fat*(.083+.361*fleck.r)*(1.-.57*edge));
bark*=1.-.44*edgeCrust;
bark=mix(bark,vec3(.017,.0043,.0027),charred*.986);
float cooked=smoothstep(.087,.813,h+.162*(spot-.421));
vec3 exterior=mix(raw,bark,cooked);
exterior*=clamp(1.+.358*(tiny.b-.483)+.511*sinew+.196*(fleck.g-.5),.58,1.49);
exterior=mix(exterior,vec3(.027,.009,.003),.974*smoothstep(1.12,2.14,h+.28*burn));
// Thermal gradient on both the interactive fracture and the knife.
// The same muscle and fat fields run through the cap and the edge.
float penetration=clamp((uRoast.x+uRoast.y)*.5,0.,2.);
float warm=smoothstep(.243,1.14,penetration);
float tinged=smoothstep(.68,1.64,penetration);
float localDepth=abs(vKLocal.y)+.51*(muscle.a-.521)+.31*(bundle.g-.5);
float cookedLip=smoothstep(4.661-1.218*warm,6.23-1.307*warm,localDepth);
vec3 center=mix(vec3(.452,.121,.112),vec3(.491,.255,.196),tinged);
center=mix(raw,center,clamp(warm+.63*cookedLip,0.,1.));
center=mix(center,vec3(.832,.545,.412),.452*fat*fat);
center*=clamp(.934+1.32*(grain-.419)+.61*sinew+.86*(tiny.g-.53),.38,1.47);
center=mix(center,vec3(.261,.094,.051),cookedLip*.834*toast);
center=mix(center,exterior,smoothstep(4.799,5.99,localDepth)*toast);
diffuseColor.rgb=mix(exterior,center,cut);
float pools=smoothstep(.493,.672,.491*fleck.g+.324*bundle.a+.311*tiny.r+.118*fat);
float wetmeat=(.245*moisture+1.237*uShine)*pools*(1.-.787*charred);
wetmeat=mix(wetmeat,.517*pools+.081*fat,cut);
float relief=.107*fat+.072*(muscle.b-.5)+.106*sinew+.092*(fleck.g-.5);
relief+=toast*(.342*(spot-.5)+.211*(tiny.g-.5)-.135*contact-.065*burn)*(1.-cut);
`;function Ms(e){const s=X(16777215,.34),t=ys(e.seed);s.envMapIntensity=.79;const o={uRoast:{value:new Ct},uHeld:{value:0},uShine:{value:0},uMuscle:{value:t},uMoist:{value:ot()},uPoses:{value:Array.from({length:10},()=>new xe)},uMoisture:{value:new Ct(1,1)},uContact:{value:Array.from({length:10},()=>new xe)}};s.customProgramCacheKey=()=>"isle38-muscle-3",s.onBeforeCompile=r=>{Object.assign(r.uniforms,o),r.vertexShader=`attribute float steakCut;
`+Lo+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),r.fragmentShader=Lo+r.fragmentShader.replace("#include <color_fragment>",ws).replace("#include <normal_fragment_maps>",`
        vec3 dX=dFdx(-vViewPosition)*1000.,dY=dFdy(-vViewPosition)*1000.;
        vec3 tx=cross(dY,normal),ty=cross(normal,dX);
        float det=dot(dX,tx);
        vec3 grad=(dFdx(relief)*tx+dFdy(relief)*ty)*(sign(det)/max(.00001,abs(det)));
        normal=normalize(normal-grad*inversesqrt(1.+9.5*dot(grad,grad)));
      `).replace("#include <opaque_fragment>",`
        vec3 V=normalize(vViewPosition);
        vec3 R=(vec4(reflect(-V,normal),0.)*viewMatrix).xyz;
        float fresnel=pow(1.-clamp(dot(V,normal),0.,1.),3.);
        float rim=.061+.131*fresnel;
        outgoingLight+=diffuseColor.rgb*rim*mix(vec3(1.,.692,.638),vec3(1.,.84,.619),toast);
        #ifdef ISLE_DINING
           vec3 wetWindow=buffetFilm(R,.183+.166*charred);
           // A broad, warm return from the pendant, strongest on beads
           // of rendered fat. Occlusion comes from the actual BRDF.
           float pendant=smoothstep(.736,.989,dot(R,vec3(.296,.953,-.064)));
           vec3 amber=vec3(1.,.81,.609)*pendant*(.127+.069*tableHours.z);
           outgoingLight+=(wetWindow*(.315+.714*fresnel)+amber)*wetmeat*wetmeat;
        #endif
        #include <opaque_fragment>
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float bareMeat=.414+.031*toast+.168*charred-.107*fat-.285*wetmeat;
        roughnessFactor=clamp(mix(bareMeat,.441-.084*wetmeat,cut)+.097*(.47-fleck.g),.173,.675);
      `)};function n(r){o.uRoast.value.set(r.heat[0],r.heat[1]),o.uMoisture.value.fromArray(r.moisture),o.uHeld.value=r.step?(+r.held||0)*(r.face?-1:1):0,o.uShine.value=D(Math.max(...r.heat)*1.05)*r.fat;const a=r.sears.length>10?[...r.sears].sort((c,i)=>i.d-c.d).slice(0,10):r.sears;for(let c=0;c<10;c++){const i=a[c];i&&o.uPoses.value[c].set(S(i.a),M(i.a),i.x,i.z),o.uContact.value[c].set(i?.d||0,i?.f||0,i?.sx||1,i?.sz||1)}}return n(e),{m:s,update:n,sag:o.uHeld}}function io(e,s,t){const o=e%77,r=(19.74+5.52*s+1.37*M(s*7+o)+.82*ze(6.14*s,t*1.08,o))*t+2.07*M(6*s+o)+.67*M(17*s+t*5+o)+.73*ze(12*s,t*3,o)+.35*ze(24*s,t*6,o+5.3);let a=-55.5+111*s;const c=Math.max(0,1-Math.abs(s-.5)*2),i=Math.max(0,Math.abs(t)-.69)/.31,f=Math.max(0,1-Math.abs(t-.21)*4.18);return a+=((.84*M(4*t+o)+2.21*t+7.16*f)*(1-s)+1.16*M(7*t)*s)*(1-c),a+=Math.sign(.5-s)*i*i*4*(1-c)**4,[a,r]}function lo(e,s,t){const o=t%37;return 6.08+.614*M(.076*e+.063*s+o)+.38*M(.12*s-.05*e+o)+.675*ze(e*.091,s*.137,o)+.245*ze(e*.24,s*.31,o+.45)}function qs(e,s,t,o,n){const r=o*.5,a=r+.5,c=[5,14,38][n],i=[8,17,43][n],f=[2,4,8][n],l=[],d=[],p=[],u=[];function m(v,g,w,q=!1){u.push([v,g,q]);const z=l.length/3;for(let k=0;k<=g;k++)for(let C=0;C<=v;C++){const[P,F,V]=w(C/v,k/g),[A,j]=io(t,P,F),R=D(Math.min(P,1-P)*24.3),W=D((1-Math.abs(F))*5.87),E=1.62*(1-Math.min(R,W))**1.76,L=lo(A,j,t),_=.29*M(.53*A+.39*j+.29*V)+.27*S(.31*A-.71*j+1.24*V)+.22*M(.19*A+.26*j),T=(L-E)*V+.16*M(.24*A+.17*j),G=Math.max(0,1-V*V)**.64,K=A+(1-R)*G*Math.sign(P-.5)*(1.18+_),J=j+(1-W)*G*Math.sign(F)*(1.29+_);if(l.push(K,T,J),d.push((K+56)/112,(J+27+T*.5)/54),C===v||k===g)continue;const re=z+(v+1)*k+C,ee=re+1,ue=re+v+1,be=ue+1;q?p.push(re,ue,ee,ee,ue,be):p.push(re,ee,ue,ee,be,ue)}}for(const v of[-1,1])m(c,i,(g,w)=>[Z(r,a,g),w*2-1,v],v>0),m(c,f,(g,w)=>[Z(r,a,g),v,w*2-1],v<0);m(i,f,(v,g)=>[o?a:r,v*2-1,g*2-1],!!o);const h=p.length,x=l.length/3;m(i,f,(v,g)=>[.5,v*2-1,g*2-1],!o);const y=Ke(l,p,d),b=new Uint8Array(l.length/3);if(b.fill(255,x),y.setAttribute("steakCut",new ht(b,1,!0)),y.userData.exterior=h,n===2&&Object.assign(y.userData,{count:h,motionGrid:u}),n){const v=y.attributes.normal,g=new Map,w=new le,q=new le;for(let z=0;z<l.length;z+=3){if(Math.abs(l[z])<.001)continue;const k=Math.round(l[z]*10)+","+Math.round(l[z+1]*10)+","+Math.round(l[z+2]*10),C=g.get(k);C?C.push(z/3):g.set(k,[z/3])}for(const z of g.values())if(!(z.length<2)){w.set(0,0,0);for(const k of z)w.add(q.fromBufferAttribute(v,k));w.normalize();for(const k of z)v.setXYZ(k,w.x,w.y,w.z)}}return U(e,y,s)}function pn(e,s,t=!1){const o=H(e),n=O(10081724,.29);if(Bo(o,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Bo(o,O(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])he(o,O(8568739,.38),94,.85,1,0,3.57,r,.3);if(t){const r=ce(1723);pe(o,X(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return o}function mn(e,s,t=!1){const o=H(e),n=X(15268340,.09,.39,{transparent:!0,opacity:.15,side:ne,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=p=>{p.vertexShader=`varying vec2 kUV;
`+p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      kUV=uv;
    `),p.fragmentShader=`varying vec2 kUV;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const r=H(o);he(r,O(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let p=0;p<(s?3:1);p++)he(r,16775145,.52,.28,7,1+p*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,c=s?9:3,i=U(o,$(a,c,()=>[0,0,0],!0),n,0,0,0,9);i.frustumCulled=!1,i.userData.handle="peel";const f=U(o,$(a,1,()=>[0,0,0],!0),X(16318460,.13,.19,{transparent:!0,opacity:.65,side:ne}),0,0,0,10);f.frustumCulled=!1;let l=-1;function d(p){const u=t?1:D(p);if(l===u)return;l=u;function m(h,x){const y=1-u,b=(x-.5)*73,v=126-4.5*Math.max(0,Math.abs(x-.5)*10-4)**2,g=t?21:0;if(h<=y){const F=Math.max(0,Math.abs(x-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),V=.161*M(13.25*h+4.61*x)*M(8.41*x)+2.45*F*S(81.82*x+37.15*h);return[(h-.5)*v,19.55+M(N*h)*(.34*M(5*x)-.8)+V,b]}const w=(h-y)*v,q=7.2+.025*w,z=(y-.5)*v,k=w/q,C=q*M(k),P=q*(1-S(k));return[z+C-w*.09+g,19.7+P+M(b*.9+w*.3)*u*.62-(t?15:0),b]}for(const[h,x,y]of[[i,c,!1],[f,1,!0]]){const b=h.geometry.attributes.position;for(let v=0;v<=x;v++)for(let g=0;g<=a;g++)b.setXYZ(v*(a+1)+g,...m(g/a,y?.986+.014*v:v/c));b.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...m(1,.81)),r.rotation.z=u*126/(7.2+.025*u*126)}return d(0),d}function zs(e=2){const{root:s,base:t}=Ze("薄荷色生食托 · 余膜");return pn(t,e,!0),mn(t,e,!0),s}function Io(e,s){const t=e.onBeforeCompile,o=e.customProgramCacheKey();return e.customProgramCacheKey=()=>o+"-flex",e.onBeforeCompile=n=>{t(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},e}function To(e,s,t){const o=H(e),{m:n,update:r,sag:a}=Ms(s),c=[],i=[];for(let d=0;d<2;d++){const p=De(o,s,d);if(!p)continue;const u=qs(p,n,s.seed,d,t);if(s.removed?.length){const m=u.geometry.attributes.position;for(let h=0;h<m.count;h++){const x=m.getX(h),y=m.getY(h),b=m.getZ(h),v=D(1-Math.abs(x)*.32);if(v===0)continue;const g=.412+.262*ze(.86,y*.39,b*.33)+.316*ze(1.63,y*.15,b*.063);m.setX(h,x+(d?1:-1)*v*(g+.36*D((Math.abs(y)-3)*.4))),m.setY(h,y*(1-.042*v))}u.geometry.computeVertexNormals()}if(i.push(u),t>0){const m=ce(s.seed+193*d);pe(p,Io(X(16768931,.49),a),t===2?8:3,()=>{const[h,x]=io(s.seed,d*.5+(d===0?.29:.015)+m()*.19,m()*.47-.236);return[h,lo(h,x,s.seed)+.19,x,.55,.31,1.28,m()*.2,m()*N,m()*.26]},6);for(let h=0;h<2;h++){const x=pe(p,Io(Cs(),a),t===2?15:4,()=>{const[y,b]=io(s.seed,d*.5+.03+m()*.43,m()*1.55-.775),v=.17+m()**2*.73;return[y,(lo(y,b,s.seed)+.062)*(h?1:-1)+.16*M(.24*y+.17*b),b,v*1.19,.325*v,v*.759,0,m()*N]},6,3);c.push({drops:x,k:h})}}}if(i.length===2){Ss(i[0],i[1]);for(const d of i)d.geometry.setDrawRange(0,d.geometry.userData.exterior);e.userData.openCut=()=>{for(const d of i)d.geometry.setDrawRange(0,1/0)}}const f=[0,0];if(s.step)for(const d of i){d.geometry.computeBoundingBox();const{min:p,max:u}=d.geometry.boundingBox;f[0]=Math.max(f[0],-p.y),f[1]=Math.max(f[1],u.y)}let l=0;return e.userData.lift=d=>{a.value=l*d},d=>{l=d.step?d.face?-1:1:0,r(d);const p=D((d.heat[0]+d.heat[1])*.5);o.rotation.x=So(d),o.scale.set(1-.05*p,1+.065*p,1-.085*p),o.position.y=s.step?f[d.face?1:0]*o.scale.y:7.07+.42*p;for(const{drops:u,k:m}of c)u.visible=d.heat[m]>.145,u.material.opacity=D((d.heat[m]-.14)*1.42,0,.81)*D(d.fat*2.62)}}function ks(e,s=2){const{root:t,base:o}=Ze("雪花牛小排");if(e.displayStack){for(let i=0;i<3;i++){const f=H(o,(1-i)*8,3.2+i*10.7,(1-i)*29);f.rotation.y=(i-1)*.16,f.rotation.x=.129+.05*i;const l={...e,seed:e.seed+i};To(f,l,Math.min(1,s))(l)}return t}const n=H(o),r=To(n,e,s);s===2&&e.step&&(t.userData.reviewCut=i=>dt(t,f=>!f.userData.fx,i,f=>f.geometry.attributes.steakCut?({steakCut:l},d)=>{l.buf[d]=255}:null)),t.userData.biteEffect=n.userData.openCut,t.userData.lift=n.userData.lift;const a=!e.step;let c;return a&&(pn(o,s),c=mn(o,s),n.position.y=3.55,t.userData.setProgress=c),t.userData.update=i=>{+i.id==73&&(r(i),c&&c(i.progress||0))},t.userData.update(e),t}function Ss(e,s){const t=new Map,o=new le,n=new le;for(const r of[e,s]){const{position:a,normal:c}=r.geometry.attributes;for(let i=0;i<a.count;i++){if(Math.abs(a.getX(i))>.002||Math.abs(c.getX(i))>.72)continue;const f=Math.round(a.getY(i)*1e3)+","+Math.round(a.getZ(i)*1e3);if(r===e)t.set(f,[c,i]);else if(t.has(f)){const[l,d]=t.get(f);o.fromBufferAttribute(c,i).add(n.fromBufferAttribute(l,d)).normalize(),l.setXYZ(d,o.x,o.y,o.z),c.setXYZ(i,o.x,o.y,o.z)}}}}function Cs(){const e=X(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return e.customProgramCacheKey=()=>"isle38-beef-fat",e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},e}function At(e,s,t,o,n,r,a,c,i=3,f=!1){const l=[],d=[],p=[],u=[],m=f&&a>=32?[]:null;function h(v,g,w,q,z){const k=l.length/3;m&&m.push([v,g,q]);for(let C=0;C<=g;C++)for(let P=0;P<=v;P++){const[F,V,A]=w(P/v,C/g),j=n(F,V,A);if(l.push(...j),r&&d.push(...r(F,V,A,z,j)),u.push(F,(V+1)*.5),P===v||C===g)continue;const R=k+C*(v+1)+P,W=R+1,I=R+v+1,E=I+1;q?p.push(R,I,W,W,I,E):p.push(R,W,I,W,E,I)}}for(const v of[-1,1])h(a,c,(g,w)=>[Z(t,o,g),w*2-1,v],v>0,v),h(a,i,(g,w)=>[Z(t,o,g),v,w*2-1],v<0,2*v),(!f||(v<0?t===0:o===1))&&h(c,i,(g,w)=>[v>0?o:t,g*2-1,w*2-1],v>0,3*v);const x=p.length,y=l.length/3;f&&h(c,i,(v,g)=>[t===0?o:t,v*2-1,g*2-1],t===0,t===0?3:-3);const b=Ke(l,p,u,r?d:null);return f&&Object.assign(b.userData,{count:x,vertices:y}),m&&(b.userData.motionGrid=m),U(e,b,s)}function Ds(e){const s=new Map,t=oe(),o=oe();for(const n of e){const{position:r,normal:a}=n.attributes;for(let c=0;c<n.userData.vertices;c++){const i=Math.round(1e3*r.getX(c))+","+Math.round(1e3*r.getY(c))+","+Math.round(1e3*r.getZ(c));s.has(i)||s.set(i,[]),s.get(i).push([a,c])}e.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){t.set(0,0,0);for(const[r,a]of n)t.add(o.fromBufferAttribute(r,a));t.normalize();for(const[r,a]of n)r.setXYZ(a,t.x,t.y,t.z)}}function Ht(e,s,t,o,n=26,r=5){const a=$(n,r,(c,i)=>{const[f,l,d]=t(c),[p,u,m]=t(Math.max(0,c-.003)),[h,x,y]=t(Math.min(1,c+.003)),b=oe(h-p,x-u,y-m).normalize(),v=oe(-b.z,0,b.x).normalize(),g=oe().crossVectors(v,b).normalize(),w=typeof o=="function"?o(c):o;return oe(f,l,d).addScaledVector(v,w*S(i*B)).addScaledVector(g,w*M(i*B)).toArray()},!0);return U(e,a,s)}function Ee(e,s,t){const{root:o,base:n}=Ze(s),r=H(n,0,t,0),a=[],c=[t,t,t,t];function i(){const f=[];r.traverse(u=>{u.geometry?.userData.vertices&&f.push(u.geometry)}),f.length&&(Ds(f),o.userData.biteEffect=()=>{for(const u of f)u.setDrawRange(0,1/0)});const l=xs(r,e,c),d=+e.id,p=new ut().setFromObject(r,!0);if(!p.isEmpty()){const u=t-p.min.y*1e3,m=p.max.y*1e3-t,h=-p.min.z*1e3,x=p.max.z*1e3;c.splice(0,4,...d===76?[u,x,m,h]:[u,m,x,h])}return o.userData.update=(u,m=0)=>{if(+u.id!==d)return;const h=d===78&&u.face===2&&!u.grilling&&!u.held;r.rotation.x=h?0:So(u),r.position.y=c[h?0:u.face]??t,l(u);for(const x of a)x(u,m);if(d===74||d===76||d===77){const x=Math.abs(M(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(c[u.face]??t)*x}},o.userData.setProgress=u=>o.userData.update({...e,progress:u}),o.userData.update(e),o}return{root:o,base:n,body:r,finish:i,updates:a,rest:c}}function Dt(e,s,t,o=14,n=0,r=0,a=0){const c=we(e,s,t,o,n,r,a);return c.rotation.z=-N/2,c}function Pe(e,s,t=18,o=5){const n=new mt(e.map(r=>oe(...r)));return new vo(n,t,s,o,!1)}const{sin:No,cos:Xt,abs:Ft,max:dn,min:Fs}=Math,Ps=e=>e*e;function te(e,s,t){const o=D((t-e)/(s-e));return o*o*(3-2*o)}function _t(e){return s=>{const t=s*(e.length-1),o=Math.min(e.length-2,Math.floor(t)),n=t-o,r=e[dn(o-1,0)],a=e[o],c=e[o+1],i=e[Fs(o+2,e.length-1)],f=n*n*(3-2*n),l=.5*n*(1-n);return a.map((d,p)=>d+(c[p]-d)*f+l*((1-n)*(c[p]-r[p])-n*(i[p]-d)))}}const Vs=`
    // Fold strength, edge fat and local variation live on the intact
    // cut. The gallery's knife and the hidden butt joint share UVW.
    vec3 rawCut=jointVein;
    float scored=clamp(rawCut.r+.049*(qFieldV.r-.51),0.,1.);
    float tissue=clamp(rawCut.g,0.,1.);
    float mark=clamp(rawCut.b,0.,1.);
    vec3 localCut=jointCoord.xyz;
    qCut=jointCoord.w;
    float axial=abs(localCut.z);
    float edge=max(abs(localCut.y),abs(2.*localCut.x-1.));
    float side=smoothstep(.733,1.023,edge);
    float heel=smoothstep(.813,1.01,axial+.047*(qFieldV.r-.5));
    float heat=smoothstep(.103,.886,qStrength);
    // Narrow, damp fibres visible mostly on a fracture. Blend the
    // cut's two projections rather than stretching one over the rim.
    vec2 plane=vec2(qSkin.x+.692*qSkin.z,qSkin.y+.166*qSkin.z+.083*qSkin.x);
    plane.y+=1.41*sin(qSkin.x*.124+.035*qSkin.z)+1.73*(qFieldV.r-.485);
    vec3 strand=texture2D(qField,plane*vec2(.0091,.0471)).rgb;
    vec2 sweep=(qSkin.xz+vec2(.913,.387)*qSkin.y)*.0126;
    vec3 fatfield=texture2D(qField,sweep+.071*(qFieldV.rg-.47)).rgb;
    float fine=(qDetail.g-.51)*.54+(strand.r-.493)*.71+(qFieldV.g-.529)*.31;
    float spot=.373*fatfield.r+.389*qFieldV.r+.177*muscle.g+.132*qDetail.r;
    float vary=clamp(.41+1.19*(fatfield.r-.497)+.287*mark+1.12*fine,0.,1.);
    float charred=smoothstep(.527,.686,spot+.111*qShade+.061*side+.149*scored);
    float fat=clamp(tissue+.072*mark+.146*smoothstep(.606,.775,fatfield.g),0.,1.);
    vec3 tendon=mix(vec3(.591,.314,.253),vec3(.967,.807,.621),.31+.68*vary);
    #ifdef TONTORO
        // A thin slice of pork neck cooks through. Keep the lard pale
        // against a honey-coloured rind rather than a red beef centre.
        vec3 raw=mix(vec3(.417,.092,.071),vec3(.762,.329,.276),vary);
        vec3 mahogany=vec3(.197,.042,.012);
        vec3 toast=vec3(.689,.276,.092);
        vec3 heart=mix(vec3(.592,.293,.173),vec3(.819,.533,.369),vary);
    #elif defined(RIB_EYE)
        vec3 raw=mix(vec3(.168,.013,.014),vec3(.569,.079,.059),vary);
        vec3 mahogany=vec3(.079,.016,.006);
        vec3 toast=vec3(.277,.072,.028);
        vec3 heart=mix(vec3(.318,.065,.068),vec3(.577,.214,.141),vary);
    #else
        vec3 raw=mix(vec3(.221,.026,.043),vec3(.679,.132,.146),vary);
        vec3 mahogany=vec3(.142,.035,.015);
        vec3 toast=vec3(.381,.128,.046);
        vec3 heart=mix(vec3(.299,.098,.072),vec3(.578,.247,.188),vary);
    #endif
    raw=mix(raw,tendon,fat);
    float dry=clamp(.192+.442*vary+.314*mark-.367*side-.273*scored,.0,1.);
    vec3 roast=mix(mahogany,toast,dry);
    vec3 rendered=mix(vec3(.391,.111,.021),vec3(.932,.574,.234),vary);
    #ifdef TONTORO
        rendered=mix(vec3(.541,.192,.043),vec3(.992,.741,.438),clamp(.334+.618*vary+.41*fine,0.,1.));
        charred*=.94+.137*side;
    #endif
    roast=mix(roast,rendered,fat*.898);
    float dark=1.-(1.-.909*charred)*(1.-.97*qShade);
    roast=mix(roast,vec3(.019,.004,.002),dark*(1.-.587*fat));
    roast*=1.-.449*scored-.186*side;
    vec3 outside=mix(raw,roast,heat);
    outside*=.91+.198*mark+.459*fine;
    float lip=clamp(max(heel,side)+.49*fine,.0,1.);
    float done=clamp(.492*(qHeat.x+qHeat.y),.0,2.);
    vec3 centre=mix(raw,heart,smoothstep(.23,.84,done));
    centre=mix(centre,vec3(.814,.512,.326),.516*fat);
    centre=mix(centre,vec3(.39,.205,.137),smoothstep(.93,1.68,done)*.79);
    centre*=1.+1.027*fine+.561*(strand.g-.494);
    centre=mix(centre,outside,lip*heat*.913);
    // In a cut there's no char or shadow projected through the centre.
    diffuseColor.rgb=mix(outside,centre,qCut);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.021,.004,.001),smoothstep(1.28,2.4,qStrength)*(.92-.79*qCut));
    float oil=smoothstep(.445,.632,.32*strand.r+.401*fatfield.g+.296*qFieldV.r+.11*fat+.064*scored);
    oil*=.73+.467*heat-.741*charred;
    oil=mix(oil,.25+.45*oil,qCut);
    float crustH=(.175*(fatfield.r-.48)+.32*(qFieldV.r-.491)+.069*(qDetail.g-.49)-.095*qShade);
    float meatH=mix(crustH*(.38+.62*heat),.037*(strand.g-.5)+.17*(strand.r-.484),qCut);
`;function Do(e,s=!1){const t=se(16777215,{grain:.287,wet:.33,scale:1.147,dots:.062,roasted:7418645,grate:s?.878:e?.948:.67,pigment:.93,toast:.23,joint:Vs,extra:{vertexColors:!0}}),o=t.onBeforeCompile;return t.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":e?"lamb":"tongue"),t.onBeforeCompile=n=>{o(n),n.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 jointCoord=joint; jointVein=seam;`),n.fragmentShader=`varying vec4 jointCoord; varying vec3 jointVein;
`+(s?`#define TONTORO
`:e?`#define RIB_EYE
`:"")+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`
       roughnessFactor=clamp(.493+.086*charred-.261*oil-.048*fat+.186*fine,.221,.662);
       vec3 vxJoint=dFdx(-vViewPosition)*1000.,vyJoint=dFdy(-vViewPosition)*1000.;
       vec3 gxJoint=cross(vyJoint,normal),gyJoint=cross(normal,vxJoint);
       float areaJoint=dot(vxJoint,gxJoint);
       vec3 slopeJoint=(dFdx(meatH)*gxJoint+dFdy(meatH)*gyJoint)*sign(areaJoint)/max(1e-7,abs(areaJoint));
       normal=normalize(normal-slopeJoint*inversesqrt(1.+9.*dot(slopeJoint,slopeJoint)));
       #include <normal_fragment_maps>
    `).replace("#include <opaque_fragment>",`
       #ifdef ISLE_DINING
         outgoingLight+=buffetFilm(ray,.132)*oil*(.13+.193*fat+.127*heat)*(1.-.45*qCut);
       #endif
       #include <opaque_fragment>
    `)},t}function Fo(e,s,t,o,n,r,a=!1){const c=[],i=[],f=new Y(a?14255992:r?11352366:12407638),l=new Y(16174762),d=new Y;let p;const u=(b,v,g)=>(p=t(b,v,g),p.p),m=(b,v,g,w)=>{const q=Ft(w)===3&&Ft(.5-b)<1e-5;return c.push(b,v,g,q?1:0),i.push(p.dent||0,p.fat||0,p.mark??.47),d.copy(f).lerp(l,p.fat||0).multiplyScalar(.811+.338*(p.mark??.47)-.419*(p.dent||0)).toArray()},h=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],x=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],y=At(e,s,o*.5,o*.5+.5,u,m,h,x,(a?[2,4,8]:[3,6,12])[n],!0);return y.geometry.setAttribute("seam",new fe(i,3)),y.geometry.setAttribute("joint",new fe(c,4)),y.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",y}function Po(e,s){return s!==2||(e.userData.reviewCut=t=>dt(e,o=>!o.userData.fx,t,o=>o.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),e}function vt(e,s,t){return(No(.362*s+.076*t+.013*e)+.751*Xt(.139*s-.597*t-.217*e))*.436+.261*Xt(.856*s+.449*t)+.156*No(.724*t-1.13*s)+.091*Xt(1.786*s+.989*t)}function Vo(e,s,t){return dn(te(.804,1,Ft(s)),te(.879,1,Ft(2*e-1)))*(1-.091*Ps(t))}const{abs:Be,sin:_e,cos:st,max:Wo,min:Uo}=Math;function js(e){const s=_t([[-42,-1.9,3.2,3.67],[-39.6,-1.3,11.1,5.92],[-33,1.1,16.7,6.38],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.74,26.73,8.01],[25,1.17,23.02,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),t=e.seed%359*.017;return(o,n,r)=>{const[a,c,i,f]=s(o),l=Vo(o,n,r),d=1-r*r,p=a+n*(1.97*_e(5.32*o+t)+1.24*st(n*3.43))+.94*l*d*(o<.5?-1:1),u=c+n*(i+.63*d*l)+.47*_e(p*.316+n*2.57)+.73*st(p*.137+t*.73),m=vt(t,p,u),h=Math.hypot((p-5+.91*m)*.034,(u-3.46+.61*m+.07*p)*.051),x=.522*(1-te(.013,.075,Be(h-1)))+.122*(1-te(.018,.11,Be(n+.099*_e(.119*p)+.31))),y=p+.363*u+.46*_e(u*.177)+.25*m,b=Be(y+9)+.17*m,v=Be(.693*(p+13)-.742*u+1.36),g=r>0?Uo(b,v+.117):Uo(Be(y-13.41-.074*u),Be(y+3.25)+.26,Be(y-27.65)+.321+.429*te(.09,.81,n),Be(y+26.2)+.409+.48*te(-.39,.56,-n)),w=r>0?1-te(8,25,Math.hypot(p+11,u)):1-te(.307+.196*_e(p*.41),.947,Be(n+.137*_e(p*.14))),q=(1-te(.099,2.477,g))*w*te(.15,.931,Be(r)),z=f-1.16*l-.78*te(.836,1,Be(n))+.351*m+.33*_e(p*.34+.27*u),k=r*(z-1.57*q)+.217*m+.269*st(p*.21-u*.076),C=Z(k,7.85+.075*(k-7.85),te(7.28,8.45,k));return{p:[p,C,u],fat:x,dent:q,mark:D(.584+.234*m-.241*l+.102*_e(u*.15+p*.057))}}}function As(e,s,t,o,n){const r=ce(t.seed+6481+s),a=[],c=n===2?14:7;function i(x,y){const b=new Y(y).multiplyScalar(.78+.28*r()),v=new Float32Array(3*x.attributes.position.count);for(let g=0;g<v.length;g+=3)b.toArray(v,g);x.setAttribute("color",new ht(v,3)),a.push(x)}const f=[];for(let x=0;x<c;x++){const y=B*r(),b=Math.sqrt(r()),v=.5+(s?1:-1)*(.013+.083*b*(_e(y)+1)*.57),g=.041+.297*b*st(y)-.05*s,[w,q,z]=o(v,g,-1).p;let k=0;for(const I of f)(I.x-w)**2+(I.z-z)**2<5.02&&(k=Wo(k,I.h+1.12));const C=B*r(),P=.767+.647*r(),F=x>=c*.63,V=(F?1.36:1.16)*P,A=.612+.354*r(),j=.157+.57*r(),R=Z(F?3.34:1.64,F?5.88:4.23,r()),W=$(n===2?11:7,8,(I,E,L,_)=>{const T=C+I*R,G=L===0||L===(n===2?11:7)?0:1,K=st(E*B)*A*G,J=V+_e(E*B)*(F?.41:.681)*G;return[w+_e(T)*J,q-k-.41-K-j*_e(T-1.23),z+st(T)*J]});i(W,F?x%3===0?6788905:10401604:x%2===0?13950081:16117189),f.push({x:w,z,h:k})}if(n===2)for(let x=0;x<23;x++){const y=.5+(s?1:-1)*(.038+r()*.304),[b,v,g]=o(y,(r()-.5)*1.561,-1).p,w=.134+.457*r()**1.7,q=new nn(w,0),z=new pt;for(const[k,C]of Object.entries(q.attributes))z.setAttribute(k,C);z.setIndex(Array.from({length:z.attributes.position.count},(k,C)=>C)),z.scale(1,.83,1.394).rotateY(x*1.123).translate(b,v-.024,g),i(z,x%5?16774358:7228705)}const l=X(16777215,.372,0,{vertexColors:!0,side:ne}),d=de(e,l,a);d.name="葱白、青葱与海盐";let p=-1;const u=Float32Array.from(d.geometry.attributes.position.array);let m;function h(){m=Float32Array.from(u);for(let x=0;x<m.length;x+=3){const y=D((u[x]+42)*.01167),b=D(u[x+2]/25,-1,1);m[x+1]=o(y,b,1).p[1]+Wo(0,o(y,b,-1).p[1]-u[x+1])}}return x=>{const y=x.step?1:x.progress;if(d.visible=y>.02&&x.heat[0]>=.92&&x.heat[1]>=.92,!d.visible)return;const b=x.face===1?-1:1;if(p!==x.face){const v=d.geometry.attributes.position;b>0&&!m&&h(),v.array.set(b<0?u:m),v.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere(),d.geometry.computeBoundingBox(),p=x.face}d.position.y=b*(1-y)*(11+2.4*s),d.rotation.y=(1-y)*(s?.26:-.26)}}function _s(e,s=2){const{body:t,finish:o,updates:n}=Ee(e,"厚切牛舌",8.38),r=Do(!1),a=js(e);for(let c=0;c<2;c++){const i=De(t,e,c);if(i&&(Fo(i,r,a,c,s,!1),s>0)){let f;n.push(l=>{!f&&l.heat[0]>=.92&&l.heat[1]>=.92&&(l.step||l.progress>.01)&&(f=As(i,c,e,a,s)),f?.(l)})}}return n.push(c=>{const i=D((c.heat[0]+c.heat[1])*.51);t.rotation.z=c.held?.16:0,t.scale.set(1-.07*i,1+.047*i,1-.08*i)}),Po(o(),s)}const{sin:Xe,cos:wt,abs:hn,max:Gt}=Math,Rs=_t([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),nt=(e,s)=>1-te(.17*s,s,hn(e));function Bs(e){const s=e%61*.237;return(t,o,n)=>{const[r,a,c,i]=Rs(t),f=Vo(t,o,n),l=te(.768,1,hn(o)),d=o*.441+s,p=r+1.984*o*wt(10.27*t+d)+.17*Xe(13.331*o+t)+f*(1-n*n)*(t<.5?-1.2:1.2);let u=a+o*c+.481*Xe(p*.19+d)+.178*wt(p*.568-.241*d)+.76*o*l*(1-n*n);const m=vt(s,p,u);u+=.521*m*l+.179*m;const h=u-.288*p+1.83*Xe(.147*p+s)+.492*n+.675*m,x=o+.078*Xe(.19*p+d)+.064*m+.074*n,y=nt(h-6.117,2.266+1.37*Xe(.095*p))*.926,b=nt(h-2.39*Xe(.214*u)+6.619,1.73+.52*n)*.74,v=nt(.421*p+.764*u-.76*Xe(.14*p)+.36*m+6.711,1.286)*te(.42,.95,t),g=D(Gt(y,b,v,.968*te(.476,.837,x),.66*te(.685,.923,-x))+.047*m),w=p+u*.288+.249*m,q=Gt(nt(w+24.62,1.4),nt(w-4.624,1.908),nt(w-17.693,1.622))*te(.272,.941,o),z=-2.618*(1-te(.021,.247,t))*te(-.294,.782,o)-1.677*te(.743,.96,t)*te(.012,.92,-o)+.31*l*Xe(.271*p+.216*u),k=Gt(1.073,i+.367*g-.946*f-.741*l+.312*m-.957*q),C=n*k+z+.181*m+.21*wt(.327*u+.23*p),P=C>4.343?4.343+.115*(C-4.343):C;return{p:[p,P,u],dent:q,fat:g,mark:D(.537+.213*m+.263*g-.171*f+.121*wt(.21*p+.221*u))}}}function Ls(e,s=2){const{body:t,finish:o,updates:n}=Ee(e,"柚子胡椒猪颈肉",5.32),r=Bs(e.seed),a=Do(!1,!0),c=X(16777215,.472,0,{vertexColors:!0});for(let i=0;i<2;i++){const f=De(t,e,i);if(!f||(Fo(f,a,r,i,s,!1,!0),!s))continue;const l=ce(e.seed+217*i),d=pe(f,c,s===2?17:7,p=>{const u=.131+1.347*(l()-.51),m=i*.5+.039+.415*l(),[h,x,y]=r(m,u,-1).p,b=.351+.871*l();return[h,x+.079,y,b*.514,.201+.22*l(),b*(.751+.683*l()),l()*.386,l()*B,l()*.172,[13736488,10262567,15059017,6768163,9610300][p%5]]},5);d.name="柚皮与青椒"}return n.push(i=>{const f=D((i.heat[0]+i.heat[1])*.547);t.scale.set(1-.084*f,1+.097*f,1-.126*f),t.rotation.z=(i.held||0)*.083}),Po(o(),s)}const{sin:ye,cos:qe,abs:Ot,pow:Is,max:zt}=Math;function Ts(e){const s=_t([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),t=e%43;return(o,n,r)=>{const[a,c,i,f]=s(o),l=1-te(.219,.53,o),d=Vo(o,n,r),p=1-r*r,u=a+n*(.981*ye(4.46*o+1.61*n)-3.47*te(.546,1,o))+(o>.5?1.17:-1.05)*p*d,m=i+.76*qe(.37*u+.94*n)+.63*ye(u*.453+.067*t)+.32*qe(1.27*u),h=c+n*(m+1.374*d*p)+.917*ye(u*.116+1.57*n),x=vt(t,u,h),y=Ot(n+.465-.138*ye(.087*u)-.021*x),b=Ot(n-.713+.087*qe(u*.14)-.013*x),v=.83*(1-te(0,.109,y))+.49*(1-te(0,.097,b)),g=1.123*d+.66*te(.737,1,Ot(n)),w=f-.381+x*.604+.723*ye(.263*u+.102*h)-v-g,q=f-.271+.361*x-g-.571*qe(.112*u-.219*h),z=r*Z(q,w,(r+1)*.5)+.864*l+.24*ye(.21*u),k=Z(z,-10.631+.088*(z+10.631),te(10.18,11.1,-z)),C=D((1-te(0,.089,y))*.516+(1-te(.01,.142,b))*.69+te(.816,1,n)*.628+.35*l*te(.21,.8,-n)),P=.47+.157*qe(.17*u-.094*h)+.278*x-.173*d;return{p:[u,k,h],fat:C,dent:.539*v,mark:D(P)}}}function gn(e,s){const t=e.attributes.normal,o=new le,n=new le;for(let r=0;r<s;r++){const a=r+t.count-s;o.fromBufferAttribute(t,r).add(n.fromBufferAttribute(t,a)).normalize(),t.setXYZ(r,o.x,o.y,o.z),t.setXYZ(a,o.x,o.y,o.z)}return e}function Ns(e,s,t,o){const n=[8,23,62][o],r=[7,14,27][o],a=[],c=new Y(16768169),i=new Y(12281666),f=$(n,r,(u,m)=>{const h=B*m,x=.392+.577*u,[y,b,v]=t(x,1,0).p,g=u===0||u===1?0:Is(ye(Math.PI*u),.424),w=1+.031*ye(17*u+s.seed%8)+.022*qe(u*19+h)+.029*qe(u*41+2*h),q=g*(8.43+1.481*ye(Math.PI*u)+.57*qe(u*9.26)),z=g*(3.614+2.24*ye(Math.PI*u)+.778*qe(u*12.49)),k=ye(h),C=qe(h),P=D(.189+.16*ye(u*29+2*C)+.11*vt(2,y,v)+.172*(1-C));return a.push(...c.clone().lerp(i,P).toArray()),[y+.66*C*g+u*.37,b+q*k*w,v-1.14-1.699*g*zt(0,k)+z*C*(1.034-.046*k)*w]});gn(f,n+1),o===2&&(f.userData.motionGrid=[[n,r,!1]]),f.setAttribute("color",new fe(a,3));const l=se(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});l.customProgramCacheKey=()=>"isle38-roasted-rind";const d=l.onBeforeCompile;l.onBeforeCompile=u=>{d(u),u.fragmentShader=u.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const p=U(e,f,l);p.name="煎过的脂盖"}function Ws(e,s,t){const o=[12,27,62][s],n=[8,13,23][s],r=[],a=new Y(15782306),c=new Y(10106914),i=$(o,n,(p,u,m)=>{const h=u*B,x=-66.4+98.8*p,y=te(.27,.488,p),b=m===0||m===o?0:1,v=1+.097*ye(.19*x-.72)+.61*y+.47*ye(p*Math.PI+1.27)*y,g=1-.03*ye(p*B+.468),w=-4.19+.01187*zt(0,-x-30)**2-.183*zt(0,x+30)-.00183*zt(0,x+30)**2,[q,z]=[ye(h),qe(h)],k=b*(3.03+.328*qe(h*3+.7))*v,C=b*(3.43+.451*qe(2*h+.17))*v,P=D(.88*y+.06*ye(x*.457)+.29*(1-b));return r.push(...a.clone().lerp(c,P).multiplyScalar(.963+.081*qe(h*4+x*.16)).toArray()),[x+(.911-.74*y)*z*k*.163,-.733+1.04*y+q*C*g,w+z*k]}),f=i.attributes.position;for(let p=0;p<=n;p++){const u=p*(o+1);f.setX(u+1,-66.18+.092*qe(B*p/n))}i.computeVertexNormals(),gn(i,o+1),s===2&&(i.userData.motionGrid=[[o,n,!1]]),i.setAttribute("color",new fe(r,3));const l=se(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),d=l.onBeforeCompile;l.customProgramCacheKey=()=>"isle38-rib-bone",l.onBeforeCompile=p=>{d(p),p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float root=smoothstep(-46.,-18.,qSkin.x+3.*(qFieldV.r-.48));
      float spot=smoothstep(.397,.642,.7*qFieldV.r+.31*qFieldV.g);
      float browning=smoothstep(.16,.83,qStrength);
      float calcified=1.-smoothstep(-66.42,-65.9,qSkin.x);
      vec3 edge=mix(vec3(.494,.194,.046),vec3(.076,.021,.006),spot);
      edge=mix(edge,vec3(.032,.005,.001),root*(.54+.46*spot));
      diffuseColor.rgb=mix(diffuseColor.rgb,edge,browning*(.867+.13*root));
      diffuseColor.rgb*=1.-.691*browning*(1.-smoothstep(-63.,-58.1,qSkin.x+.91*spot));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.257,.098,.045),calcified*.728);
      #include <roughnessmap_fragment>
   `)},U(e,i,l).name="弧形肋骨"}function Us(e,s,t,o,n){const r=[],a=ce(o+t*307),c=new Y,i=new Y(6844456),f=new Y(3552537),l=(m,h,x,y,b)=>{const v=[],g=$(n===2?12:7,n===2?7:5,(w,q)=>{const z=B*q,k=w===0||w===1?0:ye(w*Math.PI)**.487,C=s(m+x*w,h+y*w,1).p,P=b*k*qe(z);return c.copy(f).lerp(i,.45+.43*ye(z)),v.push(...c.toArray()),[C[0]+P*y*2.76,C[1]+.268+b*.316*ye(z)*k+.478*w*w,C[2]-P*x*10.58]});g.setAttribute("color",new fe(v,3)),r.push(g)},d=t?.574:.342,p=t?-.173:.33;l(d,p,.106,-.058,.281);for(let m=0;m<(t?6:4);m++){const h=m*.016;l(d+h,p-h*.61,.055+.032*a(),(m%2?-1:1)*(.124+.129*a()),.587+.17*a())}const u=se(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});de(e,u,r).name="迷迭香嫩梢"}function xn(e,s){const t=H(e,-47,0,0),o=X(16774105,.66,0,{side:ne});Dt(t,o,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])Dt(t,O(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return t.userData.handle="peel",t}function Ys(e,s=2){const{body:t,updates:o,finish:n}=Ee(e,"迷迭香羊排",11.1);if(!e.parentUid&&(Ws(t,s),e.step===0)){const i=xn(t,s);o.push(f=>{const l=f.progress||0;i.position.set(-47-42*l,-.733+2.12*l,1.25+26.838*l),i.rotation.y=.459+.164*l,i.rotation.z=-.122*l})}const r=Ts(e.seed),a=Do(!0);for(let i=0;i<2;i++){const f=De(t,e,i);f&&(Fo(f,a,r,i,s,!0),s&&Us(f,r,i,e.seed,s))}const c=De(t,e,2);return c&&Ns(c,e,r,s),Po(n(),s)}function Es(e,s,t,o,n,r){const a=ce(s.seed+t*179),c=[12.53,13.2,12.56,12.47][t],i=a()*N,f=(u,m)=>Math.sign(u)*Math.pow(Math.abs(u),m),l=$([8,14,28][r],[5,9,17][r],(u,m)=>{const h=u*B,x=(m-.5)*N,y=1+.041*M(4*h+i)+.055*M(6*h-4*x)+.027*S(11*h+5*x)+.024*M(14*h-9*x),b=c*f(S(x)*M(h),.49)*y,v=(12.2+2.7*Hs(t))*f(S(x)*S(h),.61)*y,g=(12.9+1.7*S(i))*f(M(x),.53)*y;return[b+.08*v,g,v+.11*b]});U(e,l,o);const d=[],p=r===2?6:r?4:2;for(let u=0;u<p;u++){const m=-c*.65+c*1.35*(u+.36*(a()-.5))/(p-1),h=[];for(let x=0;x<=9;x++){const y=-.86+2.91*x/9+.31*a();h.push([m+.92*M(y*4+i),12.16*S(y)+.63*S(m*.64),12.03*M(y)])}d.push(Pe(h,1.95+a()*.67,r?12:6,r?6:4))}if(de(e,n,d),r){const u=X(16768155,.53);pe(e,u,r===2?13:5,()=>{const m=(a()-.5)*17,h=(a()-.5)*14;return[m,13.35+.46*S(m*.64)-h*h*.023,h,.47,.3,1.13,0,a()*N]},6)}}function Hs(e){return[.36,.01,.33,.11][e]}function Xs(e,s=2){const{body:t,finish:o,updates:n}=Ee(e,"味噌鸡腿串",14.5),r=se(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=se(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),c=se(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!e.parentUid){const i=se(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});Dt(t,i,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),he(t,O(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let f=0;f<2;f++)he(t,O(10577972,.5),.64,3,4.9,76+f*2,0,0,.3)}for(let i=0;i<4;i++){const f=De(t,e,i,[-59.5,-21.2,5.9,44.4][i],0,0);if(!f)continue;const l=H(f);if(l.rotation.x=[.08,-.28,.29,-.1][i],l.rotation.z=.075*S(e.seed+i),Es(l,e,i,r,a,s),(i===0||i===2)&&(Dt(f,c,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const d=[];for(let p=0;p<4;p++){const u=p*N*.5+.17;d.push(Pe([[13.64,7.98*S(u),7.98*M(u)],[19,8.59*S(u),8.59*M(u)],[24.8,8.06*S(u),8.06*M(u)]],.26,6,4))}de(f,se(9350978,{roasted:7754517}),d)}}return n.push(i=>{const f=D(i.heat.reduce((l,d)=>l+d,0)*.25);t.scale.set(1,1-.048*f,1-.077*f),t.position.y=14.54-.76*f}),o()}const Zt=new Map;function ae(e="wall",s=!1){const t=e+(s?"B":"F"),o=e==="through";if(!o&&Zt.has(t))return Zt.get(t);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[e],[r,a,c,i]=n,f=X(15267576,i,.07,{side:s?Rn:e==="rim"||e==="heavy"?ne:qo,transparent:!0,opacity:r,envMapIntensity:1.3});if(o&&(f.userData.lens={behind:{value:null},region:{value:new xe}}),f.customProgramCacheKey=()=>"isle38-crystal-7-"+t,f.onBeforeCompile=l=>{o&&(Object.assign(l.uniforms,f.userData.lens),l.fragmentShader=`uniform vec4 region; uniform sampler2D behind;
`+l.fragmentShader),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 V=normalize(vViewPosition);
      vec3 R=reflect(-V,normal);
      vec3 ray=(vec4(R,0.)*viewMatrix).xyz;
      float grazing=pow(1.-clamp(abs(dot(V,normal)),0.,1.),2.87);
      // Two unequal vertical reveals with a dark interval between.
      // Project them on the *world* ray. They move along the vessel
      // instead of forming a white cage aligned to the camera.
      float u=ray.z+.569-.097*ray.y;
      float slit=1.-smoothstep(.009,.052,abs(u+.123));
      float broad=1.-smoothstep(.032,.188,abs(u-.141));
      float reveal=smoothstep(.14,.76,ray.x)*(1.-smoothstep(.227,.64,abs(ray.y-.351)));
      float card=1.-smoothstep(.024,.203,abs(ray.z-.444+.167*ray.y));
      card*=smoothstep(.35,.676,-ray.x)*(1.-smoothstep(.165,.713,abs(ray.y-.195)));
      float flag=(1.-smoothstep(.037,.137,abs(u+.022)))*reveal;
      float dark=clamp(.121+.66*flag+.467*(1.-smoothstep(-.21,.16,ray.y)),.0,.98);
      vec3 reflection=mix(vec3(.302,.389,.385),vec3(.017,.026,.022),dark);
      vec3 windowLight=vec3(1.,1.052,1.078);
      vec3 local=vec3(.0);
      #ifdef ISLE_DINING
        windowLight=mix(vec3(.929,1.,1.044),vec3(1.,.762,.494),tableHours.y);
        windowLight=mix(windowLight,vec3(.264,.391,.613),tableHours.z);
        local=buffetFilm(ray,.109);
      #endif
      vec3 clearLight=windowLight*reveal*(1.57*slit+.671*broad)+vec3(1.,.853,.671)*card*.76+local*.81;
      float sky=clamp(dot(clearLight,vec3(.244,.651,.105)),0.,1.);
      float peak=clamp(dot(outgoingLight,vec3(.175,.58,.105))-.743,0.,.69);
      vec3 reflected=mix(reflection,outgoingLight,.127)+clearLight+vec3(peak*.493);
      outgoingLight=mix(reflected,vec3(.018,.026,.022)+.61*clearLight,.69*grazing);
      diffuseColor.a=clamp(diffuseColor.a+grazing*RIM+(sky+.246*flag+.483*peak)*SHINE,.012,.937);
      ${o?`
        if(region.z>0.){
           vec2 screen=(gl_FragCoord.xy-region.xy)/region.zw;
           vec2 offset=normal.xy*(.017+.052*grazing)*min(region.z,region.w)/region.zw;
           vec2 uv=screen+offset;
           vec2 fade=min(min(uv,1.-uv),min(screen,1.-screen));
           float portion=smoothstep(.004,.066,min(fade.x,fade.y));
           vec3 background=texture2D(behind,clamp(uv,.001,.999)).rgb;
           vec3 colour=background*mix(vec3(.97,.989,.979),vec3(.621,.813,.763),grazing);
           float alpha=mix(.863,.649,grazing)*portion;
           float sum=diffuseColor.a+(1.-diffuseColor.a)*alpha;
           outgoingLight=mix(colour,outgoingLight,diffuseColor.a/max(sum,.001));
           diffuseColor.a=sum;
        }
      `:""}
      #include <opaque_fragment>
    `.replace("RIM",a.toFixed(3)).replace("SHINE",c.toFixed(3)))},e==="cold"){const l=f.onBeforeCompile;f.onBeforeCompile=d=>{l(d),d.vertexShader=`varying vec3 vBottle;
`+d.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vBottle=position;
      `),d.fragmentShader=`varying vec3 vBottle;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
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
        outgoingLight=mix(outgoingLight,bounce,.133+light)+vec3(.019,.014,.011);
        float wet=.357*drop;
        float alpha=wet+diffuseColor.a*(1.-wet);
        outgoingLight=mix(outgoingLight,bead+1.317*pinpoint,wet/max(.001,alpha));
        diffuseColor.a=alpha;
        #include <opaque_fragment>
      `)}}return e==="cut"&&(f.onBeforeCompile=l=>{l.vertexShader=`varying vec2 vFlute;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFlute=uv;`),l.fragmentShader=`varying vec2 vFlute;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 incident=-normalize(vViewPosition);
        vec3 R=reflect(incident,normal);
        vec3 B=refract(incident,normal,.6579);
        float d=abs(vFlute.x-.5);
        float line=smoothstep(.39,.495,d);
        float arc=1.-smoothstep(.011,.064,abs(d-.348));
        vec3 incoming=(vec4(R,0.)*viewMatrix).xyz;
        float bay=1.-smoothstep(.015,.169,abs(incoming.z+.521));
        float sheen=clamp(line*.41+arc*.61+bay*.47,0.,1.);
        vec3 probe=vec3(.47,.54,.67);
        #ifdef ENVMAP_TYPE_CUBE_UV
          probe=textureCubeUV(envMap,envMapRotation*inverseTransformDirection(B,viewMatrix),.097).rgb;
        #endif
        vec3 gleam=mix(vec3(.026,.071,.092),vec3(.93,.89,.79),.54+.36*R.x);
        outgoingLight=mix(gleam,probe,.34)+vec3(.582,.597,.552)*sheen;
        diffuseColor.a=clamp(.056+.302*line+.231*arc+.193*bay,.041,.573)*smoothstep(.0,.23,vFlute.y);
        #include <opaque_fragment>
      `)}),(e==="bubble"||e==="dew")&&(f.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),o||Zt.set(t,We(f)),f}function vn(e,s){const[t,o,n]=Q[s].spout,r=Q[s].rim*1e3;return xt(e,(a,c,i)=>{const f=D((c-r+17)/17),l=Math.atan2(i,-a),d=f*f*Math.exp(-l*l*4.8);return[a+(t+Q[s].radius*1e3)*d,c+d*(o-r),i+d*n]})}function Rt(e,s,t,o,n,r){const a=Me(t,o);if(r&&r(a),n>0){const p=n===2&&[97,98,99,103,105,106].includes(s),u=U(e,a,ae(p?"through":"back",!0),0,0,0,1);p&&(u.name="杯壁内侧")}const c=U(e,a,ae(),0,0,0,10),i=Q[s],f=i.radius*1e3,l=i.rim*1e3,d=Me([[l-1.5,f+1.84],[l-.24,f+1.83],[l+.4,f+1.6],[l+.68,f+.96],[l+.5,f+.26],[l,f],[l-1.48,f]],o);if(r&&r(d),U(e,d,ae("rim"),0,0,0,11),n>0){const p=Me([[l-1.27,f],[l-.77,f]],o);r&&r(p),U(e,p,X(3693139,.19,.39,{transparent:!0,opacity:.56,side:ne}),0,0,0,12)}return c}let Kt;function bt(e,s,t,o,n,r,a=125){if(!t)return null;const c=ce(7961+s.seed);return Kt||(Kt=We(new tn(1,6,3,0,B,0,N*.59).rotateX(N*.5))),pe(e,ae("dew"),t===2?a:Math.round(a*.25),()=>{const i=c()*B,f=Z(n,r,c()),l=o(f)+.14,d=.19+c()**3*1.13;return[l*M(i),f,l*S(i),d*.91,d*(.94+c()*.46+.27*(d>1.19)),d*.64,0,i]},6,13,Kt)}function $t(e,s,t){const o=[18,36,72][t],n=+s.id,r=Q[n].profile,a=Rt(e,n,r.map(([p,u])=>[p,u+1.88]),o,t),c=r[0][0],i=r[0][1],f=Me([[1.29,.001],[1.25,i-8],[.11,i-5],[.08,i-.54],[.83,i+.86],[2.05,i+1.52],[c,i+1.88],[c+.8,i],[c,.01]],o);if(U(e,f,ae("heavy"),0,0,0,2),t>0){ie(e,ae("rim"),i+.2,.64,1.2,o,0,0,2),ie(e,ae("rim"),i+.3,.68,c,o,0,0,2);const p=t===2?16:12,u=[],m=n===98?49:n===103?31:24;for(let h=0;h<p;h++){const x=h*B/p;u.push($(8,7,(y,b)=>{const v=Math.round(b*7),g=[.65,.93,1,.98,.93,.86,.62,.03][v],w=[1.26,4.62,c,m*.53,m*.82,m*.93,m,m+2.7][v],q=x+(y-.5)*B*.925/p*g,z=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(y*8)],C=(w<c?Z(i+1.27,i+1.91,w/c):ve(s,w)+1.94)+g*z*(1.29+.2*M(b*N));return[C*M(q),w,C*S(q)]}))}de(e,ae("cut"),u,11)}const l=bt(e,s,t,p=>ve(s,p)+1.88,14,Q[n].rim*1e3-6,296),d=t===2&&n===98?ae("cold"):null;return p=>{const u=p.ml>0||p.ice>0||p.sipCount>0;l&&(l.visible=u),d&&(a.material=u?d:ae())}}function Gs(e,s,t){const o=Q[s.id],[n,r,a]=o.spout,c=o.radius*1e3,i=o.rim*1e3,f=bs(!0),l=t?18:8,d=8,p=U(e,$(l,d,()=>[0,0,0]),f,0,0,0,7.88);p.name="壶口回流",p.frustumCulled=!1,p.raycast=()=>{};const u=Array.from({length:4},()=>new le),m=new Bn(...u),h=new le,x=new le;return(y,b=0)=>{if(p.visible=y.ml>.005&&y.tilt>.35,!p.visible)return;const v=fn(y);if(p.visible=v.rate>.1,!p.visible)return;const g=M(y.tilt),w=S(y.tilt),q=Math.max(.001,Math.hypot(v.vx,v.vy)),z=(w*v.vx+g*v.vy)/q,k=(w*v.vy-g*v.vx)/q,C=Ue(y)*1e3,P=vs(v)*1e3,F=i-18,V=D((C-F*w)/g-.91*P,-c+2.1,-.42*c);u[0].set(V,F,0),u[1].set(-c+.27*P,i-1.72,.11),u[2].set(n-9.4*z,r-9.4*k,a),u[3].set(n+z*.95,r+k*.95,a);const A=p.geometry.attributes.position;for(let j=0;j<=l;j++){const R=j/l;m.getPoint(R,h),m.getTangent(R,x);const W=P*(.97+.043*M(b*24.1+7.31*R));for(let I=0;I<=d;I++){const E=I*B/d,L=W*S(E)*Z(.68,1,R*R),_=W*M(E)*Z(1.31,1,R);A.setXYZ(I*(l+1)+j,h.x-x.y*L,h.y+x.x*L,h.z+_)}}A.needsUpdate=!0,p.geometry.computeVertexNormals(),f.userData.setFlow({...v,x:n*.001,y:r*.001,z:a*.001},b,1)}}function Yo(e,s,t){const o=+s.id,n=[18,36,72][t],r=Q[o].profile;Rt(e,o,r.map(([h,x])=>[h,x+1.88]),n,t,h=>vn(h,o));const a=r[0][1],c=r[0][0];we(e,ae("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[c,a+1.88],[c+.86,a],[c,.01]],n,0,0,0,2),t&&ie(e,ae("rim"),a-.47,.87,.88,n,0,0,2);const i=o===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(Ce(e,ae("heavy"),i,4.61,t?36:14,t===2?14:8,!1,10),t){Ce(e,ae("back"),i.map(([h,x,y])=>[h+.6,x,y]),2.86,24,8,!1,9);for(const[h,x,y]of[i[0],i.at(-1)])Ie(e,ae("heavy"),h,x,y,4.6,6.7,6.42,10,9)}const[f,l,d]=Q[o].spout,p=Gs(e,s,t),u=H(e,f-.44,l+.28,d);let m;if(t&&(m=X(16752917,.19,.03,{transparent:!0,opacity:.62}),Ce(u,m,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Ie(u,m,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),o===106){we(e,O(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),ie(e,O(7225638,.62),35.2,.82,85,n),ie(e,O(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const x=20+h*9;U(e,Me([[x,ve(s,x)+2],[x+.76,ve(s,x+.76)+2]],9,-.14,.28),O(15195580,.32))}}return(h,x)=>{m&&(u.visible=h.lipWet>.006,u.visible&&(m.color.set(Oe(h)),m.opacity=.78*h.lipWet,u.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),p(h,x)}}function jo(e,s,t){const o=Q[s.id].profile,n=[16,36,64][t];Rt(e,+s.id,o.map(([c,i])=>[c,i+1.88]),n,t);const[r,a]=o[0];we(e,ae("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function Os(e,s,t){const o=ce(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][t],a=[6,15,33][t],c=H(e,0,-.72,0);c.name="扇贝 · 放射肋";function i(b,v,g){const w=(b-.5)*2,q=w*1.339+.014*M(7*b),z=S(B*n*b+.2*M(24*b)),k=70.2*(1-.51*Math.abs(w)**2.03)+1.08*z+.4*S(11*w),C=3.34+v*k,P=M(q)*(C+3.5),F=C*S(q)-33.5,V=D(Math.hypot(P*.0219,F*.025),0,1.3),j=(.45+.55*v)*(1.12*z+.22*S(B*n*2*b)+.13*M(17*b)),R=t>0?.12*M(v*61+b*4):0,W=3.15+9.8*V*V+j+R+(g<0?-1.72:0);return[P,W,F]}const f=se(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:ne}}),l=new Y(16771023),d=new Y(14719861),p=new Y(13271146),u=new Y(11227936);function m(b,v,g){const w=.5+.5*S(B*n*b+.2*M(24*b)),q=D((v-.77)*4.27),z=D(.47+.22*S(b*91)+.26*M(B*n*b)+.08*M(33*v)),k=(g>0?l:d).clone();g>0?k.lerp(u,q*(.19+.69*z)):k.lerp(p,.19+.35*z);const C=(.42+.49*w+.144*o()+.072*M(55*v))*(.66+.34*D(v*1.48));return k.multiplyScalar(C).toArray()}const h=[];for(const b of[-1,1]){const v=[],g=$(r,a,(w,q)=>(v.push(...m(w,q,b)),i(w,q,b)),b>0);g.setAttribute("color",new fe(v,3)),h.push(g)}for(const b of[0,1,2,3]){const v=[],g=$(b<2?r:a,1,(w,q)=>{const z=b===2?0:b===3?1:w,k=b<2?b:w;return v.push(...m(z,k,1)),i(z,k,q>.5?1:-1)},b%2===0);g.setAttribute("color",new fe(v,3)),h.push(g)}de(c,f,h);const x=X(15912877,.37,0,{side:ne}),y=[];for(const b of[-1,1])y.push($(8,6,(v,g)=>{const w=b*(v*17.5+1.8),q=-35.7+g*(13-v*3)+.73*M(v*2.7);return[w,9.2+v*1.89+(1-g)*3.05+.26*M(v*23),q]},b>0));if(de(c,x,y),he(c,O(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),t>0){const b=[];for(let g=0;g<=r;g++)b.push(i(g/r,1,-1));Ce(c,O(16767923,.34),b,.43,r,5);const v=X(10704935,.41);pe(c,v,t===2?46:16,()=>{const g=o(),w=.72+o()*.23,[q,z,k]=i(g,w,1);return[q,z+.11,k,.19+o()*.52,.19,.35+o()*.48,0,(g-.5)*2.5]},5)}}function Zs(e,s,t){const o=De(e,s,0,-3,6.88,3.21);if(!o)return()=>{};const n=ce(s.seed+215),r=[14,42,96][t],a=19.41,c=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],i=[],f=$(r,c.length-1,(g,w,q,z)=>{const[k,C]=c[z],P=g*B,F=.45*M(3*P)+.38*M(7*P+w)+.22*M(14*P-w)+.26*M(31*P+w*.7),V=C*(1+.084*M(P)+F*.056),A=new Y(16772314).multiplyScalar(.77+.14*(k/a)+.074*M(29*P+w)+.06*n());return i.push(...A.toArray()),[V*M(P),k+.12*M(6*P)*C/16,V*S(P)*.91]});f.setAttribute("color",new fe(i,3));const l=se(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:ne}});U(o,f,l);const d=se(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:ne,vertexColors:!0}}),p=[],u=$(r,[3,5,12][t],(g,w)=>{const q=B*g,z=(13.18+.52*M(5*q)+.32*S(17*q))*w,k=new Y(16773072);return k.lerp(new Y(10637587),D(.81*w**2+.14*M(11*q+w*2)+n()*.42)),p.push(...k.toArray()),[z*M(q),20.28-.94*w*w+.1*M(13*q)*w,z*S(q)*.91]},!0);u.setAttribute("color",new fe(p,3));const m=U(o,u,d);if(t>0){const g=[];for(let w=0;w<(t===2?36:18);w++){const q=w/(t===2?36:18)*B,z=[];for(let k=3;k<9;k++){const[C,P]=c[k],F=k/(c.length-1),V=.45*M(3*q)+.38*M(7*q+F)+.22*M(14*q-F)+.26*M(31*q+F*.7),A=P*(1+.084*M(q)+V*.056);z.push(oe(A*M(q),C,A*S(q)*.91))}g.push(new vo(new mt(z),6,.14,4,!1))}de(o,X(15056792,.28),g)}const h=he(o,se(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const x=Ie(o,se(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),y=H(o,-5.2,20.74,-.83);if(pe(y,X(16777215,.33,0,{vertexColors:!0}),t?17:6,g=>{const w=n()*B,q=n()*4;return[M(w)*q,n()*2.75,S(w)*q,1.14,.71,.58,n(),n()*N,n()-.5,[4945702,6521912,2444050,10201660][g%4]]},5),t===2){const g=[];for(let w=0;w<5;w++)g.push(new go(n()*.47+1.1,.4,4,9).rotateX(N*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));de(y,O(6591274,.34),g)}const b=new Y(16774633),v=new Y(16370059);return g=>{const w=g.heat[0],q=D(w*2.17),z=D((w-.29)*1.45);l.color.copy(b).lerp(v,z*.74),d.color.set(16777215).lerp(v,z*.63),m.visible=w>.36,h.visible=q<.99,h.scale.set(1-.34*q,1-q,1-.26*q),h.position.y=20.24+5.23*(1-q),x.visible=q>.14,x.scale.set(8+q*4,.35+.59*q,6+4*q),y.position.set(-6.4*(1-q)-2.1,20.61+.76*q,0),o.scale.set(1-.063*z,1-.045*z,1-.063*z)}}function Ks(e,s,t){const o=De(e,s,1);if(!o)return()=>{};const n=se(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:ne}}),r=[16,43,86][t],a=$(r,8,(f,l)=>{const d=(-.68+f*1.64)*N,p=B*l,u=20.25+3.11*S(p)+M(d*3)+1.04*S(d*17);return[u*M(d)-2,8.86+M(p)*2.66+1.05*M(d*14),u*S(d)+2.93]});U(o,a,n);const c=Ie(o,se(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,t?18:8);c.rotation.y=.58;const i=new Y(14844468);return f=>n.color.set(16366195).lerp(i,D(f.heat[0]))}function $s(e,s,t){const o=ce(s.seed+83),n=H(e,0,0,2.6),r=se(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:ne}}),a=[16,28,54][t];U(n,$(a,6,(f,l)=>{const d=f*B,p=l*(28.2+M(d*12)*.87);return[M(d)*p,.3*l**5+.06*S(d*7)*l,S(d)*p*.93]},!0),r,0,0,0,3);const c=H(n);pe(c,X(16777215,.32,0,{vertexColors:!0}),[8,26,56][t],f=>{const l=o()*B,d=14+o()*12;return[M(l)*d,o()*1.22,S(l)*d*.93,.77+o()*1.16,.8+o()*.5,.63+o()*.65,o(),o()*N,o(),[16042616,16769451,15116113,13734978,7245097][f%5]]},5);const i=[];if(t>0)for(let f=0;f<(t===2?3:1);f++){const l=pe(n,ae("dew"),t===2?24:16,()=>{const d=o()*B,p=17.1+o()*9.56,u=.34+o()**2*1.45;return[M(d)*p,.12,S(d)*p*.93,u,u*.69,u]},6,5);i.push(l)}return(f,l)=>{const d=D(f.heat[0]*2.28),p=D(f.temp*1.1+.23*d);n.scale.set(.69+.31*d,1,.69+.31*d),n.position.y=5.58+1.51*d,r.opacity=.49+.33*d;for(let h=0;h<i.length;h++)i[h].visible=d>.2&&p>.05,i[h].scale.y=.14+p*(.76+.69*M(l*(6+h)+3.1*h));const u=f.step?1:f.progress,m=f.removed?.length===2;c.position.y=.1+.29*d+(1-u)*16,c.visible=u>.02,c.scale.setScalar((.54+.46*u)*(m?.55:1)),n.scale.multiplyScalar(m?.57:1)}}function Js(e,s=2){const{root:t,base:o}=Ze("蒜香黄油扇贝");e.parentUid||Os(o,e,s);const n=H(o,0,e.parentUid?-6.73:0,0),r=[Zs(n,e,s),Ks(n,e,s)];return e.parentUid||r.push($s(o,e,s)),t.userData.update=(a,c=0)=>{if(+a.id==75)for(const i of r)i(a,c)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function Bt(e,s,t,o){const n=se(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
    qCut=recipePoint.w;
    float ready=smoothstep(.093,.973,qStrength);
    float excess=smoothstep(1.29,2.32,qStrength);
    float fleck=(qFieldV.r-.516)*.431+(qDetail.g-.49)*.318+(qFieldV.b-.5)*.103;
    float relief=0.,smoothOil=0.,sheenWidth=.439;
    { ${t} }
    diffuseColor.rgb=max(diffuseColor.rgb,vec3(.00058));
   `}),r=n.onBeforeCompile;return n.customProgramCacheKey=()=>"isle38-grill-"+e,n.onBeforeCompile=a=>{r(a),a.uniforms.glazeLevel=o||{value:0},a.vertexShader=`attribute vec4 recipe; varying vec4 recipePoint;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 recipePoint=recipe;`),a.fragmentShader=`varying vec4 recipePoint;uniform float glazeLevel;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`
       roughnessFactor=clamp(sheenWidth,.19,.811);
       // Attenuate relief narrower than a pixel at serving distance.
       vec3 Tx=dFdx(-vViewPosition)*1000.,Ty=dFdy(-vViewPosition)*1000.;
       vec3 Su=cross(Ty,normal),Sv=cross(normal,Tx);
       float detR=dot(Tx,Su);
       vec3 lean=(dFdx(relief)*Su+dFdy(relief)*Sv)*sign(detR)/max(1.e-7,abs(detR));
       normal=normalize(normal-lean*inversesqrt(1.+9.61*dot(lean,lean)));
       #include <normal_fragment_maps>
    `).replace("#include <opaque_fragment>",`
       #ifdef ISLE_DINING
          outgoingLight+=buffetFilm(ray,.71*roughnessFactor)*smoothOil*.351;
       #endif
       #include <opaque_fragment>
    `)},n}function ft(e,s){if(s.length!==4*e.attributes.position.count)throw Error("recipe coordinate count");return e.setAttribute("recipe",new fe(s,4)),e}function Ao(e,s,t=o=>!o.userData.fx){return s!==2||(e.userData.reviewCut=o=>dt(e,t,o,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),e}const Qs=`
  float t=recipePoint.x,c=recipePoint.y,s=recipePoint.z;
  float breadth=length(recipePoint.yz);
  float pith=1.-smoothstep(.71,.965,breadth);
  float angleP=atan(s,c+.000001);
  vec2 fibre=vec2(t*.49-.092*s,.329*(s+.562*c)+.085*sin(t*5.35));
  vec3 grainR=texture2D(qField,vec2(.635*t-.117*angleP+.048*qFieldV.r,.091*angleP-.023*t)).rgb;
  vec3 stria=texture2D(qField,fibre+.038*(qFieldV.rg-.5)).rgb;
  // Disconnected remnants of orange tissue, at oblique angles and
  // varying distances. No periodic bands circling the entire muscle.
  float sway=t+.071*s-.074*c*c+.041*(grainR.r-.43)+.009*(stria.r-.5);
  vec3 arc=abs(vec3(sway-.181-.076*c,sway-.574+.107*c,sway-.781-.026*s));
  float rm=1.-smoothstep(.004,.091,min(arc.x,min(arc.y,arc.z)));
  float shore=.654+.092*s-.076*c-.083*s*s;
  float belly=1.-smoothstep(.181,.746,abs(s-.126)-.17*sin(t*9.1));
  float crust=rm*clamp(.421+1.47*(grainR.r-.451)+.28*cos(3.52*angleP-18.9*t),.17,1.19);
  float salience=.837*(grainR.r-.511)+.33*(grainR.g-.461)+.187*(qFieldV.r-.517);
  float ridge=max(0.,1.-abs(c-.711)*2.671);
  float remaining=clamp(shore+.478*crust-.143*belly+salience*.867+.537*fleck+.137*ridge,.0,1.);
  float blush=smoothstep(.338,1.,remaining);
  float pigment=clamp(.66*blush+.282*smoothstep(.757,.99,remaining),0.,1.);
  // Heat enters from the shell. The innermost flesh never chars.
  float heat=smoothstep(.179,.831,.513*(qHeat.x+qHeat.y)+fleck*.291);
  float tissue=(stria.r-.491)*.523+.51*fleck+.333*(grainR.g-.513);
  vec3 pearl=mix(vec3(.346,.165,.096),vec3(.949,.827,.685),clamp(.646+tissue*1.49,0.,1.));
  pearl*=.957+.124*stria.r+.331*fleck;
  vec3 coral=mix(vec3(.968,.423,.112),vec3(.766,.145,.011),blush*blush);
  vec3 outside=mix(pearl,coral,pigment);
  float toastF=smoothstep(.667,.829,.47*qFieldV.r+.336*stria.g+.316*qDetail.r+.073*rm+.079*ridge);
  outside=mix(outside,vec3(.171,.039,.005),.946*toastF*pigment);
  outside*=1.-.161*rm*(1.-blush)-.087*(1.-grainR.r);
  vec3 centre=pearl*vec3(.989,.961,.937)*(1.+.142*(muscle.r-.548));
  vec3 cooked=mix(outside,centre,clamp(qCut*(.897+.103*pith)+pith,.0,1.));
  vec3 raw=mix(vec3(.262,.226,.179),vec3(.593,.537,.456),stria.r);
  diffuseColor.rgb=mix(raw,cooked,heat);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.189,.063,.013),excess*(.53+.29*pigment));
  float pools=smoothstep(.428,.677,.29*stria.g+.687*qFieldV.r+.138*qDetail.b+.074*rm);
  // Squeezing the lemon adds a thin glaze just to the exposed back.
  smoothOil=(.143+.719*pools)*(.63+.49*heat+.621*glazeLevel*smoothstep(.05,.81,c))
       *(1.-.5*qCut)*(1.-excess*.73);
  sheenWidth=.466-.247*smoothOil+.125*fleck+.078*qCut;
  relief=(.154*tissue+.087*(grainR.g-.481)-.167*rm+.093*fleck)*(1.+qCut*.328);
`,er=`
  float band=clamp(1.-dot(baseColour,vec3(.723,1.67,.618)),.0,1.);
  float rim=recipePoint.y;
  float front=1.-smoothstep(.0,.5,recipePoint.z);
  float fan=smoothstep(1.1,1.74,recipePoint.z);
  vec3 carmine=texture2D(qField,(qSkin.xy+qSkin.z*vec2(-.325,-.919))*.0147).rgb;
  float luster=.38*qFieldV.r+.312*carmine.r+.214*carmine.b+.166*qDetail.g+.337*fleck;
  float copper=smoothstep(.251,.733,luster+.27*band);
  float soot=smoothstep(.694,.937,luster+.096*band+.51*qShade+.109*(front*.329+max(.0,1.-abs(recipePoint.x-.854)*6.)));
  float thin=smoothstep(.617,.932,rim);
  float peel=recipePoint.x;
  float joint=smoothstep(.761,.953,peel+.096*fleck);
  float heat=smoothstep(.081,.784,.438*(qHeat.x+qHeat.y)+.167*qStrength+.061*qNoise);
  vec3 brick=mix(vec3(.944,.266,.046),vec3(.633,.056,.008),copper);
  brick=mix(brick,vec3(.231,.028,.003),.732*band+.121*joint);
  brick=mix(brick,vec3(.963,.471,.126),.71*thin);
  brick=mix(brick,vec3(.949,.236,.047),joint*.651);
  brick*=.838+.291*carmine.g+.174*qNoise+.194*fleck;
  brick*=1.-.377*fan-.176*front*joint;
  brick=mix(brick,vec3(.977,.438,.103),.397*smoothstep(.698,.93,carmine.r+.31*qFieldV.r-.34*band));
  // Shell inner surface at the rim of an opened segment.
  if(!gl_FrontFacing&&abs(recipePoint.z-1.)<.33){
     brick=mix(brick,vec3(.859,.448,.252),.621*carmine.r+.041);
  }
  brick=mix(brick,vec3(.019,.002,.0002),.916*max(soot,clamp(qShade,0.,1.)));
  diffuseColor.rgb=mix(baseColour,brick,heat);
  diffuseColor.rgb*=1.-.761*excess;
  smoothOil=clamp(.28+.553*smoothstep(.28,.71,luster)+.171*joint-.56*soot,0.,1.);
  sheenWidth=.488-.258*smoothOil+.094*soot+.141*qNoise;
  relief=.071*fleck+.1*(carmine.g-.483)-.083*soot-.084*qShade-.11*joint+.098*carmine.r;
`,bn={side:ne,vertexColors:!0},tr=e=>Bt("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:bn},Qs,e),or=()=>Bt("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:bn},er);function fo(e,s){const t=e.attributes.uv,o=new Float32Array(4*t.count);for(let n=0;n<t.count;n++){const r=t.getX(n),a=t.getY(n);o.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return ft(e,o)}function nr(e,s,t,o,n,r){const a=H(e,-45,0,-10.67);a.name="虾头 · 额剑与触须";const c=ce(s.seed+81);function i(p){return Math.max(.077,1-(p*2-1)**2)**.31*(12.9+2.41*p)+1.9*p**7}function f(p,u){const m=Math.exp(-22*Math.sin(u)**2)*Math.max(0,S(u)),h=i(p)*(.978+.012*M(5*u+p)+.028*M(3*u-3.46*p)-.045*Math.exp(-((p-.806)**2)/.00157)+.058*m),x=1.63*M(6.31*u+1.48)*Math.pow(p,6);return[-19+40*p+2.42*S(u)+x,h*S(u)-.4+1.19*m*(1-p),M(u)*h*.86]}const l=[],d=$([8,14,27][t],[10,20,37][t],(p,u)=>{const m=u*B,h=new Y(4547422);return h.lerp(new Y(15458755),.832*D(.346-.79*S(m)+c()*.091)),h.lerp(new Y(3947572),.48*D(1-Math.abs(p-.71)*19)),h.multiplyScalar(.882+.41*c()),l.push(...h.toArray()),f(p,m)},!0);t===2&&(d.userData.motionGrid=[[27,37,!0]]),d.setAttribute("color",new fe(l,3)),U(a,fo(d,0),o);for(const p of[-1,1]){Ie(a,n,-12.7,4.3,6.72*p,3.36,2,2.5,t?12:6),Ie(a,O(2628880,.14,.35),-14,5,8.31*p,2.34,2.32,2.28,t?14:7),t&&Ie(a,O(16775382,.17),-14.62,6.33,9.69*p,.56,.51,.42,6),Ht(a,r,(h=>x=>[-12-13.451*M(x*N)+52*x**1.78*h,2.91-13.82*M(x*N*.76),p*(6.7+15.3*M(x*N*.64)+2.13*x)])(1),h=>.75-.64*h,t===2?39:15,t?6:4),Ht(a,n,h=>[-13-15*h,1.5-2.85*M(N*h),p*(5.2+10.4*h)],h=>.57-.43*h,t?14:7,5);const m=[];for(let h=0;h<5;h++){const x=-6.8+h*5.12+.84*c(),y=1.43+2.26*c(),b=1.67*c()+1.82,v=12.23+h*.91+.72*c(),g=new mt([oe(x,-3.8,6.61*p),oe(x+b,-6.53,10.51*p),oe(x+y+.4*h,-9.41,p*v),oe(x-5.7+.48*h,-12.16-c()*.83,p*(v+2.334)),oe(x-9.87-1.27*c(),-12.83,p*(v+6.717-.316*h)),oe(x-14.53+1.63*c(),-13.21,p*(v+6.483-.534*h))]),w=oe(),q=oe(),z=oe(),k=oe(),C=oe(0,1,0);m.push($(t===2?16:9,t?6:4,(P,F)=>{g.getPoint(P,k),g.getTangent(P,w),q.crossVectors(w,C).normalize(),z.crossVectors(w,q);const V=1-.974*P**1.67,A=1+.31*Math.exp(-((P-.386)**2)/.008),j=(.989-.043*h)*V*A;return k.addScaledVector(q,S(F*B)*j).addScaledVector(z,M(F*B)*j*.823).toArray()},!0))}de(a,n,m)}if(Ht(a,r,p=>[-7-21.7*p,8.31+4.8*p-.82*M(8*p),0],p=>2.2*(1-p)+.13,t?19:8,t?7:4),t>0){const p=[];for(let u=0;u<7;u++){const m=u/8,h=-7-21.7*m,x=8.31+4.8*m-.82*M(8*m);p.push(new Ln(.73,3.5-m*1.18,5).rotateZ(.64).translate(h,x+1.52,0))}de(a,r,p),pe(a,X(8140834,.424),t===2?62:19,()=>{const u=.23+.55*c(),m=(c()-.5)*3.3;return[...f(u,m),.19+c()*.22,.151,.248]},5)}}const lt=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function sr(e,s,t,o,n,r){const a=[3,7,14][t],c=[9,18,32][t],i=[];for(let l=0;l<2;l++){let b=function(C,P=1,F=!1){const V=u.length/3,A=l*3+C/a,j=A/6,R=Math.min(5,Math.floor(A)),W=A-R;for(let I=0;I<c;I++){const E=I*B/c,L=S(E),_=M(E),T=Yn(1-j,L,_,!0),G=ze(9*j,L*1.82,_*2.16),K=Z(n[R],n[R+1],W)-.692,J=j+.088*_+.021*G,re=Math.exp(-((J-.516)**2)/.0019)*D(.592-.55*_)+Math.exp(-((j-.219-.064*_)**2)/.0025)*D(.481+.55*_),ee=K*(.957+.111*G-.139*T-.114*re+.023*M(E*2+j*8.1))*P,ue=_+.14*M(7.8*j)+.037*G,be=ee*L-.118*ee*Math.exp(-25*ue*ue)*Math.max(0,L)+.117*ee*Math.max(0,-L)**5,me=ee*_*.958+.023*ee*L*Math.sin(j*7.2),ke=D((.382-L+.43*G)*.59+.318*T+.121*D(G+.24));u.push(0,be+Z(lt[R],lt[R+1],W),0),x.push(.67+.12*ke,.63-.073*ke,.556-.174*ke),y.push(j,L*P,_*P,F?1:0),h.push(j,I/c);const ge=P*P*(.34*G+.147*S(4.7*E+3.13*j)+.33*T),Re=F?(l?-1:1)*(1-P)*(.172+.352*ze(L*3*P,_*3*P,P*2.2)):0;p.push([R,W,me,C===0||C===a*3?ge+Re:0])}return V},v=function(C,P){for(let F=0;F<c;F++){const V=(F+1)%c;m.push(C+F,C+V,P+F,P+F,C+V,P+V)}},w=function(C,P){let F=b(C,1,!0);const V=t===2?6:3;for(let A=1;A<=V;A++){const j=b(C,1-A/V,!0);P?v(j,F):v(F,j),F=j}};const d=De(e,s,l);if(!d)continue;const p=[],u=[],m=[],h=[],x=[],y=[];let g=b(0);for(let C=1;C<=a*3;C++){const P=b(C);v(g,P),g=P}w(l?a*3:0,!l);const q=m.length;w(l?0:a*3,!!l);const z=ft(Ke(u,m,h,x),y);!s.removed.length&&!s.parentUid&&z.setDrawRange(0,q);const k=U(d,z,o);k.name="柠檬虾肉",i.push({geo:z,samples:p,last:g})}let f=-1;return(l,d)=>{if(f!==l){f=l;for(const{geo:p,samples:u}of i){const m=p.attributes.position;for(let h=0;h<u.length;h++){const[x,y,b,v]=u[h],g=d[x],w=-g.rotation.y,q=.112+l*.179+x*.013,z=w+Z(x===0?0:(.013-q)*.5,x===5?0:q*.5,y);m.setX(h,g.position.x+r[x]*y*S(w)-b*M(z)+v*S(z)),m.setZ(h,g.position.z+r[x]*y*M(w)+b*S(z)+v*M(z))}m.needsUpdate=!0,p.computeVertexNormals(),p.computeBoundingSphere(),p.computeBoundingBox()}if(i.length===2){const p=i[0].geo.attributes.normal,u=i[1].geo.attributes.normal,m=oe(),h=oe();for(let x=0;x<c;x++){const y=x+i[0].last;m.fromBufferAttribute(p,y).add(h.fromBufferAttribute(u,x)).normalize(),p.setXYZ(y,m.x,m.y,m.z),u.setXYZ(x,m.x,m.y,m.z)}}}}}function rr(e,s,t,o,n,r){const a=[];s.traverse(p=>{if(!p.geometry)return;const u=p.geometry.attributes.position;for(let m=0;m<u.count;m++)a.push(u.getX(m)*Math.tan(t),u.getY(m)+s.position.y,u.getZ(m))});function c(p){const u=S(p),m=M(p);let h=1/0;for(let x=0;x<a.length;x+=3)h=Math.min(h,a[x]+a[x+1]*u-a[x+2]*m);return h}const i=c(0),f=e.position.y,l=o*(1.182+.103*M(.27+n*2.51+.77*o));let d=0;return p=>{if(p===d)return;d=p;const u=l*p;e.rotation.x=u,e.position.y=f+Math.max(r*.171*p,i-c(u))}}function ar(e,s,t,o,n,r,a){const c=[],i=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],f=[],l=[14.5,13.15,12.98,11.1,10.23,9];for(let u=0;u<6;u++){const m=H(e);m.name="腹节 "+(u+1),f.push(m);const h=l[u],x=v=>Z(i[u],i[u+1],v)+.68*M(N*v),y=i[u];if(m.rotation.z=Math.atan2(lt[u+1]-lt[u],h),s.parentUid)continue;const b=[];for(const v of[-1,1]){let z=function(C,P){const F=.63*Math.pow(1-P,1.38),V=M(N*C)*(.52+.48*F),A=v*(.043+.079*S(N*C)+2.568*P+.039*M(u*2.71+4.7*C)+.021*V*M(12.4*C+5.71*u)),j=1.537*P-1.738*M(P*N)+.658*M(P*4.61+u*1.827)+.57*F*S(C*N*2.265-.51*u),R=x(C)+.48*M(C*N)+.161*S(7*A+4.3*C)-.559*Math.max(0,1-C*6)**2+.247*V;return[Z(-2.38-.79*F,h+2.363+.51*F,C)+j,R*S(A),R*M(A)*.928]};const g=H(m,0,-.42*y,0),w=H(g,0,.42*y,0),q=[],k=$([5,10,21][t],[6,11,19][t],(C,P)=>{const F=new Y(8359550),V=D(1-Math.abs(C-.751-.111*M(6.2*P+.66*u))*5.129);return F.lerp(new Y(2375493),V*.97),F.lerp(new Y(16446685),D((P-.42)*1.56)+.18*M(11*C)),F.multiplyScalar(.943+.123*M(11*C+3.14*P+u)),q.push(...F.toArray()),z(C,P)},v>0);if(t===2&&(k.userData.motionGrid=[[21,19,v>0]]),k.setAttribute("color",new fe(q,3)),U(w,fo(k,1),o),t){const C=[];for(let P=0;P<=12;P++)C.push(z(.995,P/12));Ce(w,n,C,.168,13,4),U(w,$(7,4,(P,F)=>{const V=(F-.5)*N;return[1.5+h*.78*P,-.52*y-3.6*M(N*P)+M(V)*1.2,v*(.54*y+2.4*M(N*P)+.85*S(V))]},v>0),r)}b.push(rr(g,w,m.rotation.z,v,u,y))}c.push(b)}if(!s.parentUid){const u=H(f.at(-1),l.at(-1)-1,0,0);for(let m=-2;m<=2;m++){const h=H(u);h.rotation.y=m*.351+.031*M(s.seed+m*2.371),h.rotation.x=m*.084,h.position.y=.101-.998*Math.abs(m),h.position.z=m*.541;const x=[],y=$(t?12:6,t?8:4,(b,v)=>{const g=v*2-1,w=new Y(12162421);return w.lerp(new Y(6325387),D(b*1.26)),w.lerp(new Y(6964016),D((b-.81)*4.36)),x.push(...w.toArray()),[b*(20.1-1.73*Math.abs(m))-1.61*g*g+.31*S(8*g+2.67*m)*b,1.49*S(b*4.47)+1.14*Math.abs(g)+.25*M(g*9)-1.84*b,4.31*g*M(N*b)**.36]},!0);y.setAttribute("color",new fe(x,3)),U(h,fo(y,2),o),t>0&&Ce(h,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const d=sr(e,s,t,a,i,l);function p(u){const m=D((u.heat[0]+u.heat[1])*.5);let h=-27,x=-11,y=-.02;const b=u.step>0?1:u.progress;for(let v=0;v<6;v++){const g=f[v];g.position.set(h,lt[v],x),g.rotation.y=-y,h+=l[v]*S(y),x+=l[v]*M(y),y+=.112+m*.179+v*.013;const w=u.removed.includes(v<3?0:1)?1:D(b*6-v);if(c[v])for(const q of c[v])q(w)}d(m,f)}return p({step:0,progress:0,removed:[],heat:[0,0]}),p}function cr(e,s,t){const o=H(e);o.name="挤过的鲜柠角";const n=X(16777215,.303,0,{vertexColors:!0,side:ne}),r=X(16777215,.433,0,{vertexColors:!0,side:ne}),a=new Y(16773040),c=new Y(15903507),i=new Y(16243292),f=new Y(16566330),l=(y,b)=>{const v=Math.PI*(y-.5),g=17.01*M(v)+.92*(1-b*b)*S(v),w=(15.33+.937*M(v*3.47+.413))*S(v),q=.73*M(v*3)+b*(.147*S(v)+.481*w),z=15.839-.411*y-w*(1-.167*b*b)+.814*(1-S(v));return[g,z,q]},d=y=>{const b=Math.PI*(y-.5);return[17.01*M(b),16.653-.411*y+S(b)*(-.927+.704*M(3.44*b)+.091*M(21*y)),.73*M(b*3)+.46*S(b)]},p=(y,b,v,g)=>{const w=[],q=$(y,b,(z,k)=>{const[C,P]=v(z,k);return w.push(...P.toArray()),C});return t===2&&(q.userData.motionGrid=[[y,b,!1]]),q.setAttribute("color",new fe(w,3)),U(o,q,g)},u=[11,24,48][t];p(u,t?9:5,(y,b)=>{const v=l(y,b*2-1),g=c.clone().multiplyScalar(.821+.264*b+.123*M(y*14.5));return[v,g]},r);for(const y of[-1,1])p(u,t===2?23:t?14:6,(b,v)=>{const g=l(b,y),q=d(b).map((V,A)=>Z(V,g[A],v)),z=Math.atan2(q[0]+1,Math.max(.031,16.4-q[1])),k=D(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(V=>Math.abs(V-z)))*30),C=ze(1.83*q[0],.81*q[1],1.76*q[2]),P=D((v-.789+.063*C)*14),F=i.clone().lerp(f,.46+.25*C);return F.lerp(a,Math.max(.643*k,P,D((.116-v)*16))),F.lerp(c,D((v-.934)*24)),q[2]+=y*(.294+.117*C-.21*k)*M(v*N)*M(b*N),[q,F.multiplyScalar(.956+.116*C)]},n);if(t){const y=ce(s.seed+1918),b=X(16768370,.246);pe(o,b,t===2?97:24,v=>{const g=.162+.683*y(),w=.112+.631*y(),q=v%2?-1:1,z=l(g,q),k=d(g),[C,P,F]=k.map((A,j)=>Z(A,z[j],w)),V=.362+.16*y();return[C,P,F+q*.16,V,.51+.472*y(),V*.867,-.38*q,.31*y(),Math.atan2(C,16.44-P)]},4)}o.updateWorldMatrix(!0,!0);const h=-new ut().setFromObject(o,!0).min.y*1e3,x=pe(e,ae("dew"),9,y=>[y*3-13,0,S(y*6)*7,1.17,2.14,.86],6,6);return y=>{const b=y.step===1?y.progress:0,v=M(b*N);o.position.set(47-43*v,h+v*54,-22+18*v),o.rotation.z=-.37*v,o.rotation.y=.34,o.scale.z=y.step>=2?.681:1-.319*D((b-.168)*2.77)-.15*v,x.visible=b>.23&&b<.84,x.position.y=24+17*D(1-(b-.24)*1.68)}}function ir(e,s=2){const{body:t,base:o,updates:n,finish:r,rest:a}=Ee(e,"柠檬大虎虾",14),c=or(),i=se(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),f=se(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:ne}}),l={value:0},d=tr(l);e.parentUid||nr(t,e,s,c,i,f),n.push(ar(t,e,s,c,i,f,d)),e.parentUid||n.push(cr(o,e,s));const p=[];t.traverse(m=>{m.name==="柠檬虾肉"&&p.push(m.geometry)}),n.push(m=>{l.value=m.step===1?D((m.progress-.261)*1.973):m.step>1?1:0,!m.grilling&&(m.step>0||m.progress>0||m.heat[0]>=1&&m.heat[1]>=1)&&(t.rotation.x=0,t.position.y=a[0])});const u=r();return u.userData.biteEffect=()=>{for(const m of p)m.setDrawRange(0,1/0)},Ao(u,s,m=>m.name==="柠檬虾肉")}function lr(e){e.updateWorldMatrix(!0,!0);const s=e.matrixWorld.clone().invert(),t=new Se,o=new Se,n=new le,r=[];return e.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const c=a.geometry,i=c.attributes.position;t.multiplyMatrices(s,a.matrixWorld),o.copy(t).invert();const f=new Float32Array(i.count*3),l=a.name==="奶油与焦化芝士";for(let d=0;d<i.count;d++){n.fromBufferAttribute(i,d).applyMatrix4(t).multiplyScalar(1e3);const p=Math.max(0,n.y-1.68),u=Xn(p/24.17),m=l?ze(.104*n.x,.122*n.y,.119*n.z):0,h=n.x*(l?.44+.039*u+.078*m:.702+.053*u),x=n.z*(l?.566+.039*u+.084*m:.895+.033*u),y=Math.hypot(h/Zn,x/Kn),b=Math.max(0,y-.584),v=l?.239+.084*u:.361+.046*u,g=b>0?(.584+b/(1+b/v))/y:1,w=h*g,q=x*g,z=y*g,k=On(w,q),C=l?.687+.056*m-.488*z*z:.658-.454*z*z,P=k+.09+p*C;n.set(w,P,q).multiplyScalar(.001).applyMatrix4(o).toArray(f,3*d)}c.morphAttributes.position=[new ht(f,3)],c.morphTargetsRelative=!1,c.boundingBox=null,c.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const c of r)c.morphTargetInfluences[0]=a}}function fr(e,s,t,o,n){const r=e.worldToLocal(t.getWorldPosition(new le)),a=new ho,c=(o+.5)*Math.PI*2/3;e.add(a),a.position.set(r.x,0,r.z),a.rotation.y=c;for(const x of t.children.slice())a.attach(x);t.attach(a);const i=lr(a),f=new En(s,Math.min(1,n));Gn(f);const l=f.finish();l.name="玉米盅银匙",a.add(l);const d=a.position.clone(),p=a.quaternion.clone(),u=new Pt,m=new Vt(0,0,0,"YXZ"),h=Math.atan2(Math.sin(1.08-c),Math.cos(1.08-c));return(x,y,b,v)=>{const g=1-Nt(v/.206),w=Nt((v-.057)/.215),q=Nt((x-.201)/.297);Hn(l,[0,14.7*g+21.69*g**2,23.6*g],[-.529*g,0,.137*g]),l.visible=v>.005&&x<.827,i(w),a.position.copy(d),a.position.y+=.00173+.0162*w-.00497*y,m.set(-.362*w*(1-q)-.083*q,h*q,.034*q),a.quaternion.copy(p).multiply(u.setFromEuler(m))}}const{sqrt:ur,abs:pr,sign:mr}=Math,dr=B/3;function hr(e){const s=Array.from({length:3},()=>({surface:[],inside:[]})),t=[];for(let o=3;o>=0;o--){const n=o===3,r=[],a=ce(e+35411*o+1234),c=[26.54,28.17,30.14,32.33][o];for(let i=0;i<732;i++){const f=a()*B,l=c*ur(a()),d=l*M(f),p=l*S(f),u=.861+.245*a(),m=2.891*u;let h=!1;for(const w of r)if((d-w.x)**2+(p-w.z)**2<(m+w.dist)**2){h=!0;break}if(h)continue;const x=n?23.29+(a()-.5)*2.834+.32*(1-l/c):6.103+o*5.914+(a()-.5)*1.07,y=(f+.074*M(.337*l+1.93*M(f))+.061*M(x*.41-f)+B)%B,b=Math.min(2,Math.floor(y/dr)),v=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,g={x:d,y:x,z:p,dist:m,scale:u,pitch:v,yaw:a()*B,spin:(a()-.53)*2.17,tone:a(),r:l,phase:a()*B};r.push(g),n?(s[b].surface.push(g),t.push(g)):s[b].inside.push(g)}}return{out:s,crowns:t}}const gr=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],xr=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],vr=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],br=e=>e*e*(3-2*e),Eo=(e,s,t)=>br(D((t-e)/(s-e))),Ho=e=>mr(e)*pr(e)**.836,yr=new Y(16226567),wr=new Y(16764726),Mr=new Y(16772261);function Xo(e,s,t,o,n){const r=o===2&&n?15:o?8:5,a=r===15?gr:r===8?xr:vr,c=[],i=[],f=[],l=[],d=oe(),p=new Pt,u=new Vt,m=new Y,h=new Y,x=[];for(const v of t){const{x:g,y:w,z:q,scale:z,phase:k,tone:C,yaw:P,pitch:F,spin:V}=v,A=z*(3.576+.184*M(k)),j=z*(4.162+.371*S(k)),R=z*(2.716+.24*M(k*2));p.setFromEuler(u.set(F,P,V,"YXZ"));const W=c.length/3;let I=1/0,E=0;const L=.217*S(k*.7);x.push([W,p.clone()]);for(let _=0;_<a.length;_++){const[T,G]=a[_],K=Eo(.22,1,T);for(let J=0;J<r;J++){const re=J*B/r,ee=Ho(S(re)),ue=Ho(M(re)),be=G*(1+.037*M(3*re+k)+.061*ue*T),me=D(1-(1.13*ue-.241*T+.174*L)**2-(T+.391)**2)*Math.max(0,ee),ke=1-Eo(-.915,-.323,T),ge=be*ue,Re=T+.089*ge+.047*be*ee+.067*K*ge*ge+.033*ke*be*M(re*3+k);d.set((ge+L*T+.067*ge*ge)*A,Re*j,(ee*be*(1-.187*me)+.097*T*T+.059*ge*ue)*R),d.applyQuaternion(p),c.push(g+d.x,w+d.y,q+d.z),I=Math.min(I,w+d.y),E=Math.max(E,Math.hypot(g+d.x,q+d.z)-(30.51+.25*(w+d.y)));const He=D(.073+.704*C+.21*K+.055*ge);if(h.copy(yr).lerp(wr,He),m.copy(h).lerp(Mr,.603*ke+.413*me),m.multiplyScalar(.962+.079*T+.079*ge),i.push(m.r,m.g,m.b),f.push(ge,T,ee*be,-Math.max(ke,me)),_===a.length-1)continue;const Fe=W+_*r+J,Ve=W+_*r+(J+1)%r;l.push(Fe,Ve,Fe+r,Ve,Ve+r,Fe+r)}}if(I<1.686||E>0){const _=E*1.026/Math.max(v.r,.01),T=Math.max(0,1.686-I);for(let G=W*3;G<c.length;G+=3)c[G]-=g*_,c[G+1]+=T,c[G+2]-=q*_}}if(!c.length)return;const y=Ke(c,l,null,i),b=y.attributes.normal;for(const[v,g]of x)for(const w of[0,1]){d.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(g);const q=v+w*(a.length-1)*r;for(let z=0;z<r;z++)b.setXYZ(q+z,d.x,d.y,d.z)}y.setAttribute("cob",new fe(f,4)),U(e,y,s).name=n?"sweetcorn":"cornHeart"}const qr=`
    float endosperm=max(0.,-maize.w);
    float crown=smoothstep(.11,.93,maize.y);
    float cut=max(0.,maize.w);
    float pearl=smoothstep(.34,.883,endosperm+.134*scatter);
    float dim=(1.-smoothstep(16.,24.,mm.y))*(1.-cut);
    float wet=smoothstep(.27,.79,.422*a.r+.437*b.r+.286*a.g);
    float drySpot=crown*smoothstep(1.087,1.37,roast+.388*scatter+.147*grain);
    diffuseColor.rgb*=1.05+.274*scatter+.134*grain-.149*dim;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.994,.737,.327),.781*pearl);
    vec3 section=maize.xyz*vec3(.91-.226*maize.y,.929,.952-.203*maize.y);
    float layer=length(section)+.079*scatter+.093*grain;
    vec3 starch=mix(vec3(.981,.683,.248),vec3(.981,.538,.054),smoothstep(.511,.917,layer));
    float germ=length((maize.xyz-vec3(.02,-.371,.278))*vec3(1.72,1.57,1.68));
    starch=mix(starch,vec3(.991,.866,.516),1.-smoothstep(.34,.767,germ+.116*scatter));
    starch*=1.-.149*smoothstep(.798,1.,layer);
    diffuseColor.rgb=mix(diffuseColor.rgb,starch*(.967+.366*grain+.41*scatter),cut);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.377,.094,.006),.787*drySpot);
    diffuseColor.rgb*=1.-.76*burnt;
    film=(.469+.597*wet+.134*crown)*(.29+.71*heat)*(1.-.708*cut)*(1.-.711*drySpot);
    width=.442-.229*film+.082*pearl+.053*cut+.051*grain;
    relief=(.048*scatter+.027*grain-.079*pearl)*(1.-cut*.52);
`,zr=`
    float dome=maize.x;
    float top=maize.y;
    float cut=max(0.,maize.w);
    float shell=top*(1.-cut);
    float pool=smoothstep(.396,.777,.547*a.r+.46*b.r+.205*fine.g);
    float heatSpot=smoothstep(.173,.852,.98*dome+.759*scatter+.331*grain+.167*maize.z);
    float lace=smoothstep(.48,.774,a.r*.727+b.g*.331+fine.b*.091-.084);
    float curd=smoothstep(.21,.61,.736*b.r+.163*a.b+.127*a.r);
    float hue=smoothstep(.432,.996,roast+.498*scatter);
    float browning=(.371*heatSpot+.274*lace+.599*dome+.179*maize.z+.427*scatter+.316*grain)*hue;
    float edge=smoothstep(.242,.745,browning);
    float blister=smoothstep(.629,1.09,browning+.289*grain);
    float scorch=smoothstep(.818,1.37,browning+.28*burnt+.057*scatter);
    vec3 milk=mix(vec3(.917,.505,.099),vec3(.968,.746,.434),curd);
    vec3 golden=mix(vec3(.903,.482,.064),vec3(.799,.276,.017),edge);
    vec3 amber=mix(golden,vec3(.514,.104,.009),blister);
    amber=mix(amber,vec3(.164,.032,.003),.934*scorch);
    vec3 interior=mix(vec3(.788,.441,.091),vec3(.996,.795,.391),.174+.719*pool+.366*grain);
    vec3 hot=mix(milk,amber,clamp(.213*pool+.897*edge+.187*lace+.269*heatSpot,.0,1.));
    hot=mix(hot,vec3(.088,.016,.002),burnt*(.449+.417*heatSpot));
    vec3 topping=mix(vec3(.962,.829,.518),hot,smoothstep(.19,.814,roast));
    diffuseColor.rgb=mix(interior,topping,shell);
    diffuseColor.rgb*=.888+.349*scatter+.247*grain;
    film=heat*(.583+.418*pool+.321*lace+.158*edge)*(1.-.679*scorch)*(.26+.743*shell);
    width=.467-.253*film+.071*cut+.068*grain;
    relief=(.103*scatter+.034*grain-.035*edge+.057*lace)*(.35+.65*shell);
`,kr=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,Sr={kernel:qr,blanket:zr,foil:kr};function uo(e,s){const t=e==="foil",o=X(t?14868186:16777215,t?.296:.415,t?.764:0,{vertexColors:e==="kernel",side:t?ne:qo});return e==="blanket"&&(o.polygonOffset=!0,o.polygonOffsetUnits=4),o.customProgramCacheKey=()=>"isle38-gratin-"+e,o.onBeforeCompile=n=>{n.uniforms.pantry={value:ot()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
`;n.vertexShader=r+`attribute vec4 cob;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mm=position;maize=cob;`),n.fragmentShader=r+`uniform sampler2D pantry; uniform float cobHeat;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float film=0.,width=.39,relief=0.;
     {
       vec2 uvField=mix(mm.xz+vec2(.487,-.452)*mm.y,mm.xy,max(0.,maize.w));
       ${e==="blanket"?`
         vec2 pastry=mm.xz+vec2(.171,-.129)*mm.y;
         vec2 seam=vec2(maize.w<-1.5?-maize.w:length(mm.xz),mm.y);
         uvField=maize.w<-.5?seam:maize.w>.5?mm.xy:pastry;`:""}
       vec3 a=texture2D(pantry,.0119*uvField).rgb;
       vec3 b=texture2D(pantry,mat2(.037,.021,-.021,.037)*uvField+.061*a.rg).rgb;
       vec3 fine=texture2D(pantry,.087*(uvField+.331*b.gr)).rgb;
       float scatter=.631*(a.r-.49)+.419*(b.r-.49)+.18*(b.g-.52);
       float grain=.528*(b.g-.488)+.363*(fine.r-.504)+.237*(fine.g-.52);
       float roast=cobHeat;
       float heat=smoothstep(.081,.821,roast);
       float burnt=smoothstep(1.21,1.93,roast+scatter*.571);
       ${Sr[e]}
     }
   `).replace("#include <normal_fragment_maps>",`
     roughnessFactor=clamp(width,.178,.669);
     vec3 ex=dFdx(-vViewPosition)*1000.,ey=dFdy(-vViewPosition)*1000.;
     vec3 u0=cross(ey,normal),v0=cross(normal,ex);
     float scaleD=dot(ex,u0);
     vec3 deltaN=(dFdx(relief)*u0+dFdy(relief)*v0)*sign(scaleD)/max(1.e-7,abs(scaleD));
     normal=normalize(normal-deltaN*inversesqrt(1.+8.7*dot(deltaN,deltaN)));
     #include <normal_fragment_maps>
   `).replace("#include <opaque_fragment>",`
     #ifdef ISLE_DINING
       vec3 glint=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
       ${t?`
         // Foil catches the broad white porcelain, interrupted by the
         // dark rim and the window. Retain the fold normals, even in motion.
         float plate=1.-smoothstep(-.26,.36,glint.y);
         float bank=smoothstep(.061,.416,glint.x)*(1.-smoothstep(.27,.631,abs(glint.y-.281)));
         float post=1.-smoothstep(.037,.138,abs(glint.z+.416+.196*glint.y));
         vec3 room=mix(vec3(.891,.935,.981),vec3(.998,.764,.556),tableHours.y);
         vec3 day=mix(room,vec3(.273,.338,.473),tableHours.z);
         outgoingLight+=day*bank*.614*(1.-.816*post)+vec3(.316,.301,.274)*plate*(1.-.523*tableHours.z);
       `:""}
       outgoingLight+=buffetFilm(glint,.684*roughnessFactor)*film*${t?".633":".332"};
     #endif
     #include <opaque_fragment>
   `)},o}const{sqrt:yn,max:Jt}=Math,kt=B/3,wn=e=>e*e*(3-2*e),tt=(e,s,t)=>wn(D((t-e)/(s-e)));function Cr(e,s,t,o){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][t],a=t?[36,44][t-1]:11,c=s.seed%71,i=$(r,n.length-1,(p,u,m,h)=>{const[x,y]=n[h],b=m===r?0:p*B;if(!x)return[0,y,0];const v=tt(.639,4.17,y)*(1-tt(25.11,26.81,y)),g=tt(24.073,27.13,y),w=b+.038*M(b*3+c)+.019*M(9*b-.6)+.0037*S(b*14+.319*y),q=ze(.751*x*M(b),.419*y,.731*x*S(b)),z=S(a*w+.012*y+.18*M(3*b+.17*y)),k=x+v*(.713*z+.118*S(2*a*w)+.365*q)+.114*g*q,C=y+.022*S(4*b+c)+.071*v*q+g*(.119*S(b*6)+.244*q);return[k*M(b),C,k*S(b)]}),f=i.attributes.normal,l=new le,d=new le;for(let p=0;p<n.length;p++){const u=(r+1)*p;if(!p||p===n.length-1)for(let m=u;m<=u+r;m++)f.setXYZ(m,0,p?1:-1,0);else{l.fromBufferAttribute(f,u).add(d.fromBufferAttribute(f,u+r)).normalize();for(const m of[u,u+r])f.setXYZ(m,l.x,l.y,l.z)}}i.setAttribute("cob",new ht(new Float32Array(4*f.count),4)),U(e,i,uo("foil",o)).name="压褶铝箔盅"}function Dr(e,s){const t=ce(e+1732),o=t()*99,n=[];for(const a of s)if(a.r<30.8&&t()<.381){const c=1.617+4.393*t(),i=.429+.864*t();n.push({x:a.x+t()*3-1.5,z:a.z+t()*3-1.5,spread:1/(c*c),burn:i})}function r(a,c){const i=yn(a*a+c*c),f=ze(a*.083,c*.083,o),l=ze(.193*a,.193*c,o+19),d=ze(.41*a,.41*c,o+11);let p=0,u=0,m=0;for(const y of n){const b=((a-y.x)**2+(c-y.z)**2)*y.spread;if(b>=1.67)continue;const v=(1-b/1.67)**1.518;p=Jt(p,v),u=Jt(u,v*y.burn)}for(const y of s){const b=(a-y.x)**2+(c-y.z)**2;b<29.1&&(m=Jt(m,(1-b/29.1)**2*y.scale))}const h=tt(18.82,36.727,i+6.57*f+3.21*l);return[26.593+2.126*f+1.021*l+.424*d+m*1.358+2.019*p-h*(3.275+1.17*l),D(.941*u+.194*m+.153*l+.088*f),h]}return r}function Fr(e,s,t,o,n,r){const a=[9,19,42][o],c=[6,12,28][o],i=[2,5,11][o],f=[],l=[],d=[],p=[],u=[];function m(g,w,q){const z=kt*(t+g),k=(q-.5)*2.1,C=z+.061*M(w*8.83+1.71*M(z)+.536*k)+.054*M(6.47*q+2*z)+.024*S(z+.71*k+16.16*w),P=w*(28.731+7.54*q+.783*M(4.14*q)+.291*S(7*z+1.714*w+.718*q));let F=P*M(C),V=P*S(C);const[A,j,R]=n(F,V),W=1.718+.249*w;let I=W+(A-W)*q;if(r.length){const E=F,L=V;for(const _ of r){const T=(_+.5)*kt,G=E*M(T)+L*S(T),K=Math.abs(E*S(T)-L*M(T)),J=tt(-10.15,-.171,G*.866-K*.5);if(J<=0)continue;const re=ze(E*.211,L*.211,q*4.673),ee=J*(1-tt(19,29,P)),ue=(1.62+2.321*re-4.838*q)*ee;F+=ue*M(T),V+=ue*S(T),I-=J*q*q*(3.027+1.711*re+.91*S(2.1+.41*P))}}return[F,I,V,j,R]}function h(g,w,q,z,k){const C=f.length/3;u.push([g,w,z]);for(let P=0;P<=w;P++)for(let F=0;F<=g;F++){const[V,A,j,R,W]=q(F/g,P/w);if(f.push(V,A,j),p.push(R,k===1?1:k>=0?tt(.73,.985,P/w):0,W,k===1?0:k===2?-2-31*kt*F/g:-1),d.push(V*.02,j*.02),F===g||P===w)continue;const I=C+P*(g+1)+F,E=I+1,L=I+g+1,_=L+1;z?l.push(I,L,E,E,L,_):l.push(I,E,L,E,_,L)}}h(a,c,(g,w)=>m(g,w,1),!0,1),h(a,i,(g,w)=>m(g,1,w),!1,2),h(a,c,(g,w)=>m(g,w,0),!1,-1);const x=l.length;h(c,i,(g,w)=>m(0,g,w),!1,0),h(c,i,(g,w)=>m(1,g,w),!0,0);const y=Ke(f,l,d);y.setAttribute("cob",new fe(p,4)),o===2&&(y.userData.motionGrid=u),y.userData.count=x;const b=y.attributes.normal;for(let g=0;g<=c;g++)for(let w=0;w<=(g?1:a);w++){const q=g*(a+1)+(g?w*a:w),z=f[3*q],k=f[3*q+2],C=n(z-.471,k)[0]-n(z+.471,k)[0],P=n(z,k-.471)[0]-n(z,k+.471)[0],F=Math.hypot(C,.942,P);b.setXYZ(q,C/F,.942/F,P/F)}const v=U(e,y,s);return v.name="奶油与焦化芝士",v}function Pr(e,s,t,o){const n=[],r=ce(s.seed+1271*o+231),a=[9,19,31][t];for(let c=0;c<a;c++){const i=kt*(o+.081+.838*r()),f=3+27.22*yn(r()),l=B*r(),d=f*M(i),p=f*S(i),u=4.147+r()*4.614,m=r()*2.91-1.47,h=.68+.717*r(),x=26.19+.76*(1-f/31)+.037*c+1.13*r();n.push($(t===2?5:4,t?6:4,(y,b)=>{const v=y===0||y===1?0:1-.158*y,g=u*(2*y-1),w=h*v*M(B*b)+m*M(N*y);return[d+g*S(l)-w*M(l),x+.625*v*S(B*b)-1.776*(2*y-1)**2,p+g*M(l)+w*S(l)]},!0))}return de(e,X(16772530,.483),n)}function Vr(e,s,t){const o={value:s.heat[0]};s.parentUid||Cr(e,s,t,o);const{out:n,crowns:r}=hr(s.seed),a=Dr(s.seed,r),c=uo("kernel",o),i=uo("blanket",o),f=[],l=[],d=[];for(let p=0;p<3;p++){const u=De(e,s,p);if(!u)continue;const{surface:m,inside:h}=n[p];Xo(u,c,m,t,!0),t&&Xo(u,c,h,t,!1);const x=Fr(u,i,p,t,a,s.removed);d[p]=x,l.push(x.geometry),!s.parentUid&&!s.removed.length&&x.geometry.setDrawRange(0,x.geometry.userData.count);const y=s.heat[0]<.862&&Pr(u,s,t,p);f.push(b=>{const v=wn(D((b-.115)*1.461));x.scale.y=.823+.177*v,x.position.y=2.08*(1-x.scale.y),y&&(y.visible=b<.857,y.scale.set(1,1-.149*v,1),y.position.y=-3.78*v)})}return{apply(p){o.value=p.heat[0];for(const u of f)u(o.value)},split(){for(const p of l)p.setDrawRange(0,1/0)},contacts(p){const u=[],[m,h]=d[p].geometry.userData.motionGrid?.[0]||[19,12];for(const x of[-1,1]){const y=(p+x+3)%3;if(!d[y])continue;const b=x>0?m-1:1,v=w=>Math.round(h*w)*(m+1),g=x>0?[.327,.704]:[.244,.491,.821];for(const w of g)u.push({lifted:d[p],index:v(w)+b,stuck:d[y],other:v(w+.038)+m-b})}return u}}}function Mn(e,s=2){const t=H(e),o=[16,39,72][s];we(t,ae("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],o,0,0,0,8),ie(t,ae("rim"),41.08,.53,.41,o,0,0,9),s&&ie(t,ae("heavy"),32.81,.7,14.75,o,0,0,9);const n=he(t,ae("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)he(t,O(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return t}function jr(e,s=2){const{root:t,base:o}=Ze("芝士玉米盅"),n=Vr(o,e,s),r=[n.apply];if(!e.parentUid&&e.removed.length){const a=ce(e.seed+206);pe(o,X(16767362,.319),s?32:8,()=>{const c=B*a(),i=26*a();return[M(c)*i,1.674,S(c)*i,.9+a()*2.9,.3,.6+a()*1.83,0,a()*N]},6)}if(!e.step){const a=H(o,0,24.89,-39),c=Mn(a,s);c.position.z=39,r.push(i=>{const f=i.progress;a.rotation.x=-1.52*f,a.position.y=24.89+4.3*f,a.position.z=-39-8*f})}return t.userData.biteEffect=()=>n.split(),s&&!e.parentUid&&(t.userData.supportBite=(a,c)=>{const i=fr(t,e,a,c,s),f=Ar(e,a,c,n.contacts(c)),l=(d,p,u,m=.481)=>{i(d,p,u,m),f?.(d)};return l.lead=.136,l}),s===2&&(t.userData.reviewCut=a=>dt(t,c=>!!c.geometry.attributes.cob,a,()=>({cob:c},i)=>{c.buf[i*4+3]=1})),t.userData.update=(a,c=0)=>{if(+a.id==80)for(const i of r)i(a,c)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function Ar(e,s,t,o){if(!o.length||(e.heat?.[0]||0)<.42)return;const n=ce(e.seed+3511*t),r=[],a=X(16771773,.302,0,{side:ne,emissive:4930846}),c=6,i=10;for(const{lifted:y,index:b,stuck:v,other:g}of o){const w=v.localToWorld(v.getVertexPosition(g,oe()));w.y-=.0027;const q=.044+n()*.024,z=66e-5+n()*68e-5,k=[];for(let C=0;C<2;C++){const P=U(s,$(i,c,()=>[0,0,0]),a);P.frustumCulled=!1,P.raycast=()=>{},k.push(P)}r.push({lifted:y,point:b,free:oe(),plate:w,rest:q,width:z,lines:k,phase:n()*N})}const f=oe(),l=oe(),d=oe(),p=oe(),u=oe(),m=oe(),h=oe(1,0,0),x=oe(0,1,0);return y=>{s.updateWorldMatrix(!0,!0);for(const b of r){b.lifted.getVertexPosition(b.point,b.free),s.worldToLocal(b.free.applyMatrix4(b.lifted.matrixWorld));const v=s.worldToLocal(m.copy(b.plate)),g=v.distanceTo(b.free),w=D((g-b.rest)/.031);f.subVectors(v,b.free).normalize(),l.crossVectors(f,Math.abs(f.y)>.93?h:x).normalize(),d.crossVectors(f,l).normalize();for(let q=0;q<2;q++){const z=b.lines[q];if(z.visible=y>.061&&w<.993,!z.visible)continue;const k=z.geometry.attributes.position,C=.41+.16*M(b.phase);for(let P=0;P<=i;P++){const F=P/i,V=(q?1-C:C)*F*(1-w);p.lerpVectors(q?v:b.free,q?b.free:v,V),p.y-=(.0014+.031*g)*M(V*N)+.009*w*F*F,p.z+=.00134*M(b.phase+V*N)*M(V*N);const A=b.width*(.314+.731*(1-F)**2)*Math.sqrt(.017/(.017+g))*(1-w*.93);for(let j=0;j<=c;j++){const R=j*B/c;u.copy(p).addScaledVector(l,A*M(R)).addScaledVector(d,A*S(R)),k.setXYZ(j*(i+1)+P,u.x,u.y,u.z)}}k.needsUpdate=!0,z.geometry.computeVertexNormals()}}}}const{max:_r,abs:ct,sin:et,cos:Mt}=Math,Rr=_t([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),Br=`
    vec3 pt=recipePoint.xyz;
    float x=qSkin.x,z=qSkin.z;
    float blade=1.-smoothstep(-1.,-.64,pt.z);
    float brow=smoothstep(.667,1.,abs(pt.y));
    float skin=max(1.-smoothstep(.052,.079,pt.x-.147*brow-.021*fleck),brow*(1.-smoothstep(.272,.317,pt.x)));
    float hat=1.-smoothstep(.09,.128,pt.x-.136*brow-.093*fleck);
    float shell=smoothstep(.7,.97,abs(pt.y)+.073*fleck);
    float heel=smoothstep(.885,.996,pt.x);
    float flange=(1.-smoothstep(.258,.445,pt.x))*smoothstep(.274,.936,abs(pt.y));
    // Lamellae are short and directional. They do not wind around the stem.
    float vane=z/(1.+.000663*pow(max(.0,-x-11.),2.));
    float fans=atan(z+2.96,max(12.5,-x-6.));
    flange=max(flange,.911*(1.-smoothstep(.326,.522,pt.x))*smoothstep(.391,.784,abs(pt.y)+.271*fleck));
    vec2 ribbon=vec2(.0092*x,.058*(vane+.739*qSkin.y+.272*qFieldV.r));
    vec3 strand=texture2D(qField,ribbon).rgb;
    vec3 gill=texture2D(qField,vec2(.0021*x,.891*fans+.073*pt.z+.014*qFieldV.g)).rgb;
    float fabric=clamp(.61*strand.r+.39*strand.g,.07,.93);
    float flutes=(gill.r-.492)*.66+(gill.g-.45)*.34;
    float feed=mix(fabric-.512,flutes,flange);
    vec2 loc=vec2(.549*x+.739*z,.663*x-.671*z);
    loc+=vec2(.251,.81)*sin(.157*loc.yx+vec2(.21,.751))+.417*(qFieldV.gr-.5);
    vec2 slots=loc*vec2(.0766,.08593)+vec2(.23,.697);
    vec2 edge=abs(fract(slots)-.5);
    float cutDistance=min(edge.x,edge.y);
    float joinR=1.-smoothstep(.016,.084,cutDistance);
    float lipR=1.-smoothstep(.063,.177,cutDistance);
    float fade=(.561+.437*smoothstep(.27,.91,qFieldV.r+.4*fabric-.2))*blade;
    fade*=smoothstep(.087,.427,pt.x)*(1.-.961*qCut)*(1.-.97*shell)*(1.-.84*heel);
    float score=joinR*fade;
    float tray=1.-smoothstep(glazeLevel*1.38-.224,glazeLevel*1.38-.013,.92*pt.x+.091*pt.y+.25*fleck);
    float syrup=tray*mix(.367,.943,blade);
    float damp=smoothstep(.47,.74,.48*qFieldV.r+.51*strand.g+.13*qDetail.g+.23*score);
    float tone=.224*fleck+.689*feed+.098*(muscle.r-.51);
    float sugar=smoothstep(.461,.762,qFieldV.r*.766+qDetail.r*.399+.098*shell+.127*heel+.121*score);
    float mark=clamp(ready*(sugar*.516+.019*brow+.132*shell+.278*heel+.147*score)+qShade*.69,.0,.993);
    // Dry, wet, caramelised. Keep the newly cut centre light even after
    // the surface has darkened. The denser cap skin is chestnut coloured.
    vec3 ivory=vec3(.898,.774,.567)*(1.+.975*tone);
    vec3 fresh=mix(ivory,vec3(.362,.171,.056),skin);
    vec3 amber=mix(vec3(.839,.553,.262),vec3(.824,.361,.065),syrup);
    amber=mix(amber,vec3(.342,.103,.014),skin*.943+flange*.16);
    amber*=1.+1.65*tone;
    vec3 caramel=mix(amber,vec3(.087,.017,.001),mark*.971);
    vec3 outside=mix(fresh,mix(vec3(.659,.296,.051),caramel,ready),.197*syrup+ready*(1.-.197*syrup));
    outside*=1.-.253*score-.421*skin-.315*flange+.103*qNoise;
    outside+=vec3(.146,.096,.053)*(lipR-joinR)*fade*ready;
    float stalk=smoothstep(.244,.426,pt.x);
    outside=mix(outside,outside*vec3(1.02,1.47,1.61),stalk*shell*.476);
    outside*=1.+.214*(qFieldV.r-.506)+.087*strand.g;
    outside=mix(outside,vec3(.283,.126,.033)*(1.+.927*flutes),flange*.693);
    outside*=1.-.433*smoothstep(.385,.631,feed+.433)*flange;
    outside=mix(outside,vec3(.176,.059,.009)*(.56+.86*qFieldV.r+.41*fleck),hat*(.27+.538*ready));
    float lacquer=.22+.936*fabric+.22*score;
    outside*=1.+.198*(lacquer-.66)-.561*score;
    outside=mix(outside,vec3(.045,.009,.002),max(excess,smoothstep(.764,.978,mark)*.871));
    float rim=smoothstep(.712,.988,max(abs(pt.z),abs(pt.y))+.147*fleck);
    float tissue=smoothstep(.15,.883,(qHeat.x+qHeat.y)*.59);
    vec3 pulp=ivory*mix(vec3(1.),vec3(.968,.902,.744),tissue);
    diffuseColor.rgb=mix(outside,mix(pulp,outside,max(skin,rim*.859)),qCut);
    smoothOil=( .14+1.12*syrup)*(.41+.614*damp+.142*score)*(1.-.727*mark)*(1.-.94*qCut);
    sheenWidth=.537-.297*smoothOil-.096*syrup+.063*qNoise+.097*mark;
    relief=(feed*(.141+.198*flange)+.025*fleck-.326*score-.149*lipR*fade-.052*mark)*(1.-qCut*.589);
`;function Lr(e,s=2){const{body:t,finish:o,updates:n}=Ee(e,"照烧杏鲍菇",6.13),r=e.seed%461,a=r*.271,c={value:0},i=Bt("eringi",{grate:.616,grain:.117},Br,c),f=new Y(15785402),l=new Y(7819577),d=new Y,p=s===2?54:s===1?18:8;for(let u=0;u<2;u++){let y=function(v,g,w,q){return h.push(v,g,w,ct(q)===3&&ct(.531-v)<.001?1:0),d.copy(f).lerp(l,_r(1-te(.039,.118,v),te(.792,1,ct(g))*(1-te(.269,.329,v)))).toArray()};const m=De(t,e,u);if(!m)continue;const h=[],b=At(m,i,u?.531:0,u?1:.531,(v,g,w)=>{const[q,z,k]=Rr(v),C=ct(g),P=te(.789,1,C),F=te(.921,1,v),V=1-te(0,.116,v),A=.81*(1-w*w);let j=k+g*(z+P*A)+.597*et(v*7.7+a)+.511*g*Mt(v*16.7+.514*a),R=q+(2.48*F-1.73*V)*g-.89*F*g*g+.813*g*et(6.315*v+a);const W=vt(r,R,j);R+=W*(.061+.25*F)+A*(F-V),j+=W*(.06+.245*P);const I=(1-te(.275,.322,v))*te(.091,.271,v),E=P*I*(.55+.38*et(j*.278+R*.531+a)),L=.549*R+.739*j,_=.663*R-.671*j,T=ue=>ct(ue-Math.floor(ue)-.5),G=Math.min(T((L+.251*et(.157*_+.21))*.0766+.23),T((_+.81*et(.157*L+.751))*.08593+.697)),K=te(.114,.413,v)*(1-te(.84,1,C))*(1-te(.868,1,v))*(1-te(0,.211,G))*(1-te(-1,-.51,w)),J=1.13*(1-g*g)*(.83+.19*Mt(16.7*v+g)),re=4.97+.344*Mt(v*7.5+1.9*g+a)+.093*W+J+.049*Mt(j*2.4+g+R*.066)-K*1.104,ee=-1.81*E+.269*et(v*12.4+a)+.84*P*et(7.51*v+g)-.878*F-.79*V+w*(re-1.616*P-1.13*F-1.781*V-.83*I*C**4);return[R,ee,j]},y,p,[6,13,29][s],[2,5,8][s],!0);b.name=u?"象牙色菌柄":"褐色菌盖",ft(b.geometry,h)}return n.push(u=>{c.value=u.step?1:D(u.progress);const m=D((u.heat[0]+u.heat[1])*.5);t.scale.set(1-.054*m,1-.044*m,1-.091*m),t.position.y*=t.scale.y}),Ao(o(),s)}const{max:St,min:Ir,abs:Tr,sqrt:Nr}=Math,Wr=`
    float u=recipePoint.x;
    vec2 polar=recipePoint.yz;
    float edge=length(polar);
    float bract=smoothstep(1.121,1.316,edge);
    float rim=smoothstep(.773,.977,edge);
    float bud=smoothstep(.67,.946,u);
    float across=.894*polar.y+.613*polar.x+.027*polar.y*polar.x;
    vec3 stripe=texture2D(qField,vec2(.258*u+.012*qFieldV.g,.298*across+.014*muscle.r)).rgb;
    vec3 coat=texture2D(qField,qSkin.xy*vec2(.0087,.031)+polar.yx*.046+.061*(qFieldV.rg-.491)).rgb;
    float along=.572*(stripe.r-.5)+.279*(stripe.g-.5);
    float dry=.692*(coat.r-.5)+.869*(qFieldV.r-.486)+.247*fleck;
    float sap=.74*along+.554*fleck+.397*dry;
    float contactBurn=clamp(qShade*(1.19+smoothstep(-.12,.117,dry))+.511*bloom,0.,1.);
    float exposed=smoothstep(.212,.896,abs(polar.x));
    float toast=ready*smoothstep(.163,.431,dry+.092*exposed+.026*bract+.239*contactBurn);
    float dark=max(contactBurn,toast);
    float peel=.237+.763*smoothstep(.019,.462,u);
    vec3 verdant=baseColour*mix(vec3(.969,.986,.671),vec3(.566,.679,.37),peel);
    verdant=mix(verdant,baseColour*vec3(.947,.964,.816),bract);
    vec3 stem=mix(baseColour,verdant,ready);
    stem*=max(.24,1.+1.41*sap+.51*dry);
    stem*=1.-.401*bud-.113*bract;
    stem+=bract*vec3(.004,.002,.001);
    vec3 caramel=mix(vec3(.257,.078,.007),vec3(.031,.005,.001),smoothstep(.446,.863,dark+.18*fleck));
    vec3 cooked=mix(stem,caramel,clamp(dark+.07*bud*ready,.0,1.));
    cooked=mix(cooked,vec3(.018,.004,.002),.926*excess);
    vec3 centre=mix(vec3(.662,.797,.207),vec3(.304,.436,.047),rim);
    centre*=.941+.197*stripe.r+.272*along+.392*fleck;
    centre*=1.-.232*ready-.374*bud;
    diffuseColor.rgb=mix(cooked,mix(centre,cooked,.62*bract+.354*rim),qCut);
    float moist=smoothstep(.366,.761,.546*qFieldV.r+.329*stripe.g+.269*coat.r-.22*abs(fleck));
    smoothOil=(.294+.93*moist)*(.236+.864*ready)*(1.-.784*dark)*(1.-.89*qCut);
    sheenWidth=.537-.327*smoothOil+.087*qNoise+.036*bract-.043*bud;
    relief=(.161*along+.059*fleck+.064*dry-.059*toast-.037*dark)*(1.-.66*qCut);
`;function qn(e,s=2,t=!1){const o=H(e),n=X(16244911,.61,0,{side:ne}),r=t?B*.77:B,a=[16,32,48][s];function c(f,l,d=0){const p=f*r+.18,u=S(p),m=M(p);return[l,(7.41+d)*u,(7.41+d)*m+12.4*D(m*2.21,-1,1)]}U(o,$(a,4,(f,l)=>c(f,l*17.33-8.665)),n);for(const f of[-1,1])U(o,$(a,1,(l,d)=>c(l,f*6.93+d*.79,.082)),X(12621131,.36,.38,{side:ne}));const i=he(o,X(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return i.rotation.z=.03,i.userData.handle="peel",o}function Go(e,s,t){const o=e.attributes.normal,n=new le,r=new le;for(let a=1;a<s;a++){const c=t*(s+1)+a;n.fromBufferAttribute(o,a).add(r.fromBufferAttribute(o,c)).normalize();for(const i of[a,c])o.setXYZ(i,n.x,n.y,n.z)}for(let a=0;a<=t;a++){const c=a*(s+1);o.setXYZ(c,-1,0,0),o.setXYZ(c+s,1,0,0)}}function Ur(e,s,t,o,n){const r=ce(s.seed+131*t+6237),a=[117.33,124.77,114.14][t],c=t*2.038+r()*1.63,i=4.83+.34*S(c),f=r()*1.66;function l(V){const A=M(N*V);return[a*(V-.5),.47*A*M(4.63*V+c)+.319*A+.26*S(7.2*V+c),A*(1.03*M(6.23*V+c)+.566*S(V*7.6+f))+.49*V*M(c)]}function d(V){const A=1-.183*V+.037*S(V*7.24+c)+.014*M(V*17.6+f),j=D((V-.784)/.216);return i*A*Nr(St(0,1-j**1.41))}const p=new Y(6329912),u=new Y(10929988),m=new Y(4747299),h=new Y(8405330),x=new Y,y=new Y,b=[],v=[],g=[14,26,49][o],w=[8,14,21][o],q=$(g,w,(V,A,j)=>{const R=St(0,(j-3)/(g-3)),W=j===0||j===g?0:j===1?.72:j===2?.988:1,[I,E,L]=l(R),_=A*B+.046*M(R*5.41+c),T=W*S(_),G=W*M(_),K=d(R)*(1+.032*S(3*_+c)+.022*M(5*_+4.5*R+f));return b.push(R,T,G,j<3?1:0),x.copy(u).lerp(p,D(.143+.89*R+.15*S(3*_+R*5.67+c))),x.lerp(m,D((R-.377)*1.59)).multiplyScalar(.979+.069*M(2*_+f)),j<2&&x.lerp(u,.34),v.push(...x.toArray()),[I+(j<3?-.292+.22*T+.331*G-.062*W:0),E+T*K,L+G*K*.952]},!0);Go(q,g,w),q.setAttribute("color",new fe(v,3)),o===2&&(q.userData.motionGrid=[[g,w,!0]]),U(e,ft(q,b),n).name="芦笋茎与髓";const z=[];function k(V,A,j,R,W,I){const E=[],L=[],_=r(),T=r()*.3-.17,G=$(o===2?7:4,o===2?8:5,(K,J,re)=>{const ee=V+j*K/a,[ue,be,me]=l(ee),ke=K===0||K===1?0:M(N*K)**.699*(1.124-.397*K),ge=M(B*J),Re=S(B*J),He=d(ee),Fe=Math.min(R,He*1.068)*ge*ke,Ve=A+T*K+Fe/St(.571,He),$e=S(Ve),Je=M(Ve),Qe=He-.529*(1-K)**1.73-.087+.175*K+ke*(.187+W*((I?.493:.198)+.586*Re)),Lt=D(.293+.427*Re-.294*K+.127*_);y.copy(m).lerp(u,Lt*.817);const It=D((K-.347)*1.341+.251*ge+.484*(_-.44));return y.lerp(h,It*(I?.98:.668)).multiplyScalar(.72+.41*_+.31*Tr(ge)),I||y.lerp(p,D(1.36-1.736*K)),E.push(...y.toArray()),L.push(ee,$e*1.58,Je*1.58,0),[ue,be+$e*Qe,me+.954*Je*Qe]},!0);Go(G,o===2?7:4,o===2?8:5),G.setAttribute("color",new fe(E,3)),z.push(ft(G,L))}const C=[.112,.332,.534,.663,.737];for(let V=0;V<C.length;V++){const A=C[V]+.017*r();(o||V%2===0)&&k(A,c+2.377*V+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const P=[9,14,19][o];for(let V=0;V<P;V++){const A=V/(P-1),j=.739+.216*A+.009*r(),R=Ir((.998-j)*a,11.738-6.286*A+2.379*r());k(j,c+2.314*V+.33*r(),R,3.85-1.173*A+.428*r(),.926+.17*r(),!0)}if(de(e,n,z).name="苞片与笋尖",o){const V=new nn(1,0);pe(e,X(16774867,.397),o===2?21:9,A=>{const j=.092+.678*r(),R=A%2*N+1.889*(r()-.49),[W,I,E]=l(j),L=d(j)*(1+.032*S(3*R+c)+.022*M(5*R+4.5*j+f))-.061,_=.277+.266*r();return[W,I+S(R)*L,E+M(R)*L*.955,_*1.317,.887*_,_,R,.554*r(),r()]},4,0,V),V.dispose()}e.updateMatrixWorld(!0);const F=new ut().setFromObject(e,!0);return{p:e,i:t,low:-F.min.y,high:F.max.y}}function Yr(e,s=2){const{body:t,finish:o,updates:n,rest:r}=Ee(e,"海盐芦笋",7.57),a=Bt("asparagus",{grate:1.049,grain:.115,wet:.173},Wr),c=[];for(let d=0;d<3;d++){const p=De(t,e,d,(d-1)*2.03);p&&c.push(Ur(p,e,d,s,a))}const i=!e.step&&qn(t,s);function f(d){const p=d.step?1:d.progress,u=D((p-.72)/.28),m=d.face===1;let h=0;for(const{low:y,high:b}of c)h=St(h,m?b:y);const x=7.57+(h-7.57)*u;t.position.y=x;for(const{p:y,i:b,low:v,high:g}of c)y.position.y=u*(m?h-g:v-h),y.position.z=(b-1)*(11.549+3.227*u),y.rotation.y=[-.037,.018,.043][b]*u;i&&(i.position.set(-17-59*p,.152+8.13*u,0),i.rotation.z=.39*u,i.scale.z=1+.091*p)}f({step:1,face:0}),n.push(f);const l=o();return r[0]=Math.max(0,...c.map(d=>d.low)),r[1]=Math.max(0,...c.map(d=>d.high)),l.userData.update(e),Ao(l,s)}function Er(e,s=2){const{body:t,updates:o,finish:n}=Ee(e,"蜂蜜菠萝圈",6.48),r=se(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:ne}}),a=$n(e.seed,!0),c=(i,f,l)=>{const d=B*i-N*.75,p=D((f+1)*.5),{eye:u,glow:m,body:h,channel:x,fine:y,long:b,tissue:v}=a(i,p,l),g=40.12+.919*h+.229*v-2.084*u-.516*l*l,w=12.3+.31*h+.137*v+.264*l*l,q=w+(g-w)*p,z=M(d)*q-2.13*(1-p),k=S(d)*q+1.16*(1-p),C=l*(5.81+.27*h+.17*v+.077*b+.047*y+.184*m-.463*x-.776*u)*(1-.147*Math.abs(f)**12);return[z,C,k]};for(let i=0;i<4;i++){const f=De(t,e,i);if(!f)continue;const l=.25*i,d=l+.25;At(f,r,l,d,c,(x,y,b,v)=>{const g=D((y+1)*.5),{eye:w,glow:q,body:z,channel:k,long:C,tissue:P}=a(x,g,b),F=D((y-.76)*3.4),V=new Y(16757781).lerp(new Y(16774044),D(.692-.617*g+.279*q+.123*P+.163*C+.173*z));return V.lerp(new Y(11883018),D(.584*w+.327*F+.201*k)),V.multiplyScalar(.991+.077*P-.171*k-.163*w),V.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const u=X(16229923,.179,0,{transparent:!0,opacity:.177,side:ne,depthWrite:!1}),m=U(f,$(54,11,(x,y)=>{const b=Z(l,d,y),v=a(b,.411,1),g=c(b,-.62+x*(1.18+.231*v.body)+.173*v.tissue,1);return g[1]+=.052+.131*M(x*N)*(.813+.326*v.long),g}),u,0,0,0,2),h=m.geometry.index.count;o.push(x=>{const y=D((x.step?1:x.progress)*4-i);m.visible=y>.003,m.geometry.setDrawRange(0,Math.floor(y*h/6)*6)})}return n()}function Hr(e,s=2){const{body:t,finish:o,updates:n}=Ee(e,"黄油香菇",14.3),r=se(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:ne}}),a=se(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:ne}}),c=se(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:ne}}),i=e.seed%41;for(let f=0;f<2;f++){let m=function(b,v){const g=d+b*N,w=30.4+.93*S(g*6+i)+1.13*M(g*3)+.49*M(g*19),q=-13.53+19.57*v**2.19+.73*M(g*7)*v,z=Math.abs(M(g*3))*v,k=D(1-z*10.6)*D((.77-v)*13),C=new Y(6173471).lerp(new Y(10775878),v*.62+.23*M(v*43+2*g));return C.lerp(new Y(16768931),k),u.push(...C.toArray()),[M(g)*w*v,q+k*1.86,S(g)*w*v]};const l=De(t,e,f);if(!l)continue;const d=(f-1)*N,p=[16,36,72][s],u=[],h=$(p,[8,19,32][s],m);h.setAttribute("color",new fe(u,3)),U(l,h,r),U(l,$(p,9,(b,v)=>{const g=d+b*N,w=30.4+.93*S(g*6+i)+1.13*M(g*3)+.49*M(g*19);return[M(g)*w*v,-2.46+8.55*v**1.47+.73*M(g*7)*v,S(g)*w*v]},!0),a);const x=[],y=[12,34,56][s];for(let b=0;b<y;b++){const v=d+(b+.27)/y*N;x.push($(s?8:4,2,(g,w)=>{const q=Z(b%3===0?10.31:4.72,28.86+.37*S(v*19),g),z=v+.016*(w-.5)+.021*M(N*g);return[q*M(z),-2.13+8.46*(q/30)**1.41+2.91*M(w*N)*M(N*g)**.56+.47*M(v*7)*g,q*S(z)]},!0))}de(l,c,x),U(l,Me([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,d,N),a);for(const b of[d,d+N]){const v=$(s?24:9,3,(g,w)=>{const q=g*30.31,z=-12.6+18.67*g**2.16,k=-2.21+8.32*g**1.49;return[q*M(b),Z(z,k,w),q*S(b)]});U(l,v,a)}if(f===0){const b=he(l,se(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),v=Ie(l,se(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(g=>{const w=g.step?1:g.progress,q=D(g.heat[0]*1.68);b.visible=w>.01&&q<.99,b.position.y=7.77+26*(1-w)-3.57*q,b.rotation.y=.23+(1-w)*.67,b.scale.set(1-.22*q,1-q,1-.21*q),v.visible=q>.03,v.scale.set(8.3*q,2.04*q,9.75*q)})}}return o()}const Qt=new Map;function eo(e,s,t,o){e.save(),e.translate(s,t),e.rotate(-.34),e.fillStyle="#ffd3b3",e.beginPath(),e.arc(0,0,o,0,B),e.fill(),e.fillStyle="#fff1d5",e.beginPath(),e.arc(0,0,o*.94,0,B),e.fill();for(let n=0;n<10;n++){const r=B*n/10;e.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],e.beginPath(),e.moveTo(S(r)*o*.12,M(r)*o*.12),e.arc(0,0,o*.855,r+.04,r+B*.1-.04),e.closePath(),e.fill(),e.strokeStyle="#f7a17e",e.lineWidth=1.2;for(let a=0;a<7;a++){const c=r+.08+a*.062,i=a%3*.15;e.beginPath(),e.moveTo(S(c)*o*(.19+i),M(c)*o*(.19+i)),e.lineTo(S(c)*o*(.8-i*.4),M(c)*o*(.8-i*.4)),e.stroke()}}e.restore()}function to(e,s,t,o,n){const r=e.createRadialGradient(s-.3*o,t-.4*o,1,s,t,o);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),e.fillStyle=r,e.beginPath(),e.arc(s,t,o,0,B),e.fill(),e.fillStyle="#3f344f",e.beginPath();for(let a=0;a<10;a++){const c=a*B/10+n,i=(a%2?.18:.35)*o;e.lineTo(s+.1*o+i*S(c),t-.38*o+i*M(c))}e.closePath(),e.fill()}function Xr(e){const s=document.createElement("canvas"),t=s.width=e===108?512:1536,o=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[e],[a,c,i,f,l,d]=r,p=ce(537);n.fillStyle=a,n.fillRect(0,0,t,o);const u=t/2;if(e===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(t,510),n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill();for(let m=0;m<11;m++){const h=m*160-65;n.fillStyle=m%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,o),n.lineTo(h+64,428+m%3*50),n.lineTo(h+160,o),n.closePath(),n.fill()}eo(n,u,450,121),eo(n,u-318,297,74),eo(n,u+340,495,90),n.strokeStyle="#ffdbb0";for(let m=0;m<52;m++){const h=p()*t,x=90+p()*580;Math.abs(h-u)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,x,2+p()**2*8,0,B),n.stroke())}}else if(e===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let m=0;m<=t;m+=8)n.lineTo(m,432+38*M(m*.014));n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill(),to(n,u-62,459,79,.43),to(n,u+54,411,70,.91),to(n,u+40,501,74,1.17)}else if(e===100)for(let m=0;m<9;m++)n.save(),n.translate(u,454),n.rotate(m*B/9+.21),n.fillStyle=m%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let m=0;m<16;m++){n.beginPath();for(let h=0;h<=t;h+=4)n.lineTo(h,352+m*13+22*M(h*.011+m*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=c,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",u,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(f,u,200),n.font="bold 23px sans-serif",n.fillText(l,u,251),n.fillStyle=i,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",u,655),n.font="21px serif",n.fillText(d+" mL",u,703),e!==108){n.textAlign="left",n.fillStyle=c,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=c;for(let m=160;m<360;m+=17)n.fillRect(60,m,128+104*p(),2.6);for(let m=65;m<280;m+=5+5*p())n.fillRect(m,474,1.5+p()*3.6,92)}return s}function _o(e,s=.39,t=0){if(!Qt.has(e)){const o={100:14135431,101:15893877,107:15391727,108:6833202}[e];let n;typeof document<"u"&&(n=We(new In(Xr(e))),n.colorSpace=Tn,n.anisotropy=4),Qt.set(e,We(X(n?16777215:o,s,t,n?{map:n}:{})))}return Qt.get(e)}function zn(e,s,t,o,n,r,a=B){const c=Me([[t,n],[o,n]],r,-a*.5,a);return U(e,c,_o(s,.48))}function kn(e,s,t,o=2){const n=[16,34,62][o],r=X(14867406,.26,.74,{side:ne}),a=H(e,0,s,0),c=he(a,r,12.2,.37,10.4,t+4,.2,0,.18);c.userData.handle="peel";const i=o===2?12:5,f=U(a,$(n,i,()=>[0,0,0],!0),r);f.userData.handle="peel";const l=f.geometry.getAttribute("position"),d=H(a);pe(d,O(15785938,.27),o?11:5,u=>[S(u*2.12)*5,-.76,M(u*2.19)*3,1.2,.51,.97],6);let p=-1;return(u,m=!0)=>{if(c.visible=m,u===p)return;p=u;const h=t-u*t*2;for(let x=0;x<=n;x++){const y=(x/n-.5)*N,b=t*M(y),v=Math.max(0,b-h),g=Math.min(N*.91,v/4.1),w=Math.max(0,v-N*.91*4.1),q=Math.min(h,b)+4.1*M(g)-w*.79,z=4.1*(1-S(g))+w*.63;for(let k=0;k<=i;k++){const C=S(y)*t*(k/i*2-1);l.setXYZ(k*(n+1)+x,q,z+.12*S(1.91*C+.77*b),C)}x===n&&(c.position.set(q+5.12*S(g),z+5.12*M(g),0),c.rotation.z=g,d.position.set(q-t*.76,z*.62,0),d.rotation.z=.79*g,d.visible=u>.38)}l.needsUpdate=!0,f.geometry.computeVertexNormals(),f.geometry.computeBoundingSphere()}}function Sn(e,s=2){const t=H(e),o=[14,35,72][s],n=X(11641034,.35,0,{side:ne});if(we(t,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],o),s){const r=[],a=s===2?62:32;for(let c=0;c<a;c++){const i=B*c/a;r.push(new xo(.78,10,.51).translate(0,7.11,21.95).rotateY(i))}de(t,O(12760538,.37),r),ie(t,O(13747935,.33),17.74,.28,15.47,o),ie(t,O(16776438,.4),7.04,.56,15.58,o),he(t,16777198,7.92,.27,.78,0,15.61,0,.09)}return t.userData.handle="cap",t}function Gr(e,s,t){jo(e,s,t);const o=[18,36,61][t],n=X(16315886,.41,0,{transparent:!0,opacity:.76,side:ne});we(e,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],o,0,0,0,11),zn(e,107,22.45,80.16,31.06,o),ie(e,O(12629458,.39),21.16,1.59,113.51,o),ie(e,O(15921133,.4),20.54,1.06,111.18,o);const r=H(e);if(t>0){const u=[];for(let h=0;h<=54;h++){const x=B*h/18;u.push([20.15*M(x),117.76+h*.157,20.15*S(x)])}Ce(e,O(15261144,.41),u,.64,54,5);const m=ce(s.seed+1537);pe(r,se(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=m()*B,x=m()*20+6;return[M(h)*x,11.63+m()*6.57,S(h)*x,1+m()*2.45,1.61,1.9]},6,0)}const a=H(e),c=se(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:ne}});function i(u,m){return U(a,$(t===2?48:18,8,(h,x)=>{const y=u+h*m,b=.72*M(17*y)+.69*S(25*y)+2.58*Math.max(0,M(8*y))**6,v=91.71+2.23*S(y*3.25)+1.64*D(b),g=Z(78.11-b,v,x),w=ve(s,g)-.31-.19*M(23*y+x*7);return[w*M(y),g,w*S(y)]}),c,0,0,0,6)}i(.77,B-1.54);const f=i(-.77,1.54),l=bt(e,s,t,()=>31,13.09,86,62);let d,p;return s.step===0&&(d=Sn(e,t)),s.step<2&&(p=kn(e,130.52,19.53,t)),u=>{if(d){const m=u.step>0?1:u.progress;d.position.y=115.87+11.78*m+24.71*D((m-.73)*3.71),d.rotation.y=m*B*2.76,d.rotation.z=.42*D((m-.78)*4.54),d.visible=m<.999}l&&(l.visible=u.ml>0),a.visible=u.ml<198||u.removed?.includes(0),f.visible=!u.finishStep,r.visible=(u.finishStep||0)<2,r.position.y=u.ml<=.005?-3.69:0,p&&p(u.step===1?u.progress:0,u.step===1||u.progress>.76)}}function Or(e,s,t=2){jo(e,s,t);const o=[15,34,61][t],n=O(12040372,.18,.86);zn(e,100,22.17,101.71,31.59,o);const r=[];for(const p of[-1,1])r.push(Pe([[12.93*p,166.68,-.2],[14.43*p,170.3,-4.8],[13.4*p,178.36,-12.8],[11.7*p,185,-14.4]],.94,14,5));if(de(e,n,r),ie(e,n,13.49,.98,168.42,o),ie(e,ae("rim"),13.82,1.76,183.87,o,0,0,12),ie(e,ae("heavy"),13.96,1.39,158.7,o,0,0,12),t){const p=[];for(let u=0;u<31;u++){const m=u*B/31;p.push(Pe([[31.4*M(m),106.33,31.4*S(m)],[31.61*M(m),116.4,31.61*S(m)],[29.2*M(m),128.1,29.2*S(m)]],.92,9,4))}de(e,ae("heavy"),p,12),bt(e,s,t,u=>ve(s,u)+1.88,9.42,148,98)}const a=H(e,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",Ce(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,t?31:15,6);const i=H(e,0,184.4,-14.4),f=[];for(const p of[-1,1])f.push(Ye(e,n,.95,1,11.7*p,184.21,-14.4,8));const l=H(i,0,3.94,14.4);l.userData.handle="cork";for(const p of[-1,1])Ce(l,n,[[11.7*p,-3.4,-14.4],[13.56*p,7.61,-8.14],[13.37*p,7.69,1.11]],.96,7,5);const d=se(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return we(l,d,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],o),ie(l,O(11874080,.42),12.82,1.82,2.81,o),Ye(l,n,1.02,30,0,7.52,1.11,8).rotation.z=N/2,Ye(l,O(9254976,.36),8.3,.23,0,10.63,0,o),t&&ie(l,O(15582346,.32,.16),5.82,.37,10.9,o),p=>{const u=D(p.step+p.progress),m=D(p.step-1+p.progress);a.rotation.x=-u*1.27;const h=D(m/.25)*(1-D((m-.39)/.54));i.position.y=184.4+u*.96+10.26*h,i.rotation.x=-2.79*D((m-.23)*1.39);for(const x of f)x.position.y=(184.4+i.position.y)*.5,x.scale.y=i.position.y-184.4+1.18}}function Cn(e,s,t){const o=s===108,n=H(e);n.userData.handle="straw";const r=O(o?16182234:16773839,.51),a=t?14:8,c=H(n),i=o?2.52:4.14,f=o?82.1:136.8;we(c,r,[[0,i],[f,i],[f+.26,i-.44],[f-.07,i-.56],[f-4.6,i-.56]],a);const l=H(n,0,o?11.4:f-1.25,0),d=o?77.5:26.75,p=o?1.99:4.19;if(we(l,r,[[0,p],[d,p],[d+.23,p-.46],[d,p-.57],[d-5.3,p-.57]],a),Ye(l,O(6634533,.71),p-.58,.21,0,d-4.7,0,10),t){const h=[];for(let x=0;x<8;x++)h.push(new go(p+.08,.22,4,a).rotateX(-N/2).translate(0,d-18+x*.91,0));de(l,O(14733494,.42),h)}const u=H(n),m=o?ae("heavy"):X(14998203,.56);he(u,m,o?9.26:13.7,o?94.64:162.6,o?5.7:8.51,0,o?43.2:80.4,0,1.6,13);for(const h of[-1,o?88.45:159.12])he(u,16378321,o?9.45:14.86,3.58,1.81,0,h,0,.42);return{origin:n,inner:l,sleeve:u}}function Zr(e,s,t=2){const o=[12,24,48][t],n=se(15851448,{grain:.51,rough:.67,dots:.18,scale:1.2}),r=se(15060386,{grain:.59,dots:.32,scale:1.44,rough:.65}),a=Me([[.16,.1],[.16,29.6],[2.71,35.27],[17.86,45.77],[38.82,49.83],[70.17,50.18],[83.78,47.59]],o,.25);xt(a,(b,v,g)=>{const w=Math.atan2(b,g),q=1+.012*S(w*8)+.008*S(w*19+v*.06);return[b*q,v,g*q]}),U(e,a,n);const c=$(o,2,(b,v)=>{const g=.25+b*B,w=47.59*(1+.012*S(g*8)+.008*S(g*19+83.78*.06)),q=48.71*S(N/6)/S((b*6%1-.5)*N/3),z=Z(w,q,v);return[z*M(g),83.78+v*2.92,z*S(g)]});U(e,c,r);const f=Me([[86.7,48.71],[108.85,24.53],[110.71,21.8]],6,.25).toNonIndexed();if(f.computeVertexNormals(),U(e,f,r),t){const b=[],v=ce(s.seed+318);for(let g=0;g<(t===2?147:41);g++){const w=B*v(),q=[];for(let z=0;z<5;z++){const k=24+z*13.32+.43*v(),C=49.95-.0035*(k-55)**2+.53*S(w*8)+.46*S(w*19+k*.06);q.push([C*M(w),k,C*S(w)])}b.push(Pe(q,.115+v()*.17,6,4))}de(e,X(14466957,.59),b)}const l=se(16775390,{grain:.18,wet:.64,rough:.25,extra:{side:ne}});we(e,X(14927e3,.43,0,{side:ne}),[[110.62,21.67],[110.67,18.81],[106.27,20.14],[97.3,27.3],[82,34.37],[66.7,36.46],[22,24.9],[17,.04]],o);const d=[[110.82,20.8],[110.89,17.13],[109.94,15.38],[107.13,15.59],[100.3,21.49],[90.2,29.84],[82,34]],p=U(e,Me(d,o,-.19,2.47),l);U(e,Me(d,o,2.28,B-2.47),l);const u=H(e,0,110.38,-20);we(u,n,[[0,22.57],[3.36,20.43],[5.44,16.64],[6.34,7.62],[6.02,5.31]],o,0,0,20);let m;if(s.step===0){m=H(u,0,6.44,20),m.userData.handle="tab",Ye(m,O(14136945,.35),6.04,5.82,0,-2.42,0,o);const b=ie(m,O(7511878,.33),6.08,.99,1.02,o,4.77);b.rotation.z=.21}const h=Cn(e,102,t),{origin:x,sleeve:y}=h;return b=>{const v=b.step+b.progress,g=b.lidLift??(b.finishStep?1:0);if(p.visible=(b.finishStep||0)<2,m&&(m.position.y=6.44+28*D(v),m.rotation.z=.93*D(v)),u.rotation.x=-1.87*D((g-.39)*1.68),y.visible=v<2,y.position.y=-166*D(v-1),v<1.03)x.position.set(49.59,7.39,30.76),x.rotation.z=-.017;else{const w=D((v-1.03)*1.83),q=D(v-2),z=D((g-.44)*3.4),k=111*D(g/.42)-121*D((g-.76)/.24);x.position.set(49.59*(1-w+z),7.39+121*w-111*q+k,30.76*(1-w+z)),x.rotation.z=-.017*(1-w+z)}}}function Kr(e,s,t=2){const o=H(e),n=se(14730143,{rough:.58,grain:.29,dots:.1}),r=se(6832945,{rough:.55,grain:.31,scale:1.32}),c=[U(o,new xo(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const x=U(o,new sn(62.17,101.01,8,14),_o(108,.58),0,51.97,h*21.36);h<0&&(x.rotation.y=N),c.push(x);const y=U(o,$(1,1,(b,v)=>[(b-.5)*63.7,102.41+16.89*v,h*(1-v)*21.29]),h===1?n:r);y.material.side=ne,U(o,$(3,2,(b,v)=>[h*(31.87-8.23*M(b*N)*M(v*N)),102.39+v*16.87,(b-.5)*42.59*(1-v)]),n),Ce(o,O(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}he(o,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)he(o,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const i=H(o,-11.88,111.13,10.56);i.rotation.x=.683,ie(i,O(8475443,.3),4.12,.63,.21,18);const f=Ye(i,X(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:l,sleeve:d,inner:p}=Cn(o,108,t),u=c.map(h=>h.geometry.attributes.position.clone());let m=-1;return h=>{const x=h.step+h.progress,y=D(x),b=D(x-1),v=D(x-2),g=h.crushed?D(+h.crushed):0;if(d.visible=x<1,d.position.set(8.6*y,-35*y,0),d.rotation.z=y*.23,p.position.y=11.02+64.76*b,l.position.set(Z(25.51,-11.88,y),5.71+119.27*y-118.96*v,Z(24.3,10.56,y)),l.rotation.z=.01+.41*M(N*y),f.rotation.x=.41*v,g!==m){m=g;for(let w=0;w<c.length;w++){const q=c[w].geometry.attributes.position,z=u[w];for(let k=0;k<z.count;k++){const C=z.getX(k),P=z.getY(k),F=z.getZ(k),V=D(1-Math.abs(P)*.0194),A=V*V*(3-2*V),j=1-.33*A*g,R=(1.12*M(P*.28)+.91*M(2.27*P+C*.13))*A*g;q.setXYZ(k,C*(1+.092*A*g),P+R,w?(j-1)*21.16+R:F*j+Math.sign(F)*R)}q.needsUpdate=!0,c[w].geometry.computeVertexNormals()}}o.scale.set(1+.06*g,1-.23*g,1-.86*g)}}function $r(e,s){const{root:t,base:o}=Ze("饮品拆封残件"),n=O(12030032,.29,.48);if(e===100)ie(o,n,13.73,.86,.88,21),he(o,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(e===102&&s===0)Ye(o,13874036,6.14,5.72,0,2.97,0,19),ie(o,7511878,6.08,.95,6.51,18,4.77);else if(e===107&&s===0)Sn(o,2);else if(e===107)kn(o,1.81,18,2)(.71);else if(e===108||e===102){const r=e===108?91:151;he(o,e===108?ae("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])he(o,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return t}const oo=new Map;function Jr(e){return oo.has(e)||oo.set(e,We(X(16777215,e?.28:.39,e?.71:0,{side:ne,vertexColors:!0}))),oo.get(e)}function Qr(e,s,t,o){if(s.length<2)return;const n=new Se().copy(e.matrixWorld).invert(),r=new Se,a=new Mo,c=[],i=[],f=[],l=[],d=new le,p=new Y;for(const h of s){const x=h.geometry,y=x.attributes,b=c.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let v=0;v<y.position.count;v++)d.fromBufferAttribute(y.position,v).applyMatrix4(r),c.push(d.x,d.y,d.z),d.fromBufferAttribute(y.normal,v).applyNormalMatrix(a),i.push(d.x,d.y,d.z),t.vertexColors&&(y.color?p.fromBufferAttribute(y.color,v):p.set(16777215),p.multiply(h.material.color),f.push(p.r,p.g,p.b));if(x.index)for(const v of x.index.array)l.push(v+b);else for(let v=0;v<y.position.count;v++)l.push(b+v);h.removeFromParent()}const u=new pt;u.setAttribute("position",new fe(c,3)),u.setAttribute("normal",new fe(i,3)),f.length&&u.setAttribute("color",new fe(f,3)),u.setIndex(l);const m=U(e,u,t);o!=null&&(m.userData.part=o)}function e1(e,s,t){if(!s.owner?.startsWith("stock:")||t>1||t===1&&+s.id!=79||+s.id==73||+s.id==104)return e;const o=e.children[0],n=new Map;e.updateWorldMatrix(!0,!0);function r(a,c){if(a.visible){if(c=a.userData.part??c,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const i=Jr(a.material.metalness>.52),f=i.id+":"+c;n.has(f)||n.set(f,{part:c,m:i,list:[]}),n.get(f).list.push(a)}for(const i of a.children)r(i,c)}}r(o);for(const{list:a,m:c,part:i}of n.values())Qr(o,a,c,i);return delete e.userData.setProgress,delete e.userData.update,e}const po={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function t1(e){const s=e.dipRemoved??e.removed,t=po[e.id].filter((c,i)=>!s.includes(i)),o=Math.min(...t.map(c=>c[0])),n=Math.max(...t.map(c=>c[1])),r=D((n-o)*.296,7.51,28.22),a=e.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-o)-r}}function Oo(e,s,t=!1){const o=X(16777215,t?.28:.13,.018,{vertexColors:!0,side:ne,envMapIntensity:1.42,transparent:!t,opacity:t?1:e===1?.46:.61});return t||(o.depthWrite=!0),o.customProgramCacheKey=()=>"isle38-glaze-"+(t?"piece":"coating"),o.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),t||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},o}const it=()=>({p:new le,n:new le,d:0});function qt(e,s,t){const o=e.d/(e.d-s.d);return t.p.lerpVectors(e.p,s.p,o),t.n.lerpVectors(e.n,s.n,o).normalize(),t.d=0,t}function o1(e,s,t,o,n,r,a,c){const i=[],f=[],l=[],d=[],p=ce(o.seed+t*8843),u=o.sauce===1,m=new Y(u?14387752:5379334),h=new Y(u?16763990:11749910),x=new Y,y=new Se().copy(e.matrixWorld).invert(),b=new Se,v=new Mo,g=it(),w=it(),q=it(),z=it(),k=it(),C=new le,P=new le,F=new le,V=o.seed%67*.24;function A(L){const{p:_,n:T,d:G}=L,K=D(G*.162),J=.05+K*(.15+.043*S(.51*_.z+.29*_.y));i.push(_.x+T.x*J,_.y+T.y*J,_.z+T.z*J),f.push(T.x,T.y,T.z),x.copy(m).lerp(h,.56-.39*K+.12*M(.51*_.z+.33*_.x)).multiplyScalar(.79+p()*.35),l.push(x.r,x.g,x.b)}function j(L,_,T){if(L.n.y+_.n.y+T.n.y<-.93||(A(L),A(_),A(T),n===0||L.n.y+_.n.y+T.n.y<1.29))return;const G=.5*F.crossVectors(C.subVectors(_.p,L.p),P.subVectors(T.p,L.p)).length(),K=Math.floor(G*(u?.066:.019)*(n===2?1:.44)+p());for(let J=0;J<K;J++){const re=Math.sqrt(p()),ee=p(),ue=(1-re)*L.p.x+re*(1-ee)*_.p.x+re*ee*T.p.x,be=(1-re)*L.p.y+re*(1-ee)*_.p.y+re*ee*T.p.y,me=(1-re)*L.p.z+re*(1-ee)*_.p.z+re*ee*T.p.z;d.push([ue,be+.32,me])}}function R(L,_,T){j(L,qt(L,_,z),qt(L,T,k))}function W(L,_,T){const G=qt(_,T,z),K=qt(L,T,k);j(L,_,G),j(L,G,K)}if(s.traverseVisible(L=>{if(!L.isMesh||L.isInstancedMesh||L.material.transparent||L.material.metalness>.68)return;const _=L.geometry,T=_.attributes.position,G=_.attributes.normal,K=_.index?.array;if(!G)return;b.multiplyMatrices(y,L.matrixWorld),v.getNormalMatrix(b);function J(ee,ue){const be=K?K[ue]:ue,me=ee.p.fromBufferAttribute(T,be).applyMatrix4(b);ee.d=c*me.x-a+.22*(me.y-10)+1.65*M(.49*me.z+V)+1.47*S(.144*me.y+.31*me.z)+.52*M(.81*me.z+.54*me.y),ee.n.fromBufferAttribute(G,be).applyNormalMatrix(v)}const re=Math.min(K?.length||T.count,_.drawRange.count);for(let ee=0;ee<re;ee+=3)switch(J(g,ee),J(w,ee+1),J(q,ee+2),(g.d>0?1:0)+(w.d>0?2:0)+(q.d>0?4:0)){case 1:R(g,w,q);break;case 2:R(w,q,g);break;case 4:R(q,g,w);break;case 3:W(g,w,q);break;case 5:W(q,g,w);break;case 6:W(w,q,g);break;case 7:j(g,w,q);break}}),!i.length)return;const I=H(e);I.name=u?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const E=new pt;if(E.setAttribute("position",new fe(i,3)),E.setAttribute("normal",new fe(f,3)),E.setAttribute("color",new fe(l,3)),U(I,E,Oo(o.sauce,r),0,0,0,3),d.length){const L=u?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];pe(I,Oo(o.sauce,r,!0),d.length,_=>{const T=(u?.68:.46)*(.66+p());return[...d[_],T,T*.78,T*(1.12+p()),.36*p(),N*p(),.55*p(),L[_%L.length]]},n===2?6:5,4)}I.matrix.multiplyMatrices(new Se().copy(s.matrixWorld).invert(),e.matrixWorld),I.matrixAutoUpdate=!1,s.add(I)}function n1(e,s,t){if(!s.sauce||!po[s.id]||s.removed.length>=po[s.id].length)return e;const o=e.children[0],{edge:n,side:r}=t1(s),a={value:0};e.updateWorldMatrix(!0,!0);const c=[];o.traverseVisible(i=>{i.userData.part!=null&&c.push(i)});for(const i of c)o1(o,i,i.userData.part,s,t,a,n,r);if(+s.id==73){const i=e.userData.update,f=e.userData.lift;e.userData.lift=l=>{f?.(l),a.value=l*10.65*(.0177/.95)**2},e.userData.update=(l,d)=>{i(l,d),a.value=(+l.held||0)*10.65*(.0177/.95)**2},e.userData.update(s,0)}return e}function no(e,s,t,o,n,r,a,c,i=.19){const f=new Wn(t,{depth:o,bevelEnabled:c>0,bevelThickness:i,bevelSize:i,bevelSegments:1,curveSegments:c===2?24:10});return f.rotateX(-N/2),U(e,f,s,n,r,a)}function so(e,s,t,o){const n=new Nn;return n.absellipse(e,s,t,o,0,B,!0),n}function s1(e,s){const t=O(13224905,.23,.81),o=O(6842723,.29,.64),n=O(9145480,.31,.74),r=[20,36,72][s];we(e,t,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),ie(e,o,24.68,.52,118.77,r);const a=new Tt;a.absarc(0,0,22.67,0,B,!1),a.holes.push(so(-13.2,0,7.77,9.68)),no(e,t,a,.43,0,119.05,0,s);const c=H(e,-5.66,119.52,0);c.name="压舌";const i=new Tt;i.absellipse(-7.6,0,7.13,9.07,0,B,!1),no(c,n,i,.33,0,-.47,0,s,.16),Ie(c,t,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const f=Ie(e,X(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),l=pe(e,X(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,m=>{const h=B*m/17,x=m%2?6.17:5.8;return[-13.23+S(h)*x,118.94+.98*M(h),M(h)*x*1.16,.72,.68,.75]},5,11);ie(e,o,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const p=H(e,-.71,120.96,0);p.name="拉环",p.userData.handle="tab";const u=new Tt;if(u.moveTo(-7.25,-3.14),u.quadraticCurveTo(-8,-.04,-7.25,3.14),u.quadraticCurveTo(-4.3,6.2,.68,5.91),u.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),u.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),u.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),u.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),u.holes.push(so(11.77,0,5.05,4.74)),u.holes.push(so(0,0,3.29,3.72)),no(p,t,u,.73,0,-.34,0,s,.27),Ye(e,o,2.12,1.71,-.71,120.56,0,12),Ie(e,t,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){ie(p,n,5.77,.44,.49,r,11.77),ie(p,t,5.33,.35,.68,r,11.77);for(const m of[1,-1])Ce(e,n,[[1.3,119.87,9.66*m],[8.8,119.88,12.21*m],[14.38,119.86,9.42*m]],.43,11,4)}return m=>{const h=m.step>0?1:D(m.progress||0);f.visible=h>.23,l.visible=h>.49&&m.ml>282,c.rotation.z=D((h-.18)/.58)*1.18,p.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function r1(e,s,t){const o=[19,36,72][t],n=O(13224905,.24,.84),r=H(e);we(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],o);const a=t===2?18:t?8:2,c=Array.from({length:a+1},(y,b)=>[13+90*b/a,31.19]),i=Me([[9.28,31.03],...c,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],o,-N),f=i.getAttribute("position"),l=i.getAttribute("uv");for(let y=0;y<f.count;y++)l.setY(y,(f.getY(y)-9.3)/108.48);U(r,i,_o(101,.29,.32));const d=Me([[117.95,26.24],[111.5,27.87],[105,30.21],...c.map(([y])=>[y,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],o,-N);U(r,d,O(6381145,.38,.69));const p=s1(r,t),u=[i,d],m=u.map(y=>y.attributes.position.clone());let h=0;const x=bt(r,s,t,()=>31.2,16,102,104);return y=>{p(y),x&&(x.visible=!y.crushed);const b=y.crushed?D(+y.crushed):0;if(b!==h){for(let v=0;v<u.length;v++){const g=u[v],w=g.attributes.position,q=m[v];for(let z=0;z<q.count;z++){const k=q.getX(z),C=q.getY(z),P=q.getZ(z),F=Math.atan2(P,k),V=D((C-13)/90),A=Math.sqrt(Math.max(0,M(N*V)))*b,j=M(10*N*V+.86*M(3*F))*.15,R=1+A*(j-.12+.242*S(3*F+V*N)+.097*M(9*F+.42*V));w.setXYZ(z,k*R+3.5*A,C+A*(5.1*M(6*F+3*V)+2.9*S(2*F+6*V)),P*R-2.84*A)}w.needsUpdate=!0,g.computeVertexNormals(),g.computeBoundingSphere()}h=b}r.scale.set(1+.08*b,1-.74*b,1+.06*b)}}const Zo=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,a1=`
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
`,c1=`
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
  float glint=meniscus*.431+bevel*(.189+.352*abs(reflected.y))+crack*.451+frost*.527;
  glint+=lightBar*(.19+.31*bevel)+.46*trapped;
  vec3 scatter=mix(transmit,envR+vec3(.03,.106,.129),.11+.64*fresnel);
  float fold=pow(1.-clamp(abs(dot(N,I)),0.,1.),.88);
  float strike=pow(max(.0,dot(reflected,normalize(vec3(.61,.32,-.73)))),9.);
  scatter*=max(.29,.73+.32*normal.y-.17*bounce-.28*fold);
  scatter=mix(scatter,vec3(.022,.063,.087),.73*strike);
  #ifdef ISLE_DINING
    scatter+=.357*buffetFilm((vec4(reflected,0.)*viewMatrix).xyz,.173);
  #else
    glint+=pow(max(0.,.5+.5*sin(forward.x*6.+forward.z*3.)),22.)*.24;
  #endif
  outgoingLight=scatter+vec3(.87,.98,1.)*glint+.13*outgoingLight;
  diffuseColor.a=clamp(.469+.35*fresnel+.47*glint+.19*bounce+.092*bevel-.116*below+.13*strike,.28,.965);
  #include <opaque_fragment>
`;function i1(e){const s=X(15072252,.089,.02,{transparent:!0}),t=new xe,o=new xe,n=new le(.501,.482,.486).multiplyScalar(e);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:t},r.uniforms.uBath={value:o},r.uniforms.uIceNoise={value:ot()},r.uniforms.uIceSize={value:n},r.vertexShader=Zo+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=Zo+r.fragmentShader.replace("void main() {",a1+`
void main() {`).replace("#include <opaque_fragment>",c1)},{material:s,plane:t,tint:o,side:e}}function l1(){const e=X(14081112,.211,0,{side:ne,envMapIntensity:1.17});return e.customProgramCacheKey=()=>"isle38-lime-cells",e.onBeforeCompile=s=>{s.uniforms.uPulpField={value:ot()},s.vertexShader=`varying vec3 vPulp;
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
      `)},e}function f1(e,s,t=2){const o=H(e);o.name="青柠薄轮";const n=ce(s.seed+491),r=[16,32,56][t],a=Me([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);xt(a,(i,f,l)=>{const d=Math.atan2(i,l),p=1+.008*M(9*d)+.006*S(18*d+f*.76);return[i*p,f+.081*M(7*d+f),l*p]}),U(o,a,se(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),Ye(o,O(15726252,.38),21.21,5.52,0,0,0,r);const c=[];for(let i=0;i<2;i++){const f=i===0?1:-1;for(let l=0;l<9;l++){const d=l*B/9+.018,p=B/9-.043;c.push($(t===2?7:3,t===2?6:3,(u,m)=>{const h=d+u*p,x=2.1+(17.8+.8*M(h*6)+.48*S(h*19))*m,y=.12+.62*M(u*N)*M(m*N);return[M(h)*x,(2.72+y)*f,S(h)*x]},i===0))}}if(de(o,l1(),c),t===2){const i=[];for(let f=0;f<9;f++){const l=f*B/9;i.push(Pe([[1.17*M(l),3.21,1.17*S(l)],[8.44*M(l+.022),3.16,8.44*S(l+.022)],[13.75*M(l-.017),3.27,13.75*S(l-.017)],[20.93*M(l+.016),2.85,20.93*S(l+.016)]],.195,8,4))}de(o,O(15789723,.27),i)}if(t>0){const i=t===2?152:42;pe(o,X(16777215,.245,0,{vertexColors:!0}),i,f=>{const l=f%9,d=B*(l+.1+n()*.8)/9,p=4.2+n()*14,u=[16120218,15265125,16772721,13160772,16446613][f%5],m=f%4===0?-1:1;return[p*M(d),m*(3.09+.27*n()),p*S(d),.19+n()*.21,.25,.84+n()*1.14,0,d,0,u]},5),pe(o,O(16774863,.37),4,f=>{const l=B*(f*2.31+.5)/9;return[M(l)*6.3,3.36,S(l)*6.3,.67,.29,1.55,0,l]},7),pe(o,O(11650867,.41),t===2?78:28,f=>{const l=B*n(),d=22.71*(1+.008*M(9*l));return[d*M(l),n()*3.8-1.92,d*S(l),.23,.24,.22]},5)}return o}function u1(e,s,t){const o=H(e);o.name="冰块";const n=ce(s),r=23.2+1.3*n(),a=new en(r,r*.96,r*.97,t===2?2:1,2.24);xt(a,(i,f,l)=>{const d=Math.max(0,(i+f+l-r*.94)/3);return[i-d+.19*M(.34*f+.53*l),f-d+.21*M(.42*i+.36*l),l-d+.18*S(.49*f+.27*i)]});const c=i1(r);if(o.contact=c,U(o,a,c.material,0,0,0,8.24),U(o,a,ae("back",!0),0,0,0,2),t){pe(o,ae("bubble"),t===2?17:7,f=>{const l=n()*16-8,d=.17+n()*.45;return[n()*7-3.5,l,n()*7-3.5,d,2*d+n()*.9,d,.17,1.4*n(),.24]},5,4);const i=$(7,3,(f,l)=>[f*15.28-7.14,(l-.5)*(1-f)*9.31+3.72*f+n()*1.42,4.14*S(f*3+l*.74)]);U(o,i,X(16777215,.27,.06,{transparent:!0,opacity:.14,side:ne}),0,0,0,3),de(o,ae("rim"),[Pe([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),Pe([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(t>0){const i=X(13099756,.167,.066,{transparent:!0,opacity:.183});de(o,i,[Pe([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),Pe([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),Pe([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return o}function p1(e){const s=e.node.quaternion;e.axes[0].set(1,0,0).applyQuaternion(s),e.axes[1].set(0,1,0).applyQuaternion(s),e.axes[2].set(0,0,1).applyQuaternion(s)}function mo(e,s){const t=e.axes,o=e.half;return Math.abs(t[0].dot(s))*o[0]+Math.abs(t[1].dot(s))*o[1]+Math.abs(t[2].dot(s))*o[2]+2.21}function m1(e,s,t){const o=e.node.position,n=s.node.position;if(t.subVectors(n,o),t.lengthSq()>1640)return;let r=1/0,a,c;for(let f=0;f<6;f++){const l=f<3?e.axes[f]:s.axes[f-3],d=t.dot(l),p=mo(e,l)+mo(s,l)-Math.abs(d);if(p<=0)return;p<r&&(r=p,a=l,c=d>0?1:-1)}const i=.505*r*c;o.addScaledVector(a,-i),n.addScaledVector(a,i)}function d1(e,s,t,o,n){const r=e.node.position,a=e.axes,c=e.half;for(let i=0;i<8;i++){n.copy(r);for(let d=0;d<3;d++)n.addScaledVector(a[d],(i>>d&1?1:-1)*c[d]);if(n.y>o+3&&e.falling)continue;const f=ve(s,n.y)-2.48,l=Math.hypot(n.x,n.z);l>f&&(r.x-=n.x*(1-f/l),r.z-=n.z*(1-f/l)),n.y<t+2.35&&(r.y+=t+2.35-n.y),n.y>o-2.31&&!e.falling&&(r.y-=n.y-o+2.31)}}function h1(e,s,t,o,n,r){const a=e.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let c=1/0;const i=r||n.y>0?1:-1;for(let f=0;f<9;f++){if(f<3?o.copy(e.axes[f]):f===3?o.copy(t):f<7?o.crossVectors(t,e.axes[f-4]):f===7?o.copy(n).addScaledVector(t,-n.dot(t)):o.set(0,1,0),o.lengthSq()<1e-6)continue;o.normalize();const l=o.dot(t),d=n.dot(o),u=3.34*Math.abs(l)+22.91*Math.sqrt(Math.max(0,1-l*l))+mo(e,o);if(Math.abs(d)>=u)return;Math.abs(o.y)>.003&&(c=Math.min(c,(u-Math.sign(o.y)*i*d)/Math.abs(o.y)))}a.y+=Math.min(7.3,c+.041)*i}function g1(e,s,t){const o=[];let n,r;const a=Ne(s).min,c=Ne(s).max,f=ce(s.seed+467)()*B,l=oe(),d=oe(),p=oe(),u=new Y;return(m,h=0)=>{const x=Math.min(3,m.ice||0);if(!o.length&&!n&&!m.lime&&!x)return;const y=r==null?0:Math.min(.09,Math.max(0,h-r)),b=r==null;r=h;const v=Ue(m)*1e3,g=M(m.tilt||0),w=S(m.tilt||0),q=m.pulse||0,z=m.swirl||0;if(m.lime&&!n&&(n=f1(e,m,t)),n){n.visible=!!m.lime;const F=!!m.limeSettled,V=D(v/Math.max(.27,w),a,c),A=D((V-a-(F?30:32))/(F?42:38)),j=A*A*(3-2*A),R=x&&!F?30.7:5.14,W=D(V-(x?38.74:7.2),a+5.32,c-13),I=1-D((m.dropLime||0)/.42),E=.049+(x?1.27:.43)*j;n.rotation.set(E+.017*M(h*1.5),.12+.036*M(h*.8),.05-.984*j+.11*z-.17*g),d.set(0,1,0).applyQuaternion(n.quaternion);const L=22.96*Math.sqrt(Math.max(0,1-d.y*d.y))+3.13*Math.abs(d.y),_=D(Z(a+R,W,j),a+L+.19,c-L-.35);n.position.set(16.37*j+.34*M(h*1.1),Z(c+28,_,I*I),.18+8.64*j);for(let T=0;T<32;T++){const G=(T>>1)*B/16;l.set(M(G)*22.83,(T%2?1:-1)*2.92,S(G)*22.83).applyQuaternion(n.quaternion).add(n.position);const K=Math.hypot(l.x,l.z),J=ve(m,l.y)-.22;K>J&&(n.position.x-=l.x*(1-J/K),n.position.z-=l.z*(1-J/K))}}for(;o.length<x;){const F=o.length,V=u1(e,m.seed+3+F*113,t),A=V.contact.side*.5;o.push({node:V,axes:[oe(),oe(),oe()],half:[A-2.24,A*.96-2.24,A*.97-2.24],velocity:oe(),target:oe(),falling:!1})}const[k,C]=m.hit;u.set(Oe(m));const P=m.ml>0?1-(m.liquid[98]||0)/m.ml:0;for(let F=0;F<o.length;F++){const V=o[F],A=V.node;if(A.visible=F<x,F>=x)continue;const j=(n?.visible?[1.065,-1.065,N][F]:f+F*B/Math.max(x,2))+z*.37+.037*S(h*.98+F),R=x===1?7:Math.min(16.36,ve(m,v)-14.47);let W=M(j)*R,I=S(j)*R;const E=(v-g*W-[8.34,8.67,9.49][F])/Math.max(.28,w),L=D(E+1.13*M(h*2.04+F*4)*q,a+12.3,c-12.4),_=D(1-Math.hypot(W-k*1e3,I-C*1e3)/31)*q;W+=(W-k*1e3)*_*.53,I+=(I-C*1e3)*_*.53;const T=1-D(((m.dropIce||0)-.056*(2-F))/.42);if(V.falling=T<1,V.target.set(W,Z(c+21+F*5,L,T*T),I),b||V.falling)A.position.copy(V.target);else if(y>0){const G=Math.ceil(y/.016);for(let K=0;K<G;K++){const J=y/G;V.velocity.addScaledVector(l.subVectors(V.target,A.position),J*224),V.velocity.multiplyScalar(Math.exp(-J*14)),A.position.addScaledVector(V.velocity,J)}}A.rotation.set(.116*M(j)+.07*q,.17*S(2.13*j)+1.57*F+.08*z,.18*S(j)-.24*g+.073*M(2.16*j)),p1(V)}for(let F=0;F<8;F++){for(let V=0;V<x;V++){const A=o[V];for(let j=V+1;j<x;j++)m1(A,o[j],l);n?.visible&&h1(A,n,d,l,p,m.limeSettled&&!m.dropLime)}for(let V=0;V<x;V++)d1(o[V],m,a,c,l)}for(let F=0;F<x;F++){const V=o[F],A=V.node.position,j=V.node.contact,R=V.axes;l.set(g,w,0),j.plane.set(l.dot(R[0]),l.dot(R[1]),l.dot(R[2]),v-g*A.x-w*A.y),j.tint.set(u.r,u.g,u.b,.14+.46*D(P*1.48))}}}let Le;function Dn(){if(Le)return Le;const e=128,s=new Uint8Array(e*e*4),t=ce(658134),o=c=>{const i=Float32Array.from({length:c*c},t),f=l=>l*l*(3-2*l);return(l,d)=>{const p=l*c/e,u=d*c/e,m=Math.floor(p),h=Math.floor(u),x=f(p-m),y=f(u-h),b=(m+1)%c,v=(h+1)%c;return(i[h*c+m]*(1-x)+i[h*c+b]*x)*(1-y)+(i[v*c+m]*(1-x)+i[v*c+b]*x)*y}},n=o(5),r=o(13),a=o(39);for(let c=0,i=0;c<e;c++)for(let f=0;f<e;f++)s[i++]=255*(.69*n(f,c)+.229*r(f,c)+.081*a(f,c)),s[i++]=255*(.58*r(c,f)+.31*a(c,f)+.11*t()),s[i++]=255*(.47*a(f,c)+.53*t()),s[i++]=t()<.056?124+131*t():0;return Le=new bo(s,e,e),Le.wrapS=Le.wrapT=on,Le.minFilter=yo,Le.magFilter=wo,Le.generateMipmaps=!0,Le.userData.shared=!0,Le.needsUpdate=!0,Le}const x1=`
  uniform sampler2D cremaCells;
  float plume(vec2 p,float w,float depth,float cusp){
      float rise=sqrt(abs(p.x)+.0009)*cusp;
      return length(vec2(p.x,(p.y+rise)*depth))-w;
  }
  float stroke(float d,float border){
     return 1.-smoothstep(-border,border,d);
  }
`,v1=`
   vec4 swirl=texture2D(cremaCells,foam*.681+vec2(.133,.267));
   vec4 froth=texture2D(cremaCells,foam*1.469+.231*swirl.rr);
   float jitter=.012*(swirl.g-.5)+.008*(froth.b-.5);
   float wash=swirl.r-.5;
   float cut=smoothstep(.79,.997,pour);
   float raise=smoothstep(.32,.717,pour);
   vec2 p=foam+vec2(.087-.18*uFroth.w,.0)*foam.y;
   p.x+=.017*sin(p.y*5.3)+.057*wash+.71*jitter;
   p.y=p.y*.892+.014+.041*(swirl.g-.5)+.81*jitter;
   p.y-=cut*(.092+.034*wash)*(1.-smoothstep(.0,.261,abs(p.x)));
   p.x*=.987+.066*p.y;
   // Broad outer push. Distinct widths and offsets are intentional;
   // the milk lobes are not a repeating radial signal.
   float width=.672*sqrt(smoothstep(.026,.62,pour));
   float leaf=plume(p-vec2(.005,.191+.034*raise),width,1.552,.211);
   float core=plume(p-vec2(-.014,.186),width*.873,1.611,.204);
   float petal=plume(p-vec2(.019,.201),.534*raise,1.571,.225);
   float mark=plume(p-vec2(.005,.181),.446*raise,1.55,.242);
   float inner=plume(p-vec2(.009,.172),.372*raise,1.471,.238);
   float bloom=smoothstep(.551,.867,pour);
   float tip=plume(p-vec2(.009,-.174),.234*bloom,2.108,.314);
   float bud=plume(p-vec2(-.004,-.387),.196*bloom,2.286,.248);
   float nib=plume(p-vec2(.009,-.601),.139*smoothstep(.734,.944,pour),1.009,.13);
   float soft=.011+.61*fwidth(p.x)+.034*abs(wash);
   float first=stroke(leaf,soft);
   first*=1.-stroke(core,soft*1.23)*smoothstep(.283,.536,pour);
   float second=stroke(petal,soft)*(1.-.72*stroke(mark,.022))*raise;
   float last=stroke(inner,soft*1.1)*raise;
   float crease=stroke(abs(inner+.043)-.005,.02);
   last*=1.-.42*crease;
   float ink=max(max(first,second),max(last,max(bloom*stroke(tip,soft),stroke(nib,soft)*bloom)));
   ink=max(ink,stroke(bud,soft)*bloom);
   float stemX=abs(p.x+.011*p.y+.005*(swirl.g-.5));
   float stemY=smoothstep(-.56,.78,p.y);
   float thread=stroke(stemX-mix(.007,.016,stemY),.012);
   ink=max(ink,thread*smoothstep(-.76,-.612,p.y)*stroke(p.y-(-.57+cut*1.38),.038));
   float fan=stroke(stemX-(.033+.041*stemY+.013*wash),.035);
   ink*=smoothstep(.01,.17,pour)*(1.-cut*fan*(1.-thread)*(.083+.19*stemY)*smoothstep(-.27,.466,p.y));
   float vein=stroke(stemX-(.004+.008*swirl.r),.013);
   ink*=1.-.51*cut*vein*smoothstep(-.69,-.347,p.y)*(1.-smoothstep(-.038,.333,p.y));
   float trail=stroke(abs(leaf-.034)-.004,.016)*smoothstep(.13,.51,pour);
   float collar=smoothstep(.68,.986,boundary+.086*wash);
   float bloomCoffee=clamp(.48+.431*wash+.138*(swirl.g-.5)-.35*collar+.17*pour,.04,.999);
   vec3 brown=mix(vec3(.128,.041,.013),vec3(.592,.296,.093),bloomCoffee);
   vec3 head=mix(brown,vec3(.977,.716,.411),.044*pour+.47*trail);
   vec3 cloud=vec3(.994,.91,.767)*(1.+.089*wash);
   float tint=.973+.115*wash-.314*stroke(abs(petal+.03)-.004,.023);
   head=mix(head,cloud,ink*tint);
   float bubble=max(froth.a,swirl.a*(.37+.49*collar));
   float pin=smoothstep(.316,.82,bubble);
   head*=1.+.149*(froth.b-.5)-(.112+.164*collar)*pin;
   head*=1.-.297*smoothstep(.956,1.032,boundary);
`,b1=`
   vec2 local=foam+vec2(.174*uFroth.w,.089);
   vec4 swirl=texture2D(cremaCells,local*.436+vec2(.171,.461));
   vec4 froth=texture2D(cremaCells,local*1.205+.132*swirl.rg);
   vec2 run=foam-vec2(.525,-.139);
   float wake=length(run*vec2(1.,1.46))+.146*swirl.g;
   vec2 swept=local+vec2(run.y,-run.x)*.405/(.58+wake);
   vec4 tea=texture2D(cremaCells,.723*swept+.337*swirl.rg+vec2(.31,.17));
   float collar=smoothstep(.796,.992,boundary+.1*(swirl.g-.5));
   float pale=smoothstep(.21,.807,tea.r+.42*(tea.g-.5)+.19*(swirl.r-.5));
   float ink=.117+.678*pale+.067*froth.b;
   float wash=smoothstep(.37,.986,wake+.25*swirl.g);
   float white=(1.-smoothstep(.0,.67,pour))*.62;
   float pin=smoothstep(.194,.709,froth.a+.2*tea.a);
   vec3 vivid=mix(vec3(.022,.083,.002),vec3(.273,.433,.062),ink);
   vec3 head=mix(vivid,vec3(.642,.773,.416),(.12+.245*ink)*wash+.019*tea.b);
   head=mix(head,vec3(.963,.905,.749),white);
   head*=1.+.218*(froth.b-.5)+.059*collar-pin*(.122+.113*collar);
   head*=1.-.427*smoothstep(.945,1.039,boundary);
`;function y1(e){e.uniforms.cremaCells={value:Dn()},e.fragmentShader=x1+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
     // Milk foam scatters more than the thin, damp coffee at the rim.
     float roughnessFactor=.322+.092*ink+.183*(swirl.g-.5)-.077*collar-.104*pin;
   `).replace("#include <normal_fragment_maps>",`
     float foamH=.133*ink+.357*wash+.038*froth.b-.068*pin;
     vec3 vx=dFdx(-vViewPosition)*1000.,vy=dFdy(-vViewPosition)*1000.;
     vec3 gx=cross(vy,normal),gy=cross(normal,vx);
     float area=dot(vx,gx);
     vec3 dv=(dFdx(foamH)*gx+dFdy(foamH)*gy)*sign(area)/max(abs(area),.000001);
     normal=normalize(normal-dv*inversesqrt(1.+16.*dot(dv,dv)));
   `).replace("#include <lights_physical_fragment>",`
     #include <lights_physical_fragment>
     material.specularColor=vec3(.024-.009*ink);
   `)}function w1(e,s,t,o){const n=dt(e,v=>{if(v.userData.fx)return!1;for(let g=v;g&&g!==e;g=g.parent)if(!g.visible)return!1;return!0},o,v=>{if(v.parent.name==="液体"||v.parent.name==="奶沫")return!1}),r=Ue(t)*1e3,a=ve(t,r);if(Math.abs(o)>=a||!t.ml)return n;const c=v=>Math.sqrt(Math.max(0,ve(t,v)**2-o*o)),i=D(1-t.reserve/44),f=.681+4.08*i,l=Ne(t).min,d=r-f,p=new Y(5776398),u=new Y(13077330),m=new Y(16772566),h=p.clone().lerp(u,.413*i),x=[],y=$(48,50,(v,g)=>{const w=l+(d-l)*Math.min(1,g*1.25),q=(2*v-1)*c(w),z=D((g-.8)*5),k=D(1-(q*q+o*o)/(a*a)),C=r+.247+1.46*k*(.32+.88*i),P=.111*Math.sin(q*.138)+.047*Math.sin(q*.41),F=h.clone().lerp(u,.25*g).lerp(m,D((z-.179+P)*1.56));return x.push(F.r,F.g,F.b),[q,w+(C-w)*z,o+.002]});y.setAttribute("color",new fe(x,3));const b=U(s,y,X(16777215,.487,0,{vertexColors:!0,side:ne}));return b.name="卡布奇诺 · 液体截面",{...n,level:r}}function Ko(e,s,t,o,n){const r=S(o),a=M(o);if(a<1e-6)return N*e*e*D(n-s,0,t-s)*.001;const c=D((n-t*r)/a,-e,e),i=D((n-s*r)/a,-e,e),f=u=>e*e*Math.acos(-u/e)+u*Math.sqrt(Math.max(0,e*e-u*u)),l=u=>-2/3*Math.max(0,e*e-u*u)**1.5,d=f(c),p=(n/r-s)*(f(i)-d)-a/r*(l(i)-l(c));return .001*(d*(t-s)+p)}function M1(e,s,t,o,n,r){const a=s-1.88,c=4.19,i=N*a*a*(t-c)*.001,f=[],l=[];function d(z,k){const C=f.length/3;for(let P=0;P<=z;P++){const F=C+2*P;if(f.push(0,0,0,0,0,0),P===z)break;k?l.push(F,F+1,F+2,F+1,F+3,F+2):l.push(F,F+2,F+1,F+1,F+2,F+3)}return C}const p=d(r,!0),u=d(r/2,!0),m=d(r/2,!1),h=Ke(f,l);h.boundingSphere=new rn(new le(0,t/2,0),s+t);const x=X(n,.223,0,{side:ne,envMapIntensity:1.25}),y=U(e,h,x,0,0,0,7);y.name="配方小壶液体",y.userData.top=m;const b=U(e,$(5,7,()=>[0,0,0]),x,0,0,0,8);b.name="配方小壶导流口",b.frustumCulled=!1;let v=-1,g=0;function w(z){if(v===z)return g;v=z;let k=0,C=N*.49991;for(let P=0;P<19;P++){const F=(k+C)/2,V=t*S(F)-a*M(F);Ko(a,c,t,F,V)>z?k=F:C=F}return g=(k+C)/2,g}function q(z,k,C=0){if(y.visible=k>1e-4,b.visible=y.visible&&C>.005,!y.visible)return;const P=M(z),F=S(z);let V=t*F-a*P;if(z<1e-6)V=c+D(k/i)*(t-c);else if(!b.visible){let I=c*F-a*P,E=V;for(let L=0;L<19;L++){const _=(I+E)/2;Ko(a,c,t,z,_)>k?E=_:I=_}V=(I+E)/2}const A=P<1e-6?1:D((V-c*F)/(P*a),-1,1),j=Math.acos(A),R=h.attributes.position;for(let I=0;I<=r;I++){const E=Z(j,B-j,I/r),L=a*S(E),_=a*M(E),T=D((V-P*L)/F,c,t);R.setXYZ(p+2*I,L,c,_),R.setXYZ(p+2*I+1,L,T,_),!(I>r/2)&&(R.setXYZ(u+2*I,L,c,-_),R.setXYZ(u+2*I+1,L,c,_),R.setXYZ(m+2*I,L,T,-_),R.setXYZ(m+2*I+1,L,T,_))}if(R.needsUpdate=!0,h.computeVertexNormals(),!b.visible)return;const W=b.geometry.attributes.position;for(let I=0;I<=5;I++){const E=I/5,L=Z(-a+.63,o-.46,E),_=t-.26+.48*M(E*N);for(let T=0;T<=7;T++){const G=B*T/7;W.setXYZ(T*6+I,L,_+C*S(G),C*M(G))}}W.needsUpdate=!0,b.geometry.computeVertexNormals()}return{angle:w,fill:q}}const Fn=We(X(16775925,.196));Fn.userData.finish="cup";function q1(e,s,t){const o=[18,42,88][t],n=Fn,r=O(3234388,.225);r.userData.finish="porcelain";const a=O(12355138,.24,.59),c=Q[s.id].profile;we(e,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...c].reverse(),[7,0]],o),ie(e,r,47.83,.72,59.79,o),ie(e,a,47.88,.31,58.06,o),t&&(ie(e,r,25.02,.54,1.76,o),ie(e,r,11.37,.61,2.98,o),Ce(e,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const i=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],f=new mt(i.map(y=>new le(...y))),l=[16,30,46][t],d=[8,12,20][t],p=$(l,d,(y,b)=>{const v=f.getPoint(y),g=f.getTangent(y),w=1.36*Math.abs(y*2-1)**7,q=B*b,z=4.33+w+.28*S(9*y);return[v.x+z*M(q)*g.y,v.y-z*M(q)*g.x,6.48*S(q)*(1+.18*w)]},!0),u=p.attributes.normal,m=new le,h=new le;for(let y=0;y<=l;y++){const b=y+d*(l+1);m.fromBufferAttribute(u,y).add(h.fromBufferAttribute(u,b)).normalize(),u.setXYZ(y,m.x,m.y,m.z),u.setXYZ(b,m.x,m.y,m.z)}const x=Array.from(p.index.array);for(let y=1;y<d-1;y++){const b=y*(l+1),v=(y+1)*(l+1);x.push(0,v,b,l,l+b,l+v)}p.setIndex(x),U(e,p,n)}function z1(e,s,t){const o=[16,36,72][t],n=Q[s.id].profile;Rt(e,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,c])=>[a,c+1.88])],o,t);const r=Me([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],o);U(e,r,ae("wall"),0,0,0,12),t&&(U(e,r,ae("back",!0),0,0,0,1),ie(e,ae("heavy"),31.57,.96,1.38,o,0,0,3),bt(e,s,t,a=>45.68-.0015*(a-51)**2,26,74,85))}function k1(e,s,t){const o=+s.id,n=[20,40,80][t],r=H(e);r.name="奶沫";const a=new xe,c=ce(s.seed+13),i=X(16770755,.426,0);i.customProgramCacheKey=()=>"isle38-microfoam-7-"+o,i.onBeforeCompile=p=>{p.uniforms.uFroth={value:a},p.vertexShader=`varying vec2 vHead;
`+p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),p.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+p.fragmentShader.replace("#include <color_fragment>",`
      vec2 foam=vHead;
      float sip=uFroth.y;
      float radius=length(foam);
      float pour=uFroth.x;
      float a=atan(foam.x,foam.y+.0001);
      float grain=fract(sin(dot(floor(foam*96.),vec2(17.19,59.51)))*997.89);
      float undulate=.007*sin(12.*a)+.013*sin(21.*a)+.015*cos(5.*a)+.012*(grain-.5);
      float boundary=radius+undulate;
      float sipped=foam.y+.079*cos(7.*foam.x)+.06*sin(4.*a);
      if(sip>0. && sipped>max(.17,.93-.29*sip)+.19*abs(foam.x)) discard;
      float thin=clamp(sip*.16,0.,.78);
      ${o===104?v1:b1}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),y1(p)};const f=$(n,t===2?14:6,(p,u)=>[M(p*B)*u,1.46*(1-u*u)+.07*M(9*p)*u,S(p*B)*u],!0);if(U(r,f,i),t){const p=X(16777215,.36,0,{vertexColors:!0});pe(r,p,t===2?188:61,u=>{const m=.78+c()*.21,h=c()*B,x=.00183+c()**3*(o===104?.0089:.0067);return[m*M(h),1.46*(1-m*m),m*S(h),x,.143+.21*c(),x,0,0,0,o===104?[13932115,10705961,14196837,8405794][u%4]:[5075241,9151288,11583081,5073434][u%4]]},6)}const l=H(e),d=Ue({...s,ml:Q[o].ml+Q[o].recipe.ml,tilt:0})*1e3;return U(l,$(n,3,(p,u)=>{const m=p*B,h=d+1.22*M(3*m)+.33*M(13*m)-(.76+.74*S(12*m))*u,x=ve(s,h)-.148;return[x*M(m),h,x*S(m)]}),se(o===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:ne}})),(p,u,m)=>{const h=1-p.reserve/Q[o].recipe.ml;a.set(h,p.sipCount,u,s.seed%32/32),r.visible=p.ml>2&&!p.removed?.includes(0)&&Math.abs(p.tilt)<.024&&(o===104||h>.06),l.visible=!!p.sipCount&&h>.5,r.position.y=m+.247;const x=o===104?ve(p,m+.247)+.124:ve(p,m)-.17;r.scale.set(x,o===104?.32+.88*h:.64,x)}}function S1(e,s,t,o){const n=H(e),r=s.seed*.0164+2.64*o,a=se(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),c=(p,u,m)=>{const h=(p-.5)*2.43,x=M(p*N)**.61,y=16.73+6.26*u*x+.41*S(17*p+r);return[y*M(h),(3.18+.33*S(7*p+r))*m*(.41+.59*x),y*S(h)-12.27]},i=new Y(14303316),f=new Y(16761483),l=new Y(16773068),d=new Y(15698324);return At(n,a,0,1,c,(p,u,m,h)=>{const x=D((u-.73)*3.76),y=i.clone().lerp(f,D(.38+M(8*p+r)*.37+.039*M(57*p))),b=D((-u-.22)*.83);return l.clone().lerp(d,b*.59).lerp(y,h===2?1:x*.86).toArray()},[8,19,35][t],t===2?12:5,3),n}function C1(e,s,t){const o=[0,1,2].map(r=>S1(e,s,t,r)),n=Ne(s).min;return(r,a,c)=>{const i=r.step+r.progress,f=D(i-1)*B*1.72;for(let l=0;l<o.length;l++){const d=o[l],p=D((i-l*.196)*1.91);d.visible=p>.01&&!r.removed?.includes(0)&&l>=(r.finishStep||0);const u=f+B*l/3+.19*M(2.12*a+l)*(r.swirl+.19),m=Math.max(n+4.27+Math.max(0,l-(r.finishStep||0))*3.8,c-6.02-8.56*l);d.position.set(10.4*M(u),Z(171+l*5,m,p*p),10.4*S(u));const h=D(r.ml/90);d.rotation.set((.27+.2*r.swirl+.24*M(l+4*i))*h+.06,u,.21*S(4*l+.5*a)*h)}}}function D1(e,s,t){const o=H(e),n=O(12764869,.165,.88),r=Q[s.id].rim*1e3;Ce(o,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=he(o,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,ie(o,O(12818515,.19,.58),1.57,.41,r+7,14);const c=$(t===2?24:12,5,(f,l)=>{const d=6.7*i(l)*M(f*B),p=9.7*i(l)*S(f*B);return[d*(1-p*.019),p,2.87*(1-l)]});function i(f){return Math.sqrt(f)}return U(o,c,X(13026492,.19,.85,{side:ne})),o}function F1(e,s,t,o){const n=B*s*1.94,r=t.id===103?23.63:14.8,a=(1-D(s/.16))*D(1-s)+D((s-.83)/.17);e.position.set(r*M(n),Z(23.1,o+38,a),r*S(n)),e.rotation.set(.083*S(n),n,.062*M(n))}function P1(e,s,t){const o=+s.id,n=H(e),r=H(n),a=[14,28,48][t],c=o===104,i=o===105,f=i?29:c?25:22,l=i?24:c?57:38,d=-f-(i?4:8),p=H(r,-d,-l,0),u=i?se(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):c?O(11974321,.23,.81):ae("heavy"),m=Me([[1.81,.01],[1.42,f*.6],[.42,f*.7],[.4,f*.89],[2.62,f],[.5*l,f+1.3],[l-3,f+.2],[l-.32,f+.6],[l+.56,f+.14],[l+.65,f-.91],[l,f-1.44],[.47*l,f-.9],[5,f-2],[3.54,.01]],a);if(xt(m,(g,w,q)=>{const z=Math.atan2(q,-g),k=D((w-l*.63)/(.37*l))**1.66*Math.exp(-6.1*z*z);return[g+k*(d+f),w,q]}),U(p,m,u,0,0,0,10),!i&&(Ce(p,c?u:ae("rim"),[[f-.13,l*.79,0],[f+14,l*.81,0],[f+15,l*.51,0],[f+10,l*.24,0],[f,l*.21,0]],2.22,15,6,!1,10),!c))for(let g=0;g<3;g++)U(p,Me([[9+g*8,f+1.76],[9.8+g*8,f+1.76]],6,-.28,.56),O(7882032,.41));const h=c?16773077:i?6520101:7418134,x=M1(p,f,l,d,h,a),y=U(n,$(15,7,()=>[0,0,0],!0),X(h,.17,0,{side:ne}),0,0,0,9);y.frustumCulled=!1;const b=Q[s.id].rim*1e3;return{root:n,stage:(g,w,q,z)=>{const k=D((g-.13)/.8),C=D(g/.13)*(1-D((g-.93)/.07)),P=C*x.angle(z),F=D((g-.18)*2.31),V=c?Z(18,-6,k)+8*M(21*k)*M(N*k):i?24:4.78,A=c?Z(-16,19,k):-5.62,j=V+Z(22.13,5,C),R=A-2.33,W=b+Math.max(i?3:7,l*S(P))+Z(29,3,F)+14*D((k-.72)*4);r.position.set(j,W,R),r.rotation.z=P;const I=(c?Z(3.17,.86,D((k-.72)*4.1)):i?2.52:1.89)*D(k*11)*D(13*(1-k));if(x.fill(P,z,I),y.visible=g>.13&&g<.93&&z>1e-4,!y.visible)return;const E=y.geometry.attributes.position;for(let L=0;L<=15;L++){const _=L/15,T=Z(j,V,_)+.41*M(2.69*_+q*3)*M(N*_),G=Z(W,w-1.4,_**1.37),K=Z(R,A,_),J=I*(1-.39*_+.098*M(14.4*_-q*12.7));for(let re=0;re<=7;re++)E.setXYZ(re*16+L,T+J*M(B*re/7),G,K+J*S(B*re/7))}E.needsUpdate=!0,y.geometry.computeVertexNormals()},mug:p,body:r,pool:x,stream:y}}function V1(e,s,t){const o=H(e),n=O(12105910,.24,.77);we(o,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const l of[.63,14.1])ie(o,n,22.75,.78,l,32);const r=[];for(let l=-10;l<=10;l++){const d=l*1.96,p=Math.sqrt(22.17**2-d*d);r.push(new ro(.124,.124,2*p,4).rotateX(N/2).translate(d,.18,0)),r.push(new ro(.136,.136,2*p,4).rotateZ(N/2).translate(0,.34,d))}de(o,n,r),Ce(o,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=se(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),c=we(o,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),i=ce(s.seed+537),f=H(e);for(let l=0;l<3;l++){const d=pe(f,a,t===2?98:35,()=>{const p=i()*B,u=Math.sqrt(i())*19.41;return[u*M(p),i()*11.9,u*S(p),.18+.49*i(),.23+.66*i(),.3+.24*i()]},5);d.position.y=l*12.38}return(l,d)=>{const p=M(l*B*6)*3.46;o.position.set(p,53.47+2.63*S(l*B*4.28),0),o.rotation.z=.052*p,c.scale.y=1-.996*l,f.position.set(p*.18,10.12,0);for(let u=0;u<3;u++){const m=f.children[u];m.position.y=36.13-(u*12.04+l*176.42+d*4)%36.13,m.visible=m.position.y<30.31}}}function j1(e,s,t){const o=H(e),n=se(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=t===2?44:22,a=[];for(let c=0;c<r;c++){const i=B*c/r,f=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([l,d])=>[l*M(i),d,l*S(i)]);a.push(Pe(f,.396,12,4)),c%2===0&&a.push(Pe([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([l,d])=>[l*M(i),d,l*S(i)]),.352,8,4))}de(o,n,a),we(o,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let c=0;c<3;c++)ie(o,O(5850927,.67),8.91,.59,34.73+c*1.11,24);return c=>{o.position.set(5.38*M(11*N*c),4.66+1.59*M(7*N*c),2.14*S(12*N*c)),o.rotation.set(.164*M(c*13),1.22*c,.094*S(c*32.14))}}function A1(e,s,t){const o=H(e),n=se(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(he(o,n,12.24,12.39,12.4,0,0,0,.96),t){const r=ce(s.seed+213);pe(o,O(16774879,.58),156,a=>{const c=a%3,i=r()<.5?-1:1;return[c===0?i*5.99:r()*11.98-5.99,c===1?i*6:r()*11.91-5.96,c===2?i*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return o}const _1={104:q1,105:z1};function R1(e,s,t){const o=+s.id,n=1e3*Q[o].rim,r=(o===104||o===105)&&k1(e,s,t),a=o===99&&C1(e,s,t),c=H(e);c.name="调饮小件";const i=H(e);if(o===106&&t){ie(i,O(6892304,.29),36.82,.91,5.21,42),ie(i,O(10247212,.36),33.74,.46,5.15,42);const x=ce(s.seed+49);pe(i,O(6825991,.28),13,()=>{const y=x()*B,b=31+x()*9;return[b*M(y),5.31,b*S(y),.75+x(),.29,.83+x()]},5)}let f,l,d,p,u,m,h;return(x,y=0)=>{const b=x.progress,v=x.step,g=Ue(x)*1e3;r&&r(x,y,g),a&&a(x,y,g),i.visible=x.ml<.5,c.visible=t>0&&b>0&&b<1&&v<Q[o].steps.length,c.visible&&(f&&(f.visible=!1),l&&(l.root.visible=!1),d&&(d.visible=!1),m&&(m.visible=!1),h&&(h.visible=!1),v===1&&[99,103,106].includes(o)&&(f??(f=D1(c,x,t)),f.visible=!0,F1(f,b,x,n)),o===106&&v===0&&(d??(d=A1(c,x,t)),d.visible=!0,d.position.set(4.11*M(b*7.41),Z(n+28,13.23,D(b*1.24)**1.78),3.26*S(b*7.12)),d.rotation.set(.67*b,1.4*b,.23+.48*b),d.scale.setScalar(1-D((b-.61)*2.61))),!(!Q[o].recipe||v>Q[o].recipe.step)&&(l??(l=P1(c,x,t)),l.root.visible=!0,v===Q[o].recipe.step?l.stage(b,g,y,x.reserve):o===105&&(l.body.position.set(1.53,n+42.7,-3.1),l.body.rotation.z=0,l.pool.fill(0,x.reserve),l.stream.visible=!1,v===0?(m??(m=H(l.mug)),m.visible=!0,p??(p=V1(m,x,t)),p(b,y)):v===1&&(h??(h=H(l.mug)),h.visible=!0,u??(u=j1(h,x,t)),u(b)))))}}function B1(e,s,t){const o=H(e),n=X(16764242,.115,.036,{transparent:!0,opacity:.81,side:ne,envMapIntensity:1.66}),r=t===2?44:26,a=5,c=U(o,$(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);c.frustumCulled=!1;const i=ce(s.seed+1509),f=t===2?87:36,l=X(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});l.customProgramCacheKey=()=>"isle38-foam-cells",l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const d=new zo(gt(5),l,f);d.frustumCulled=!1,d.renderOrder=8.72,d.raycast=()=>{},e.add(d);const p=Array.from({length:f},()=>[i()*B,i(),i()**2,i()]),u=new Se,m=new Y;return(h,x,y)=>{const b=h.jet||0,v=h.foam||0,g=h.ml>4&&Math.abs(h.tilt)<.04;if(o.visible=g&&b>.016,d.visible=g&&(b>.061||v>.04),!d.visible&&!o.visible)return;const w=h.hit[0]*1e3,q=h.hit[1]*1e3,z=ve(h,y)-.64;if(m.set(Q[h.lastPour]?.color||Oe(h)),o.visible){const k=c.geometry.attributes.position,C=b*(1-.46*D(Math.hypot(w,q)/z));for(let P=0;P<=r;P++){const F=P*B/r,V=.48*M(F*9+x*14)+.37*S(F*3-x*7)+.21*M(F*5+x*11),A=1.12+.66*S(F*4+x*6)+1.77*Math.max(0,V)**2;for(let j=0;j<=a;j++){const R=j/a,W=2.67+4.13*R+1.93*R*R+1.33*C*V;let I=w+W*M(F),E=q+W*S(F);const L=Math.hypot(I,E);L>z&&(I*=z/L,E*=z/L);const _=[-.08,.27,.93,1.27,.22,-.36][j],T=y+C*A*_;k.setXYZ(j*(r+1)+P,I,T,E)}}k.needsUpdate=!0,c.geometry.computeVertexNormals(),n.color.copy(m),n.opacity=b*.79}if(d.visible){d.count=Math.min(f,Math.round(f*(b*.34+v*.85))),l.opacity=.32+.52*D(b+v);for(let k=0;k<d.count;k++){const[C,P,F,V]=p[k],A=(V+x*(.17+F*.23))%1,j=k%3===0,R=D(Math.min(A*7,(1-A)*11)),W=j?z-2.36*P:6.41+P*7.92+1.28*M(x*8+V*13);let I=W*M(C)+(j?0:w),E=W*S(C)+(j?0:q);const L=Math.hypot(I,E);L>z&&(I*=z/L,E*=z/L);const _=(.34+1.34*F)*R;u.makeScale(_,_*.57,_),u.setPosition(I,y+.36+.44*b*M(13.21*P+9*x),E),d.setMatrixAt(k,u)}d.instanceMatrix.needsUpdate=!0}}}function L1(e,s,t){const o=t===2?74:29,n=ce(s.seed+473),r=X(16777215,.235,0,{transparent:!0,opacity:.54}),a=new zo(gt(5),r,o);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,e.add(a);const c=Array.from({length:o},(x,y)=>(a.setColorAt(y,new Y([16764227,16417285,16099615,16768885][y%4])),[B*n(),.28+.67*n(),n(),n(),.19+.51*n()])),i=new Pt,f=new Vt,l=new le,d=l.clone(),p=new Se,{min:u,max:m,radius:h}=Ne(s);return(x,y,b)=>{const v=(x.liquid[97]||0)/Math.max(1,x.ml),g=x.tilt||0,w=S(g),q=Math.abs(M(g)),z=g<0?-1:1,k=w<-.002?Math.max(u,(b+q*h)/w):u,C=w>.002?Math.min(m,(b+q*h)/w):m;if(a.visible=v>.02&&C>k+2.21,!a.visible)return;const P=Math.round(o*D(v*1.67));let F=0;for(let V=0;V<P;V++){const[A,j,R,W,I]=c[V],E=(R+.038*y*(1+W))%1,L=Z(k+1.03,C-1.18,1-E),_=A+.039*M(y*.96+W*5.91)+x.swirl*.67,T=ve(x,L)-1.09,G=q<1e-4?T:Math.min(T,(b-w*L-I*2.13)/q);if(G<=-T)continue;const K=M(_)*j,J=Z(-T,G,.5+.5*K),re=Math.sqrt(Math.max(0,T*T-J*J)/(1-K*K));l.set(J*z,L,S(_)*j*re),i.setFromEuler(f.set(.53*M(_),_*.87,W*B+.19*S(y+A))),d.set(I*.68,I*(1.74+W),I*.57),a.setMatrixAt(F++,p.compose(l,i,d))}a.count=F,a.instanceMatrix.needsUpdate=!0}}function I1(e,s){const t=new Y,o=new Y(16771768),n={tint:{value:new Y},fill:{value:0}},r=new an({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Un,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,c=U(e,new sn(a,a),r,0,.37,0,1);return c.rotation.x=-Math.PI/2,c.raycast=()=>{},c.userData.fx=!0,i=>{c.visible=Math.abs(i.tilt||0)<.019&&!i.held,c.visible&&(n.fill.value=D((i.ml||0)/150),n.tint.value.copy(o).lerp(t.set(Oe(i)),.49))}}function T1(e,s,t){const o=t===2?131:57,n=ce(s.seed+3191),r=[],a=[],c=[],i=[];for(let m=0;m<o;m++){const h=n()*6.283,x=n(),y=n(),b=n();for(let v=0;v<4;v++)r.push(h,x,y,b),i.push(0,0,0),a.push(v%2===0?-1:1,v<2?-1:1);c.push(4*m,4*m+1,4*m+2,4*m+1,4*m+3,4*m+2)}const f=new pt;f.setAttribute("position",new fe(i,3)),f.setAttribute("seed",new fe(r,4)),f.setAttribute("corner",new fe(a,2)),f.setIndex(c);const l=new xe,d=new le,p=new an({uniforms:{flow:{value:l},hit:{value:d},uField:{value:ot()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),u=U(e,f,p,0,0,0,6);return u.name="果肉 · 扩散",u.frustumCulled=!1,u.raycast=()=>{},(m,h,x)=>{const y=Ne(m).min;if(u.visible=m.lastPour===97&&!!m.liquid[98]&&m.mix<.89&&x>y+20&&!m.tilt,!u.visible)return;const b=(m.liquid[97]||0)/m.ml;d.set(m.hit[0]*1e3,m.hit[1]*1e3,y);const v=D(1-b*.8),g=(t===2?.914:.97)*D(.97-m.mix)*D(b*22)*v;l.set(h,x,g,(x-y-11)*D(.63+1.29*b+m.mix*.58))}}function N1(e,s,t,o){const n=Q[e.id],r=n.profile;let a=1/0,c=-1/0;const i=(m,h)=>{if(!n.pitcher)return[-h,m];const x=D((m-n.rim*1e3+17)/17)**2;return[-h+x*(n.spout[0]+n.radius*1e3),m+x*(n.spout[1]-n.rim*1e3)]};function f(m,h,x,y){const b=s-t*m-o*h,v=s-t*x-o*y;if(b*v>0||Math.abs(b-v)<1e-9)return;const g=b/(b-v),w=o*Z(m,x,g)-t*Z(h,y,g);a=Math.min(a,w),c=Math.max(c,w)}for(let m=1;m<r.length;m++){const[h,x]=r[m-1],[y,b]=r[m];n.pitcher?f(...i(h,x),...i(y,b)):f(-x,h,-b,y),f(x,h,b,y)}const[l,d]=r[0],[p,u]=r.at(-1);return f(-d,l,d,l),f(...i(p,u),u,p),!Number.isFinite(a)||!Number.isFinite(c)?[0,0]:[a,c]}function W1(e,s,t){const o=Q[e.id],n=o.rim*1e3,r=-(o.spout[0]+o.radius*1e3);let a=0,c=N*.5,i=0,f=0;for(let l=0;l<11;l++){const d=(a+c)*.5,p=Math.exp(-4.8*d*d);let u=D((t-n+17)/17)**2*p;for(let h=0;h<2;h++)u=D((t-u*(o.spout[1]-n)-n+17)/17)**2*p;const m=ve(e,t-u*(o.spout[1]-n));-m*S(d)-u*r<s?a=d:c=d,i=m*M(d),f=o.spout[2]*u}return[i,f]}const $o=`
uniform vec4 uPlane;
#ifdef CAFE_MILK
  uniform sampler2D cremaCells;
#endif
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
`,U1=`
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
    #ifdef CAFE_MILK
      // Project the mixing plumes diagonally through the volume so the
      // field is continuous across the lathe seam. The wash moves with the
      // poured amount and stir, never with the real-time clock at rest.
      vec2 wall=planePos*vec2(.0085,.0073);
      vec2 jet=(planePos-mix(vec2(4.78,-5.62),vec2(24.,-5.62),tea))*.025;
      float along=smoothstep(.0,1.26,length(jet));
      float shift=progress*(1.-.61*along)+uDye.w*.063;
      vec2 flow=wall+vec2(.233,-.395)*rel+vec2(.1,.257)*shift;
      vec4 base=texture2D(cremaCells,flow);
      vec2 whorl=vec2(-flow.y,flow.x)*(.43*rel+.367*base.g);
      vec4 eddy=texture2D(cremaCells,flow*1.51+whorl+.156*base.rg);
      vec4 fine=texture2D(cremaCells,flow*2.59+.304*eddy.rg-.096*base.gb);
      float curls=(base.r-.5)*.43+(eddy.r-.5)*.328+(fine.g-.5)*.146;
      float depthF=progress*(.196+.104*shift+curls);
      float band=1.-smoothstep(depthF-.077,depthF+.127+.12*along*progress,rel);
      float bloom=1.-smoothstep(depthF-.11,depthF+.442,rel);
      float ray=1.-smoothstep(depthF-.19,depthF+.124,rel+.046*(fine.r-.5));
      vec3 milkBase=vec3(.977,.921,.799)*(.952-.09*rel+.082*eddy.r);
      vec3 stain=mix(vec3(.047,.009,.002),vec3(.016,.088,.002),tea);
      vec3 cream=mix(vec3(.452,.188,.058),vec3(.212,.389,.034),tea);
      vec3 pale=mix(vec3(.491,.237,.092),vec3(.405,.607,.178),tea);
      float pitch=clamp(.29+.192*(1.-ray)+.483*(fine.r-.5)+.268*(eddy.g-.5),.018,.97);
      vec3 drink=mix(stain,cream,pitch);
      float turn=clamp(mix(uMix,uMix*.59,tea),0.,1.);
      float enters=smoothstep(.0,.078,progress);
      vec3 wash=mix(milkBase,pale,(.595*bloom+.144*band)*enters);
      vec3 layered=mix(wash,drink,band*enters);
      surface=mix(layered,mix(milkBase,pale,progress),turn);
      surface*=.969+.053*grain+.069*(fine.b-.5);
      #ifdef SURFACE
        surface=mix(surface,cream,.18*enters);
      #endif
    #endif
    opacity=.996-.062*espresso;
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
  opacity=min(.996,mix(translucency,opacity,uOrigin));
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
    if(vessel==104.)meniscus*=.138;
    surface=mix(surface,vec3(.821,.827,.713),meniscus*.241);
    opacity=min(1.,opacity+.294*meniscus);
    // A transparent water surface against white porcelain mainly
    // reads through the bent ray just inside the bright contact line.
    float bend=(vessel==98.?1.:0.)*(1.-juice)*smoothstep(.892,.96,vWetRim)*(1.-smoothstep(.964,.994,vWetRim));
    opacity=mix(opacity,.86,bend);
  #endif
  diffuseColor=vec4(max(vec3(.001),surface),opacity);
`;function Jo(e,s=!1){const t=X(16777215,s?.12:.26,0,{side:s?ne:qo,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),o=!!e.cremaCells;return t.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(o?"-milk":""),t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=(s?`attribute float rimFactor;
`:"")+$o+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),n.fragmentShader=(s?`#define SURFACE 1
`:"")+(o?`#define CAFE_MILK 1
`:"")+$o+n.fragmentShader.replace("#include <color_fragment>",U1).replace("#include <opaque_fragment>",`
        outgoingLight+=vec3(.07,.15,.21)*edge*.19;
        outgoingLight.g*=1.-.13*orange;
        outgoingLight.b*=1.-.42*orange;
        outgoingLight*=1.-.15*edge;
        #ifdef SURFACE
          vec3 wetRay=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
          float film=1.-smoothstep(.097,.512,abs(wetRay.z+.53));
          outgoingLight+=vec3(.671,.729,.761)*meniscus*(.122+.49*film);
          outgoingLight=mix(outgoingLight,vec3(.196,.416,.463),.85*bend);
          vec3 R=reflect(-normalize(vViewPosition),normal);
          float bright=pow(max(0.,dot(R,normalize(vec3(-.41,.44,-.79)))),9.);
          float sheen=pow(max(0.,dot(R,normalize(vec3(.43,.59,-.68)))),17.);
          float glint=clamp((bright+.67*sheen)*(.47+.64*pulse)+ripple*.49,0.,1.);
          #ifdef ISLE_DINING
            outgoingLight+=buffetFilm(wetRay,.144)*(.074+.209*meniscus+.166*ripple)*(1.-.778*float(vessel==104.));
          #else
            outgoingLight+=vec3(.88,.827,.674)*glint*(sodaWall+juiceWall);
          #endif
        #else
          float line=1.-smoothstep(.12,1.2,depth);
          float lower=1.-smoothstep(.24,1.16,vWetPos.y-11.);
          float upper=1.-smoothstep(.34,2.09,abs(depth-1.89));
          float band=sodaWall*clamp(lower*.46+upper*.38,.0,.61);
          float refractStripe=pow(.5+.5*sin(.45*planePos.x+.21*planePos.y),7.);
          outgoingLight=mix(outgoingLight,vec3(.054,.028,.013),band*.78);
          outgoingLight+=vec3(.257,.219,.167)*line*(.33+.56*edge+.32*juiceWall);
          outgoingLight+=sodaWall*lower*refractStripe*vec3(.411,.314,.194);
          outgoingLight+=bodyInk*vec3(.168,.056,.001)*(.669+.326*juiceWall+.52*upper);
          #ifdef CAFE_MILK
            // Forward scatter from the window side travels further in
            // milk than in the dense layer of tea or espresso at the top.
            vec3 face=(vec4(normal,0.)*viewMatrix).xyz;
            float lightside=smoothstep(-.73,.689,face.x-.21*face.z);
            float heel=1.-smoothstep(14.2,26.,vWetPos.y);
            float fill=.113+.293*lightside+.113*edge;
            float coat=.076+.158*smoothstep(.44,.99,edge);
            outgoingLight*=1.-heel*.23-coat*.47;
            fill*=1.-.39*heel;
            #ifdef ISLE_DINING
              fill*=1.-.251*tableHours.y-.69*tableHours.z;
            #endif
            outgoingLight+=surface*fill;
          #endif
          diffuseColor.a+=band*.54;
          diffuseColor.a=min(1.,diffuseColor.a+line*.56);
        #endif
        #include <opaque_fragment>
      `)},t}function Y1(e,s){let t=e.liquid[98]||0;const o={};for(const c in e.liquid)+c!==s&&(o[c]=e.liquid[c]);const n=e.liquid[s]||0,r=n/e.ml,a=e.ml-n;return{frac:D(r),prior:Oe({id:e.id,liquid:o}),priorJuice:a<.001?0:D((1-(o[98]||0)/a)*2.15),juice:D((1-t/e.ml)*1.25)}}function E1(e,s,t){const o=[0,74,256][t];if(!o)return null;const n=ce(s.seed+611),r=new zo(gt(5),ae("bubble"),o);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,e.add(r);const a=Array.from({length:o},()=>({a:n()*B,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),c=new Se,i=oe();let f,l;return(d,p,u)=>{const m=d.liquid,h=m[98]||m[101],x=Ne(d).min+1,y=u-x-1;if(r.visible=y>1.25&&Math.abs(d.tilt)<.16&&!!h,!!r.visible){r.count=o,d.lime&&!l&&(l=e.parent.getObjectByName("青柠薄轮")),d.ice&&!f&&(f=e.parent.children.filter(b=>b.name==="冰块"));for(let b=0;b<r.count;b++){const v=a[b],g=!v.anchored,w=g?(v.phase+p*v.speed*.52)%1:v.phase;let q=x+y*w;const z=v.a+d.swirl*2.7,k=(ve(d,q)-1)*(g?v.r:.984);let C=M(z)*k+.55*M(w*15+z),P=S(z)*k,F=v.b*(g?Math.min(1,w*6,(1-w)*21):.72);if(l?.visible&&b%4===1){const A=22.47*v.r;i.set(A*M(z),3.83,A*S(z)).applyQuaternion(l.quaternion).add(l.position);const j=g?w:0;C=i.x+.38*M(16*j),P=i.z,q=Z(i.y,u-.32,j),F*=1.11}else if(f?.length&&b%4===2){const A=f[b%f.length];i.set(9.28*M(z),-11.52,9.28*S(z)).applyQuaternion(A.quaternion).add(A.position),C=i.x,P=i.z,q=g?Z(i.y,u-.44,w):i.y}(q>u-.22||q<x)&&(F=0);const V=g?D((w-.937)*19):0;c.makeScale(F*(1+.51*V),F*(1-.61*V),F*(1+.51*V)),c.setPosition(C,q,P),r.setMatrixAt(b,c)}r.instanceMatrix.needsUpdate=!0}}}function H1(e,s,t){const o=Q[s.id],n=o.profile,r=H(e);r.name="液体",r.userData.part=0;const a={uPlane:{value:new xe},uFlow:{value:new xe},uRatio:{value:new xe},uRecipe:{value:new xe},uDye:{value:new xe},uHit:{value:new Ct},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new Y},uNew:{value:new Y},uBefore:{value:new Y}},c=[14,32,64][t];(s.id===103||s.id===105)&&(a.cremaCells={value:Dn()});const i=we(r,Jo(a),[[n[0][0],.01],...n],c,0,0,0,7);o.pitcher&&vn(i.geometry,+s.id);const f=[14,28,48][t],l=[2,6,20][t],d=U(r,$(f,l,()=>[0,0,0],!0),Jo(a,!0),0,0,0,8),p=new ht(new Float32Array((f+1)*(l+1)),1);d.geometry.setAttribute("rimFactor",p),d.geometry.boundingSphere=new rn(oe(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const u=t?E1(r,s,t):null;let m,h,x,y,b,v;return(g,w=0)=>{if(r.visible=g.ml>.005&&!g.removed?.includes(0),!r.visible)return;const q=g.tilt||0,z=M(q),k=S(q),C=Ue(g,q)*1e3,P=+g.lastPour,F=Y1(g,P),V=Ne(g).min,A=g.pulse||0,j=Math.abs(q)<.04&&g.jet||0,R=g.swirl||0,W=a;W.uPlane.value.set(z,k,C,Math.max(8,C-V)),W.uWidth.value=ve(g,C),W.uFlow.value.set(w,g.mix,A,g.foam||0),W.uHit.value.set(g.hit[0]*1e3,g.hit[1]*1e3),W.uRatio.value.set(F.frac,P===98?0:1,F.priorJuice,F.juice);const I=o.recipe,E=g.step+g.progress,L=I?D(1-g.reserve/I.ml):0;W.uRecipe.value.set(+g.id,E,L,g.sipCount||0);const _=I?.base||g.id,T=(g.liquid[_]||0)+(I&&g.liquid[I.id]||0);W.uOrigin.value=D(T/g.ml);const G=(g.id===103||g.id===104||g.id===105||g.id===106||g.id===107||g.id===97)&&W.uOrigin.value>.83;if(i.material.depthWrite=G,d.material.depthWrite=G,W.uDye.value.set((g.liquid[97]||0)/g.ml,(g.liquid[98]||0)/g.ml,(g.liquid[106]||0)/g.ml,R),W.uColour.value.set(Oe(g)),W.uBefore.value.set(F.prior),W.uNew.value.set(Q[P]?.color||16759360),t>0&&g.lastPour===97&&g.liquid[98]&&!m&&(m=T1(r,g,t)),t>0&&g.jet>0&&!h&&(h=B1(r,g,t)),t>0&&g.liquid[97]&&!x&&(x=L1(r,g,t)),m?.(g,w,C),u?.(g,w,C),h?.(g,w,C),x?.(g,w,C),C===y&&q===b&&!A&&!v&&!R&&!j)return;y=C,b=q,v=A+R+j;const[K,J]=N1(g,C,z,k),re=d.geometry.getAttribute("position");for(let ee=0;ee<=f;ee++){const ue=N*(ee/f-.5),be=Z(K,J,.5+.5*M(ue)),me=k*be+z*C,ke=k*C-z*be,ge=ve(g,ke);let Re=Math.sqrt(Math.max(0,ge*ge-me*me)),He=0;if(o.pitcher&&me<0&&ke>o.rim*1e3-17){const[Fe,Ve]=W1(g,me,ke);Re=Fe,He=Ve}for(let Fe=0;Fe<=l;Fe++){const Ve=M(N*(Fe/l-.5)),$e=Re*Ve+He,Je=D(Math.sqrt(Math.max(0,1-Re*Re*(1-Ve*Ve)/(ge*ge))));p.setX(Fe*(f+1)+ee,Je);const Qe=Math.hypot(me-g.hit[0]*1e3,$e-g.hit[1]*1e3),Lt=1.48*M(.47*Qe-w*18)*Math.exp(-.039*Qe),It=.36*M(.37*me+.043*$e-w*12.5)+.21*M(.39*$e+.14*me-w*9.23),Ro=.45*Je**19+(Lt*A+It*j)*(1-Je**6)-1.41*R*(1-Je)-1.77*j*Math.exp(-Qe*Qe/64);re.setXYZ(Fe*(f+1)+ee,me+z*Ro,ke+k*Ro,$e)}}re.needsUpdate=!0,p.needsUpdate=!0,d.geometry.computeVertexNormals()}}const X1={..._1,97:Yo,98:$t,99:$t,100:Or,101:r1,102:Zr,103:$t,106:Yo,107:Gr,108:Kr};function G1(e,s=2){const{root:t,base:o}=Ze("饮品 "+e.id),n=+e.id,r=H(o),a=s===2&&(n===97||n===98)?I1(o,e):null,c=(X1[n]||jo)(r,e,s),i=n===108?null:H1(r,e,s),f=g1(r,e,s),l=[99,103,104,105,106].includes(n)?R1(r,e,s):null;return n===104&&s===2&&(t.userData.reviewCut=d=>w1(t,r,e,d)),t.userData.update=(d,p=0)=>{+d.id===n&&(r.rotation.z=d.tilt||0,a?.(d),c?.(d,p),f(d,p),i?.(d,p),l?.(d,p))},t.userData.setProgress=d=>{e.progress=d,ko(e),t.userData.update(e,0)},t.userData.update(e,0),t}const Qo={73:ks,74:_s,75:Js,76:Xs,77:Ls,78:Ys,79:ir,80:jr,81:Lr,82:Yr,83:Er,84:Hr};function O1(e,s=2){Te(e);let t;if(Qo[e.id])t=n1(Qo[e.id](e,s),e,s);else if(e.id>=97&&e.id<=108)t=G1(e,s);else throw new RangeError("未知的餐品编号 "+e.id);return e.parentUid?us(t,e):e1(t,e,s)}function Z1(e,s=0){const t=+e.id;if(t===73&&s===0)return zs();const{root:o,base:n}=Ze("用过的包装");if(t===78)xn(n,1).position.set(0,5.64,0);else if(t===80)Mn(n,2);else if(t===82)qn(n,1,!0).position.y=7.31;else return $r(t,s);return o}const ta=Object.freeze(Object.defineProperty({__proto__:null,capacity:jt,cook:os,cooked:ao,drinkFinish:is,drinkTick:ls,finishHint:un,flip:es,garnish:rs,impactPoint:ns,kitchenInit:Te,kitchenModel:O1,kitchenSpecs:Q,kitchenWaste:Z1,liquidColor:Oe,pourInfo:fn,recipeWork:ko,rollAngle:So,sip:as,surfaceHeight:Ue,transfer:ss},Symbol.toStringTag,{value:"Module"}));export{ls as a,Te as b,os as c,is as d,ao as e,es as f,rs as g,un as h,ns as i,fs as j,Q as k,Oe as l,Ue as m,bs as n,ea as o,fn as p,Z1 as q,ko as r,as as s,ss as t,O1 as u,ta as v};
