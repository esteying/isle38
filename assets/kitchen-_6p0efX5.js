import{a0 as Dt,a2 as Me,$ as fe,az as to,aY as Vo,bW as Vt,bX as Rt,bY as nt,ab as Ro,bZ as Mt,aa as jo,bI as Fo,bJ as tt,U as K,ad as oo,ae as no,V as st,W as pe,aV as so,ax as rt,b_ as jt,ao as ro,b$ as ao,ay as co,aq as Ao,an as de,c0 as Ft,Y as Q,c1 as Bo,c2 as Lo,b3 as io,c3 as _o,c4 as To,as as Uo,at as Wo,au as lo,c5 as it,c6 as No,c7 as Io,a4 as fo,a6 as uo,c8 as Eo,a7 as At,am as Yo}from"./section-BznfoaNx.js";import{s as Ho}from"./pineapple-AuNc7anD.js";function ze(e,s,t,o,n,r,a=2,f={}){return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:n,seconds:r,faces:a,...f}}function Ko(e){const s=o=>{const n=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+1)];return(r[1]-n[1])/(r[0]-n[0])},t=[];for(let o=1;o<e.length;o++){const[n,r]=e[o-1],[a,f]=e[o];for(let c=0;c<4;c++){const i=c*.25,l=1-i;t.push([n+(a-n)*i,l*l*(1+2*i)*r+i*i*(1+2*l)*f+i*l*(a-n)*(l*s(o-1)-i*s(o))])}}return[...t,e.at(-1)]}function qe(e,s,t,o,n,r,a,f={}){f.pitcher&&(r=Ko(r));const[c,i]=r.at(-1);return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:["饮品"],ml:n,rim:c/1e3,radius:i/1e3,profile:r,color:a,...f}}const J={73:ze(129,77,26,["捏住角签揭开封膜"],["缺口侧","脂线侧"],6.5,2,{bare:[.113,.054,.0168]}),74:ze(91,60,18,["撒上葱盐"],["舌尖","厚切段"],7.8,2,{postGrill:!0}),75:ze(99,84,39,["添蒜蓉"],["扇贝柱","裙边"],9.3,1),76:ze(168,40,39,[],["串头肉","鸡腿肉","葱段肉","签尾肉"],3.6,4),77:ze(105,61,16,[],["卷边","颈肉"],5.2),78:ze(136,69,26,["沿骨柄抽下纸套"],["肋尖肉","肉眼","脂盖"],7.5,3),79:ze(151,76,35,["沿背线分节掀甲","挤入柠檬汁"],["虾腹","虾尾"],6.1,2,{postGrill:!0}),80:ze(84,92,42,["掀开硬盖"],["甜玉米","焦香芝士","奶油玉米"],9,1),81:ze(112,51,14,["刷上照烧汁"],["菇帽","菇身"],5.4),82:ze(129,47,16,["撕开纸腰封"],["左边一支","中间一支","右边一支"],4.7),83:ze(87,87,14,["沿果纤刷蜜"],["左瓣","前瓣","右瓣","后瓣"],4.2),84:ze(66,64,34,["在菌褶间放黄油"],["菇冠","菇柄侧"],8.3,1),97:qe(135,87,123,[],0,[[6,31],[10,35],[21,39],[37,41],[56,39.5],[78,33],[95,26.5],[105,25],[117,27],[120,28]],16753178,{spout:[-48,122,1],pitcher:!0}),98:qe(75,75,137,[],0,[[11,29.6],[13,31],[36,31.8],[104,34.4],[136,35.2]],14349815),99:qe(75,75,148,["夹入白桃片","回旋搅拌"],260,[[9,27],[12,28],[144,35]],16100420),100:qe(69,91,201,["向外扳开钢扣","向上拔出软木塞"],350,[[5,26],[11,29.5],[119,29.5],[135,26],[148,15],[155,11.5],[189,11.5]],11146300,{sealed:!0}),101:qe(63,63,123,["抬拉环 · 压下金属舌"],300,[[4,24],[10,29.8],[106,29.8],[117,25],[121,25]],16746105,{sealed:!0,spout:[-14,121,0]}),102:qe(120,106,182,["拔开椰顶拉片","撕开吸管纸套","插入粗吸管"],280,[[17,25],[33,38],[74,40],[90,33],[110,12],[115,6]],15525319,{sealed:!0,straw:!0}),103:qe(77,77,154,["沿冰块淋入浓缩","转匙搅拌"],270,[[10,29],[13,32],[54,33],[153,35]],16310980,{ice:3,sealed:!0,recipe:{step:0,id:106,ml:36}}),104:qe(124,97,66,["推奶拉花"],162,[[7,20],[9,24],[17,33],[29,39],[45,43],[64,44]],10706994,{sealed:!0,recipe:{step:0,id:103,ml:44}}),105:qe(95,95,89,["轻敲粉筛","茶筅击拂","沿杯壁淋入抹茶"],188,[[14,15],[20,27],[30,34],[43,37],[87,41]],6521396,{sealed:!0,recipe:{step:2,id:105,ml:32,base:103}}),106:qe(134,98,137,["放入方糖","转匙搅拌"],360,[[5,40],[10,45],[19,45.5],[58,38],[79,30],[105,26],[122,27],[134,31]],4922634,{spout:[-48,136,0],pitcher:!0}),107:qe(65,65,136,["旋起防拆盖","拉耳揭开内膜"],235,[[6,24],[12,29],[82,29],[95,27],[109,19],[130,18]],13152217,{sealed:!0}),108:qe(66,55,161,["撕开吸管套","拉长吸管","向下刺破铝膜"],230,[[4,28],[99,28],[112,16]],7619115,{sealed:!0,straw:!0})};J[79].bare=[.14,.086,.039];J[80].bare=[.084,.084,.042];const P=(e,s=0,t=1)=>Math.max(s,Math.min(t,e)),Xo=Math.PI*2,Fe=1e-8,Te=e=>Number.isFinite(e)?e:0;function Ce(e){const s=J[e.id];return s&&(e.seed??(e.seed=1),e.progress??(e.progress=0),e.step??(e.step=0),e.removed??(e.removed=[]),s.faces?(e.face??(e.face=0),e.heat??(e.heat=Array(s.faces).fill(0)),e.sears??(e.sears=[]),e.fat??(e.fat=1),e.moisture??(e.moisture=[1,1,1,1].slice(0,s.faces)),e.drips??(e.drips=0),e.temp??(e.temp=0)):(e.ml??(e.ml=e.liquid?Object.values(e.liquid).reduce((t,o)=>t+o,0):s.ml),e.liquid??(e.liquid=e.ml>0?{[s.recipe?.base||e.id]:e.ml}:{}),e.ice??(e.ice=s.ice||0),e.lime??(e.lime=!1),e.mix??(e.mix=1),e.tilt??(e.tilt=0),e.foam??(e.foam=0),e.swirl??(e.swirl=0),e.lastPour??(e.lastPour=+e.id),e.pulse??(e.pulse=0),e.jet??(e.jet=0),e.lipWet??(e.lipWet=0),e.hit??(e.hit=[0,0]),e.sipCount??(e.sipCount=0),e.lime&&(e.limeSettled??(e.limeSettled=e.ml>146||e.sipCount>0)),s.recipe&&(e.reserve??(e.reserve=e.ml<=0&&e.step>s.recipe.step?0:s.recipe.ml),Bt(e)))),e}function Bt(e){const s=J[e.id]?.recipe;if(!s||e.ml==null||e.reserve==null)return 0;const t=P(e.step+e.progress-s.step),o=s.ml*P((t-.13)/.8),n=Math.min(e.reserve,Math.max(0,o-(s.ml-e.reserve)),Math.max(0,at(e)-e.ml));if(n>Fe&&(e.ml+=n,e.reserve-=n,e.reserve<Fe&&(e.reserve=0),e.liquid[s.id]=(e.liquid[s.id]||0)+n,e.lastPour=s.id,e.pulse=1,e.mix=0),+e.id==103&&e.step>0){const r=P(e.step-1+e.progress);r>(e.stirred||0)&&(e.mix=Math.max(e.mix,r),e.stirred=r,e.swirl=1)}return n>Fe?n:0}function zt(e){const s=J[e.id]?.faces;return!!s&&e.heat?.length>=s&&e.heat.slice(0,s).every(t=>t>=1)}function Go(e){Ce(e);const s=J[e.id]?.faces||1;return s<2||!J[e.id].postGrill&&e.step<J[e.id].steps.length?!1:(e.face=(e.face+1)%s,!0)}function Lt(e){const s=e.face||0;return+e.id==76?s*Math.PI/2:s===2?Math.PI/2:s*Math.PI}function Zo(e,s){const t=i=>(Te(i)/.012%1+1)%1,o=t(e.x),n=t(e.z),r=Te(e.angle)%Xo,a=e.face,f=(i,l)=>Math.min(Math.abs(i-l),1-Math.abs(i-l))<.035;let c=e.sears.find(i=>i.f===a&&Math.abs(i.a-r)<.014&&f(i.x,o)&&f(i.z,n));if(!c){if(c={f:a,a:r,x:o,z:n,d:0},+e.id==73){const i=P(.5*(e.heat[0]+e.heat[1]-s));c.sx=1-.05*i,c.sz=1-.085*i}if(e.sears.push(c),e.sears.length>48){let i=0;for(let l=1;l<e.sears.length-1;l++)e.sears[l].d<e.sears[i].d&&(i=l);e.sears.splice(i,1)}}c.d+=s}function Oo(e,s,t=1,o=!1){Ce(e);const n=J[e.id];if(!n?.faces||!n.postGrill&&e.step<n.steps.length||s<=0)return{ready:!1,drip:!1,sizzle:0};const r=zt(e),a=e.face,f=P(Math.hypot(Te(e.x),Te(e.z))/.17),c=P(t)*(1.08-.48*f*f);e.temp+=(c-e.temp)*(1-Math.exp(-s*(c>e.temp?1.05:.32)));const i=c*(a===2&&+e.id==78?2.9:1)/n.seconds,l=e.heat[a],u=Math.max(0,Math.min(s*i,(o?1.22:3)-l));e.heat[a]=l+u,u>0&&(Zo(e,u),e.moisture[a]=Math.exp(-1.5*e.heat[a]));const d=e.fat,p=e.id>=81?.085:e.id===75?.21:.32;e.fat=Math.max(.02,e.fat-p*u*P((e.heat[a]-.18)*2.8));const m=Math.max(0,Math.floor((1-e.fat)*15)-Math.floor((1-d)*15));return e.drips+=m,{ready:!r&&zt(e),drip:m>0,sizzle:P(e.temp*(e.moisture[a]*.75+e.fat*.25)),burnt:e.heat[a]>=1.68}}const lt=new Map;function Pe(e){const s=+(e?.id??e);if(lt.has(s))return lt.get(s);const t=J[s].profile,o=[];let n=0;for(let a=1;a<t.length;a++){const[f,c]=t[a-1],[i,l]=t[a],u=Math.ceil(i-f),d=(i-f)/u;for(let p=0;p<u;p++){const m=f+(p+.5)*d,h=c+(l-c)*(p+.5)/u,x=Math.PI*h*h*d*.001;n+=x,o.push({y:m,r:h,dv:x,dy:d,ml:n})}}const r={samples:o,ml:n,min:t[0][0],max:t.at(-1)[0],radius:Math.max(...t.map(a=>a[1]))};return lt.set(s,r),r}function ge(e,s){const t=J[e.id].profile;if(s<=t[0][0])return t[0][1];for(let o=1;o<t.length;o++)if(s<=t[o][0]){const[n,r]=t[o-1],[a,f]=t[o];return r+(f-r)*(s-n)/(a-n)}return t.at(-1)[1]}function po(e,s,t,o){let n=0;for(const r of e){const a=(o-r.y*t)/(s*r.r);a>=1?n+=r.dv:a>-1&&(n+=r.dv*(Math.acos(-a)+a*Math.sqrt(1-a*a))/Math.PI)}return n}function mo(e){return(e.ice||0)*11.85+(e.lime?7.1:0)}function at(e,s=e.tilt||0){const t=Pe(e);let o=t.ml;if(Math.abs(s)>1e-5){const n=Math.abs(Math.sin(s)),r=Math.cos(s),a=J[e.id];o=po(t.samples,n,r,(r*a.rim-n*a.radius)*1e3)}return Math.max(0,o-mo(e))}function Ve(e,s=e.tilt||0){const t=Pe(e),o=P(e.ml+Math.min(mo(e),e.ml*1.2),0,t.ml);if(Math.abs(s)<1e-5){if(!o)return t.min/1e3;const c=t.samples.find(i=>i.ml>=o);return(c?c.y+c.dy*(.5+(o-c.ml)/c.dv):t.max)/1e3}const n=Math.abs(Math.sin(s)),r=Math.cos(s);let a=Math.min(t.min*r,t.max*r)-n*t.radius,f=Math.max(t.min*r,t.max*r)+n*t.radius;for(let c=0;c<17;c++){const i=(a+f)/2;po(t.samples,n,r,i)<o?a=i:f=i}return(a+f)/2e3}function Ue(e){const s=J[e?.id];return!!s?.profile&&!(e.crushed>0)&&(!s.sealed||(e.step||0)>=s.steps.length)}function Ae(e){let s=0,t=0,o=0,n=0;for(const[r,a]of Object.entries(e.liquid||{})){const f=J[r]?.color||16776426,c=a*(+r==98?.18:+r==106?4.3:+r==105?3.8:1);s+=(f>>>16)*c,t+=(f>>>8&255)*c,o+=(f&255)*c,n+=c}return n?Math.round(s/n)<<16|Math.round(t/n)<<8|Math.round(o/n):J[e.id]?.color}function ho(e,s=e.tilt||0){Ce(e);const t=J[e.id],[o,n,r]=t.spout||[-t.radius*1e3,t.rim*1e3,0],a=Math.sin(s),f=Math.cos(s),c=(o*f-n*a)/1e3,i=(o*a+n*f)/1e3,l=+e.id==101?.0209:t.radius,u=+e.id==107?.0036:0,d=Math.max(0,Ve(e,s)-(t.rim*f-l*a)-u),p=Math.sqrt(2*9.81*d),m=Math.min(.68,p*.62),h=P(s-1.06,0,1.2),x=!Ue(e)||t.straw||e.ml<Fe||d<5e-5?0:Math.min(135,p*(t.pitcher?156:e.id==107?48:93))*P(e.ml/8,.32,1);return{x:c,y:i,z:r/1e3,vx:-m*Math.cos(h),vy:-.03-m*Math.sin(h),vz:0,rate:x,color:Ae(e)}}function Jo(e,s,t){const o=Ve(s,0),n=t.y+o,r=(e.vy+Math.sqrt(e.vy*e.vy+19.62*Math.max(0,e.y-n)))/9.81,a=e.x+e.vx*r-t.x,f=e.z+e.vz*r-t.z,c=Math.max(.001,ge(s,o*1e3)*.001-.00128),i=Math.min(1,c/Math.max(1e-4,Math.hypot(a,f))),l=t.angle||0,u=Math.cos(l),d=Math.sin(l);return[i*(a*u-f*d),i*(a*d+f*u)]}function _t(e,s){const t=P(s,0,e.ml);if(!t)return 0;const o=(e.ml-t)/e.ml;for(const n in e.liquid)e.liquid[n]*=o,e.liquid[n]<Fe&&delete e.liquid[n];return e.ml=Math.max(0,e.ml-t),e.ml<Fe&&(e.ml=0),t}function Qo(e,s,t,o=0,n=0){const r=typeof e=="number";if(!r&&e&&Ce(e),s&&Ce(s),e===s||!e||!Number.isFinite(t)||t<=0||!r&&(!Ue(e)||J[e.id].straw))return{sent:0,added:0,spill:0};const a=Math.min(t,r?t:e.ml),f=s&&Ue(s)?Math.min(a,Math.max(0,at(s)-s.ml)):0;if(f>Fe){const c=r?{[e]:f}:e.liquid,i=r?f:e.ml;let l=e.id||e,u=0;for(const[h,x]of Object.entries(c))s.liquid[h]=(s.liquid[h]||0)+f*x/i,x>u&&(l=+h,u=x);s.ml>0&&Object.keys(s.liquid).length>1&&(s.lastPour!==l?s.mix=0:s.mix=Math.max(0,s.mix-f*.001)),s.lastPour=l,s.hit=[Te(o),Te(n)],s.ml+=f,s.lime&&s.ml>146&&(s.limeSettled=!0),s.pulse=1,s.jet=P(Math.max(s.jet,.58+Math.min(.42,f*.17)));const d=Math.hypot(s.hit[0],s.hit[1]),p=1-.78*P(d/J[s.id].radius)**2,m=(s.liquid[98]||s.liquid[101]||0)>0;s.foam=P(s.foam+f*p*(m?.009:.001)*(s.ice?1.26:.68))}return r||(_t(e,a),a>Fe&&(e.lipWet=1)),{sent:a,added:f,spill:a-f}}function $o(e,s){Ce(e);const t={spill:0,changed:!1};if(!Ue(e))return t;if(s==="stir")e.swirl=1,e.mix=P(e.mix+.35);else{if(J[e.id].radius<.024)return t;if(s==="ice"&&e.ice<3)e.ice=3,e.dropIce=.57;else if(s==="lime"&&!e.lime)e.lime=!0,e.limeSettled=e.ml>146,e.dropLime=.42;else return t}return e.pulse=1,{changed:!0,spill:_t(e,Math.max(0,e.ml-at(e)))}}function en(e,s=32){return Ce(e),!Ue(e)||!Number.isFinite(s)||s<=0||e.ml<=0||e.strawY!=null&&e.strawY>Ve(e)?0:(e.sipCount++,e.pulse=1,_t(e,s))}const tn={99:["舀起白桃片","再舀一片白桃","舀起杯底的白桃"],101:["捏扁空罐"],102:["移开吸管，掀开椰顶","沿内壁刮取椰肉"],107:["刮取瓶壁的酸奶","舀起瓶底的蓝莓"],108:["沿折线压扁纸盒"]};function xo(e){return!e||!Ue(e)||e.ml>.005||e.step<J[e.id].steps.length?"":tn[e.id]?.[e.finishStep||0]||""}function on(e){const s=xo(e);return s?(e.finishStep=(e.finishStep||0)+1,(+e.id==101||+e.id==108)&&(e.crushed=.01),+e.id==102&&e.finishStep===1&&(e.lidLift=.01),s):""}function nn(e,s){!J[e.id]?.profile||s<=0||(e.ml==null&&Ce(e),e.dropIce>0&&(e.dropIce=Math.max(0,e.dropIce-s)),e.dropLime>0&&(e.dropLime=Math.max(0,e.dropLime-s)),e.crushed&&(e.crushed=P(e.crushed+s*2.23)),e.lidLift&&(e.lidLift=P(e.lidLift+s*1.47)),e.mix=P(1-(1-e.mix)*Math.exp(-s*(.12+e.swirl*2.5))),e.pulse=Math.max(0,e.pulse-s*1.5),e.jet=Math.max(0,(e.jet||0)-s*3.91),e.lipWet=Math.max(0,(e.lipWet||0)-s*.286),e.foam=Math.max(0,e.foam-s*.15),e.swirl=Math.max(0,e.swirl-s*.65))}function sn(e,s){const t=[];function o(n){if(n.visible){if(n.userData.part===s){t.push(n);return}for(const r of n.children)o(r)}}return o(e),t}function Zs(e,s){const t=new Dt;e.updateWorldMatrix(!0,!0);const o=new Me().copy(e.matrixWorld).invert(),n=new Me,r=new fe;for(const c of sn(e,s))c.traverseVisible(i=>{if(!i.geometry||i.userData.fx)return;n.multiplyMatrices(o,i.matrixWorld);const l=i.geometry.attributes.position;for(let u=0;u<l.count;u++)i.isMesh?i.getVertexPosition(u,r):r.fromBufferAttribute(l,u),t.expandByPoint(r.applyMatrix4(n))});if(t.isEmpty())return null;const a=t.getCenter(new fe),f=t.getSize(new fe);return{center:{x:a.x,y:t.min.y,z:a.z},size:[f.x,f.z,f.y].map(c=>Math.max(.002,c))}}function rn(e,s){const t=new to;if(t.name=e.name+" · 分切",s.empty)return t;function o(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const f of[...a.children])o(f)||a.remove(f);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!o(e))return t;const n=new Dt;e.updateWorldMatrix(!0,!0);const r=new fe;if(e.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let f=0;f<a.geometry.attributes.position.count;f++)a.isMesh?a.getVertexPosition(f,r):r.fromBufferAttribute(a.geometry.attributes.position,f),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);e.position.set(-a.x,-n.min.y,-a.z)}return t.add(e),t.userData={...e.userData},t}const j=Math.PI,B=j*2,v=Math.sin,S=Math.cos,se=(e=0,s=0,t=0)=>new fe(e,s,t),Z=(e,s,t)=>e+(s-e)*t;function oe(e){let s=e|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function De(e){return e.userData.shared=!0,e}function I(e=null,s=0,t=0,o=0){const n=new to;return n.position.set(s,t,o),e&&e.add(n),n}function Be(e){const s=I(),t=I(s);return s.name=e,t.scale.setScalar(.001),{root:s,base:t}}function ye(e,s,t,o=0,n=0,r=0){if(s.removed?.includes(t))return null;const a=I(e,o,n,r);return a.userData.part=t,a.name="bite-"+t,a}function X(e,s=.45,t=0,o={}){const n=new Vo({color:e,roughness:s,metalness:t,...o});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const ft=new Map;function E(e,s=.45,t=0){const o=[e,s,t].join();return ft.has(o)||ft.set(o,De(X(e,s,t))),ft.get(o)}function W(e,s,t,o=0,n=0,r=0,a=0){const f=new Ro(s,typeof t=="number"?E(t):t);return f.position.set(o,n,r),f.renderOrder=a,e?.add(f),f}function me(e,s=48,t=0,o=B){return new Fo(e.map(([n,r])=>new tt(r,n)),s,t,o)}function he(e,s,t,o=48,n=0,r=0,a=0,f=0){return W(e,me(t,o),s,n,r,a,f)}function $(e,s,t,o,n,r=48,a=0,f=0,c=0,i=6){const l=W(e,new Vt(t,o,i,r),s,a,n,f,c);return l.rotation.x=-j/2,l}function ke(e,s,t,o,n,r,a,f=18,c=0,i=t){return W(e,new Mt(t,i,o,f),s,n,r,a,c)}function ue(e,s,t,o,n,r=0,a=0,f=0,c=0,i=0,l=2){return W(e,c?new Rt(t,o,n,l,c):new nt(t,o,n),s,r,a,f,i)}const ut=new Map;function He(e){return ut.has(e)||ut.set(e,De(new so(1,e,Math.max(4,Math.round(e*.68))))),ut.get(e)}function Se(e,s,t,o,n,r,a,f,c=12,i=0){const l=W(e,He(c),s,t,o,n,i);return l.scale.set(r,a,f),l}function ve(e,s,t,o,n=18,r=6,a=!1,f=0){const c=new rt(t.map(i=>i.isVector3?i:se(...i)),a);return W(e,new jt(c,n,o,r,a),s,0,0,0,f)}function Ke(e,s,t,o){const n=new st;return n.setAttribute("position",new pe(e,3)),s&&n.setIndex(s),t&&n.setAttribute("uv",new pe(t,2)),o&&n.setAttribute("color",new pe(o,3)),n.computeVertexNormals(),n}function O(e,s,t,o=!1){const n=[],r=[],a=[];for(let f=0;f<=s;f++)for(let c=0;c<=e;c++){const i=c/e,l=f/s;if(n.push(...t(i,l,c,f)),a.push(i,l),c===e||f===s)continue;const u=f*(e+1)+c,d=u+1,p=u+e+1,m=p+1;o?r.push(u,p,d,d,p,m):r.push(u,d,p,d,m,p)}return Ke(n,r,a)}function _e(e,s){const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=s(t.getX(o),t.getY(o),t.getZ(o),o);t.setXYZ(o,...n)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function ne(e,s,t,o=0){if(!t.length)return null;const n=jo(t,!1);for(const r of t)r.userData.shared||r.dispose();return W(e,n,s,0,0,0,o)}function ie(e,s,t,o,n=6,r=0,a=null){if(t<=0)return null;const f=a||He(n),c=f.getAttribute("position"),i=[],l=[],u=[],d=new Me,p=new oo,m=new no,h=se(),x=se(),M=se(),b=new K;for(let y=0;y<t;y++){const g=o(y);if(!g)continue;const[z,w,q,k,D=k,V=k,C=0,R=0,F=0,A]=g,L=i.length/3;d.compose(h.set(z,w,q),p.setFromEuler(m.set(C,R,F)),x.set(k,D,V)),A!=null&&b.set(A);for(let N=0;N<c.count;N++)M.fromBufferAttribute(c,N).applyMatrix4(d),i.push(M.x,M.y,M.z),A!=null&&u.push(b.r,b.g,b.b);if(f.index)for(const N of f.index.array)l.push(N+L)}return i.length?W(e,Ke(i,l.length?l:null,null,u.length?u:null),s,0,0,0,r):null}function an(e,s,t,o=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=o;a++){const f=(r+a/o)*j/2;n.push([(r===0||r===3?1:-1)*(e*.5-t)+t*S(f),(r<2?1:-1)*(s*.5-t)+t*v(f)])}return n}function Et(e,s,t,o=4){const n=t.map(([a,f,c,i])=>an(f,c,i,o).map(([l,u])=>[l,a,u])),r=n[0].length;return W(e,O(r,n.length-1,(a,f,c,i)=>n[i][c%r],!0),s)}let $e;function We(){if($e)return $e;const e=256,s=oe(18301),t=new Uint8Array(e*e*4),o=Float32Array.from({length:65536},s),n=(f,c)=>o[(f&255)+((c&255)<<8)];function r(f,c,i){const l=Math.floor(f/i),u=Math.floor(c/i),d=e/i-1;let p=f/i-l,m=c/i-u;return p=p*p*(3-2*p),m=m*m*(3-2*m),Z(Z(n(l,u),n(l+1&d,u),p),Z(n(l,u+1&d),n(l+1&d,u+1&d),p),m)}for(let f=0;f<e;f++)for(let c=0;c<e;c++){const i=(f*e+c)*4,l=r(c,f,16),u=r(c,f,8),d=r(c,f,4),p=r(c,f,2);t[i]=Math.round(255*(.35*l+.23*u+.21*d+.13*p+.08*s())),t[i+1]=Math.round(255*(.35*d+.35*p+.3*s())),t[i+2]=Math.round(255*s()),t[i+3]=255}const a=De(new ro(t,e,e));return a.generateMipmaps=!0,a.minFilter=ao,a.magFilter=co,a.wrapS=a.wrapT=Ao,a.needsUpdate=!0,$e=a,$e}const qt=new WeakMap,cn=`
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
`,ln=`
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
`,fn=`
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
`;function H(e,s={}){const{pine:t=!1,rough:o=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:f=1,dots:c=.14,roasted:i=null,grate:l=.75,pigment:u=1,char:d=1,fibre:p=0,cutAt:m=1e4,toast:h=.25,rate:x=1,extra:M={}}=s,b=X(e,o,n,M),y=i!=null,g={qField:{value:We()},qTexture:{value:new de(r,a,f,c)},qHeat:{value:new de(0,0,0,0)},qStyle:{value:new de(0,l,u,d)},qSection:{value:new de(p,m,h,x)},qRoast:{value:new K(i??e)}};return y&&(g.qPoses={value:Array.from({length:8},()=>new de)},g.qTime={value:Array.from({length:8},()=>new de(0,0,0,0))},qt.set(b,g)),b.customProgramCacheKey=()=>t?"isle38-pineapple":y?"isle38-searing-2":"isle38-grain-2",b.onBeforeCompile=z=>{Object.assign(z.uniforms,g);const w=(t?`#define HONEY_RING
`:"")+(y?`#define GRATE
`:"")+cn;z.vertexShader=w+(y?`attribute vec3 qRest; attribute vec3 qN;
`:"")+z.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),z.fragmentShader=w+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ln).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.085*qTexture.y+.14*qShade+.19*qNoise,.115,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+(qFieldV.gbr-.5)*qTexture.x*.39+qLift*qSection.x*vec3(.45,.29,.67));
      `).replace("#include <opaque_fragment>",fn)},b}function un(e,s){e.updateWorldMatrix(!0,!0);const t=new Me().copy(e.matrixWorld).invert(),o=new Set;e.traverse(r=>{if(!r.isMesh||!qt.has(r.material))return;o.add(qt.get(r.material)),(r.geometry.userData.shared||r.geometry.hasAttribute("qRest"))&&(r.geometry=r.geometry.clone(),delete r.geometry.userData.shared);const a=r.geometry,f=new Me().multiplyMatrices(t,r.matrixWorld),c=new Ft().getNormalMatrix(f);a.setAttribute("qRest",a.attributes.position.clone().applyMatrix4(f)),a.setAttribute("qN",a.attributes.normal.clone().applyNormalMatrix(c))});const n=J[s.id].faces;return r=>{if(!o.size)return;const a=r.heat,f=r.sears.length>8?[...r.sears].sort((c,i)=>i.d-c.d).slice(0,8):r.sears;for(const c of o){c.qStyle.value.x=n,c.qHeat.value.set(a[0],a[1]||0,a[2]||0,a[3]||0);for(let i=0;i<8;i++){const l=f[i];if(!l){c.qTime.value[i].set(0,0,0,0);continue}const u=n===4?l.f*j*.5:l.f===2?j*.5:l.f*j;c.qPoses.value[i].set(S(l.a),v(l.a),l.x,l.z),c.qTime.value[i].set(l.d,S(u),v(u),0)}}}}function pn(e){const s=Math.max(.27,Math.hypot(e.vx,e.vy,e.vz));return P(Math.sqrt(e.rate*1e-6/(Math.PI*s)),.001,.009)}function dn(e=!1){const s=X(16755752,.14,.017,{side:Q,transparent:!0,opacity:.97,envMapIntensity:1.21}),t=new de,o=new de,n=new de(0,1,1,Number(e));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,f=1)=>{const c=r.color??16753178,i=c===14349311||c===14349815,l=c>>>16&255,u=c>>>8&255,d=c&255,p=P((l-d-73)/142)*P((u-60)/71);s.color.setHex(c),s.opacity=i?.54:.945,s.emissive.copy(s.color).multiplyScalar(i?.064:.156),t.set(r.x||0,r.y||0,r.z||0,a||0),o.set(r.vx||0,r.vy||0,r.vz||0,P((r.rate||0)/98)),n.set(Number(i),p,f,Number(e))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:t},r.uniforms.uJetVelocity={value:o},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:We()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const pt=new Map;function mn(e){const s=(e>>>0)%13;if(pt.has(s))return pt.get(s);const t=oe(12733+s*7997),o=512,n=256,r=new Uint8Array(o*n*4),a=new Float32Array(o*n);function f(m,h,x,M){const b=Math.max(0,Math.floor(m-x-1)),y=Math.min(o-1,m+x+1),g=Math.max(0,Math.floor(h-x-1)),z=Math.min(n-1,h+x+1);for(let w=g;w<=z;w++)for(let q=b;q<=y;q++){const k=P((x+.8-Math.sqrt((q-m)*(q-m)+(w-h)*(w-h)))/1.5);a[w*o+q]=Math.max(a[w*o+q],M*k)}}function c(m,h,x,M,b,y,g){const z=x;let w=0;const q=1.12;for(let k=0;k<M;k+=q){w=w*.72+(t()-.5)*.55,x=Z(x,z,.082)+.25*w,m+=S(x)*q,h+=v(x)*q;const D=b*(1-k/M)**.72*(.76+.22*S(k*.13)+t()*.25);f(m,h,Math.max(.14,D),g),y>0&&k>4&&t()<.034&&c(m,h,x+(t()>.5?-1:1)*(.48+t()*.72),M*(.1+.38*t()),D*.48,y-1,g*.95)}}const i=n*(.55+t()*.14);c(o+2,i,j+.24,392,7.7,2,.99),c(o*.8,i-20,j+.94,163,5.6,2,.96),c(o*.67,i-39,j-.79,219,4.8,2,.96),c(o+5,n*.075,j-.03,540,9,2,.98),c(-5,n*.906,.04,560,8,2,.95);for(let m=0;m<60;m++)c(t()*o,t()*n,(t()>.52?-1:1)*(.22+t()*1.05),22+t()*96,.55+t()**2*3.1,1,.45+t()*.53);for(let m=0;m<108;m++){const h=(t()>.51?1:-1)*(.45+t()*.78);c(t()*o,t()*n,h,13+t()*47,.54+t()**2*1.64,1,.27+t()*.52)}for(let m=0;m<1e3;m++){const h=t()*o,x=t()*n,M=t()**4*1.35;M>.12&&f(h,x,M,.22+t()*.62)}const l=Array.from({length:4096},t),u=(m,h)=>l[m*13+h*67&4095];function d(m,h){const x=Math.floor(m),M=Math.floor(h),b=m-x,y=h-M;return Z(Z(u(x,M),u(x+1,M),b),Z(u(x,M+1),u(x+1,M+1),b),y)}for(let m=0;m<n;m++)for(let h=0;h<o;h++){const x=m*o+h,M=h+3*d(.05*h,.052*m)+2*v(m*.19+h*.014),b=m+7*v(h*.027+m*.011)+4*d(h*.024,m*.057)+1.15*d(h*.15,m*.25),y=P(Math.round(m+(d(h*.09,m*.15)-.5)*3),0,n-1)*o+P(Math.round(h+(d(h*.16,m*.06)-.5)*3),0,o-1),g=.36*d(.018*M,.03*b)+.26*d(.037*M,.095*b)+.27*d(.09*M,.44*b)+.11*t(),z=.57*d(.075*M,.53*b)+.23*d(.18*M,.23*b)+.2*t();r[4*x]=Math.round(255*a[y]),r[4*x+1]=Math.round(255*g),r[4*x+2]=Math.round(255*P(.6*z+.3*g+.1*a[y])),r[4*x+3]=255}const p=De(new ro(r,o,n));return p.generateMipmaps=!0,p.minFilter=ao,p.magFilter=co,p.wrapS=p.wrapT=Bo,p.needsUpdate=!0,pt.set(s,p),p}const Yt=`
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
`,hn=`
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

`;function xn(e){const s=X(16777215,.34);s.bumpMap=mn(e.seed),s.bumpScale=.72,s.envMapIntensity=.79;const t={uRoast:{value:new tt},uHeld:{value:0},uShine:{value:0},uMuscle:{value:s.bumpMap},uMoist:{value:We()},uPoses:{value:Array.from({length:10},()=>new de)},uMoisture:{value:new tt(1,1)},uContact:{value:Array.from({length:10},()=>new de)}};s.customProgramCacheKey=()=>"isle38-muscle-3",s.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=Yt+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),n.fragmentShader=Yt+n.fragmentShader.replace("#include <color_fragment>",hn).replace("#include <normal_fragment_maps>",`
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
      `)};function o(n){t.uRoast.value.set(n.heat[0],n.heat[1]),t.uMoisture.value.fromArray(n.moisture),t.uHeld.value=n.step?(+n.held||0)*(n.face?-1:1):0,t.uShine.value=P(Math.max(...n.heat)*1.05)*n.fat;const r=n.sears.length>10?[...n.sears].sort((a,f)=>f.d-a.d).slice(0,10):n.sears;for(let a=0;a<10;a++){const f=r[a];f&&t.uPoses.value[a].set(S(f.a),v(f.a),f.x,f.z),t.uContact.value[a].set(f?.d||0,f?.f||0,f?.sx||1,f?.sz||1)}}return o(e),{m:s,update:o,sag:t.uHeld}}function St(e,s,t){const o=e%77,r=(20.68+4.59*s+1.27*v(s*7+o))*t+2.07*v(6*s+o)+.67*v(17*s+t*5+o)+.31*v(72*s-t*4)+.19*S(127*s+t*7);let a=-55.5+111*s;const f=Math.max(0,1-Math.abs(s-.5)*2),c=Math.max(0,Math.abs(t)-.69)/.31,i=Math.max(0,1-Math.abs(t-.21)*4.18);return a+=((.84*v(4*t+o)+2.21*t+7.16*i)*(1-s)+1.16*v(7*t)*s)*(1-f),a+=Math.sign(.5-s)*c*c*4*(1-f)**4,[a,r]}function kt(e,s,t){const o=t%37;return 6.08+.53*v(.076*e+.063*s+o)+.37*v(.12*s-.05*e+o)+.29*S(.39*s+.18*e)+.17*S(.63*s+.4*e)*v(.31*s+.67*e)+.11*v(1.05*e+.8*s)}function gn(e,s,t,o,n){const r=o*.5,a=r+.5,f=[5,14,38][n],c=[8,17,43][n],i=[2,4,8][n],l=[],u=[],d=[];function p(x,M,b,y=!1){const g=l.length/3;for(let z=0;z<=M;z++)for(let w=0;w<=x;w++){const[q,k,D]=b(w/x,z/M),[V,C]=St(t,q,k),R=P(Math.min(q,1-q)*24.3),F=P((1-Math.abs(k))*5.87),L=1.62*(1-Math.min(R,F))**1.76,N=kt(V,C,t),_=.29*v(.53*V+.39*C+.29*D)+.27*S(.31*V-.71*C+1.24*D)+.22*v(.19*V+.26*C),G=(N-L)*D+.16*v(.24*V+.17*C),U=Math.max(0,1-D*D)**.64,T=V+(1-R)*U*Math.sign(q-.5)*(1.18+_),Y=C+(1-F)*U*Math.sign(k)*(1.29+_);if(l.push(T,G,Y),u.push((T+56)/112,(Y+27+G*.5)/54),w===x||z===M)continue;const re=g+(x+1)*z+w,ae=re+1,te=re+x+1,ce=te+1;y?d.push(re,te,ae,ae,te,ce):d.push(re,ae,te,ae,ce,te)}}for(const x of[-1,1])p(f,c,(M,b)=>[Z(r,a,M),b*2-1,x],x>0),p(f,i,(M,b)=>[Z(r,a,M),x,b*2-1],x<0);p(c,i,(x,M)=>[o?a:r,x*2-1,M*2-1],!!o);const m=d.length;p(c,i,(x,M)=>[.5,x*2-1,M*2-1],!o);const h=Ke(l,d,u);if(h.userData.exterior=m,n){const x=h.attributes.normal,M=new Map,b=new fe,y=new fe;for(let g=0;g<l.length;g+=3){if(Math.abs(l[g])<.001)continue;const z=Math.round(l[g]*10)+","+Math.round(l[g+1]*10)+","+Math.round(l[g+2]*10),w=M.get(z);w?w.push(g/3):M.set(z,[g/3])}for(const g of M.values())if(!(g.length<2)){b.set(0,0,0);for(const z of g)b.add(y.fromBufferAttribute(x,z));b.normalize();for(const z of g)x.setXYZ(z,b.x,b.y,b.z)}}return W(e,h,s)}function go(e,s,t=!1){const o=I(e),n=E(10081724,.29);if(Et(o,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Et(o,E(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])ue(o,E(8568739,.38),94,.85,1,0,3.57,r,.3);if(t){const r=oe(1723);ie(o,X(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return o}function vo(e,s,t=!1){const o=I(e),n=X(15268340,.09,.39,{transparent:!0,opacity:.15,side:Q,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=d=>{d.vertexShader=`varying vec2 kUV;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      kUV=uv;
    `),d.fragmentShader=`varying vec2 kUV;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const r=I(o);ue(r,E(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let d=0;d<(s?3:1);d++)ue(r,16775145,.52,.28,7,1+d*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,f=s?9:3,c=W(o,O(a,f,()=>[0,0,0],!0),n,0,0,0,9);c.frustumCulled=!1,c.userData.handle="peel";const i=W(o,O(a,1,()=>[0,0,0],!0),X(16318460,.13,.19,{transparent:!0,opacity:.65,side:Q}),0,0,0,10);i.frustumCulled=!1;let l=-1;function u(d){const p=t?1:P(d);if(l===p)return;l=p;function m(h,x){const M=1-p,b=(x-.5)*73,y=126-4.5*Math.max(0,Math.abs(x-.5)*10-4)**2,g=t?21:0;if(h<=M){const C=Math.max(0,Math.abs(x-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),R=.161*v(13.25*h+4.61*x)*v(8.41*x)+2.45*C*S(81.82*x+37.15*h);return[(h-.5)*y,19.55+v(j*h)*(.34*v(5*x)-.8)+R,b]}const z=(h-M)*y,w=7.2+.025*z,q=(M-.5)*y,k=z/w,D=w*v(k),V=w*(1-S(k));return[q+D-z*.09+g,19.7+V+v(b*.9+z*.3)*p*.62-(t?15:0),b]}for(const[h,x,M]of[[c,f,!1],[i,1,!0]]){const b=h.geometry.attributes.position;for(let y=0;y<=x;y++)for(let g=0;g<=a;g++)b.setXYZ(y*(a+1)+g,...m(g/a,M?.986+.014*y:y/f));b.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...m(1,.81)),r.rotation.z=p*126/(7.2+.025*p*126)}return u(0),u}function vn(e=2){const{root:s,base:t}=Be("薄荷色生食托 · 余膜");return go(t,e,!0),vo(t,e,!0),s}function Ht(e,s){const t=e.onBeforeCompile,o=e.customProgramCacheKey();return e.customProgramCacheKey=()=>o+"-flex",e.onBeforeCompile=n=>{t(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},e}function Kt(e,s,t){const o=I(e),{m:n,update:r,sag:a}=xn(s),f=[],c=[];for(let l=0;l<2;l++){const u=ye(o,s,l);if(u&&(c.push(gn(u,n,s.seed,l,t)),t>0)){const d=oe(s.seed+193*l);ie(u,Ht(X(16768931,.49),a),t===2?8:3,()=>{const[p,m]=St(s.seed,l*.5+(l===0?.29:.015)+d()*.19,d()*.47-.236);return[p,kt(p,m,s.seed)+.19,m,.55,.31,1.28,d()*.2,d()*j,d()*.26]},6);for(let p=0;p<2;p++){const m=ie(u,Ht(wn(),a),t===2?48:8,()=>{const[h,x]=St(s.seed,l*.5+.03+d()*.43,d()*1.55-.775),M=.22+d()**2*.91;return[h,(kt(h,x,s.seed)+.062)*(p?1:-1)+.16*v(.24*h+.17*x),x,M,.54*M,M*.79,0,d()*j]},6,3);f.push({drops:m,k:p})}}}if(c.length===2){yn(c[0],c[1]);for(const l of c)l.geometry.setDrawRange(0,l.geometry.userData.exterior);e.userData.openCut=()=>{for(const l of c)l.geometry.setDrawRange(0,1/0)}}let i=0;return e.userData.lift=l=>{a.value=i*l},l=>{i=l.step?l.face?-1:1:0,r(l);const u=P((l.heat[0]+l.heat[1])*.5);o.rotation.x=Lt(l),o.scale.set(1-.05*u,1+.065*u,1-.085*u),o.position.y=7.1+1.17*u;for(const{drops:d,k:p}of f)d.visible=l.heat[p]>.145,d.material.opacity=P((l.heat[p]-.14)*1.42,0,.81)*P(l.fat*2.62)}}function bn(e,s=2){const{root:t,base:o}=Be("雪花牛小排");if(e.displayStack){for(let c=0;c<3;c++){const i=I(o,(1-c)*8,3.2+c*10.7,(1-c)*29);i.rotation.y=(c-1)*.16,i.rotation.x=.129+.05*c;const l={...e,seed:e.seed+c};Kt(i,l,Math.min(1,s))(l)}return t}const n=I(o),r=Kt(n,e,s);t.userData.biteEffect=n.userData.openCut,t.userData.lift=n.userData.lift;const a=!e.step;let f;return a&&(go(o,s),f=vo(o,s),n.position.y=3.55,t.userData.setProgress=f),t.userData.update=c=>{+c.id==73&&(r(c),f&&f(c.progress||0))},t.userData.update(e),t}function yn(e,s){const t=new Map,o=new fe,n=new fe;for(const r of[e,s]){const{position:a,normal:f}=r.geometry.attributes;for(let c=0;c<a.count;c++){if(Math.abs(a.getX(c))>.002||Math.abs(f.getX(c))>.72)continue;const i=Math.round(a.getY(c)*1e3)+","+Math.round(a.getZ(c)*1e3);if(r===e)t.set(i,[f,c]);else if(t.has(i)){const[l,u]=t.get(i);o.fromBufferAttribute(f,c).add(n.fromBufferAttribute(l,u)).normalize(),l.setXYZ(u,o.x,o.y,o.z),f.setXYZ(c,o.x,o.y,o.z)}}}}function wn(){const e=X(16364602,.081,.08,{transparent:!0,opacity:.71,envMapIntensity:1.57});return e.customProgramCacheKey=()=>"isle38-beef-fat",e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float glow=pow(max(0.,dot(R,normalize(vec3(.16,.83,.21)))),11.);
      float side=pow(max(0.,dot(R,normalize(vec3(.84,.14,.51)))),7.);
      float highlight=glow+.65*side;
      float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),.69);
      float sun=pow(max(0.,dot(normal,normalize(vec3(-.36,.74,.56)))),8.);
      outgoingLight=mix(outgoingLight,vec3(.35,.087,.015),.49)+vec3(2.5,2.3,2.18)*(highlight+.94*sun);
      diffuseColor.a=clamp(diffuseColor.a*(.39+.45*rim+highlight+sun),.0,.96);
      #include <opaque_fragment>
    `)},e}function Ne(e,s,t,o,n,r,a,f,c=3,i=!1){const l=[],u=[],d=[],p=[];function m(b,y,g,z,w){const q=l.length/3;for(let k=0;k<=y;k++)for(let D=0;D<=b;D++){const[V,C,R]=g(D/b,k/y),F=n(V,C,R);if(l.push(...F),r&&u.push(...r(V,C,R,w,F)),p.push(V,(C+1)*.5),D===b||k===y)continue;const A=q+k*(b+1)+D,L=A+1,N=A+b+1,_=N+1;z?d.push(A,N,L,L,N,_):d.push(A,L,N,L,_,N)}}for(const b of[-1,1])m(a,f,(y,g)=>[Z(t,o,y),g*2-1,b],b>0,b),m(a,c,(y,g)=>[Z(t,o,y),b,g*2-1],b<0,2*b),(!i||(b<0?t===0:o===1))&&m(f,c,(y,g)=>[b>0?o:t,y*2-1,g*2-1],b>0,3*b);const h=d.length,x=l.length/3;i&&m(f,c,(b,y)=>[t===0?o:t,b*2-1,y*2-1],t===0,t===0?3:-3);const M=Ke(l,d,p,r?u:null);return i&&Object.assign(M.userData,{count:h,vertices:x}),W(e,M,s)}function Mn(e){const s=new Map,t=se(),o=se();for(const n of e){const{position:r,normal:a}=n.attributes;for(let f=0;f<n.userData.vertices;f++){const c=Math.round(1e3*r.getX(f))+","+Math.round(1e3*r.getY(f))+","+Math.round(1e3*r.getZ(f));s.has(c)||s.set(c,[]),s.get(c).push([a,f])}e.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){t.set(0,0,0);for(const[r,a]of n)t.add(o.fromBufferAttribute(r,a));t.normalize();for(const[r,a]of n)r.setXYZ(a,t.x,t.y,t.z)}}function Ye(e,s,t,o,n=26,r=5){const a=O(n,r,(f,c)=>{const[i,l,u]=t(f),[d,p,m]=t(Math.max(0,f-.003)),[h,x,M]=t(Math.min(1,f+.003)),b=se(h-d,x-p,M-m).normalize(),y=se(-b.z,0,b.x).normalize(),g=se().crossVectors(y,b).normalize(),z=typeof o=="function"?o(f):o;return se(i,l,u).addScaledVector(y,z*S(c*B)).addScaledVector(g,z*v(c*B)).toArray()},!0);return W(e,a,s)}function Re(e,s,t){const{root:o,base:n}=Be(s),r=I(n,0,t,0),a=[],f=[t,t,t,t];function c(){const i=[];r.traverse(p=>{p.geometry?.userData.vertices&&i.push(p.geometry)}),i.length&&(Mn(i),o.userData.biteEffect=()=>{for(const p of i)p.setDrawRange(0,1/0)});const l=un(r,e),u=+e.id,d=new Dt().setFromObject(r,!0);if(!d.isEmpty()){const p=t-d.min.y*1e3,m=d.max.y*1e3-t,h=-d.min.z*1e3,x=d.max.z*1e3;f.splice(0,4,...u===76?[p,x,m,h]:[p,m,x,h])}return o.userData.update=(p,m=0)=>{if(+p.id!==u)return;const h=u===78&&p.face===2&&!p.grilling&&!p.held;r.rotation.x=h?0:Lt(p),r.position.y=f[h?0:p.face]??t,l(p);for(const x of a)x(p,m);if(u===74||u===76||u===77){const x=Math.abs(v(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(f[p.face]??t)*x}},o.userData.setProgress=p=>o.userData.update({...e,progress:p}),o.userData.update(e),o}return{root:o,base:n,body:r,finish:c,updates:a,rest:f}}function bo(e,s,t,o,n=[11577148,5537828,7837480,14791501]){const r=oe(s.seed+3391);return ie(e,X(16777215,.34,0,{vertexColors:!0}),t,a=>{const[f,c,i]=o(r,a);return[f,c,i,.33+.82*r(),.32+.31*r(),.48+.95*r(),.36*r(),r()*j,.69*r(),n[a%n.length]]},5)}function ot(e,s,t,o=14,n=0,r=0,a=0){const f=he(e,s,t,o,n,r,a);return f.rotation.z=-j/2,f}function le(e,s,t=18,o=5){const n=new rt(e.map(r=>se(...r)));return new jt(n,t,s,o,!1)}function zn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"厚切牛舌",8.38),r=H(16777215,{grain:.54,rough:.45,wet:.42,scale:1.36,roasted:9786670,grate:.78,pigment:.86,extra:{vertexColors:!0}}),a=e.seed%39;function f(i,l,u){const d=85*(i-.5),p=Math.max(.002,1-(i*2-1)**2)**.46,m=2.46*v(4.5*i+a)+l*p*(27+1.24*v(9*i)+.79*S(5*l+1.3)),h=7.8*(.58+.42*p)*(1-.24*Math.abs(l)**11),x=1-P(Math.abs((d+10)*.72+m)*.63)+(1-P(Math.abs((d+10)*.72-m)*.63)),M=P(1-Math.hypot(d+10,m)*.044)*x*2.68,b=u*h+Tt(d,m)*.57-(u>0?M:0);return[d,b,m]}function c(i,l,u,d,[p,m,h]){const x=Math.abs(Math.hypot((p+6)*.032,(h-3)*.055)-1),M=new K(11684945);return Math.abs(d)===3&&M.set(13793141),M.lerp(new K(15976091),.72*P(1-10.8*x)),M.multiplyScalar(1-.34*Math.abs(l)**7+.11*v(4*i+5*l)),M.toArray()}for(let i=0;i<2;i++){const l=ye(t,e,i);if(l&&(Ne(l,r,i*.5,.5+i*.5,f,c,[6,16,32][s],[6,13,29][s],s?5:2),s>0)){const u=[];for(const p of[-1,1]){const m=[];for(let h=0;h<=12;h++){const x=Z(i?0:-24,i?4:0,h/12),M=x/85+.5,b=(x+10)*p*.72,y=(b-2.46*v(4.5*M+a))/(Math.pow(1-(M*2-1)**2,.46)*27),g=f(M,y,1);m.push([x,Math.min(7.59,g[1]+.31),b])}u.push(le(m,.59,15))}ne(l,H(8335142,{wet:.28,roasted:5711643}),u);const d=bo(l,e,s===2?19:7,p=>f(i*.5+.14+p()*.22,p()*.72-.36,-1),[14867840,8495409,13159523,16574120]);n.push(p=>{const m=p.step?1:p.progress;d.visible=m>.02&&p.heat[0]>=.92&&p.heat[1]>=.92,d.position.y=p.face===1?-12*(1-m):12*(1-m),d.rotation.x=p.face===1?0:j,d.scale.setScalar(.69+.31*m)})}}return n.push(i=>{const l=P((i.heat[0]+i.heat[1])*.51);t.rotation.z=(+i.held||0)*.16,t.scale.set(1-.07*l,1+.05*l,1-.08*l)}),o()}function Tt(e,s){return v(e*.14+s*.17)+.45*S(s*.39+e*.23)+.14*S(s*.61-e*.31)}function qn(e,s,t,o,n,r){const a=oe(s.seed+t*179),f=[12.53,13.2,12.56,12.47][t],c=a()*j,i=(p,m)=>Math.sign(p)*Math.pow(Math.abs(p),m),l=O([8,14,28][r],[5,9,17][r],(p,m)=>{const h=p*B,x=(m-.5)*j,M=1+.041*v(4*h+c)+.055*v(6*h-4*x)+.027*S(11*h+5*x)+.024*v(14*h-9*x),b=f*i(S(x)*v(h),.49)*M,y=(12.2+2.7*Sn(t))*i(S(x)*S(h),.61)*M,g=(12.9+1.7*S(c))*i(v(x),.53)*M;return[b+.08*y,g,y+.11*b]});W(e,l,o);const u=[],d=r===2?6:r?4:2;for(let p=0;p<d;p++){const m=-f*.65+f*1.35*(p+.36*(a()-.5))/(d-1),h=[];for(let x=0;x<=9;x++){const M=-.86+2.91*x/9+.31*a();h.push([m+.92*v(M*4+c),12.16*S(M)+.63*S(m*.64),12.03*v(M)])}u.push(le(h,1.95+a()*.67,r?12:6,r?6:4))}if(ne(e,n,u),r){const p=X(16768155,.53);ie(e,p,r===2?13:5,()=>{const m=(a()-.5)*17,h=(a()-.5)*14;return[m,13.35+.46*S(m*.64)-h*h*.023,h,.47,.3,1.13,0,a()*j]},6)}}function Sn(e){return[.36,.01,.33,.11][e]}function kn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"味噌鸡腿串",14.5),r=H(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=H(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),f=H(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!e.parentUid){const c=H(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});ot(t,c,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),ue(t,E(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let i=0;i<2;i++)ue(t,E(10577972,.5),.64,3,4.9,76+i*2,0,0,.3)}for(let c=0;c<4;c++){const i=ye(t,e,c,[-59.5,-21.2,5.9,44.4][c],0,0);if(!i)continue;const l=I(i);if(l.rotation.x=[.08,-.28,.29,-.1][c],l.rotation.z=.075*S(e.seed+c),qn(l,e,c,r,a,s),(c===0||c===2)&&(ot(i,f,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const u=[];for(let d=0;d<4;d++){const p=d*j*.5+.17;u.push(le([[13.64,7.98*S(p),7.98*v(p)],[19,8.59*S(p),8.59*v(p)],[24.8,8.06*S(p),8.06*v(p)]],.26,6,4))}ne(i,H(9350978,{roasted:7754517}),u)}}return n.push(c=>{const i=P(c.heat.reduce((l,u)=>l+u,0)*.25);t.scale.set(1,1-.048*i,1-.077*i),t.position.y=14.54-.76*i}),o()}function Cn(e,s=2){const{body:t,updates:o,finish:n}=Re(e,"柚子胡椒猪颈肉",5.67),r=H(16777215,{rough:.36,grain:.47,wet:.47,scale:1.43,dots:.15,roasted:12217397,grate:.94,pigment:.79,extra:{vertexColors:!0}});function a(c,i,l){const u=97*(c-.5)+1.87*v(i*3+c*4.2),p=(22.4-4.2*c+2.03*v(B*c*2))*(1-.2*(2*c-1)**8)*i+8*v(c*j)-3.8+.72*v(11*c+3.8*i),m=P((i-.65)*2.9),h=1.52*Math.abs(2*c-1)**9,x=l*(4.05+.46*m+.38*Tt(u,p))+h+.68*v(15*c-i*1.7);return[u,x,p]}function f(c,i,l,u,[d,p,m]){const h=new K(14515832),x=P((i-.62-.05*S(21*c))*6.86),M=P(1-Math.abs(i-.24*v(4*c)-.16*S(c*12))*11);return h.lerp(new K(16768443),Math.max(x*.94,M*.7)),h.multiplyScalar(.94+.07*v(42*c+i*2)).toArray()}for(let c=0;c<2;c++){const i=ye(t,e,c);if(!i)continue;Ne(i,r,.5*c,.5+.5*c,a,f,[6,16,33][s],[5,11,21][s],s?4:2);const l=[];for(let u=0;u<5;u++){const d=c*.5+.062+u*.088,p=[];for(let m=0;m<5;m++){const h=a(d+.006*m,.87-.15*m,1);h[1]+=.02,p.push(h)}l.push(le(p,.34,6,4))}ne(i,H(10506814,{wet:.31,roasted:7287571}),l),s&&bo(i,e,s===2?42:14,u=>{const d=a(.5*c+.025+.44*u(),u()*1.78-.89,1);return d[1]+=.27,d},[15055162,7572786,10063659,15979363,5593386])}return o.push(c=>{const i=P(Math.max(...c.heat));t.scale.set(1-.104*i,1+.17*i,1-.087*i),t.position.y=5.7+.82*i,t.rotation.z=(c.held||0)*.095}),n()}function yo(e,s){const t=I(e,-47,0,0),o=X(16774105,.66,0,{side:Q});ot(t,o,[[-19,5.1],[-18.5,5.5],[10.7,5.78],[11.2,5.41]],s?20:10);for(const n of[-13,-11])ot(t,E(9665368,.4,.16),[[-.41,5.68],[.41,5.68]],14,n);return t.userData.handle="peel",t}function Pn(e,s=2){const{body:t,updates:o,finish:n,rest:r}=Re(e,"迷迭香羊排",11.94);r[2]=31.48;const a=H(16777215,{grain:.55,wet:.64,scale:1.18,dots:.31,roasted:9719589,grate:.94,pigment:.88,extra:{vertexColors:!0}}),f=H(15653039,{grain:.28,wet:.14,scale:1.12,roasted:12223817,pigment:.53}),c=e.seed%33;if(!e.parentUid&&(Ye(t,f,d=>[-66+87*d,-1+.52*v(4.8*d),-1.76+13.12*d*d+2.17*v(4.89*d)],d=>3.45+.66*v(j*d)+d**5*3.9,s===2?34:16,s?12:7),Se(t,f,-65.7,-1,-1.76,1.42,3.48,3.42,s?12:7),e.step===0)){const d=yo(t,s);o.push(p=>{const m=p.progress||0;d.position.set(-47-47*m,-.74+2.1*m,-.57),d.rotation.z=-.12*m})}function i(d,p,m){const h=27.8+36.2*(d*2-1),x=Math.max(.002,1-(d*2-1)**2)**.47,M=x*(29.61+.98*v(d*11+p+c)+.81*S(d*5+p*3)),b=p*M+1.61*v(d*4.73),y=m*(10.57+1.04*Tt(h,b))*(.76+.24*x)*(1-.27*Math.abs(p)**8);return[h,y,b]}function l(d,p,m,h,[x,M,b]){const y=new K(11879737),g=P(1-Math.abs(p-.39*v(d*3.71)-.16)*15),z=P((Math.abs(p)-.78)*4.26);return y.lerp(new K(15909260),Math.max(z*.56,g*.76)),y.multiplyScalar(.91+.17*v(12*d+2.78*p)).toArray()}for(let d=0;d<2;d++){const p=ye(t,e,d);if(p&&(Ne(p,a,.5*d,.5*d+.5,i,l,[5,12,25][s],[6,15,29][s],s?5:2),s>0)){const m=oe(e.seed+d*27),h=[];for(let x=0;x<(s===2?31:11);x++){const M=.5*d+.12+m()*.29,b=-.68+m()*1.39,[y,g,z]=i(M,b,1),w=m()*B;h.push(le([[y-2*S(w),g+.1,z-2*v(w)],[y,g+.96,z],[y+3.57*S(w),g+.58,z+3.57*v(w)]],.37,5,4))}ne(p,H(4348704,{grain:.41,roasted:4995347,pigment:.86}),h)}}const u=ye(t,e,2);if(u){const d=H(16042907,{grain:.42,wet:1.02,dots:.49,roasted:11956269});Ye(u,d,p=>{const[m,h,x]=i(.071+.85*p,1,0);return[m,1.16*v(p*14),x+.13]},p=>2.3+3.59*v(p*j)**.46+.41*v(p*16),s?31:13,s?12:6)}return n()}const dt=new Map;function ee(e="wall",s=!1){const t=e+(s?"B":"F");if(dt.has(t))return dt.get(t);const o={wall:[.053,.74,.56,.073],cold:[.043,.68,.63,.071],back:[.039,.35,.16,.125],rim:[.39,.69,.64,.056],heavy:[.25,.64,.58,.085],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[e],[n,r,a,f]=o,c=X(15267576,f,.07,{side:s?Lo:e==="rim"||e==="heavy"?Q:io,transparent:!0,opacity:n,envMapIntensity:1.3});if(c.customProgramCacheKey=()=>"isle38-crystal-"+t,c.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
    `.replace("RIM",r.toFixed(3)).replace("SHINE",a.toFixed(3)))},e==="cold"){const i=c.onBeforeCompile;c.onBeforeCompile=l=>{i(l),l.vertexShader=`varying vec3 vBottle;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vBottle=position;
      `),l.fragmentShader=`varying vec3 vBottle;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}}return e==="cut"&&(c.onBeforeCompile=i=>{i.vertexShader=`varying vec2 vFlute;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFlute=uv;`),i.fragmentShader=`varying vec2 vFlute;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}),(e==="bubble"||e==="dew")&&(c.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*3.13+outgoingLight*.094+vec3(1.,.934,.829)*low*1.19;
        diffuseColor.a=clamp(.101+.71*ring+glint*.97+.63*low,.085,.967);
        #include <opaque_fragment>
      `)}),dt.set(t,De(c)),c}function wo(e,s){const[t,o,n]=J[s].spout,r=J[s].rim*1e3;return _e(e,(a,f,c)=>{const i=P((f-r+17)/17),l=Math.atan2(c,-a),u=i*i*Math.exp(-l*l*4.8);return[a+(t+J[s].radius*1e3)*u,f+u*(o-r),c+u*n]})}function ct(e,s,t,o,n,r){const a=me(t,o);r&&r(a),n>0&&W(e,a,ee("back",!0),0,0,0,1);const f=W(e,a,ee(),0,0,0,10),c=J[s],i=c.radius*1e3,l=c.rim*1e3,u=me([[l-1.5,i+1.84],[l-.24,i+1.83],[l+.4,i+1.6],[l+.68,i+.96],[l+.5,i+.26],[l,i],[l-1.48,i]],o);if(r&&r(u),W(e,u,ee("rim"),0,0,0,11),n>0){const d=me([[l-1.27,i],[l-.77,i]],o);r&&r(d),W(e,d,X(3693139,.19,.39,{transparent:!0,opacity:.56,side:Q}),0,0,0,12)}return f}let mt;function Xe(e,s,t,o,n,r,a=125){if(!t)return null;const f=oe(7961+s.seed);return mt||(mt=De(new so(1,6,3,0,B,0,j*.59).rotateX(j*.5))),ie(e,ee("dew"),t===2?a:Math.round(a*.25),()=>{const c=f()*B,i=Z(n,r,f()),l=o(i)+.14,u=.19+f()**3*1.13;return[l*v(c),i,l*S(c),u*.91,u*(.94+f()*.46+.27*(u>1.19)),u*.64,0,c]},6,13,mt)}function ht(e,s,t){const o=[18,36,72][t],n=+s.id,r=J[n].profile,a=ct(e,n,r.map(([d,p])=>[d,p+1.88]),o,t),f=r[0][0],c=r[0][1],i=me([[1.29,.001],[1.25,c-8],[.11,c-5],[.08,c-.54],[.83,c+.86],[2.05,c+1.52],[f,c+1.88],[f+.8,c],[f,.01]],o);if(W(e,i,ee("heavy"),0,0,0,2),t>0){$(e,ee("rim"),c+.2,.64,1.2,o,0,0,2),$(e,ee("rim"),c+.3,.68,f,o,0,0,2);const d=t===2?16:12,p=[],m=n===98?49:n===103?31:24;for(let h=0;h<d;h++){const x=h*B/d;p.push(O(8,7,(M,b)=>{const y=Math.round(b*7),g=[.65,.93,1,.98,.93,.86,.62,.03][y],z=[1.26,4.62,f,m*.53,m*.82,m*.93,m,m+2.7][y],w=x+(M-.5)*B*.925/d*g,q=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(M*8)],D=(z<f?Z(c+1.27,c+1.91,z/f):ge(s,z)+1.94)+g*q*(1.29+.2*v(b*j));return[D*v(w),z,D*S(w)]}))}ne(e,ee("cut"),p,11)}const l=Xe(e,s,t,d=>ge(s,d)+1.88,14,J[n].rim*1e3-6,296),u=t===2&&n===98?ee("cold"):null;return d=>{const p=d.ml>0||d.ice>0||d.sipCount>0;l&&(l.visible=p),u&&(a.material=p?u:ee())}}function Dn(e,s,t){const o=J[s.id],[n,r,a]=o.spout,f=o.radius*1e3,c=o.rim*1e3,i=dn(!0),l=t?18:8,u=8,d=W(e,O(l,u,()=>[0,0,0]),i,0,0,0,7.88);d.name="壶口回流",d.frustumCulled=!1,d.raycast=()=>{};const p=Array.from({length:4},()=>new fe),m=new _o(...p),h=new fe,x=new fe;return(M,b=0)=>{if(d.visible=M.ml>.005&&M.tilt>.35,!d.visible)return;const y=ho(M);if(d.visible=y.rate>.1,!d.visible)return;const g=v(M.tilt),z=S(M.tilt),w=Math.max(.001,Math.hypot(y.vx,y.vy)),q=(z*y.vx+g*y.vy)/w,k=(z*y.vy-g*y.vx)/w,D=Ve(M)*1e3,V=pn(y)*1e3,C=c-18,R=P((D-C*z)/g-.91*V,-f+2.1,-.42*f);p[0].set(R,C,0),p[1].set(-f+.27*V,c-1.72,.11),p[2].set(n-9.4*q,r-9.4*k,a),p[3].set(n+q*.95,r+k*.95,a);const F=d.geometry.attributes.position;for(let A=0;A<=l;A++){const L=A/l;m.getPoint(L,h),m.getTangent(L,x);const N=V*(.97+.043*v(b*24.1+7.31*L));for(let _=0;_<=u;_++){const G=_*B/u,U=N*S(G)*Z(.68,1,L*L),T=N*v(G)*Z(1.31,1,L);F.setXYZ(_*(l+1)+A,h.x-x.y*U,h.y+x.x*U,h.z+T)}}F.needsUpdate=!0,d.geometry.computeVertexNormals(),i.userData.setFlow({...y,x:n*.001,y:r*.001,z:a*.001},b,1)}}function Xt(e,s,t){const o=+s.id,n=[18,36,72][t],r=J[o].profile;ct(e,o,r.map(([h,x])=>[h,x+1.88]),n,t,h=>wo(h,o));const a=r[0][1],f=r[0][0];he(e,ee("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[f,a+1.88],[f+.86,a],[f,.01]],n,0,0,0,2),t&&$(e,ee("rim"),a-.47,.87,.88,n,0,0,2);const c=o===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(ve(e,ee("heavy"),c,4.61,t?36:14,t===2?14:8,!1,10),t){ve(e,ee("back"),c.map(([h,x,M])=>[h+.6,x,M]),2.86,24,8,!1,9);for(const[h,x,M]of[c[0],c.at(-1)])Se(e,ee("heavy"),h,x,M,4.6,6.7,6.42,10,9)}const[i,l,u]=J[o].spout,d=Dn(e,s,t),p=I(e,i-.44,l+.28,u);let m;if(t&&(m=X(16752917,.19,.03,{transparent:!0,opacity:.62}),ve(p,m,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Se(p,m,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),o===106){he(e,E(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),$(e,E(7225638,.62),35.2,.82,85,n),$(e,E(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const x=20+h*9;W(e,me([[x,ge(s,x)+2],[x+.76,ge(s,x+.76)+2]],9,-.14,.28),E(15195580,.32))}}return(h,x)=>{m&&(p.visible=h.lipWet>.006,p.visible&&(m.color.set(Ae(h)),m.opacity=.78*h.lipWet,p.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),d(h,x)}}function Ut(e,s,t){const o=J[s.id].profile,n=[16,36,64][t];ct(e,+s.id,o.map(([f,c])=>[f,c+1.88]),n,t);const[r,a]=o[0];he(e,ee("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function Vn(e,s,t){const o=oe(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][t],a=[6,15,33][t],f=I(e,0,-.72,0);f.name="扇贝 · 放射肋";function c(b,y,g){const z=(b-.5)*2,w=z*1.339+.014*v(7*b),q=S(B*n*b+.2*v(24*b)),k=70.2*(1-.51*Math.abs(z)**2.03)+1.08*q+.4*S(11*z),D=3.34+y*k,V=v(w)*(D+3.5),C=D*S(w)-33.5,R=P(Math.hypot(V*.0219,C*.025),0,1.3),A=(.45+.55*y)*(1.12*q+.22*S(B*n*2*b)+.13*v(17*b)),L=t>0?.12*v(y*61+b*4):0,N=3.15+9.8*R*R+A+L+(g<0?-1.72:0);return[V,N,C]}const i=H(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:Q}}),l=new K(16771023),u=new K(14719861),d=new K(13271146),p=new K(11227936);function m(b,y,g){const z=.5+.5*S(B*n*b+.2*v(24*b)),w=P((y-.77)*4.27),q=P(.47+.22*S(b*91)+.26*v(B*n*b)+.08*v(33*y)),k=(g>0?l:u).clone();g>0?k.lerp(p,w*(.19+.69*q)):k.lerp(d,.19+.35*q);const D=(.42+.49*z+.144*o()+.072*v(55*y))*(.66+.34*P(y*1.48));return k.multiplyScalar(D).toArray()}const h=[];for(const b of[-1,1]){const y=[],g=O(r,a,(z,w)=>(y.push(...m(z,w,b)),c(z,w,b)),b>0);g.setAttribute("color",new pe(y,3)),h.push(g)}for(const b of[0,1,2,3]){const y=[],g=O(b<2?r:a,1,(z,w)=>{const q=b===2?0:b===3?1:z,k=b<2?b:z;return y.push(...m(q,k,1)),c(q,k,w>.5?1:-1)},b%2===0);g.setAttribute("color",new pe(y,3)),h.push(g)}ne(f,i,h);const x=X(15912877,.37,0,{side:Q}),M=[];for(const b of[-1,1])M.push(O(8,6,(y,g)=>{const z=b*(y*17.5+1.8),w=-35.7+g*(13-y*3)+.73*v(y*2.7);return[z,9.2+y*1.89+(1-g)*3.05+.26*v(y*23),w]},b>0));if(ne(f,x,M),ue(f,E(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),t>0){const b=[];for(let g=0;g<=r;g++)b.push(c(g/r,1,-1));ve(f,E(16767923,.34),b,.43,r,5);const y=X(10704935,.41);ie(f,y,t===2?46:16,()=>{const g=o(),z=.72+o()*.23,[w,q,k]=c(g,z,1);return[w,q+.11,k,.19+o()*.52,.19,.35+o()*.48,0,(g-.5)*2.5]},5)}}function Rn(e,s,t){const o=ye(e,s,0,-3,6.88,3.21);if(!o)return()=>{};const n=oe(s.seed+215),r=[14,42,96][t],a=19.41,f=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],c=[],i=O(r,f.length-1,(g,z,w,q)=>{const[k,D]=f[q],V=g*B,C=.45*v(3*V)+.38*v(7*V+z)+.22*v(14*V-z)+.26*v(31*V+z*.7),R=D*(1+.084*v(V)+C*.056),F=new K(16772314).multiplyScalar(.77+.14*(k/a)+.074*v(29*V+z)+.06*n());return c.push(...F.toArray()),[R*v(V),k+.12*v(6*V)*D/16,R*S(V)*.91]});i.setAttribute("color",new pe(c,3));const l=H(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:Q}});W(o,i,l);const u=H(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:Q,vertexColors:!0}}),d=[],p=O(r,[3,5,12][t],(g,z)=>{const w=B*g,q=(13.18+.52*v(5*w)+.32*S(17*w))*z,k=new K(16773072);return k.lerp(new K(10637587),P(.81*z**2+.14*v(11*w+z*2)+n()*.42)),d.push(...k.toArray()),[q*v(w),20.28-.94*z*z+.1*v(13*w)*z,q*S(w)*.91]},!0);p.setAttribute("color",new pe(d,3));const m=W(o,p,u);if(t>0){const g=[];for(let z=0;z<(t===2?36:18);z++){const w=z/(t===2?36:18)*B,q=[];for(let k=3;k<9;k++){const[D,V]=f[k],C=k/(f.length-1),R=.45*v(3*w)+.38*v(7*w+C)+.22*v(14*w-C)+.26*v(31*w+C*.7),F=V*(1+.084*v(w)+R*.056);q.push(se(F*v(w),D,F*S(w)*.91))}g.push(new jt(new rt(q),6,.14,4,!1))}ne(o,X(15056792,.28),g)}const h=ue(o,H(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const x=Se(o,H(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),M=I(o,-5.2,20.74,-.83);if(ie(M,X(16777215,.33,0,{vertexColors:!0}),t?17:6,g=>{const z=n()*B,w=n()*4;return[v(z)*w,n()*2.75,S(z)*w,1.14,.71,.58,n(),n()*j,n()-.5,[4945702,6521912,2444050,10201660][g%4]]},5),t===2){const g=[];for(let z=0;z<5;z++)g.push(new Vt(n()*.47+1.1,.4,4,9).rotateX(j*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));ne(M,E(6591274,.34),g)}const b=new K(16774633),y=new K(16370059);return g=>{const z=g.heat[0],w=P(z*2.17),q=P((z-.29)*1.45);l.color.copy(b).lerp(y,q*.74),u.color.set(16777215).lerp(y,q*.63),m.visible=z>.36,h.visible=w<.99,h.scale.set(1-.34*w,1-w,1-.26*w),h.position.y=20.24+5.23*(1-w),x.visible=w>.14,x.scale.set(8+w*4,.35+.59*w,6+4*w),M.position.set(-6.4*(1-w)-2.1,20.61+.76*w,0),o.scale.set(1-.063*q,1-.045*q,1-.063*q)}}function jn(e,s,t){const o=ye(e,s,1);if(!o)return()=>{};const n=H(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:Q}}),r=[16,43,86][t],a=O(r,8,(i,l)=>{const u=(-.68+i*1.64)*j,d=B*l,p=20.25+3.11*S(d)+v(u*3)+1.04*S(u*17);return[p*v(u)-2,8.86+v(d)*2.66+1.05*v(u*14),p*S(u)+2.93]});W(o,a,n);const f=Se(o,H(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,t?18:8);f.rotation.y=.58;const c=new K(14844468);return i=>n.color.set(16366195).lerp(c,P(i.heat[0]))}function Fn(e,s,t){const o=oe(s.seed+83),n=I(e,0,0,2.6),r=H(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:Q}}),a=[16,28,54][t];W(n,O(a,6,(i,l)=>{const u=i*B,d=l*(28.2+v(u*12)*.87);return[v(u)*d,.3*l**5+.06*S(u*7)*l,S(u)*d*.93]},!0),r,0,0,0,3);const f=I(n);ie(f,X(16777215,.32,0,{vertexColors:!0}),[8,26,56][t],i=>{const l=o()*B,u=14+o()*12;return[v(l)*u,o()*1.22,S(l)*u*.93,.77+o()*1.16,.8+o()*.5,.63+o()*.65,o(),o()*j,o(),[16042616,16769451,15116113,13734978,7245097][i%5]]},5);const c=[];if(t>0)for(let i=0;i<(t===2?3:1);i++){const l=ie(n,ee("dew"),t===2?24:16,()=>{const u=o()*B,d=17.1+o()*9.56,p=.34+o()**2*1.45;return[v(u)*d,.12,S(u)*d*.93,p,p*.69,p]},6,5);c.push(l)}return(i,l)=>{const u=P(i.heat[0]*2.28),d=P(i.temp*1.1+.23*u);n.scale.set(.69+.31*u,1,.69+.31*u),n.position.y=5.58+1.51*u,r.opacity=.49+.33*u;for(let h=0;h<c.length;h++)c[h].visible=u>.2&&d>.05,c[h].scale.y=.14+d*(.76+.69*v(l*(6+h)+3.1*h));const p=i.step?1:i.progress,m=i.removed?.length===2;f.position.y=.1+.29*u+(1-p)*16,f.visible=p>.02,f.scale.setScalar((.54+.46*p)*(m?.55:1)),n.scale.multiplyScalar(m?.57:1)}}function An(e,s=2){const{root:t,base:o}=Be("蒜香黄油扇贝");e.parentUid||Vn(o,e,s);const n=I(o,0,e.parentUid?-6.73:0,0),r=[Rn(n,e,s),jn(n,e,s)];return e.parentUid||r.push(Fn(o,e,s)),t.userData.update=(a,f=0)=>{if(+a.id==75)for(const c of r)c(a,f)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function Bn(e,s,t,o,n,r){const a=I(e,-45,0,-11);a.name="虾头 · 额剑与触须";const f=oe(s.seed+81);function c(u){return Math.max(.045,1-(u*2-1)**2)**.34*(12.4+2.43*u)}const i=[],l=O([8,14,27][t],[10,20,37][t],(u,d)=>{const p=d*B,m=c(u)*(.98+.035*v(9*p+u)),h=new K(5534317);return h.lerp(new K(15458755),.93*P(.39-.75*S(p)+f()*.12)),h.lerp(new K(3947572),.48*P(1-Math.abs(u-.71)*19)),i.push(...h.toArray()),[-19+40*u+2.42*S(p),m*S(p)-.4,v(p)*m*.86]},!0);l.setAttribute("color",new pe(i,3)),W(a,l,o);for(const u of[-1,1]){Se(a,n,-12.7,4.3,6.72*u,3.36,2,2.5,t?12:6),Se(a,E(2628880,.14,.35),-14,5,8.31*u,2.34,2.32,2.28,t?14:7),t&&Se(a,E(16775382,.17),-14.62,6.33,9.69*u,.56,.51,.42,6),Ye(a,r,(m=>h=>[-12-15*v(h*j)+57*h**1.74*m,2.91-13.82*v(h*j*.76),u*(6.7+18.3*v(h*j*.64)+2.91*h)])(1),m=>.75-.64*m,t===2?39:15,t?6:4),Ye(a,n,m=>[-13-15*m,1.5-2.85*v(j*m),u*(5.2+10.4*m)],m=>.57-.43*m,t?14:7,5);const p=[];for(let m=0;m<5;m++){const h=-5+m*5.6;p.push(le([[h,-3.8,6.4*u],[h-2.1,-7.7,11.26*u],[h+1.2,-11.4,15.72*u],[h+6.4,-13.39,17.33*u],[h+10.3,-11.63,16.51*u]],.85-m*.065,t===2?14:7,t?6:4))}ne(a,n,p)}if(Ye(a,r,u=>[-7-21.7*u,8.31+4.8*u-.82*v(8*u),0],u=>2.2*(1-u)+.13,t?19:8,t?7:4),t>0){const u=[];for(let d=0;d<7;d++){const p=d/8,m=-7-21.7*p,h=8.31+4.8*p-.82*v(8*p);u.push(new To(.73,3.5-p*1.18,5).rotateZ(.64).translate(m,h+1.52,0))}ne(a,r,u),ie(a,X(4404261,.33),t===2?62:19,()=>{const d=.23+.55*f(),p=(f()-.5)*3.3,m=c(d)*1.005;return[-19+40*d+2.42*S(p),m*S(p)-.3,v(p)*m*.86,.24+f()*.28,.18,.28]},5)}}function Ln(e,s,t,o,n,r,a){const f=[],c=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],i=[],l=[14.5,13.15,12.98,11.1,10.23,9];for(let d=0;d<6;d++){const p=I(e);p.name="腹节 "+(d+1),i.push(p);const m=l[d],h=d<3?0:1,x=s.removed?.includes(h),M=g=>Z(c[d],c[d+1],g)+.68*v(j*g),b=c[d];if(!x){const g=ye(p,s,h),z=O(t?13:6,t===2?20:10,(w,q)=>{const k=q*B,D=(M(w)-.81)*(.953+.046*S(9*k))*(.97+.04*S(w*2*j)),V=P(1-Math.abs(k-j)*2.3);return[w*(m+.77)-.42,D*S(k)+.44*V,.93*D*v(k)]},!0);W(g,z,a);for(const w of[0,1]){const q=M(w)-1.36,k=ke(g,a,q,.32,w?m+.27:-.3,0,0,t?18:9);k.rotation.z=j/2,k.scale.z=.91}if(t>0){const w=[];for(const q of[-.87,-.44,.44,.87]){const k=[];for(let D=0;D<7;D++){const V=D/6,C=q+.052*v(5*V),R=(M(V)-.8)*(.966+.049*S(9*C))*(.97+.04*S(V*2*j));k.push([V*m,S(C)*R,v(C)*R*.93])}w.push(le(k,.32,8,4))}ne(g,H(15251100,{roasted:15308905,wet:.43}),w)}}if(s.parentUid)continue;const y=[];for(const g of[-1,1]){let k=function(V,C){const R=g*(.065+2.55*C),F=1.43*C-1.25*v(C*j),A=M(V)+.45*v(V*j)+.19*S(7*R+4.3*V);return[Z(-1.54,m+1.48,V)+F,A*S(R),A*v(R)*.928]};const z=I(p,0,-.42*b,0),w=I(z,0,.42*b,0);y.push({pivot:z,sign:g});const q=[],D=O([5,10,21][t],[6,11,19][t],(V,C)=>{const R=new K(8359550),F=P(1-Math.abs(V-.68-.1*v(9*C))*7.09);return R.lerp(new K(2375493),F*.97),R.lerp(new K(16446685),P((C-.42)*1.56)+.18*v(11*V)),R.multiplyScalar(.9+.25*v(18*V+C)),q.push(...R.toArray()),k(V,C)},g>0);if(D.setAttribute("color",new pe(q,3)),W(w,D,o),t){const V=[];for(let C=0;C<=12;C++)V.push(k(.995,C/12));ve(w,n,V,.41,13,4),W(w,O(7,4,(C,R)=>{const F=(R-.5)*j;return[1.5+m*.78*C,-.52*b-3.6*v(j*C)+v(F)*1.2,g*(.54*b+2.4*v(j*C)+.85*S(F))]},g>0),r)}}f.push(y)}if(!s.parentUid){const d=I(i.at(-1),l.at(-1)-1,0,0);for(let p=-2;p<=2;p++){const m=I(d);m.rotation.y=p*.44;const h=[],x=O(t?12:6,t?8:4,(M,b)=>{const y=b*2-1,g=new K(12162421);return g.lerp(new K(6325387),P(M*1.26)),g.lerp(new K(6964016),P((M-.81)*4.36)),h.push(...g.toArray()),[M*(19.7-1.45*Math.abs(p))-1.05*y*y,1.31*S(M*4.47)+1.21*Math.abs(y)+.25*v(y*9),5.57*y*v(j*M)**.37]},!0);x.setAttribute("color",new pe(h,3)),W(m,x,o),t>0&&ve(m,r,[[.81,1.3,0],[8,-.23,0],[16,-1.04,0]],.36,6,4)}}function u(d){const p=P((d.heat[0]+d.heat[1])*.5);let m=-27,h=-11,x=-.02;const M=d.step>0?1:d.progress;for(let b=0;b<6;b++){const y=i[b];if(y.position.set(m,0,h),y.rotation.y=-x,m+=l[b]*S(x),h+=l[b]*v(x),x+=.112+p*.179+b*.013,f[b])for(const{pivot:g,sign:z}of f[b]){const w=s.removed.includes(b<3?0:1)?1:P(M*6-b);g.rotation.x=z*w*1.42,g.position.y=c[b]*(-.42+.37*w)}}}return u(s),u}function _n(e,s,t){const o=I(e),n=X(16762142,.43,0,{side:Q}),r=H(16768870,{grain:.42,wet:.49,extra:{side:Q}}),a=j*.69,f=O(16,4,(i,l)=>{const u=(i-.5)*a;return[16.1*v(u),4+16.1*(1-S(u)),13*(l-.5)]});W(o,f,n);for(const i of[-1,1]){const l=O(18,4,(u,d)=>{const p=(u-.5)*a;return[15.8*d*v(p),19.25-d*14.68*S(p),i*6.3]});if(W(o,l,r),t>0)for(let u=0;u<6;u++){const d=(u/5-.5)*a;ve(o,E(16775624,.3),[[0,19.39,i*6.57],[15.56*v(d),19.2-14.13*S(d),i*6.41]],.31,3,4)}}const c=ie(e,ee("dew"),9,i=>[i*3-13,0,S(i*6)*7,1.17,2.14,.86],6,6);return i=>{const l=i.step===1?i.progress:0,u=v(l*j);o.position.set(47-43*u,-3.41+u*49,-22+18*u),o.rotation.z=-.09-.37*u,o.rotation.y=.34,o.scale.z=i.step>=2?.61:1-.38*u,c.visible=l>.23&&l<.84,c.position.y=24+17*P(1-(l-.24)*1.68)}}function Tn(e,s=2){const{body:t,base:o,updates:n,finish:r}=Re(e,"柠檬大虎虾",14),a=H(16777215,{rough:.25,grain:.53,wet:.85,dots:.4,roasted:14438680,grate:.59,pigment:.81,extra:{vertexColors:!0,side:Q}}),f=H(14072219,{rough:.29,grain:.39,wet:.72,roasted:16162909,pigment:.87}),c=H(10911063,{rough:.3,grain:.44,wet:.45,roasted:14965281,grate:.48,extra:{side:Q}}),i=H(13548451,{grain:.37,rough:.3,wet:.42,roasted:16773071,grate:.15});return e.parentUid||Bn(t,e,s,a,f,c),n.push(Ln(t,e,s,a,f,c,i)),e.parentUid||n.push(_n(o,e,s)),n.push(l=>{(l.step>0||l.progress>.01)&&(t.rotation.x=0)}),r()}function Un(e,s,t){const o=oe(s.seed+206),n=[28,96,192][t],r=X(14013390,.235,.83,{side:Q}),a=me([[1.31,0],[1.29,28.47],[.28,30.77],[.21,31.85],[1.4,32.73],[7.28,34.65],[20.29,37.59],[26.19,39.41],[26.71,40.37],[27.45,40.32],[27.76,39.86]],n);if(_e(a,(c,i,l)=>{const u=Math.atan2(c,l),d=P((i-.3)/4)*P((27-i)*.55),p=(.85*S(u*(t?48:14))+.16*S(u*12+4*i)+.12*o())*d;return[c+v(u)*p,i+.14*S(u*39),l+S(u)*p]}),W(e,a,r),$(e,E(14868958,.21,.84),39.74,.86,27.38,n),t&&($(e,E(9865076,.29,.73),31,.58,1.89,n),$(e,E(13088915,.24,.74),22.38,.48,1.66,n)),s.removed.length||0){const c=H(15182381,{grain:.39,wet:.8,dots:.28});ie(e,c,t?32:8,()=>{const i=B*o(),l=27*o();return[v(i)*l,1.71,S(i)*l,.9+o()*2.9,.3,.6+o()*1.83,0,o()*j]},6)}}function Mo(e,s=2){const t=I(e),o=[16,39,72][s];he(t,ee("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],o,0,0,0,8),$(t,ee("rim"),41.08,.53,.41,o,0,0,9),s&&$(t,ee("heavy"),32.81,.7,14.75,o,0,0,9);const n=ue(t,ee("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)ue(t,E(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return t}function Wn(e,s,t,o){const n=ye(e,s,t);if(!n)return()=>{};const r=oe(s.seed+1271*t),a=B/3,f=t*a;if(!o){const z=H(16760892,{grain:.42,wet:.33,rough:.31,extra:{side:Q}});W(n,me([[2.45,.01],[2.6,31.2],[6,32.4],[19,35.41],[21.7,34.56],[21.93,.05]],8,f,a),z)}const c=H(16777215,{rough:.245,wet:.39,grain:.38,scale:1.74,extra:{vertexColors:!0}}),i=o===2?new Rt(1.92,1.87,1.67,1,.46):new nt(1.82,1.92,1.71);_e(i,(z,w,q)=>[z*(1+.145*w),Math.min(w,.79),q*(1-.12*z)]);const l=[14,26,37][o],u=o===2?[1,3,5,7,9,12]:o?[1,3,5,7,10]:[1,3,4,6];if(ie(n,c,l,z=>{let w=0;for(;z>=u[w];)z-=u[w++];const q=f+a*(z+.5+.28*(r()-.5))/u[w],k=(w+.54)*(34/u.length)+r()*.91,D=[4.51,3.52,3.14][o];return[v(q)*k,22.31+1.95*r()+1.79*(1-k/35),S(q)*k,D*1.03,D*1.12,D,.36*r(),q+.55*r(),.32*r(),[16762154,16768067,15972136,15309592,16764719][Math.floor(r()*5)]]},6,0,i),o){const z=oe(s.seed+4021*t),w=o===2?3:2,q=o===2?[1,3,5,8,10]:[1,3,5,8],k=q.reduce((C,R)=>C+R),D=[[0,-.91],[.69,-.82],[.95,-.28],[1.03,.37],[.93,.82],[0,.82]],V=O(o===2?7:5,D.length-1,(C,R,F,A)=>{const[L,N]=D[A],_=C*B;return[v(_)*L*(1+.15*N),N,S(_)*L*(1-.13*v(_))]});ie(n,c,w*k,C=>{const R=Math.floor(C/k),F=R/(w-1);let A=C%k,L=0;for(;A>=q[L];)A-=q[L++];const N=(A+.5+.16*(z()-.5))/q[L],_=f+N*a,G=(L+.46)*(32.15+1.85*F)/q.length+.59*z(),U=Z(o===2?5.44:7.54,o===2?17.64:16.53,F)+z()-.5,T=o===2?3.37:4.26,Y=[16693801,16763442,16036130,15310107,16767567,16758831][Math.floor(z()*6)];return[G*v(_),U,G*S(_),T,T*1.23,T*1.11,.38*z(),_+.61*z(),.38*(z()-.5),Y]},6,0,V),V.dispose();for(let C=0;C<2;C++){if(!s.removed.includes((t+(C?1:2))%3))continue;const R=f+a*C,F=R+(C?j/2:-j/2),A=[];for(let L=0;L<6;L++){const N=6.9+z()*20.84,_=N*v(R),G=N*S(R),U=v(F),T=S(F);A.push(le([[_-.96*U,27.21,G-.96*T],[_+2.91*U,26.93,G+2.91*T],[_+2.49*U,24.79,G+2.49*T],[_+1.83*U,20.44+z()*4,G+1.86*T]],.38+z()*.46,7,5))}ne(n,E(16768620,.19),A)}}i.dispose();const d=I(n),p=[];for(let z=0;z<[8,21,36][o];z++){const w=f+.24+r()*(a-.48),q=8+20*r(),k=v(w)*q,D=S(w)*q,V=r()*B,C=27.94+r()*3.74,R=4.4+r()*3.32;p.push(le([[k-R*S(V),C-.83,D-R*v(V)],[k,C,D],[k+R*S(V),C-.53,D+R*v(V)]],.69+r()*.53,o?5:3,o?5:4))}const m=H(16773038,{grain:.31,wet:.34});ne(d,m,p);const h=I(n,0,26.38),x=H(16767362,{grain:.43,wet:.82,dots:.27,rough:.19,extra:{side:Q,vertexColors:!0}}),M=oe(s.seed+821),b=Array.from({length:64},()=>{const z=M()*B,w=Math.sqrt(M())*31;return[v(z)*w,S(z)*w,1.22+M()*2.35,.25+M()*.76]}),y=[],g=O([11,26,51][o],[7,13,29][o],(z,w)=>{const q=f+a*z,k=(32.39+1.51*S(q*19)+.86*v(q*25))*w,D=k*v(q),V=k*S(q),C=v(.66*D+.17*V)*.52+.45*S(.24*D-.67*V)+.17*v(1.12*V+.61*D);let R=0,F=0;for(const[N,_,G,U]of b){const T=P(1-((D-N)**2+(V-_)**2)/(G*G));R+=T*.94,F+=T*U*1.46}const A=1.87*(1-w)+C+.81*R-1.71*w**9,L=new K(16777215).lerp(new K(9845518),P(F+.13*C+.14*w));return y.push(...L.toArray()),[D,A,V]},!0);return g.setAttribute("color",new pe(y,3)),W(h,g,x),z=>{const w=P((z.heat[0]-.11)*1.26);d.visible=w<.93,d.scale.y=1-.115*w,m.color.set(16773038).lerp(new K(15384140),w),h.visible=w>.08,h.scale.set(P(w*1.16),.55+.52*w,P(w*1.16)),x.color.set(16771478).lerp(new K(16035889),w*.55)}}function Nn(e,s=2){const{root:t,base:o}=Be("芝士玉米盅"),n=[];e.parentUid||Un(o,e,s);const r=I(o,0,e.parentUid?-2.18:0,0);for(let a=0;a<3;a++)n.push(Wn(r,e,a,s));if(!e.step){const a=I(o,0,24.89,-39),f=Mo(a,s);f.position.z=39,n.push(c=>{const i=c.progress;a.rotation.x=-1.52*i,a.position.y=24.89+4.3*i,a.position.z=-39-8*i})}return t.userData.biteEffect=(a,f)=>In(o,e,a,f,s),t.userData.update=(a,f=0)=>{if(+a.id==80)for(const c of n)c(a,f)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function In(e,s,t,o,n){if(n<1||s.parentUid||(s.heat?.[0]||0)<.42)return;const r=B/3,a=[-1,1].filter(z=>!s.removed.includes((o+z+3)%3));if(!a.length)return;const f=oe(s.seed+3511*o),c=[],i=X(16768888,.245,.024,{side:Q}),l=6,u=9,d=(z,w,q)=>e.localToWorld(se(w*v(z),q,w*S(z)));for(let z=0;z<(n===2?6:3);z++){const w=a[z%a.length],q=(o+(w>0?1:0))*r,k=z<2?29.32:4.31+f()*24.28,D=26.31+f()*.68,V=t.worldToLocal(d(q-w*.11,k,D)),C=d(q+w*.12,k-.42,D),R=.045+f()*.049,F=73e-5+f()*81e-5,A=[];for(let L=0;L<2;L++){const N=W(t,O(u,l,()=>[0,0,0]),i);N.frustumCulled=!1,N.raycast=()=>{},A.push(N)}c.push({free:V,plate:C,rest:R,width:F,lines:A,phase:f()*j})}const p=se(),m=se(),h=se(),x=se(),M=se(),b=se(),y=se(1,0,0),g=se(0,1,0);return z=>{t.updateWorldMatrix(!0,!1);for(const w of c){const q=t.worldToLocal(b.copy(w.plate)),k=q.distanceTo(w.free),D=P((k-w.rest)/.064);p.subVectors(q,w.free).normalize(),m.crossVectors(p,Math.abs(p.y)>.93?y:g).normalize(),h.crossVectors(p,m).normalize();for(let V=0;V<2;V++){const C=w.lines[V];if(C.visible=z>.194&&D<.993,!C.visible)continue;const R=C.geometry.attributes.position,F=.41+.16*v(w.phase);for(let A=0;A<=u;A++){const L=A/u,N=(V?1-F:F)*L*(1-D);x.lerpVectors(V?q:w.free,V?w.free:q,N),x.y-=(.0014+.043*k)*v(N*j)+.009*D*L*L,x.z+=.00134*v(w.phase+N*j)*v(N*j);const _=w.width*(1-.53*L*L)*Math.sqrt(.017/(.017+k))*(1-D*.93);for(let G=0;G<=l;G++){const U=G*B/l;M.copy(x).addScaledVector(m,_*v(U)).addScaledVector(h,_*S(U)),R.setXYZ(G*(u+1)+A,M.x,M.y,M.z)}}R.needsUpdate=!0,C.geometry.computeVertexNormals()}}}}function Gt(e){const s=Math.sqrt(Math.max(0,1-((e-.204)/.204)**2)),t=1-.26*Math.sin(j*P((e-.27)/.73));return e<.282?24*s+.19:e<.36?Z(22.34,14.7,(e-.282)/.078):15.88*t}function En(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"照烧杏鲍菇",6.87),r=H(16777215,{grain:.36,wet:.41,rough:.37,dots:.13,roasted:12353859,pigment:.78,extra:{vertexColors:!0}}),a=H(8406315,{grain:.57,wet:.27,roasted:5386275}),[f,c,i]=[0,.42,1],l=e.seed%17;function u(h,x,M){const b=(h-.5)*108+x*1.24*S(5*h+l),y=Gt(h),g=x*y+2.87*v(6*h+l),z=M*(5.49+.41*S(h*11+x*1.7)+.12*v(14*x+8*h))*(1-.28*Math.abs(x)**9);return[b,z,g]}function d(h,x,M,b,[y,g,z]){const w=new K(h<.38?16044700:16113593),q=P((h-.32)*-19)*P((Math.abs(x)-.83)*6.47);return w.lerp(new K(7946532),Math.max(q,P(1-h*23))),w.multiplyScalar(.91+.083*v(z*2.34+.18*y)+.046*S(y*.21)),w.toArray()}const p=H(13146209,{grain:.31,wet:.54,rough:.25,roasted:7288083,pigment:.94}),m=X(11359778,.185,.04,{transparent:!0,opacity:.51,side:Q});for(let h=0;h<2;h++){const x=ye(t,e,h);if(!x)continue;const M=h?c:f,b=h?i:c;Ne(x,r,M,b,u,d,[8,17,34][s],[6,11,19][s],s?5:2),h||(W(x,O(s?36:15,6,(w,q)=>{const k=(w-.5)*j*1.25,D=.204*(1-S(k)),V=u(D,Math.sign(k),q*2-1);return[V[0]-.29*S(k),V[1],V[2]+.37*v(k)]}),a),a.side=Q);const y=[];for(let w of[-1,1]){const q=h?7:5;for(let k=0;k<q;k++){const D=M+(b-M)*(k+.5)/q,V=[];for(let C=0;C<=12;C++){const R=C/6-1,F=D+w*R*Gt(D)*.0069;if(F<=M||F>=b)continue;const A=u(F,R*.93,1);A[1]-=.076,V.push(A)}V.length>1&&y.push(le(V,.398,V.length-1,s?5:4))}}if(ne(x,p,y),s){const w=[];for(let q=0;q<(s===2?25:11);q++){const k=-.92+1.84*q/(s===2?24:10),D=[];for(let V=0;V<=10;V++){const C=u(Z(M,b,V/10),k+.014*v(V*.51+k),-1);D.push(C)}w.push(le(D,.105,10,4))}ne(x,H(15256722,{grain:.33,roasted:10971436}),w)}const g=W(x,O(26,11,(w,q)=>{const k=u(Z(M,b,w),q*1.94-.97,1);return k[1]+=.17+.12*v(w*4+q*23),k},!0),m,0,0,0,3),z=g.geometry.index.count;n.push(w=>{const q=w.step?1:w.progress;g.visible=q>.01,g.geometry.setDrawRange(0,Math.floor(11*q)*z/11),m.opacity=.49-.22*P(w.heat[1])})}return o()}function zo(e,s=2,t=!1){const o=I(e),n=X(16244911,.61,0,{side:Q}),r=t?B*.77:B,a=[14,27,48][s];W(o,O(a,4,(c,i)=>{const l=c*r+.18;return[i*17.33-8.665,7.46*S(l),22.11*v(l)]}),n);for(let c of[-1,1])W(o,O(a,1,(i,l)=>{const u=i*r+.18;return[c*6.93+l*.79,7.57*S(u),22.21*v(u)]}),X(12621131,.36,.38,{side:Q}));const f=ue(o,X(11582604,.51),12.33,.49,9.38,1.21,7.64,4.2,.2);return f.rotation.z=.03,f.userData.handle="peel",o}function Yn(e,s,t,o,n,r,a){const f=[118.6,124.7,116.3][t],c=4.61+.37*v(s.seed+t),i=s.seed+t*13;function l(b){return[(b-.5)*f,1.07*v(5*b+t),1.32*v(6*b+t)]}function u(b){return c*(1-.145*b+.061*S(4*b))*Math.max(.001,1-P((b-.863)*7.26))**.49}W(e,O([12,24,48][o],[8,13,20][o],(b,y)=>{const[g,z,w]=l(b),q=B*y,k=u(b)*(.986+.027*S(9*q+.3*v(6*b))+.023*S(10*q));return[g,z+S(q)*k,w+v(q)*k]},!0),n);const[d,p,m]=l(0),h=ke(e,E(12773250,.49),u(0)*.979,.41,d,p,m,o?19:9);if(h.rotation.z=j/2,o){const b=[];for(let y=0;y<(o===2?12:6);y++){const g=B*y/(o===2?12:6),z=[];for(let w=0;w<=11;w++){const q=.82*w/11,[k,D,V]=l(q),C=u(q)*.988;z.push([k,D+C*S(g),V+C*v(g)])}b.push(le(z,.081,12,4))}ne(e,H(9221696,{rough:.41,grain:.28,roasted:6717994}),b),ie(e,X(16116159,.32),o===2?14:6,y=>{const g=.1+.7*(y*127%19)/19,z=Math.sin(y*23+i)*1.42,[w,q,k]=l(g);return[w,q+u(g)*S(z),k+u(g)*v(z),.31,.29,.32]},5)}const x=[],M=[];for(let b=0;b<(o===2?26:15);b++){const y=b/(o===2?25:14),g=.76+y*.207,z=b*2.394+t,[w,q,k]=l(g),D=u(g),V=9.87-4*y,C=O(o?7:4,o?5:3,(R,F)=>{const A=z+(F-.5)*1.47*v(j*R)**.57,L=D*(.87+.42*v(j*R))*(1-.46*R*y);return[w+(R-.35)*V,q+S(A)*L,k+v(A)*L]},!0);b%3===0?M.push(C):x.push(C)}for(let b=0;b<5;b++){const y=.14+b*.135,g=b*2.32,[z,w,q]=l(y),k=u(y);x.push(O(5,4,(D,V)=>{const C=g+(V-.5)*1.08*v(j*D),R=k*(.98+.13*v(j*D));return[z+(D-.5)*8.82,w+S(C)*R,q+v(C)*R]},!0))}ne(e,r,x),ne(e,a,M)}function Hn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"海盐芦笋",6.63),r=H(7710496,{rough:.37,grain:.49,wet:.37,scale:1.6,roasted:5867036,grate:1.12}),a=H(6325281,{grain:.36,dots:.33,roasted:4086804,extra:{side:Q}}),f=H(6313784,{grain:.46,dots:.25,roasted:4338449,extra:{side:Q}}),c=[];for(let l=0;l<3;l++){const u=ye(t,e,l,(l-1)*2.2,.63*(l%2),(l-1)*12.45);u&&(Yn(u,e,l,s,r,a,f),c.push({p:u,i:l}))}let i;return e.step||(i=zo(t,s)),n.push(l=>{const u=l.step?1:l.progress;for(const{p:d,i:p}of c)d.position.z=(p-1)*(11.46+3.74*u),d.rotation.y=(p-1)*.043*u;i&&(i.position.set(-17-54*u,1+7*u,0),i.rotation.x=2.7*u,i.scale.z=1+.07*u)}),o()}function Kn(e,s=2){const{body:t,updates:o,finish:n}=Re(e,"蜂蜜菠萝圈",6.48),r=H(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:Q}}),a=Ho(e.seed,!0),f=(c,i,l)=>{const u=B*c-j*.75,d=P((i+1)*.5),{eye:p,glow:m,body:h,channel:x,fine:M,long:b,tissue:y}=a(c,d,l),g=40.12+.919*h+.229*y-2.084*p-.516*l*l,z=12.3+.31*h+.137*y+.264*l*l,w=z+(g-z)*d,q=v(u)*w-2.13*(1-d),k=S(u)*w+1.16*(1-d),D=l*(5.81+.27*h+.17*y+.077*b+.047*M+.184*m-.463*x-.776*p)*(1-.147*Math.abs(i)**12);return[q,D,k]};for(let c=0;c<4;c++){const i=ye(t,e,c);if(!i)continue;const l=.25*c,u=l+.25;Ne(i,r,l,u,f,(x,M,b,y)=>{const g=P((M+1)*.5),{eye:z,glow:w,body:q,channel:k,long:D,tissue:V}=a(x,g,b),C=P((M-.76)*3.4),R=new K(16757781).lerp(new K(16774044),P(.692-.617*g+.279*w+.123*V+.163*D+.173*q));return R.lerp(new K(11883018),P(.584*z+.327*C+.201*k)),R.multiplyScalar(.991+.077*V-.171*k-.163*z),R.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const p=X(16229923,.179,0,{transparent:!0,opacity:.177,side:Q,depthWrite:!1}),m=W(i,O(54,11,(x,M)=>{const b=Z(l,u,M),y=a(b,.411,1),g=f(b,-.62+x*(1.18+.231*y.body)+.173*y.tissue,1);return g[1]+=.052+.131*v(x*j)*(.813+.326*y.long),g}),p,0,0,0,2),h=m.geometry.index.count;o.push(x=>{const M=P((x.step?1:x.progress)*4-c);m.visible=M>.003,m.geometry.setDrawRange(0,Math.floor(M*h/6)*6)})}return n()}function Xn(e,s=2){const{body:t,finish:o,updates:n}=Re(e,"黄油香菇",14.3),r=H(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:Q}}),a=H(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:Q}}),f=H(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:Q}}),c=e.seed%41;for(let i=0;i<2;i++){let m=function(b,y){const g=u+b*j,z=30.4+.93*S(g*6+c)+1.13*v(g*3)+.49*v(g*19),w=-13.53+19.57*y**2.19+.73*v(g*7)*y,q=Math.abs(v(g*3))*y,k=P(1-q*10.6)*P((.77-y)*13),D=new K(6173471).lerp(new K(10775878),y*.62+.23*v(y*43+2*g));return D.lerp(new K(16768931),k),p.push(...D.toArray()),[v(g)*z*y,w+k*1.86,S(g)*z*y]};const l=ye(t,e,i);if(!l)continue;const u=(i-1)*j,d=[16,36,72][s],p=[],h=O(d,[8,19,32][s],m);h.setAttribute("color",new pe(p,3)),W(l,h,r),W(l,O(d,9,(b,y)=>{const g=u+b*j,z=30.4+.93*S(g*6+c)+1.13*v(g*3)+.49*v(g*19);return[v(g)*z*y,-2.46+8.55*y**1.47+.73*v(g*7)*y,S(g)*z*y]},!0),a);const x=[],M=[12,34,56][s];for(let b=0;b<M;b++){const y=u+(b+.27)/M*j;x.push(O(s?8:4,2,(g,z)=>{const w=Z(b%3===0?10.31:4.72,28.86+.37*S(y*19),g),q=y+.016*(z-.5)+.021*v(j*g);return[w*v(q),-2.13+8.46*(w/30)**1.41+2.91*v(z*j)*v(j*g)**.56+.47*v(y*7)*g,w*S(q)]},!0))}ne(l,f,x),W(l,me([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,u,j),a);for(const b of[u,u+j]){const y=O(s?24:9,3,(g,z)=>{const w=g*30.31,q=-12.6+18.67*g**2.16,k=-2.21+8.32*g**1.49;return[w*v(b),Z(q,k,z),w*S(b)]});W(l,y,a)}if(i===0){const b=ue(l,H(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),y=Se(l,H(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(g=>{const z=g.step?1:g.progress,w=P(g.heat[0]*1.68);b.visible=z>.01&&w<.99,b.position.y=7.77+26*(1-z)-3.57*w,b.rotation.y=.23+(1-z)*.67,b.scale.set(1-.22*w,1-w,1-.21*w),y.visible=w>.03,y.scale.set(8.3*w,2.04*w,9.75*w)})}}return o()}const xt=new Map;function gt(e,s,t,o){e.save(),e.translate(s,t),e.rotate(-.34),e.fillStyle="#ffd3b3",e.beginPath(),e.arc(0,0,o,0,B),e.fill(),e.fillStyle="#fff1d5",e.beginPath(),e.arc(0,0,o*.94,0,B),e.fill();for(let n=0;n<10;n++){const r=B*n/10;e.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],e.beginPath(),e.moveTo(S(r)*o*.12,v(r)*o*.12),e.arc(0,0,o*.855,r+.04,r+B*.1-.04),e.closePath(),e.fill(),e.strokeStyle="#f7a17e",e.lineWidth=1.2;for(let a=0;a<7;a++){const f=r+.08+a*.062,c=a%3*.15;e.beginPath(),e.moveTo(S(f)*o*(.19+c),v(f)*o*(.19+c)),e.lineTo(S(f)*o*(.8-c*.4),v(f)*o*(.8-c*.4)),e.stroke()}}e.restore()}function vt(e,s,t,o,n){const r=e.createRadialGradient(s-.3*o,t-.4*o,1,s,t,o);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),e.fillStyle=r,e.beginPath(),e.arc(s,t,o,0,B),e.fill(),e.fillStyle="#3f344f",e.beginPath();for(let a=0;a<10;a++){const f=a*B/10+n,c=(a%2?.18:.35)*o;e.lineTo(s+.1*o+c*S(f),t-.38*o+c*v(f))}e.closePath(),e.fill()}function Gn(e){const s=document.createElement("canvas"),t=s.width=e===108?512:1536,o=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[e],[a,f,c,i,l,u]=r,d=oe(537);n.fillStyle=a,n.fillRect(0,0,t,o);const p=t/2;if(e===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(t,510),n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill();for(let m=0;m<11;m++){const h=m*160-65;n.fillStyle=m%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,o),n.lineTo(h+64,428+m%3*50),n.lineTo(h+160,o),n.closePath(),n.fill()}gt(n,p,450,121),gt(n,p-318,297,74),gt(n,p+340,495,90),n.strokeStyle="#ffdbb0";for(let m=0;m<52;m++){const h=d()*t,x=90+d()*580;Math.abs(h-p)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,x,2+d()**2*8,0,B),n.stroke())}}else if(e===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let m=0;m<=t;m+=8)n.lineTo(m,432+38*v(m*.014));n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill(),vt(n,p-62,459,79,.43),vt(n,p+54,411,70,.91),vt(n,p+40,501,74,1.17)}else if(e===100)for(let m=0;m<9;m++)n.save(),n.translate(p,454),n.rotate(m*B/9+.21),n.fillStyle=m%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let m=0;m<16;m++){n.beginPath();for(let h=0;h<=t;h+=4)n.lineTo(h,352+m*13+22*v(h*.011+m*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=f,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",p,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(i,p,200),n.font="bold 23px sans-serif",n.fillText(l,p,251),n.fillStyle=c,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",p,655),n.font="21px serif",n.fillText(u+" mL",p,703),e!==108){n.textAlign="left",n.fillStyle=f,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=f;for(let m=160;m<360;m+=17)n.fillRect(60,m,128+104*d(),2.6);for(let m=65;m<280;m+=5+5*d())n.fillRect(m,474,1.5+d()*3.6,92)}return s}function Wt(e,s=.39,t=0){if(!xt.has(e)){const o={100:14135431,101:15893877,107:15391727,108:6833202}[e];let n;typeof document<"u"&&(n=De(new Uo(Gn(e))),n.colorSpace=Wo,n.anisotropy=4),xt.set(e,De(X(n?16777215:o,s,t,n?{map:n}:{})))}return xt.get(e)}function qo(e,s,t,o,n,r,a=B){const f=me([[t,n],[o,n]],r,-a*.5,a);return W(e,f,Wt(s,.48))}function So(e,s,t,o=2){const n=[16,34,62][o],r=X(14867406,.26,.74,{side:Q}),a=I(e,0,s,0),f=ue(a,r,12.2,.37,10.4,t+4,.2,0,.18);f.userData.handle="peel";const c=o===2?12:5,i=W(a,O(n,c,()=>[0,0,0],!0),r);i.userData.handle="peel";const l=i.geometry.getAttribute("position"),u=I(a);ie(u,E(15785938,.27),o?11:5,p=>[S(p*2.12)*5,-.76,v(p*2.19)*3,1.2,.51,.97],6);let d=-1;return(p,m=!0)=>{if(f.visible=m,p===d)return;d=p;const h=t-p*t*2;for(let x=0;x<=n;x++){const M=(x/n-.5)*j,b=t*v(M),y=Math.max(0,b-h),g=Math.min(j*.91,y/4.1),z=Math.max(0,y-j*.91*4.1),w=Math.min(h,b)+4.1*v(g)-z*.79,q=4.1*(1-S(g))+z*.63;for(let k=0;k<=c;k++){const D=S(M)*t*(k/c*2-1);l.setXYZ(k*(n+1)+x,w,q+.12*S(1.91*D+.77*b),D)}x===n&&(f.position.set(w+5.12*S(g),q+5.12*v(g),0),f.rotation.z=g,u.position.set(w-t*.76,q*.62,0),u.rotation.z=.79*g,u.visible=p>.38)}l.needsUpdate=!0,i.geometry.computeVertexNormals(),i.geometry.computeBoundingSphere()}}function ko(e,s=2){const t=I(e),o=[14,35,72][s],n=X(11641034,.35,0,{side:Q});if(he(t,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],o),s){const r=[],a=s===2?62:32;for(let f=0;f<a;f++){const c=B*f/a;r.push(new nt(.78,10,.51).translate(0,7.11,21.95).rotateY(c))}ne(t,E(12760538,.37),r),$(t,E(13747935,.33),17.74,.28,15.47,o),$(t,E(16776438,.4),7.04,.56,15.58,o),ue(t,16777198,7.92,.27,.78,0,15.61,0,.09)}return t.userData.handle="cap",t}function Zn(e,s,t){Ut(e,s,t);const o=[18,36,61][t],n=X(16315886,.41,0,{transparent:!0,opacity:.76,side:Q});he(e,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],o,0,0,0,11),qo(e,107,22.45,80.16,31.06,o),$(e,E(12629458,.39),21.16,1.59,113.51,o),$(e,E(15921133,.4),20.54,1.06,111.18,o);const r=I(e);if(t>0){const p=[];for(let h=0;h<=54;h++){const x=B*h/18;p.push([20.15*v(x),117.76+h*.157,20.15*S(x)])}ve(e,E(15261144,.41),p,.64,54,5);const m=oe(s.seed+1537);ie(r,H(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=m()*B,x=m()*20+6;return[v(h)*x,11.63+m()*6.57,S(h)*x,1+m()*2.45,1.61,1.9]},6,0)}const a=I(e),f=H(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:Q}});function c(p,m){return W(a,O(t===2?48:18,8,(h,x)=>{const M=p+h*m,b=.72*v(17*M)+.69*S(25*M)+2.58*Math.max(0,v(8*M))**6,y=91.71+2.23*S(M*3.25)+1.64*P(b),g=Z(78.11-b,y,x),z=ge(s,g)-.31-.19*v(23*M+x*7);return[z*v(M),g,z*S(M)]}),f,0,0,0,6)}c(.77,B-1.54);const i=c(-.77,1.54),l=Xe(e,s,t,()=>31,13.09,86,62);let u,d;return s.step===0&&(u=ko(e,t)),s.step<2&&(d=So(e,130.52,19.53,t)),p=>{if(u){const m=p.step>0?1:p.progress;u.position.y=115.87+11.78*m+24.71*P((m-.73)*3.71),u.rotation.y=m*B*2.76,u.rotation.z=.42*P((m-.78)*4.54),u.visible=m<.999}l&&(l.visible=p.ml>0),a.visible=p.ml<198||p.removed?.includes(0),i.visible=!p.finishStep,r.visible=(p.finishStep||0)<2,r.position.y=p.ml<=.005?-3.69:0,d&&d(p.step===1?p.progress:0,p.step===1||p.progress>.76)}}function On(e,s,t=2){Ut(e,s,t);const o=[15,34,61][t],n=E(12040372,.18,.86);qo(e,100,22.17,101.71,31.59,o);const r=[];for(const d of[-1,1])r.push(le([[12.93*d,166.68,-.2],[14.43*d,170.3,-4.8],[13.4*d,178.36,-12.8],[11.7*d,185,-14.4]],.94,14,5));if(ne(e,n,r),$(e,n,13.49,.98,168.42,o),$(e,ee("rim"),13.82,1.76,183.87,o,0,0,12),$(e,ee("heavy"),13.96,1.39,158.7,o,0,0,12),t){const d=[];for(let p=0;p<31;p++){const m=p*B/31;d.push(le([[31.4*v(m),106.33,31.4*S(m)],[31.61*v(m),116.4,31.61*S(m)],[29.2*v(m),128.1,29.2*S(m)]],.92,9,4))}ne(e,ee("heavy"),d,12),Xe(e,s,t,p=>ge(s,p)+1.88,9.42,148,98)}const a=I(e,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",ve(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,t?31:15,6);const c=I(e,0,184.4,-14.4),i=[];for(const d of[-1,1])i.push(ke(e,n,.95,1,11.7*d,184.21,-14.4,8));const l=I(c,0,3.94,14.4);l.userData.handle="cork";for(const d of[-1,1])ve(l,n,[[11.7*d,-3.4,-14.4],[13.56*d,7.61,-8.14],[13.37*d,7.69,1.11]],.96,7,5);const u=H(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return he(l,u,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],o),$(l,E(11874080,.42),12.82,1.82,2.81,o),ke(l,n,1.02,30,0,7.52,1.11,8).rotation.z=j/2,ke(l,E(9254976,.36),8.3,.23,0,10.63,0,o),t&&$(l,E(15582346,.32,.16),5.82,.37,10.9,o),d=>{const p=P(d.step+d.progress),m=P(d.step-1+d.progress);a.rotation.x=-p*1.27;const h=P(m/.25)*(1-P((m-.39)/.54));c.position.y=184.4+p*.96+10.26*h,c.rotation.x=-2.79*P((m-.23)*1.39);for(const x of i)x.position.y=(184.4+c.position.y)*.5,x.scale.y=c.position.y-184.4+1.18}}function Co(e,s,t){const o=s===108,n=I(e);n.userData.handle="straw";const r=E(o?16182234:16773839,.51),a=t?14:8,f=I(n),c=o?2.52:4.14,i=o?82.1:136.8;he(f,r,[[0,c],[i,c],[i+.26,c-.44],[i-.07,c-.56],[i-4.6,c-.56]],a);const l=I(n,0,o?11.4:i-1.25,0),u=o?77.5:26.75,d=o?1.99:4.19;if(he(l,r,[[0,d],[u,d],[u+.23,d-.46],[u,d-.57],[u-5.3,d-.57]],a),ke(l,E(6634533,.71),d-.58,.21,0,u-4.7,0,10),t){const h=[];for(let x=0;x<8;x++)h.push(new Vt(d+.08,.22,4,a).rotateX(-j/2).translate(0,u-18+x*.91,0));ne(l,E(14733494,.42),h)}const p=I(n),m=o?ee("heavy"):X(14998203,.56);ue(p,m,o?9.26:13.7,o?94.64:162.6,o?5.7:8.51,0,o?43.2:80.4,0,1.6,13);for(const h of[-1,o?88.45:159.12])ue(p,16378321,o?9.45:14.86,3.58,1.81,0,h,0,.42);return{origin:n,inner:l,sleeve:p}}function Jn(e,s,t=2){const o=[12,24,48][t],n=H(15851448,{grain:.51,rough:.67,dots:.18,scale:1.2}),r=H(15060386,{grain:.59,dots:.32,scale:1.44,rough:.65}),a=me([[.16,.1],[.16,29.6],[2.71,35.27],[17.86,45.77],[38.82,49.83],[70.17,50.18],[83.78,47.59]],o,.25);_e(a,(b,y,g)=>{const z=Math.atan2(b,g),w=1+.012*S(z*8)+.008*S(z*19+y*.06);return[b*w,y,g*w]}),W(e,a,n);const f=O(o,2,(b,y)=>{const g=.25+b*B,z=47.59*(1+.012*S(g*8)+.008*S(g*19+83.78*.06)),w=48.71*S(j/6)/S((b*6%1-.5)*j/3),q=Z(z,w,y);return[q*v(g),83.78+y*2.92,q*S(g)]});W(e,f,r);const i=me([[86.7,48.71],[108.85,24.53],[110.71,21.8]],6,.25).toNonIndexed();if(i.computeVertexNormals(),W(e,i,r),t){const b=[],y=oe(s.seed+318);for(let g=0;g<(t===2?147:41);g++){const z=B*y(),w=[];for(let q=0;q<5;q++){const k=24+q*13.32+.43*y(),D=49.95-.0035*(k-55)**2+.53*S(z*8)+.46*S(z*19+k*.06);w.push([D*v(z),k,D*S(z)])}b.push(le(w,.115+y()*.17,6,4))}ne(e,X(14466957,.59),b)}const l=H(16775390,{grain:.18,wet:.64,rough:.25,extra:{side:Q}});he(e,X(14927e3,.43,0,{side:Q}),[[110.62,21.67],[110.67,18.81],[106.27,20.14],[97.3,27.3],[82,34.37],[66.7,36.46],[22,24.9],[17,.04]],o);const u=[[110.82,20.8],[110.89,17.13],[109.94,15.38],[107.13,15.59],[100.3,21.49],[90.2,29.84],[82,34]],d=W(e,me(u,o,-.19,2.47),l);W(e,me(u,o,2.28,B-2.47),l);const p=I(e,0,110.38,-20);he(p,n,[[0,22.57],[3.36,20.43],[5.44,16.64],[6.34,7.62],[6.02,5.31]],o,0,0,20);let m;if(s.step===0){m=I(p,0,6.44,20),m.userData.handle="tab",ke(m,E(14136945,.35),6.04,5.82,0,-2.42,0,o);const b=$(m,E(7511878,.33),6.08,.99,1.02,o,4.77);b.rotation.z=.21}const h=Co(e,102,t),{origin:x,sleeve:M}=h;return b=>{const y=b.step+b.progress,g=b.lidLift??(b.finishStep?1:0);if(d.visible=(b.finishStep||0)<2,m&&(m.position.y=6.44+28*P(y),m.rotation.z=.93*P(y)),p.rotation.x=-1.87*P((g-.39)*1.68),M.visible=y<2,M.position.y=-166*P(y-1),y<1.03)x.position.set(49.59,7.39,30.76),x.rotation.z=-.017;else{const z=P((y-1.03)*1.83),w=P(y-2),q=P((g-.44)*3.4),k=111*P(g/.42)-121*P((g-.76)/.24);x.position.set(49.59*(1-z+q),7.39+121*z-111*w+k,30.76*(1-z+q)),x.rotation.z=-.017*(1-z+q)}}}function Qn(e,s,t=2){const o=I(e),n=H(14730143,{rough:.58,grain:.29,dots:.1}),r=H(6832945,{rough:.55,grain:.31,scale:1.32}),f=[W(o,new nt(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const x=W(o,new lo(62.17,101.01,8,14),Wt(108,.58),0,51.97,h*21.36);h<0&&(x.rotation.y=j),f.push(x);const M=W(o,O(1,1,(b,y)=>[(b-.5)*63.7,102.41+16.89*y,h*(1-y)*21.29]),h===1?n:r);M.material.side=Q,W(o,O(3,2,(b,y)=>[h*(31.87-8.23*v(b*j)*v(y*j)),102.39+y*16.87,(b-.5)*42.59*(1-y)]),n),ve(o,E(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}ue(o,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)ue(o,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const c=I(o,-11.88,111.13,10.56);c.rotation.x=.683,$(c,E(8475443,.3),4.12,.63,.21,18);const i=ke(c,X(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:l,sleeve:u,inner:d}=Co(o,108,t),p=f.map(h=>h.geometry.attributes.position.clone());let m=-1;return h=>{const x=h.step+h.progress,M=P(x),b=P(x-1),y=P(x-2),g=h.crushed?P(+h.crushed):0;if(u.visible=x<1,u.position.set(8.6*M,-35*M,0),u.rotation.z=M*.23,d.position.y=11.02+64.76*b,l.position.set(Z(25.51,-11.88,M),5.71+119.27*M-118.96*y,Z(24.3,10.56,M)),l.rotation.z=.01+.41*v(j*M),i.rotation.x=.41*y,g!==m){m=g;for(let z=0;z<f.length;z++){const w=f[z].geometry.attributes.position,q=p[z];for(let k=0;k<q.count;k++){const D=q.getX(k),V=q.getY(k),C=q.getZ(k),R=P(1-Math.abs(V)*.0194),F=R*R*(3-2*R),A=1-.33*F*g,L=(1.12*v(V*.28)+.91*v(2.27*V+D*.13))*F*g;w.setXYZ(k,D*(1+.092*F*g),V+L,z?(A-1)*21.16+L:C*A+Math.sign(C)*L)}w.needsUpdate=!0,f[z].geometry.computeVertexNormals()}}o.scale.set(1+.06*g,1-.23*g,1-.86*g)}}function $n(e,s){const{root:t,base:o}=Be("饮品拆封残件"),n=E(12030032,.29,.48);if(e===100)$(o,n,13.73,.86,.88,21),ue(o,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(e===102&&s===0)ke(o,13874036,6.14,5.72,0,2.97,0,19),$(o,7511878,6.08,.95,6.51,18,4.77);else if(e===107&&s===0)ko(o,2);else if(e===107)So(o,1.81,18,2)(.71);else if(e===108||e===102){const r=e===108?91:151;ue(o,e===108?ee("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])ue(o,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return t}const bt=new Map;function es(e){return bt.has(e)||bt.set(e,De(X(16777215,e?.28:.39,e?.71:0,{side:Q,vertexColors:!0}))),bt.get(e)}function ts(e,s,t,o){if(s.length<2)return;const n=new Me().copy(e.matrixWorld).invert(),r=new Me,a=new Ft,f=[],c=[],i=[],l=[],u=new fe,d=new K;for(const h of s){const x=h.geometry,M=x.attributes,b=f.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let y=0;y<M.position.count;y++)u.fromBufferAttribute(M.position,y).applyMatrix4(r),f.push(u.x,u.y,u.z),u.fromBufferAttribute(M.normal,y).applyNormalMatrix(a),c.push(u.x,u.y,u.z),t.vertexColors&&(M.color?d.fromBufferAttribute(M.color,y):d.set(16777215),d.multiply(h.material.color),i.push(d.r,d.g,d.b));if(x.index)for(const y of x.index.array)l.push(y+b);else for(let y=0;y<M.position.count;y++)l.push(b+y);h.removeFromParent()}const p=new st;p.setAttribute("position",new pe(f,3)),p.setAttribute("normal",new pe(c,3)),i.length&&p.setAttribute("color",new pe(i,3)),p.setIndex(l);const m=W(e,p,t);o!=null&&(m.userData.part=o)}function os(e,s,t){if(!s.owner?.startsWith("stock:")||t>1||t===1&&+s.id!=79||+s.id==73||+s.id==104)return e;const o=e.children[0],n=new Map;e.updateWorldMatrix(!0,!0);function r(a,f){if(a.visible){if(f=a.userData.part??f,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const c=es(a.material.metalness>.52),i=c.id+":"+f;n.has(i)||n.set(i,{part:f,m:c,list:[]}),n.get(i).list.push(a)}for(const c of a.children)r(c,f)}}r(o);for(const{list:a,m:f,part:c}of n.values())ts(o,a,f,c);return delete e.userData.setProgress,delete e.userData.update,e}const Ct={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function ns(e){const s=e.dipRemoved??e.removed,t=Ct[e.id].filter((f,c)=>!s.includes(c)),o=Math.min(...t.map(f=>f[0])),n=Math.max(...t.map(f=>f[1])),r=P((n-o)*.296,7.51,28.22),a=e.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-o)-r}}function Zt(e,s,t=!1){const o=X(16777215,t?.28:.13,.018,{vertexColors:!0,side:Q,envMapIntensity:1.42,transparent:!t,opacity:t?1:e===1?.46:.61});return t||(o.depthWrite=!0),o.customProgramCacheKey=()=>"isle38-glaze-"+(t?"piece":"coating"),o.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),t||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},o}const Ee=()=>({p:new fe,n:new fe,d:0});function et(e,s,t){const o=e.d/(e.d-s.d);return t.p.lerpVectors(e.p,s.p,o),t.n.lerpVectors(e.n,s.n,o).normalize(),t.d=0,t}function ss(e,s,t,o,n,r,a,f){const c=[],i=[],l=[],u=[],d=oe(o.seed+t*8843),p=o.sauce===1,m=new K(p?14387752:5379334),h=new K(p?16763990:11749910),x=new K,M=new Me().copy(e.matrixWorld).invert(),b=new Me,y=new Ft,g=Ee(),z=Ee(),w=Ee(),q=Ee(),k=Ee(),D=new fe,V=new fe,C=new fe,R=o.seed%67*.24;function F(U){const{p:T,n:Y,d:re}=U,ae=P(re*.162),te=.05+ae*(.15+.043*S(.51*T.z+.29*T.y));c.push(T.x+Y.x*te,T.y+Y.y*te,T.z+Y.z*te),i.push(Y.x,Y.y,Y.z),x.copy(m).lerp(h,.56-.39*ae+.12*v(.51*T.z+.33*T.x)).multiplyScalar(.79+d()*.35),l.push(x.r,x.g,x.b)}function A(U,T,Y){if(U.n.y+T.n.y+Y.n.y<-.93||(F(U),F(T),F(Y),n===0||U.n.y+T.n.y+Y.n.y<1.29))return;const re=.5*C.crossVectors(D.subVectors(T.p,U.p),V.subVectors(Y.p,U.p)).length(),ae=Math.floor(re*(p?.066:.019)*(n===2?1:.44)+d());for(let te=0;te<ae;te++){const ce=Math.sqrt(d()),xe=d(),je=(1-ce)*U.p.x+ce*(1-xe)*T.p.x+ce*xe*Y.p.x,we=(1-ce)*U.p.y+ce*(1-xe)*T.p.y+ce*xe*Y.p.y,be=(1-ce)*U.p.z+ce*(1-xe)*T.p.z+ce*xe*Y.p.z;u.push([je,we+.32,be])}}function L(U,T,Y){A(U,et(U,T,q),et(U,Y,k))}function N(U,T,Y){const re=et(T,Y,q),ae=et(U,Y,k);A(U,T,re),A(U,re,ae)}if(s.traverseVisible(U=>{if(!U.isMesh||U.isInstancedMesh||U.material.transparent||U.material.metalness>.68)return;const T=U.geometry,Y=T.attributes.position,re=T.attributes.normal,ae=T.index?.array;if(!re)return;b.multiplyMatrices(M,U.matrixWorld),y.getNormalMatrix(b);function te(xe,je){const we=ae?ae[je]:je,be=xe.p.fromBufferAttribute(Y,we).applyMatrix4(b);xe.d=f*be.x-a+.22*(be.y-10)+1.65*v(.49*be.z+R)+1.47*S(.144*be.y+.31*be.z)+.52*v(.81*be.z+.54*be.y),xe.n.fromBufferAttribute(re,we).applyNormalMatrix(y)}const ce=Math.min(ae?.length||Y.count,T.drawRange.count);for(let xe=0;xe<ce;xe+=3)switch(te(g,xe),te(z,xe+1),te(w,xe+2),(g.d>0?1:0)+(z.d>0?2:0)+(w.d>0?4:0)){case 1:L(g,z,w);break;case 2:L(z,w,g);break;case 4:L(w,g,z);break;case 3:N(g,z,w);break;case 5:N(w,g,z);break;case 6:N(z,w,g);break;case 7:A(g,z,w);break}}),!c.length)return;const _=I(e);_.name=p?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const G=new st;if(G.setAttribute("position",new pe(c,3)),G.setAttribute("normal",new pe(i,3)),G.setAttribute("color",new pe(l,3)),W(_,G,Zt(o.sauce,r),0,0,0,3),u.length){const U=p?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];ie(_,Zt(o.sauce,r,!0),u.length,T=>{const Y=(p?.68:.46)*(.66+d());return[...u[T],Y,Y*.78,Y*(1.12+d()),.36*d(),j*d(),.55*d(),U[T%U.length]]},n===2?6:5,4)}_.matrix.multiplyMatrices(new Me().copy(s.matrixWorld).invert(),e.matrixWorld),_.matrixAutoUpdate=!1,s.add(_)}function rs(e,s,t){if(!s.sauce||!Ct[s.id]||s.removed.length>=Ct[s.id].length)return e;const o=e.children[0],{edge:n,side:r}=ns(s),a={value:0};e.updateWorldMatrix(!0,!0);const f=[];o.traverseVisible(c=>{c.userData.part!=null&&f.push(c)});for(const c of f)ss(o,c,c.userData.part,s,t,a,n,r);if(+s.id==73){const c=e.userData.update,i=e.userData.lift;e.userData.lift=l=>{i?.(l),a.value=l*10.65*(.0177/.95)**2},e.userData.update=(l,u)=>{c(l,u),a.value=(+l.held||0)*10.65*(.0177/.95)**2},e.userData.update(s,0)}return e}function yt(e,s,t,o,n,r,a,f,c=.19){const i=new Io(t,{depth:o,bevelEnabled:f>0,bevelThickness:c,bevelSize:c,bevelSegments:1,curveSegments:f===2?24:10});return i.rotateX(-j/2),W(e,i,s,n,r,a)}function wt(e,s,t,o){const n=new No;return n.absellipse(e,s,t,o,0,B,!0),n}function as(e,s){const t=E(13224905,.23,.81),o=E(6842723,.29,.64),n=E(9145480,.31,.74),r=[20,36,72][s];he(e,t,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),$(e,o,24.68,.52,118.77,r);const a=new it;a.absarc(0,0,22.67,0,B,!1),a.holes.push(wt(-13.2,0,7.77,9.68)),yt(e,t,a,.43,0,119.05,0,s);const f=I(e,-5.66,119.52,0);f.name="压舌";const c=new it;c.absellipse(-7.6,0,7.13,9.07,0,B,!1),yt(f,n,c,.33,0,-.47,0,s,.16),Se(f,t,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const i=Se(e,X(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),l=ie(e,X(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,m=>{const h=B*m/17,x=m%2?6.17:5.8;return[-13.23+S(h)*x,118.94+.98*v(h),v(h)*x*1.16,.72,.68,.75]},5,11);$(e,o,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const d=I(e,-.71,120.96,0);d.name="拉环",d.userData.handle="tab";const p=new it;if(p.moveTo(-7.25,-3.14),p.quadraticCurveTo(-8,-.04,-7.25,3.14),p.quadraticCurveTo(-4.3,6.2,.68,5.91),p.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),p.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),p.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),p.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),p.holes.push(wt(11.77,0,5.05,4.74)),p.holes.push(wt(0,0,3.29,3.72)),yt(d,t,p,.73,0,-.34,0,s,.27),ke(e,o,2.12,1.71,-.71,120.56,0,12),Se(e,t,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){$(d,n,5.77,.44,.49,r,11.77),$(d,t,5.33,.35,.68,r,11.77);for(const m of[1,-1])ve(e,n,[[1.3,119.87,9.66*m],[8.8,119.88,12.21*m],[14.38,119.86,9.42*m]],.43,11,4)}return m=>{const h=m.step>0?1:P(m.progress||0);i.visible=h>.23,l.visible=h>.49&&m.ml>282,f.rotation.z=P((h-.18)/.58)*1.18,d.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function cs(e,s,t){const o=[19,36,72][t],n=E(13224905,.24,.84),r=I(e);he(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],o);const a=t===2?18:t?8:2,f=Array.from({length:a+1},(M,b)=>[13+90*b/a,31.19]),c=me([[9.28,31.03],...f,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],o,-j),i=c.getAttribute("position"),l=c.getAttribute("uv");for(let M=0;M<i.count;M++)l.setY(M,(i.getY(M)-9.3)/108.48);W(r,c,Wt(101,.29,.32));const u=me([[117.95,26.24],[111.5,27.87],[105,30.21],...f.map(([M])=>[M,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],o,-j);W(r,u,E(6381145,.38,.69));const d=as(r,t),p=[c,u],m=p.map(M=>M.attributes.position.clone());let h=0;const x=Xe(r,s,t,()=>31.2,16,102,104);return M=>{d(M),x&&(x.visible=!M.crushed);const b=M.crushed?P(+M.crushed):0;if(b!==h){for(let y=0;y<p.length;y++){const g=p[y],z=g.attributes.position,w=m[y];for(let q=0;q<w.count;q++){const k=w.getX(q),D=w.getY(q),V=w.getZ(q),C=Math.atan2(V,k),R=P((D-13)/90),F=Math.sqrt(Math.max(0,v(j*R)))*b,A=v(10*j*R+.86*v(3*C))*.15,L=1+F*(A-.12+.242*S(3*C+R*j)+.097*v(9*C+.42*R));z.setXYZ(q,k*L+3.5*F,D+F*(5.1*v(6*C+3*R)+2.9*S(2*C+6*R)),V*L-2.84*F)}z.needsUpdate=!0,g.computeVertexNormals(),g.computeBoundingSphere()}h=b}r.scale.set(1+.08*b,1-.74*b,1+.06*b)}}const Ot=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,is=`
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
`,ls=`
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
`;function fs(e){const s=X(15072252,.089,.02,{transparent:!0}),t=new de,o=new de,n=new fe(.501,.482,.486).multiplyScalar(e);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:t},r.uniforms.uBath={value:o},r.uniforms.uIceNoise={value:We()},r.uniforms.uIceSize={value:n},r.vertexShader=Ot+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=Ot+r.fragmentShader.replace("void main() {",is+`
void main() {`).replace("#include <opaque_fragment>",ls)},{material:s,plane:t,tint:o,side:e}}function us(){const e=X(14081112,.211,0,{side:Q,envMapIntensity:1.17});return e.customProgramCacheKey=()=>"isle38-lime-cells",e.onBeforeCompile=s=>{s.uniforms.uPulpField={value:We()},s.vertexShader=`varying vec3 vPulp;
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
      `)},e}function ps(e,s,t=2){const o=I(e);o.name="青柠薄轮";const n=oe(s.seed+491),r=[16,32,56][t],a=me([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);_e(a,(c,i,l)=>{const u=Math.atan2(c,l),d=1+.008*v(9*u)+.006*S(18*u+i*.76);return[c*d,i+.081*v(7*u+i),l*d]}),W(o,a,H(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),ke(o,E(15726252,.38),21.21,5.52,0,0,0,r);const f=[];for(let c=0;c<2;c++){const i=c===0?1:-1;for(let l=0;l<9;l++){const u=l*B/9+.018,d=B/9-.043;f.push(O(t===2?7:3,t===2?6:3,(p,m)=>{const h=u+p*d,x=2.1+(17.8+.8*v(h*6)+.48*S(h*19))*m,M=.12+.62*v(p*j)*v(m*j);return[v(h)*x,(2.72+M)*i,S(h)*x]},c===0))}}if(ne(o,us(),f),t===2){const c=[];for(let i=0;i<9;i++){const l=i*B/9;c.push(le([[1.17*v(l),3.21,1.17*S(l)],[8.44*v(l+.022),3.16,8.44*S(l+.022)],[13.75*v(l-.017),3.27,13.75*S(l-.017)],[20.93*v(l+.016),2.85,20.93*S(l+.016)]],.195,8,4))}ne(o,E(15789723,.27),c)}if(t>0){const c=t===2?152:42;ie(o,X(16777215,.245,0,{vertexColors:!0}),c,i=>{const l=i%9,u=B*(l+.1+n()*.8)/9,d=4.2+n()*14,p=[16120218,15265125,16772721,13160772,16446613][i%5],m=i%4===0?-1:1;return[d*v(u),m*(3.09+.27*n()),d*S(u),.19+n()*.21,.25,.84+n()*1.14,0,u,0,p]},5),ie(o,E(16774863,.37),4,i=>{const l=B*(i*2.31+.5)/9;return[v(l)*6.3,3.36,S(l)*6.3,.67,.29,1.55,0,l]},7),ie(o,E(11650867,.41),t===2?78:28,i=>{const l=B*n(),u=22.71*(1+.008*v(9*l));return[u*v(l),n()*3.8-1.92,u*S(l),.23,.24,.22]},5)}return o}function ds(e,s,t){const o=I(e);o.name="冰块";const n=oe(s),r=23.2+1.3*n(),a=new Rt(r,r*.96,r*.97,t===2?2:1,2.24);_e(a,(c,i,l)=>{const u=Math.max(0,(c+i+l-r*.94)/3);return[c-u+.19*v(.34*i+.53*l),i-u+.21*v(.42*c+.36*l),l-u+.18*S(.49*i+.27*c)]});const f=fs(r);if(o.contact=f,W(o,a,f.material,0,0,0,8.24),W(o,a,ee("back",!0),0,0,0,2),t){ie(o,ee("bubble"),t===2?17:7,i=>{const l=n()*16-8,u=.17+n()*.45;return[n()*7-3.5,l,n()*7-3.5,u,2*u+n()*.9,u,.17,1.4*n(),.24]},5,4);const c=O(7,3,(i,l)=>[i*15.28-7.14,(l-.5)*(1-i)*9.31+3.72*i+n()*1.42,4.14*S(i*3+l*.74)]);W(o,c,X(16777215,.27,.06,{transparent:!0,opacity:.14,side:Q}),0,0,0,3),ne(o,ee("rim"),[le([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),le([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(t>0){const c=X(16187388,.08,.14,{transparent:!0,opacity:.45});ne(o,c,[le([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),le([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),le([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return o}function ms(e){const s=e.node.quaternion;e.axes[0].set(1,0,0).applyQuaternion(s),e.axes[1].set(0,1,0).applyQuaternion(s),e.axes[2].set(0,0,1).applyQuaternion(s)}function Pt(e,s){const t=e.axes,o=e.half;return Math.abs(t[0].dot(s))*o[0]+Math.abs(t[1].dot(s))*o[1]+Math.abs(t[2].dot(s))*o[2]+2.21}function hs(e,s,t){const o=e.node.position,n=s.node.position;if(t.subVectors(n,o),t.lengthSq()>1640)return;let r=1/0,a,f;for(let i=0;i<6;i++){const l=i<3?e.axes[i]:s.axes[i-3],u=t.dot(l),d=Pt(e,l)+Pt(s,l)-Math.abs(u);if(d<=0)return;d<r&&(r=d,a=l,f=u>0?1:-1)}const c=.505*r*f;o.addScaledVector(a,-c),n.addScaledVector(a,c)}function xs(e,s,t,o,n){const r=e.node.position,a=e.axes,f=e.half;for(let c=0;c<8;c++){n.copy(r);for(let u=0;u<3;u++)n.addScaledVector(a[u],(c>>u&1?1:-1)*f[u]);if(n.y>o+3&&e.falling)continue;const i=ge(s,n.y)-2.48,l=Math.hypot(n.x,n.z);l>i&&(r.x-=n.x*(1-i/l),r.z-=n.z*(1-i/l)),n.y<t+2.35&&(r.y+=t+2.35-n.y),n.y>o-2.31&&!e.falling&&(r.y-=n.y-o+2.31)}}function gs(e,s,t,o,n,r){const a=e.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let f=1/0;const c=r||n.y>0?1:-1;for(let i=0;i<9;i++){if(i<3?o.copy(e.axes[i]):i===3?o.copy(t):i<7?o.crossVectors(t,e.axes[i-4]):i===7?o.copy(n).addScaledVector(t,-n.dot(t)):o.set(0,1,0),o.lengthSq()<1e-6)continue;o.normalize();const l=o.dot(t),u=n.dot(o),p=3.34*Math.abs(l)+22.91*Math.sqrt(Math.max(0,1-l*l))+Pt(e,o);if(Math.abs(u)>=p)return;Math.abs(o.y)>.003&&(f=Math.min(f,(p-Math.sign(o.y)*c*u)/Math.abs(o.y)))}a.y+=Math.min(7.3,f+.041)*c}function vs(e,s,t){const o=[];let n,r;const a=Pe(s).min,f=Pe(s).max,i=oe(s.seed+467)()*B,l=se(),u=se(),d=se(),p=new K;return(m,h=0)=>{const x=Math.min(3,m.ice||0);if(!o.length&&!n&&!m.lime&&!x)return;const M=r==null?0:Math.min(.09,Math.max(0,h-r)),b=r==null;r=h;const y=Ve(m)*1e3,g=v(m.tilt||0),z=S(m.tilt||0),w=m.pulse||0,q=m.swirl||0;if(m.lime&&!n&&(n=ps(e,m,t)),n){n.visible=!!m.lime;const C=!!m.limeSettled,R=P(y/Math.max(.27,z),a,f),F=P((R-a-(C?30:32))/(C?42:38)),A=F*F*(3-2*F),L=x&&!C?30.7:5.14,N=P(R-(x?38.74:7.2),a+5.32,f-13),_=1-P((m.dropLime||0)/.42),G=.049+(x?1.27:.43)*A;n.rotation.set(G+.017*v(h*1.5),.12+.036*v(h*.8),.05-.984*A+.11*q-.17*g),u.set(0,1,0).applyQuaternion(n.quaternion);const U=22.96*Math.sqrt(Math.max(0,1-u.y*u.y))+3.13*Math.abs(u.y),T=P(Z(a+L,N,A),a+U+.19,f-U-.35);n.position.set(16.37*A+.34*v(h*1.1),Z(f+28,T,_*_),.18+8.64*A);for(let Y=0;Y<32;Y++){const re=(Y>>1)*B/16;l.set(v(re)*22.83,(Y%2?1:-1)*2.92,S(re)*22.83).applyQuaternion(n.quaternion).add(n.position);const ae=Math.hypot(l.x,l.z),te=ge(m,l.y)-.22;ae>te&&(n.position.x-=l.x*(1-te/ae),n.position.z-=l.z*(1-te/ae))}}for(;o.length<x;){const C=o.length,R=ds(e,m.seed+3+C*113,t),F=R.contact.side*.5;o.push({node:R,axes:[se(),se(),se()],half:[F-2.24,F*.96-2.24,F*.97-2.24],velocity:se(),target:se(),falling:!1})}const[k,D]=m.hit;p.set(Ae(m));const V=m.ml>0?1-(m.liquid[98]||0)/m.ml:0;for(let C=0;C<o.length;C++){const R=o[C],F=R.node;if(F.visible=C<x,C>=x)continue;const A=(n?.visible?[1.065,-1.065,j][C]:i+C*B/Math.max(x,2))+q*.37+.037*S(h*.98+C),L=x===1?7:Math.min(16.36,ge(m,y)-14.47);let N=v(A)*L,_=S(A)*L;const G=(y-g*N-[8.34,8.67,9.49][C])/Math.max(.28,z),U=P(G+1.13*v(h*2.04+C*4)*w,a+12.3,f-12.4),T=P(1-Math.hypot(N-k*1e3,_-D*1e3)/31)*w;N+=(N-k*1e3)*T*.53,_+=(_-D*1e3)*T*.53;const Y=1-P(((m.dropIce||0)-.056*(2-C))/.42);if(R.falling=Y<1,R.target.set(N,Z(f+21+C*5,U,Y*Y),_),b||R.falling)F.position.copy(R.target);else if(M>0){const re=Math.ceil(M/.016);for(let ae=0;ae<re;ae++){const te=M/re;R.velocity.addScaledVector(l.subVectors(R.target,F.position),te*224),R.velocity.multiplyScalar(Math.exp(-te*14)),F.position.addScaledVector(R.velocity,te)}}F.rotation.set(.116*v(A)+.07*w,.17*S(2.13*A)+1.57*C+.08*q,.18*S(A)-.24*g+.073*v(2.16*A)),ms(R)}for(let C=0;C<8;C++){for(let R=0;R<x;R++){const F=o[R];for(let A=R+1;A<x;A++)hs(F,o[A],l);n?.visible&&gs(F,n,u,l,d,m.limeSettled&&!m.dropLime)}for(let R=0;R<x;R++)xs(o[R],m,a,f,l)}for(let C=0;C<x;C++){const R=o[C],F=R.node.position,A=R.node.contact,L=R.axes;l.set(g,z,0),A.plane.set(l.dot(L[0]),l.dot(L[1]),l.dot(L[2]),y-g*F.x-z*F.y),A.tint.set(p.r,p.g,p.b,.14+.46*P(V*1.48))}}}function Jt(e,s,t,o,n){const r=S(o),a=v(o);if(a<1e-6)return j*e*e*P(n-s,0,t-s)*.001;const f=P((n-t*r)/a,-e,e),c=P((n-s*r)/a,-e,e),i=p=>e*e*Math.acos(-p/e)+p*Math.sqrt(Math.max(0,e*e-p*p)),l=p=>-2/3*Math.max(0,e*e-p*p)**1.5,u=i(f),d=(n/r-s)*(i(c)-u)-a/r*(l(c)-l(f));return .001*(u*(t-s)+d)}function bs(e,s,t,o,n,r){const a=s-1.88,f=4.19,c=j*a*a*(t-f)*.001,i=[],l=[];function u(q,k){const D=i.length/3;for(let V=0;V<=q;V++){const C=D+2*V;if(i.push(0,0,0,0,0,0),V===q)break;k?l.push(C,C+1,C+2,C+1,C+3,C+2):l.push(C,C+2,C+1,C+1,C+2,C+3)}return D}const d=u(r,!0),p=u(r/2,!0),m=u(r/2,!1),h=Ke(i,l);h.boundingSphere=new fo(new fe(0,t/2,0),s+t);const x=X(n,.223,0,{side:Q,envMapIntensity:1.25}),M=W(e,h,x,0,0,0,7);M.name="配方小壶液体",M.userData.top=m;const b=W(e,O(5,7,()=>[0,0,0]),x,0,0,0,8);b.name="配方小壶导流口",b.frustumCulled=!1;let y=-1,g=0;function z(q){if(y===q)return g;y=q;let k=0,D=j*.49991;for(let V=0;V<19;V++){const C=(k+D)/2,R=t*S(C)-a*v(C);Jt(a,f,t,C,R)>q?k=C:D=C}return g=(k+D)/2,g}function w(q,k,D=0){if(M.visible=k>1e-4,b.visible=M.visible&&D>.005,!M.visible)return;const V=v(q),C=S(q);let R=t*C-a*V;if(q<1e-6)R=f+P(k/c)*(t-f);else if(!b.visible){let _=f*C-a*V,G=R;for(let U=0;U<19;U++){const T=(_+G)/2;Jt(a,f,t,q,T)>k?G=T:_=T}R=(_+G)/2}const F=V<1e-6?1:P((R-f*C)/(V*a),-1,1),A=Math.acos(F),L=h.attributes.position;for(let _=0;_<=r;_++){const G=Z(A,B-A,_/r),U=a*S(G),T=a*v(G),Y=P((R-V*U)/C,f,t);L.setXYZ(d+2*_,U,f,T),L.setXYZ(d+2*_+1,U,Y,T),!(_>r/2)&&(L.setXYZ(p+2*_,U,f,-T),L.setXYZ(p+2*_+1,U,f,T),L.setXYZ(m+2*_,U,Y,-T),L.setXYZ(m+2*_+1,U,Y,T))}if(L.needsUpdate=!0,h.computeVertexNormals(),!b.visible)return;const N=b.geometry.attributes.position;for(let _=0;_<=5;_++){const G=_/5,U=Z(-a+.63,o-.46,G),T=t-.26+.48*v(G*j);for(let Y=0;Y<=7;Y++){const re=B*Y/7;N.setXYZ(Y*6+_,U,T+D*S(re),D*v(re))}}N.needsUpdate=!0,b.geometry.computeVertexNormals()}return{angle:z,fill:w}}function ys(e,s,t){const o=[18,42,88][t],n=E(16775663,.19),r=E(3234388,.225),a=E(12355138,.24,.59),f=J[s.id].profile;he(e,n,[[3.02,.01],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...f].reverse(),[7,.01]],o),$(e,r,47.83,.72,59.79,o),$(e,a,47.88,.31,58.06,o),t&&($(e,r,25.02,.54,1.76,o),$(e,r,11.37,.61,2.98,o),ve(e,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const c=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],i=new rt(c.map(l=>new fe(...l)));W(e,O(t?48:16,t===2?16:8,(l,u)=>{const d=i.getPoint(l),p=i.getTangent(l),m=1.36*Math.abs(l*2-1)**7,h=B*u,x=4.33+m+.28*S(9*l);return[d.x+x*v(h)*p.y,d.y-x*v(h)*p.x,6.48*S(h)*(1+.18*m)]},!0),n)}function ws(e,s,t){const o=[16,36,72][t],n=J[s.id].profile;ct(e,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,f])=>[a,f+1.88])],o,t);const r=me([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],o);W(e,r,ee("wall"),0,0,0,12),t&&(W(e,r,ee("back",!0),0,0,0,1),$(e,ee("heavy"),31.57,.96,1.38,o,0,0,12),$(e,ee("heavy"),20.13,.56,2.93,o,0,0,12),Xe(e,s,t,a=>45.68-.0015*(a-51)**2,26,74,85))}function Ms(e,s,t){const o=+s.id,n=[20,40,80][t],r=I(e),a=new de,f=oe(s.seed+13),c=X(16770755,.426,0);c.customProgramCacheKey=()=>"isle38-microfoam-"+o,c.onBeforeCompile=d=>{d.uniforms.uFroth={value:a},d.vertexShader=`varying vec2 vHead;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),d.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+d.fragmentShader.replace("#include <color_fragment>",`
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
    `).replace("#if VESSEL==104","#if "+(o===104?"1":"0"))};const i=O(n,t===2?14:6,(d,p)=>[v(d*B)*p,1.46*(1-p*p)+.07*v(9*d)*p,S(d*B)*p],!0);if(W(r,i,c),t){const d=X(16777215,.36,0,{vertexColors:!0});ie(r,d,t===2?188:61,p=>{const m=.78+f()*.21,h=f()*B,x=.0023+f()**3*.013;return[m*v(h),1.46*(1-m*m),m*S(h),x,.143+.21*f(),x,0,0,0,o===104?[16768689,12087608,15910266,10376486][p%4]:[5075241,9151288,11583081,5073434][p%4]]},6)}const l=I(e),u=Ve({...s,ml:J[o].ml+J[o].recipe.ml,tilt:0})*1e3;return W(l,O(n,3,(d,p)=>{const m=d*B,h=u+1.22*v(3*m)+.33*v(13*m)-(.76+.74*S(12*m))*p,x=ge(s,h)-.148;return[x*v(m),h,x*S(m)]}),H(o===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:Q}})),(d,p,m)=>{const h=1-d.reserve/J[o].recipe.ml;a.set(h,d.sipCount,p,s.seed%32/32),r.visible=d.ml>2&&!d.removed?.includes(0)&&Math.abs(d.tilt)<.024&&(o===104||h>.06),l.visible=!!d.sipCount&&h>.5,r.position.y=m+.247;const x=ge(d,m)-.17;r.scale.set(x,o===104?.32+.88*h:.64,x)}}function zs(e,s,t,o){const n=I(e),r=s.seed*.0164+2.64*o,a=H(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),f=(d,p,m)=>{const h=(d-.5)*2.43,x=v(d*j)**.61,M=16.73+6.26*p*x+.41*S(17*d+r);return[M*v(h),(3.18+.33*S(7*d+r))*m*(.41+.59*x),M*S(h)-12.27]},c=new K(14303316),i=new K(16761483),l=new K(16773068),u=new K(15698324);return Ne(n,a,0,1,f,(d,p,m,h)=>{const x=P((p-.73)*3.76),M=c.clone().lerp(i,P(.38+v(8*d+r)*.37+.039*v(57*d))),b=P((-p-.22)*.83);return l.clone().lerp(u,b*.59).lerp(M,h===2?1:x*.86).toArray()},[8,19,35][t],t===2?12:5,3),n}function qs(e,s,t){const o=[0,1,2].map(r=>zs(e,s,t,r)),n=Pe(s).min;return(r,a,f)=>{const c=r.step+r.progress,i=P(c-1)*B*1.72;for(let l=0;l<o.length;l++){const u=o[l],d=P((c-l*.196)*1.91);u.visible=d>.01&&!r.removed?.includes(0)&&l>=(r.finishStep||0);const p=i+B*l/3+.19*v(2.12*a+l)*(r.swirl+.19),m=Math.max(n+4.27+Math.max(0,l-(r.finishStep||0))*3.8,f-6.02-8.56*l);u.position.set(10.4*v(p),Z(171+l*5,m,d*d),10.4*S(p));const h=P(r.ml/90);u.rotation.set((.27+.2*r.swirl+.24*v(l+4*c))*h+.06,p,.21*S(4*l+.5*a)*h)}}}function Ss(e,s,t){const o=I(e),n=E(12764869,.165,.88),r=J[s.id].rim*1e3;ve(o,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=ue(o,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,$(o,E(12818515,.19,.58),1.57,.41,r+7,14);const f=O(t===2?24:12,5,(i,l)=>{const u=6.7*c(l)*v(i*B),d=9.7*c(l)*S(i*B);return[u*(1-d*.019),d,2.87*(1-l)]});function c(i){return Math.sqrt(i)}return W(o,f,X(13026492,.19,.85,{side:Q})),o}function ks(e,s,t,o){const n=B*s*1.94,r=t.id===103?23.63:14.8,a=(1-P(s/.16))*P(1-s)+P((s-.83)/.17);e.position.set(r*v(n),Z(23.1,o+38,a),r*S(n)),e.rotation.set(.083*S(n),n,.062*v(n))}function Cs(e,s,t){const o=+s.id,n=I(e),r=I(n),a=[14,28,48][t],f=o===104,c=o===105,i=c?29:f?25:22,l=c?24:f?57:38,u=-i-(c?4:8),d=I(r,-u,-l,0),p=c?H(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):f?E(11974321,.23,.81):ee("heavy"),m=me([[1.81,.01],[1.42,i*.6],[.42,i*.7],[.4,i*.89],[2.62,i],[.5*l,i+1.3],[l-3,i+.2],[l-.32,i+.6],[l+.56,i+.14],[l+.65,i-.91],[l,i-1.44],[.47*l,i-.9],[5,i-2],[3.54,.01]],a);if(_e(m,(g,z,w)=>{const q=Math.atan2(w,-g),k=P((z-l*.63)/(.37*l))**1.66*Math.exp(-6.1*q*q);return[g+k*(u+i),z,w]}),W(d,m,p,0,0,0,10),!c&&(ve(d,f?p:ee("rim"),[[i-.13,l*.79,0],[i+14,l*.81,0],[i+15,l*.51,0],[i+10,l*.24,0],[i,l*.21,0]],2.22,15,6,!1,10),!f))for(let g=0;g<3;g++)W(d,me([[9+g*8,i+1.76],[9.8+g*8,i+1.76]],6,-.28,.56),E(7882032,.41));const h=f?16773077:c?6520101:7418134,x=bs(d,i,l,u,h,a),M=W(n,O(15,7,()=>[0,0,0],!0),X(h,.17,0,{side:Q}),0,0,0,9);M.frustumCulled=!1;const b=J[s.id].rim*1e3;return{root:n,stage:(g,z,w,q)=>{const k=P((g-.13)/.8),D=P(g/.13)*(1-P((g-.93)/.07)),V=D*x.angle(q),C=P((g-.18)*2.31),R=f?Z(18,-6,k)+8*v(21*k)*v(j*k):c?24:4.78,F=f?Z(-16,19,k):-5.62,A=R+Z(22.13,5,D),L=F-2.33,N=b+Math.max(c?3:7,l*S(V))+Z(29,3,C)+14*P((k-.72)*4);r.position.set(A,N,L),r.rotation.z=V;const _=(f?Z(3.17,.86,P((k-.72)*4.1)):c?2.52:1.89)*P(k*11)*P(13*(1-k));if(x.fill(V,q,_),M.visible=g>.13&&g<.93&&q>1e-4,!M.visible)return;const G=M.geometry.attributes.position;for(let U=0;U<=15;U++){const T=U/15,Y=Z(A,R,T)+.41*v(2.69*T+w*3)*v(j*T),re=Z(N,z-1.4,T**1.37),ae=Z(L,F,T),te=_*(1-.39*T+.098*v(14.4*T-w*12.7));for(let ce=0;ce<=7;ce++)G.setXYZ(ce*16+U,Y+te*v(B*ce/7),re,ae+te*S(B*ce/7))}G.needsUpdate=!0,M.geometry.computeVertexNormals()},mug:d,body:r,pool:x,stream:M}}function Ps(e,s,t){const o=I(e),n=E(12105910,.24,.77);he(o,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const l of[.63,14.1])$(o,n,22.75,.78,l,32);const r=[];for(let l=-10;l<=10;l++){const u=l*1.96,d=Math.sqrt(22.17**2-u*u);r.push(new Mt(.124,.124,2*d,4).rotateX(j/2).translate(u,.18,0)),r.push(new Mt(.136,.136,2*d,4).rotateZ(j/2).translate(0,.34,u))}ne(o,n,r),ve(o,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=H(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),f=he(o,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),c=oe(s.seed+537),i=I(e);for(let l=0;l<3;l++){const u=ie(i,a,t===2?98:35,()=>{const d=c()*B,p=Math.sqrt(c())*19.41;return[p*v(d),c()*11.9,p*S(d),.18+.49*c(),.23+.66*c(),.3+.24*c()]},5);u.position.y=l*12.38}return(l,u)=>{const d=v(l*B*6)*3.46;o.position.set(d,53.47+2.63*S(l*B*4.28),0),o.rotation.z=.052*d,f.scale.y=1-.996*l,i.position.set(d*.18,10.12,0);for(let p=0;p<3;p++){const m=i.children[p];m.position.y=36.13-(p*12.04+l*176.42+u*4)%36.13,m.visible=m.position.y<30.31}}}function Ds(e,s,t){const o=I(e),n=H(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=t===2?44:22,a=[];for(let f=0;f<r;f++){const c=B*f/r,i=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([l,u])=>[l*v(c),u,l*S(c)]);a.push(le(i,.396,12,4)),f%2===0&&a.push(le([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([l,u])=>[l*v(c),u,l*S(c)]),.352,8,4))}ne(o,n,a),he(o,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let f=0;f<3;f++)$(o,E(5850927,.67),8.91,.59,34.73+f*1.11,24);return f=>{o.position.set(5.38*v(11*j*f),4.66+1.59*v(7*j*f),2.14*S(12*j*f)),o.rotation.set(.164*v(f*13),1.22*f,.094*S(f*32.14))}}function Vs(e,s,t){const o=I(e),n=H(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(ue(o,n,12.24,12.39,12.4,0,0,0,.96),t){const r=oe(s.seed+213);ie(o,E(16774879,.58),156,a=>{const f=a%3,c=r()<.5?-1:1;return[f===0?c*5.99:r()*11.98-5.99,f===1?c*6:r()*11.91-5.96,f===2?c*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return o}const Rs={104:ys,105:ws};function js(e,s,t){const o=+s.id,n=1e3*J[o].rim,r=(o===104||o===105)&&Ms(e,s,t),a=o===99&&qs(e,s,t),f=I(e);f.name="调饮小件";const c=I(e);if(o===106&&t){$(c,E(6892304,.29),36.82,.91,5.21,42),$(c,E(10247212,.36),33.74,.46,5.15,42);const x=oe(s.seed+49);ie(c,E(6825991,.28),13,()=>{const M=x()*B,b=31+x()*9;return[b*v(M),5.31,b*S(M),.75+x(),.29,.83+x()]},5)}let i,l,u,d,p,m,h;return(x,M=0)=>{const b=x.progress,y=x.step,g=Ve(x)*1e3;r&&r(x,M,g),a&&a(x,M,g),c.visible=x.ml<.5,f.visible=t>0&&b>0&&b<1&&y<J[o].steps.length,f.visible&&(i&&(i.visible=!1),l&&(l.root.visible=!1),u&&(u.visible=!1),m&&(m.visible=!1),h&&(h.visible=!1),y===1&&[99,103,106].includes(o)&&(i??(i=Ss(f,x,t)),i.visible=!0,ks(i,b,x,n)),o===106&&y===0&&(u??(u=Vs(f,x,t)),u.visible=!0,u.position.set(4.11*v(b*7.41),Z(n+28,13.23,P(b*1.24)**1.78),3.26*S(b*7.12)),u.rotation.set(.67*b,1.4*b,.23+.48*b),u.scale.setScalar(1-P((b-.61)*2.61))),!(!J[o].recipe||y>J[o].recipe.step)&&(l??(l=Cs(f,x,t)),l.root.visible=!0,y===J[o].recipe.step?l.stage(b,g,M,x.reserve):o===105&&(l.body.position.set(1.53,n+42.7,-3.1),l.body.rotation.z=0,l.pool.fill(0,x.reserve),l.stream.visible=!1,y===0?(m??(m=I(l.mug)),m.visible=!0,d??(d=Ps(m,x,t)),d(b,M)):y===1&&(h??(h=I(l.mug)),h.visible=!0,p??(p=Ds(h,x,t)),p(b)))))}}function Fs(e,s,t){const o=I(e),n=X(16764242,.115,.036,{transparent:!0,opacity:.81,side:Q,envMapIntensity:1.66}),r=t===2?44:26,a=5,f=W(o,O(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);f.frustumCulled=!1;const c=oe(s.seed+1509),i=t===2?87:36,l=X(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});l.customProgramCacheKey=()=>"isle38-foam-cells",l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const u=new At(He(5),l,i);u.frustumCulled=!1,u.renderOrder=8.72,u.raycast=()=>{},e.add(u);const d=Array.from({length:i},()=>[c()*B,c(),c()**2,c()]),p=new Me,m=new K;return(h,x,M)=>{const b=h.jet||0,y=h.foam||0,g=h.ml>4&&Math.abs(h.tilt)<.04;if(o.visible=g&&b>.016,u.visible=g&&(b>.061||y>.04),!u.visible&&!o.visible)return;const z=h.hit[0]*1e3,w=h.hit[1]*1e3,q=ge(h,M)-.64;if(m.set(J[h.lastPour]?.color||Ae(h)),o.visible){const k=f.geometry.attributes.position,D=b*(1-.46*P(Math.hypot(z,w)/q));for(let V=0;V<=r;V++){const C=V*B/r,R=.48*v(C*9+x*14)+.37*S(C*3-x*7)+.21*v(C*5+x*11),F=1.12+.66*S(C*4+x*6)+1.77*Math.max(0,R)**2;for(let A=0;A<=a;A++){const L=A/a,N=2.67+4.13*L+1.93*L*L+1.33*D*R;let _=z+N*v(C),G=w+N*S(C);const U=Math.hypot(_,G);U>q&&(_*=q/U,G*=q/U);const T=[-.08,.27,.93,1.27,.22,-.36][A],Y=M+D*F*T;k.setXYZ(A*(r+1)+V,_,Y,G)}}k.needsUpdate=!0,f.geometry.computeVertexNormals(),n.color.copy(m),n.opacity=b*.79}if(u.visible){u.count=Math.min(i,Math.round(i*(b*.34+y*.85))),l.opacity=.32+.52*P(b+y);for(let k=0;k<u.count;k++){const[D,V,C,R]=d[k],F=(R+x*(.17+C*.23))%1,A=k%3===0,L=P(Math.min(F*7,(1-F)*11)),N=A?q-2.36*V:6.41+V*7.92+1.28*v(x*8+R*13);let _=N*v(D)+(A?0:z),G=N*S(D)+(A?0:w);const U=Math.hypot(_,G);U>q&&(_*=q/U,G*=q/U);const T=(.34+1.34*C)*L;p.makeScale(T,T*.57,T),p.setPosition(_,M+.36+.44*b*v(13.21*V+9*x),G),u.setMatrixAt(k,p)}u.instanceMatrix.needsUpdate=!0}}}function As(e,s,t){const o=t===2?74:29,n=oe(s.seed+473),r=X(16777215,.235,0,{transparent:!0,opacity:.54}),a=new At(He(5),r,o);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,e.add(a);const f=Array.from({length:o},(x,M)=>(a.setColorAt(M,new K([16764227,16417285,16099615,16768885][M%4])),[B*n(),.28+.67*n(),n(),n(),.19+.51*n()])),c=new oo,i=new no,l=new fe,u=l.clone(),d=new Me,{min:p,max:m,radius:h}=Pe(s);return(x,M,b)=>{const y=(x.liquid[97]||0)/Math.max(1,x.ml),g=x.tilt||0,z=S(g),w=Math.abs(v(g)),q=g<0?-1:1,k=z<-.002?Math.max(p,(b+w*h)/z):p,D=z>.002?Math.min(m,(b+w*h)/z):m;if(a.visible=y>.02&&D>k+2.21,!a.visible)return;const V=Math.round(o*P(y*1.67));let C=0;for(let R=0;R<V;R++){const[F,A,L,N,_]=f[R],G=(L+.038*M*(1+N))%1,U=Z(k+1.03,D-1.18,1-G),T=F+.039*v(M*.96+N*5.91)+x.swirl*.67,Y=ge(x,U)-1.09,re=w<1e-4?Y:Math.min(Y,(b-z*U-_*2.13)/w);if(re<=-Y)continue;const ae=v(T)*A,te=Z(-Y,re,.5+.5*ae),ce=Math.sqrt(Math.max(0,Y*Y-te*te)/(1-ae*ae));l.set(te*q,U,S(T)*A*ce),c.setFromEuler(i.set(.53*v(T),T*.87,N*B+.19*S(M+F))),u.set(_*.68,_*(1.74+N),_*.57),a.setMatrixAt(C++,d.compose(l,c,u))}a.count=C,a.instanceMatrix.needsUpdate=!0}}function Bs(e,s){const t=new K,o=new K(16771768),n={tint:{value:new K},fill:{value:0}},r=new uo({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Eo,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,f=W(e,new lo(a,a),r,0,.37,0,1);return f.rotation.x=-Math.PI/2,f.raycast=()=>{},f.userData.fx=!0,c=>{f.visible=Math.abs(c.tilt||0)<.019&&!c.held,f.visible&&(n.fill.value=P((c.ml||0)/150),n.tint.value.copy(o).lerp(t.set(Ae(c)),.49))}}function Ls(e,s,t){const o=t===2?131:57,n=oe(s.seed+3191),r=[],a=[],f=[],c=[];for(let m=0;m<o;m++){const h=n()*6.283,x=n(),M=n(),b=n();for(let y=0;y<4;y++)r.push(h,x,M,b),c.push(0,0,0),a.push(y%2===0?-1:1,y<2?-1:1);f.push(4*m,4*m+1,4*m+2,4*m+1,4*m+3,4*m+2)}const i=new st;i.setAttribute("position",new pe(c,3)),i.setAttribute("seed",new pe(r,4)),i.setAttribute("corner",new pe(a,2)),i.setIndex(f);const l=new de,u=new fe,d=new uo({uniforms:{flow:{value:l},hit:{value:u},uField:{value:We()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),p=W(e,i,d,0,0,0,6);return p.name="果肉 · 扩散",p.frustumCulled=!1,p.raycast=()=>{},(m,h,x)=>{const M=Pe(m).min;if(p.visible=m.lastPour===97&&!!m.liquid[98]&&m.mix<.89&&x>M+20&&!m.tilt,!p.visible)return;const b=(m.liquid[97]||0)/m.ml;u.set(m.hit[0]*1e3,m.hit[1]*1e3,M);const y=P(1-b*.8),g=(t===2?.914:.97)*P(.97-m.mix)*P(b*22)*y;l.set(h,x,g,(x-M-11)*P(.63+1.29*b+m.mix*.58))}}function _s(e,s,t,o){const n=J[e.id],r=n.profile;let a=1/0,f=-1/0;const c=(m,h)=>{if(!n.pitcher)return[-h,m];const x=P((m-n.rim*1e3+17)/17)**2;return[-h+x*(n.spout[0]+n.radius*1e3),m+x*(n.spout[1]-n.rim*1e3)]};function i(m,h,x,M){const b=s-t*m-o*h,y=s-t*x-o*M;if(b*y>0||Math.abs(b-y)<1e-9)return;const g=b/(b-y),z=o*Z(m,x,g)-t*Z(h,M,g);a=Math.min(a,z),f=Math.max(f,z)}for(let m=1;m<r.length;m++){const[h,x]=r[m-1],[M,b]=r[m];n.pitcher?i(...c(h,x),...c(M,b)):i(-x,h,-b,M),i(x,h,b,M)}const[l,u]=r[0],[d,p]=r.at(-1);return i(-u,l,u,l),i(...c(d,p),p,d),!Number.isFinite(a)||!Number.isFinite(f)?[0,0]:[a,f]}function Ts(e,s,t){const o=J[e.id],n=o.rim*1e3,r=-(o.spout[0]+o.radius*1e3);let a=0,f=j*.5,c=0,i=0;for(let l=0;l<11;l++){const u=(a+f)*.5,d=Math.exp(-4.8*u*u);let p=P((t-n+17)/17)**2*d;for(let h=0;h<2;h++)p=P((t-p*(o.spout[1]-n)-n+17)/17)**2*d;const m=ge(e,t-p*(o.spout[1]-n));-m*S(u)-p*r<s?a=u:f=u,c=m*v(u),i=o.spout[2]*p}return[c,i]}const Qt=`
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
`,Us=`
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
`;function $t(e,s=!1){const t=X(16777215,s?.12:.26,0,{side:s?Q:io,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86});return t.customProgramCacheKey=()=>"isle38-fluid-"+(s?"surface":"side"),t.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=(s?`attribute float rimFactor;
`:"")+Qt+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),o.fragmentShader=(s?`#define SURFACE 1
`:"")+Qt+o.fragmentShader.replace("#include <color_fragment>",Us).replace("#include <opaque_fragment>",`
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
      `)},t}function Ws(e,s){let t=e.liquid[98]||0;const o={};for(const f in e.liquid)+f!==s&&(o[f]=e.liquid[f]);const n=e.liquid[s]||0,r=n/e.ml,a=e.ml-n;return{frac:P(r),prior:Ae({id:e.id,liquid:o}),priorJuice:a<.001?0:P((1-(o[98]||0)/a)*2.15),juice:P((1-t/e.ml)*1.25)}}function Ns(e,s,t){const o=[0,74,256][t];if(!o)return null;const n=oe(s.seed+611),r=new At(He(5),ee("bubble"),o);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,e.add(r);const a=Array.from({length:o},()=>({a:n()*B,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),f=new Me,c=se();let i,l;return(u,d,p)=>{const m=u.liquid,h=m[98]||m[101],x=Pe(u).min+1,M=p-x-1;if(r.visible=M>1.25&&Math.abs(u.tilt)<.16&&!!h,!!r.visible){r.count=o,u.lime&&!l&&(l=e.parent.getObjectByName("青柠薄轮")),u.ice&&!i&&(i=e.parent.children.filter(b=>b.name==="冰块"));for(let b=0;b<r.count;b++){const y=a[b],g=!y.anchored,z=g?(y.phase+d*y.speed*.52)%1:y.phase;let w=x+M*z;const q=y.a+u.swirl*2.7,k=(ge(u,w)-1)*(g?y.r:.984);let D=v(q)*k+.55*v(z*15+q),V=S(q)*k,C=y.b*(g?Math.min(1,z*6,(1-z)*21):.72);if(l?.visible&&b%4===1){const F=22.47*y.r;c.set(F*v(q),3.83,F*S(q)).applyQuaternion(l.quaternion).add(l.position);const A=g?z:0;D=c.x+.38*v(16*A),V=c.z,w=Z(c.y,p-.32,A),C*=1.11}else if(i?.length&&b%4===2){const F=i[b%i.length];c.set(9.28*v(q),-11.52,9.28*S(q)).applyQuaternion(F.quaternion).add(F.position),D=c.x,V=c.z,w=g?Z(c.y,p-.44,z):c.y}(w>p-.22||w<x)&&(C=0);const R=g?P((z-.937)*19):0;f.makeScale(C*(1+.51*R),C*(1-.61*R),C*(1+.51*R)),f.setPosition(D,w,V),r.setMatrixAt(b,f)}r.instanceMatrix.needsUpdate=!0}}}function Is(e,s,t){const o=J[s.id],n=o.profile,r=I(e);r.name="液体",r.userData.part=0;const a={uPlane:{value:new de},uFlow:{value:new de},uRatio:{value:new de},uRecipe:{value:new de},uDye:{value:new de},uHit:{value:new tt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new K},uNew:{value:new K},uBefore:{value:new K}},f=[14,32,64][t],c=he(r,$t(a),[[n[0][0],.01],...n],f,0,0,0,7);o.pitcher&&wo(c.geometry,+s.id);const i=[14,28,48][t],l=[2,6,20][t],u=W(r,O(i,l,()=>[0,0,0],!0),$t(a,!0),0,0,0,8),d=new Yo(new Float32Array((i+1)*(l+1)),1);u.geometry.setAttribute("rimFactor",d),u.geometry.boundingSphere=new fo(se(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const p=t?Ns(r,s,t):null;let m,h,x,M,b,y;return(g,z=0)=>{if(r.visible=g.ml>.005&&!g.removed?.includes(0),!r.visible)return;const w=g.tilt||0,q=v(w),k=S(w),D=Ve(g,w)*1e3,V=+g.lastPour,C=Ws(g,V),R=Pe(g).min,F=g.pulse||0,A=Math.abs(w)<.04&&g.jet||0,L=g.swirl||0,N=a;N.uPlane.value.set(q,k,D,Math.max(8,D-R)),N.uWidth.value=ge(g,D),N.uFlow.value.set(z,g.mix,F,g.foam||0),N.uHit.value.set(g.hit[0]*1e3,g.hit[1]*1e3),N.uRatio.value.set(C.frac,V===98?0:1,C.priorJuice,C.juice);const _=o.recipe,G=g.step+g.progress,U=_?P(1-g.reserve/_.ml):0;N.uRecipe.value.set(+g.id,G,U,g.sipCount||0);const T=_?.base||g.id,Y=(g.liquid[T]||0)+(_&&g.liquid[_.id]||0);if(N.uOrigin.value=P(Y/g.ml),N.uDye.value.set((g.liquid[97]||0)/g.ml,(g.liquid[98]||0)/g.ml,(g.liquid[106]||0)/g.ml,L),N.uColour.value.set(Ae(g)),N.uBefore.value.set(C.prior),N.uNew.value.set(J[V]?.color||16759360),t>0&&g.lastPour===97&&g.liquid[98]&&!m&&(m=Ls(r,g,t)),t>0&&g.jet>0&&!h&&(h=Fs(r,g,t)),t>0&&g.liquid[97]&&!x&&(x=As(r,g,t)),m?.(g,z,D),p?.(g,z,D),h?.(g,z,D),x?.(g,z,D),D===M&&w===b&&!F&&!y&&!L&&!A)return;M=D,b=w,y=F+L+A;const[re,ae]=_s(g,D,q,k),te=u.geometry.getAttribute("position");for(let ce=0;ce<=i;ce++){const xe=j*(ce/i-.5),je=Z(re,ae,.5+.5*v(xe)),we=k*je+q*D,be=k*D-q*je,Ge=ge(g,be);let Ze=Math.sqrt(Math.max(0,Ge*Ge-we*we)),Nt=0;if(o.pitcher&&we<0&&be>o.rim*1e3-17){const[Le,Ie]=Ts(g,we,be);Ze=Le,Nt=Ie}for(let Le=0;Le<=l;Le++){const Ie=v(j*(Le/l-.5)),Oe=Ze*Ie+Nt,Je=P(Math.sqrt(Math.max(0,1-Ze*Ze*(1-Ie*Ie)/(Ge*Ge))));d.setX(Le*(i+1)+ce,Je);const Qe=Math.hypot(we-g.hit[0]*1e3,Oe-g.hit[1]*1e3),Po=1.48*v(.47*Qe-z*18)*Math.exp(-.039*Qe),Do=.36*v(.37*we+.043*Oe-z*12.5)+.21*v(.39*Oe+.14*we-z*9.23),It=.45*Je**19+(Po*F+Do*A)*(1-Je**6)-1.41*L*(1-Je)-1.77*A*Math.exp(-Qe*Qe/64);te.setXYZ(Le*(i+1)+ce,we+q*It,be+k*It,Oe)}}te.needsUpdate=!0,d.needsUpdate=!0,u.geometry.computeVertexNormals()}}const Es={...Rs,97:Xt,98:ht,99:ht,100:On,101:cs,102:Jn,103:ht,106:Xt,107:Zn,108:Qn};function Ys(e,s=2){const{root:t,base:o}=Be("饮品 "+e.id),n=+e.id,r=I(o),a=s===2&&(n===97||n===98)?Bs(o,e):null,f=(Es[n]||Ut)(r,e,s),c=n===108?null:Is(r,e,s),i=vs(r,e,s),l=[99,103,104,105,106].includes(n)?js(r,e,s):null;return t.userData.update=(u,d=0)=>{+u.id===n&&(r.rotation.z=u.tilt||0,a?.(u),f?.(u,d),i(u,d),c?.(u,d),l?.(u,d))},t.userData.setProgress=u=>{e.progress=u,Bt(e),t.userData.update(e,0)},t.userData.update(e,0),t}const eo={73:bn,74:zn,75:An,76:kn,77:Cn,78:Pn,79:Tn,80:Nn,81:En,82:Hn,83:Kn,84:Xn};function Hs(e,s=2){Ce(e);let t;if(eo[e.id])t=rs(eo[e.id](e,s),e,s);else if(e.id>=97&&e.id<=108)t=Ys(e,s);else throw new RangeError("未知的餐品编号 "+e.id);return e.parentUid?rn(t,e):os(t,e,s)}function Ks(e,s=0){const t=+e.id;if(t===73&&s===0)return vn();const{root:o,base:n}=Be("用过的包装");if(t===78)yo(n,1).position.set(0,5.64,0);else if(t===80)Mo(n,2);else if(t===82)zo(n,1,!0).position.y=7.31;else return $n(t,s);return o}const Os=Object.freeze(Object.defineProperty({__proto__:null,capacity:at,cook:Oo,cooked:zt,drinkFinish:on,drinkTick:nn,finishHint:xo,flip:Go,garnish:$o,impactPoint:Jo,kitchenInit:Ce,kitchenModel:Hs,kitchenSpecs:J,kitchenWaste:Ks,liquidColor:Ae,pourInfo:ho,recipeWork:Bt,rollAngle:Lt,sip:en,surfaceHeight:Ve,transfer:Qo},Symbol.toStringTag,{value:"Module"}));export{nn as a,Ce as b,Oo as c,on as d,zt as e,Go as f,$o as g,xo as h,Jo as i,sn as j,J as k,Ae as l,Ve as m,dn as n,Zs as o,ho as p,Ks as q,Bt as r,en as s,Qo as t,Hs as u,Os as v};
