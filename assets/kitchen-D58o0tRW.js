import{am as ht,aa as Se,al as ce,b4 as yo,ay as Nn,ch as wo,ci as fn,cj as Mo,ad as Tn,ck as fo,aL as Wn,c5 as Un,az as Ft,ae as Y,aN as At,aO as _t,af as gt,ag as fe,bu as un,b3 as xt,cl as qo,aW as zo,cm as ko,au as So,aX as pn,aq as ve,cn as Co,ai as ne,cc as lt,av as vt,co as Yn,cp as mn,cq as En,by as Do,cr as Hn,cs as Xn,a_ as Gn,at as On,a$ as dn,ca as Zn,ct as Yt,cu as Kn,cv as $n,ac as hn,aJ as gn,cw as Jn,aw as Fo}from"./section-BGPRB6B4.js";import{R as be,ad as Qn,D as es,Z as ts,G as Et,O as os}from"./tail-DA0CcJ7g.js";import{s as ns,a as ss,W as rs,D as as}from"./silverSpoon-B9ucw2ZM.js";import{s as cs}from"./pineapple-fW7aiHHd.js";function je(e,s,t,o,n,r,a=2,c={}){return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:n,seconds:r,faces:a,...c}}function is(e){const s=o=>{const n=e[Math.max(0,o-1)],r=e[Math.min(e.length-1,o+1)];return(r[1]-n[1])/(r[0]-n[0])},t=[];for(let o=1;o<e.length;o++){const[n,r]=e[o-1],[a,c]=e[o];for(let i=0;i<4;i++){const u=i*.25,l=1-u;t.push([n+(a-n)*u,l*l*(1+2*u)*r+u*u*(1+2*l)*c+u*l*(a-n)*(l*s(o-1)-u*s(o))])}}return[...t,e.at(-1)]}function Ae(e,s,t,o,n,r,a,c={}){c.pitcher&&(r=is(r));const[i,u]=r.at(-1);return{w:e/1e3,d:s/1e3,h:t/1e3,steps:o,parts:["饮品"],ml:n,rim:i/1e3,radius:u/1e3,profile:r,color:a,...c}}const Q={73:je(129,77,26,["捏住角签揭开封膜"],["缺口侧","脂线侧"],6.5,2,{bare:[.113,.054,.0168]}),74:je(91,60,18,["撒上葱盐"],["舌尖","厚切段"],7.8,2,{postGrill:!0}),75:je(99,84,39,["添蒜蓉"],["扇贝柱","裙边"],9.3,1),76:je(168,40,39,[],["串头肉","鸡腿肉","葱段肉","签尾肉"],3.6,4),77:je(105,61,16,[],["卷边","颈肉"],5.2),78:je(136,69,26,["沿骨柄抽下纸套"],["肋尖肉","肉眼","脂盖"],7.5,3),79:je(151,76,35,["沿背线分节掀甲","挤入柠檬汁"],["虾腹","虾尾"],6.1,2,{postGrill:!0}),80:je(84,92,42,["掀开硬盖"],["甜玉米","焦香芝士","奶油玉米"],9,1),81:je(112,51,14,["刷上照烧汁"],["菇帽","菇身"],5.4),82:je(129,47,16,["撕开纸腰封"],["左边一支","中间一支","右边一支"],4.7),83:je(87,87,14,["沿果纤刷蜜"],["左瓣","前瓣","右瓣","后瓣"],4.2),84:je(66,64,34,["在菌褶间放黄油"],["菇冠","菇柄侧"],8.3,1),97:Ae(135,87,123,[],0,[[6,31],[10,35],[21,39],[37,41],[56,39.5],[78,33],[95,26.5],[105,25],[117,27],[120,28]],16753178,{spout:[-48,122,1],pitcher:!0}),98:Ae(75,75,137,[],0,[[11,29.6],[13,31],[36,31.8],[104,34.4],[136,35.2]],14349815),99:Ae(75,75,148,["夹入白桃片","回旋搅拌"],260,[[9,27],[12,28],[144,35]],16100420),100:Ae(69,91,201,["向外扳开钢扣","向上拔出软木塞"],350,[[5,26],[11,29.5],[119,29.5],[135,26],[148,15],[155,11.5],[189,11.5]],11146300,{sealed:!0}),101:Ae(63,63,123,["抬拉环 · 压下金属舌"],300,[[4,24],[10,29.8],[106,29.8],[117,25],[121,25]],16746105,{sealed:!0,spout:[-14,121,0]}),102:Ae(120,106,182,["拔开椰顶拉片","撕开吸管纸套","插入粗吸管"],280,[[17,25],[33,38],[74,40],[90,33],[110,12],[115,6]],15525319,{sealed:!0,straw:!0}),103:Ae(77,77,154,["沿冰块淋入浓缩","转匙搅拌"],270,[[10,29],[13,32],[54,33],[153,35]],16310980,{ice:3,sealed:!0,recipe:{step:0,id:106,ml:36}}),104:Ae(124,97,66,["推奶拉花"],162,[[7,20],[9,24],[17,33],[29,39],[45,43],[64,44]],10706994,{sealed:!0,recipe:{step:0,id:103,ml:44}}),105:Ae(95,95,89,["轻敲粉筛","茶筅击拂","沿杯壁淋入抹茶"],188,[[14,15],[20,27],[30,34],[43,37],[87,41]],6521396,{sealed:!0,recipe:{step:2,id:105,ml:32,base:103}}),106:Ae(134,98,137,["放入方糖","转匙搅拌"],360,[[5,40],[10,45],[19,45.5],[58,38],[79,30],[105,26],[122,27],[134,31]],4922634,{spout:[-48,136,0],pitcher:!0}),107:Ae(65,65,136,["旋起防拆盖","拉耳揭开内膜"],235,[[6,24],[12,29],[82,29],[95,27],[109,19],[130,18]],13152217,{sealed:!0}),108:Ae(66,55,161,["撕开吸管套","拉长吸管","向下刺破铝膜"],230,[[4,28],[99,28],[112,16]],7619115,{sealed:!0,straw:!0})};Q[79].bare=[.14,.086,.039];Q[80].bare=[.084,.084,.042];const D=(e,s=0,t=1)=>Math.max(s,Math.min(t,e)),ls=Math.PI*2,Ke=1e-8,ct=e=>Number.isFinite(e)?e:0;function Ye(e){const s=Q[e.id];return s&&(e.seed??(e.seed=1),e.progress??(e.progress=0),e.step??(e.step=0),e.removed??(e.removed=[]),s.faces?(e.face??(e.face=0),e.heat??(e.heat=Array(s.faces).fill(0)),e.sears??(e.sears=[]),e.fat??(e.fat=1),e.moisture??(e.moisture=[1,1,1,1].slice(0,s.faces)),e.drips??(e.drips=0),e.temp??(e.temp=0)):(e.ml??(e.ml=e.liquid?Object.values(e.liquid).reduce((t,o)=>t+o,0):s.ml),e.liquid??(e.liquid=e.ml>0?{[s.recipe?.base||e.id]:e.ml}:{}),e.ice??(e.ice=s.ice||0),e.lime??(e.lime=!1),e.mix??(e.mix=1),e.tilt??(e.tilt=0),e.foam??(e.foam=0),e.swirl??(e.swirl=0),e.lastPour??(e.lastPour=+e.id),e.pulse??(e.pulse=0),e.jet??(e.jet=0),e.lipWet??(e.lipWet=0),e.hit??(e.hit=[0,0]),e.sipCount??(e.sipCount=0),e.lime&&(e.limeSettled??(e.limeSettled=e.ml>146||e.sipCount>0)),s.recipe&&(e.reserve??(e.reserve=e.ml<=0&&e.step>s.recipe.step?0:s.recipe.ml),Po(e)))),e}function Po(e){const s=Q[e.id]?.recipe;if(!s||e.ml==null||e.reserve==null)return 0;const t=D(e.step+e.progress-s.step),o=s.ml*D((t-.13)/.8),n=Math.min(e.reserve,Math.max(0,o-(s.ml-e.reserve)),Math.max(0,Rt(e)-e.ml));if(n>Ke&&(e.ml+=n,e.reserve-=n,e.reserve<Ke&&(e.reserve=0),e.liquid[s.id]=(e.liquid[s.id]||0)+n,e.lastPour=s.id,e.pulse=1,e.mix=0),+e.id==103&&e.step>0){const r=D(e.step-1+e.progress);r>(e.stirred||0)&&(e.mix=Math.max(e.mix,r),e.stirred=r,e.swirl=1)}return n>Ke?n:0}function uo(e){const s=Q[e.id]?.faces;return!!s&&e.heat?.length>=s&&e.heat.slice(0,s).every(t=>t>=1)}function fs(e){Ye(e);const s=Q[e.id]?.faces||1;return s<2||!Q[e.id].postGrill&&e.step<Q[e.id].steps.length?!1:(e.face=(e.face+1)%s,!0)}function Vo(e){const s=e.face||0;return+e.id==76?s*Math.PI/2:s===2?Math.PI/2:s*Math.PI}function us(e,s){const t=u=>(ct(u)/.012%1+1)%1,o=t(e.x),n=t(e.z),r=ct(e.angle)%ls,a=e.face,c=(u,l)=>Math.min(Math.abs(u-l),1-Math.abs(u-l))<.035;let i=e.sears.find(u=>u.f===a&&Math.abs(u.a-r)<.014&&c(u.x,o)&&c(u.z,n));if(!i){if(i={f:a,a:r,x:o,z:n,d:0},+e.id==73){const u=D(.5*(e.heat[0]+e.heat[1]-s));i.sx=1-.05*u,i.sz=1-.085*u}if(e.sears.push(i),e.sears.length>48){let u=0;for(let l=1;l<e.sears.length-1;l++)e.sears[l].d<e.sears[u].d&&(u=l);e.sears.splice(u,1)}}i.d+=s}function ps(e,s,t=1,o=!1){Ye(e);const n=Q[e.id];if(!n?.faces||!n.postGrill&&e.step<n.steps.length||s<=0)return{ready:!1,drip:!1,sizzle:0};const r=uo(e),a=e.face,c=D(Math.hypot(ct(e.x),ct(e.z))/.17),i=D(t)*(1.08-.48*c*c);e.temp+=(i-e.temp)*(1-Math.exp(-s*(i>e.temp?1.05:.32)));const u=i*(a===2&&+e.id==78?2.9:1)/n.seconds,l=e.heat[a],d=Math.max(0,Math.min(s*u,(o?1.22:3)-l));e.heat[a]=l+d,d>0&&(us(e,d),e.moisture[a]=Math.exp(-1.5*e.heat[a]));const f=e.fat,p=e.id>=81?.085:e.id===75?.21:.32;e.fat=Math.max(.02,e.fat-p*d*D((e.heat[a]-.18)*2.8));const m=Math.max(0,Math.floor((1-e.fat)*15)-Math.floor((1-f)*15));return e.drips+=m,{ready:!r&&uo(e),drip:m>0,sizzle:D(e.temp*(e.moisture[a]*.75+e.fat*.25)),burnt:e.heat[a]>=1.68}}const Ht=new Map;function Ee(e){const s=+(e?.id??e);if(Ht.has(s))return Ht.get(s);const t=Q[s].profile,o=[];let n=0;for(let a=1;a<t.length;a++){const[c,i]=t[a-1],[u,l]=t[a],d=Math.ceil(u-c),f=(u-c)/d;for(let p=0;p<d;p++){const m=c+(p+.5)*f,h=i+(l-i)*(p+.5)/d,g=Math.PI*h*h*f*.001;n+=g,o.push({y:m,r:h,dv:g,dy:f,ml:n})}}const r={samples:o,ml:n,min:t[0][0],max:t.at(-1)[0],radius:Math.max(...t.map(a=>a[1]))};return Ht.set(s,r),r}function he(e,s){const t=Q[e.id].profile;if(s<=t[0][0])return t[0][1];for(let o=1;o<t.length;o++)if(s<=t[o][0]){const[n,r]=t[o-1],[a,c]=t[o];return r+(c-r)*(s-n)/(a-n)}return t.at(-1)[1]}function xn(e,s,t,o){let n=0;for(const r of e){const a=(o-r.y*t)/(s*r.r);a>=1?n+=r.dv:a>-1&&(n+=r.dv*(Math.acos(-a)+a*Math.sqrt(1-a*a))/Math.PI)}return n}function vn(e){return(e.ice||0)*11.85+(e.lime?7.1:0)}function Rt(e,s=e.tilt||0){const t=Ee(e);let o=t.ml;if(Math.abs(s)>1e-5){const n=Math.abs(Math.sin(s)),r=Math.cos(s),a=Q[e.id];o=xn(t.samples,n,r,(r*a.rim-n*a.radius)*1e3)}return Math.max(0,o-vn(e))}function Ue(e,s=e.tilt||0){const t=Ee(e),o=D(e.ml+Math.min(vn(e),e.ml*1.2),0,t.ml);if(Math.abs(s)<1e-5){if(!o)return t.min/1e3;const i=t.samples.find(u=>u.ml>=o);return(i?i.y+i.dy*(.5+(o-i.ml)/i.dv):t.max)/1e3}const n=Math.abs(Math.sin(s)),r=Math.cos(s);let a=Math.min(t.min*r,t.max*r)-n*t.radius,c=Math.max(t.min*r,t.max*r)+n*t.radius;for(let i=0;i<17;i++){const u=(a+c)/2;xn(t.samples,n,r,u)<o?a=u:c=u}return(a+c)/2e3}function it(e){const s=Q[e?.id];return!!s?.profile&&!(e.crushed>0)&&(!s.sealed||(e.step||0)>=s.steps.length)}function $e(e){let s=0,t=0,o=0,n=0;for(const[r,a]of Object.entries(e.liquid||{})){const c=Q[r]?.color||16776426,i=a*(+r==98?.18:+r==106?4.3:+r==105?3.8:1);s+=(c>>>16)*i,t+=(c>>>8&255)*i,o+=(c&255)*i,n+=i}return n?Math.round(s/n)<<16|Math.round(t/n)<<8|Math.round(o/n):Q[e.id]?.color}function bn(e,s=e.tilt||0){Ye(e);const t=Q[e.id],[o,n,r]=t.spout||[-t.radius*1e3,t.rim*1e3,0],a=Math.sin(s),c=Math.cos(s),i=(o*c-n*a)/1e3,u=(o*a+n*c)/1e3,l=+e.id==101?.0209:t.radius,d=+e.id==107?.0036:0,f=Math.max(0,Ue(e,s)-(t.rim*c-l*a)-d),p=Math.sqrt(2*9.81*f),m=Math.min(.68,p*.62),h=D(s-1.06,0,1.2),g=!it(e)||t.straw||e.ml<Ke||f<5e-5?0:Math.min(135,p*(t.pitcher?156:e.id==107?48:93))*D(e.ml/8,.32,1);return{x:i,y:u,z:r/1e3,vx:-m*Math.cos(h),vy:-.03-m*Math.sin(h),vz:0,rate:g,color:$e(e)}}function ms(e,s,t){const o=Ue(s,0),n=t.y+o,r=(e.vy+Math.sqrt(e.vy*e.vy+19.62*Math.max(0,e.y-n)))/9.81,a=e.x+e.vx*r-t.x,c=e.z+e.vz*r-t.z,i=Math.max(.001,he(s,o*1e3)*.001-.00128),u=Math.min(1,i/Math.max(1e-4,Math.hypot(a,c))),l=t.angle||0,d=Math.cos(l),f=Math.sin(l);return[u*(a*d-c*f),u*(a*f+c*d)]}function jo(e,s){const t=D(s,0,e.ml);if(!t)return 0;const o=(e.ml-t)/e.ml;for(const n in e.liquid)e.liquid[n]*=o,e.liquid[n]<Ke&&delete e.liquid[n];return e.ml=Math.max(0,e.ml-t),e.ml<Ke&&(e.ml=0),t}function ds(e,s,t,o=0,n=0){const r=typeof e=="number";if(!r&&e&&Ye(e),s&&Ye(s),e===s||!e||!Number.isFinite(t)||t<=0||!r&&(!it(e)||Q[e.id].straw))return{sent:0,added:0,spill:0};const a=Math.min(t,r?t:e.ml),c=s&&it(s)?Math.min(a,Math.max(0,Rt(s)-s.ml)):0;if(c>Ke){const i=r?{[e]:c}:e.liquid,u=r?c:e.ml;let l=e.id||e,d=0;for(const[h,g]of Object.entries(i))s.liquid[h]=(s.liquid[h]||0)+c*g/u,g>d&&(l=+h,d=g);s.ml>0&&Object.keys(s.liquid).length>1&&(s.lastPour!==l?s.mix=0:s.mix=Math.max(0,s.mix-c*.001)),s.lastPour=l,s.hit=[ct(o),ct(n)],s.ml+=c,s.lime&&s.ml>146&&(s.limeSettled=!0),s.pulse=1,s.jet=D(Math.max(s.jet,.58+Math.min(.42,c*.17)));const f=Math.hypot(s.hit[0],s.hit[1]),p=1-.78*D(f/Q[s.id].radius)**2,m=(s.liquid[98]||s.liquid[101]||0)>0;s.foam=D(s.foam+c*p*(m?.009:.001)*(s.ice?1.26:.68))}return r||(jo(e,a),a>Ke&&(e.lipWet=1)),{sent:a,added:c,spill:a-c}}function hs(e,s){Ye(e);const t={spill:0,changed:!1};if(!it(e))return t;if(s==="stir")e.swirl=1,e.mix=D(e.mix+.35);else{if(Q[e.id].radius<.024)return t;if(s==="ice"&&e.ice<3)e.ice=3,e.dropIce=.57;else if(s==="lime"&&!e.lime)e.lime=!0,e.limeSettled=e.ml>146,e.dropLime=.42;else return t}return e.pulse=1,{changed:!0,spill:jo(e,Math.max(0,e.ml-Rt(e)))}}function gs(e,s=32){return Ye(e),!it(e)||!Number.isFinite(s)||s<=0||e.ml<=0||e.strawY!=null&&e.strawY>Ue(e)?0:(e.sipCount++,e.pulse=1,jo(e,s))}const xs={99:["舀起白桃片","再舀一片白桃","舀起杯底的白桃"],101:["捏扁空罐"],102:["移开吸管，掀开椰顶","沿内壁刮取椰肉"],107:["刮取瓶壁的酸奶","舀起瓶底的蓝莓"],108:["沿折线压扁纸盒"]};function yn(e){return!e||!it(e)||e.ml>.005||e.step<Q[e.id].steps.length?"":xs[e.id]?.[e.finishStep||0]||""}function vs(e){const s=yn(e);return s?(e.finishStep=(e.finishStep||0)+1,(+e.id==101||+e.id==108)&&(e.crushed=.01),+e.id==102&&e.finishStep===1&&(e.lidLift=.01),s):""}function bs(e,s){!Q[e.id]?.profile||s<=0||(e.ml==null&&Ye(e),e.dropIce>0&&(e.dropIce=Math.max(0,e.dropIce-s)),e.dropLime>0&&(e.dropLime=Math.max(0,e.dropLime-s)),e.crushed&&(e.crushed=D(e.crushed+s*2.23)),e.lidLift&&(e.lidLift=D(e.lidLift+s*1.47)),e.mix=D(1-(1-e.mix)*Math.exp(-s*(.12+e.swirl*2.5))),e.pulse=Math.max(0,e.pulse-s*1.5),e.jet=Math.max(0,(e.jet||0)-s*3.91),e.lipWet=Math.max(0,(e.lipWet||0)-s*.286),e.foam=Math.max(0,e.foam-s*.15),e.swirl=Math.max(0,e.swirl-s*.65))}function ys(e,s){const t=[];function o(n){if(n.visible){if(n.userData.part===s){t.push(n);return}for(const r of n.children)o(r)}}return o(e),t}function xa(e,s){const t=new ht;e.updateWorldMatrix(!0,!0);const o=new Se().copy(e.matrixWorld).invert(),n=new Se,r=new ce;for(const i of ys(e,s))i.traverseVisible(u=>{if(!u.geometry||u.userData.fx)return;n.multiplyMatrices(o,u.matrixWorld);const l=u.geometry.attributes.position;for(let d=0;d<l.count;d++)u.isMesh?u.getVertexPosition(d,r):r.fromBufferAttribute(l,d),t.expandByPoint(r.applyMatrix4(n))});if(t.isEmpty())return null;const a=t.getCenter(new ce),c=t.getSize(new ce);return{center:{x:a.x,y:t.min.y,z:a.z},size:[c.x,c.z,c.y].map(i=>Math.max(.002,i))}}function ws(e,s){const t=new yo;if(t.name=e.name+" · 分切",s.empty)return t;function o(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const c of[...a.children])o(c)||a.remove(c);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!o(e))return t;const n=new ht;e.updateWorldMatrix(!0,!0);const r=new ce;if(e.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let c=0;c<a.geometry.attributes.position.count;c++)a.isMesh?a.getVertexPosition(c,r):r.fromBufferAttribute(a.geometry.attributes.position,c),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);e.position.set(-a.x,-n.min.y,-a.z)}return t.add(e),t.userData={...e.userData},t}const T=Math.PI,B=T*2,M=Math.sin,S=Math.cos,oe=(e=0,s=0,t=0)=>new ce(e,s,t),O=(e,s,t)=>e+(s-e)*t;function ie(e){let s=e|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function We(e){return e.userData.shared=!0,e}function H(e=null,s=0,t=0,o=0){const n=new yo;return n.position.set(s,t,o),e&&e.add(n),n}function Je(e){const s=H(),t=H(s);return s.name=e,t.scale.setScalar(.001),{root:s,base:t}}function Fe(e,s,t,o=0,n=0,r=0){if(s.removed?.includes(t))return null;const a=H(e,o,n,r);return a.userData.part=t,a.name="bite-"+t,a}function X(e,s=.45,t=0,o={}){const n=new Nn({color:e,roughness:s,metalness:t,...o});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const Xt=new Map;function Z(e,s=.45,t=0){const o=[e,s,t].join();return Xt.has(o)||Xt.set(o,We(X(e,s,t))),Xt.get(o)}function U(e,s,t,o=0,n=0,r=0,a=0){const c=new Tn(s,typeof t=="number"?Z(t):t);return c.position.set(o,n,r),c.renderOrder=a,e?.add(c),c}function De(e,s=48,t=0,o=B){return new Un(e.map(([n,r])=>new Ft(r,n)),s,t,o)}function Me(e,s,t,o=48,n=0,r=0,a=0,c=0){return U(e,De(t,o),s,n,r,a,c)}function le(e,s,t,o,n,r=48,a=0,c=0,i=0,u=6){const l=U(e,new wo(t,o,u,r),s,a,n,c,i);return l.rotation.x=-T/2,l}function He(e,s,t,o,n,r,a,c=18,i=0,u=t){return U(e,new fo(t,u,o,c),s,n,r,a,i)}function ge(e,s,t,o,n,r=0,a=0,c=0,i=0,u=0,l=2){return U(e,i?new fn(t,o,n,l,i):new Mo(t,o,n),s,r,a,c,u)}const Gt=new Map;function bt(e){return Gt.has(e)||Gt.set(e,We(new un(1,e,Math.max(4,Math.round(e*.68))))),Gt.get(e)}function Te(e,s,t,o,n,r,a,c,i=12,u=0){const l=U(e,bt(i),s,t,o,n,u);return l.scale.set(r,a,c),l}function Ce(e,s,t,o,n=18,r=6,a=!1,c=0){const i=new xt(t.map(u=>u.isVector3?u:oe(...u)),a);return U(e,new qo(i,n,o,r,a),s,0,0,0,c)}function Xe(e,s,t,o){const n=new gt;return n.setAttribute("position",new fe(e,3)),s&&n.setIndex(s),t&&n.setAttribute("uv",new fe(t,2)),o&&n.setAttribute("color",new fe(o,3)),n.computeVertexNormals(),n}function $(e,s,t,o=!1){const n=[],r=[],a=[];for(let c=0;c<=s;c++)for(let i=0;i<=e;i++){const u=i/e,l=c/s;if(n.push(...t(u,l,i,c)),a.push(u,l),i===e||c===s)continue;const d=c*(e+1)+i,f=d+1,p=d+e+1,m=p+1;o?r.push(d,p,f,f,p,m):r.push(d,f,p,f,m,p)}return Xe(n,r,a)}function Bt(e,s){const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const n=s(t.getX(o),t.getY(o),t.getZ(o),o);t.setXYZ(o,...n)}return t.needsUpdate=!0,e.computeVertexNormals(),e}function de(e,s,t,o=0){if(!t.length)return null;const n=Wn(t,!1);for(const r of t)r.userData.shared||r.dispose();return U(e,n,s,0,0,0,o)}function pe(e,s,t,o,n=6,r=0,a=null){if(t<=0)return null;const c=a||bt(n),i=c.getAttribute("position"),u=[],l=[],d=[],f=new Se,p=new At,m=new _t,h=oe(),g=oe(),b=oe(),y=new Y;for(let v=0;v<t;v++){const x=o(v);if(!x)continue;const[w,q,z,k,C=k,P=k,F=0,V=0,A=0,j]=x,R=u.length/3;f.compose(h.set(w,q,z),p.setFromEuler(m.set(F,V,A)),g.set(k,C,P)),j!=null&&y.set(j);for(let W=0;W<i.count;W++)b.fromBufferAttribute(i,W).applyMatrix4(f),u.push(b.x,b.y,b.z),j!=null&&d.push(y.r,y.g,y.b);if(c.index)for(const W of c.index.array)l.push(W+R)}return u.length?U(e,Xe(u,l.length?l:null,null,d.length?d:null),s,0,0,0,r):null}function Ms(e,s,t,o=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=o;a++){const c=(r+a/o)*T/2;n.push([(r===0||r===3?1:-1)*(e*.5-t)+t*S(c),(r<2?1:-1)*(s*.5-t)+t*M(c)])}return n}function Yo(e,s,t,o=4){const n=t.map(([a,c,i,u])=>Ms(c,i,u,o).map(([l,d])=>[l,a,d])),r=n[0].length;return U(e,$(r,n.length-1,(a,c,i,u)=>n[u][i%r],!0),s)}let Mt;function Qe(){if(Mt)return Mt;const e=256,s=ie(18301),t=new Uint8Array(e*e*4),o=Float32Array.from({length:65536},s),n=(c,i)=>o[(c&255)+((i&255)<<8)];function r(c,i,u){const l=Math.floor(c/u),d=Math.floor(i/u),f=e/u-1;let p=c/u-l,m=i/u-d;return p=p*p*(3-2*p),m=m*m*(3-2*m),O(O(n(l,d),n(l+1&f,d),p),O(n(l,d+1&f),n(l+1&f,d+1&f),p),m)}for(let c=0;c<e;c++)for(let i=0;i<e;i++){const u=(c*e+i)*4,l=r(i,c,16),d=r(i,c,8),f=r(i,c,4),p=r(i,c,2);t[u]=Math.round(255*(.35*l+.23*d+.21*f+.13*p+.08*s())),t[u+1]=Math.round(255*(.35*f+.35*p+.3*s())),t[u+2]=Math.round(255*s()),t[u+3]=255}const a=We(new zo(t,e,e));return a.generateMipmaps=!0,a.minFilter=ko,a.magFilter=So,a.wrapS=a.wrapT=pn,a.needsUpdate=!0,Mt=a,Mt}const po=new WeakMap,qs=`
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
`,zs=`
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
`,ks=`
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
`,Ss=`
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
`;function re(e,s={}){const{pine:t=!1,rough:o=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:c=1,dots:i=.14,roasted:u=null,grate:l=.75,pigment:d=1,char:f=1,fibre:p=0,cutAt:m=1e4,toast:h=.25,rate:g=1,extra:b={}}=s,y=X(e,o,n,b),v=u!=null,x=zs+(s.joint?s.joint+`
#endif
`:ks),w={qField:{value:Qe()},qTexture:{value:new ve(r,a,c,i)},qHeat:{value:new ve(0,0,0,0)},qStyle:{value:new ve(0,l,d,f)},qSection:{value:new ve(p,m,h,g)},qRoast:{value:new Y(u??e)}};return v&&(w.qPoses={value:Array.from({length:8},()=>new ve)},w.qTime={value:Array.from({length:8},()=>new ve(0,0,0,0))},po.set(y,w)),y.customProgramCacheKey=()=>t?"isle38-pineapple":v?"isle38-searing-2":"isle38-grain-2",y.onBeforeCompile=q=>{Object.assign(q.uniforms,w);const z=(t?`#define HONEY_RING
`:"")+(v?`#define GRATE
`:"")+qs;q.vertexShader=z+(v?`attribute vec3 qRest; attribute vec3 qN;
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
`+x).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",Ss)},y}function Cs(e,s,t){e.updateWorldMatrix(!0,!0);const o=new Se().copy(e.matrixWorld).invert(),n=new Set;e.traverse(a=>{if(!a.isMesh||!po.has(a.material))return;n.add(po.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const c=a.geometry,i=new Se().multiplyMatrices(o,a.matrixWorld),u=new Co().getNormalMatrix(i);c.setAttribute("qRest",c.attributes.position.clone().applyMatrix4(i)),c.setAttribute("qN",c.attributes.normal.clone().applyNormalMatrix(u))});const r=Q[s.id].faces;return a=>{if(!n.size)return;const c=a.heat,i=a.sears.length>8?[...a.sears].sort((u,l)=>l.d-u.d).slice(0,8):a.sears;for(const u of n){u.qStyle.value.x=r,u.qHeat.value.set(c[0],c[1]||0,c[2]||0,c[3]||0);for(let l=0;l<8;l++){const d=i[l];if(!d){u.qTime.value[l].set(0,0,0,0);continue}const f=r===4?d.f*T*.5:d.f===2?T*.5:d.f*T;u.qPoses.value[l].set(S(d.a),M(d.a),d.x,d.z),u.qTime.value[l].set(d.d,S(f),M(f),t[d.f]??0)}}}}function Ds(e){const s=Math.max(.27,Math.hypot(e.vx,e.vy,e.vz));return D(Math.sqrt(e.rate*1e-6/(Math.PI*s)),.001,.009)}function Fs(e=!1){const s=X(16755752,.14,.017,{side:ne,transparent:!0,opacity:.97,envMapIntensity:1.21}),t=new ve,o=new ve,n=new ve(0,1,1,Number(e));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,c=1)=>{const i=r.color??16753178,u=i===14349311||i===14349815,l=i>>>16&255,d=i>>>8&255,f=i&255,p=D((l-f-73)/142)*D((d-60)/71);s.color.setHex(i),s.opacity=u?.54:.945,s.emissive.copy(s.color).multiplyScalar(u?.064:.156),t.set(r.x||0,r.y||0,r.z||0,a||0),o.set(r.vx||0,r.vy||0,r.vz||0,D((r.rate||0)/98)),n.set(Number(u),p,c,Number(e))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:t},r.uniforms.uJetVelocity={value:o},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:Qe()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const Ot=new Map;function Ps(e){const s=(e>>>0)%13;if(Ot.has(s))return Ot.get(s);const t=ie(12733+s*7997),o=512,n=256,r=new Uint8Array(o*n*4),a=new Float32Array(o*n);function c(m,h,g,b){const y=Math.max(0,Math.floor(m-g-1)),v=Math.min(o-1,m+g+1),x=Math.max(0,Math.floor(h-g-1)),w=Math.min(n-1,h+g+1);for(let q=x;q<=w;q++)for(let z=y;z<=v;z++){const k=D((g+.8-Math.sqrt((z-m)*(z-m)+(q-h)*(q-h)))/1.5);a[q*o+z]=Math.max(a[q*o+z],b*k)}}function i(m,h,g,b,y,v,x){const w=g;let q=0;const z=1.12;for(let k=0;k<b;k+=z){q=q*.72+(t()-.5)*.55,g=O(g,w,.082)+.25*q,m+=S(g)*z,h+=M(g)*z;const C=y*(1-k/b)**.72*(.76+.22*S(k*.13)+t()*.25);c(m,h,Math.max(.14,C),x),v>0&&k>4&&t()<.034&&i(m,h,g+(t()>.5?-1:1)*(.48+t()*.72),b*(.1+.38*t()),C*.48,v-1,x*.95)}}const u=n*(.55+t()*.14);i(o+2,u,T+.24,392,7.7,2,.99),i(o*.8,u-20,T+.94,163,5.6,2,.96),i(o*.67,u-39,T-.79,219,4.8,2,.96),i(o+5,n*.075,T-.03,540,9,2,.98),i(-5,n*.906,.04,560,8,2,.95);for(let m=0;m<60;m++)i(t()*o,t()*n,(t()>.52?-1:1)*(.22+t()*1.05),22+t()*96,.55+t()**2*3.1,1,.45+t()*.53);for(let m=0;m<108;m++){const h=(t()>.51?1:-1)*(.45+t()*.78);i(t()*o,t()*n,h,13+t()*47,.54+t()**2*1.64,1,.27+t()*.52)}for(let m=0;m<1e3;m++){const h=t()*o,g=t()*n,b=t()**4*1.35;b>.12&&c(h,g,b,.22+t()*.62)}const l=Array.from({length:4096},t),d=(m,h)=>l[m*13+h*67&4095];function f(m,h){const g=Math.floor(m),b=Math.floor(h),y=m-g,v=h-b;return O(O(d(g,b),d(g+1,b),y),O(d(g,b+1),d(g+1,b+1),y),v)}for(let m=0;m<n;m++)for(let h=0;h<o;h++){const g=m*o+h,b=h+3*f(.05*h,.052*m)+2*M(m*.19+h*.014),y=m+7*M(h*.027+m*.011)+4*f(h*.024,m*.057)+1.15*f(h*.15,m*.25),v=D(Math.round(m+(f(h*.09,m*.15)-.5)*3),0,n-1)*o+D(Math.round(h+(f(h*.16,m*.06)-.5)*3),0,o-1),x=.36*f(.018*b,.03*y)+.26*f(.037*b,.095*y)+.27*f(.09*b,.44*y)+.11*t(),w=.57*f(.075*b,.53*y)+.23*f(.18*b,.23*y)+.2*t();r[4*g]=Math.round(255*a[v]),r[4*g+1]=Math.round(255*x),r[4*g+2]=Math.round(255*D(.6*w+.3*x+.1*a[v])),r[4*g+3]=Math.round(255*D(.39*f(h*.031,m*.043)+.323*f(b*.073,y*.089)+.201*f(y*.213,b*.191)+.086*t()))}const p=We(new zo(r,o,n));return p.generateMipmaps=!0,p.minFilter=ko,p.magFilter=So,p.wrapS=p.wrapT=Yn,p.needsUpdate=!0,Ot.set(s,p),p}const Eo=`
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
`,Vs=`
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
`;function js(e){const s=X(16777215,.34),t=Ps(e.seed);s.envMapIntensity=.79;const o={uRoast:{value:new Ft},uHeld:{value:0},uShine:{value:0},uMuscle:{value:t},uMoist:{value:Qe()},uPoses:{value:Array.from({length:10},()=>new ve)},uMoisture:{value:new Ft(1,1)},uContact:{value:Array.from({length:10},()=>new ve)}};s.customProgramCacheKey=()=>"isle38-muscle-3",s.onBeforeCompile=r=>{Object.assign(r.uniforms,o),r.vertexShader=`attribute float steakCut;
`+Eo+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),r.fragmentShader=Eo+r.fragmentShader.replace("#include <color_fragment>",Vs).replace("#include <normal_fragment_maps>",`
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
      `)};function n(r){o.uRoast.value.set(r.heat[0],r.heat[1]),o.uMoisture.value.fromArray(r.moisture),o.uHeld.value=r.step?(+r.held||0)*(r.face?-1:1):0,o.uShine.value=D(Math.max(...r.heat)*1.05)*r.fat;const a=r.sears.length>10?[...r.sears].sort((c,i)=>i.d-c.d).slice(0,10):r.sears;for(let c=0;c<10;c++){const i=a[c];i&&o.uPoses.value[c].set(S(i.a),M(i.a),i.x,i.z),o.uContact.value[c].set(i?.d||0,i?.f||0,i?.sx||1,i?.sz||1)}}return n(e),{m:s,update:n,sag:o.uHeld}}function mo(e,s,t){const o=e%77,r=(19.74+5.52*s+1.37*M(s*7+o)+.82*be(6.14*s,t*1.08,o))*t+2.07*M(6*s+o)+.67*M(17*s+t*5+o)+.73*be(12*s,t*3,o)+.35*be(24*s,t*6,o+5.3);let a=-55.5+111*s;const c=Math.max(0,1-Math.abs(s-.5)*2),i=Math.max(0,Math.abs(t)-.69)/.31,u=Math.max(0,1-Math.abs(t-.21)*4.18);return a+=((.84*M(4*t+o)+2.21*t+7.16*u)*(1-s)+1.16*M(7*t)*s)*(1-c),a+=Math.sign(.5-s)*i*i*4*(1-c)**4,[a,r]}function ho(e,s,t){const o=t%37;return 6.08+.614*M(.076*e+.063*s+o)+.38*M(.12*s-.05*e+o)+.675*be(e*.091,s*.137,o)+.245*be(e*.24,s*.31,o+.45)}function As(e,s,t,o,n){const r=o*.5,a=r+.5,c=[5,14,38][n],i=[8,17,43][n],u=[2,4,8][n],l=[],d=[],f=[],p=[];function m(v,x,w,q=!1){p.push([v,x,q]);const z=l.length/3;for(let k=0;k<=x;k++)for(let C=0;C<=v;C++){const[P,F,V]=w(C/v,k/x),[A,j]=mo(t,P,F),R=D(Math.min(P,1-P)*24.3),W=D((1-Math.abs(F))*5.87),E=1.62*(1-Math.min(R,W))**1.76,L=ho(A,j,t),_=.29*M(.53*A+.39*j+.29*V)+.27*S(.31*A-.71*j+1.24*V)+.22*M(.19*A+.26*j),N=(L-E)*V+.16*M(.24*A+.17*j),G=Math.max(0,1-V*V)**.64,K=A+(1-R)*G*Math.sign(P-.5)*(1.18+_),J=j+(1-W)*G*Math.sign(F)*(1.29+_);if(l.push(K,N,J),d.push((K+56)/112,(J+27+N*.5)/54),C===v||k===x)continue;const se=z+(v+1)*k+C,ee=se+1,ue=se+v+1,ye=ue+1;q?f.push(se,ue,ee,ee,ue,ye):f.push(se,ee,ue,ee,ye,ue)}}for(const v of[-1,1])m(c,i,(x,w)=>[O(r,a,x),w*2-1,v],v>0),m(c,u,(x,w)=>[O(r,a,x),v,w*2-1],v<0);m(i,u,(v,x)=>[o?a:r,v*2-1,x*2-1],!!o);const h=f.length,g=l.length/3;m(i,u,(v,x)=>[.5,v*2-1,x*2-1],!o);const b=Xe(l,f,d),y=new Uint8Array(l.length/3);if(y.fill(255,g),b.setAttribute("steakCut",new vt(y,1,!0)),b.userData.exterior=h,n===2&&Object.assign(b.userData,{count:h,motionGrid:p}),n){const v=b.attributes.normal,x=new Map,w=new ce,q=new ce;for(let z=0;z<l.length;z+=3){if(Math.abs(l[z])<.001)continue;const k=Math.round(l[z]*10)+","+Math.round(l[z+1]*10)+","+Math.round(l[z+2]*10),C=x.get(k);C?C.push(z/3):x.set(k,[z/3])}for(const z of x.values())if(!(z.length<2)){w.set(0,0,0);for(const k of z)w.add(q.fromBufferAttribute(v,k));w.normalize();for(const k of z)v.setXYZ(k,w.x,w.y,w.z)}}return U(e,b,s)}function wn(e,s,t=!1){const o=H(e),n=Z(10081724,.29);if(Yo(o,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Yo(o,Z(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])ge(o,Z(8568739,.38),94,.85,1,0,3.57,r,.3);if(t){const r=ie(1723);pe(o,X(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return o}function Mn(e,s,t=!1){const o=H(e),n=X(15268340,.09,.39,{transparent:!0,opacity:.15,side:ne,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=f=>{f.vertexShader=`varying vec2 kUV;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      kUV=uv;
    `),f.fragmentShader=`varying vec2 kUV;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const r=H(o);ge(r,Z(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let f=0;f<(s?3:1);f++)ge(r,16775145,.52,.28,7,1+f*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,c=s?9:3,i=U(o,$(a,c,()=>[0,0,0],!0),n,0,0,0,9);i.frustumCulled=!1,i.userData.handle="peel";const u=U(o,$(a,1,()=>[0,0,0],!0),X(16318460,.13,.19,{transparent:!0,opacity:.65,side:ne}),0,0,0,10);u.frustumCulled=!1;let l=-1;function d(f){const p=t?1:D(f);if(l===p)return;l=p;function m(h,g){const b=1-p,y=(g-.5)*73,v=126-4.5*Math.max(0,Math.abs(g-.5)*10-4)**2,x=t?21:0;if(h<=b){const F=Math.max(0,Math.abs(g-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),V=.161*M(13.25*h+4.61*g)*M(8.41*g)+2.45*F*S(81.82*g+37.15*h);return[(h-.5)*v,19.55+M(T*h)*(.34*M(5*g)-.8)+V,y]}const w=(h-b)*v,q=7.2+.025*w,z=(b-.5)*v,k=w/q,C=q*M(k),P=q*(1-S(k));return[z+C-w*.09+x,19.7+P+M(y*.9+w*.3)*p*.62-(t?15:0),y]}for(const[h,g,b]of[[i,c,!1],[u,1,!0]]){const y=h.geometry.attributes.position;for(let v=0;v<=g;v++)for(let x=0;x<=a;x++)y.setXYZ(v*(a+1)+x,...m(x/a,b?.986+.014*v:v/c));y.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...m(1,.81)),r.rotation.z=p*126/(7.2+.025*p*126)}return d(0),d}function _s(e=2){const{root:s,base:t}=Je("薄荷色生食托 · 余膜");return wn(t,e,!0),Mn(t,e,!0),s}function Ho(e,s){const t=e.onBeforeCompile,o=e.customProgramCacheKey();return e.customProgramCacheKey=()=>o+"-flex",e.onBeforeCompile=n=>{t(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},e}function Xo(e,s,t){const o=H(e),{m:n,update:r,sag:a}=js(s),c=[],i=[];for(let d=0;d<2;d++){const f=Fe(o,s,d);if(!f)continue;const p=As(f,n,s.seed,d,t);if(s.removed?.length){const m=p.geometry.attributes.position;for(let h=0;h<m.count;h++){const g=m.getX(h),b=m.getY(h),y=m.getZ(h),v=D(1-Math.abs(g)*.32);if(v===0)continue;const x=.412+.262*be(.86,b*.39,y*.33)+.316*be(1.63,b*.15,y*.063);m.setX(h,g+(d?1:-1)*v*(x+.36*D((Math.abs(b)-3)*.4))),m.setY(h,b*(1-.042*v))}p.geometry.computeVertexNormals()}if(i.push(p),t>0){const m=ie(s.seed+193*d);pe(f,Ho(X(16768931,.49),a),t===2?8:3,()=>{const[h,g]=mo(s.seed,d*.5+(d===0?.29:.015)+m()*.19,m()*.47-.236);return[h,ho(h,g,s.seed)+.19,g,.55,.31,1.28,m()*.2,m()*T,m()*.26]},6);for(let h=0;h<2;h++){const g=pe(f,Ho(Ls(),a),t===2?15:4,()=>{const[b,y]=mo(s.seed,d*.5+.03+m()*.43,m()*1.55-.775),v=.17+m()**2*.73;return[b,(ho(b,y,s.seed)+.062)*(h?1:-1)+.16*M(.24*b+.17*y),y,v*1.19,.325*v,v*.759,0,m()*T]},6,3);c.push({drops:g,k:h})}}}if(i.length===2){Bs(i[0],i[1]);for(const d of i)d.geometry.setDrawRange(0,d.geometry.userData.exterior);e.userData.openCut=()=>{for(const d of i)d.geometry.setDrawRange(0,1/0)}}const u=[0,0];if(s.step)for(const d of i){d.geometry.computeBoundingBox();const{min:f,max:p}=d.geometry.boundingBox;u[0]=Math.max(u[0],-f.y),u[1]=Math.max(u[1],p.y)}let l=0;return e.userData.lift=d=>{a.value=l*d},d=>{l=d.step?d.face?-1:1:0,r(d);const f=D((d.heat[0]+d.heat[1])*.5);o.rotation.x=Vo(d),o.scale.set(1-.05*f,1+.065*f,1-.085*f),o.position.y=s.step?u[d.face?1:0]*o.scale.y:7.07+.42*f;for(const{drops:p,k:m}of c)p.visible=d.heat[m]>.145,p.material.opacity=D((d.heat[m]-.14)*1.42,0,.81)*D(d.fat*2.62)}}function Rs(e,s=2){const{root:t,base:o}=Je("雪花牛小排");if(e.displayStack){for(let i=0;i<3;i++){const u=H(o,(1-i)*8,3.2+i*10.7,(1-i)*29);u.rotation.y=(i-1)*.16,u.rotation.x=.129+.05*i;const l={...e,seed:e.seed+i};Xo(u,l,Math.min(1,s))(l)}return t}const n=H(o),r=Xo(n,e,s);s===2&&e.step&&(t.userData.reviewCut=i=>lt(t,u=>!u.userData.fx,i,u=>u.geometry.attributes.steakCut?({steakCut:l},d)=>{l.buf[d]=255}:null)),t.userData.biteEffect=n.userData.openCut,t.userData.lift=n.userData.lift;const a=!e.step;let c;return a&&(wn(o,s),c=Mn(o,s),n.position.y=3.55,t.userData.setProgress=c),t.userData.update=i=>{+i.id==73&&(r(i),c&&c(i.progress||0))},t.userData.update(e),t}function Bs(e,s){const t=new Map,o=new ce,n=new ce;for(const r of[e,s]){const{position:a,normal:c}=r.geometry.attributes;for(let i=0;i<a.count;i++){if(Math.abs(a.getX(i))>.002||Math.abs(c.getX(i))>.72)continue;const u=Math.round(a.getY(i)*1e3)+","+Math.round(a.getZ(i)*1e3);if(r===e)t.set(u,[c,i]);else if(t.has(u)){const[l,d]=t.get(u);o.fromBufferAttribute(c,i).add(n.fromBufferAttribute(l,d)).normalize(),l.setXYZ(d,o.x,o.y,o.z),c.setXYZ(i,o.x,o.y,o.z)}}}}function Ls(){const e=X(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return e.customProgramCacheKey=()=>"isle38-beef-fat",e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},e}function Lt(e,s,t,o,n,r,a,c,i=3,u=!1){const l=[],d=[],f=[],p=[],m=u&&a>=32?[]:null;function h(v,x,w,q,z){const k=l.length/3;m&&m.push([v,x,q]);for(let C=0;C<=x;C++)for(let P=0;P<=v;P++){const[F,V,A]=w(P/v,C/x),j=n(F,V,A);if(l.push(...j),r&&d.push(...r(F,V,A,z,j)),p.push(F,(V+1)*.5),P===v||C===x)continue;const R=k+C*(v+1)+P,W=R+1,I=R+v+1,E=I+1;q?f.push(R,I,W,W,I,E):f.push(R,W,I,W,E,I)}}for(const v of[-1,1])h(a,c,(x,w)=>[O(t,o,x),w*2-1,v],v>0,v),h(a,i,(x,w)=>[O(t,o,x),v,w*2-1],v<0,2*v),(!u||(v<0?t===0:o===1))&&h(c,i,(x,w)=>[v>0?o:t,x*2-1,w*2-1],v>0,3*v);const g=f.length,b=l.length/3;u&&h(c,i,(v,x)=>[t===0?o:t,v*2-1,x*2-1],t===0,t===0?3:-3);const y=Xe(l,f,p,r?d:null);return u&&Object.assign(y.userData,{count:g,vertices:b}),m&&(y.userData.motionGrid=m),U(e,y,s)}function Is(e){const s=new Map,t=oe(),o=oe();for(const n of e){const{position:r,normal:a}=n.attributes;for(let c=0;c<n.userData.vertices;c++){const i=Math.round(1e3*r.getX(c))+","+Math.round(1e3*r.getY(c))+","+Math.round(1e3*r.getZ(c));s.has(i)||s.set(i,[]),s.get(i).push([a,c])}e.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){t.set(0,0,0);for(const[r,a]of n)t.add(o.fromBufferAttribute(r,a));t.normalize();for(const[r,a]of n)r.setXYZ(a,t.x,t.y,t.z)}}function Zt(e,s,t,o,n=26,r=5){const a=$(n,r,(c,i)=>{const[u,l,d]=t(c),[f,p,m]=t(Math.max(0,c-.003)),[h,g,b]=t(Math.min(1,c+.003)),y=oe(h-f,g-p,b-m).normalize(),v=oe(-y.z,0,y.x).normalize(),x=oe().crossVectors(v,y).normalize(),w=typeof o=="function"?o(c):o;return oe(u,l,d).addScaledVector(v,w*S(i*B)).addScaledVector(x,w*M(i*B)).toArray()},!0);return U(e,a,s)}function Ge(e,s,t){const{root:o,base:n}=Je(s),r=H(n,0,t,0),a=[],c=[t,t,t,t];function i(){const u=[];r.traverse(p=>{p.geometry?.userData.vertices&&u.push(p.geometry)}),u.length&&(Is(u),o.userData.biteEffect=()=>{for(const p of u)p.setDrawRange(0,1/0)});const l=Cs(r,e,c),d=+e.id,f=new ht().setFromObject(r,!0);if(!f.isEmpty()){const p=t-f.min.y*1e3,m=f.max.y*1e3-t,h=-f.min.z*1e3,g=f.max.z*1e3;c.splice(0,4,...d===76?[p,g,m,h]:[p,m,g,h])}return o.userData.update=(p,m=0)=>{if(+p.id!==d)return;const h=d===78&&p.face===2&&!p.grilling&&!p.held;r.rotation.x=h?0:Vo(p),r.position.y=c[h?0:p.face]??t,l(p);for(const g of a)g(p,m);if(d===74||d===76||d===77){const g=Math.abs(M(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(c[p.face]??t)*g}},o.userData.setProgress=p=>o.userData.update({...e,progress:p}),o.userData.update(e),o}return{root:o,base:n,body:r,finish:i,updates:a,rest:c}}function Pt(e,s,t,o=14,n=0,r=0,a=0){const c=Me(e,s,t,o,n,r,a);return c.rotation.z=-T/2,c}function Re(e,s,t=18,o=5){const n=new xt(e.map(r=>oe(...r)));return new qo(n,t,s,o,!1)}const{sin:Go,cos:Kt,abs:Vt,max:qn,min:Ns}=Math,Ts=e=>e*e;function te(e,s,t){const o=D((t-e)/(s-e));return o*o*(3-2*o)}function It(e){return s=>{const t=s*(e.length-1),o=Math.min(e.length-2,Math.floor(t)),n=t-o,r=e[qn(o-1,0)],a=e[o],c=e[o+1],i=e[Ns(o+2,e.length-1)],u=n*n*(3-2*n),l=.5*n*(1-n);return a.map((d,f)=>d+(c[f]-d)*u+l*((1-n)*(c[f]-r[f])-n*(i[f]-d)))}}const Ws=`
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
`;function Ao(e,s=!1){const t=re(16777215,{grain:.287,wet:.33,scale:1.147,dots:.062,roasted:7418645,grate:s?.878:e?.948:.67,pigment:.93,toast:.23,joint:Ws,extra:{vertexColors:!0}}),o=t.onBeforeCompile;return t.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":e?"lamb":"tongue"),t.onBeforeCompile=n=>{o(n),n.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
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
    `)},t}function _o(e,s,t,o,n,r,a=!1){const c=[],i=[],u=new Y(a?14255992:r?11352366:12407638),l=new Y(16174762),d=new Y;let f;const p=(y,v,x)=>(f=t(y,v,x),f.p),m=(y,v,x,w)=>{const q=Vt(w)===3&&Vt(.5-y)<1e-5;return c.push(y,v,x,q?1:0),i.push(f.dent||0,f.fat||0,f.mark??.47),d.copy(u).lerp(l,f.fat||0).multiplyScalar(.811+.338*(f.mark??.47)-.419*(f.dent||0)).toArray()},h=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],g=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],b=Lt(e,s,o*.5,o*.5+.5,p,m,h,g,(a?[2,4,8]:[3,6,12])[n],!0);return b.geometry.setAttribute("seam",new fe(i,3)),b.geometry.setAttribute("joint",new fe(c,4)),b.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",b}function Ro(e,s){return s!==2||(e.userData.reviewCut=t=>lt(e,o=>!o.userData.fx,t,o=>o.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),e}function yt(e,s,t){return(Go(.362*s+.076*t+.013*e)+.751*Kt(.139*s-.597*t-.217*e))*.436+.261*Kt(.856*s+.449*t)+.156*Go(.724*t-1.13*s)+.091*Kt(1.786*s+.989*t)}function Bo(e,s,t){return qn(te(.804,1,Vt(s)),te(.879,1,Vt(2*e-1)))*(1-.091*Ts(t))}const{abs:Ie,sin:_e,cos:at,max:Oo,min:Zo}=Math;function Us(e){const s=It([[-42,-1.9,3.2,3.67],[-39.6,-1.3,11.1,5.92],[-33,1.1,16.7,6.38],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.74,26.73,8.01],[25,1.17,23.02,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),t=e.seed%359*.017;return(o,n,r)=>{const[a,c,i,u]=s(o),l=Bo(o,n,r),d=1-r*r,f=a+n*(1.97*_e(5.32*o+t)+1.24*at(n*3.43))+.94*l*d*(o<.5?-1:1),p=c+n*(i+.63*d*l)+.47*_e(f*.316+n*2.57)+.73*at(f*.137+t*.73),m=yt(t,f,p),h=Math.hypot((f-5+.91*m)*.034,(p-3.46+.61*m+.07*f)*.051),g=.522*(1-te(.013,.075,Ie(h-1)))+.122*(1-te(.018,.11,Ie(n+.099*_e(.119*f)+.31))),b=f+.363*p+.46*_e(p*.177)+.25*m,y=Ie(b+9)+.17*m,v=Ie(.693*(f+13)-.742*p+1.36),x=r>0?Zo(y,v+.117):Zo(Ie(b-13.41-.074*p),Ie(b+3.25)+.26,Ie(b-27.65)+.321+.429*te(.09,.81,n),Ie(b+26.2)+.409+.48*te(-.39,.56,-n)),w=r>0?1-te(8,25,Math.hypot(f+11,p)):1-te(.307+.196*_e(f*.41),.947,Ie(n+.137*_e(f*.14))),q=(1-te(.099,2.477,x))*w*te(.15,.931,Ie(r)),z=u-1.16*l-.78*te(.836,1,Ie(n))+.351*m+.33*_e(f*.34+.27*p),k=r*(z-1.57*q)+.217*m+.269*at(f*.21-p*.076),C=O(k,7.85+.075*(k-7.85),te(7.28,8.45,k));return{p:[f,C,p],fat:g,dent:q,mark:D(.584+.234*m-.241*l+.102*_e(p*.15+f*.057))}}}function Ys(e,s,t,o,n){const r=ie(t.seed+6481+s),a=[],c=n===2?14:7;function i(g,b){const y=new Y(b).multiplyScalar(.78+.28*r()),v=new Float32Array(3*g.attributes.position.count);for(let x=0;x<v.length;x+=3)y.toArray(v,x);g.setAttribute("color",new vt(v,3)),a.push(g)}const u=[];for(let g=0;g<c;g++){const b=B*r(),y=Math.sqrt(r()),v=.5+(s?1:-1)*(.013+.083*y*(_e(b)+1)*.57),x=.041+.297*y*at(b)-.05*s,[w,q,z]=o(v,x,-1).p;let k=0;for(const I of u)(I.x-w)**2+(I.z-z)**2<5.02&&(k=Oo(k,I.h+1.12));const C=B*r(),P=.767+.647*r(),F=g>=c*.63,V=(F?1.36:1.16)*P,A=.612+.354*r(),j=.157+.57*r(),R=O(F?3.34:1.64,F?5.88:4.23,r()),W=$(n===2?11:7,8,(I,E,L,_)=>{const N=C+I*R,G=L===0||L===(n===2?11:7)?0:1,K=at(E*B)*A*G,J=V+_e(E*B)*(F?.41:.681)*G;return[w+_e(N)*J,q-k-.41-K-j*_e(N-1.23),z+at(N)*J]});i(W,F?g%3===0?6788905:10401604:g%2===0?13950081:16117189),u.push({x:w,z,h:k})}if(n===2)for(let g=0;g<23;g++){const b=.5+(s?1:-1)*(.038+r()*.304),[y,v,x]=o(b,(r()-.5)*1.561,-1).p,w=.134+.457*r()**1.7,q=new mn(w,0),z=new gt;for(const[k,C]of Object.entries(q.attributes))z.setAttribute(k,C);z.setIndex(Array.from({length:z.attributes.position.count},(k,C)=>C)),z.scale(1,.83,1.394).rotateY(g*1.123).translate(y,v-.024,x),i(z,g%5?16774358:7228705)}const l=X(16777215,.372,0,{vertexColors:!0,side:ne}),d=de(e,l,a);d.name="葱白、青葱与海盐";let f=-1;const p=Float32Array.from(d.geometry.attributes.position.array);let m;function h(){m=Float32Array.from(p);for(let g=0;g<m.length;g+=3){const b=D((p[g]+42)*.01167),y=D(p[g+2]/25,-1,1);m[g+1]=o(b,y,1).p[1]+Oo(0,o(b,y,-1).p[1]-p[g+1])}}return g=>{const b=g.step?1:g.progress;if(d.visible=b>.02&&g.heat[0]>=.92&&g.heat[1]>=.92,!d.visible)return;const y=g.face===1?-1:1;if(f!==g.face){const v=d.geometry.attributes.position;y>0&&!m&&h(),v.array.set(y<0?p:m),v.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere(),d.geometry.computeBoundingBox(),f=g.face}d.position.y=y*(1-b)*(11+2.4*s),d.rotation.y=(1-b)*(s?.26:-.26)}}function Es(e,s=2){const{body:t,finish:o,updates:n}=Ge(e,"厚切牛舌",8.38),r=Ao(!1),a=Us(e);for(let c=0;c<2;c++){const i=Fe(t,e,c);if(i&&(_o(i,r,a,c,s,!1),s>0)){let u;n.push(l=>{!u&&l.heat[0]>=.92&&l.heat[1]>=.92&&(l.step||l.progress>.01)&&(u=Ys(i,c,e,a,s)),u?.(l)})}}return n.push(c=>{const i=D((c.heat[0]+c.heat[1])*.51);t.rotation.z=c.held?.16:0,t.scale.set(1-.07*i,1+.047*i,1-.08*i)}),Ro(o(),s)}const{sin:Ze,cos:qt,abs:zn,max:$t}=Math,Hs=It([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),rt=(e,s)=>1-te(.17*s,s,zn(e));function Xs(e){const s=e%61*.237;return(t,o,n)=>{const[r,a,c,i]=Hs(t),u=Bo(t,o,n),l=te(.768,1,zn(o)),d=o*.441+s,f=r+1.984*o*qt(10.27*t+d)+.17*Ze(13.331*o+t)+u*(1-n*n)*(t<.5?-1.2:1.2);let p=a+o*c+.481*Ze(f*.19+d)+.178*qt(f*.568-.241*d)+.76*o*l*(1-n*n);const m=yt(s,f,p);p+=.521*m*l+.179*m;const h=p-.288*f+1.83*Ze(.147*f+s)+.492*n+.675*m,g=o+.078*Ze(.19*f+d)+.064*m+.074*n,b=rt(h-6.117,2.266+1.37*Ze(.095*f))*.926,y=rt(h-2.39*Ze(.214*p)+6.619,1.73+.52*n)*.74,v=rt(.421*f+.764*p-.76*Ze(.14*f)+.36*m+6.711,1.286)*te(.42,.95,t),x=D($t(b,y,v,.968*te(.476,.837,g),.66*te(.685,.923,-g))+.047*m),w=f+p*.288+.249*m,q=$t(rt(w+24.62,1.4),rt(w-4.624,1.908),rt(w-17.693,1.622))*te(.272,.941,o),z=-2.618*(1-te(.021,.247,t))*te(-.294,.782,o)-1.677*te(.743,.96,t)*te(.012,.92,-o)+.31*l*Ze(.271*f+.216*p),k=$t(1.073,i+.367*x-.946*u-.741*l+.312*m-.957*q),C=n*k+z+.181*m+.21*qt(.327*p+.23*f),P=C>4.343?4.343+.115*(C-4.343):C;return{p:[f,P,p],dent:q,fat:x,mark:D(.537+.213*m+.263*x-.171*u+.121*qt(.21*f+.221*p))}}}function Gs(e,s=2){const{body:t,finish:o,updates:n}=Ge(e,"柚子胡椒猪颈肉",5.32),r=Xs(e.seed),a=Ao(!1,!0),c=X(16777215,.472,0,{vertexColors:!0});for(let i=0;i<2;i++){const u=Fe(t,e,i);if(!u||(_o(u,a,r,i,s,!1,!0),!s))continue;const l=ie(e.seed+217*i),d=pe(u,c,s===2?17:7,f=>{const p=.131+1.347*(l()-.51),m=i*.5+.039+.415*l(),[h,g,b]=r(m,p,-1).p,y=.351+.871*l();return[h,g+.079,b,y*.514,.201+.22*l(),y*(.751+.683*l()),l()*.386,l()*B,l()*.172,[13736488,10262567,15059017,6768163,9610300][f%5]]},5);d.name="柚皮与青椒"}return n.push(i=>{const u=D((i.heat[0]+i.heat[1])*.547);t.scale.set(1-.084*u,1+.097*u,1-.126*u),t.rotation.z=(i.held||0)*.083}),Ro(o(),s)}const{sin:we,cos:ze,abs:Jt,pow:Os,max:St}=Math;function Zs(e){const s=It([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),t=e%43;return(o,n,r)=>{const[a,c,i,u]=s(o),l=1-te(.219,.53,o),d=Bo(o,n,r),f=1-r*r,p=a+n*(.981*we(4.46*o+1.61*n)-3.47*te(.546,1,o))+(o>.5?1.17:-1.05)*f*d,m=i+.76*ze(.37*p+.94*n)+.63*we(p*.453+.067*t)+.32*ze(1.27*p),h=c+n*(m+1.374*d*f)+.917*we(p*.116+1.57*n),g=yt(t,p,h),b=Jt(n+.465-.138*we(.087*p)-.021*g),y=Jt(n-.713+.087*ze(p*.14)-.013*g),v=.83*(1-te(0,.109,b))+.49*(1-te(0,.097,y)),x=1.123*d+.66*te(.737,1,Jt(n)),w=u-.381+g*.604+.723*we(.263*p+.102*h)-v-x,q=u-.271+.361*g-x-.571*ze(.112*p-.219*h),z=r*O(q,w,(r+1)*.5)+.864*l+.24*we(.21*p),k=O(z,-10.631+.088*(z+10.631),te(10.18,11.1,-z)),C=D((1-te(0,.089,b))*.516+(1-te(.01,.142,y))*.69+te(.816,1,n)*.628+.35*l*te(.21,.8,-n)),P=.47+.157*ze(.17*p-.094*h)+.278*g-.173*d;return{p:[p,k,h],fat:C,dent:.539*v,mark:D(P)}}}function kn(e,s){const t=e.attributes.normal,o=new ce,n=new ce;for(let r=0;r<s;r++){const a=r+t.count-s;o.fromBufferAttribute(t,r).add(n.fromBufferAttribute(t,a)).normalize(),t.setXYZ(r,o.x,o.y,o.z),t.setXYZ(a,o.x,o.y,o.z)}return e}function Ks(e,s,t,o){const n=[8,23,62][o],r=[7,14,27][o],a=[],c=new Y(16768169),i=new Y(12281666),u=$(n,r,(p,m)=>{const h=B*m,g=.392+.577*p,[b,y,v]=t(g,1,0).p,x=p===0||p===1?0:Os(we(Math.PI*p),.424),w=1+.031*we(17*p+s.seed%8)+.022*ze(p*19+h)+.029*ze(p*41+2*h),q=x*(8.43+1.481*we(Math.PI*p)+.57*ze(p*9.26)),z=x*(3.614+2.24*we(Math.PI*p)+.778*ze(p*12.49)),k=we(h),C=ze(h),P=D(.189+.16*we(p*29+2*C)+.11*yt(2,b,v)+.172*(1-C));return a.push(...c.clone().lerp(i,P).toArray()),[b+.66*C*x+p*.37,y+q*k*w,v-1.14-1.699*x*St(0,k)+z*C*(1.034-.046*k)*w]});kn(u,n+1),o===2&&(u.userData.motionGrid=[[n,r,!1]]),u.setAttribute("color",new fe(a,3));const l=re(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});l.customProgramCacheKey=()=>"isle38-roasted-rind";const d=l.onBeforeCompile;l.onBeforeCompile=p=>{d(p),p.fragmentShader=p.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const f=U(e,u,l);f.name="煎过的脂盖"}function $s(e,s,t){const o=[12,27,62][s],n=[8,13,23][s],r=[],a=new Y(15782306),c=new Y(10106914),i=$(o,n,(f,p,m)=>{const h=p*B,g=-66.4+98.8*f,b=te(.27,.488,f),y=m===0||m===o?0:1,v=1+.097*we(.19*g-.72)+.61*b+.47*we(f*Math.PI+1.27)*b,x=1-.03*we(f*B+.468),w=-4.19+.01187*St(0,-g-30)**2-.183*St(0,g+30)-.00183*St(0,g+30)**2,[q,z]=[we(h),ze(h)],k=y*(3.03+.328*ze(h*3+.7))*v,C=y*(3.43+.451*ze(2*h+.17))*v,P=D(.88*b+.06*we(g*.457)+.29*(1-y));return r.push(...a.clone().lerp(c,P).multiplyScalar(.963+.081*ze(h*4+g*.16)).toArray()),[g+(.911-.74*b)*z*k*.163,-.733+1.04*b+q*C*x,w+z*k]}),u=i.attributes.position;for(let f=0;f<=n;f++){const p=f*(o+1);u.setX(p+1,-66.18+.092*ze(B*f/n))}i.computeVertexNormals(),kn(i,o+1),s===2&&(i.userData.motionGrid=[[o,n,!1]]),i.setAttribute("color",new fe(r,3));const l=re(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),d=l.onBeforeCompile;l.customProgramCacheKey=()=>"isle38-rib-bone",l.onBeforeCompile=f=>{d(f),f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},U(e,i,l).name="弧形肋骨"}function Js(e,s,t,o,n){const r=[],a=ie(o+t*307),c=new Y,i=new Y(6844456),u=new Y(3552537),l=(m,h,g,b,y)=>{const v=[],x=$(n===2?12:7,n===2?7:5,(w,q)=>{const z=B*q,k=w===0||w===1?0:we(w*Math.PI)**.487,C=s(m+g*w,h+b*w,1).p,P=y*k*ze(z);return c.copy(u).lerp(i,.45+.43*we(z)),v.push(...c.toArray()),[C[0]+P*b*2.76,C[1]+.268+y*.316*we(z)*k+.478*w*w,C[2]-P*g*10.58]});x.setAttribute("color",new fe(v,3)),r.push(x)},d=t?.574:.342,f=t?-.173:.33;l(d,f,.106,-.058,.281);for(let m=0;m<(t?6:4);m++){const h=m*.016;l(d+h,f-h*.61,.055+.032*a(),(m%2?-1:1)*(.124+.129*a()),.587+.17*a())}const p=re(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});de(e,p,r).name="迷迭香嫩梢"}function Sn(e,s){const t=H(e,-47,0,0),o=X(16774105,.66,0,{side:ne});Pt(t,o,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])Pt(t,Z(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return t.userData.handle="peel",t}function Qs(e,s=2){const{body:t,updates:o,finish:n}=Ge(e,"迷迭香羊排",11.1);if(!e.parentUid&&($s(t,s),e.step===0)){const i=Sn(t,s);o.push(u=>{const l=u.progress||0;i.position.set(-47-42*l,-.733+2.12*l,1.25+26.838*l),i.rotation.y=.459+.164*l,i.rotation.z=-.122*l})}const r=Zs(e.seed),a=Ao(!0);for(let i=0;i<2;i++){const u=Fe(t,e,i);u&&(_o(u,a,r,i,s,!0),s&&Js(u,r,i,e.seed,s))}const c=Fe(t,e,2);return c&&Ks(c,e,r,s),Ro(n(),s)}function er(e,s,t,o,n,r){const a=ie(s.seed+t*179),c=[12.53,13.2,12.56,12.47][t],i=a()*T,u=(p,m)=>Math.sign(p)*Math.pow(Math.abs(p),m),l=$([8,14,28][r],[5,9,17][r],(p,m)=>{const h=p*B,g=(m-.5)*T,b=1+.041*M(4*h+i)+.055*M(6*h-4*g)+.027*S(11*h+5*g)+.024*M(14*h-9*g),y=c*u(S(g)*M(h),.49)*b,v=(12.2+2.7*tr(t))*u(S(g)*S(h),.61)*b,x=(12.9+1.7*S(i))*u(M(g),.53)*b;return[y+.08*v,x,v+.11*y]});U(e,l,o);const d=[],f=r===2?6:r?4:2;for(let p=0;p<f;p++){const m=-c*.65+c*1.35*(p+.36*(a()-.5))/(f-1),h=[];for(let g=0;g<=9;g++){const b=-.86+2.91*g/9+.31*a();h.push([m+.92*M(b*4+i),12.16*S(b)+.63*S(m*.64),12.03*M(b)])}d.push(Re(h,1.95+a()*.67,r?12:6,r?6:4))}if(de(e,n,d),r){const p=X(16768155,.53);pe(e,p,r===2?13:5,()=>{const m=(a()-.5)*17,h=(a()-.5)*14;return[m,13.35+.46*S(m*.64)-h*h*.023,h,.47,.3,1.13,0,a()*T]},6)}}function tr(e){return[.36,.01,.33,.11][e]}function or(e,s=2){const{body:t,finish:o,updates:n}=Ge(e,"味噌鸡腿串",14.5),r=re(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=re(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),c=re(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!e.parentUid){const i=re(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});Pt(t,i,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),ge(t,Z(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let u=0;u<2;u++)ge(t,Z(10577972,.5),.64,3,4.9,76+u*2,0,0,.3)}for(let i=0;i<4;i++){const u=Fe(t,e,i,[-59.5,-21.2,5.9,44.4][i],0,0);if(!u)continue;const l=H(u);if(l.rotation.x=[.08,-.28,.29,-.1][i],l.rotation.z=.075*S(e.seed+i),er(l,e,i,r,a,s),(i===0||i===2)&&(Pt(u,c,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const d=[];for(let f=0;f<4;f++){const p=f*T*.5+.17;d.push(Re([[13.64,7.98*S(p),7.98*M(p)],[19,8.59*S(p),8.59*M(p)],[24.8,8.06*S(p),8.06*M(p)]],.26,6,4))}de(u,re(9350978,{roasted:7754517}),d)}}return n.push(i=>{const u=D(i.heat.reduce((l,d)=>l+d,0)*.25);t.scale.set(1,1-.048*u,1-.077*u),t.position.y=14.54-.76*u}),o()}const Qt=new Map;function ae(e="wall",s=!1){const t=e+(s?"B":"F"),o=e==="through";if(!o&&Qt.has(t))return Qt.get(t);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[e],[r,a,c,i]=n,u=X(15267576,i,.07,{side:s?En:e==="rim"||e==="heavy"?ne:Do,transparent:!0,opacity:r,envMapIntensity:1.3});if(o&&(u.userData.lens={behind:{value:null},region:{value:new ve}}),u.customProgramCacheKey=()=>"isle38-crystal-7-"+t,u.onBeforeCompile=l=>{o&&(Object.assign(l.uniforms,u.userData.lens),l.fragmentShader=`uniform vec4 region; uniform sampler2D behind;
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
    `.replace("RIM",a.toFixed(3)).replace("SHINE",c.toFixed(3)))},e==="cold"){const l=u.onBeforeCompile;u.onBeforeCompile=d=>{l(d),d.vertexShader=`varying vec3 vBottle;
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
      `)}}return e==="cut"&&(u.onBeforeCompile=l=>{l.vertexShader=`varying vec2 vFlute;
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
      `)}),(e==="bubble"||e==="dew")&&(u.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),o||Qt.set(t,We(u)),u}function Cn(e,s){const[t,o,n]=Q[s].spout,r=Q[s].rim*1e3;return Bt(e,(a,c,i)=>{const u=D((c-r+17)/17),l=Math.atan2(i,-a),d=u*u*Math.exp(-l*l*4.8);return[a+(t+Q[s].radius*1e3)*d,c+d*(o-r),i+d*n]})}function Nt(e,s,t,o,n,r){const a=De(t,o);if(r&&r(a),n>0){const f=n===2&&[97,98,99,103,105,106].includes(s),p=U(e,a,ae(f?"through":"back",!0),0,0,0,1);f&&(p.name="杯壁内侧")}const c=U(e,a,ae(),0,0,0,10),i=Q[s],u=i.radius*1e3,l=i.rim*1e3,d=De([[l-1.5,u+1.84],[l-.24,u+1.83],[l+.4,u+1.6],[l+.68,u+.96],[l+.5,u+.26],[l,u],[l-1.48,u]],o);if(r&&r(d),U(e,d,ae("rim"),0,0,0,11),n>0){const f=De([[l-1.27,u],[l-.77,u]],o);r&&r(f),U(e,f,X(3693139,.19,.39,{transparent:!0,opacity:.56,side:ne}),0,0,0,12)}return c}let eo;function wt(e,s,t,o,n,r,a=125){if(!t)return null;const c=ie(7961+s.seed);return eo||(eo=We(new un(1,6,3,0,B,0,T*.59).rotateX(T*.5))),pe(e,ae("dew"),t===2?a:Math.round(a*.25),()=>{const i=c()*B,u=O(n,r,c()),l=o(u)+.14,d=.19+c()**3*1.13;return[l*M(i),u,l*S(i),d*.91,d*(.94+c()*.46+.27*(d>1.19)),d*.64,0,i]},6,13,eo)}function to(e,s,t){const o=[18,36,72][t],n=+s.id,r=Q[n].profile,a=Nt(e,n,r.map(([f,p])=>[f,p+1.88]),o,t),c=r[0][0],i=r[0][1],u=De([[1.29,.001],[1.25,i-8],[.11,i-5],[.08,i-.54],[.83,i+.86],[2.05,i+1.52],[c,i+1.88],[c+.8,i],[c,.01]],o);if(U(e,u,ae("heavy"),0,0,0,2),t>0){le(e,ae("rim"),i+.2,.64,1.2,o,0,0,2),le(e,ae("rim"),i+.3,.68,c,o,0,0,2);const f=t===2?16:12,p=[],m=n===98?49:n===103?31:24;for(let h=0;h<f;h++){const g=h*B/f;p.push($(8,7,(b,y)=>{const v=Math.round(y*7),x=[.65,.93,1,.98,.93,.86,.62,.03][v],w=[1.26,4.62,c,m*.53,m*.82,m*.93,m,m+2.7][v],q=g+(b-.5)*B*.925/f*x,z=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(b*8)],C=(w<c?O(i+1.27,i+1.91,w/c):he(s,w)+1.94)+x*z*(1.29+.2*M(y*T));return[C*M(q),w,C*S(q)]}))}de(e,ae("cut"),p,11)}const l=wt(e,s,t,f=>he(s,f)+1.88,14,Q[n].rim*1e3-6,296),d=t===2&&n===98?ae("cold"):null;return f=>{const p=f.ml>0||f.ice>0||f.sipCount>0;l&&(l.visible=p),d&&(a.material=p?d:ae())}}function nr(e,s,t){const o=Q[s.id],[n,r,a]=o.spout,c=o.radius*1e3,i=o.rim*1e3,u=Fs(!0),l=t?18:8,d=8,f=U(e,$(l,d,()=>[0,0,0]),u,0,0,0,7.88);f.name="壶口回流",f.frustumCulled=!1,f.raycast=()=>{};const p=Array.from({length:4},()=>new ce),m=new Hn(...p),h=new ce,g=new ce;return(b,y=0)=>{if(f.visible=b.ml>.005&&b.tilt>.35,!f.visible)return;const v=bn(b);if(f.visible=v.rate>.1,!f.visible)return;const x=M(b.tilt),w=S(b.tilt),q=Math.max(.001,Math.hypot(v.vx,v.vy)),z=(w*v.vx+x*v.vy)/q,k=(w*v.vy-x*v.vx)/q,C=Ue(b)*1e3,P=Ds(v)*1e3,F=i-18,V=D((C-F*w)/x-.91*P,-c+2.1,-.42*c);p[0].set(V,F,0),p[1].set(-c+.27*P,i-1.72,.11),p[2].set(n-9.4*z,r-9.4*k,a),p[3].set(n+z*.95,r+k*.95,a);const A=f.geometry.attributes.position;for(let j=0;j<=l;j++){const R=j/l;m.getPoint(R,h),m.getTangent(R,g);const W=P*(.97+.043*M(y*24.1+7.31*R));for(let I=0;I<=d;I++){const E=I*B/d,L=W*S(E)*O(.68,1,R*R),_=W*M(E)*O(1.31,1,R);A.setXYZ(I*(l+1)+j,h.x-g.y*L,h.y+g.x*L,h.z+_)}}A.needsUpdate=!0,f.geometry.computeVertexNormals(),u.userData.setFlow({...v,x:n*.001,y:r*.001,z:a*.001},y,1)}}function Ko(e,s,t){const o=+s.id,n=[18,36,72][t],r=Q[o].profile;Nt(e,o,r.map(([h,g])=>[h,g+1.88]),n,t,h=>Cn(h,o));const a=r[0][1],c=r[0][0];Me(e,ae("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[c,a+1.88],[c+.86,a],[c,.01]],n,0,0,0,2),t&&le(e,ae("rim"),a-.47,.87,.88,n,0,0,2);const i=o===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(Ce(e,ae("heavy"),i,4.61,t?36:14,t===2?14:8,!1,10),t){Ce(e,ae("back"),i.map(([h,g,b])=>[h+.6,g,b]),2.86,24,8,!1,9);for(const[h,g,b]of[i[0],i.at(-1)])Te(e,ae("heavy"),h,g,b,4.6,6.7,6.42,10,9)}const[u,l,d]=Q[o].spout,f=nr(e,s,t),p=H(e,u-.44,l+.28,d);let m;if(t&&(m=X(16752917,.19,.03,{transparent:!0,opacity:.62}),Ce(p,m,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Te(p,m,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),o===106){Me(e,Z(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),le(e,Z(7225638,.62),35.2,.82,85,n),le(e,Z(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const g=20+h*9;U(e,De([[g,he(s,g)+2],[g+.76,he(s,g+.76)+2]],9,-.14,.28),Z(15195580,.32))}}return(h,g)=>{m&&(p.visible=h.lipWet>.006,p.visible&&(m.color.set($e(h)),m.opacity=.78*h.lipWet,p.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),f(h,g)}}function Lo(e,s,t){const o=Q[s.id].profile,n=[16,36,64][t];Nt(e,+s.id,o.map(([c,i])=>[c,i+1.88]),n,t);const[r,a]=o[0];Me(e,ae("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function sr(e,s,t){const o=ie(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][t],a=[6,15,33][t],c=H(e,0,-.72,0);c.name="扇贝 · 放射肋";function i(y,v,x){const w=(y-.5)*2,q=w*1.339+.014*M(7*y),z=S(B*n*y+.2*M(24*y)),k=70.2*(1-.51*Math.abs(w)**2.03)+1.08*z+.4*S(11*w),C=3.34+v*k,P=M(q)*(C+3.5),F=C*S(q)-33.5,V=D(Math.hypot(P*.0219,F*.025),0,1.3),j=(.45+.55*v)*(1.12*z+.22*S(B*n*2*y)+.13*M(17*y)),R=t>0?.12*M(v*61+y*4):0,W=3.15+9.8*V*V+j+R+(x<0?-1.72:0);return[P,W,F]}const u=re(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:ne}}),l=new Y(16771023),d=new Y(14719861),f=new Y(13271146),p=new Y(11227936);function m(y,v,x){const w=.5+.5*S(B*n*y+.2*M(24*y)),q=D((v-.77)*4.27),z=D(.47+.22*S(y*91)+.26*M(B*n*y)+.08*M(33*v)),k=(x>0?l:d).clone();x>0?k.lerp(p,q*(.19+.69*z)):k.lerp(f,.19+.35*z);const C=(.42+.49*w+.144*o()+.072*M(55*v))*(.66+.34*D(v*1.48));return k.multiplyScalar(C).toArray()}const h=[];for(const y of[-1,1]){const v=[],x=$(r,a,(w,q)=>(v.push(...m(w,q,y)),i(w,q,y)),y>0);x.setAttribute("color",new fe(v,3)),h.push(x)}for(const y of[0,1,2,3]){const v=[],x=$(y<2?r:a,1,(w,q)=>{const z=y===2?0:y===3?1:w,k=y<2?y:w;return v.push(...m(z,k,1)),i(z,k,q>.5?1:-1)},y%2===0);x.setAttribute("color",new fe(v,3)),h.push(x)}de(c,u,h);const g=X(15912877,.37,0,{side:ne}),b=[];for(const y of[-1,1])b.push($(8,6,(v,x)=>{const w=y*(v*17.5+1.8),q=-35.7+x*(13-v*3)+.73*M(v*2.7);return[w,9.2+v*1.89+(1-x)*3.05+.26*M(v*23),q]},y>0));if(de(c,g,b),ge(c,Z(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),t>0){const y=[];for(let x=0;x<=r;x++)y.push(i(x/r,1,-1));Ce(c,Z(16767923,.34),y,.43,r,5);const v=X(10704935,.41);pe(c,v,t===2?46:16,()=>{const x=o(),w=.72+o()*.23,[q,z,k]=i(x,w,1);return[q,z+.11,k,.19+o()*.52,.19,.35+o()*.48,0,(x-.5)*2.5]},5)}}function rr(e,s,t){const o=Fe(e,s,0,-3,6.88,3.21);if(!o)return()=>{};const n=ie(s.seed+215),r=[14,42,96][t],a=19.41,c=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],i=[],u=$(r,c.length-1,(x,w,q,z)=>{const[k,C]=c[z],P=x*B,F=.45*M(3*P)+.38*M(7*P+w)+.22*M(14*P-w)+.26*M(31*P+w*.7),V=C*(1+.084*M(P)+F*.056),A=new Y(16772314).multiplyScalar(.77+.14*(k/a)+.074*M(29*P+w)+.06*n());return i.push(...A.toArray()),[V*M(P),k+.12*M(6*P)*C/16,V*S(P)*.91]});u.setAttribute("color",new fe(i,3));const l=re(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:ne}});U(o,u,l);const d=re(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:ne,vertexColors:!0}}),f=[],p=$(r,[3,5,12][t],(x,w)=>{const q=B*x,z=(13.18+.52*M(5*q)+.32*S(17*q))*w,k=new Y(16773072);return k.lerp(new Y(10637587),D(.81*w**2+.14*M(11*q+w*2)+n()*.42)),f.push(...k.toArray()),[z*M(q),20.28-.94*w*w+.1*M(13*q)*w,z*S(q)*.91]},!0);p.setAttribute("color",new fe(f,3));const m=U(o,p,d);if(t>0){const x=[];for(let w=0;w<(t===2?36:18);w++){const q=w/(t===2?36:18)*B,z=[];for(let k=3;k<9;k++){const[C,P]=c[k],F=k/(c.length-1),V=.45*M(3*q)+.38*M(7*q+F)+.22*M(14*q-F)+.26*M(31*q+F*.7),A=P*(1+.084*M(q)+V*.056);z.push(oe(A*M(q),C,A*S(q)*.91))}x.push(new qo(new xt(z),6,.14,4,!1))}de(o,X(15056792,.28),x)}const h=ge(o,re(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const g=Te(o,re(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),b=H(o,-5.2,20.74,-.83);if(pe(b,X(16777215,.33,0,{vertexColors:!0}),t?17:6,x=>{const w=n()*B,q=n()*4;return[M(w)*q,n()*2.75,S(w)*q,1.14,.71,.58,n(),n()*T,n()-.5,[4945702,6521912,2444050,10201660][x%4]]},5),t===2){const x=[];for(let w=0;w<5;w++)x.push(new wo(n()*.47+1.1,.4,4,9).rotateX(T*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));de(b,Z(6591274,.34),x)}const y=new Y(16774633),v=new Y(16370059);return x=>{const w=x.heat[0],q=D(w*2.17),z=D((w-.29)*1.45);l.color.copy(y).lerp(v,z*.74),d.color.set(16777215).lerp(v,z*.63),m.visible=w>.36,h.visible=q<.99,h.scale.set(1-.34*q,1-q,1-.26*q),h.position.y=20.24+5.23*(1-q),g.visible=q>.14,g.scale.set(8+q*4,.35+.59*q,6+4*q),b.position.set(-6.4*(1-q)-2.1,20.61+.76*q,0),o.scale.set(1-.063*z,1-.045*z,1-.063*z)}}function ar(e,s,t){const o=Fe(e,s,1);if(!o)return()=>{};const n=re(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:ne}}),r=[16,43,86][t],a=$(r,8,(u,l)=>{const d=(-.68+u*1.64)*T,f=B*l,p=20.25+3.11*S(f)+M(d*3)+1.04*S(d*17);return[p*M(d)-2,8.86+M(f)*2.66+1.05*M(d*14),p*S(d)+2.93]});U(o,a,n);const c=Te(o,re(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,t?18:8);c.rotation.y=.58;const i=new Y(14844468);return u=>n.color.set(16366195).lerp(i,D(u.heat[0]))}function cr(e,s,t){const o=ie(s.seed+83),n=H(e,0,0,2.6),r=re(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:ne}}),a=[16,28,54][t];U(n,$(a,6,(u,l)=>{const d=u*B,f=l*(28.2+M(d*12)*.87);return[M(d)*f,.3*l**5+.06*S(d*7)*l,S(d)*f*.93]},!0),r,0,0,0,3);const c=H(n);pe(c,X(16777215,.32,0,{vertexColors:!0}),[8,26,56][t],u=>{const l=o()*B,d=14+o()*12;return[M(l)*d,o()*1.22,S(l)*d*.93,.77+o()*1.16,.8+o()*.5,.63+o()*.65,o(),o()*T,o(),[16042616,16769451,15116113,13734978,7245097][u%5]]},5);const i=[];if(t>0)for(let u=0;u<(t===2?3:1);u++){const l=pe(n,ae("dew"),t===2?24:16,()=>{const d=o()*B,f=17.1+o()*9.56,p=.34+o()**2*1.45;return[M(d)*f,.12,S(d)*f*.93,p,p*.69,p]},6,5);i.push(l)}return(u,l)=>{const d=D(u.heat[0]*2.28),f=D(u.temp*1.1+.23*d);n.scale.set(.69+.31*d,1,.69+.31*d),n.position.y=5.58+1.51*d,r.opacity=.49+.33*d;for(let h=0;h<i.length;h++)i[h].visible=d>.2&&f>.05,i[h].scale.y=.14+f*(.76+.69*M(l*(6+h)+3.1*h));const p=u.step?1:u.progress,m=u.removed?.length===2;c.position.y=.1+.29*d+(1-p)*16,c.visible=p>.02,c.scale.setScalar((.54+.46*p)*(m?.55:1)),n.scale.multiplyScalar(m?.57:1)}}function ir(e,s=2){const{root:t,base:o}=Je("蒜香黄油扇贝");e.parentUid||sr(o,e,s);const n=H(o,0,e.parentUid?-6.73:0,0),r=[rr(n,e,s),ar(n,e,s)];return e.parentUid||r.push(cr(o,e,s)),t.userData.update=(a,c=0)=>{if(+a.id==75)for(const i of r)i(a,c)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function Tt(e,s,t,o){const n=re(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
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
    `)},n}function dt(e,s){if(s.length!==4*e.attributes.position.count)throw Error("recipe coordinate count");return e.setAttribute("recipe",new fe(s,4)),e}function Io(e,s,t=o=>!o.userData.fx){return s!==2||(e.userData.reviewCut=o=>lt(e,t,o,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),e}const lr=`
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
`,fr=`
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
`,Dn={side:ne,vertexColors:!0},ur=e=>Tt("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:Dn},lr,e),pr=()=>Tt("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:Dn},fr);function go(e,s){const t=e.attributes.uv,o=new Float32Array(4*t.count);for(let n=0;n<t.count;n++){const r=t.getX(n),a=t.getY(n);o.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return dt(e,o)}function mr(e,s,t,o,n,r){const a=H(e,-45,0,-10.67);a.name="虾头 · 额剑与触须";const c=ie(s.seed+81);function i(f){return Math.max(.077,1-(f*2-1)**2)**.31*(12.9+2.41*f)+1.9*f**7}function u(f,p){const m=Math.exp(-22*Math.sin(p)**2)*Math.max(0,S(p)),h=i(f)*(.978+.012*M(5*p+f)+.028*M(3*p-3.46*f)-.045*Math.exp(-((f-.806)**2)/.00157)+.058*m),g=1.63*M(6.31*p+1.48)*Math.pow(f,6);return[-19+40*f+2.42*S(p)+g,h*S(p)-.4+1.19*m*(1-f),M(p)*h*.86]}const l=[],d=$([8,14,27][t],[10,20,37][t],(f,p)=>{const m=p*B,h=new Y(4547422);return h.lerp(new Y(15458755),.832*D(.346-.79*S(m)+c()*.091)),h.lerp(new Y(3947572),.48*D(1-Math.abs(f-.71)*19)),h.multiplyScalar(.882+.41*c()),l.push(...h.toArray()),u(f,m)},!0);t===2&&(d.userData.motionGrid=[[27,37,!0]]),d.setAttribute("color",new fe(l,3)),U(a,go(d,0),o);for(const f of[-1,1]){Te(a,n,-12.7,4.3,6.72*f,3.36,2,2.5,t?12:6),Te(a,Z(2628880,.14,.35),-14,5,8.31*f,2.34,2.32,2.28,t?14:7),t&&Te(a,Z(16775382,.17),-14.62,6.33,9.69*f,.56,.51,.42,6),Zt(a,r,(h=>g=>[-12-13.451*M(g*T)+52*g**1.78*h,2.91-13.82*M(g*T*.76),f*(6.7+15.3*M(g*T*.64)+2.13*g)])(1),h=>.75-.64*h,t===2?39:15,t?6:4),Zt(a,n,h=>[-13-15*h,1.5-2.85*M(T*h),f*(5.2+10.4*h)],h=>.57-.43*h,t?14:7,5);const m=[];for(let h=0;h<5;h++){const g=-6.8+h*5.12+.84*c(),b=1.43+2.26*c(),y=1.67*c()+1.82,v=12.23+h*.91+.72*c(),x=new xt([oe(g,-3.8,6.61*f),oe(g+y,-6.53,10.51*f),oe(g+b+.4*h,-9.41,f*v),oe(g-5.7+.48*h,-12.16-c()*.83,f*(v+2.334)),oe(g-9.87-1.27*c(),-12.83,f*(v+6.717-.316*h)),oe(g-14.53+1.63*c(),-13.21,f*(v+6.483-.534*h))]),w=oe(),q=oe(),z=oe(),k=oe(),C=oe(0,1,0);m.push($(t===2?16:9,t?6:4,(P,F)=>{x.getPoint(P,k),x.getTangent(P,w),q.crossVectors(w,C).normalize(),z.crossVectors(w,q);const V=1-.974*P**1.67,A=1+.31*Math.exp(-((P-.386)**2)/.008),j=(.989-.043*h)*V*A;return k.addScaledVector(q,S(F*B)*j).addScaledVector(z,M(F*B)*j*.823).toArray()},!0))}de(a,n,m)}if(Zt(a,r,f=>[-7-21.7*f,8.31+4.8*f-.82*M(8*f),0],f=>2.2*(1-f)+.13,t?19:8,t?7:4),t>0){const f=[];for(let p=0;p<7;p++){const m=p/8,h=-7-21.7*m,g=8.31+4.8*m-.82*M(8*m);f.push(new Xn(.73,3.5-m*1.18,5).rotateZ(.64).translate(h,g+1.52,0))}de(a,r,f),pe(a,X(8140834,.424),t===2?62:19,()=>{const p=.23+.55*c(),m=(c()-.5)*3.3;return[...u(p,m),.19+c()*.22,.151,.248]},5)}}const pt=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function dr(e,s,t,o,n,r){const a=[3,7,14][t],c=[9,18,32][t],i=[];for(let l=0;l<2;l++){let y=function(C,P=1,F=!1){const V=p.length/3,A=l*3+C/a,j=A/6,R=Math.min(5,Math.floor(A)),W=A-R;for(let I=0;I<c;I++){const E=I*B/c,L=S(E),_=M(E),N=Qn(1-j,L,_,!0),G=be(9*j,L*1.82,_*2.16),K=O(n[R],n[R+1],W)-.692,J=j+.088*_+.021*G,se=Math.exp(-((J-.516)**2)/.0019)*D(.592-.55*_)+Math.exp(-((j-.219-.064*_)**2)/.0025)*D(.481+.55*_),ee=K*(.957+.111*G-.139*N-.114*se+.023*M(E*2+j*8.1))*P,ue=_+.14*M(7.8*j)+.037*G,ye=ee*L-.118*ee*Math.exp(-25*ue*ue)*Math.max(0,L)+.117*ee*Math.max(0,-L)**5,me=ee*_*.958+.023*ee*L*Math.sin(j*7.2),ke=D((.382-L+.43*G)*.59+.318*N+.121*D(G+.24));p.push(0,ye+O(pt[R],pt[R+1],W),0),g.push(.67+.12*ke,.63-.073*ke,.556-.174*ke),b.push(j,L*P,_*P,F?1:0),h.push(j,I/c);const xe=P*P*(.34*G+.147*S(4.7*E+3.13*j)+.33*N),Le=F?(l?-1:1)*(1-P)*(.172+.352*be(L*3*P,_*3*P,P*2.2)):0;f.push([R,W,me,C===0||C===a*3?xe+Le:0])}return V},v=function(C,P){for(let F=0;F<c;F++){const V=(F+1)%c;m.push(C+F,C+V,P+F,P+F,C+V,P+V)}},w=function(C,P){let F=y(C,1,!0);const V=t===2?6:3;for(let A=1;A<=V;A++){const j=y(C,1-A/V,!0);P?v(j,F):v(F,j),F=j}};const d=Fe(e,s,l);if(!d)continue;const f=[],p=[],m=[],h=[],g=[],b=[];let x=y(0);for(let C=1;C<=a*3;C++){const P=y(C);v(x,P),x=P}w(l?a*3:0,!l);const q=m.length;w(l?0:a*3,!!l);const z=dt(Xe(p,m,h,g),b);!s.removed.length&&!s.parentUid&&z.setDrawRange(0,q);const k=U(d,z,o);k.name="柠檬虾肉",i.push({geo:z,samples:f,last:x})}let u=-1;return(l,d)=>{if(u!==l){u=l;for(const{geo:f,samples:p}of i){const m=f.attributes.position;for(let h=0;h<p.length;h++){const[g,b,y,v]=p[h],x=d[g],w=-x.rotation.y,q=.112+l*.179+g*.013,z=w+O(g===0?0:(.013-q)*.5,g===5?0:q*.5,b);m.setX(h,x.position.x+r[g]*b*S(w)-y*M(z)+v*S(z)),m.setZ(h,x.position.z+r[g]*b*M(w)+y*S(z)+v*M(z))}m.needsUpdate=!0,f.computeVertexNormals(),f.computeBoundingSphere(),f.computeBoundingBox()}if(i.length===2){const f=i[0].geo.attributes.normal,p=i[1].geo.attributes.normal,m=oe(),h=oe();for(let g=0;g<c;g++){const b=g+i[0].last;m.fromBufferAttribute(f,b).add(h.fromBufferAttribute(p,g)).normalize(),f.setXYZ(b,m.x,m.y,m.z),p.setXYZ(g,m.x,m.y,m.z)}}}}}function hr(e,s,t,o,n,r){const a=[];s.traverse(f=>{if(!f.geometry)return;const p=f.geometry.attributes.position;for(let m=0;m<p.count;m++)a.push(p.getX(m)*Math.tan(t),p.getY(m)+s.position.y,p.getZ(m))});function c(f){const p=S(f),m=M(f);let h=1/0;for(let g=0;g<a.length;g+=3)h=Math.min(h,a[g]+a[g+1]*p-a[g+2]*m);return h}const i=c(0),u=e.position.y,l=o*(1.182+.103*M(.27+n*2.51+.77*o));let d=0;return f=>{if(f===d)return;d=f;const p=l*f;e.rotation.x=p,e.position.y=u+Math.max(r*.171*f,i-c(p))}}function gr(e,s,t,o,n,r,a){const c=[],i=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],u=[],l=[14.5,13.15,12.98,11.1,10.23,9];for(let p=0;p<6;p++){const m=H(e);m.name="腹节 "+(p+1),u.push(m);const h=l[p],g=v=>O(i[p],i[p+1],v)+.68*M(T*v),b=i[p];if(m.rotation.z=Math.atan2(pt[p+1]-pt[p],h),s.parentUid)continue;const y=[];for(const v of[-1,1]){let z=function(C,P){const F=.63*Math.pow(1-P,1.38),V=M(T*C)*(.52+.48*F),A=v*(.043+.079*S(T*C)+2.568*P+.039*M(p*2.71+4.7*C)+.021*V*M(12.4*C+5.71*p)),j=1.537*P-1.738*M(P*T)+.658*M(P*4.61+p*1.827)+.57*F*S(C*T*2.265-.51*p),R=g(C)+.48*M(C*T)+.161*S(7*A+4.3*C)-.559*Math.max(0,1-C*6)**2+.247*V;return[O(-2.38-.79*F,h+2.363+.51*F,C)+j,R*S(A),R*M(A)*.928]};const x=H(m,0,-.42*b,0),w=H(x,0,.42*b,0),q=[],k=$([5,10,21][t],[6,11,19][t],(C,P)=>{const F=new Y(8359550),V=D(1-Math.abs(C-.751-.111*M(6.2*P+.66*p))*5.129);return F.lerp(new Y(2375493),V*.97),F.lerp(new Y(16446685),D((P-.42)*1.56)+.18*M(11*C)),F.multiplyScalar(.943+.123*M(11*C+3.14*P+p)),q.push(...F.toArray()),z(C,P)},v>0);if(t===2&&(k.userData.motionGrid=[[21,19,v>0]]),k.setAttribute("color",new fe(q,3)),U(w,go(k,1),o),t){const C=[];for(let P=0;P<=12;P++)C.push(z(.995,P/12));Ce(w,n,C,.168,13,4),U(w,$(7,4,(P,F)=>{const V=(F-.5)*T;return[1.5+h*.78*P,-.52*b-3.6*M(T*P)+M(V)*1.2,v*(.54*b+2.4*M(T*P)+.85*S(V))]},v>0),r)}y.push(hr(x,w,m.rotation.z,v,p,b))}c.push(y)}if(!s.parentUid){const p=H(u.at(-1),l.at(-1)-1,0,0);for(let m=-2;m<=2;m++){const h=H(p);h.rotation.y=m*.351+.031*M(s.seed+m*2.371),h.rotation.x=m*.084,h.position.y=.101-.998*Math.abs(m),h.position.z=m*.541;const g=[],b=$(t?12:6,t?8:4,(y,v)=>{const x=v*2-1,w=new Y(12162421);return w.lerp(new Y(6325387),D(y*1.26)),w.lerp(new Y(6964016),D((y-.81)*4.36)),g.push(...w.toArray()),[y*(20.1-1.73*Math.abs(m))-1.61*x*x+.31*S(8*x+2.67*m)*y,1.49*S(y*4.47)+1.14*Math.abs(x)+.25*M(x*9)-1.84*y,4.31*x*M(T*y)**.36]},!0);b.setAttribute("color",new fe(g,3)),U(h,go(b,2),o),t>0&&Ce(h,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const d=dr(e,s,t,a,i,l);function f(p){const m=D((p.heat[0]+p.heat[1])*.5);let h=-27,g=-11,b=-.02;const y=p.step>0?1:p.progress;for(let v=0;v<6;v++){const x=u[v];x.position.set(h,pt[v],g),x.rotation.y=-b,h+=l[v]*S(b),g+=l[v]*M(b),b+=.112+m*.179+v*.013;const w=p.removed.includes(v<3?0:1)?1:D(y*6-v);if(c[v])for(const q of c[v])q(w)}d(m,u)}return f({step:0,progress:0,removed:[],heat:[0,0]}),f}function xr(e,s,t){const o=H(e);o.name="挤过的鲜柠角";const n=X(16777215,.303,0,{vertexColors:!0,side:ne}),r=X(16777215,.433,0,{vertexColors:!0,side:ne}),a=new Y(16773040),c=new Y(15903507),i=new Y(16243292),u=new Y(16566330),l=(b,y)=>{const v=Math.PI*(b-.5),x=17.01*M(v)+.92*(1-y*y)*S(v),w=(15.33+.937*M(v*3.47+.413))*S(v),q=.73*M(v*3)+y*(.147*S(v)+.481*w),z=15.839-.411*b-w*(1-.167*y*y)+.814*(1-S(v));return[x,z,q]},d=b=>{const y=Math.PI*(b-.5);return[17.01*M(y),16.653-.411*b+S(y)*(-.927+.704*M(3.44*y)+.091*M(21*b)),.73*M(y*3)+.46*S(y)]},f=(b,y,v,x)=>{const w=[],q=$(b,y,(z,k)=>{const[C,P]=v(z,k);return w.push(...P.toArray()),C});return t===2&&(q.userData.motionGrid=[[b,y,!1]]),q.setAttribute("color",new fe(w,3)),U(o,q,x)},p=[11,24,48][t];f(p,t?9:5,(b,y)=>{const v=l(b,y*2-1),x=c.clone().multiplyScalar(.821+.264*y+.123*M(b*14.5));return[v,x]},r);for(const b of[-1,1])f(p,t===2?23:t?14:6,(y,v)=>{const x=l(y,b),q=d(y).map((V,A)=>O(V,x[A],v)),z=Math.atan2(q[0]+1,Math.max(.031,16.4-q[1])),k=D(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(V=>Math.abs(V-z)))*30),C=be(1.83*q[0],.81*q[1],1.76*q[2]),P=D((v-.789+.063*C)*14),F=i.clone().lerp(u,.46+.25*C);return F.lerp(a,Math.max(.643*k,P,D((.116-v)*16))),F.lerp(c,D((v-.934)*24)),q[2]+=b*(.294+.117*C-.21*k)*M(v*T)*M(y*T),[q,F.multiplyScalar(.956+.116*C)]},n);if(t){const b=ie(s.seed+1918),y=X(16768370,.246);pe(o,y,t===2?97:24,v=>{const x=.162+.683*b(),w=.112+.631*b(),q=v%2?-1:1,z=l(x,q),k=d(x),[C,P,F]=k.map((A,j)=>O(A,z[j],w)),V=.362+.16*b();return[C,P,F+q*.16,V,.51+.472*b(),V*.867,-.38*q,.31*b(),Math.atan2(C,16.44-P)]},4)}o.updateWorldMatrix(!0,!0);const h=-new ht().setFromObject(o,!0).min.y*1e3,g=pe(e,ae("dew"),9,b=>[b*3-13,0,S(b*6)*7,1.17,2.14,.86],6,6);return b=>{const y=b.step===1?b.progress:0,v=M(y*T);o.position.set(47-43*v,h+v*54,-22+18*v),o.rotation.z=-.37*v,o.rotation.y=.34,o.scale.z=b.step>=2?.681:1-.319*D((y-.168)*2.77)-.15*v,g.visible=y>.23&&y<.84,g.position.y=24+17*D(1-(y-.24)*1.68)}}function vr(e,s=2){const{body:t,base:o,updates:n,finish:r,rest:a}=Ge(e,"柠檬大虎虾",14),c=pr(),i=re(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),u=re(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:ne}}),l={value:0},d=ur(l);e.parentUid||mr(t,e,s,c,i,u),n.push(gr(t,e,s,c,i,u,d)),e.parentUid||n.push(xr(o,e,s));const f=[];t.traverse(m=>{m.name==="柠檬虾肉"&&f.push(m.geometry)}),n.push(m=>{l.value=m.step===1?D((m.progress-.261)*1.973):m.step>1?1:0,!m.grilling&&(m.step>0||m.progress>0||m.heat[0]>=1&&m.heat[1]>=1)&&(t.rotation.x=0,t.position.y=a[0])});const p=r();return p.userData.biteEffect=()=>{for(const m of f)m.setDrawRange(0,1/0)},Io(p,s,m=>m.name==="柠檬虾肉")}function br(e){e.updateWorldMatrix(!0,!0);const s=e.matrixWorld.clone().invert(),t=new Se,o=new Se,n=new ce,r=[];return e.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const c=a.geometry,i=c.attributes.position;t.multiplyMatrices(s,a.matrixWorld),o.copy(t).invert();const u=new Float32Array(i.count*3),l=a.name==="奶油与焦化芝士";for(let d=0;d<i.count;d++){n.fromBufferAttribute(i,d).applyMatrix4(t).multiplyScalar(1e3);const f=Math.max(0,n.y-1.68),p=os(f/24.17),m=l?be(.104*n.x,.122*n.y,.119*n.z):0,h=n.x*(l?.44+.039*p+.078*m:.702+.053*p),g=n.z*(l?.566+.039*p+.084*m:.895+.033*p),b=Math.hypot(h/rs,g/as),y=Math.max(0,b-.584),v=l?.239+.084*p:.361+.046*p,x=y>0?(.584+y/(1+y/v))/b:1,w=h*x,q=g*x,z=b*x,k=ss(w,q),C=l?.687+.056*m-.488*z*z:.658-.454*z*z,P=k+.09+f*C;n.set(w,P,q).multiplyScalar(.001).applyMatrix4(o).toArray(u,3*d)}c.morphAttributes.position=[new vt(u,3)],c.morphTargetsRelative=!1,c.boundingBox=null,c.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const c of r)c.morphTargetInfluences[0]=a}}function yr(e,s,t,o,n){const r=e.worldToLocal(t.getWorldPosition(new ce)),a=new yo,c=(o+.5)*Math.PI*2/3;e.add(a),a.position.set(r.x,0,r.z),a.rotation.y=c;for(const g of t.children.slice())a.attach(g);t.attach(a);const i=br(a),u=new es(s,Math.min(1,n));ns(u);const l=u.finish();l.name="玉米盅银匙",a.add(l);const d=a.position.clone(),f=a.quaternion.clone(),p=new At,m=new _t(0,0,0,"YXZ"),h=Math.atan2(Math.sin(1.08-c),Math.cos(1.08-c));return(g,b,y,v)=>{const x=1-Et(v/.206),w=Et((v-.057)/.215),q=Et((g-.201)/.297);ts(l,[0,14.7*x+21.69*x**2,23.6*x],[-.529*x,0,.137*x]),l.visible=v>.005&&g<.827,i(w),a.position.copy(d),a.position.y+=.00173+.0162*w-.00497*b,m.set(-.362*w*(1-q)-.083*q,h*q,.034*q),a.quaternion.copy(f).multiply(p.setFromEuler(m))}}const{sqrt:wr,abs:Mr,sign:qr}=Math,zr=B/3;function kr(e){const s=Array.from({length:3},()=>({surface:[],inside:[]})),t=[];for(let o=3;o>=0;o--){const n=o===3,r=[],a=ie(e+35411*o+1234),c=[26.54,28.17,30.14,32.33][o];for(let i=0;i<732;i++){const u=a()*B,l=c*wr(a()),d=l*M(u),f=l*S(u),p=.861+.245*a(),m=2.891*p;let h=!1;for(const w of r)if((d-w.x)**2+(f-w.z)**2<(m+w.dist)**2){h=!0;break}if(h)continue;const g=n?23.29+(a()-.5)*2.834+.32*(1-l/c):6.103+o*5.914+(a()-.5)*1.07,b=(u+.074*M(.337*l+1.93*M(u))+.061*M(g*.41-u)+B)%B,y=Math.min(2,Math.floor(b/zr)),v=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,x={x:d,y:g,z:f,dist:m,scale:p,pitch:v,yaw:a()*B,spin:(a()-.53)*2.17,tone:a(),r:l,phase:a()*B};r.push(x),n?(s[y].surface.push(x),t.push(x)):s[y].inside.push(x)}}return{out:s,crowns:t}}const Sr=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],Cr=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],Dr=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],Fr=e=>e*e*(3-2*e),$o=(e,s,t)=>Fr(D((t-e)/(s-e))),Jo=e=>qr(e)*Mr(e)**.836,Pr=new Y(16226567),Vr=new Y(16764726),jr=new Y(16772261);function Qo(e,s,t,o,n){const r=o===2&&n?15:o?8:5,a=r===15?Sr:r===8?Cr:Dr,c=[],i=[],u=[],l=[],d=oe(),f=new At,p=new _t,m=new Y,h=new Y,g=[];for(const v of t){const{x,y:w,z:q,scale:z,phase:k,tone:C,yaw:P,pitch:F,spin:V}=v,A=z*(3.576+.184*M(k)),j=z*(4.162+.371*S(k)),R=z*(2.716+.24*M(k*2));f.setFromEuler(p.set(F,P,V,"YXZ"));const W=c.length/3;let I=1/0,E=0;const L=.217*S(k*.7);g.push([W,f.clone()]);for(let _=0;_<a.length;_++){const[N,G]=a[_],K=$o(.22,1,N);for(let J=0;J<r;J++){const se=J*B/r,ee=Jo(S(se)),ue=Jo(M(se)),ye=G*(1+.037*M(3*se+k)+.061*ue*N),me=D(1-(1.13*ue-.241*N+.174*L)**2-(N+.391)**2)*Math.max(0,ee),ke=1-$o(-.915,-.323,N),xe=ye*ue,Le=N+.089*xe+.047*ye*ee+.067*K*xe*xe+.033*ke*ye*M(se*3+k);d.set((xe+L*N+.067*xe*xe)*A,Le*j,(ee*ye*(1-.187*me)+.097*N*N+.059*xe*ue)*R),d.applyQuaternion(f),c.push(x+d.x,w+d.y,q+d.z),I=Math.min(I,w+d.y),E=Math.max(E,Math.hypot(x+d.x,q+d.z)-(30.51+.25*(w+d.y)));const Oe=D(.073+.704*C+.21*K+.055*xe);if(h.copy(Pr).lerp(Vr,Oe),m.copy(h).lerp(jr,.603*ke+.413*me),m.multiplyScalar(.962+.079*N+.079*xe),i.push(m.r,m.g,m.b),u.push(xe,N,ee*ye,-Math.max(ke,me)),_===a.length-1)continue;const Pe=W+_*r+J,Ve=W+_*r+(J+1)%r;l.push(Pe,Ve,Pe+r,Ve,Ve+r,Pe+r)}}if(I<1.686||E>0){const _=E*1.026/Math.max(v.r,.01),N=Math.max(0,1.686-I);for(let G=W*3;G<c.length;G+=3)c[G]-=x*_,c[G+1]+=N,c[G+2]-=q*_}}if(!c.length)return;const b=Xe(c,l,null,i),y=b.attributes.normal;for(const[v,x]of g)for(const w of[0,1]){d.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(x);const q=v+w*(a.length-1)*r;for(let z=0;z<r;z++)y.setXYZ(q+z,d.x,d.y,d.z)}b.setAttribute("cob",new fe(u,4)),U(e,b,s).name=n?"sweetcorn":"cornHeart"}const Ar=`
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
`,_r=`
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
`,Rr=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,Br={kernel:Ar,blanket:_r,foil:Rr};function xo(e,s){const t=e==="foil",o=X(t?14868186:16777215,t?.296:.415,t?.764:0,{vertexColors:e==="kernel",side:t?ne:Do});return e==="blanket"&&(o.polygonOffset=!0,o.polygonOffsetUnits=4),o.customProgramCacheKey=()=>"isle38-gratin-"+e,o.onBeforeCompile=n=>{n.uniforms.pantry={value:Qe()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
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
       ${Br[e]}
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
   `)},o}const{sqrt:Fn,max:oo}=Math,Ct=B/3,Pn=e=>e*e*(3-2*e),st=(e,s,t)=>Pn(D((t-e)/(s-e)));function Lr(e,s,t,o){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][t],a=t?[36,44][t-1]:11,c=s.seed%71,i=$(r,n.length-1,(f,p,m,h)=>{const[g,b]=n[h],y=m===r?0:f*B;if(!g)return[0,b,0];const v=st(.639,4.17,b)*(1-st(25.11,26.81,b)),x=st(24.073,27.13,b),w=y+.038*M(y*3+c)+.019*M(9*y-.6)+.0037*S(y*14+.319*b),q=be(.751*g*M(y),.419*b,.731*g*S(y)),z=S(a*w+.012*b+.18*M(3*y+.17*b)),k=g+v*(.713*z+.118*S(2*a*w)+.365*q)+.114*x*q,C=b+.022*S(4*y+c)+.071*v*q+x*(.119*S(y*6)+.244*q);return[k*M(y),C,k*S(y)]}),u=i.attributes.normal,l=new ce,d=new ce;for(let f=0;f<n.length;f++){const p=(r+1)*f;if(!f||f===n.length-1)for(let m=p;m<=p+r;m++)u.setXYZ(m,0,f?1:-1,0);else{l.fromBufferAttribute(u,p).add(d.fromBufferAttribute(u,p+r)).normalize();for(const m of[p,p+r])u.setXYZ(m,l.x,l.y,l.z)}}i.setAttribute("cob",new vt(new Float32Array(4*u.count),4)),U(e,i,xo("foil",o)).name="压褶铝箔盅"}function Ir(e,s){const t=ie(e+1732),o=t()*99,n=[];for(const a of s)if(a.r<30.8&&t()<.381){const c=1.617+4.393*t(),i=.429+.864*t();n.push({x:a.x+t()*3-1.5,z:a.z+t()*3-1.5,spread:1/(c*c),burn:i})}function r(a,c){const i=Fn(a*a+c*c),u=be(a*.083,c*.083,o),l=be(.193*a,.193*c,o+19),d=be(.41*a,.41*c,o+11);let f=0,p=0,m=0;for(const b of n){const y=((a-b.x)**2+(c-b.z)**2)*b.spread;if(y>=1.67)continue;const v=(1-y/1.67)**1.518;f=oo(f,v),p=oo(p,v*b.burn)}for(const b of s){const y=(a-b.x)**2+(c-b.z)**2;y<29.1&&(m=oo(m,(1-y/29.1)**2*b.scale))}const h=st(18.82,36.727,i+6.57*u+3.21*l);return[26.593+2.126*u+1.021*l+.424*d+m*1.358+2.019*f-h*(3.275+1.17*l),D(.941*p+.194*m+.153*l+.088*u),h]}return r}function Nr(e,s,t,o,n,r){const a=[9,19,42][o],c=[6,12,28][o],i=[2,5,11][o],u=[],l=[],d=[],f=[],p=[];function m(x,w,q){const z=Ct*(t+x),k=(q-.5)*2.1,C=z+.061*M(w*8.83+1.71*M(z)+.536*k)+.054*M(6.47*q+2*z)+.024*S(z+.71*k+16.16*w),P=w*(28.731+7.54*q+.783*M(4.14*q)+.291*S(7*z+1.714*w+.718*q));let F=P*M(C),V=P*S(C);const[A,j,R]=n(F,V),W=1.718+.249*w;let I=W+(A-W)*q;if(r.length){const E=F,L=V;for(const _ of r){const N=(_+.5)*Ct,G=E*M(N)+L*S(N),K=Math.abs(E*S(N)-L*M(N)),J=st(-10.15,-.171,G*.866-K*.5);if(J<=0)continue;const se=be(E*.211,L*.211,q*4.673),ee=J*(1-st(19,29,P)),ue=(1.62+2.321*se-4.838*q)*ee;F+=ue*M(N),V+=ue*S(N),I-=J*q*q*(3.027+1.711*se+.91*S(2.1+.41*P))}}return[F,I,V,j,R]}function h(x,w,q,z,k){const C=u.length/3;p.push([x,w,z]);for(let P=0;P<=w;P++)for(let F=0;F<=x;F++){const[V,A,j,R,W]=q(F/x,P/w);if(u.push(V,A,j),f.push(R,k===1?1:k>=0?st(.73,.985,P/w):0,W,k===1?0:k===2?-2-31*Ct*F/x:-1),d.push(V*.02,j*.02),F===x||P===w)continue;const I=C+P*(x+1)+F,E=I+1,L=I+x+1,_=L+1;z?l.push(I,L,E,E,L,_):l.push(I,E,L,E,_,L)}}h(a,c,(x,w)=>m(x,w,1),!0,1),h(a,i,(x,w)=>m(x,1,w),!1,2),h(a,c,(x,w)=>m(x,w,0),!1,-1);const g=l.length;h(c,i,(x,w)=>m(0,x,w),!1,0),h(c,i,(x,w)=>m(1,x,w),!0,0);const b=Xe(u,l,d);b.setAttribute("cob",new fe(f,4)),o===2&&(b.userData.motionGrid=p),b.userData.count=g;const y=b.attributes.normal;for(let x=0;x<=c;x++)for(let w=0;w<=(x?1:a);w++){const q=x*(a+1)+(x?w*a:w),z=u[3*q],k=u[3*q+2],C=n(z-.471,k)[0]-n(z+.471,k)[0],P=n(z,k-.471)[0]-n(z,k+.471)[0],F=Math.hypot(C,.942,P);y.setXYZ(q,C/F,.942/F,P/F)}const v=U(e,b,s);return v.name="奶油与焦化芝士",v}function Tr(e,s,t,o){const n=[],r=ie(s.seed+1271*o+231),a=[9,19,31][t];for(let c=0;c<a;c++){const i=Ct*(o+.081+.838*r()),u=3+27.22*Fn(r()),l=B*r(),d=u*M(i),f=u*S(i),p=4.147+r()*4.614,m=r()*2.91-1.47,h=.68+.717*r(),g=26.19+.76*(1-u/31)+.037*c+1.13*r();n.push($(t===2?5:4,t?6:4,(b,y)=>{const v=b===0||b===1?0:1-.158*b,x=p*(2*b-1),w=h*v*M(B*y)+m*M(T*b);return[d+x*S(l)-w*M(l),g+.625*v*S(B*y)-1.776*(2*b-1)**2,f+x*M(l)+w*S(l)]},!0))}return de(e,X(16772530,.483),n)}function Wr(e,s,t){const o={value:s.heat[0]};s.parentUid||Lr(e,s,t,o);const{out:n,crowns:r}=kr(s.seed),a=Ir(s.seed,r),c=xo("kernel",o),i=xo("blanket",o),u=[],l=[],d=[];for(let f=0;f<3;f++){const p=Fe(e,s,f);if(!p)continue;const{surface:m,inside:h}=n[f];Qo(p,c,m,t,!0),t&&Qo(p,c,h,t,!1);const g=Nr(p,i,f,t,a,s.removed);d[f]=g,l.push(g.geometry),!s.parentUid&&!s.removed.length&&g.geometry.setDrawRange(0,g.geometry.userData.count);const b=s.heat[0]<.862&&Tr(p,s,t,f);u.push(y=>{const v=Pn(D((y-.115)*1.461));g.scale.y=.823+.177*v,g.position.y=2.08*(1-g.scale.y),b&&(b.visible=y<.857,b.scale.set(1,1-.149*v,1),b.position.y=-3.78*v)})}return{apply(f){o.value=f.heat[0];for(const p of u)p(o.value)},split(){for(const f of l)f.setDrawRange(0,1/0)},contacts(f){const p=[],[m,h]=d[f].geometry.userData.motionGrid?.[0]||[19,12];for(const g of[-1,1]){const b=(f+g+3)%3;if(!d[b])continue;const y=g>0?m-1:1,v=w=>Math.round(h*w)*(m+1),x=g>0?[.327,.704]:[.244,.491,.821];for(const w of x)p.push({lifted:d[f],index:v(w)+y,stuck:d[b],other:v(w+.038)+m-y})}return p}}}function Vn(e,s=2){const t=H(e),o=[16,39,72][s];Me(t,ae("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],o,0,0,0,8),le(t,ae("rim"),41.08,.53,.41,o,0,0,9),s&&le(t,ae("heavy"),32.81,.7,14.75,o,0,0,9);const n=ge(t,ae("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)ge(t,Z(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return t}function Ur(e,s=2){const{root:t,base:o}=Je("芝士玉米盅"),n=Wr(o,e,s),r=[n.apply];if(!e.parentUid&&e.removed.length){const a=ie(e.seed+206);pe(o,X(16767362,.319),s?32:8,()=>{const c=B*a(),i=26*a();return[M(c)*i,1.674,S(c)*i,.9+a()*2.9,.3,.6+a()*1.83,0,a()*T]},6)}if(!e.step){const a=H(o,0,24.89,-39),c=Vn(a,s);c.position.z=39,r.push(i=>{const u=i.progress;a.rotation.x=-1.52*u,a.position.y=24.89+4.3*u,a.position.z=-39-8*u})}return t.userData.biteEffect=()=>n.split(),s&&!e.parentUid&&(t.userData.supportBite=(a,c)=>{const i=yr(t,e,a,c,s),u=Yr(e,a,c,n.contacts(c)),l=(d,f,p,m=.481)=>{i(d,f,p,m),u?.(d)};return l.lead=.136,l}),s===2&&(t.userData.reviewCut=a=>lt(t,c=>!!c.geometry.attributes.cob,a,()=>({cob:c},i)=>{c.buf[i*4+3]=1})),t.userData.update=(a,c=0)=>{if(+a.id==80)for(const i of r)i(a,c)},t.userData.setProgress=a=>t.userData.update({...e,progress:a}),t.userData.update(e),t}function Yr(e,s,t,o){if(!o.length||(e.heat?.[0]||0)<.42)return;const n=ie(e.seed+3511*t),r=[],a=X(16771773,.302,0,{side:ne,emissive:4930846}),c=6,i=10;for(const{lifted:b,index:y,stuck:v,other:x}of o){const w=v.localToWorld(v.getVertexPosition(x,oe()));w.y-=.0027;const q=.044+n()*.024,z=66e-5+n()*68e-5,k=[];for(let C=0;C<2;C++){const P=U(s,$(i,c,()=>[0,0,0]),a);P.frustumCulled=!1,P.raycast=()=>{},k.push(P)}r.push({lifted:b,point:y,free:oe(),plate:w,rest:q,width:z,lines:k,phase:n()*T})}const u=oe(),l=oe(),d=oe(),f=oe(),p=oe(),m=oe(),h=oe(1,0,0),g=oe(0,1,0);return b=>{s.updateWorldMatrix(!0,!0);for(const y of r){y.lifted.getVertexPosition(y.point,y.free),s.worldToLocal(y.free.applyMatrix4(y.lifted.matrixWorld));const v=s.worldToLocal(m.copy(y.plate)),x=v.distanceTo(y.free),w=D((x-y.rest)/.031);u.subVectors(v,y.free).normalize(),l.crossVectors(u,Math.abs(u.y)>.93?h:g).normalize(),d.crossVectors(u,l).normalize();for(let q=0;q<2;q++){const z=y.lines[q];if(z.visible=b>.061&&w<.993,!z.visible)continue;const k=z.geometry.attributes.position,C=.41+.16*M(y.phase);for(let P=0;P<=i;P++){const F=P/i,V=(q?1-C:C)*F*(1-w);f.lerpVectors(q?v:y.free,q?y.free:v,V),f.y-=(.0014+.031*x)*M(V*T)+.009*w*F*F,f.z+=.00134*M(y.phase+V*T)*M(V*T);const A=y.width*(.314+.731*(1-F)**2)*Math.sqrt(.017/(.017+x))*(1-w*.93);for(let j=0;j<=c;j++){const R=j*B/c;p.copy(f).addScaledVector(l,A*M(R)).addScaledVector(d,A*S(R)),k.setXYZ(j*(i+1)+P,p.x,p.y,p.z)}}k.needsUpdate=!0,z.geometry.computeVertexNormals()}}}}const{max:Er,abs:ft,sin:nt,cos:zt}=Math,Hr=It([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),Xr=`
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
`;function Gr(e,s=2){const{body:t,finish:o,updates:n}=Ge(e,"照烧杏鲍菇",6.13),r=e.seed%461,a=r*.271,c={value:0},i=Tt("eringi",{grate:.616,grain:.117},Xr,c),u=new Y(15785402),l=new Y(7819577),d=new Y,f=s===2?54:s===1?18:8;for(let p=0;p<2;p++){let b=function(v,x,w,q){return h.push(v,x,w,ft(q)===3&&ft(.531-v)<.001?1:0),d.copy(u).lerp(l,Er(1-te(.039,.118,v),te(.792,1,ft(x))*(1-te(.269,.329,v)))).toArray()};const m=Fe(t,e,p);if(!m)continue;const h=[],y=Lt(m,i,p?.531:0,p?1:.531,(v,x,w)=>{const[q,z,k]=Hr(v),C=ft(x),P=te(.789,1,C),F=te(.921,1,v),V=1-te(0,.116,v),A=.81*(1-w*w);let j=k+x*(z+P*A)+.597*nt(v*7.7+a)+.511*x*zt(v*16.7+.514*a),R=q+(2.48*F-1.73*V)*x-.89*F*x*x+.813*x*nt(6.315*v+a);const W=yt(r,R,j);R+=W*(.061+.25*F)+A*(F-V),j+=W*(.06+.245*P);const I=(1-te(.275,.322,v))*te(.091,.271,v),E=P*I*(.55+.38*nt(j*.278+R*.531+a)),L=.549*R+.739*j,_=.663*R-.671*j,N=ue=>ft(ue-Math.floor(ue)-.5),G=Math.min(N((L+.251*nt(.157*_+.21))*.0766+.23),N((_+.81*nt(.157*L+.751))*.08593+.697)),K=te(.114,.413,v)*(1-te(.84,1,C))*(1-te(.868,1,v))*(1-te(0,.211,G))*(1-te(-1,-.51,w)),J=1.13*(1-x*x)*(.83+.19*zt(16.7*v+x)),se=4.97+.344*zt(v*7.5+1.9*x+a)+.093*W+J+.049*zt(j*2.4+x+R*.066)-K*1.104,ee=-1.81*E+.269*nt(v*12.4+a)+.84*P*nt(7.51*v+x)-.878*F-.79*V+w*(se-1.616*P-1.13*F-1.781*V-.83*I*C**4);return[R,ee,j]},b,f,[6,13,29][s],[2,5,8][s],!0);y.name=p?"象牙色菌柄":"褐色菌盖",dt(y.geometry,h)}return n.push(p=>{c.value=p.step?1:D(p.progress);const m=D((p.heat[0]+p.heat[1])*.5);t.scale.set(1-.054*m,1-.044*m,1-.091*m),t.position.y*=t.scale.y}),Io(o(),s)}const{max:Dt,min:Or,abs:Zr,sqrt:Kr}=Math,$r=`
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
`;function jn(e,s=2,t=!1){const o=H(e),n=X(16244911,.61,0,{side:ne}),r=t?B*.77:B,a=[16,32,48][s];function c(u,l,d=0){const f=u*r+.18,p=S(f),m=M(f);return[l,(7.41+d)*p,(7.41+d)*m+12.4*D(m*2.21,-1,1)]}U(o,$(a,4,(u,l)=>c(u,l*17.33-8.665)),n);for(const u of[-1,1])U(o,$(a,1,(l,d)=>c(l,u*6.93+d*.79,.082)),X(12621131,.36,.38,{side:ne}));const i=ge(o,X(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return i.rotation.z=.03,i.userData.handle="peel",o}function en(e,s,t){const o=e.attributes.normal,n=new ce,r=new ce;for(let a=1;a<s;a++){const c=t*(s+1)+a;n.fromBufferAttribute(o,a).add(r.fromBufferAttribute(o,c)).normalize();for(const i of[a,c])o.setXYZ(i,n.x,n.y,n.z)}for(let a=0;a<=t;a++){const c=a*(s+1);o.setXYZ(c,-1,0,0),o.setXYZ(c+s,1,0,0)}}function Jr(e,s,t,o,n){const r=ie(s.seed+131*t+6237),a=[117.33,124.77,114.14][t],c=t*2.038+r()*1.63,i=4.83+.34*S(c),u=r()*1.66;function l(V){const A=M(T*V);return[a*(V-.5),.47*A*M(4.63*V+c)+.319*A+.26*S(7.2*V+c),A*(1.03*M(6.23*V+c)+.566*S(V*7.6+u))+.49*V*M(c)]}function d(V){const A=1-.183*V+.037*S(V*7.24+c)+.014*M(V*17.6+u),j=D((V-.784)/.216);return i*A*Kr(Dt(0,1-j**1.41))}const f=new Y(6329912),p=new Y(10929988),m=new Y(4747299),h=new Y(8405330),g=new Y,b=new Y,y=[],v=[],x=[14,26,49][o],w=[8,14,21][o],q=$(x,w,(V,A,j)=>{const R=Dt(0,(j-3)/(x-3)),W=j===0||j===x?0:j===1?.72:j===2?.988:1,[I,E,L]=l(R),_=A*B+.046*M(R*5.41+c),N=W*S(_),G=W*M(_),K=d(R)*(1+.032*S(3*_+c)+.022*M(5*_+4.5*R+u));return y.push(R,N,G,j<3?1:0),g.copy(p).lerp(f,D(.143+.89*R+.15*S(3*_+R*5.67+c))),g.lerp(m,D((R-.377)*1.59)).multiplyScalar(.979+.069*M(2*_+u)),j<2&&g.lerp(p,.34),v.push(...g.toArray()),[I+(j<3?-.292+.22*N+.331*G-.062*W:0),E+N*K,L+G*K*.952]},!0);en(q,x,w),q.setAttribute("color",new fe(v,3)),o===2&&(q.userData.motionGrid=[[x,w,!0]]),U(e,dt(q,y),n).name="芦笋茎与髓";const z=[];function k(V,A,j,R,W,I){const E=[],L=[],_=r(),N=r()*.3-.17,G=$(o===2?7:4,o===2?8:5,(K,J,se)=>{const ee=V+j*K/a,[ue,ye,me]=l(ee),ke=K===0||K===1?0:M(T*K)**.699*(1.124-.397*K),xe=M(B*J),Le=S(B*J),Oe=d(ee),Pe=Math.min(R,Oe*1.068)*xe*ke,Ve=A+N*K+Pe/Dt(.571,Oe),et=S(Ve),tt=M(Ve),ot=Oe-.529*(1-K)**1.73-.087+.175*K+ke*(.187+W*((I?.493:.198)+.586*Le)),Wt=D(.293+.427*Le-.294*K+.127*_);b.copy(m).lerp(p,Wt*.817);const Ut=D((K-.347)*1.341+.251*xe+.484*(_-.44));return b.lerp(h,Ut*(I?.98:.668)).multiplyScalar(.72+.41*_+.31*Zr(xe)),I||b.lerp(f,D(1.36-1.736*K)),E.push(...b.toArray()),L.push(ee,et*1.58,tt*1.58,0),[ue,ye+et*ot,me+.954*tt*ot]},!0);en(G,o===2?7:4,o===2?8:5),G.setAttribute("color",new fe(E,3)),z.push(dt(G,L))}const C=[.112,.332,.534,.663,.737];for(let V=0;V<C.length;V++){const A=C[V]+.017*r();(o||V%2===0)&&k(A,c+2.377*V+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const P=[9,14,19][o];for(let V=0;V<P;V++){const A=V/(P-1),j=.739+.216*A+.009*r(),R=Or((.998-j)*a,11.738-6.286*A+2.379*r());k(j,c+2.314*V+.33*r(),R,3.85-1.173*A+.428*r(),.926+.17*r(),!0)}if(de(e,n,z).name="苞片与笋尖",o){const V=new mn(1,0);pe(e,X(16774867,.397),o===2?21:9,A=>{const j=.092+.678*r(),R=A%2*T+1.889*(r()-.49),[W,I,E]=l(j),L=d(j)*(1+.032*S(3*R+c)+.022*M(5*R+4.5*j+u))-.061,_=.277+.266*r();return[W,I+S(R)*L,E+M(R)*L*.955,_*1.317,.887*_,_,R,.554*r(),r()]},4,0,V),V.dispose()}e.updateMatrixWorld(!0);const F=new ht().setFromObject(e,!0);return{p:e,i:t,low:-F.min.y,high:F.max.y}}function Qr(e,s=2){const{body:t,finish:o,updates:n,rest:r}=Ge(e,"海盐芦笋",7.57),a=Tt("asparagus",{grate:1.049,grain:.115,wet:.173},$r),c=[];for(let d=0;d<3;d++){const f=Fe(t,e,d,(d-1)*2.03);f&&c.push(Jr(f,e,d,s,a))}const i=!e.step&&jn(t,s);function u(d){const f=d.step?1:d.progress,p=D((f-.72)/.28),m=d.face===1;let h=0;for(const{low:b,high:y}of c)h=Dt(h,m?y:b);const g=7.57+(h-7.57)*p;t.position.y=g;for(const{p:b,i:y,low:v,high:x}of c)b.position.y=p*(m?h-x:v-h),b.position.z=(y-1)*(11.549+3.227*p),b.rotation.y=[-.037,.018,.043][y]*p;i&&(i.position.set(-17-59*f,.152+8.13*p,0),i.rotation.z=.39*p,i.scale.z=1+.091*f)}u({step:1,face:0}),n.push(u);const l=o();return r[0]=Math.max(0,...c.map(d=>d.low)),r[1]=Math.max(0,...c.map(d=>d.high)),l.userData.update(e),Io(l,s)}function e1(e,s=2){const{body:t,updates:o,finish:n}=Ge(e,"蜂蜜菠萝圈",6.48),r=re(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:ne}}),a=cs(e.seed,!0),c=(i,u,l)=>{const d=B*i-T*.75,f=D((u+1)*.5),{eye:p,glow:m,body:h,channel:g,fine:b,long:y,tissue:v}=a(i,f,l),x=40.12+.919*h+.229*v-2.084*p-.516*l*l,w=12.3+.31*h+.137*v+.264*l*l,q=w+(x-w)*f,z=M(d)*q-2.13*(1-f),k=S(d)*q+1.16*(1-f),C=l*(5.81+.27*h+.17*v+.077*y+.047*b+.184*m-.463*g-.776*p)*(1-.147*Math.abs(u)**12);return[z,C,k]};for(let i=0;i<4;i++){const u=Fe(t,e,i);if(!u)continue;const l=.25*i,d=l+.25;Lt(u,r,l,d,c,(g,b,y,v)=>{const x=D((b+1)*.5),{eye:w,glow:q,body:z,channel:k,long:C,tissue:P}=a(g,x,y),F=D((b-.76)*3.4),V=new Y(16757781).lerp(new Y(16774044),D(.692-.617*x+.279*q+.123*P+.163*C+.173*z));return V.lerp(new Y(11883018),D(.584*w+.327*F+.201*k)),V.multiplyScalar(.991+.077*P-.171*k-.163*w),V.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const p=X(16229923,.179,0,{transparent:!0,opacity:.177,side:ne,depthWrite:!1}),m=U(u,$(54,11,(g,b)=>{const y=O(l,d,b),v=a(y,.411,1),x=c(y,-.62+g*(1.18+.231*v.body)+.173*v.tissue,1);return x[1]+=.052+.131*M(g*T)*(.813+.326*v.long),x}),p,0,0,0,2),h=m.geometry.index.count;o.push(g=>{const b=D((g.step?1:g.progress)*4-i);m.visible=b>.003,m.geometry.setDrawRange(0,Math.floor(b*h/6)*6)})}return n()}function t1(e,s=2){const{body:t,finish:o,updates:n}=Ge(e,"黄油香菇",14.3),r=re(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:ne}}),a=re(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:ne}}),c=re(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:ne}}),i=e.seed%41;for(let u=0;u<2;u++){let m=function(y,v){const x=d+y*T,w=30.4+.93*S(x*6+i)+1.13*M(x*3)+.49*M(x*19),q=-13.53+19.57*v**2.19+.73*M(x*7)*v,z=Math.abs(M(x*3))*v,k=D(1-z*10.6)*D((.77-v)*13),C=new Y(6173471).lerp(new Y(10775878),v*.62+.23*M(v*43+2*x));return C.lerp(new Y(16768931),k),p.push(...C.toArray()),[M(x)*w*v,q+k*1.86,S(x)*w*v]};const l=Fe(t,e,u);if(!l)continue;const d=(u-1)*T,f=[16,36,72][s],p=[],h=$(f,[8,19,32][s],m);h.setAttribute("color",new fe(p,3)),U(l,h,r),U(l,$(f,9,(y,v)=>{const x=d+y*T,w=30.4+.93*S(x*6+i)+1.13*M(x*3)+.49*M(x*19);return[M(x)*w*v,-2.46+8.55*v**1.47+.73*M(x*7)*v,S(x)*w*v]},!0),a);const g=[],b=[12,34,56][s];for(let y=0;y<b;y++){const v=d+(y+.27)/b*T;g.push($(s?8:4,2,(x,w)=>{const q=O(y%3===0?10.31:4.72,28.86+.37*S(v*19),x),z=v+.016*(w-.5)+.021*M(T*x);return[q*M(z),-2.13+8.46*(q/30)**1.41+2.91*M(w*T)*M(T*x)**.56+.47*M(v*7)*x,q*S(z)]},!0))}de(l,c,g),U(l,De([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,d,T),a);for(const y of[d,d+T]){const v=$(s?24:9,3,(x,w)=>{const q=x*30.31,z=-12.6+18.67*x**2.16,k=-2.21+8.32*x**1.49;return[q*M(y),O(z,k,w),q*S(y)]});U(l,v,a)}if(u===0){const y=ge(l,re(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),v=Te(l,re(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(x=>{const w=x.step?1:x.progress,q=D(x.heat[0]*1.68);y.visible=w>.01&&q<.99,y.position.y=7.77+26*(1-w)-3.57*q,y.rotation.y=.23+(1-w)*.67,y.scale.set(1-.22*q,1-q,1-.21*q),v.visible=q>.03,v.scale.set(8.3*q,2.04*q,9.75*q)})}}return o()}const{min:No,max:jt,abs:mt}=Math,Be=e=>new Y(e),qe=e=>D(e)**2*(3-2*D(e)),no=new Map;function o1(e){if(no.has(e))return no.get(e);const s=We(X(16777215,.668,0,{side:ne,vertexColors:!0}));if(no.set(e,s),!e)return s;const t=Qe();return s.envMapIntensity=.77,s.onBeforeCompile=o=>{o.uniforms.coir={value:t};const n=`varying vec3 nut; varying vec2 strip;
`;o.vertexShader=n+o.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       nut=position;
       strip=uv;
    `),o.fragmentShader=n+`uniform sampler2D coir;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float flesh=1.-smoothstep(.07,.52,abs(strip.y-1.));
      float section=1.-step(-.5,strip.y);
      float lid=step(1.51,strip.y);
      float angle=strip.x;
      float crown=mix(smoothstep(74.,86.,nut.y),1.,lid);
      vec2 loc=mix(vec2(nut.x+.51*nut.z,nut.y-.42*nut.z),nut.xy,section);
      vec3 root=texture2D(coir,loc*.014).rgb;
      float high=root.r-.5;
      vec2 axis=vec2(angle*15.+.057*high+.067*root.g,.0057*nut.y+.021*high);
      vec2 crossCut=vec2(angle*9.+.063*high,length(nut.xz)*.015);
      vec3 hair=texture2D(coir,mix(axis,crossCut,crown)).rgb;
      vec3 pith=texture2D(coir,loc*.037+vec2(.223,.639)).rgb;
      float threads=mix(hair.g-.5,pith.g-.5,section);
      float mote=pith.b-.5;
      float dry=1.-flesh;
      float bruise=1.-smoothstep(.089,.309,hair.r+.241*high+.211*threads+.174*mote);
      float torn=smoothstep(.17,.36,threads+.356*root.g-.143+.37*mote)*dry;
      float snap=1.-smoothstep(.04,.211,pith.g+.23*high-.289*mote);
      float noiseN=(.209*high+.326*threads+.104*mote-.113*snap+.087*torn)*(1.-.63*flesh);
      diffuseColor.rgb*=vec3(1.+noiseN,1.+noiseN*1.17,1.+noiseN*1.286);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.411,.196,.059),.574*bruise*dry);
      float roughnessFactor=roughness-.364*flesh-.077*lid+.126*threads+.093*high;
      float heightMM=(.297*high+.273*threads+.108*mote+.077*torn-.142*bruise-.079*snap)*(1.-.71*flesh);
    `).replace("#include <normal_fragment_maps>",`
      vec3 ex=dFdx(-vViewPosition)*1000.,ey=dFdy(-vViewPosition)*1000.;
      vec3 a=cross(ey,normal),b=cross(normal,ex);
      float area=dot(a,ex);
      vec3 grad=(dFdx(heightMM)*a+dFdy(heightMM)*b)*sign(area)/max(abs(area),.000001);
      normal=normalize(normal-grad*inversesqrt(1.+7.7*dot(grad,grad)));
    `).replace("#include <lights_physical_fragment>",`
      #include <lights_physical_fragment>
      material.specularColor=vec3(.018+.011*flesh);
    `).replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        float axisN=dot(nonPerturbedNormal,directionalLights[0].direction);
        float scatter=smoothstep(-1.,-.117,axisN)*(1.-smoothstep(.0,.83,axisN));
        outgoingLight+=scatter*(reflectedLight.indirectDiffuse+.176*diffuseColor.rgb)*(.317+.227*flesh);
      #endif
      #ifdef ISLE_DINING
        if(flesh>.01){
           vec3 ray=normalize((vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz);
           outgoingLight+=buffetFilm(ray,roughnessFactor)*.329*flesh;
        }
      #endif
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>"38f_coconut",s}function To(e,s,t,o,n,r,a=0,c=B){const i=[],u=[],l=[],d=[],f=t+1;for(let m=0;m<o.length;m++)for(let h=0;h<=t;h++){const g=a+h/t*c,{r:b,y,c:v,dx:x=0,dz:w=0}=r(g,o[m],h,m);if(i.push(b*M(g)+x,y,b*S(g)+w),l.push(v.r,v.g,v.b),u.push(g/B,n),!m||!h)continue;const q=h+f*m;d.push(q-f-1,q-f,q-1,q-1,q-f,q)}const p=Xe(i,d,u,l);if(c===B){const m=p.attributes.normal,h=new ce,g=new ce;for(let b=0;b<o.length;b++){const y=f*b;h.fromBufferAttribute(m,y),g.fromBufferAttribute(m,y+t),h.add(g).normalize(),h.toArray(m.array,y*3),h.toArray(m.array,(y+t)*3)}}return U(e,p,o1(s))}const n1=[[.047,0],[.047,29.82],[.56,33.18],[2.77,36.12],[7.3,40.34],[14.02,44.78],[19.34,47.41],[26.43,49.16],[37.78,49.87],[51.32,50.05],[64.81,49.91],[72.58,49.48],[78.19,49.17],[79.17,49.03],[80.04,48.63],[81.71,47.19],[88.37,42.21],[95.31,36.11],[102.71,29.87],[107.34,25.93],[109.64,23.71],[110.12,22.64],[110.18,21.54],[110.07,19.18],[109.81,18.31],[107.17,18.58,1],[99.92,26.01,1],[90,36.1,1],[74,43.08,1],[33,41.13,1],[17,28.1,1],[16.998,0,1]];function s1(e,s){let t=1;for(let o=0;o<6;o++){const n=o*T/3+.086*M(o*12.27+s)+s,a=(.891+.025*S(o*3.87+s))/jt(.04,S(e-n));t=No(t,a)-.006*qe(1-mt(t-a)*39)}return t}function r1(e,s,t,o,n){const r=n1.filter(([d],f)=>s>0||f%2||[0,12,14,20,22,24,28,30,31].includes(f)),a=Be(16775138),c=Be(14269324),i=Be(10927200),u=Array.from({length:t+1},(d,f)=>s1(f/t*B,o)),l=To(e,s,t,r,0,(d,[f,p,m],h)=>{if(m)return{y:f,r:p,c:Be(15057294).multiplyScalar(.657+.313*qe((f-67)/41))};const g=M(d)*p,b=S(d)*p,y=be(g*.054,b*.056,f*.048+o),v=be(g*.179,b*.159,f*.216),x=qe(f/10),w=qe((f-73.9)/7.4)*(1-qe((f-98.3)/11.73)*.951),q=1-u[h],z=1-qe((f-4.6)/16.5),k=.158+.238*y+.117*v+.262*z+.261*w+1.107*q*w,C=qe((.079-q+.031*y+.027*v)*18)*qe((f-75.2)/3.01)*(1-qe((f-78.3)/2.27)),P=a.clone().lerp(c,D(k)).lerp(i,.44*C);P.multiplyScalar(.848+.137*x+.03*y+.06*v);const F=qe((f-70.18)/8.83)*(1-qe((f-87)/19)),V=f+F*(1.671*M(2*d+o)+1.07*S(d+o)+2.26*q)+x*(v*.187+.119*y),A=p*(1-.982*w*q)+(1.11*y+.258*v+.41*S(d+o*2))*No(1,p/21)*(.86-.463*F),j=f>=70?he(n,V)+5.12:0,R=f>=70?jt(A,j)+.176*qe(1-mt(A-j)*1.21):A;return{y:V,r:R,c:P}});l.name="椰青 · 六面削肩"}const tn=[[17,25],[33,38],[74,40],[90,33],[100,22.5],[107.16,14.99],[109.36,12.671],[110.19,13.23],[110.51,15.14],[110.19,17.64],[109.74,18.41],[107.17,18.62],[99.92,26.19],[90,36.19],[74,43.18],[33,41.17],[17,28.16],[17,25]];function on(e,s,t,o,n,r){const a=Be(16775913),c=Be(16375732);function i(l,[d,f],p,m){const h=be(.096*f*M(l),.096*f*S(l),o+d*.15),g=qe((d-95)/13),b=f+.274*h*g,y=a.clone().lerp(c,.104+.137*h).multiplyScalar(.71+.274*qe((d-27)/76));return{r:b,y:d+.26*h*g,c:y}}const u=To(e,s,t,tn,1,i,n,r);for(const l of[n,n+r]){const d=$(1,8,(f,p,m,h)=>{const g=i(l,tn[m?h:16-h]);return[g.r*M(l),g.y,g.r*S(l)]});U(u,d,X(16774617,.389,0,{side:ne}))}return u}const a1=[[0,21.61],[.51,21.88],[2.58,20.39],[5.23,16.88],[5.94,10.8],[6.18,6.26],[5.93,5.49],[5.28,5.14],[1,5.11],[-1.42,6.43],[-2.41,10.67],[-2.14,12.11],[-.42,14.4],[0,21.61]];function c1(e,s,t){const o=[18,38,69][t],n=s.seed%971*.097;r1(e,t,o,n,s);const r=on(e,t,Math.ceil(o*.394),n,-.19,2.47);r.name="可刮取的白椰肉",on(e,t,Math.ceil(o*.606),n,2.28,B-2.47).name="贴壳椰肉";const a=H(e,0,110.27,-20),c=To(a,t,o,a1,2,(i,[u,l])=>{const d=be(l*M(i)*.164,l*S(i)*.147,n),f=D(.077+.306*d+.381*qe((l-18.26)/3.7)+.38*(1-qe((l-5.8)/1.6))),p=Be(16774105).lerp(Be(11893816),f);return{y:u+.261*d,r:l+.36*d,c:p}});return c.position.z=20,c.name="环切椰盖",{crescent:r,lid:a}}function i1(e,s,t,o){let n;const r=({uv:m,color:h},g,b)=>{m.buf[g*2+1]=-1;const y=be(b.x*.207,b.y*.124,o*.081),v=D((mt(b.x)-33)*.086+.28*y),x=Be(16576985).lerp(Be(14265975),v);h.buf[3*g]=x.r,h.buf[3*g+1]=x.g,h.buf[3*g+2]=x.b};r.hollow=!0;const a=()=>{};a.hollow=!0;const i=lt(e,m=>{if(m.userData.fx)return!1;for(let h=m;h&&h!==e;h=h.parent)if(!h.visible)return!1;return!0},o,m=>m.parent.name==="液体"?!1:m.name==="椰青 · 六面削肩"||m.name==="环切椰盖"?r:(m.name==="纸吸管"&&(n=m.parent.parent.position.clone()),a)),u=Ue(t)*1e3;if(!t.ml||mt(o)>=40)return{...i,level:u};const l=Be(16775908),d=Be(13883054),f=n&&mt(o-n.z)<4.14,p=f?Math.sqrt(4.14**2-(o-n.z)**2):0;for(const m of[-1,1]){const h=[],g=$(13,42,(b,y)=>{const v=O(17,u,y),x=he(t,v),w=Math.sqrt(jt(0,x*x-o*o)),q=f?No(w,jt(0,p+n.x*m)):0,z=m*O(q,w,b),k=D(.529-.268*y+.347*b+.079*M(.13*v+.73*b)),C=l.clone().lerp(d,k);return h.push(C.r,C.g,C.b),[z,v,o+.004]},m<0);g.setAttribute("color",new fe(h,3)),U(s,g,X(16777215,.419,0,{vertexColors:!0,side:ne})).name="椰水切面"}return{...i,level:u}}const so=new Map;function ro(e,s,t,o){e.save(),e.translate(s,t),e.rotate(-.34),e.fillStyle="#ffd3b3",e.beginPath(),e.arc(0,0,o,0,B),e.fill(),e.fillStyle="#fff1d5",e.beginPath(),e.arc(0,0,o*.94,0,B),e.fill();for(let n=0;n<10;n++){const r=B*n/10;e.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],e.beginPath(),e.moveTo(S(r)*o*.12,M(r)*o*.12),e.arc(0,0,o*.855,r+.04,r+B*.1-.04),e.closePath(),e.fill(),e.strokeStyle="#f7a17e",e.lineWidth=1.2;for(let a=0;a<7;a++){const c=r+.08+a*.062,i=a%3*.15;e.beginPath(),e.moveTo(S(c)*o*(.19+i),M(c)*o*(.19+i)),e.lineTo(S(c)*o*(.8-i*.4),M(c)*o*(.8-i*.4)),e.stroke()}}e.restore()}function ao(e,s,t,o,n){const r=e.createRadialGradient(s-.3*o,t-.4*o,1,s,t,o);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),e.fillStyle=r,e.beginPath(),e.arc(s,t,o,0,B),e.fill(),e.fillStyle="#3f344f",e.beginPath();for(let a=0;a<10;a++){const c=a*B/10+n,i=(a%2?.18:.35)*o;e.lineTo(s+.1*o+i*S(c),t-.38*o+i*M(c))}e.closePath(),e.fill()}function l1(e){const s=document.createElement("canvas"),t=s.width=e===108?512:1536,o=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[e],[a,c,i,u,l,d]=r,f=ie(537);n.fillStyle=a,n.fillRect(0,0,t,o);const p=t/2;if(e===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(t,510),n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill();for(let m=0;m<11;m++){const h=m*160-65;n.fillStyle=m%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,o),n.lineTo(h+64,428+m%3*50),n.lineTo(h+160,o),n.closePath(),n.fill()}ro(n,p,450,121),ro(n,p-318,297,74),ro(n,p+340,495,90),n.strokeStyle="#ffdbb0";for(let m=0;m<52;m++){const h=f()*t,g=90+f()*580;Math.abs(h-p)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,g,2+f()**2*8,0,B),n.stroke())}}else if(e===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let m=0;m<=t;m+=8)n.lineTo(m,432+38*M(m*.014));n.lineTo(t,o),n.lineTo(0,o),n.closePath(),n.fill(),ao(n,p-62,459,79,.43),ao(n,p+54,411,70,.91),ao(n,p+40,501,74,1.17)}else if(e===100)for(let m=0;m<9;m++)n.save(),n.translate(p,454),n.rotate(m*B/9+.21),n.fillStyle=m%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let m=0;m<16;m++){n.beginPath();for(let h=0;h<=t;h+=4)n.lineTo(h,352+m*13+22*M(h*.011+m*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=c,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",p,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(u,p,200),n.font="bold 23px sans-serif",n.fillText(l,p,251),n.fillStyle=i,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",p,655),n.font="21px serif",n.fillText(d+" mL",p,703),e!==108){n.textAlign="left",n.fillStyle=c,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=c;for(let m=160;m<360;m+=17)n.fillRect(60,m,128+104*f(),2.6);for(let m=65;m<280;m+=5+5*f())n.fillRect(m,474,1.5+f()*3.6,92)}return s}function Wo(e,s=.39,t=0){if(!so.has(e)){const o={100:14135431,101:15893877,107:15391727,108:6833202}[e];let n;typeof document<"u"&&(n=We(new Gn(l1(e))),n.colorSpace=On,n.anisotropy=4),so.set(e,We(X(n?16777215:o,s,t,n?{map:n}:{})))}return so.get(e)}function An(e,s,t,o,n,r,a=B){const c=De([[t,n],[o,n]],r,-a*.5,a);return U(e,c,Wo(s,.48))}function _n(e,s,t,o=2){const n=[16,34,62][o],r=X(14867406,.26,.74,{side:ne}),a=H(e,0,s,0),c=ge(a,r,12.2,.37,10.4,t+4,.2,0,.18);c.userData.handle="peel";const i=o===2?12:5,u=U(a,$(n,i,()=>[0,0,0],!0),r);u.userData.handle="peel";const l=u.geometry.getAttribute("position"),d=H(a);pe(d,Z(15785938,.27),o?11:5,p=>[S(p*2.12)*5,-.76,M(p*2.19)*3,1.2,.51,.97],6);let f=-1;return(p,m=!0)=>{if(c.visible=m,p===f)return;f=p;const h=t-p*t*2;for(let g=0;g<=n;g++){const b=(g/n-.5)*T,y=t*M(b),v=Math.max(0,y-h),x=Math.min(T*.91,v/4.1),w=Math.max(0,v-T*.91*4.1),q=Math.min(h,y)+4.1*M(x)-w*.79,z=4.1*(1-S(x))+w*.63;for(let k=0;k<=i;k++){const C=S(b)*t*(k/i*2-1);l.setXYZ(k*(n+1)+g,q,z+.12*S(1.91*C+.77*y),C)}g===n&&(c.position.set(q+5.12*S(x),z+5.12*M(x),0),c.rotation.z=x,d.position.set(q-t*.76,z*.62,0),d.rotation.z=.79*x,d.visible=p>.38)}l.needsUpdate=!0,u.geometry.computeVertexNormals(),u.geometry.computeBoundingSphere()}}function Rn(e,s=2){const t=H(e),o=[14,35,72][s],n=X(11641034,.35,0,{side:ne});if(Me(t,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],o),s){const r=[],a=s===2?62:32;for(let c=0;c<a;c++){const i=B*c/a;r.push(new Mo(.78,10,.51).translate(0,7.11,21.95).rotateY(i))}de(t,Z(12760538,.37),r),le(t,Z(13747935,.33),17.74,.28,15.47,o),le(t,Z(16776438,.4),7.04,.56,15.58,o),ge(t,16777198,7.92,.27,.78,0,15.61,0,.09)}return t.userData.handle="cap",t}function f1(e,s,t){Lo(e,s,t);const o=[18,36,61][t],n=X(16315886,.41,0,{transparent:!0,opacity:.76,side:ne});Me(e,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],o,0,0,0,11),An(e,107,22.45,80.16,31.06,o),le(e,Z(12629458,.39),21.16,1.59,113.51,o),le(e,Z(15921133,.4),20.54,1.06,111.18,o);const r=H(e);if(t>0){const p=[];for(let h=0;h<=54;h++){const g=B*h/18;p.push([20.15*M(g),117.76+h*.157,20.15*S(g)])}Ce(e,Z(15261144,.41),p,.64,54,5);const m=ie(s.seed+1537);pe(r,re(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=m()*B,g=m()*20+6;return[M(h)*g,11.63+m()*6.57,S(h)*g,1+m()*2.45,1.61,1.9]},6,0)}const a=H(e),c=re(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:ne}});function i(p,m){return U(a,$(t===2?48:18,8,(h,g)=>{const b=p+h*m,y=.72*M(17*b)+.69*S(25*b)+2.58*Math.max(0,M(8*b))**6,v=91.71+2.23*S(b*3.25)+1.64*D(y),x=O(78.11-y,v,g),w=he(s,x)-.31-.19*M(23*b+g*7);return[w*M(b),x,w*S(b)]}),c,0,0,0,6)}i(.77,B-1.54);const u=i(-.77,1.54),l=wt(e,s,t,()=>31,13.09,86,62);let d,f;return s.step===0&&(d=Rn(e,t)),s.step<2&&(f=_n(e,130.52,19.53,t)),p=>{if(d){const m=p.step>0?1:p.progress;d.position.y=115.87+11.78*m+24.71*D((m-.73)*3.71),d.rotation.y=m*B*2.76,d.rotation.z=.42*D((m-.78)*4.54),d.visible=m<.999}l&&(l.visible=p.ml>0),a.visible=p.ml<198||p.removed?.includes(0),u.visible=!p.finishStep,r.visible=(p.finishStep||0)<2,r.position.y=p.ml<=.005?-3.69:0,f&&f(p.step===1?p.progress:0,p.step===1||p.progress>.76)}}function u1(e,s,t=2){Lo(e,s,t);const o=[15,34,61][t],n=Z(12040372,.18,.86);An(e,100,22.17,101.71,31.59,o);const r=[];for(const f of[-1,1])r.push(Re([[12.93*f,166.68,-.2],[14.43*f,170.3,-4.8],[13.4*f,178.36,-12.8],[11.7*f,185,-14.4]],.94,14,5));if(de(e,n,r),le(e,n,13.49,.98,168.42,o),le(e,ae("rim"),13.82,1.76,183.87,o,0,0,12),le(e,ae("heavy"),13.96,1.39,158.7,o,0,0,12),t){const f=[];for(let p=0;p<31;p++){const m=p*B/31;f.push(Re([[31.4*M(m),106.33,31.4*S(m)],[31.61*M(m),116.4,31.61*S(m)],[29.2*M(m),128.1,29.2*S(m)]],.92,9,4))}de(e,ae("heavy"),f,12),wt(e,s,t,p=>he(s,p)+1.88,9.42,148,98)}const a=H(e,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",Ce(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,t?31:15,6);const i=H(e,0,184.4,-14.4),u=[];for(const f of[-1,1])u.push(He(e,n,.95,1,11.7*f,184.21,-14.4,8));const l=H(i,0,3.94,14.4);l.userData.handle="cork";for(const f of[-1,1])Ce(l,n,[[11.7*f,-3.4,-14.4],[13.56*f,7.61,-8.14],[13.37*f,7.69,1.11]],.96,7,5);const d=re(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return Me(l,d,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],o),le(l,Z(11874080,.42),12.82,1.82,2.81,o),He(l,n,1.02,30,0,7.52,1.11,8).rotation.z=T/2,He(l,Z(9254976,.36),8.3,.23,0,10.63,0,o),t&&le(l,Z(15582346,.32,.16),5.82,.37,10.9,o),f=>{const p=D(f.step+f.progress),m=D(f.step-1+f.progress);a.rotation.x=-p*1.27;const h=D(m/.25)*(1-D((m-.39)/.54));i.position.y=184.4+p*.96+10.26*h,i.rotation.x=-2.79*D((m-.23)*1.39);for(const g of u)g.position.y=(184.4+i.position.y)*.5,g.scale.y=i.position.y-184.4+1.18}}function Bn(e,s,t){const o=s===108,n=H(e);n.userData.handle="straw";const r=Z(o?16182234:16773839,.51),a=o?t?14:8:[10,18,28][t],c=H(n),i=o?2.52:4.14,u=o?82.1:136.8,l=[[0,i],[u,i],[u+.26,i-.44],[u-.07,i-.56],[u-4.6,i-.56]];o||l.push([0,i-.56],[0,i]),Me(c,r,l,a).name="纸吸管";const d=H(n,0,o?11.4:u-1.25,0),f=o?77.5:26.75,p=o?1.99:4.19,m=[[0,p],[f,p],[f+.23,p-.46],[f,p-.57],[f-5.3,p-.57]];if(o||m.push([0,p-.57],[0,p]),Me(d,r,m,a),He(d,Z(6634533,.71),p-.58,.21,0,f-4.7,0,10),t){const b=[];for(let y=0;y<8;y++)b.push(new wo(p+.08,.22,4,o?a:Math.min(a,18)).rotateX(-T/2).translate(0,f-18+y*.91,0));de(d,Z(14733494,.42),b)}const h=H(n),g=o?ae("heavy"):X(14998203,.56);ge(h,g,o?9.26:13.7,o?94.64:162.6,o?5.7:8.51,0,o?43.2:80.4,0,1.6,13);for(const b of[-1,o?88.45:159.12])ge(h,16378321,o?9.45:14.86,3.58,1.81,0,b,0,.42);return{origin:n,inner:d,sleeve:h}}function p1(e,s,t=2){const o=[12,24,48][t],{lid:n,crescent:r}=c1(e,s,t);let a;if(s.step===0){a=H(n,0,6.44,20),a.userData.handle="tab",He(a,Z(14136945,.35),6.04,5.82,0,-2.42,0,o);const l=le(a,Z(7511878,.33),6.08,.99,1.02,o,4.77);l.rotation.z=.21}const c=Bn(e,102,t),{origin:i,sleeve:u}=c;return l=>{const d=l.step+l.progress,f=l.lidLift??(l.finishStep?1:0);r.visible=(l.finishStep||0)<2,a&&(a.position.y=6.44+28*D(d),a.rotation.z=.93*D(d)),n.rotation.x=-1.87*D((f-.39)*1.68),u.visible=d<2;const p=D((d-1.71)/.29),m=Zn.smoothstep(d,1,1.71),h=D(d-2),g=D((f-.44)*3.4),b=111*D(f/.42)-127.537*D((f-.76)/.24),y=1-p*p*(3-2*p),v=56.65*y+69.49*g,x=O(1.02061,.878,g),w=3.08+174.92*m-160.61*h+b;i.position.set(M(x)*v,w,S(x)*v),i.rotation.set(-.197*g,x,0,"YXZ"),u.position.set(0,3.08+2.4*(1-y)-w,56.65*(1-y)),u.rotation.x=.31*(1-y),u.scale.z=1-.74*(1-y)}}function m1(e,s,t=2){const o=H(e),n=re(14730143,{rough:.58,grain:.29,dots:.1}),r=re(6832945,{rough:.55,grain:.31,scale:1.32}),c=[U(o,new Mo(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const g=U(o,new dn(62.17,101.01,8,14),Wo(108,.58),0,51.97,h*21.36);h<0&&(g.rotation.y=T),c.push(g);const b=U(o,$(1,1,(y,v)=>[(y-.5)*63.7,102.41+16.89*v,h*(1-v)*21.29]),h===1?n:r);b.material.side=ne,U(o,$(3,2,(y,v)=>[h*(31.87-8.23*M(y*T)*M(v*T)),102.39+v*16.87,(y-.5)*42.59*(1-v)]),n),Ce(o,Z(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}ge(o,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)ge(o,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const i=H(o,-11.88,111.13,10.56);i.rotation.x=.683,le(i,Z(8475443,.3),4.12,.63,.21,18);const u=He(i,X(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:l,sleeve:d,inner:f}=Bn(o,108,t),p=c.map(h=>h.geometry.attributes.position.clone());let m=-1;return h=>{const g=h.step+h.progress,b=D(g),y=D(g-1),v=D(g-2),x=h.crushed?D(+h.crushed):0;if(d.visible=g<1,d.position.set(8.6*b,-35*b,0),d.rotation.z=b*.23,f.position.y=11.02+64.76*y,l.position.set(O(25.51,-11.88,b),5.71+119.27*b-118.96*v,O(24.3,10.56,b)),l.rotation.z=.01+.41*M(T*b),u.rotation.x=.41*v,x!==m){m=x;for(let w=0;w<c.length;w++){const q=c[w].geometry.attributes.position,z=p[w];for(let k=0;k<z.count;k++){const C=z.getX(k),P=z.getY(k),F=z.getZ(k),V=D(1-Math.abs(P)*.0194),A=V*V*(3-2*V),j=1-.33*A*x,R=(1.12*M(P*.28)+.91*M(2.27*P+C*.13))*A*x;q.setXYZ(k,C*(1+.092*A*x),P+R,w?(j-1)*21.16+R:F*j+Math.sign(F)*R)}q.needsUpdate=!0,c[w].geometry.computeVertexNormals()}}o.scale.set(1+.06*x,1-.23*x,1-.86*x)}}function d1(e,s){const{root:t,base:o}=Je("饮品拆封残件"),n=Z(12030032,.29,.48);if(e===100)le(o,n,13.73,.86,.88,21),ge(o,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(e===102&&s===0)He(o,13874036,6.14,5.72,0,2.97,0,19),le(o,7511878,6.08,.95,6.51,18,4.77);else if(e===107&&s===0)Rn(o,2);else if(e===107)_n(o,1.81,18,2)(.71);else if(e===108||e===102){const r=e===108?91:151;ge(o,e===108?ae("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])ge(o,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return t}const co=new Map;function h1(e){return co.has(e)||co.set(e,We(X(16777215,e?.28:.39,e?.71:0,{side:ne,vertexColors:!0}))),co.get(e)}function g1(e,s,t,o){if(s.length<2)return;const n=new Se().copy(e.matrixWorld).invert(),r=new Se,a=new Co,c=[],i=[],u=[],l=[],d=new ce,f=new Y;for(const h of s){const g=h.geometry,b=g.attributes,y=c.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let v=0;v<b.position.count;v++)d.fromBufferAttribute(b.position,v).applyMatrix4(r),c.push(d.x,d.y,d.z),d.fromBufferAttribute(b.normal,v).applyNormalMatrix(a),i.push(d.x,d.y,d.z),t.vertexColors&&(b.color?f.fromBufferAttribute(b.color,v):f.set(16777215),f.multiply(h.material.color),u.push(f.r,f.g,f.b));if(g.index)for(const v of g.index.array)l.push(v+y);else for(let v=0;v<b.position.count;v++)l.push(y+v);h.removeFromParent()}const p=new gt;p.setAttribute("position",new fe(c,3)),p.setAttribute("normal",new fe(i,3)),u.length&&p.setAttribute("color",new fe(u,3)),p.setIndex(l);const m=U(e,p,t);o!=null&&(m.userData.part=o)}function x1(e,s,t){if(!s.owner?.startsWith("stock:")||t>1||t===1&&+s.id!=79||+s.id==73||+s.id==104)return e;const o=e.children[0],n=new Map;e.updateWorldMatrix(!0,!0);function r(a,c){if(a.visible){if(c=a.userData.part??c,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const i=h1(a.material.metalness>.52),u=i.id+":"+c;n.has(u)||n.set(u,{part:c,m:i,list:[]}),n.get(u).list.push(a)}for(const i of a.children)r(i,c)}}r(o);for(const{list:a,m:c,part:i}of n.values())g1(o,a,c,i);return delete e.userData.setProgress,delete e.userData.update,e}const vo={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function v1(e){const s=e.dipRemoved??e.removed,t=vo[e.id].filter((c,i)=>!s.includes(i)),o=Math.min(...t.map(c=>c[0])),n=Math.max(...t.map(c=>c[1])),r=D((n-o)*.296,7.51,28.22),a=e.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-o)-r}}function nn(e,s,t=!1){const o=X(16777215,t?.28:.13,.018,{vertexColors:!0,side:ne,envMapIntensity:1.42,transparent:!t,opacity:t?1:e===1?.46:.61});return t||(o.depthWrite=!0),o.customProgramCacheKey=()=>"isle38-glaze-"+(t?"piece":"coating"),o.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),t||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},o}const ut=()=>({p:new ce,n:new ce,d:0});function kt(e,s,t){const o=e.d/(e.d-s.d);return t.p.lerpVectors(e.p,s.p,o),t.n.lerpVectors(e.n,s.n,o).normalize(),t.d=0,t}function b1(e,s,t,o,n,r,a,c){const i=[],u=[],l=[],d=[],f=ie(o.seed+t*8843),p=o.sauce===1,m=new Y(p?14387752:5379334),h=new Y(p?16763990:11749910),g=new Y,b=new Se().copy(e.matrixWorld).invert(),y=new Se,v=new Co,x=ut(),w=ut(),q=ut(),z=ut(),k=ut(),C=new ce,P=new ce,F=new ce,V=o.seed%67*.24;function A(L){const{p:_,n:N,d:G}=L,K=D(G*.162),J=.05+K*(.15+.043*S(.51*_.z+.29*_.y));i.push(_.x+N.x*J,_.y+N.y*J,_.z+N.z*J),u.push(N.x,N.y,N.z),g.copy(m).lerp(h,.56-.39*K+.12*M(.51*_.z+.33*_.x)).multiplyScalar(.79+f()*.35),l.push(g.r,g.g,g.b)}function j(L,_,N){if(L.n.y+_.n.y+N.n.y<-.93||(A(L),A(_),A(N),n===0||L.n.y+_.n.y+N.n.y<1.29))return;const G=.5*F.crossVectors(C.subVectors(_.p,L.p),P.subVectors(N.p,L.p)).length(),K=Math.floor(G*(p?.066:.019)*(n===2?1:.44)+f());for(let J=0;J<K;J++){const se=Math.sqrt(f()),ee=f(),ue=(1-se)*L.p.x+se*(1-ee)*_.p.x+se*ee*N.p.x,ye=(1-se)*L.p.y+se*(1-ee)*_.p.y+se*ee*N.p.y,me=(1-se)*L.p.z+se*(1-ee)*_.p.z+se*ee*N.p.z;d.push([ue,ye+.32,me])}}function R(L,_,N){j(L,kt(L,_,z),kt(L,N,k))}function W(L,_,N){const G=kt(_,N,z),K=kt(L,N,k);j(L,_,G),j(L,G,K)}if(s.traverseVisible(L=>{if(!L.isMesh||L.isInstancedMesh||L.material.transparent||L.material.metalness>.68)return;const _=L.geometry,N=_.attributes.position,G=_.attributes.normal,K=_.index?.array;if(!G)return;y.multiplyMatrices(b,L.matrixWorld),v.getNormalMatrix(y);function J(ee,ue){const ye=K?K[ue]:ue,me=ee.p.fromBufferAttribute(N,ye).applyMatrix4(y);ee.d=c*me.x-a+.22*(me.y-10)+1.65*M(.49*me.z+V)+1.47*S(.144*me.y+.31*me.z)+.52*M(.81*me.z+.54*me.y),ee.n.fromBufferAttribute(G,ye).applyNormalMatrix(v)}const se=Math.min(K?.length||N.count,_.drawRange.count);for(let ee=0;ee<se;ee+=3)switch(J(x,ee),J(w,ee+1),J(q,ee+2),(x.d>0?1:0)+(w.d>0?2:0)+(q.d>0?4:0)){case 1:R(x,w,q);break;case 2:R(w,q,x);break;case 4:R(q,x,w);break;case 3:W(x,w,q);break;case 5:W(q,x,w);break;case 6:W(w,q,x);break;case 7:j(x,w,q);break}}),!i.length)return;const I=H(e);I.name=p?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const E=new gt;if(E.setAttribute("position",new fe(i,3)),E.setAttribute("normal",new fe(u,3)),E.setAttribute("color",new fe(l,3)),U(I,E,nn(o.sauce,r),0,0,0,3),d.length){const L=p?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];pe(I,nn(o.sauce,r,!0),d.length,_=>{const N=(p?.68:.46)*(.66+f());return[...d[_],N,N*.78,N*(1.12+f()),.36*f(),T*f(),.55*f(),L[_%L.length]]},n===2?6:5,4)}I.matrix.multiplyMatrices(new Se().copy(s.matrixWorld).invert(),e.matrixWorld),I.matrixAutoUpdate=!1,s.add(I)}function y1(e,s,t){if(!s.sauce||!vo[s.id]||s.removed.length>=vo[s.id].length)return e;const o=e.children[0],{edge:n,side:r}=v1(s),a={value:0};e.updateWorldMatrix(!0,!0);const c=[];o.traverseVisible(i=>{i.userData.part!=null&&c.push(i)});for(const i of c)b1(o,i,i.userData.part,s,t,a,n,r);if(+s.id==73){const i=e.userData.update,u=e.userData.lift;e.userData.lift=l=>{u?.(l),a.value=l*10.65*(.0177/.95)**2},e.userData.update=(l,d)=>{i(l,d),a.value=(+l.held||0)*10.65*(.0177/.95)**2},e.userData.update(s,0)}return e}function io(e,s,t,o,n,r,a,c,i=.19){const u=new $n(t,{depth:o,bevelEnabled:c>0,bevelThickness:i,bevelSize:i,bevelSegments:1,curveSegments:c===2?24:10});return u.rotateX(-T/2),U(e,u,s,n,r,a)}function lo(e,s,t,o){const n=new Kn;return n.absellipse(e,s,t,o,0,B,!0),n}function w1(e,s){const t=Z(13224905,.23,.81),o=Z(6842723,.29,.64),n=Z(9145480,.31,.74),r=[20,36,72][s];Me(e,t,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),le(e,o,24.68,.52,118.77,r);const a=new Yt;a.absarc(0,0,22.67,0,B,!1),a.holes.push(lo(-13.2,0,7.77,9.68)),io(e,t,a,.43,0,119.05,0,s);const c=H(e,-5.66,119.52,0);c.name="压舌";const i=new Yt;i.absellipse(-7.6,0,7.13,9.07,0,B,!1),io(c,n,i,.33,0,-.47,0,s,.16),Te(c,t,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const u=Te(e,X(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),l=pe(e,X(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,m=>{const h=B*m/17,g=m%2?6.17:5.8;return[-13.23+S(h)*g,118.94+.98*M(h),M(h)*g*1.16,.72,.68,.75]},5,11);le(e,o,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const f=H(e,-.71,120.96,0);f.name="拉环",f.userData.handle="tab";const p=new Yt;if(p.moveTo(-7.25,-3.14),p.quadraticCurveTo(-8,-.04,-7.25,3.14),p.quadraticCurveTo(-4.3,6.2,.68,5.91),p.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),p.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),p.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),p.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),p.holes.push(lo(11.77,0,5.05,4.74)),p.holes.push(lo(0,0,3.29,3.72)),io(f,t,p,.73,0,-.34,0,s,.27),He(e,o,2.12,1.71,-.71,120.56,0,12),Te(e,t,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){le(f,n,5.77,.44,.49,r,11.77),le(f,t,5.33,.35,.68,r,11.77);for(const m of[1,-1])Ce(e,n,[[1.3,119.87,9.66*m],[8.8,119.88,12.21*m],[14.38,119.86,9.42*m]],.43,11,4)}return m=>{const h=m.step>0?1:D(m.progress||0);u.visible=h>.23,l.visible=h>.49&&m.ml>282,c.rotation.z=D((h-.18)/.58)*1.18,f.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function M1(e,s,t){const o=[19,36,72][t],n=Z(13224905,.24,.84),r=H(e);Me(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],o);const a=t===2?18:t?8:2,c=Array.from({length:a+1},(b,y)=>[13+90*y/a,31.19]),i=De([[9.28,31.03],...c,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],o,-T),u=i.getAttribute("position"),l=i.getAttribute("uv");for(let b=0;b<u.count;b++)l.setY(b,(u.getY(b)-9.3)/108.48);U(r,i,Wo(101,.29,.32));const d=De([[117.95,26.24],[111.5,27.87],[105,30.21],...c.map(([b])=>[b,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],o,-T);U(r,d,Z(6381145,.38,.69));const f=w1(r,t),p=[i,d],m=p.map(b=>b.attributes.position.clone());let h=0;const g=wt(r,s,t,()=>31.2,16,102,104);return b=>{f(b),g&&(g.visible=!b.crushed);const y=b.crushed?D(+b.crushed):0;if(y!==h){for(let v=0;v<p.length;v++){const x=p[v],w=x.attributes.position,q=m[v];for(let z=0;z<q.count;z++){const k=q.getX(z),C=q.getY(z),P=q.getZ(z),F=Math.atan2(P,k),V=D((C-13)/90),A=Math.sqrt(Math.max(0,M(T*V)))*y,j=M(10*T*V+.86*M(3*F))*.15,R=1+A*(j-.12+.242*S(3*F+V*T)+.097*M(9*F+.42*V));w.setXYZ(z,k*R+3.5*A,C+A*(5.1*M(6*F+3*V)+2.9*S(2*F+6*V)),P*R-2.84*A)}w.needsUpdate=!0,x.computeVertexNormals(),x.computeBoundingSphere()}h=y}r.scale.set(1+.08*y,1-.74*y,1+.06*y)}}const sn=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,q1=`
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
`,z1=`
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
`;function k1(e){const s=X(15072252,.089,.02,{transparent:!0}),t=new ve,o=new ve,n=new ce(.501,.482,.486).multiplyScalar(e);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:t},r.uniforms.uBath={value:o},r.uniforms.uIceNoise={value:Qe()},r.uniforms.uIceSize={value:n},r.vertexShader=sn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=sn+r.fragmentShader.replace("void main() {",q1+`
void main() {`).replace("#include <opaque_fragment>",z1)},{material:s,plane:t,tint:o,side:e}}function S1(){const e=X(14081112,.211,0,{side:ne,envMapIntensity:1.17});return e.customProgramCacheKey=()=>"isle38-lime-cells",e.onBeforeCompile=s=>{s.uniforms.uPulpField={value:Qe()},s.vertexShader=`varying vec3 vPulp;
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
      `)},e}function C1(e,s,t=2){const o=H(e);o.name="青柠薄轮";const n=ie(s.seed+491),r=[16,32,56][t],a=De([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);Bt(a,(i,u,l)=>{const d=Math.atan2(i,l),f=1+.008*M(9*d)+.006*S(18*d+u*.76);return[i*f,u+.081*M(7*d+u),l*f]}),U(o,a,re(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),He(o,Z(15726252,.38),21.21,5.52,0,0,0,r);const c=[];for(let i=0;i<2;i++){const u=i===0?1:-1;for(let l=0;l<9;l++){const d=l*B/9+.018,f=B/9-.043;c.push($(t===2?7:3,t===2?6:3,(p,m)=>{const h=d+p*f,g=2.1+(17.8+.8*M(h*6)+.48*S(h*19))*m,b=.12+.62*M(p*T)*M(m*T);return[M(h)*g,(2.72+b)*u,S(h)*g]},i===0))}}if(de(o,S1(),c),t===2){const i=[];for(let u=0;u<9;u++){const l=u*B/9;i.push(Re([[1.17*M(l),3.21,1.17*S(l)],[8.44*M(l+.022),3.16,8.44*S(l+.022)],[13.75*M(l-.017),3.27,13.75*S(l-.017)],[20.93*M(l+.016),2.85,20.93*S(l+.016)]],.195,8,4))}de(o,Z(15789723,.27),i)}if(t>0){const i=t===2?152:42;pe(o,X(16777215,.245,0,{vertexColors:!0}),i,u=>{const l=u%9,d=B*(l+.1+n()*.8)/9,f=4.2+n()*14,p=[16120218,15265125,16772721,13160772,16446613][u%5],m=u%4===0?-1:1;return[f*M(d),m*(3.09+.27*n()),f*S(d),.19+n()*.21,.25,.84+n()*1.14,0,d,0,p]},5),pe(o,Z(16774863,.37),4,u=>{const l=B*(u*2.31+.5)/9;return[M(l)*6.3,3.36,S(l)*6.3,.67,.29,1.55,0,l]},7),pe(o,Z(11650867,.41),t===2?78:28,u=>{const l=B*n(),d=22.71*(1+.008*M(9*l));return[d*M(l),n()*3.8-1.92,d*S(l),.23,.24,.22]},5)}return o}function D1(e,s,t){const o=H(e);o.name="冰块";const n=ie(s),r=23.2+1.3*n(),a=new fn(r,r*.96,r*.97,t===2?2:1,2.24);Bt(a,(i,u,l)=>{const d=Math.max(0,(i+u+l-r*.94)/3);return[i-d+.19*M(.34*u+.53*l),u-d+.21*M(.42*i+.36*l),l-d+.18*S(.49*u+.27*i)]});const c=k1(r);if(o.contact=c,U(o,a,c.material,0,0,0,8.24),U(o,a,ae("back",!0),0,0,0,2),t){pe(o,ae("bubble"),t===2?17:7,u=>{const l=n()*16-8,d=.17+n()*.45;return[n()*7-3.5,l,n()*7-3.5,d,2*d+n()*.9,d,.17,1.4*n(),.24]},5,4);const i=$(7,3,(u,l)=>[u*15.28-7.14,(l-.5)*(1-u)*9.31+3.72*u+n()*1.42,4.14*S(u*3+l*.74)]);U(o,i,X(16777215,.27,.06,{transparent:!0,opacity:.14,side:ne}),0,0,0,3),de(o,ae("rim"),[Re([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),Re([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(t>0){const i=X(13099756,.167,.066,{transparent:!0,opacity:.183});de(o,i,[Re([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),Re([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),Re([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return o}function F1(e){const s=e.node.quaternion;e.axes[0].set(1,0,0).applyQuaternion(s),e.axes[1].set(0,1,0).applyQuaternion(s),e.axes[2].set(0,0,1).applyQuaternion(s)}function bo(e,s){const t=e.axes,o=e.half;return Math.abs(t[0].dot(s))*o[0]+Math.abs(t[1].dot(s))*o[1]+Math.abs(t[2].dot(s))*o[2]+2.21}function P1(e,s,t){const o=e.node.position,n=s.node.position;if(t.subVectors(n,o),t.lengthSq()>1640)return;let r=1/0,a,c;for(let u=0;u<6;u++){const l=u<3?e.axes[u]:s.axes[u-3],d=t.dot(l),f=bo(e,l)+bo(s,l)-Math.abs(d);if(f<=0)return;f<r&&(r=f,a=l,c=d>0?1:-1)}const i=.505*r*c;o.addScaledVector(a,-i),n.addScaledVector(a,i)}function V1(e,s,t,o,n){const r=e.node.position,a=e.axes,c=e.half;for(let i=0;i<8;i++){n.copy(r);for(let d=0;d<3;d++)n.addScaledVector(a[d],(i>>d&1?1:-1)*c[d]);if(n.y>o+3&&e.falling)continue;const u=he(s,n.y)-2.48,l=Math.hypot(n.x,n.z);l>u&&(r.x-=n.x*(1-u/l),r.z-=n.z*(1-u/l)),n.y<t+2.35&&(r.y+=t+2.35-n.y),n.y>o-2.31&&!e.falling&&(r.y-=n.y-o+2.31)}}function j1(e,s,t,o,n,r){const a=e.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let c=1/0;const i=r||n.y>0?1:-1;for(let u=0;u<9;u++){if(u<3?o.copy(e.axes[u]):u===3?o.copy(t):u<7?o.crossVectors(t,e.axes[u-4]):u===7?o.copy(n).addScaledVector(t,-n.dot(t)):o.set(0,1,0),o.lengthSq()<1e-6)continue;o.normalize();const l=o.dot(t),d=n.dot(o),p=3.34*Math.abs(l)+22.91*Math.sqrt(Math.max(0,1-l*l))+bo(e,o);if(Math.abs(d)>=p)return;Math.abs(o.y)>.003&&(c=Math.min(c,(p-Math.sign(o.y)*i*d)/Math.abs(o.y)))}a.y+=Math.min(7.3,c+.041)*i}function A1(e,s,t){const o=[];let n,r;const a=Ee(s).min,c=Ee(s).max,u=ie(s.seed+467)()*B,l=oe(),d=oe(),f=oe(),p=new Y;return(m,h=0)=>{const g=Math.min(3,m.ice||0);if(!o.length&&!n&&!m.lime&&!g)return;const b=r==null?0:Math.min(.09,Math.max(0,h-r)),y=r==null;r=h;const v=Ue(m)*1e3,x=M(m.tilt||0),w=S(m.tilt||0),q=m.pulse||0,z=m.swirl||0;if(m.lime&&!n&&(n=C1(e,m,t)),n){n.visible=!!m.lime;const F=!!m.limeSettled,V=D(v/Math.max(.27,w),a,c),A=D((V-a-(F?30:32))/(F?42:38)),j=A*A*(3-2*A),R=g&&!F?30.7:5.14,W=D(V-(g?38.74:7.2),a+5.32,c-13),I=1-D((m.dropLime||0)/.42),E=.049+(g?1.27:.43)*j;n.rotation.set(E+.017*M(h*1.5),.12+.036*M(h*.8),.05-.984*j+.11*z-.17*x),d.set(0,1,0).applyQuaternion(n.quaternion);const L=22.96*Math.sqrt(Math.max(0,1-d.y*d.y))+3.13*Math.abs(d.y),_=D(O(a+R,W,j),a+L+.19,c-L-.35);n.position.set(16.37*j+.34*M(h*1.1),O(c+28,_,I*I),.18+8.64*j);for(let N=0;N<32;N++){const G=(N>>1)*B/16;l.set(M(G)*22.83,(N%2?1:-1)*2.92,S(G)*22.83).applyQuaternion(n.quaternion).add(n.position);const K=Math.hypot(l.x,l.z),J=he(m,l.y)-.22;K>J&&(n.position.x-=l.x*(1-J/K),n.position.z-=l.z*(1-J/K))}}for(;o.length<g;){const F=o.length,V=D1(e,m.seed+3+F*113,t),A=V.contact.side*.5;o.push({node:V,axes:[oe(),oe(),oe()],half:[A-2.24,A*.96-2.24,A*.97-2.24],velocity:oe(),target:oe(),falling:!1})}const[k,C]=m.hit;p.set($e(m));const P=m.ml>0?1-(m.liquid[98]||0)/m.ml:0;for(let F=0;F<o.length;F++){const V=o[F],A=V.node;if(A.visible=F<g,F>=g)continue;const j=(n?.visible?[1.065,-1.065,T][F]:u+F*B/Math.max(g,2))+z*.37+.037*S(h*.98+F),R=g===1?7:Math.min(16.36,he(m,v)-14.47);let W=M(j)*R,I=S(j)*R;const E=(v-x*W-[8.34,8.67,9.49][F])/Math.max(.28,w),L=D(E+1.13*M(h*2.04+F*4)*q,a+12.3,c-12.4),_=D(1-Math.hypot(W-k*1e3,I-C*1e3)/31)*q;W+=(W-k*1e3)*_*.53,I+=(I-C*1e3)*_*.53;const N=1-D(((m.dropIce||0)-.056*(2-F))/.42);if(V.falling=N<1,V.target.set(W,O(c+21+F*5,L,N*N),I),y||V.falling)A.position.copy(V.target);else if(b>0){const G=Math.ceil(b/.016);for(let K=0;K<G;K++){const J=b/G;V.velocity.addScaledVector(l.subVectors(V.target,A.position),J*224),V.velocity.multiplyScalar(Math.exp(-J*14)),A.position.addScaledVector(V.velocity,J)}}A.rotation.set(.116*M(j)+.07*q,.17*S(2.13*j)+1.57*F+.08*z,.18*S(j)-.24*x+.073*M(2.16*j)),F1(V)}for(let F=0;F<8;F++){for(let V=0;V<g;V++){const A=o[V];for(let j=V+1;j<g;j++)P1(A,o[j],l);n?.visible&&j1(A,n,d,l,f,m.limeSettled&&!m.dropLime)}for(let V=0;V<g;V++)V1(o[V],m,a,c,l)}for(let F=0;F<g;F++){const V=o[F],A=V.node.position,j=V.node.contact,R=V.axes;l.set(x,w,0),j.plane.set(l.dot(R[0]),l.dot(R[1]),l.dot(R[2]),v-x*A.x-w*A.y),j.tint.set(p.r,p.g,p.b,.14+.46*D(P*1.48))}}}let Ne;function Ln(){if(Ne)return Ne;const e=128,s=new Uint8Array(e*e*4),t=ie(658134),o=c=>{const i=Float32Array.from({length:c*c},t),u=l=>l*l*(3-2*l);return(l,d)=>{const f=l*c/e,p=d*c/e,m=Math.floor(f),h=Math.floor(p),g=u(f-m),b=u(p-h),y=(m+1)%c,v=(h+1)%c;return(i[h*c+m]*(1-g)+i[h*c+y]*g)*(1-b)+(i[v*c+m]*(1-g)+i[v*c+y]*g)*b}},n=o(5),r=o(13),a=o(39);for(let c=0,i=0;c<e;c++)for(let u=0;u<e;u++)s[i++]=255*(.69*n(u,c)+.229*r(u,c)+.081*a(u,c)),s[i++]=255*(.58*r(c,u)+.31*a(c,u)+.11*t()),s[i++]=255*(.47*a(u,c)+.53*t()),s[i++]=t()<.056?124+131*t():0;return Ne=new zo(s,e,e),Ne.wrapS=Ne.wrapT=pn,Ne.minFilter=ko,Ne.magFilter=So,Ne.generateMipmaps=!0,Ne.userData.shared=!0,Ne.needsUpdate=!0,Ne}const _1=`
  uniform sampler2D cremaCells;
  float plume(vec2 p,float w,float depth,float cusp){
      float rise=sqrt(abs(p.x)+.0009)*cusp;
      return length(vec2(p.x,(p.y+rise)*depth))-w;
  }
  float stroke(float d,float border){
     return 1.-smoothstep(-border,border,d);
  }
`,R1=`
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
`,B1=`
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
`;function L1(e){e.uniforms.cremaCells={value:Ln()},e.fragmentShader=_1+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)}function I1(e,s,t,o){const n=lt(e,v=>{if(v.userData.fx)return!1;for(let x=v;x&&x!==e;x=x.parent)if(!x.visible)return!1;return!0},o,v=>{if(v.parent.name==="液体"||v.parent.name==="奶沫")return!1}),r=Ue(t)*1e3,a=he(t,r);if(Math.abs(o)>=a||!t.ml)return n;const c=v=>Math.sqrt(Math.max(0,he(t,v)**2-o*o)),i=D(1-t.reserve/44),u=.681+4.08*i,l=Ee(t).min,d=r-u,f=new Y(5776398),p=new Y(13077330),m=new Y(16772566),h=f.clone().lerp(p,.413*i),g=[],b=$(48,50,(v,x)=>{const w=l+(d-l)*Math.min(1,x*1.25),q=(2*v-1)*c(w),z=D((x-.8)*5),k=D(1-(q*q+o*o)/(a*a)),C=r+.247+1.46*k*(.32+.88*i),P=.111*Math.sin(q*.138)+.047*Math.sin(q*.41),F=h.clone().lerp(p,.25*x).lerp(m,D((z-.179+P)*1.56));return g.push(F.r,F.g,F.b),[q,w+(C-w)*z,o+.002]});b.setAttribute("color",new fe(g,3));const y=U(s,b,X(16777215,.487,0,{vertexColors:!0,side:ne}));return y.name="卡布奇诺 · 液体截面",{...n,level:r}}function rn(e,s,t,o,n){const r=S(o),a=M(o);if(a<1e-6)return T*e*e*D(n-s,0,t-s)*.001;const c=D((n-t*r)/a,-e,e),i=D((n-s*r)/a,-e,e),u=p=>e*e*Math.acos(-p/e)+p*Math.sqrt(Math.max(0,e*e-p*p)),l=p=>-2/3*Math.max(0,e*e-p*p)**1.5,d=u(c),f=(n/r-s)*(u(i)-d)-a/r*(l(i)-l(c));return .001*(d*(t-s)+f)}function N1(e,s,t,o,n,r){const a=s-1.88,c=4.19,i=T*a*a*(t-c)*.001,u=[],l=[];function d(z,k){const C=u.length/3;for(let P=0;P<=z;P++){const F=C+2*P;if(u.push(0,0,0,0,0,0),P===z)break;k?l.push(F,F+1,F+2,F+1,F+3,F+2):l.push(F,F+2,F+1,F+1,F+2,F+3)}return C}const f=d(r,!0),p=d(r/2,!0),m=d(r/2,!1),h=Xe(u,l);h.boundingSphere=new hn(new ce(0,t/2,0),s+t);const g=X(n,.223,0,{side:ne,envMapIntensity:1.25}),b=U(e,h,g,0,0,0,7);b.name="配方小壶液体",b.userData.top=m;const y=U(e,$(5,7,()=>[0,0,0]),g,0,0,0,8);y.name="配方小壶导流口",y.frustumCulled=!1;let v=-1,x=0;function w(z){if(v===z)return x;v=z;let k=0,C=T*.49991;for(let P=0;P<19;P++){const F=(k+C)/2,V=t*S(F)-a*M(F);rn(a,c,t,F,V)>z?k=F:C=F}return x=(k+C)/2,x}function q(z,k,C=0){if(b.visible=k>1e-4,y.visible=b.visible&&C>.005,!b.visible)return;const P=M(z),F=S(z);let V=t*F-a*P;if(z<1e-6)V=c+D(k/i)*(t-c);else if(!y.visible){let I=c*F-a*P,E=V;for(let L=0;L<19;L++){const _=(I+E)/2;rn(a,c,t,z,_)>k?E=_:I=_}V=(I+E)/2}const A=P<1e-6?1:D((V-c*F)/(P*a),-1,1),j=Math.acos(A),R=h.attributes.position;for(let I=0;I<=r;I++){const E=O(j,B-j,I/r),L=a*S(E),_=a*M(E),N=D((V-P*L)/F,c,t);R.setXYZ(f+2*I,L,c,_),R.setXYZ(f+2*I+1,L,N,_),!(I>r/2)&&(R.setXYZ(p+2*I,L,c,-_),R.setXYZ(p+2*I+1,L,c,_),R.setXYZ(m+2*I,L,N,-_),R.setXYZ(m+2*I+1,L,N,_))}if(R.needsUpdate=!0,h.computeVertexNormals(),!y.visible)return;const W=y.geometry.attributes.position;for(let I=0;I<=5;I++){const E=I/5,L=O(-a+.63,o-.46,E),_=t-.26+.48*M(E*T);for(let N=0;N<=7;N++){const G=B*N/7;W.setXYZ(N*6+I,L,_+C*S(G),C*M(G))}}W.needsUpdate=!0,y.geometry.computeVertexNormals()}return{angle:w,fill:q}}const In=We(X(16775925,.196));In.userData.finish="cup";function T1(e,s,t){const o=[18,42,88][t],n=In,r=Z(3234388,.225);r.userData.finish="porcelain";const a=Z(12355138,.24,.59),c=Q[s.id].profile;Me(e,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...c].reverse(),[7,0]],o),le(e,r,47.83,.72,59.79,o),le(e,a,47.88,.31,58.06,o),t&&(le(e,r,25.02,.54,1.76,o),le(e,r,11.37,.61,2.98,o),Ce(e,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const i=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],u=new xt(i.map(b=>new ce(...b))),l=[16,30,46][t],d=[8,12,20][t],f=$(l,d,(b,y)=>{const v=u.getPoint(b),x=u.getTangent(b),w=1.36*Math.abs(b*2-1)**7,q=B*y,z=4.33+w+.28*S(9*b);return[v.x+z*M(q)*x.y,v.y-z*M(q)*x.x,6.48*S(q)*(1+.18*w)]},!0),p=f.attributes.normal,m=new ce,h=new ce;for(let b=0;b<=l;b++){const y=b+d*(l+1);m.fromBufferAttribute(p,b).add(h.fromBufferAttribute(p,y)).normalize(),p.setXYZ(b,m.x,m.y,m.z),p.setXYZ(y,m.x,m.y,m.z)}const g=Array.from(f.index.array);for(let b=1;b<d-1;b++){const y=b*(l+1),v=(b+1)*(l+1);g.push(0,v,y,l,l+y,l+v)}f.setIndex(g),U(e,f,n)}function W1(e,s,t){const o=[16,36,72][t],n=Q[s.id].profile;Nt(e,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,c])=>[a,c+1.88])],o,t);const r=De([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],o);U(e,r,ae("wall"),0,0,0,12),t&&(U(e,r,ae("back",!0),0,0,0,1),le(e,ae("heavy"),31.57,.96,1.38,o,0,0,3),wt(e,s,t,a=>45.68-.0015*(a-51)**2,26,74,85))}function U1(e,s,t){const o=+s.id,n=[20,40,80][t],r=H(e);r.name="奶沫";const a=new ve,c=ie(s.seed+13),i=X(16770755,.426,0);i.customProgramCacheKey=()=>"isle38-microfoam-7-"+o,i.onBeforeCompile=f=>{f.uniforms.uFroth={value:a},f.vertexShader=`varying vec2 vHead;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),f.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+f.fragmentShader.replace("#include <color_fragment>",`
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
      ${o===104?R1:B1}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),L1(f)};const u=$(n,t===2?14:6,(f,p)=>[M(f*B)*p,1.46*(1-p*p)+.07*M(9*f)*p,S(f*B)*p],!0);if(U(r,u,i),t){const f=X(16777215,.36,0,{vertexColors:!0});pe(r,f,t===2?188:61,p=>{const m=.78+c()*.21,h=c()*B,g=.00183+c()**3*(o===104?.0089:.0067);return[m*M(h),1.46*(1-m*m),m*S(h),g,.143+.21*c(),g,0,0,0,o===104?[13932115,10705961,14196837,8405794][p%4]:[5075241,9151288,11583081,5073434][p%4]]},6)}const l=H(e),d=Ue({...s,ml:Q[o].ml+Q[o].recipe.ml,tilt:0})*1e3;return U(l,$(n,3,(f,p)=>{const m=f*B,h=d+1.22*M(3*m)+.33*M(13*m)-(.76+.74*S(12*m))*p,g=he(s,h)-.148;return[g*M(m),h,g*S(m)]}),re(o===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:ne}})),(f,p,m)=>{const h=1-f.reserve/Q[o].recipe.ml;a.set(h,f.sipCount,p,s.seed%32/32),r.visible=f.ml>2&&!f.removed?.includes(0)&&Math.abs(f.tilt)<.024&&(o===104||h>.06),l.visible=!!f.sipCount&&h>.5,r.position.y=m+.247;const g=o===104?he(f,m+.247)+.124:he(f,m)-.17;r.scale.set(g,o===104?.32+.88*h:.64,g)}}function Y1(e,s,t,o){const n=H(e),r=s.seed*.0164+2.64*o,a=re(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),c=(f,p,m)=>{const h=(f-.5)*2.43,g=M(f*T)**.61,b=16.73+6.26*p*g+.41*S(17*f+r);return[b*M(h),(3.18+.33*S(7*f+r))*m*(.41+.59*g),b*S(h)-12.27]},i=new Y(14303316),u=new Y(16761483),l=new Y(16773068),d=new Y(15698324);return Lt(n,a,0,1,c,(f,p,m,h)=>{const g=D((p-.73)*3.76),b=i.clone().lerp(u,D(.38+M(8*f+r)*.37+.039*M(57*f))),y=D((-p-.22)*.83);return l.clone().lerp(d,y*.59).lerp(b,h===2?1:g*.86).toArray()},[8,19,35][t],t===2?12:5,3),n}function E1(e,s,t){const o=[0,1,2].map(r=>Y1(e,s,t,r)),n=Ee(s).min;return(r,a,c)=>{const i=r.step+r.progress,u=D(i-1)*B*1.72;for(let l=0;l<o.length;l++){const d=o[l],f=D((i-l*.196)*1.91);d.visible=f>.01&&!r.removed?.includes(0)&&l>=(r.finishStep||0);const p=u+B*l/3+.19*M(2.12*a+l)*(r.swirl+.19),m=Math.max(n+4.27+Math.max(0,l-(r.finishStep||0))*3.8,c-6.02-8.56*l);d.position.set(10.4*M(p),O(171+l*5,m,f*f),10.4*S(p));const h=D(r.ml/90);d.rotation.set((.27+.2*r.swirl+.24*M(l+4*i))*h+.06,p,.21*S(4*l+.5*a)*h)}}}function H1(e,s,t){const o=H(e),n=Z(12764869,.165,.88),r=Q[s.id].rim*1e3;Ce(o,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=ge(o,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,le(o,Z(12818515,.19,.58),1.57,.41,r+7,14);const c=$(t===2?24:12,5,(u,l)=>{const d=6.7*i(l)*M(u*B),f=9.7*i(l)*S(u*B);return[d*(1-f*.019),f,2.87*(1-l)]});function i(u){return Math.sqrt(u)}return U(o,c,X(13026492,.19,.85,{side:ne})),o}function X1(e,s,t,o){const n=B*s*1.94,r=t.id===103?23.63:14.8,a=(1-D(s/.16))*D(1-s)+D((s-.83)/.17);e.position.set(r*M(n),O(23.1,o+38,a),r*S(n)),e.rotation.set(.083*S(n),n,.062*M(n))}function G1(e,s,t){const o=+s.id,n=H(e),r=H(n),a=[14,28,48][t],c=o===104,i=o===105,u=i?29:c?25:22,l=i?24:c?57:38,d=-u-(i?4:8),f=H(r,-d,-l,0),p=i?re(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):c?Z(11974321,.23,.81):ae("heavy"),m=De([[1.81,.01],[1.42,u*.6],[.42,u*.7],[.4,u*.89],[2.62,u],[.5*l,u+1.3],[l-3,u+.2],[l-.32,u+.6],[l+.56,u+.14],[l+.65,u-.91],[l,u-1.44],[.47*l,u-.9],[5,u-2],[3.54,.01]],a);if(Bt(m,(x,w,q)=>{const z=Math.atan2(q,-x),k=D((w-l*.63)/(.37*l))**1.66*Math.exp(-6.1*z*z);return[x+k*(d+u),w,q]}),U(f,m,p,0,0,0,10),!i&&(Ce(f,c?p:ae("rim"),[[u-.13,l*.79,0],[u+14,l*.81,0],[u+15,l*.51,0],[u+10,l*.24,0],[u,l*.21,0]],2.22,15,6,!1,10),!c))for(let x=0;x<3;x++)U(f,De([[9+x*8,u+1.76],[9.8+x*8,u+1.76]],6,-.28,.56),Z(7882032,.41));const h=c?16773077:i?6520101:7418134,g=N1(f,u,l,d,h,a),b=U(n,$(15,7,()=>[0,0,0],!0),X(h,.17,0,{side:ne}),0,0,0,9);b.frustumCulled=!1;const y=Q[s.id].rim*1e3;return{root:n,stage:(x,w,q,z)=>{const k=D((x-.13)/.8),C=D(x/.13)*(1-D((x-.93)/.07)),P=C*g.angle(z),F=D((x-.18)*2.31),V=c?O(18,-6,k)+8*M(21*k)*M(T*k):i?24:4.78,A=c?O(-16,19,k):-5.62,j=V+O(22.13,5,C),R=A-2.33,W=y+Math.max(i?3:7,l*S(P))+O(29,3,F)+14*D((k-.72)*4);r.position.set(j,W,R),r.rotation.z=P;const I=(c?O(3.17,.86,D((k-.72)*4.1)):i?2.52:1.89)*D(k*11)*D(13*(1-k));if(g.fill(P,z,I),b.visible=x>.13&&x<.93&&z>1e-4,!b.visible)return;const E=b.geometry.attributes.position;for(let L=0;L<=15;L++){const _=L/15,N=O(j,V,_)+.41*M(2.69*_+q*3)*M(T*_),G=O(W,w-1.4,_**1.37),K=O(R,A,_),J=I*(1-.39*_+.098*M(14.4*_-q*12.7));for(let se=0;se<=7;se++)E.setXYZ(se*16+L,N+J*M(B*se/7),G,K+J*S(B*se/7))}E.needsUpdate=!0,b.geometry.computeVertexNormals()},mug:f,body:r,pool:g,stream:b}}function O1(e,s,t){const o=H(e),n=Z(12105910,.24,.77);Me(o,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const l of[.63,14.1])le(o,n,22.75,.78,l,32);const r=[];for(let l=-10;l<=10;l++){const d=l*1.96,f=Math.sqrt(22.17**2-d*d);r.push(new fo(.124,.124,2*f,4).rotateX(T/2).translate(d,.18,0)),r.push(new fo(.136,.136,2*f,4).rotateZ(T/2).translate(0,.34,d))}de(o,n,r),Ce(o,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=re(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),c=Me(o,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),i=ie(s.seed+537),u=H(e);for(let l=0;l<3;l++){const d=pe(u,a,t===2?98:35,()=>{const f=i()*B,p=Math.sqrt(i())*19.41;return[p*M(f),i()*11.9,p*S(f),.18+.49*i(),.23+.66*i(),.3+.24*i()]},5);d.position.y=l*12.38}return(l,d)=>{const f=M(l*B*6)*3.46;o.position.set(f,53.47+2.63*S(l*B*4.28),0),o.rotation.z=.052*f,c.scale.y=1-.996*l,u.position.set(f*.18,10.12,0);for(let p=0;p<3;p++){const m=u.children[p];m.position.y=36.13-(p*12.04+l*176.42+d*4)%36.13,m.visible=m.position.y<30.31}}}function Z1(e,s,t){const o=H(e),n=re(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=t===2?44:22,a=[];for(let c=0;c<r;c++){const i=B*c/r,u=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([l,d])=>[l*M(i),d,l*S(i)]);a.push(Re(u,.396,12,4)),c%2===0&&a.push(Re([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([l,d])=>[l*M(i),d,l*S(i)]),.352,8,4))}de(o,n,a),Me(o,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let c=0;c<3;c++)le(o,Z(5850927,.67),8.91,.59,34.73+c*1.11,24);return c=>{o.position.set(5.38*M(11*T*c),4.66+1.59*M(7*T*c),2.14*S(12*T*c)),o.rotation.set(.164*M(c*13),1.22*c,.094*S(c*32.14))}}function K1(e,s,t){const o=H(e),n=re(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(ge(o,n,12.24,12.39,12.4,0,0,0,.96),t){const r=ie(s.seed+213);pe(o,Z(16774879,.58),156,a=>{const c=a%3,i=r()<.5?-1:1;return[c===0?i*5.99:r()*11.98-5.99,c===1?i*6:r()*11.91-5.96,c===2?i*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return o}const $1={104:T1,105:W1};function J1(e,s,t){const o=+s.id,n=1e3*Q[o].rim,r=(o===104||o===105)&&U1(e,s,t),a=o===99&&E1(e,s,t),c=H(e);c.name="调饮小件";const i=H(e);if(o===106&&t){le(i,Z(6892304,.29),36.82,.91,5.21,42),le(i,Z(10247212,.36),33.74,.46,5.15,42);const g=ie(s.seed+49);pe(i,Z(6825991,.28),13,()=>{const b=g()*B,y=31+g()*9;return[y*M(b),5.31,y*S(b),.75+g(),.29,.83+g()]},5)}let u,l,d,f,p,m,h;return(g,b=0)=>{const y=g.progress,v=g.step,x=Ue(g)*1e3;r&&r(g,b,x),a&&a(g,b,x),i.visible=g.ml<.5,c.visible=t>0&&y>0&&y<1&&v<Q[o].steps.length,c.visible&&(u&&(u.visible=!1),l&&(l.root.visible=!1),d&&(d.visible=!1),m&&(m.visible=!1),h&&(h.visible=!1),v===1&&[99,103,106].includes(o)&&(u??(u=H1(c,g,t)),u.visible=!0,X1(u,y,g,n)),o===106&&v===0&&(d??(d=K1(c,g,t)),d.visible=!0,d.position.set(4.11*M(y*7.41),O(n+28,13.23,D(y*1.24)**1.78),3.26*S(y*7.12)),d.rotation.set(.67*y,1.4*y,.23+.48*y),d.scale.setScalar(1-D((y-.61)*2.61))),!(!Q[o].recipe||v>Q[o].recipe.step)&&(l??(l=G1(c,g,t)),l.root.visible=!0,v===Q[o].recipe.step?l.stage(y,x,b,g.reserve):o===105&&(l.body.position.set(1.53,n+42.7,-3.1),l.body.rotation.z=0,l.pool.fill(0,g.reserve),l.stream.visible=!1,v===0?(m??(m=H(l.mug)),m.visible=!0,f??(f=O1(m,g,t)),f(y,b)):v===1&&(h??(h=H(l.mug)),h.visible=!0,p??(p=Z1(h,g,t)),p(y)))))}}function Q1(e,s,t){const o=H(e),n=X(16764242,.115,.036,{transparent:!0,opacity:.81,side:ne,envMapIntensity:1.66}),r=t===2?44:26,a=5,c=U(o,$(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);c.frustumCulled=!1;const i=ie(s.seed+1509),u=t===2?87:36,l=X(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});l.customProgramCacheKey=()=>"isle38-foam-cells",l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const d=new Fo(bt(5),l,u);d.frustumCulled=!1,d.renderOrder=8.72,d.raycast=()=>{},e.add(d);const f=Array.from({length:u},()=>[i()*B,i(),i()**2,i()]),p=new Se,m=new Y;return(h,g,b)=>{const y=h.jet||0,v=h.foam||0,x=h.ml>4&&Math.abs(h.tilt)<.04;if(o.visible=x&&y>.016,d.visible=x&&(y>.061||v>.04),!d.visible&&!o.visible)return;const w=h.hit[0]*1e3,q=h.hit[1]*1e3,z=he(h,b)-.64;if(m.set(Q[h.lastPour]?.color||$e(h)),o.visible){const k=c.geometry.attributes.position,C=y*(1-.46*D(Math.hypot(w,q)/z));for(let P=0;P<=r;P++){const F=P*B/r,V=.48*M(F*9+g*14)+.37*S(F*3-g*7)+.21*M(F*5+g*11),A=1.12+.66*S(F*4+g*6)+1.77*Math.max(0,V)**2;for(let j=0;j<=a;j++){const R=j/a,W=2.67+4.13*R+1.93*R*R+1.33*C*V;let I=w+W*M(F),E=q+W*S(F);const L=Math.hypot(I,E);L>z&&(I*=z/L,E*=z/L);const _=[-.08,.27,.93,1.27,.22,-.36][j],N=b+C*A*_;k.setXYZ(j*(r+1)+P,I,N,E)}}k.needsUpdate=!0,c.geometry.computeVertexNormals(),n.color.copy(m),n.opacity=y*.79}if(d.visible){d.count=Math.min(u,Math.round(u*(y*.34+v*.85))),l.opacity=.32+.52*D(y+v);for(let k=0;k<d.count;k++){const[C,P,F,V]=f[k],A=(V+g*(.17+F*.23))%1,j=k%3===0,R=D(Math.min(A*7,(1-A)*11)),W=j?z-2.36*P:6.41+P*7.92+1.28*M(g*8+V*13);let I=W*M(C)+(j?0:w),E=W*S(C)+(j?0:q);const L=Math.hypot(I,E);L>z&&(I*=z/L,E*=z/L);const _=(.34+1.34*F)*R;p.makeScale(_,_*.57,_),p.setPosition(I,b+.36+.44*y*M(13.21*P+9*g),E),d.setMatrixAt(k,p)}d.instanceMatrix.needsUpdate=!0}}}function ea(e,s,t){const o=t===2?74:29,n=ie(s.seed+473),r=X(16777215,.235,0,{transparent:!0,opacity:.54}),a=new Fo(bt(5),r,o);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,e.add(a);const c=Array.from({length:o},(g,b)=>(a.setColorAt(b,new Y([16764227,16417285,16099615,16768885][b%4])),[B*n(),.28+.67*n(),n(),n(),.19+.51*n()])),i=new At,u=new _t,l=new ce,d=l.clone(),f=new Se,{min:p,max:m,radius:h}=Ee(s);return(g,b,y)=>{const v=(g.liquid[97]||0)/Math.max(1,g.ml),x=g.tilt||0,w=S(x),q=Math.abs(M(x)),z=x<0?-1:1,k=w<-.002?Math.max(p,(y+q*h)/w):p,C=w>.002?Math.min(m,(y+q*h)/w):m;if(a.visible=v>.02&&C>k+2.21,!a.visible)return;const P=Math.round(o*D(v*1.67));let F=0;for(let V=0;V<P;V++){const[A,j,R,W,I]=c[V],E=(R+.038*b*(1+W))%1,L=O(k+1.03,C-1.18,1-E),_=A+.039*M(b*.96+W*5.91)+g.swirl*.67,N=he(g,L)-1.09,G=q<1e-4?N:Math.min(N,(y-w*L-I*2.13)/q);if(G<=-N)continue;const K=M(_)*j,J=O(-N,G,.5+.5*K),se=Math.sqrt(Math.max(0,N*N-J*J)/(1-K*K));l.set(J*z,L,S(_)*j*se),i.setFromEuler(u.set(.53*M(_),_*.87,W*B+.19*S(b+A))),d.set(I*.68,I*(1.74+W),I*.57),a.setMatrixAt(F++,f.compose(l,i,d))}a.count=F,a.instanceMatrix.needsUpdate=!0}}function ta(e,s){const t=new Y,o=new Y(16771768),n={tint:{value:new Y},fill:{value:0}},r=new gn({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Jn,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,c=U(e,new dn(a,a),r,0,.37,0,1);return c.rotation.x=-Math.PI/2,c.raycast=()=>{},c.userData.fx=!0,i=>{c.visible=Math.abs(i.tilt||0)<.019&&!i.held,c.visible&&(n.fill.value=D((i.ml||0)/150),n.tint.value.copy(o).lerp(t.set($e(i)),.49))}}function oa(e,s,t){const o=t===2?131:57,n=ie(s.seed+3191),r=[],a=[],c=[],i=[];for(let m=0;m<o;m++){const h=n()*6.283,g=n(),b=n(),y=n();for(let v=0;v<4;v++)r.push(h,g,b,y),i.push(0,0,0),a.push(v%2===0?-1:1,v<2?-1:1);c.push(4*m,4*m+1,4*m+2,4*m+1,4*m+3,4*m+2)}const u=new gt;u.setAttribute("position",new fe(i,3)),u.setAttribute("seed",new fe(r,4)),u.setAttribute("corner",new fe(a,2)),u.setIndex(c);const l=new ve,d=new ce,f=new gn({uniforms:{flow:{value:l},hit:{value:d},uField:{value:Qe()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),p=U(e,u,f,0,0,0,6);return p.name="果肉 · 扩散",p.frustumCulled=!1,p.raycast=()=>{},(m,h,g)=>{const b=Ee(m).min;if(p.visible=m.lastPour===97&&!!m.liquid[98]&&m.mix<.89&&g>b+20&&!m.tilt,!p.visible)return;const y=(m.liquid[97]||0)/m.ml;d.set(m.hit[0]*1e3,m.hit[1]*1e3,b);const v=D(1-y*.8),x=(t===2?.914:.97)*D(.97-m.mix)*D(y*22)*v;l.set(h,g,x,(g-b-11)*D(.63+1.29*y+m.mix*.58))}}function na(e,s,t,o){const n=Q[e.id],r=n.profile;let a=1/0,c=-1/0;const i=(m,h)=>{if(!n.pitcher)return[-h,m];const g=D((m-n.rim*1e3+17)/17)**2;return[-h+g*(n.spout[0]+n.radius*1e3),m+g*(n.spout[1]-n.rim*1e3)]};function u(m,h,g,b){const y=s-t*m-o*h,v=s-t*g-o*b;if(y*v>0||Math.abs(y-v)<1e-9)return;const x=y/(y-v),w=o*O(m,g,x)-t*O(h,b,x);a=Math.min(a,w),c=Math.max(c,w)}for(let m=1;m<r.length;m++){const[h,g]=r[m-1],[b,y]=r[m];n.pitcher?u(...i(h,g),...i(b,y)):u(-g,h,-y,b),u(g,h,y,b)}const[l,d]=r[0],[f,p]=r.at(-1);return u(-d,l,d,l),u(...i(f,p),p,f),!Number.isFinite(a)||!Number.isFinite(c)?[0,0]:[a,c]}function sa(e,s,t){const o=Q[e.id],n=o.rim*1e3,r=-(o.spout[0]+o.radius*1e3);let a=0,c=T*.5,i=0,u=0;for(let l=0;l<11;l++){const d=(a+c)*.5,f=Math.exp(-4.8*d*d);let p=D((t-n+17)/17)**2*f;for(let h=0;h<2;h++)p=D((t-p*(o.spout[1]-n)-n+17)/17)**2*f;const m=he(e,t-p*(o.spout[1]-n));-m*S(d)-p*r<s?a=d:c=d,i=m*M(d),u=o.spout[2]*p}return[i,u]}const an=`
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
`,ra=`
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
`;function cn(e,s=!1){const t=X(16777215,s?.12:.26,0,{side:s?ne:Do,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),o=!!e.cremaCells;return t.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(o?"-milk":""),t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=(s?`attribute float rimFactor;
`:"")+an+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),n.fragmentShader=(s?`#define SURFACE 1
`:"")+(o?`#define CAFE_MILK 1
`:"")+an+n.fragmentShader.replace("#include <color_fragment>",ra).replace("#include <opaque_fragment>",`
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
      `)},t}function aa(e,s){let t=e.liquid[98]||0;const o={};for(const c in e.liquid)+c!==s&&(o[c]=e.liquid[c]);const n=e.liquid[s]||0,r=n/e.ml,a=e.ml-n;return{frac:D(r),prior:$e({id:e.id,liquid:o}),priorJuice:a<.001?0:D((1-(o[98]||0)/a)*2.15),juice:D((1-t/e.ml)*1.25)}}function ca(e,s,t){const o=[0,74,256][t];if(!o)return null;const n=ie(s.seed+611),r=new Fo(bt(5),ae("bubble"),o);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,e.add(r);const a=Array.from({length:o},()=>({a:n()*B,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),c=new Se,i=oe();let u,l;return(d,f,p)=>{const m=d.liquid,h=m[98]||m[101],g=Ee(d).min+1,b=p-g-1;if(r.visible=b>1.25&&Math.abs(d.tilt)<.16&&!!h,!!r.visible){r.count=o,d.lime&&!l&&(l=e.parent.getObjectByName("青柠薄轮")),d.ice&&!u&&(u=e.parent.children.filter(y=>y.name==="冰块"));for(let y=0;y<r.count;y++){const v=a[y],x=!v.anchored,w=x?(v.phase+f*v.speed*.52)%1:v.phase;let q=g+b*w;const z=v.a+d.swirl*2.7,k=(he(d,q)-1)*(x?v.r:.984);let C=M(z)*k+.55*M(w*15+z),P=S(z)*k,F=v.b*(x?Math.min(1,w*6,(1-w)*21):.72);if(l?.visible&&y%4===1){const A=22.47*v.r;i.set(A*M(z),3.83,A*S(z)).applyQuaternion(l.quaternion).add(l.position);const j=x?w:0;C=i.x+.38*M(16*j),P=i.z,q=O(i.y,p-.32,j),F*=1.11}else if(u?.length&&y%4===2){const A=u[y%u.length];i.set(9.28*M(z),-11.52,9.28*S(z)).applyQuaternion(A.quaternion).add(A.position),C=i.x,P=i.z,q=x?O(i.y,p-.44,w):i.y}(q>p-.22||q<g)&&(F=0);const V=x?D((w-.937)*19):0;c.makeScale(F*(1+.51*V),F*(1-.61*V),F*(1+.51*V)),c.setPosition(C,q,P),r.setMatrixAt(y,c)}r.instanceMatrix.needsUpdate=!0}}}function ia(e,s,t){const o=Q[s.id],n=o.profile,r=H(e);r.name="液体",r.userData.part=0;const a={uPlane:{value:new ve},uFlow:{value:new ve},uRatio:{value:new ve},uRecipe:{value:new ve},uDye:{value:new ve},uHit:{value:new Ft},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new Y},uNew:{value:new Y},uBefore:{value:new Y}},c=[14,32,64][t];(s.id===103||s.id===105)&&(a.cremaCells={value:Ln()});const i=Me(r,cn(a),[[n[0][0],.01],...n],c,0,0,0,7);o.pitcher&&Cn(i.geometry,+s.id);const u=[14,28,48][t],l=[2,6,20][t],d=U(r,$(u,l,()=>[0,0,0],!0),cn(a,!0),0,0,0,8),f=new vt(new Float32Array((u+1)*(l+1)),1);d.geometry.setAttribute("rimFactor",f),d.geometry.boundingSphere=new hn(oe(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const p=t?ca(r,s,t):null;let m,h,g,b,y,v;return(x,w=0)=>{if(r.visible=x.ml>.005&&!x.removed?.includes(0),!r.visible)return;const q=x.tilt||0,z=M(q),k=S(q),C=Ue(x,q)*1e3,P=+x.lastPour,F=aa(x,P),V=Ee(x).min,A=x.pulse||0,j=Math.abs(q)<.04&&x.jet||0,R=x.swirl||0,W=a;W.uPlane.value.set(z,k,C,Math.max(8,C-V)),W.uWidth.value=he(x,C),W.uFlow.value.set(w,x.mix,A,x.foam||0),W.uHit.value.set(x.hit[0]*1e3,x.hit[1]*1e3),W.uRatio.value.set(F.frac,P===98?0:1,F.priorJuice,F.juice);const I=o.recipe,E=x.step+x.progress,L=I?D(1-x.reserve/I.ml):0;W.uRecipe.value.set(+x.id,E,L,x.sipCount||0);const _=I?.base||x.id,N=(x.liquid[_]||0)+(I&&x.liquid[I.id]||0);W.uOrigin.value=D(N/x.ml);const G=(x.id===103||x.id===104||x.id===105||x.id===106||x.id===107||x.id===97)&&W.uOrigin.value>.83;if(i.material.depthWrite=G,d.material.depthWrite=G,W.uDye.value.set((x.liquid[97]||0)/x.ml,(x.liquid[98]||0)/x.ml,(x.liquid[106]||0)/x.ml,R),W.uColour.value.set($e(x)),W.uBefore.value.set(F.prior),W.uNew.value.set(Q[P]?.color||16759360),t>0&&x.lastPour===97&&x.liquid[98]&&!m&&(m=oa(r,x,t)),t>0&&x.jet>0&&!h&&(h=Q1(r,x,t)),t>0&&x.liquid[97]&&!g&&(g=ea(r,x,t)),m?.(x,w,C),p?.(x,w,C),h?.(x,w,C),g?.(x,w,C),C===b&&q===y&&!A&&!v&&!R&&!j)return;b=C,y=q,v=A+R+j;const[K,J]=na(x,C,z,k),se=d.geometry.getAttribute("position");for(let ee=0;ee<=u;ee++){const ue=T*(ee/u-.5),ye=O(K,J,.5+.5*M(ue)),me=k*ye+z*C,ke=k*C-z*ye,xe=he(x,ke);let Le=Math.sqrt(Math.max(0,xe*xe-me*me)),Oe=0;if(o.pitcher&&me<0&&ke>o.rim*1e3-17){const[Pe,Ve]=sa(x,me,ke);Le=Pe,Oe=Ve}for(let Pe=0;Pe<=l;Pe++){const Ve=M(T*(Pe/l-.5)),et=Le*Ve+Oe,tt=D(Math.sqrt(Math.max(0,1-Le*Le*(1-Ve*Ve)/(xe*xe))));f.setX(Pe*(u+1)+ee,tt);const ot=Math.hypot(me-x.hit[0]*1e3,et-x.hit[1]*1e3),Wt=1.48*M(.47*ot-w*18)*Math.exp(-.039*ot),Ut=.36*M(.37*me+.043*et-w*12.5)+.21*M(.39*et+.14*me-w*9.23),Uo=.45*tt**19+(Wt*A+Ut*j)*(1-tt**6)-1.41*R*(1-tt)-1.77*j*Math.exp(-ot*ot/64);se.setXYZ(Pe*(u+1)+ee,me+z*Uo,ke+k*Uo,et)}}se.needsUpdate=!0,f.needsUpdate=!0,d.geometry.computeVertexNormals()}}const la={...$1,97:Ko,98:to,99:to,100:u1,101:M1,102:p1,103:to,106:Ko,107:f1,108:m1};function fa(e,s=2){const{root:t,base:o}=Je("饮品 "+e.id),n=+e.id,r=H(o),a=s===2&&(n===97||n===98)?ta(o,e):null,c=(la[n]||Lo)(r,e,s),i=n===108?null:ia(r,e,s),u=A1(r,e,s),l=[99,103,104,105,106].includes(n)?J1(r,e,s):null;return n===102&&s===2&&(t.userData.reviewCut=d=>i1(t,r,e,d)),n===104&&s===2&&(t.userData.reviewCut=d=>I1(t,r,e,d)),t.userData.update=(d,f=0)=>{+d.id===n&&(r.rotation.z=d.tilt||0,a?.(d),c?.(d,f),u(d,f),i?.(d,f),l?.(d,f))},t.userData.setProgress=d=>{e.progress=d,Po(e),t.userData.update(e,0)},t.userData.update(e,0),t}const ln={73:Rs,74:Es,75:ir,76:or,77:Gs,78:Qs,79:vr,80:Ur,81:Gr,82:Qr,83:e1,84:t1};function ua(e,s=2){Ye(e);let t;if(ln[e.id])t=y1(ln[e.id](e,s),e,s);else if(e.id>=97&&e.id<=108)t=fa(e,s);else throw new RangeError("未知的餐品编号 "+e.id);return e.parentUid?ws(t,e):x1(t,e,s)}function pa(e,s=0){const t=+e.id;if(t===73&&s===0)return _s();const{root:o,base:n}=Je("用过的包装");if(t===78)Sn(n,1).position.set(0,5.64,0);else if(t===80)Vn(n,2);else if(t===82)jn(n,1,!0).position.y=7.31;else return d1(t,s);return o}const va=Object.freeze(Object.defineProperty({__proto__:null,capacity:Rt,cook:ps,cooked:uo,drinkFinish:vs,drinkTick:bs,finishHint:yn,flip:fs,garnish:hs,impactPoint:ms,kitchenInit:Ye,kitchenModel:ua,kitchenSpecs:Q,kitchenWaste:pa,liquidColor:$e,pourInfo:bn,recipeWork:Po,rollAngle:Vo,sip:gs,surfaceHeight:Ue,transfer:ds},Symbol.toStringTag,{value:"Module"}));export{bs as a,Ye as b,ps as c,vs as d,uo as e,fs as f,hs as g,yn as h,ms as i,ys as j,Q as k,$e as l,Ue as m,Fs as n,xa as o,bn as p,pa as q,Po as r,gs as s,ds as t,ua as u,va as v};
