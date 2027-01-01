import{an as ts,aV as jo,bj as Ao,cU as bn,bk as _o,a2 as os,bd as ko,aB as ns,cA as ss,ap as Wt,$ as Ve,a5 as H,a4 as Gt,aD as Ot,a6 as Zt,a7 as le,bi as yn,a3 as ce,aU as kt,cV as Ro,aL as pt,bQ as Lo,ah as zt,aM as wn,ao as ve,cW as Bo,cX as rs,cI as dt,a9 as ne,ai as St,ac as Ct,aR as qn,ag as Mn,cY as kn,cZ as as,bw as Io,c_ as cs,c$ as is,aS as zn,cF as ls,d0 as fs,d1 as no,d2 as us,d3 as ms,a1 as Sn,az as Cn,bP as ps,al as No}from"./marks-CPXvXdJB.js";import{k as me,B as V,C as To,q as Ue,D as xe,e as ct,p as Dn,A as ds,E as tt,r as Fn,m as Pn,c as hs,j as gs,n as vs,d as xs,h as bs,u as ys,f as ws,g as qs,i as Ms,b as ks,t as zs}from"./pineapple-CW5Hn32S.js";import{G as qe,ad as Ss,D as Cs,_ as Ds,I as so,R as Fs}from"./tail-mBQfD1GQ.js";import{s as Ps,a as Vs,W as js,D as As}from"./silverSpoon-CI9jtdHd.js";const N=Math.PI,I=N*2,q=Math.sin,F=Math.cos,oe=(t=0,s=0,o=0)=>new ce(t,s,o),$=(t,s,o)=>t+(s-t)*o;function ie(t){let s=t|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function Be(t){return t.userData.shared=!0,t}function E(t=null,s=0,o=0,e=0){const n=new jo;return n.position.set(s,o,e),t&&t.add(n),n}function ot(t){const s=E(),o=E(s);return s.name=t,o.scale.setScalar(.001),{root:s,base:o}}function Re(t,s,o,e=0,n=0,r=0){if(s.removed?.includes(o))return null;const a=E(t,e,n,r);return a.userData.part=o,a.name="bite-"+o,a}function G(t,s=.45,o=0,e={}){const n=new ts({color:t,roughness:s,metalness:o,...e});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const ro=new Map;function K(t,s=.45,o=0){const e=[t,s,o].join();return ro.has(e)||ro.set(e,Be(G(t,s,o))),ro.get(e)}function U(t,s,o,e=0,n=0,r=0,a=0){const i=new os(s,typeof o=="number"?K(o):o);return i.position.set(e,n,r),i.renderOrder=a,t?.add(i),i}function _e(t,s=48,o=0,e=I){return new ss(t.map(([n,r])=>new Wt(r,n)),s,o,e)}function we(t,s,o,e=48,n=0,r=0,a=0,i=0){return U(t,_e(o,e),s,n,r,a,i)}function se(t,s,o,e,n,r=48,a=0,i=0,l=0,p=6){const c=U(t,new Ao(o,e,p,r),s,a,n,i,l);return c.rotation.x=-N/2,c}function Xe(t,s,o,e,n,r,a,i=18,l=0,p=o){return U(t,new ko(o,p,e,i),s,n,r,a,l)}function be(t,s,o,e,n,r=0,a=0,i=0,l=0,p=0,c=2){return U(t,l?new bn(o,e,n,c,l):new _o(o,e,n),s,r,a,i,p)}const ao=new Map;function Dt(t){return ao.has(t)||ao.set(t,Be(new yn(1,t,Math.max(4,Math.round(t*.68))))),ao.get(t)}function We(t,s,o,e,n,r,a,i,l=12,p=0){const c=U(t,Dt(l),s,o,e,n,p);return c.scale.set(r,a,i),c}function Fe(t,s,o,e,n=18,r=6,a=!1,i=0){const l=new kt(o.map(p=>p.isVector3?p:oe(...p)),a);return U(t,new Ro(l,n,e,r,a),s,0,0,0,i)}function Oe(t,s,o,e){const n=new Zt;return n.setAttribute("position",new le(t,3)),s&&n.setIndex(s),o&&n.setAttribute("uv",new le(o,2)),e&&n.setAttribute("color",new le(e,3)),n.computeVertexNormals(),n}function Q(t,s,o,e=!1){const n=[],r=[],a=[];for(let i=0;i<=s;i++)for(let l=0;l<=t;l++){const p=l/t,c=i/s;if(n.push(...o(p,c,l,i)),a.push(p,c),l===t||i===s)continue;const d=i*(t+1)+l,u=d+1,f=d+t+1,m=f+1;e?r.push(d,f,u,u,f,m):r.push(d,u,f,u,m,f)}return Oe(n,r,a)}function $t(t,s){const o=t.getAttribute("position");for(let e=0;e<o.count;e++){const n=s(o.getX(e),o.getY(e),o.getZ(e),e);o.setXYZ(e,...n)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function ge(t,s,o,e=0){if(!o.length)return null;const n=ns(o,!1);for(const r of o)r.userData.shared||r.dispose();return U(t,n,s,0,0,0,e)}function de(t,s,o,e,n=6,r=0,a=null){if(o<=0)return null;const i=a||Dt(n),l=i.getAttribute("position"),p=[],c=[],d=[],u=new Ve,f=new Gt,m=new Ot,h=oe(),g=oe(),b=oe(),x=new H;for(let v=0;v<o;v++){const y=e(v);if(!y)continue;const[w,M,k,z,S=z,C=z,D=0,P=0,A=0,j]=y,R=p.length/3;u.compose(h.set(w,M,k),f.setFromEuler(m.set(D,P,A)),g.set(z,S,C)),j!=null&&x.set(j);for(let T=0;T<l.count;T++)b.fromBufferAttribute(l,T).applyMatrix4(u),p.push(b.x,b.y,b.z),j!=null&&d.push(x.r,x.g,x.b);if(i.index)for(const T of i.index.array)c.push(T+R)}return p.length?U(t,Oe(p,c.length?c:null,null,d.length?d:null),s,0,0,0,r):null}function _s(t,s,o,e=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=e;a++){const i=(r+a/e)*N/2;n.push([(r===0||r===3?1:-1)*(t*.5-o)+o*F(i),(r<2?1:-1)*(s*.5-o)+o*q(i)])}return n}function Ko(t,s,o,e=4){const n=o.map(([a,i,l,p])=>_s(i,l,p,e).map(([c,d])=>[c,a,d])),r=n[0].length;return U(t,Q(r,n.length-1,(a,i,l,p)=>n[p][l%r],!0),s)}let Vt;function Ze(){if(Vt)return Vt;const t=256,s=ie(18301),o=new Uint8Array(t*t*4),e=Float32Array.from({length:65536},s),n=(i,l)=>e[(i&255)+((l&255)<<8)];function r(i,l,p){const c=Math.floor(i/p),d=Math.floor(l/p),u=t/p-1;let f=i/p-c,m=l/p-d;return f=f*f*(3-2*f),m=m*m*(3-2*m),$($(n(c,d),n(c+1&u,d),f),$(n(c,d+1&u),n(c+1&u,d+1&u),f),m)}for(let i=0;i<t;i++)for(let l=0;l<t;l++){const p=(i*t+l)*4,c=r(l,i,16),d=r(l,i,8),u=r(l,i,4),f=r(l,i,2);o[p]=Math.round(255*(.35*c+.23*d+.21*u+.13*f+.08*s())),o[p+1]=Math.round(255*(.35*u+.35*f+.3*s())),o[p+2]=Math.round(255*s()),o[p+3]=255}const a=Be(new pt(o,t,t));return a.generateMipmaps=!0,a.minFilter=Lo,a.magFilter=zt,a.wrapS=a.wrapT=wn,a.needsUpdate=!0,Vt=a,Vt}const zo=new WeakMap,Rs=`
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
`,Ls=`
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
`,Bs=`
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
`,Is=`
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
`;function re(t,s={}){const{pine:o=!1,rough:e=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:i=1,dots:l=.14,roasted:p=null,grate:c=.75,pigment:d=1,char:u=1,fibre:f=0,cutAt:m=1e4,toast:h=.25,rate:g=1,extra:b={}}=s,x=G(t,e,n,b),v=p!=null,y=Ls+(s.joint?s.joint+`
#endif
`:Bs),w={qField:{value:Ze()},qTexture:{value:new ve(r,a,i,l)},qHeat:{value:new ve(0,0,0,0)},qStyle:{value:new ve(0,c,d,u)},qSection:{value:new ve(f,m,h,g)},qRoast:{value:new H(p??t)}};return v&&(w.qPoses={value:Array.from({length:8},()=>new ve)},w.qTime={value:Array.from({length:8},()=>new ve(0,0,0,0))},zo.set(x,w)),x.customProgramCacheKey=()=>o?"isle38-pineapple":v?"isle38-searing-2":"isle38-grain-2",x.onBeforeCompile=M=>{Object.assign(M.uniforms,w);const k=(o?`#define HONEY_RING
`:"")+(v?`#define GRATE
`:"")+Rs;M.vertexShader=k+(v?`attribute vec3 qRest; attribute vec3 qN;
`:"")+M.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),M.fragmentShader=k+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+y).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",Is)},x}function Ns(t,s,o){t.updateWorldMatrix(!0,!0);const e=new Ve().copy(t.matrixWorld).invert(),n=new Set;t.traverse(a=>{if(!a.isMesh||!zo.has(a.material))return;n.add(zo.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const i=a.geometry,l=new Ve().multiplyMatrices(e,a.matrixWorld),p=new Bo().getNormalMatrix(l);i.setAttribute("qRest",i.attributes.position.clone().applyMatrix4(l)),i.setAttribute("qN",i.attributes.normal.clone().applyNormalMatrix(p))});const r=me[s.id].faces;return a=>{if(!n.size)return;const i=a.heat,l=a.sears.length>8?[...a.sears].sort((p,c)=>c.d-p.d).slice(0,8):a.sears;for(const p of n){p.qStyle.value.x=r,p.qHeat.value.set(i[0],i[1]||0,i[2]||0,i[3]||0);for(let c=0;c<8;c++){const d=l[c];if(!d){p.qTime.value[c].set(0,0,0,0);continue}const u=r===4?d.f*N*.5:d.f===2?N*.5:d.f*N;p.qPoses.value[c].set(F(d.a),q(d.a),d.x,d.z),p.qTime.value[c].set(d.d,F(u),q(u),o[d.f]??0)}}}}const Kt=t=>(t>>>0)%13;function Ts(t,s=1){const o=Kt(t),e=ie(12733+o*7997),n=512,r=256,a=new Uint8Array(n*r*4/(s*s)),i=new Float32Array(n*r);function l(h,g,b,x){const v=Math.max(0,Math.floor(h-b-1)),y=Math.min(n-1,h+b+1),w=Math.max(0,Math.floor(g-b-1)),M=Math.min(r-1,g+b+1);for(let k=w;k<=M;k++)for(let z=v;z<=y;z++){const S=V((b+.8-Math.sqrt((z-h)*(z-h)+(k-g)*(k-g)))/1.5);i[k*n+z]=Math.max(i[k*n+z],x*S)}}function p(h,g,b,x,v,y,w){const M=b;let k=0;const z=1.12;for(let S=0;S<x;S+=z){k=k*.72+(e()-.5)*.55,b=$(b,M,.082)+.25*k,h+=F(b)*z,g+=q(b)*z;const C=v*(1-S/x)**.72*(.76+.22*F(S*.13)+e()*.25);l(h,g,Math.max(.14,C),w),y>0&&S>4&&e()<.034&&p(h,g,b+(e()>.5?-1:1)*(.48+e()*.72),x*(.1+.38*e()),C*.48,y-1,w*.95)}}const c=r*(.55+e()*.14);p(n+2,c,N+.24,392,7.7,2,.99),p(n*.8,c-20,N+.94,163,5.6,2,.96),p(n*.67,c-39,N-.79,219,4.8,2,.96),p(n+5,r*.075,N-.03,540,9,2,.98),p(-5,r*.906,.04,560,8,2,.95);for(let h=0;h<60;h++)p(e()*n,e()*r,(e()>.52?-1:1)*(.22+e()*1.05),22+e()*96,.55+e()**2*3.1,1,.45+e()*.53);for(let h=0;h<108;h++){const g=(e()>.51?1:-1)*(.45+e()*.78);p(e()*n,e()*r,g,13+e()*47,.54+e()**2*1.64,1,.27+e()*.52)}for(let h=0;h<1e3;h++){const g=e()*n,b=e()*r,x=e()**4*1.35;x>.12&&l(g,b,x,.22+e()*.62)}const d=Array.from({length:4096},e),u=(h,g)=>d[h*13+g*67&4095];function f(h,g){const b=Math.floor(h),x=Math.floor(g),v=h-b,y=g-x;return $($(u(b,x),u(b+1,x),v),$(u(b,x+1),u(b+1,x+1),v),y)}const m=s>>1;for(let h=m;h<r;h+=s)for(let g=m;g<n;g+=s){const b=((h-m)*n/s+g-m)/s,x=g+3*f(.05*g,.052*h)+2*q(h*.19+g*.014),v=h+7*q(g*.027+h*.011)+4*f(g*.024,h*.057)+1.15*f(g*.15,h*.25),y=V(Math.round(h+(f(g*.09,h*.15)-.5)*3),0,r-1)*n+V(Math.round(g+(f(g*.16,h*.06)-.5)*3),0,n-1),w=.36*f(.018*x,.03*v)+.26*f(.037*x,.095*v)+.27*f(.09*x,.44*v)+.11*e(),M=.94*x+.32*v+21*f(.006*x,.009*v)+6*f(.021*x,.029*v),k=.12*x-.81*v+18*f(.012*x,.008*v),z=.52*f(.203*M,.051*k)+.29*f(.366*M,.126*k)+.13*f(.094*x,.39*v)+.06*e();let S=i[y];if(s>1){let C=0;for(let D=0;D<s;D++)for(let P=0;P<s;P++)C+=i[(h-m+D)*n+g-m+P];S=.8*C/(s*s)+.2*S}a[4*b]=Math.round(255*S),a[4*b+1]=Math.round(255*w),a[4*b+2]=Math.round(255*V(.866*z+.11*w+.024*i[y])),a[4*b+3]=Math.round(255*V(.39*f(g*.031,h*.043)+.323*f(x*.073,v*.089)+.201*f(v*.213,x*.191)+.086*e()))}return a}const Ut=new Map,Ws=t=>Ut.get(Kt(t))?.value.image.width!==512;function Us(t,s,o=1){const e=Kt(t);let n=Ut.get(e);if(n?.value.image.width>=512/o)return n;const r=Be(new pt(s,512/o,256/o));return r.generateMipmaps=!0,r.minFilter=Lo,r.magFilter=zt,r.wrapS=r.wrapT=rs,r.needsUpdate=!0,n?(n.value.dispose(),n.value=r):(n={value:r},Ut.set(e,n)),n}function Ys(t,s){const o=Ut.get(Kt(t.seed)),e=s<2&&!t.step&&(o||t.owner?.startsWith("stock:"));if(o&&(e||!Ws(t.seed)))return o;const n=e?4:1;return Us(t.seed,Ts(t.seed,n),n)}const Jo=`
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
`,Hs=`
// One atlas shared by both halves. All coordinates precede shrink,
// turning and pickup; a patch of rendered fat keeps its place.
vec2 localUV=(vKLocal.xz+vec2(56.,27.))/vec2(112.,54.);
float endFace=smoothstep(.51,.84,abs(vKNormal.x));
float sideFace=smoothstep(.32,.857,abs(vKNormal.z));
float cut=clamp(vSteakInterior,0.,1.);
vec2 broad=localUV+vec2(.0009,.0038)*vKLocal.y;
float shear=.29+.47*sin(.182*vKLocal.x+.173*vKLocal.z);
vec2 flank=vec2((vKLocal.x-shear*vKLocal.y)/116.+.53,vKLocal.y/31.+.47+vKLocal.z*.0089);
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
float sinew=.57*bundle.b+.43*muscle.b-.5;
float folds=muscle.b-.5;
float fibres=smoothstep(.156,.757,muscle.b+.188*(bundle.b-.54));
float up=smoothstep(-4.,4.,vKLocal.y);
float h=mix(uRoast.x,uRoast.y,up);
float moisture=mix(uMoisture.x,uMoisture.y,up);
float toast=smoothstep(.075,.837,h);
float edge=1.-abs(normalize(vKNormal).y);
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
float charred=smoothstep(.161,1.09,contact*(1.-.32*edge)+.693*burn*toast+.114*(tiny.r-.5)-.084*folds);
float crust=clamp(.413+1.94*(grain-.462)+1.12*(spot-.468)-1.08*sinew,0.,1.);
float edgeCrust=toast*smoothstep(.102,.866,edge)*(.463+.415*burn);
// Three distinct browning colours. Dry dark patches, an umber matrix
// and little pale apricot streaks of rendering connective tissue.
vec3 bark=mix(vec3(.351,.084,.042),vec3(.073,.014,.009),crust);
float edgeFat=smoothstep(14.,22.,abs(vKLocal.z)-.051*vKLocal.x+2.3*(spot-.37));
float seamY=1.28*sin(.089*vKLocal.x)+2.44*(bundle.a-.384)+1.19*folds;
float seam=(1.-smoothstep(.38,2.37,abs(vKLocal.y-seamY)))*edgeFat;
float rendered=clamp((.251*fat*fat+.446*seam+.119*fat)*(.815+.38*spot)+.061*edgeFat*spot,0.,1.);
vec3 lard=mix(vec3(.29,.083,.038),vec3(.691,.337,.142),smoothstep(.191,.716,fibres-.31*burn+.084*fat));
bark=mix(bark,lard,rendered*(1.-.46*charred));
bark*=1.-.13*edgeCrust;
bark=mix(bark,vec3(.022,.0073,.005),charred*.976);
float cooked=smoothstep(.118,.827,h+.148*(spot-.421));
vec3 exterior=mix(raw,bark,cooked);
exterior*=clamp(1.+.164*(tiny.b-.483)+.72*sinew+.212*(fleck.g-.5),.56,1.41);
exterior=mix(exterior,vec3(.022,.008,.003),.972*smoothstep(1.29,2.13,h+.22*burn));
// Thermal gradient on both the interactive fracture and the knife.
// The same muscle and fat fields run through the cap and the edge.
float penetration=clamp((uRoast.x+uRoast.y)*.5,0.,2.);
float warm=smoothstep(.243,1.14,penetration);
float tinged=smoothstep(.68,1.64,penetration);
float localDepth=abs(vKLocal.y)+.51*(muscle.a-.521)+.31*(bundle.g-.5);
float cookedLip=smoothstep(4.66-2.081*warm,6.23-1.747*warm,localDepth);
vec3 center=mix(vec3(.551,.224,.206),vec3(.461,.275,.218),tinged);
center=mix(raw,center,clamp(warm+.63*cookedLip,0.,1.));
center=mix(center,vec3(.879,.585,.413),.532*fat*fat+.212*seam);
center*=clamp(.932+1.23*(grain-.419)+.723*sinew+.476*(tiny.g-.53),.41,1.42);
center=mix(center,vec3(.304,.151,.088)*(.71+.47*fibres),cookedLip*.84*toast);
center=mix(center,exterior,smoothstep(4.799,5.99,localDepth)*toast);
diffuseColor.rgb=mix(exterior,center,cut);
float pools=smoothstep(.493,.672,.491*fleck.g+.324*bundle.a+.311*tiny.r+.118*fat);
float juices=smoothstep(.234,.81,.219*pools+.718*fibres+.16*spot+.251*rendered);
float wetmeat=(.196*moisture+1.533*uShine)*(.158*pools+.882*juices)*(1.-.668*charred);
wetmeat=mix(wetmeat,.492*pools+.166*fat,cut);
float relief=.049*fat+.062*folds+.081*sinew+.045*(fleck.g-.5);
// Light catches the raised muscle bundles, with a very shallow trough
// where the steel touched. No geometry noise is added to the whole slab.
relief+=toast*(.27*(spot-.5)+(.259-.129*sideFace)*folds+.085*(fibres-.5)+.057*(tiny.g-.5)
       +.082*rendered-.11*contact-.076*burn)*(1.-cut);
`;function Xs(t,s){const o=G(16777215,.34),e=Ys(t,s);o.envMapIntensity=.79;const n={uRoast:{value:new Wt},uHeld:{value:0},uShine:{value:0},uMuscle:e,uMoist:{value:Ze()},uPoses:{value:Array.from({length:10},()=>new ve)},uMoisture:{value:new Wt(1,1)},uContact:{value:Array.from({length:10},()=>new ve)}};o.customProgramCacheKey=()=>"isle38-muscle-4",o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=`attribute float steakCut;
`+Jo+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),a.fragmentShader=Jo+a.fragmentShader.replace("#include <color_fragment>",Hs).replace("#include <normal_fragment_maps>",`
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
           vec3 wetWindow=buffetFilm(R,.232+.147*charred);
           // A broad, warm return from the pendant, strongest on beads
           // of rendered fat. Occlusion comes from the actual BRDF.
           float pendant=smoothstep(.736,.989,dot(R,vec3(.296,.953,-.064)));
           vec3 amber=vec3(1.,.81,.609)*pendant*(.127+.069*tableHours.z);
           outgoingLight+=(wetWindow*(.315+.714*fresnel)+amber)*wetmeat*wetmeat;
        #endif
        #include <opaque_fragment>
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float bareMeat=.427+.014*toast+.119*charred-.085*rendered-.292*wetmeat+.035*edge;
        roughnessFactor=clamp(mix(bareMeat,.414-.127*wetmeat,cut)+.061*(.47-fleck.g),.219,.678);
      `)};function r(a){n.uRoast.value.set(a.heat[0],a.heat[1]),n.uMoisture.value.fromArray(a.moisture),n.uHeld.value=a.step?(+a.held||0)*(a.face?-1:1):0,n.uShine.value=V(Math.max(...a.heat)*1.05)*a.fat;const i=a.sears.length>10?[...a.sears].sort((l,p)=>p.d-l.d).slice(0,10):a.sears;for(let l=0;l<10;l++){const p=i[l];p&&n.uPoses.value[l].set(F(p.a),q(p.a),p.x,p.z),n.uContact.value[l].set(p?.d||0,p?.f||0,p?.sx||1,p?.sz||1)}}return r(t),{m:o,update:r,sag:n.uHeld}}function So(t,s,o){const e=t%77,n=3.42*Math.exp(-((s-.653-.034*F(e))**2)/.0061)*V(.61+.64*o),r=1.83*Math.exp(-((s-.278)**2)/.008)*V(.33-.7*o),i=(18.92+5.61*s+1.76*q(s*7+e)+.82*qe(6.14*s,o*1.08,e)+r-n)*o+2.07*q(6*s+e)+.67*q(17*s+o*5+e)+.73*qe(12*s,o*3,e)+.35*qe(24*s,o*6,e+5.3);let l=-55.5+111*s;const p=Math.max(0,1-Math.abs(s-.5)*2),c=Math.max(0,Math.abs(o)-.69)/.31,d=Math.max(0,1-Math.abs(o-.21)*4.18);return l+=((.84*q(4*o+e)+2.21*o+7.16*d)*(1-s)+1.16*q(7*o)*s)*(1-p),l+=Math.sign(.5-s)*c*c*4*(1-p)**4,[l,i]}function Co(t,s,o){const e=o%37,n=V((Math.abs(s)-12-.042*t)/8),r=Math.exp(-(((t+.28*s-11)*.151)**2));return 5.29+.523*q(.076*t+.063*s+e)+.381*q(.12*s-.05*t+e)+.669*qe(t*.091,s*.137,e)+.118*qe(t*.24,s*.31,e+.45)+(1.053+.435*q(.274*t+e))*n-.761*r*(1-n)}function Es(t,s,o,e,n){const r=e*.5,a=r+.5,i=[5,14,38][n],l=[8,17,43][n],p=[2,4,8][n],c=[],d=[],u=[],f=[];function m(v,y,w,M=!1){f.push([v,y,M]);const k=c.length/3;for(let z=0;z<=y;z++)for(let S=0;S<=v;S++){const[C,D,P]=w(S/v,z/y),[A,j]=So(o,C,D),R=V(Math.min(C,1-C)*24.3),T=V((1-Math.abs(D))*5.87),Y=2.18*(1-Math.min(R,T))**1.61,L=Co(A,j,o),_=.29*q(.53*A+.39*j+.29*P)+.27*F(.31*A-.71*j+1.24*P)+.22*q(.19*A+.26*j),W=(L-Y)*P+.16*q(.24*A+.17*j),Z=Math.max(0,1-P*P)**.64,X=A+(1-R)*Z*Math.sign(C-.5)*(1.18+_),O=P-.2*q(A*.089+o%6),te=Math.exp(-((A-19+3*P)**2)/14)-.39*Math.exp(-((A-27-2*P)**2)/25),ee=.46*F(.73*A+.2*o+1.39*P)*V(.6-C)+.57*q(.369*A-1.96*P+.4*o),fe=.822*Math.exp(-(O*O)/.053)+.68*te,ye=j+(1-T)*Z*Math.sign(D)*(1.966+_+.54*ee-fe);if(c.push(X,W,ye),d.push((X+56)/112,(ye+27+W*.5)/54),S===v||z===y)continue;const ue=k+(v+1)*z+S,he=ue+1,pe=ue+v+1,je=pe+1;M?u.push(ue,pe,he,he,pe,je):u.push(ue,he,pe,he,je,pe)}}for(const v of[-1,1])m(i,l,(y,w)=>[$(r,a,y),w*2-1,v],v>0),m(i,p,(y,w)=>[$(r,a,y),v,w*2-1],v<0);m(l,p,(v,y)=>[e?a:r,v*2-1,y*2-1],!!e);const h=u.length,g=c.length/3;m(l,p,(v,y)=>[.5,v*2-1,y*2-1],!e);const b=Oe(c,u,d),x=new Uint8Array(c.length/3);if(x.fill(255,g),b.setAttribute("steakCut",new St(x,1,!0)),b.userData.exterior=h,n===2&&Object.assign(b.userData,{count:h,motionGrid:f}),n){const v=b.attributes.normal,y=new Map,w=new ce,M=new ce;for(let k=0;k<c.length;k+=3){if(Math.abs(c[k])<.001)continue;const z=Math.round(c[k]*10)+","+Math.round(c[k+1]*10)+","+Math.round(c[k+2]*10),S=y.get(z);S?S.push(k/3):y.set(z,[k/3])}for(const k of y.values())if(!(k.length<2)){w.set(0,0,0);for(const z of k)w.add(M.fromBufferAttribute(v,z));w.normalize();for(const z of k)v.setXYZ(z,w.x,w.y,w.z)}}return U(t,b,s)}function Vn(t,s,o=!1){const e=E(t),n=K(10081724,.29);if(Ko(e,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Ko(e,K(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])be(e,K(8568739,.38),94,.85,1,0,3.57,r,.3);if(o){const r=ie(1723);de(e,G(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return e}function jn(t,s,o=!1){const e=E(t),n=G(15268340,.09,.39,{transparent:!0,opacity:.15,side:ne,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=u=>{u.vertexShader=`varying vec2 kUV;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      kUV=uv;
    `),u.fragmentShader=`varying vec2 kUV;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const r=E(e);be(r,K(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let u=0;u<(s?3:1);u++)be(r,16775145,.52,.28,7,1+u*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,i=s?9:3,l=U(e,Q(a,i,()=>[0,0,0],!0),n,0,0,0,9);l.frustumCulled=!1,l.userData.handle="peel";const p=U(e,Q(a,1,()=>[0,0,0],!0),G(16318460,.13,.19,{transparent:!0,opacity:.65,side:ne}),0,0,0,10);p.frustumCulled=!1;let c=-1;function d(u){const f=o?1:V(u);if(c===f)return;c=f;function m(h,g){const b=1-f,x=(g-.5)*73,v=126-4.5*Math.max(0,Math.abs(g-.5)*10-4)**2,y=o?21:0;if(h<=b){const D=Math.max(0,Math.abs(g-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),P=.161*q(13.25*h+4.61*g)*q(8.41*g)+2.45*D*F(81.82*g+37.15*h);return[(h-.5)*v,19.55+q(N*h)*(.34*q(5*g)-.8)+P,x]}const w=(h-b)*v,M=7.2+.025*w,k=(b-.5)*v,z=w/M,S=M*q(z),C=M*(1-F(z));return[k+S-w*.09+y,19.7+C+q(x*.9+w*.3)*f*.62-(o?15:0),x]}for(const[h,g,b]of[[l,i,!1],[p,1,!0]]){const x=h.geometry.attributes.position;for(let v=0;v<=g;v++)for(let y=0;y<=a;y++)x.setXYZ(v*(a+1)+y,...m(y/a,b?.986+.014*v:v/i));x.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...m(1,.81)),r.rotation.z=f*126/(7.2+.025*f*126)}return d(0),d}function Gs(t=2){const{root:s,base:o}=ot("薄荷色生食托 · 余膜");return Vn(o,t,!0),jn(o,t,!0),s}function Qo(t,s){const o=t.onBeforeCompile,e=t.customProgramCacheKey();return t.customProgramCacheKey=()=>e+"-flex",t.onBeforeCompile=n=>{o(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},t}function en(t,s,o){const e=E(t),{m:n,update:r,sag:a}=Xs(s,o),i=[],l=[];for(let d=0;d<2;d++){const u=Re(e,s,d);if(!u)continue;const f=Es(u,n,s.seed,d,o);if(f.userData.preserved=!0,s.removed?.length){const m=f.geometry.attributes.position;for(let h=0;h<m.count;h++){const g=m.getX(h),b=m.getY(h),x=m.getZ(h),v=V(1-Math.abs(g)*.32);if(v===0)continue;const y=.412+.262*qe(.86,b*.39,x*.33)+.316*qe(1.63,b*.15,x*.063);m.setX(h,g+(d?1:-1)*v*(y+.36*V((Math.abs(b)-3)*.4))),m.setY(h,b*(1-.042*v))}f.geometry.computeVertexNormals()}if(l.push(f),o>0){const m=ie(s.seed+193*d);de(u,Qo(G(16768931,.49),a),o===2?8:3,()=>{const[h,g]=So(s.seed,d*.5+(d===0?.29:.015)+m()*.19,m()*.47-.236);return[h,Co(h,g,s.seed)+.19,g,.55,.31,1.28,m()*.2,m()*N,m()*.26]},6);for(let h=0;h<2;h++){const g=de(u,Qo($s(),a),o===2?15:4,()=>{const[b,x]=So(s.seed,d*.5+.03+m()*.43,m()*1.55-.775),v=.17+m()**2*.73;return[b,(Co(b,x,s.seed)+.062)*(h?1:-1)+.16*q(.24*b+.17*x),x,v*1.19,.325*v,v*.759,0,m()*N]},6,3);i.push({drops:g,k:h})}}}if(l.length===2){Zs(l[0],l[1]);for(const d of l)d.geometry.setDrawRange(0,d.geometry.userData.exterior);t.userData.openCut=()=>{for(const d of l)d.geometry.setDrawRange(0,1/0)}}const p=[0,0];if(s.step)for(const d of l){d.geometry.computeBoundingBox();const{min:u,max:f}=d.geometry.boundingBox;p[0]=Math.max(p[0],-u.y),p[1]=Math.max(p[1],f.y)}let c=0;return t.userData.lift=d=>{a.value=c*d},d=>{c=d.step?d.face?-1:1:0,r(d);const u=V((d.heat[0]+d.heat[1])*.5);e.rotation.x=To(d),e.scale.set(1-.05*u,1+.065*u,1-.085*u),e.position.y=s.step?p[d.face?1:0]*e.scale.y:7.07+.42*u;for(const{drops:f,k:m}of i)f.visible=d.heat[m]>.145,f.material.opacity=V((d.heat[m]-.14)*1.42,0,.81)*V(d.fat*2.62)}}function Os(t,s=2){const{root:o,base:e}=ot("雪花牛小排");if(t.displayStack){for(let l=0;l<3;l++){const p=E(e,(1-l)*8,3.2+l*10.7,(1-l)*29);p.rotation.y=(l-1)*.16,p.rotation.x=.129+.05*l;const c={...t,seed:t.seed+l};en(p,c,Math.min(1,s))(c)}return o}const n=E(e),r=en(n,t,s);s===2&&t.step&&(o.userData.reviewCut=l=>dt(o,p=>!p.userData.fx,l,p=>p.geometry.attributes.steakCut?({steakCut:c},d)=>{c.buf[d]=255}:null)),o.userData.biteEffect=n.userData.openCut,o.userData.lift=n.userData.lift;const a=!t.step;let i;return a&&(Vn(e,s),i=jn(e,s),n.position.y=3.55,o.userData.setProgress=i),o.userData.update=l=>{+l.id==73&&(r(l),i&&i(l.progress||0))},o.userData.update(t),o}function Zs(t,s){const o=new Map,e=new ce,n=new ce;for(const r of[t,s]){const{position:a,normal:i}=r.geometry.attributes;for(let l=0;l<a.count;l++){if(Math.abs(a.getX(l))>.002||Math.abs(i.getX(l))>.72)continue;const p=Math.round(a.getY(l)*1e3)+","+Math.round(a.getZ(l)*1e3);if(r===t)o.set(p,[i,l]);else if(o.has(p)){const[c,d]=o.get(p);e.fromBufferAttribute(i,l).add(n.fromBufferAttribute(c,d)).normalize(),c.setXYZ(d,e.x,e.y,e.z),i.setXYZ(l,e.x,e.y,e.z)}}}}function $s(){const t=G(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return t.customProgramCacheKey=()=>"isle38-beef-fat",t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},t}const Yt=new WeakMap,xt=8;function Ka(t,s,o,e=!1){if(!o||t.step||!Number.isFinite(o.x+o.z))return;const n=Math.cos(s.angle),r=Math.sin(s.angle),a=(o.x-s.x)*1e3,i=(o.z-s.z)*1e3,l=(a*n-i*r)/.93,p=(a*r+i*n)*(t.face?-1:1)/.92,c=Math.max(1,Math.hypot((l-2)/32,(p-1)/18)),d=[Math.round(2+(l-2)/c),Math.round(1+(p-1)/c)],u=e?d:Yt.get(t)?.end??d;Yt.set(t,{from:u,end:d})}function Do(t){return[[-11,-5],[-8,3],[-3,6],[-1,-3],[3,1],[6,5],[8,-2],[12,-5]][t]}function Ja(t,s){const o=t.negi74??(t.negi74=[]),e=Yt.get(t);for(let n=o.length;n<xt;n++){const r=(n+.126)/xt;if(t.progress<r)break;let a;if(e&&r>=s){const i=Math.min(1,(r-s)/Math.max(1e-4,t.progress-s));a=e.from.map((l,p)=>Math.round(l+(e.end[p]-l)*i))}o.push(a??Do(n))}e&&(e.from=e.end),t.progress>=1&&Yt.delete(t)}function Ks(t,s){const o=[];function e(n){if(n.visible){if(n.userData.part===s){o.push(n);return}for(const r of n.children)e(r)}}return e(t),o}function Qa(t,s){const o=new Ct;t.updateWorldMatrix(!0,!0);const e=new Ve().copy(t.matrixWorld).invert(),n=new Ve,r=new ce;for(const l of Ks(t,s))l.traverseVisible(p=>{if(!p.geometry||p.userData.fx)return;n.multiplyMatrices(e,p.matrixWorld);const c=p.geometry.attributes.position;for(let d=0;d<c.count;d++)p.isMesh?p.getVertexPosition(d,r):r.fromBufferAttribute(c,d),o.expandByPoint(r.applyMatrix4(n))});if(o.isEmpty())return null;const a=o.getCenter(new ce),i=o.getSize(new ce);return{center:{x:a.x,y:o.min.y,z:a.z},size:[i.x,i.z,i.y].map(l=>Math.max(.002,l))}}function Js(t,s){const o=new jo;if(o.name=t.name+" · 分切",s.empty)return o;function e(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const i of[...a.children])e(i)||a.remove(i);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!e(t))return o;const n=new Ct;t.updateWorldMatrix(!0,!0);const r=new ce;if(t.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let i=0;i<a.geometry.attributes.position.count;i++)a.isMesh?a.getVertexPosition(i,r):r.fromBufferAttribute(a.geometry.attributes.position,i),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);t.position.set(-a.x,-n.min.y,-a.z)}return o.add(t),o.userData={...t.userData},o}function Qs(t){const s=Math.max(.27,Math.hypot(t.vx,t.vy,t.vz));return V(Math.sqrt(t.rate*1e-6/(Math.PI*s)),.001,.009)}function er(t=!1){const s=G(16755752,.14,.017,{side:ne,transparent:!0,opacity:.97,envMapIntensity:1.21}),o=new ve,e=new ve,n=new ve(0,1,1,Number(t));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,i=1)=>{const l=r.color??16753178,p=l===14349311||l===14349815,c=l>>>16&255,d=l>>>8&255,u=l&255,f=V((c-u-73)/142)*V((d-60)/71);s.color.setHex(l),s.opacity=p?.54:.945,s.emissive.copy(s.color).multiplyScalar(p?.064:.156),o.set(r.x||0,r.y||0,r.z||0,a||0),e.set(r.vx||0,r.vy||0,r.vz||0,V((r.rate||0)/98)),n.set(Number(p),f,i,Number(t))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:o},r.uniforms.uJetVelocity={value:e},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:Ze()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const An=[[1.31,.341,.002,.972,1.53],[.711,.867,.941,.118,.076],[.734,.211,.026,.635,1.1],[.51,.0012,.014,.995,2.71],[1.12,.21,.117,.568,1.34],[.928,.898,.746,.24,.261],[.953,.822,.658,.991,1.66],[.47,.149,.041,.931,1.26],[.227,.348,.038,.953,2.59],[.131,.022,.005,.918,3.86],[.575,.196,.417,.972,1.96],[.337,.092,.023,.945,1.82]],{min:mt,max:bt,sqrt:co,round:tr}=Math;function or(t){let s=0,o=0,e=0,n=0,r=0,a=0;for(let u=0;u<12;u++){const f=t[u]||0;if(!f)continue;const m=An[u],h=f*m[4];r+=h,s+=f,o+=m[0]*h,e+=m[1]*h,n+=m[2]*h,a+=m[3]*f}if(s<=0)return[1,1,1,0];const i=(t[1]+t[5]*.68)/s,l=(t[6]+t[7]+t[8]+t[10]+t[11])/s,p=mt(.998,a/s+.307*co(bt(0,i*(1-i)))+.288*co(bt(0,l*(1-l)))),c=1+mt(.187,.28*i),d=u=>co(bt(0,mt(1,u*c/(1.5*r))));return[d(o),d(e),d(n),p]}const jt=192,nr=t=>t.reduce((s,o)=>s+o,0);function sr(){const t=new Uint8Array(4*jt),s=new pt(t,jt,1);s.minFilter=s.magFilter=zt;const o={cordial:{value:s},veils:{value:Ze()},eddy:{value:new ce}};let e,n,r,a,i,l,p;function c(u){const f=u.strata||[An.map((x,v)=>u.liquid[97+v]||0)],m=f.map(or),h=Ue(u,0)*1e3-11,g=[];let b=0;for(const[x,v]of f.entries()){if(b+=nr(v),x===f.length-1)break;const y=b/u.ml,w=u.ice?Math.max(0,11.85*u.ice+y*u.ml-u.ml*.73)*Math.min(y/.82,1):0,M=b+mt(w,u.ice*11.85)+(u.lime?7.1*y:0);g.push((Ue({id:98,ml:M},0)*1e3-11)/h)}for(let x=0;x<jt;x++){const v=(x+.5)/jt,y=m[0].slice();for(let w=0;w<g.length;w++){const M=mt(.142,23/(h+40),.35*((g[w+1]??1)-(g[w-1]??0))),k=bt(0,mt(1,.5+.5*(v-g[w])/bt(M,.009))),z=k*k*(3-2*k);for(let S=0;S<4;S++)y[S]+=(m[w+1][S]-y[S])*z}for(let w=0;w<4;w++)t[x*4+w]=tr(255*y[w])}s.needsUpdate=!0}function d(u){(e!==u||r!==u.ml||n!==u.strata||a!==u.ice||i!==u.lime||l!==u.sipCount||p!==u.churn)&&(c(u),e=u,n=u.strata,a=u.ice,i=u.lime,r=u.ml,l=u.sipCount,p=u.churn),o.eddy.value.set(u.jet||0,u.swirl||0,(u.strata?.length||1)-1)}return{uniforms:o,update:d,lens:s}}const rr=`
uniform sampler2D cordial;
uniform sampler2D veils;
uniform vec3 eddy;
`,ar=`
  // Refraction through the cylindrical side displaces a second ray.
  // Turbulence is confined to the interface and its short falling plume.
  vec3 unitPos=vec3(vWetPos.xz,level);
  vec2 polar=vec2(.87*unitPos.x+.559*unitPos.y,level);
  vec2 drift=vec2(3.5*eddy.y,1.6*pulse);
  vec2 locus=polar+drift*vec2(sin(t*3.),cos(t*2.3));
  float leftFace=smoothstep(-34.,28.,polar.x);
  vec3 rind=texture2D(veils,(vec2(locus.x,level)*vec2(.0042,.0073))+.475).rgb;
  vec2 err=vec2(.013*(rind.r-.5),-.009*(rind.g-.5));
  vec3 swirl=texture2D(veils,locus*vec2(.00135,.0014)+err+.5).rgb;
  float yWarp=(rind.r-.52)*.018+(swirl.r-.47)*(.1+.34*eddy.y);
  float injection=eddy.x*fingers*exp(-depth*.017);
  float first=1.-rel+injection*(.352+.71*swirl.r);
  float fall=smoothstep(.21,.77,swirl.r*.85+.15*rind.r);
  first+=.018-.049*fall+.029*leftFace;
  float sight=clamp(first+yWarp,0.,1.);
  float thickness=clamp(windowF,.06,1.);
  float ray=sight-.094*thickness*(.25+.82*swirl.r);
  vec4 layerInk=texture2D(cordial,vec2(sight,.5));
  vec4 otherInk=texture2D(cordial,vec2(ray,.5));
  vec4 tint=mix(layerInk,otherInk,.38);
  float cloudiness=smoothstep(.65,.96,tint.w);
  float cooler=1.-cloudiness;
  float heel=smoothstep(.11,.81,rel)*(.42+.58*smoothstep(.15,.91,rel));
  float filmGrain=(rind.b-.5)*.022+(rind.g-.5)*.049;
  float gleam=.74+.19*leftFace+.112*rind.r-.28*heel;
  vec3 channel=tint.rgb*tint.rgb*1.5;
  float limitInk=smoothstep(.11,.41,tint.a);
  vec3 pane=mix(vec3(.79,.91,.974),channel,limitInk);
  float gleamDepth=.57*edge*cooler+.12*layerInk.a;
  surface=pane*gleam*(1.+filmGrain);
  surface*=vec3(1.,1.-.21*heel*limitInk,1.-.26*heel*limitInk);
  surface+=channel*gleamDepth*vec3(.23,.36,.63);
  surface+=vec3(.84,.61,.32)*milk*foam*(.156+.38*rind.r);
  opacity=tint.a+edge*cooler*.22+.15*foam*milk;
  float juiceCloud=smoothstep(.138,.91,tint.a);
  #ifdef SURFACE
    surface+=vec3(.059,.038,.023)*cooler;
    surface=mix(surface,vec3(.912,.842,.79),meniscus*.368);
    surface+=vec3(.398,.387,.316)*ripple*cooler;
    opacity+=.157+meniscus*.327+foam*.089;
  #endif
  orange=0.;
  sodaWall=1.-.709*cloudiness;
  bodyInk=0.;
  opacity=clamp(opacity,.116,.999);
`,cr=`
  #ifndef SURFACE
    // Amber window light is strongest on the far side of the drink.
    vec3 probe=(vec4(normal,0.)*viewMatrix).xyz;
    float lit=.48+.52*smoothstep(-.6,.77,-probe.x+.19*probe.z);
    float sunbeam=pow(max(0.,dot(probe,normalize(vec3(-.74,.05,.67)))),9.);
    float ground=float(vWetPos.y>10.)*(1.-smoothstep(11.,26.,vWetPos.y));
    float heelFog=ground*(.55+.45*rind.r);
    vec3 warmRay=channel*vec3(1.,.819,.443);
    vec3 hue=channel*(.42+.58*lit)+warmRay*sunbeam;
    float flash=.117+.253*cooler+.057*edge;
    #ifdef ISLE_DINING
      flash*=1.-.14*tableHours.y-.44*tableHours.z;
    #endif
    outgoingLight+=hue*flash*juiceCloud;
    outgoingLight*=1.-.286*heelFog-.39*edge;
    outgoingLight.gb*=vec2(1.-.12*limitInk,1.-.37*limitInk);
    outgoingLight+=vec3(.25,.21,.136)*heelFog*cooler;
  #endif
`,{ceil:Ee,min:Se,max:ze,sqrt:ht,hypot:tn,floor:Qe,round:He}=Math,lt=t=>Se(1,ze(0,t)),ir=272,Ge=44,ft=new Map;class lr{constructor(s=ir){this.n=s,this.pitch=s/(Ge*2),this.bytes=new Uint8Array(4*s*s),this.back=new Uint8Array(4*s*s),this.mark=0}replay(s){const o=this.n+JSON.stringify(s.layers),e=ft.get(o);if(e)this.bytes.set(e);else{this.bytes.fill(0);for(const n of s.layers)this.stroke(n);s.layers.length&&this.remember(s)}return this.mark++,this}remember(s){const o=this.n+JSON.stringify(s.layers);ft.has(o)||(ft.size===9&&ft.delete(ft.keys().next().value),ft.set(o,this.bytes.slice()))}stroke(s,o=0){const{path:e,tool:n,size:r}=s;if(e?.length){if(!o){const[a,i]=e[0];n==="milk"?this.push(a,i,11.7*r,0,0):n!=="stylus"&&this.line(s,a,i,a,i,1)}for(let a=Math.max(1,o);a<e.length;a++){const[i,l,p=1]=e[a],[c,d]=e[a-1],u=i-c,f=l-d,m=tn(u,f);if(!(m<.01))if(n==="milk"){const h=Se(19,Ee(m/2.86)),g=m/h,b=ht(g*(2.71+5.84*p)*(.5+.5*r));for(let x=1;x<=h;x++)this.push(c+u*x/h,d+f*x/h,b,u/m,f/m)}else if(n==="stylus"){const h=Se(27,Ee(m/2.13));for(let g=1;g<=h;g++)this.pull(c+u*g/h,d+f*g/h,u/h,f/h,p,r)}else this.line(s,c,d,i,l,p)}this.mark++}}copyRect(s,o,e,n){const r=this.n*4,a=this.bytes,i=this.back;for(let l=ze(e,0);l<=Se(this.n-1,n);l++){const p=r*l+ze(s,0)*4,c=r*l+Se(o+1,this.n)*4;i.set(a.subarray(p,c),p)}}fetch(s,o,e){const n=this.n,r=this.back,a=this.bytes;o=Se(n-1.002,ze(0,o)),e=Se(n-1.002,ze(0,e));const i=Qe(o),l=Qe(e),p=n*4,c=4*(i+n*l),d=c+p,u=o-i,f=e-l,m=(1-f)*(1-u),h=u*(1-f),g=(1-u)*f,b=u*f;for(let x=0;x<4;x++)a[s+x]=He(m*r[c+x]+h*r[c+x+4]+g*r[d+x]+b*r[d+x+4])}push(s,o,e,n,r){const a=this.n,i=this.pitch,l=(s+Ge)*i-.5,p=(o+Ge)*i-.5,c=e*i,d=c*2.81+i*3.72,u=c*c,f=ze(0,Qe(l-d)),m=Se(a-1,Ee(l+d)),h=ze(0,Qe(p-d)),g=Se(a-1,Ee(p+d));this.copyRect(f-2,m+2,h-2,g+2);const b=this.bytes,x=(.694+.062*e)*i,v=n!==0||r!==0;for(let y=h;y<=g;y++)for(let w=f;w<=m;w++){const M=w-l,k=y-p,z=4*(y*a+w),S=M*M+k*k;if(S>=d*d)continue;const C=n*M+r*k,D=r*M-n*k,P=ht(1e-5+S),A=lt(1-P/d),j=A*A*(3-2*A),R=v?ht(.78*D*D+1.42*C*C):P,T=j*Se(.947,1-ht(ze(0,1-2.37*u/(S+u*.71)))),B=c*.245*j;this.fetch(z,w-M*T-n*B,y-k*T-r*B);const Y=lt(.5+(c-R)/x),L=Y*Y*(3-2*Y),_=lt(1.32-2.41*Math.abs((R-c)/ze(i*2.1,.56*c)-.31));b[z]=He(b[z]*(1-L)*(1-(v?.438:.876)*_)+254*L),b[z+1]=He((b[z+1]+(105-b[z+1])*_)*(1-L)),b[z+2]=He(b[z+2]*(1-L)),b[z+3]=He(b[z+3]*(1-L))}}pull(s,o,e,n,r,a){const i=this.n,l=this.pitch,p=(s+Ge)*l-.5,c=(o+Ge)*l-.5,d=(2.51+1.34*r)*a*l,u=tn(e,n),f=e/u,m=n/u,h=(u+7.21)*l+d*2.08,g=ze(0,Qe(p-h)),b=Se(i-1,Ee(p+h)),x=ze(0,Qe(c-h)),v=Se(i-1,Ee(c+h)),y=Ee(l*u)+2;this.copyRect(g-y,b+y,x-y,v+y);for(let w=x;w<=v;w++)for(let M=g;M<=b;M++){const k=(M-p)*f+(w-c)*m,z=(M-p)*m-(w-c)*f,S=z*z/(d*d)+k*k/(1.46*d+l*u)**2;if(S>5)continue;const C=l*(.486+.275*r)*ze(0,(1.037-.2*S)/(1+1.36*S));this.fetch(4*(w*i+M),M-e*C,w-n*C)}}line(s,o,e,n,r,a){const{tool:i,size:l}=s,p=i==="crema",c=i==="dust"||i==="matcha",d=this.n,u=this.pitch,f=u*l*(c?6.6:p?1.384:1.084)*(.46+.52*a),m=(o+Ge)*u-.5,h=(e+Ge)*u-.5,g=(n+Ge)*u-.5,b=(r+Ge)*u-.5,x=g-m,v=b-h,y=ze(1e-4,x*x+v*v),w=ze(0,Qe(Se(m,g)-f-3)),M=Se(d-1,Ee(ze(m,g)+f+3)),k=ze(0,Qe(Se(h,b)-f-3)),z=Se(d-1,Ee(ze(h,b)+f+3)),S=this.bytes;for(let C=k;C<=z;C++)for(let D=w;D<=M;D++){const P=lt(((D-m)*x+(C-h)*v)/y),A=ht((D-m-P*x)**2+(C-h-P*v)**2),j=4*(C*d+D);if(c){const R=lt(1-A/f),T=j+(i==="dust"?2:3);S[T]=ze(S[T],He(251*R**.54))}else{const R=lt(.5+(f-A)/(u*.632+.562)),T=R*R*(3-2*R);S[j]=He(S[j]*(1-T)+(p?0:254*T)),S[j+1]=He(S[j+1]*(1-T)),S[j+2]=He(S[j+2]*(1-T)),S[j+3]=He(S[j+3]*(1-T))}}}}function Jt(t,s,o,e,n,r,a,i,l=3,p=!1){const c=[],d=[],u=[],f=[],m=p&&a>=32?[]:null;function h(v,y,w,M,k){const z=c.length/3;m&&m.push([v,y,M]);for(let S=0;S<=y;S++)for(let C=0;C<=v;C++){const[D,P,A]=w(C/v,S/y),j=n(D,P,A);if(c.push(...j),r&&d.push(...r(D,P,A,k,j)),f.push(D,(P+1)*.5),C===v||S===y)continue;const R=z+S*(v+1)+C,T=R+1,B=R+v+1,Y=B+1;M?u.push(R,B,T,T,B,Y):u.push(R,T,B,T,Y,B)}}for(const v of[-1,1])h(a,i,(y,w)=>[$(o,e,y),w*2-1,v],v>0,v),h(a,l,(y,w)=>[$(o,e,y),v,w*2-1],v<0,2*v),(!p||(v<0?o===0:e===1))&&h(i,l,(y,w)=>[v>0?e:o,y*2-1,w*2-1],v>0,3*v);const g=u.length,b=c.length/3;p&&h(i,l,(v,y)=>[o===0?e:o,v*2-1,y*2-1],o===0,o===0?3:-3);const x=Oe(c,u,f,r?d:null);return p&&Object.assign(x.userData,{count:g,vertices:b}),m&&(x.userData.motionGrid=m),U(t,x,s)}function _n(t){const s=new Map,o=oe(),e=oe();for(const n of t){let i=function(c){const d=Math.round(1e3*r.getX(c))+","+Math.round(1e3*r.getY(c))+","+Math.round(1e3*r.getZ(c));s.has(d)||s.set(d,[]),s.get(d).push([a,c])};const{position:r,normal:a}=n.attributes,{vertices:l,motionGrid:p}=n.userData;if(p){let c=0;for(const[d,u]of p){if(c>=l)break;for(let f=0;f<=u;f++){if(!f||f===u)for(let m=0;m<=d;m++)i(c+m);else i(c),i(c+d);c+=d+1}}}else for(let c=0;c<l;c++)i(c);t.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){o.set(0,0,0);for(const[r,a]of n)o.add(e.fromBufferAttribute(r,a));o.normalize();for(const[r,a]of n)r.setXYZ(a,o.x,o.y,o.z)}}function io(t,s,o,e,n=26,r=5){const a=Q(n,r,(i,l)=>{const[p,c,d]=o(i),[u,f,m]=o(Math.max(0,i-.003)),[h,g,b]=o(Math.min(1,i+.003)),x=oe(h-u,g-f,b-m).normalize(),v=oe(-x.z,0,x.x).normalize(),y=oe().crossVectors(v,x).normalize(),w=typeof e=="function"?e(i):e;return oe(p,c,d).addScaledVector(v,w*F(l*I)).addScaledVector(y,w*q(l*I)).toArray()},!0);return U(t,a,s)}function $e(t,s,o){const{root:e,base:n}=ot(s),r=E(n,0,o,0),a=[],i=[o,o,o,o];function l(){const p=[];r.traverse(f=>{f.geometry?.userData.vertices&&p.push(f.geometry)}),p.length&&(_n(p),e.userData.biteEffect=()=>{for(const f of p)f.setDrawRange(0,1/0)});const c=Ns(r,t,i),d=+t.id,u=new Ct().setFromObject(r,!0);if(!u.isEmpty()){const f=o-u.min.y*1e3,m=u.max.y*1e3-o,h=-u.min.z*1e3,g=u.max.z*1e3;i.splice(0,4,...d===76?[f,g,m,h]:[f,m,g,h])}return e.userData.update=(f,m=0)=>{if(+f.id!==d)return;const h=d===78&&f.face===2&&!f.grilling&&!f.held;r.rotation.x=h?0:To(f),r.position.y=i[h?0:f.face]??o,c(f);for(const g of a)g(f,m);if(d===74||d===76||d===77){const g=Math.abs(q(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(i[f.face]??o)*g}},e.userData.setProgress=f=>e.userData.update({...t,progress:f}),e.userData.update(t),e}return{root:e,base:n,body:r,finish:l,updates:a,rest:i}}function Ht(t,s,o,e=14,n=0,r=0,a=0){const i=we(t,s,o,e,n,r,a);return i.rotation.z=-N/2,i}function Ie(t,s,o=18,e=5){const n=new kt(t.map(r=>oe(...r)));return new Ro(n,o,s,e,!1)}function fr(){if(typeof document>"u")return Be(new pt(new Uint8Array([195,87,81,255]),1,1));const t=document.createElement("canvas");t.width=t.height=1;const s=t.getContext("2d");s.fillStyle="#c35751",s.fillRect(0,0,1,1);const o=Be(new qn(t));o.name="牛舌 · 斜切肌束",o.colorSpace=Mn,o.flipY=!1;const e=new Image;return e.onload=()=>{o.image=e,o.needsUpdate=!0},e.src=new URL(""+new URL("lingual-B7NPYoXh.webp",import.meta.url).href,import.meta.url).href,o}const ur=fr(),mr=`
    float scored=jointVein.r;
    float tissue=jointVein.g;
    float mark=jointVein.b;
    vec3 localCut=jointCoord.xyz;
    qCut=jointCoord.w;
    float edge=max(abs(localCut.y),abs(2.*localCut.x-1.));
    float side=smoothstep(.78,1.,edge);
    float heat=smoothstep(.06,.98,qStrength);
    float fine=(qDetail.r-.514)*.33+(muscle.g-.479)*.31;
    float density=mix(diffuseColor.g,.089+.135*(muscle.r-.49),.86*side);
    vec3 flesh=texture2D(qField,(qSkin.xy+qSkin.z*vec2(.04,.65))*vec2(.028,.031)).rgb;
    float capillary=clamp(density*1.25+fine*.443+.326*tissue,.0,.8);
    float fat=clamp(.057+.626*tissue+.56*capillary,.0,.85);
    vec3 lean=vec3(.481,.089,.073)+vec3(.142,.054,.049)*(mark-.6);
    vec3 raw=mix(diffuseColor.rgb,lean,.219+.624*max(side,.71*qCut));
    raw=mix(raw,vec3(.91,.647,.426),.32*tissue+.048*(1.-side)+.07*capillary);
    raw*=vec3(1.-.217*side,1.-.274*side,1.-.281*side)*(1.-.31*scored);
    raw*=1.+.286*(qFieldV.r-.5)+.57*fine;
    float pressureShade=clamp(.71*pressure+.32*mark+.36*capillary,.0,1.);
    float crust=smoothstep(.45,.71,.74*qFieldV.r+.139*muscle.r+.151*qDetail.r+.121*scored+.071*side);
    float charred=smoothstep(.46,.83,crust+.5*qShade+.142*scored)*heat;
    float islands=smoothstep(.219,.791,pressureShade+.39*(flesh.g-.52));
    vec3 crustColor=mix(vec3(.189,.046,.021),vec3(.456,.132,.047),islands);
    crustColor=mix(crustColor,vec3(.698,.373,.184),fat*.45);
    // The pale tissue renders unevenly. A little fat stays around
    // the shoulder, and the softer ridges brown before the low points.
    float marrow=smoothstep(.686,.922,1.47*tissue+.47*flesh.g+.54*qFieldV.r+.128*mark);
    crustColor=mix(crustColor,vec3(.85,.496,.23),.364*marrow);
    crustColor*=1.-.207*side-.227*scored;
    crustColor=mix(crustColor,vec3(.077,.011,.004),min(.95,.77*crust+.92*qShade+.23*scored));
    float browned=smoothstep(.546,.726,.596*flesh.g+.277*qFieldV.r+.128*muscle.g+.09*side+.063*scored);
    crustColor=mix(crustColor,vec3(.055,.009,.003),browned*.791);
    crustColor*=1.+fine+.32*(mark-.514);
    vec3 flank=mix(raw,crustColor,heat);
    flank=mix(flank,vec3(.033,.004,.002),smoothstep(1.19,2.11,qStrength));
    // A knife exposes dark rose meat core at medium heat. Only a thin
    // band near the cooked outside picks up the colour of the contact.
    float cooked=smoothstep(.33,1.,.5*(qHeat.x+qHeat.y));
    vec3 cut=mix(raw,vec3(.493,.146,.119)+vec3(.139,.188,.143)*capillary,cooked);
    cut=mix(cut,vec3(.396,.193,.122),smoothstep(1.14,1.82,.5*(qHeat.x+qHeat.y))*.87);
    float wick=clamp(1.+.65*(qFieldV.r-.499)+fine*1.14+.58*(muscle.r-.48),.73,1.34);
    cut*=wick;
    float rind=smoothstep(.876,1.011,max(abs(localCut.z),edge)+fine*.51);
    diffuseColor.rgb=mix(flank,cut,qCut*(1.-.993*rind*heat));
    float oil=smoothstep(.433,.595,.276*qFieldV.g+.191*muscle.g+.129*qDetail.r+.439*qFieldV.r+.051*capillary+.054*scored);
    oil=mix(oil*(.67+.58*heat-.255*charred),.45+.49*oil,qCut);
    oil=clamp(oil+.204*marrow+.102*pressure-.19*browned,0.,1.);
    float meatH=mix(.13*(qFieldV.r-.49)+.026*(qDetail.g-.47)+.043*(capillary-.21)+.085*(flesh.r-.49)+.037*marrow-.051*browned
      -.037*qShade,.062*(wick-.99),qCut);
`,{sin:on,cos:lo,abs:yt,max:Rn,min:pr}=Math,dr=t=>t*t;function J(t,s,o){const e=V((o-t)/(s-t));return e*e*(3-2*e)}function Qt(t){return s=>{const o=s*(t.length-1),e=Math.min(t.length-2,Math.floor(o)),n=o-e,r=t[Rn(e-1,0)],a=t[e],i=t[e+1],l=t[pr(e+2,t.length-1)],p=n*n*(3-2*n),c=.5*n*(1-n);return a.map((d,u)=>d+(i[u]-d)*p+c*((1-n)*(i[u]-r[u])-n*(l[u]-d)))}}const hr=`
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
    #else
        vec3 raw=mix(vec3(.168,.013,.014),vec3(.569,.079,.059),vary);
        vec3 mahogany=vec3(.079,.016,.006);
        vec3 toast=vec3(.277,.072,.028);
        vec3 heart=mix(vec3(.318,.065,.068),vec3(.577,.214,.141),vary);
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
`;function Wo(t,s=!1){const o=!t&&!s,e=re(16777215,{grain:o?.145:.287,wet:o?.334:.33,scale:1.147,dots:o?.029:.062,roasted:7418645,grate:s?.878:t?.948:1.17,pigment:.93,toast:.23,joint:o?mr:hr,extra:{vertexColors:!0,map:o?ur:null}}),n=e.onBeforeCompile;return e.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":t?"lamb":"tongue"),e.onBeforeCompile=r=>{n(r),r.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 jointCoord=joint; jointVein=seam;`),r.fragmentShader=`varying vec4 jointCoord; varying vec3 jointVein;
`+(s?`#define TONTORO
`:t?`#define RIB_EYE
`:"")+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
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
    `)},e}function Uo(t,s,o,e,n,r,a=!1){const i=[],l=[],p=new H(a?14255992:r?11352366:12407638),c=new H(16174762),d=new H;let u;const f=(x,v,y)=>(u=o(x,v,y),u.p),m=(x,v,y,w)=>{const M=yt(w)===3&&yt(.5-x)<1e-5;if(i.push(x,v,y,M?1:0),l.push(u.dent||0,u.fat||0,u.mark??.47),!r&&!a){const k=.952+.112*u.mark-.197*u.dent,z=.876+.192*yt(y)**4+.312*u.fat;return[k,k*z,k*z*.956]}return d.copy(p).lerp(c,u.fat||0).multiplyScalar(.811+.338*(u.mark??.47)-.419*(u.dent||0)).toArray()},h=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],g=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],b=Jt(t,s,e*.5,e*.5+.5,f,m,h,g,(a?[2,4,8]:[3,6,12])[n],!0);if(!a&&!r){const{position:x,uv:v}=b.geometry.attributes;for(let y=0;y<x.count;y++){const w=x.getX(y),M=x.getZ(y),k=x.getY(y);v.setXY(y,.5+(w-.412*k)/100,.5+(M+.81*k)/76)}}return b.geometry.setAttribute("seam",new le(l,3)),b.geometry.setAttribute("joint",new le(i,4)),b.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",b}function Yo(t,s){return s!==2||(t.userData.reviewCut=o=>dt(t,e=>!e.userData.fx,o,e=>e.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),t}function Ft(t,s,o){return(on(.362*s+.076*o+.013*t)+.751*lo(.139*s-.597*o-.217*t))*.436+.261*lo(.856*s+.449*o)+.156*on(.724*o-1.13*s)+.091*lo(1.786*s+.989*o)}function Ho(t,s,o){return Rn(J(.804,1,yt(s)),J(.879,1,yt(2*t-1)))*(1-.091*dr(o))}const{abs:Pe,sin:Me,cos:Le,max:nn,min:Lt}=Math;function gr(t){const s=Qt([[-42,-1.9,3.2,3.67],[-39.6,-1.5,9.62,5.54],[-33,-.1,15.89,6.42],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.34,26.23,8.08],[25,-.57,24.57,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),o=t.seed%359*.017;return(e,n,r)=>{const[a,i,l,p]=s(e),c=Ho(e,n,r),d=1-r*r,f=(1-J(.014,.135,Pe(e-.5)))*(.873*Me(5.167*n+1.32*r+.415)+.577*Le(11.2*n-3.716*r)+.436*Me(29.817*n+.965*r)+.188*Me(41.62*n+5.371*r)),m=J(1e-4,.184,Lt(e,1-e)),h=a+f+m*n*(1.81*Me(5.32*e+o)+1.04*Le(n*3.43))+.64*c*d*(2*e-1),g=i+n*(l+.37*d*c)+.47*Me(h*.316+n*2.57)+.73*Le(h*.137+o*.73),b=Ft(o,h,g),x=Math.hypot((h-5+1.86*b)*.032,(g-2.7+.91*b+.126*h)*.045),v=Pe(x+.086*Me(g*.264+h*.051)+.037*Le(.371*h)-1),y=.253*(1-J(.001,.059,v))*J(.034,.78,Me(g*.132+.734)+.52*b)+.052*J(.69,.988,x)+.11*J(.887,.998,Pe(n))*(.51+.35*b),w=h+.347*g+.414*Me(.137*g)+.186*b,M=r>0?Lt(Pe(w+12),Pe(.67*(h+15.7)-.704*g+.21*b)+.043):Lt(Pe(w-4.84+.069*g),Pe(w-26.84-.142*g)+.095,Pe(w+19.52-.208*g)+.036),z=(r>0?1-J(7.8,19.6,Math.hypot(h+13.2,g+.37)):1-J(.389+.161*Me(.118*h),.938,Pe(n-.231*Me(h*.12))))*J(.274,.967,Pe(r)),S=(1-J(0,3.211+.45*b,M))**1.74*z,C=(1-J(0,1.78,M))**1.43*z,D=p-.817*c-.69*J(.896,1,Pe(n))+.136*b+.381*Me(.112*h+.243*g+o)+.14*Le(.095*h-.322*g),P=r*D+.162*b+.273*Le(h*.192-g*.086),A=$(P,7.913+.14*(P-7.913),J(7.55,8.64,P)),j=.989*c*d;return{p:[h+.52*j*(2*e-1),A-.743*r*C,g+.38*j*n],dent:S,fat:y,mark:V(.592+.206*b-.254*c+.121*Me(g*.15+h*.057))}}}const Ln=(t,s)=>-t*(t>0?1.991:2.53)*s;function Bn(t,s,o){return(2.03*J(.813,.998,1-t)*(1.07+.39*s)+1.113*J(.896,.99,t)+.634*J(.835,.99,Pe(s)))*J(.048,.977,-o)}function vr(t){const s=t.map(o=>{const e=o.geometry,{position:n,normal:r,seam:a,joint:i}=e.attributes,l=n.array.slice(),p=r.array.slice();for(let c=0;c<n.count;c++){const d=i.getZ(c),u=Ln(d,a.getX(c))+Bn(i.getX(c),i.getY(c),d);n.setY(c,l[3*c+1]+u)}return e.computeVertexNormals(),{g:e,dry:l,n:p}});return _n(s.map(o=>o.g)),s.map(({g:o,dry:e,n})=>{const{position:r,normal:a,joint:i}=o.attributes,l=[];for(let c=0;c<r.count;c++){const d=3*c,u=r.array[d+1]-e[d+1],f=a.array;(u!==0||Pe(f[d]-n[d])+Pe(f[d+1]-n[d+1])+Pe(f[d+2]-n[d+2])>1e-5)&&l.push(d,u,i.getZ(c)>0?1:0,f[d]-n[d],f[d+1]-n[d+1],f[d+2]-n[d+2])}r.array.set(e),a.array.set(n);const p=new Float32Array(l);return(c,d)=>{for(let u=0;u<p.length;u+=6){const f=p[u],m=p[u+2]?d:c;r.array[f+1]=e[f+1]+p[u+1]*m;for(let h=0;h<3;h++)a.array[f+h]=n[f+h]+p[u+3+h]*m}a.needsUpdate=r.needsUpdate=!0}})}function xr(t){let s=0,o=0,e;return n=>{const r=n.heat,a=J(.091,1,r[0]),i=J(.091,1,r[1]);for(const l of t)l.userData.preserved=r[0]+r[1]>.145;if(!(s===a&&o===i)){s=a,o=i,e??(e=vr(t));for(const l of e)l(a,i)}}}function br(t,s,o,e,n){const r=G(16777215,.403,0,{vertexColors:!0,side:ne});let a=-1,i=0;const l=[],p=[];function c(m,h,g,b){const x=new H(g).multiplyScalar(b),v=new Float32Array(h.attributes.position.count*3);for(let y=0;y<v.length;y+=3)x.toArray(v,y);h.setAttribute("color",new St(v,3)),m.push(h)}function d(m,h,g){let b=.5+(m-1.4)*.0085,x=h/23,v;for(let w=0;w<4;w++)b=V(b,s?.515:.088,s?.911:.485),x=V(x,-.8,.8),v=e(b,x,g),b+=(m-v.p[0])*.0077,x+=(h-v.p[2])*.036;const y=v.p[1]+Ln(g,v.dent)+Bn(b,x,g);return[v.p[0],y*g,v.p[2]]}function u(m,h,g,b){let[x,v]=h.negi74?.[g]??Do(g);Number.isFinite(x+v)||([x,v]=Do(g));const y=ie(o.seed+7041+103*g),w=n===2?10:6;for(let M=0;M<w;M++){const k=M>=4,z=I*y(),S=(k?12.4:7.94)*Math.sqrt(y()),C=x+Me(z)*S;if((C>1.4?1:0)!==s)continue;let[D,P,A]=d(C,v+Le(z)*S,b);if(k){const X=new kn(.134+.421*y()**1.83,0);X.setIndex(Array.from({length:X.attributes.position.count},(O,te)=>te)),X.scale(1,.72,1.3).rotateY(g*1.373).translate(D,b*(P+.053),A),c(m,X,M===8&&g%2?7884065:16708045,.81+.11*y());continue}for(let X=0;X<6&&p.some(O=>(O.x-D)**2+(O.z-A)**2<5.64);X++){const O=z+2.37*X+.33*g,te=3.16+X*1.39;[D,P,A]=d(C+Me(O)*te,v+Le(z)*S+Le(O)*te,b)}const j=I*y(),R=1.16+.853*y(),T=M===1||M===3&&g%2,B=.48+.381*y(),Y=.093+.361*y(),L=$(T?2.18:3.91,T?4.63:5.99,y());let _=P+B*.78;for(let X=0;X<4;X++){const O=j+L*(X+.13)/3.3,te=d(D+Me(O)*R,A+Le(O)*R,b)[1];_=nn(_,te+.68*B-Y*Me(O-1.23))}for(const X of p)(X.x-D)**2+(X.z-A)**2<7.1&&(_=nn(_,Lt(P+2.317,X.h+.791*B+.29)));const W=n===2?12:7,Z=Q(W,7,(X,O,te)=>{const ee=j+X*L,fe=te===0||te===W?0:1,ye=Le(O*I)*B*fe,ue=R*(1+.093*Le(2*ee)+.076*Me(3*ee+j))+Me(O*I)*(T?.612:.36)*fe;return[D+Me(ee)*ue,b*(_+ye+Y*Me(ee-1.23)),A+Le(ee)*ue]},b>0);c(m,Z,T?g%3?15723439:16444873:[7378220,11847219,7776562,10403129][(M+g)%4],.82+.18*y()),p.push({x:D,z:A,h:_})}}function f(){for(const{o:m}of l)m.removeFromParent(),m.geometry.dispose();l.length=p.length=0,i=0}return(m,h)=>{const g=m.step?xt:V(Math.floor(m.progress*xt+.874),0,xt),b=m.face?-1:1;if(m.heat[0]<.92||m.heat[1]<.92||g===0){i&&f();return}const x=a!==m.face;if((x||i>g||m.step&&l.length>1)&&f(),a=m.face,g>i){const v=[];for(;i<g;i++)u(v,m,i,b);if(v.length){const y=ge(t,r,v);y.name="葱白、青葱与海盐",l.push({o:y,birth:m.step||x&&g>1?-1:h||null})}}for(const v of l){if(v.birth===-1||!h)continue;v.birth??(v.birth=h);const y=V((h-v.birth)*7.6);v.o.position.y=b*12*(1-y*y),y>=1&&(v.birth=-1)}}}function yr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"厚切牛舌",8.38),r=[],a=Wo(!1),i=gr(t);for(let l=0;l<2;l++){const p=Re(o,t,l);if(!p)continue;const c=Uo(p,a,i,l,s,!1);s>0&&r.push(c),s>0&&n.push(br(p,l,t,i,s))}return r.length&&n.unshift(xr(r)),n.push(l=>{const p=V((l.heat[0]+l.heat[1])*.51);o.rotation.z=l.held?.164:0,o.scale.set(1-.07*p,1+.047*p,1-.08*p)}),Yo(e(),s)}const{sin:et,cos:At,abs:In,max:fo}=Math,wr=Qt([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),ut=(t,s)=>1-J(.17*s,s,In(t));function qr(t){const s=t%61*.237;return(o,e,n)=>{const[r,a,i,l]=wr(o),p=Ho(o,e,n),c=J(.768,1,In(e)),d=e*.441+s,u=r+1.984*e*At(10.27*o+d)+.17*et(13.331*e+o)+p*(1-n*n)*(o<.5?-1.2:1.2);let f=a+e*i+.481*et(u*.19+d)+.178*At(u*.568-.241*d)+.76*e*c*(1-n*n);const m=Ft(s,u,f);f+=.521*m*c+.179*m;const h=f-.288*u+1.83*et(.147*u+s)+.492*n+.675*m,g=e+.078*et(.19*u+d)+.064*m+.074*n,b=ut(h-6.117,2.266+1.37*et(.095*u))*.926,x=ut(h-2.39*et(.214*f)+6.619,1.73+.52*n)*.74,v=ut(.421*u+.764*f-.76*et(.14*u)+.36*m+6.711,1.286)*J(.42,.95,o),y=V(fo(b,x,v,.968*J(.476,.837,g),.66*J(.685,.923,-g))+.047*m),w=u+f*.288+.249*m,M=fo(ut(w+24.62,1.4),ut(w-4.624,1.908),ut(w-17.693,1.622))*J(.272,.941,e),k=-2.618*(1-J(.021,.247,o))*J(-.294,.782,e)-1.677*J(.743,.96,o)*J(.012,.92,-e)+.31*c*et(.271*u+.216*f),z=fo(1.073,l+.367*y-.946*p-.741*c+.312*m-.957*M),S=n*z+k+.181*m+.21*At(.327*f+.23*u),C=S>4.343?4.343+.115*(S-4.343):S;return{p:[u,C,f],dent:M,fat:y,mark:V(.537+.213*m+.263*y-.171*p+.121*At(.21*u+.221*f))}}}function Mr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"柚子胡椒猪颈肉",5.32),r=qr(t.seed),a=Wo(!1,!0),i=G(16777215,.472,0,{vertexColors:!0});for(let l=0;l<2;l++){const p=Re(o,t,l);if(!p||(Uo(p,a,r,l,s,!1,!0),!s))continue;const c=ie(t.seed+217*l),d=de(p,i,s===2?17:7,u=>{const f=.131+1.347*(c()-.51),m=l*.5+.039+.415*c(),[h,g,b]=r(m,f,-1).p,x=.351+.871*c();return[h,g+.079,b,x*.514,.201+.22*c(),x*(.751+.683*c()),c()*.386,c()*I,c()*.172,[13736488,10262567,15059017,6768163,9610300][u%5]]},5);d.name="柚皮与青椒"}return n.push(l=>{const p=V((l.heat[0]+l.heat[1])*.547);o.scale.set(1-.084*p,1+.097*p,1-.126*p),o.rotation.z=(l.held||0)*.083}),Yo(e(),s)}const{sin:ke,cos:De,abs:uo,pow:kr,max:Bt}=Math;function zr(t){const s=Qt([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),o=t%43;return(e,n,r)=>{const[a,i,l,p]=s(e),c=1-J(.219,.53,e),d=Ho(e,n,r),u=1-r*r,f=a+n*(.981*ke(4.46*e+1.61*n)-3.47*J(.546,1,e))+(e>.5?1.17:-1.05)*u*d,m=l+.76*De(.37*f+.94*n)+.63*ke(f*.453+.067*o)+.32*De(1.27*f),h=i+n*(m+1.374*d*u)+.917*ke(f*.116+1.57*n),g=Ft(o,f,h),b=uo(n+.465-.138*ke(.087*f)-.021*g),x=uo(n-.713+.087*De(f*.14)-.013*g),v=.83*(1-J(0,.109,b))+.49*(1-J(0,.097,x)),y=1.123*d+.66*J(.737,1,uo(n)),w=p-.381+g*.604+.723*ke(.263*f+.102*h)-v-y,M=p-.271+.361*g-y-.571*De(.112*f-.219*h),k=r*$(M,w,(r+1)*.5)+.864*c+.24*ke(.21*f),z=$(k,-10.631+.088*(k+10.631),J(10.18,11.1,-k)),S=V((1-J(0,.089,b))*.516+(1-J(.01,.142,x))*.69+J(.816,1,n)*.628+.35*c*J(.21,.8,-n)),C=.47+.157*De(.17*f-.094*h)+.278*g-.173*d;return{p:[f,z,h],fat:S,dent:.539*v,mark:V(C)}}}function Nn(t,s){const o=t.attributes.normal,e=new ce,n=new ce;for(let r=0;r<s;r++){const a=r+o.count-s;e.fromBufferAttribute(o,r).add(n.fromBufferAttribute(o,a)).normalize(),o.setXYZ(r,e.x,e.y,e.z),o.setXYZ(a,e.x,e.y,e.z)}return t}function Sr(t,s,o,e){const n=[8,23,62][e],r=[7,14,27][e],a=[],i=new H(16768169),l=new H(12281666),p=Q(n,r,(f,m)=>{const h=I*m,g=.392+.577*f,[b,x,v]=o(g,1,0).p,y=f===0||f===1?0:kr(ke(Math.PI*f),.424),w=1+.031*ke(17*f+s.seed%8)+.022*De(f*19+h)+.029*De(f*41+2*h),M=y*(8.43+1.481*ke(Math.PI*f)+.57*De(f*9.26)),k=y*(3.614+2.24*ke(Math.PI*f)+.778*De(f*12.49)),z=ke(h),S=De(h),C=V(.189+.16*ke(f*29+2*S)+.11*Ft(2,b,v)+.172*(1-S));return a.push(...i.clone().lerp(l,C).toArray()),[b+.66*S*y+f*.37,x+M*z*w,v-1.14-1.699*y*Bt(0,z)+k*S*(1.034-.046*z)*w]});Nn(p,n+1),e===2&&(p.userData.motionGrid=[[n,r,!1]]),p.setAttribute("color",new le(a,3));const c=re(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});c.customProgramCacheKey=()=>"isle38-roasted-rind";const d=c.onBeforeCompile;c.onBeforeCompile=f=>{d(f),f.fragmentShader=f.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const u=U(t,p,c);u.name="煎过的脂盖"}function Cr(t,s,o){const e=[12,27,62][s],n=[8,13,23][s],r=[],a=new H(15782306),i=new H(10106914),l=Q(e,n,(u,f,m)=>{const h=f*I,g=-66.4+98.8*u,b=J(.27,.488,u),x=m===0||m===e?0:1,v=1+.097*ke(.19*g-.72)+.61*b+.47*ke(u*Math.PI+1.27)*b,y=1-.03*ke(u*I+.468),w=-4.19+.01187*Bt(0,-g-30)**2-.183*Bt(0,g+30)-.00183*Bt(0,g+30)**2,[M,k]=[ke(h),De(h)],z=x*(3.03+.328*De(h*3+.7))*v,S=x*(3.43+.451*De(2*h+.17))*v,C=V(.88*b+.06*ke(g*.457)+.29*(1-x));return r.push(...a.clone().lerp(i,C).multiplyScalar(.963+.081*De(h*4+g*.16)).toArray()),[g+(.911-.74*b)*k*z*.163,-.733+1.04*b+M*S*y,w+k*z]}),p=l.attributes.position;for(let u=0;u<=n;u++){const f=u*(e+1);p.setX(f+1,-66.18+.092*De(I*u/n))}l.computeVertexNormals(),Nn(l,e+1),s===2&&(l.userData.motionGrid=[[e,n,!1]]),l.setAttribute("color",new le(r,3));const c=re(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),d=c.onBeforeCompile;c.customProgramCacheKey=()=>"isle38-rib-bone",c.onBeforeCompile=u=>{d(u),u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},U(t,l,c).name="弧形肋骨"}function Dr(t,s,o,e,n){const r=[],a=ie(e+o*307),i=new H,l=new H(6844456),p=new H(3552537),c=(m,h,g,b,x)=>{const v=[],y=Q(n===2?12:7,n===2?7:5,(w,M)=>{const k=I*M,z=w===0||w===1?0:ke(w*Math.PI)**.487,S=s(m+g*w,h+b*w,1).p,C=x*z*De(k);return i.copy(p).lerp(l,.45+.43*ke(k)),v.push(...i.toArray()),[S[0]+C*b*2.76,S[1]+.268+x*.316*ke(k)*z+.478*w*w,S[2]-C*g*10.58]});y.setAttribute("color",new le(v,3)),r.push(y)},d=o?.574:.342,u=o?-.173:.33;c(d,u,.106,-.058,.281);for(let m=0;m<(o?6:4);m++){const h=m*.016;c(d+h,u-h*.61,.055+.032*a(),(m%2?-1:1)*(.124+.129*a()),.587+.17*a())}const f=re(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});ge(t,f,r).name="迷迭香嫩梢"}function Tn(t,s){const o=E(t,-47,0,0),e=G(16774105,.66,0,{side:ne});Ht(o,e,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])Ht(o,K(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return o.userData.handle="peel",o}function Fr(t,s=2){const{body:o,updates:e,finish:n}=$e(t,"迷迭香羊排",11.1);if(!t.parentUid&&(Cr(o,s),t.step===0)){const l=Tn(o,s);e.push(p=>{const c=p.progress||0;l.position.set(-47-42*c,-.733+2.12*c,1.25+26.838*c),l.rotation.y=.459+.164*c,l.rotation.z=-.122*c})}const r=zr(t.seed),a=Wo(!0);for(let l=0;l<2;l++){const p=Re(o,t,l);p&&(Uo(p,a,r,l,s,!0),s&&Dr(p,r,l,t.seed,s))}const i=Re(o,t,2);return i&&Sr(i,t,r,s),Yo(n(),s)}function Pr(t,s,o,e,n,r){const a=ie(s.seed+o*179),i=[12.53,13.2,12.56,12.47][o],l=a()*N,p=(f,m)=>Math.sign(f)*Math.pow(Math.abs(f),m),c=Q([8,14,28][r],[5,9,17][r],(f,m)=>{const h=f*I,g=(m-.5)*N,b=1+.041*q(4*h+l)+.055*q(6*h-4*g)+.027*F(11*h+5*g)+.024*q(14*h-9*g),x=i*p(F(g)*q(h),.49)*b,v=(12.2+2.7*Vr(o))*p(F(g)*F(h),.61)*b,y=(12.9+1.7*F(l))*p(q(g),.53)*b;return[x+.08*v,y,v+.11*x]});U(t,c,e);const d=[],u=r===2?6:r?4:2;for(let f=0;f<u;f++){const m=-i*.65+i*1.35*(f+.36*(a()-.5))/(u-1),h=[];for(let g=0;g<=9;g++){const b=-.86+2.91*g/9+.31*a();h.push([m+.92*q(b*4+l),12.16*F(b)+.63*F(m*.64),12.03*q(b)])}d.push(Ie(h,1.95+a()*.67,r?12:6,r?6:4))}if(ge(t,n,d),r){const f=G(16768155,.53);de(t,f,r===2?13:5,()=>{const m=(a()-.5)*17,h=(a()-.5)*14;return[m,13.35+.46*F(m*.64)-h*h*.023,h,.47,.3,1.13,0,a()*N]},6)}}function Vr(t){return[.36,.01,.33,.11][t]}function jr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"味噌鸡腿串",14.5),r=re(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=re(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),i=re(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!t.parentUid){const l=re(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});Ht(o,l,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),be(o,K(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let p=0;p<2;p++)be(o,K(10577972,.5),.64,3,4.9,76+p*2,0,0,.3)}for(let l=0;l<4;l++){const p=Re(o,t,l,[-59.5,-21.2,5.9,44.4][l],0,0);if(!p)continue;const c=E(p);if(c.rotation.x=[.08,-.28,.29,-.1][l],c.rotation.z=.075*F(t.seed+l),Pr(c,t,l,r,a,s),(l===0||l===2)&&(Ht(p,i,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const d=[];for(let u=0;u<4;u++){const f=u*N*.5+.17;d.push(Ie([[13.64,7.98*F(f),7.98*q(f)],[19,8.59*F(f),8.59*q(f)],[24.8,8.06*F(f),8.06*q(f)]],.26,6,4))}ge(p,re(9350978,{roasted:7754517}),d)}}return n.push(l=>{const p=V(l.heat.reduce((c,d)=>c+d,0)*.25);o.scale.set(1,1-.048*p,1-.077*p),o.position.y=14.54-.76*p}),e()}const mo=new Map;function ae(t="wall",s=!1){const o=t+(s?"B":"F"),e=t==="through";if(!e&&mo.has(o))return mo.get(o);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[t],[r,a,i,l]=n,p=G(15267576,l,.07,{side:s?as:t==="rim"||t==="heavy"?ne:Io,transparent:!0,opacity:r,envMapIntensity:1.3});if(e&&(p.userData.lens={behind:{value:null},region:{value:new ve},uWaterLine:{value:new ve}}),p.customProgramCacheKey=()=>"isle38-crystal-7-"+o,p.onBeforeCompile=c=>{e&&(Object.assign(c.uniforms,p.userData.lens),c.vertexShader=`uniform vec4 uWaterLine; varying vec2 vWindow;
`+c.vertexShader.replace("#include <project_vertex>",`
         #include <project_vertex>
         vWindow=vec2(uWaterLine.z-dot(position.xy,uWaterLine.xy),
            clamp(projectionMatrix[1][1]*.0163/max(.025,-mvPosition.z),.0,.43)*uWaterLine.w);
       `),c.fragmentShader=`uniform vec4 region; uniform sampler2D behind; varying vec2 vWindow;
`+c.fragmentShader),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${e?`
        if(region.z>0.){
           vec2 screen=(gl_FragCoord.xy-region.xy)/region.zw;
           float filled=smoothstep(-1.,1.,vWindow.x)*vWindow.y;
           vec2 bendXY=normal.xy*vec2(1.173+.362*grazing,.343);
           vec2 offset=(normal.xy*(.017+.052*grazing)+filled*bendXY)*min(region.z,region.w)/region.zw;
           vec2 uv=screen+offset;
           vec2 fade=min(min(uv,1.-uv),min(screen,1.-screen));
           float portion=smoothstep(.004,.066,min(fade.x,fade.y));
           vec3 background=texture2D(behind,clamp(uv,.001,.999)).rgb;
           vec3 colour=background*mix(vec3(.97,.989,.979),vec3(.621,.813,.763),grazing);
           float alpha=mix(.863+.133*smoothstep(.0,.091,filled),.649,grazing)*portion;
           float sum=diffuseColor.a+(1.-diffuseColor.a)*alpha;
           outgoingLight=mix(colour,outgoingLight,diffuseColor.a/max(sum,.001));
           diffuseColor.a=sum;
        }
      `:""}
      #include <opaque_fragment>
    `.replace("RIM",a.toFixed(3)).replace("SHINE",i.toFixed(3)))},t==="cold"){const c=p.onBeforeCompile;p.onBeforeCompile=d=>{c(d),d.vertexShader=`varying vec3 vBottle;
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
        float drop=(1.-smoothstep(r-aa,r+aa,d))*smoothstep(.41,.77,hash.y);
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
        float wet=.293*drop;
        float alpha=wet+diffuseColor.a*(1.-wet);
        outgoingLight=mix(outgoingLight,bead+1.317*pinpoint,wet/max(.001,alpha));
        diffuseColor.a=alpha;
        #include <opaque_fragment>
      `)}}return t==="cut"&&(p.onBeforeCompile=c=>{c.vertexShader=`varying vec2 vFlute;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFlute=uv;`),c.fragmentShader=`varying vec2 vFlute;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}),(t==="bubble"||t==="dew")&&(p.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),e||mo.set(o,Be(p)),p}function Wn(t,s){const[o,e,n]=me[s].spout,r=me[s].rim*1e3;return $t(t,(a,i,l)=>{const p=V((i-r+17)/17),c=Math.atan2(l,-a),d=p*p*Math.exp(-c*c*4.8);return[a+(o+me[s].radius*1e3)*d,i+d*(e-r),l+d*n]})}function eo(t,s,o,e,n,r){const a=_e(o,e);if(r&&r(a),n>0){const u=n===2&&[97,98,99,103,105,106].includes(s),f=U(t,a,ae(u?"through":"back",!0),0,0,0,1);u&&(f.name="杯壁内侧")}const i=U(t,a,ae(),0,0,0,10),l=me[s],p=l.radius*1e3,c=l.rim*1e3,d=_e([[c-1.5,p+1.84],[c-.24,p+1.83],[c+.4,p+1.6],[c+.68,p+.96],[c+.5,p+.26],[c,p],[c-1.48,p]],e);if(r&&r(d),U(t,d,ae("rim"),0,0,0,11),n>0){const u=_e([[c-1.27,p],[c-.77,p]],e);r&&r(u),U(t,u,G(3693139,.19,.39,{transparent:!0,opacity:.56,side:ne}),0,0,0,12)}return i}let po;function Pt(t,s,o,e,n,r,a=125){if(!o)return null;const i=ie(7961+s.seed);return po||(po=Be(new yn(1,6,3,0,I,0,N*.59).rotateX(N*.5))),de(t,ae("dew"),o===2?a:Math.round(a*.25),()=>{const l=i()*I,p=$(n,r,i()),c=e(p)+.14,d=.19+i()**3*1.13;return[c*q(l),p,c*F(l),d*.91,d*(.94+i()*.46+.27*(d>1.19)),d*.64,0,l]},6,13,po)}function ho(t,s,o){const e=[18,36,72][o],n=+s.id,r=me[n].profile,a=eo(t,n,r.map(([f,m])=>[f,m+1.88]),e,o),i=r[0][0],l=r[0][1],p=_e([[1.29,.001],[1.25,l-8],[.11,l-5],[.08,l-.54],[.83,l+.86],[2.05,l+1.52],[i,l+1.88],[i+.8,l],[i,.01]],e);if(U(t,p,ae("heavy"),0,0,0,2),o>0){se(t,ae("rim"),l+.2,.64,1.2,e,0,0,2),se(t,ae("rim"),l+.3,.68,i,e,0,0,2);const f=o===2?16:12,m=[],h=n===98?49:n===103?31:24;for(let g=0;g<f;g++){const b=g*I/f;m.push(Q(8,7,(x,v)=>{const y=Math.round(v*7),w=[.65,.93,1,.98,.93,.86,.62,.03][y],M=[1.26,4.62,i,h*.53,h*.82,h*.93,h,h+2.7][y],k=b+(x-.5)*I*.925/f*w,z=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(x*8)],C=(M<i?$(l+1.27,l+1.91,M/i):xe(s,M)+1.94)+w*z*(1.29+.2*q(v*N));return[C*q(k),M,C*F(k)]}))}ge(t,ae("cut"),m,11)}const c=Pt(t,s,o,f=>xe(s,f)+1.88,14,me[n].rim*1e3-6,n===98?172:296),d=n===98&&t.getObjectByName("杯壁内侧")?.material?.userData?.lens?.uWaterLine.value,u=o===2&&n===98?ae("cold"):null;return f=>{const m=f.ml>0||f.ice>0||f.sipCount>0;c&&(c.visible=m),d&&d.set(q(f.tilt),F(f.tilt),f.ml?Ue(f)*1e3:0,f.ml>0?1:0),u&&(a.material=m?u:ae())}}function Ar(t,s,o){const e=me[s.id],[n,r,a]=e.spout,i=e.radius*1e3,l=e.rim*1e3,p=er(!0),c=o?18:8,d=8,u=U(t,Q(c,d,()=>[0,0,0]),p,0,0,0,7.88);u.name="壶口回流",u.frustumCulled=!1,u.raycast=()=>{};const f=Array.from({length:4},()=>new ce),m=new cs(...f),h=new ce,g=new ce;return(b,x=0)=>{if(u.visible=b.ml>.005&&b.tilt>.35,!u.visible)return;const v=Dn(b);if(u.visible=v.rate>.1,!u.visible)return;const y=q(b.tilt),w=F(b.tilt),M=Math.max(.001,Math.hypot(v.vx,v.vy)),k=(w*v.vx+y*v.vy)/M,z=(w*v.vy-y*v.vx)/M,S=Ue(b)*1e3,C=Qs(v)*1e3,D=l-18,P=V((S-D*w)/y-.91*C,-i+2.1,-.42*i);f[0].set(P,D,0),f[1].set(-i+.27*C,l-1.72,.11),f[2].set(n-9.4*k,r-9.4*z,a),f[3].set(n+k*.95,r+z*.95,a);const A=u.geometry.attributes.position;for(let j=0;j<=c;j++){const R=j/c;m.getPoint(R,h),m.getTangent(R,g);const T=C*(.97+.043*q(x*24.1+7.31*R));for(let B=0;B<=d;B++){const Y=B*I/d,L=T*F(Y)*$(.68,1,R*R),_=T*q(Y)*$(1.31,1,R);A.setXYZ(B*(c+1)+j,h.x-g.y*L,h.y+g.x*L,h.z+_)}}A.needsUpdate=!0,u.geometry.computeVertexNormals(),p.userData.setFlow({...v,x:n*.001,y:r*.001,z:a*.001},x,1)}}function sn(t,s,o){const e=+s.id,n=[18,36,72][o],r=me[e].profile;eo(t,e,r.map(([h,g])=>[h,g+1.88]),n,o,h=>Wn(h,e));const a=r[0][1],i=r[0][0];we(t,ae("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[i,a+1.88],[i+.86,a],[i,.01]],n,0,0,0,2),o&&se(t,ae("rim"),a-.47,.87,.88,n,0,0,2);const l=e===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(Fe(t,ae("heavy"),l,4.61,o?36:14,o===2?14:8,!1,10),o){Fe(t,ae("back"),l.map(([h,g,b])=>[h+.6,g,b]),2.86,24,8,!1,9);for(const[h,g,b]of[l[0],l.at(-1)])We(t,ae("heavy"),h,g,b,4.6,6.7,6.42,10,9)}const[p,c,d]=me[e].spout,u=Ar(t,s,o),f=E(t,p-.44,c+.28,d);let m;if(o&&(m=G(16752917,.19,.03,{transparent:!0,opacity:.62}),Fe(f,m,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),We(f,m,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),e===106){we(t,K(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),se(t,K(7225638,.62),35.2,.82,85,n),se(t,K(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const g=20+h*9;U(t,_e([[g,xe(s,g)+2],[g+.76,xe(s,g+.76)+2]],9,-.14,.28),K(15195580,.32))}}return(h,g)=>{m&&(f.visible=h.lipWet>.006,f.visible&&(m.color.set(ct(h)),m.opacity=.78*h.lipWet,f.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),u(h,g)}}function Xo(t,s,o){const e=me[s.id].profile,n=[16,36,64][o];eo(t,+s.id,e.map(([i,l])=>[i,l+1.88]),n,o);const[r,a]=e[0];we(t,ae("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function _r(t,s,o){const e=ie(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][o],a=[6,15,33][o],i=E(t,0,-.72,0);i.name="扇贝 · 放射肋";function l(x,v,y){const w=(x-.5)*2,M=w*1.339+.014*q(7*x),k=F(I*n*x+.2*q(24*x)),z=70.2*(1-.51*Math.abs(w)**2.03)+1.08*k+.4*F(11*w),S=3.34+v*z,C=q(M)*(S+3.5),D=S*F(M)-33.5,P=V(Math.hypot(C*.0219,D*.025),0,1.3),j=(.45+.55*v)*(1.12*k+.22*F(I*n*2*x)+.13*q(17*x)),R=o>0?.12*q(v*61+x*4):0,T=3.15+9.8*P*P+j+R+(y<0?-1.72:0);return[C,T,D]}const p=re(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:ne}}),c=new H(16771023),d=new H(14719861),u=new H(13271146),f=new H(11227936);function m(x,v,y){const w=.5+.5*F(I*n*x+.2*q(24*x)),M=V((v-.77)*4.27),k=V(.47+.22*F(x*91)+.26*q(I*n*x)+.08*q(33*v)),z=(y>0?c:d).clone();y>0?z.lerp(f,M*(.19+.69*k)):z.lerp(u,.19+.35*k);const S=(.42+.49*w+.144*e()+.072*q(55*v))*(.66+.34*V(v*1.48));return z.multiplyScalar(S).toArray()}const h=[];for(const x of[-1,1]){const v=[],y=Q(r,a,(w,M)=>(v.push(...m(w,M,x)),l(w,M,x)),x>0);y.setAttribute("color",new le(v,3)),h.push(y)}for(const x of[0,1,2,3]){const v=[],y=Q(x<2?r:a,1,(w,M)=>{const k=x===2?0:x===3?1:w,z=x<2?x:w;return v.push(...m(k,z,1)),l(k,z,M>.5?1:-1)},x%2===0);y.setAttribute("color",new le(v,3)),h.push(y)}ge(i,p,h);const g=G(15912877,.37,0,{side:ne}),b=[];for(const x of[-1,1])b.push(Q(8,6,(v,y)=>{const w=x*(v*17.5+1.8),M=-35.7+y*(13-v*3)+.73*q(v*2.7);return[w,9.2+v*1.89+(1-y)*3.05+.26*q(v*23),M]},x>0));if(ge(i,g,b),be(i,K(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),o>0){const x=[];for(let y=0;y<=r;y++)x.push(l(y/r,1,-1));Fe(i,K(16767923,.34),x,.43,r,5);const v=G(10704935,.41);de(i,v,o===2?46:16,()=>{const y=e(),w=.72+e()*.23,[M,k,z]=l(y,w,1);return[M,k+.11,z,.19+e()*.52,.19,.35+e()*.48,0,(y-.5)*2.5]},5)}}function Rr(t,s,o){const e=Re(t,s,0,-3,6.88,3.21);if(!e)return()=>{};const n=ie(s.seed+215),r=[14,42,96][o],a=19.41,i=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],l=[],p=Q(r,i.length-1,(y,w,M,k)=>{const[z,S]=i[k],C=y*I,D=.45*q(3*C)+.38*q(7*C+w)+.22*q(14*C-w)+.26*q(31*C+w*.7),P=S*(1+.084*q(C)+D*.056),A=new H(16772314).multiplyScalar(.77+.14*(z/a)+.074*q(29*C+w)+.06*n());return l.push(...A.toArray()),[P*q(C),z+.12*q(6*C)*S/16,P*F(C)*.91]});p.setAttribute("color",new le(l,3));const c=re(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:ne}});U(e,p,c);const d=re(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:ne,vertexColors:!0}}),u=[],f=Q(r,[3,5,12][o],(y,w)=>{const M=I*y,k=(13.18+.52*q(5*M)+.32*F(17*M))*w,z=new H(16773072);return z.lerp(new H(10637587),V(.81*w**2+.14*q(11*M+w*2)+n()*.42)),u.push(...z.toArray()),[k*q(M),20.28-.94*w*w+.1*q(13*M)*w,k*F(M)*.91]},!0);f.setAttribute("color",new le(u,3));const m=U(e,f,d);if(o>0){const y=[];for(let w=0;w<(o===2?36:18);w++){const M=w/(o===2?36:18)*I,k=[];for(let z=3;z<9;z++){const[S,C]=i[z],D=z/(i.length-1),P=.45*q(3*M)+.38*q(7*M+D)+.22*q(14*M-D)+.26*q(31*M+D*.7),A=C*(1+.084*q(M)+P*.056);k.push(oe(A*q(M),S,A*F(M)*.91))}y.push(new Ro(new kt(k),6,.14,4,!1))}ge(e,G(15056792,.28),y)}const h=be(e,re(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const g=We(e,re(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),b=E(e,-5.2,20.74,-.83);if(de(b,G(16777215,.33,0,{vertexColors:!0}),o?17:6,y=>{const w=n()*I,M=n()*4;return[q(w)*M,n()*2.75,F(w)*M,1.14,.71,.58,n(),n()*N,n()-.5,[4945702,6521912,2444050,10201660][y%4]]},5),o===2){const y=[];for(let w=0;w<5;w++)y.push(new Ao(n()*.47+1.1,.4,4,9).rotateX(N*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));ge(b,K(6591274,.34),y)}const x=new H(16774633),v=new H(16370059);return y=>{const w=y.heat[0],M=V(w*2.17),k=V((w-.29)*1.45);c.color.copy(x).lerp(v,k*.74),d.color.set(16777215).lerp(v,k*.63),m.visible=w>.36,h.visible=M<.99,h.scale.set(1-.34*M,1-M,1-.26*M),h.position.y=20.24+5.23*(1-M),g.visible=M>.14,g.scale.set(8+M*4,.35+.59*M,6+4*M),b.position.set(-6.4*(1-M)-2.1,20.61+.76*M,0),e.scale.set(1-.063*k,1-.045*k,1-.063*k)}}function Lr(t,s,o){const e=Re(t,s,1);if(!e)return()=>{};const n=re(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:ne}}),r=[16,43,86][o],a=Q(r,8,(p,c)=>{const d=(-.68+p*1.64)*N,u=I*c,f=20.25+3.11*F(u)+q(d*3)+1.04*F(d*17);return[f*q(d)-2,8.86+q(u)*2.66+1.05*q(d*14),f*F(d)+2.93]});U(e,a,n);const i=We(e,re(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,o?18:8);i.rotation.y=.58;const l=new H(14844468);return p=>n.color.set(16366195).lerp(l,V(p.heat[0]))}function Br(t,s,o){const e=ie(s.seed+83),n=E(t,0,0,2.6),r=re(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:ne}}),a=[16,28,54][o];U(n,Q(a,6,(p,c)=>{const d=p*I,u=c*(28.2+q(d*12)*.87);return[q(d)*u,.3*c**5+.06*F(d*7)*c,F(d)*u*.93]},!0),r,0,0,0,3);const i=E(n);de(i,G(16777215,.32,0,{vertexColors:!0}),[8,26,56][o],p=>{const c=e()*I,d=14+e()*12;return[q(c)*d,e()*1.22,F(c)*d*.93,.77+e()*1.16,.8+e()*.5,.63+e()*.65,e(),e()*N,e(),[16042616,16769451,15116113,13734978,7245097][p%5]]},5);const l=[];if(o>0)for(let p=0;p<(o===2?3:1);p++){const c=de(n,ae("dew"),o===2?24:16,()=>{const d=e()*I,u=17.1+e()*9.56,f=.34+e()**2*1.45;return[q(d)*u,.12,F(d)*u*.93,f,f*.69,f]},6,5);l.push(c)}return(p,c)=>{const d=V(p.heat[0]*2.28),u=V(p.temp*1.1+.23*d);n.scale.set(.69+.31*d,1,.69+.31*d),n.position.y=5.58+1.51*d,r.opacity=.49+.33*d;for(let h=0;h<l.length;h++)l[h].visible=d>.2&&u>.05,l[h].scale.y=.14+u*(.76+.69*q(c*(6+h)+3.1*h));const f=p.step?1:p.progress,m=p.removed?.length===2;i.position.y=.1+.29*d+(1-f)*16,i.visible=f>.02,i.scale.setScalar((.54+.46*f)*(m?.55:1)),n.scale.multiplyScalar(m?.57:1)}}function Ir(t,s=2){const{root:o,base:e}=ot("蒜香黄油扇贝");t.parentUid||_r(e,t,s);const n=E(e,0,t.parentUid?-6.73:0,0),r=[Rr(n,t,s),Lr(n,t,s)];return t.parentUid||r.push(Br(e,t,s)),o.userData.update=(a,i=0)=>{if(+a.id==75)for(const l of r)l(a,i)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function to(t,s,o,e){const n=re(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
    qCut=recipePoint.w;
    float ready=smoothstep(.093,.973,qStrength);
    float excess=smoothstep(1.29,2.32,qStrength);
    float fleck=(qFieldV.r-.516)*.431+(qDetail.g-.49)*.318+(qFieldV.b-.5)*.103;
    float relief=0.,smoothOil=0.,sheenWidth=.439;
    { ${o} }
    diffuseColor.rgb=max(diffuseColor.rgb,vec3(.00058));
   `}),r=n.onBeforeCompile;return n.customProgramCacheKey=()=>"isle38-grill-"+t,n.onBeforeCompile=a=>{r(a),a.uniforms.glazeLevel=e||{value:0},a.vertexShader=`attribute vec4 recipe; varying vec4 recipePoint;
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
    `)},n}function Mt(t,s){if(s.length!==4*t.attributes.position.count)throw Error("recipe coordinate count");return t.setAttribute("recipe",new le(s,4)),t}function Eo(t,s,o=e=>!e.userData.fx){return s!==2||(t.userData.reviewCut=e=>dt(t,o,e,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),t}const Nr=`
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
`,Tr=`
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
`,Un={side:ne,vertexColors:!0},Wr=t=>to("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:Un},Nr,t),Ur=()=>to("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:Un},Tr);function Fo(t,s){const o=t.attributes.uv,e=new Float32Array(4*o.count);for(let n=0;n<o.count;n++){const r=o.getX(n),a=o.getY(n);e.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return Mt(t,e)}function Yr(t,s,o,e,n,r){const a=E(t,-45,0,-10.67);a.name="虾头 · 额剑与触须";const i=ie(s.seed+81);function l(u){return Math.max(.077,1-(u*2-1)**2)**.31*(12.9+2.41*u)+1.9*u**7}function p(u,f){const m=Math.exp(-22*Math.sin(f)**2)*Math.max(0,F(f)),h=l(u)*(.978+.012*q(5*f+u)+.028*q(3*f-3.46*u)-.045*Math.exp(-((u-.806)**2)/.00157)+.058*m),g=1.63*q(6.31*f+1.48)*Math.pow(u,6);return[-19+40*u+2.42*F(f)+g,h*F(f)-.4+1.19*m*(1-u),q(f)*h*.86]}const c=[],d=Q([8,14,27][o],[10,20,37][o],(u,f)=>{const m=f*I,h=new H(4547422);return h.lerp(new H(15458755),.832*V(.346-.79*F(m)+i()*.091)),h.lerp(new H(3947572),.48*V(1-Math.abs(u-.71)*19)),h.multiplyScalar(.882+.41*i()),c.push(...h.toArray()),p(u,m)},!0);o===2&&(d.userData.motionGrid=[[27,37,!0]]),d.setAttribute("color",new le(c,3)),U(a,Fo(d,0),e);for(const u of[-1,1]){We(a,n,-12.7,4.3,6.72*u,3.36,2,2.5,o?12:6),We(a,K(2628880,.14,.35),-14,5,8.31*u,2.34,2.32,2.28,o?14:7),o&&We(a,K(16775382,.17),-14.62,6.33,9.69*u,.56,.51,.42,6),io(a,r,(h=>g=>[-12-13.451*q(g*N)+52*g**1.78*h,2.91-13.82*q(g*N*.76),u*(6.7+15.3*q(g*N*.64)+2.13*g)])(1),h=>.75-.64*h,o===2?39:15,o?6:4),io(a,n,h=>[-13-15*h,1.5-2.85*q(N*h),u*(5.2+10.4*h)],h=>.57-.43*h,o?14:7,5);const m=[];for(let h=0;h<5;h++){const g=-6.8+h*5.12+.84*i(),b=1.43+2.26*i(),x=1.67*i()+1.82,v=12.23+h*.91+.72*i(),y=new kt([oe(g,-3.8,6.61*u),oe(g+x,-6.53,10.51*u),oe(g+b+.4*h,-9.41,u*v),oe(g-5.7+.48*h,-12.16-i()*.83,u*(v+2.334)),oe(g-9.87-1.27*i(),-12.83,u*(v+6.717-.316*h)),oe(g-14.53+1.63*i(),-13.21,u*(v+6.483-.534*h))]),w=oe(),M=oe(),k=oe(),z=oe(),S=oe(0,1,0);m.push(Q(o===2?16:9,o?6:4,(C,D)=>{y.getPoint(C,z),y.getTangent(C,w),M.crossVectors(w,S).normalize(),k.crossVectors(w,M);const P=1-.974*C**1.67,A=1+.31*Math.exp(-((C-.386)**2)/.008),j=(.989-.043*h)*P*A;return z.addScaledVector(M,F(D*I)*j).addScaledVector(k,q(D*I)*j*.823).toArray()},!0))}ge(a,n,m)}if(io(a,r,u=>[-7-21.7*u,8.31+4.8*u-.82*q(8*u),0],u=>2.2*(1-u)+.13,o?19:8,o?7:4),o>0){const u=[];for(let f=0;f<7;f++){const m=f/8,h=-7-21.7*m,g=8.31+4.8*m-.82*q(8*m);u.push(new is(.73,3.5-m*1.18,5).rotateZ(.64).translate(h,g+1.52,0))}ge(a,r,u),de(a,G(8140834,.424),o===2?62:19,()=>{const f=.23+.55*i(),m=(i()-.5)*3.3;return[...p(f,m),.19+i()*.22,.151,.248]},5)}}const wt=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function Hr(t,s,o,e,n,r){const a=[3,7,14][o],i=[9,18,32][o],l=[];for(let c=0;c<2;c++){let x=function(S,C=1,D=!1){const P=f.length/3,A=c*3+S/a,j=A/6,R=Math.min(5,Math.floor(A)),T=A-R;for(let B=0;B<i;B++){const Y=B*I/i,L=F(Y),_=q(Y),W=Ss(1-j,L,_,!0),Z=qe(9*j,L*1.82,_*2.16),X=$(n[R],n[R+1],T)-.692,O=j+.088*_+.021*Z,te=Math.exp(-((O-.516)**2)/.0019)*V(.592-.55*_)+Math.exp(-((j-.219-.064*_)**2)/.0025)*V(.481+.55*_),ee=X*(.957+.111*Z-.139*W-.114*te+.023*q(Y*2+j*8.1))*C,fe=_+.14*q(7.8*j)+.037*Z,ye=ee*L-.118*ee*Math.exp(-25*fe*fe)*Math.max(0,L)+.117*ee*Math.max(0,-L)**5,ue=ee*_*.958+.023*ee*L*Math.sin(j*7.2),he=V((.382-L+.43*Z)*.59+.318*W+.121*V(Z+.24));f.push(0,ye+$(wt[R],wt[R+1],T),0),g.push(.67+.12*he,.63-.073*he,.556-.174*he),b.push(j,L*C,_*C,D?1:0),h.push(j,B/i);const pe=C*C*(.34*Z+.147*F(4.7*Y+3.13*j)+.33*W),je=D?(c?-1:1)*(1-C)*(.172+.352*qe(L*3*C,_*3*C,C*2.2)):0;u.push([R,T,ue,S===0||S===a*3?pe+je:0])}return P},v=function(S,C){for(let D=0;D<i;D++){const P=(D+1)%i;m.push(S+D,S+P,C+D,C+D,S+P,C+P)}},w=function(S,C){let D=x(S,1,!0);const P=o===2?6:3;for(let A=1;A<=P;A++){const j=x(S,1-A/P,!0);C?v(j,D):v(D,j),D=j}};const d=Re(t,s,c);if(!d)continue;const u=[],f=[],m=[],h=[],g=[],b=[];let y=x(0);for(let S=1;S<=a*3;S++){const C=x(S);v(y,C),y=C}w(c?a*3:0,!c);const M=m.length;w(c?0:a*3,!!c);const k=Mt(Oe(f,m,h,g),b);!s.removed.length&&!s.parentUid&&k.setDrawRange(0,M);const z=U(d,k,e);z.name="柠檬虾肉",l.push({geo:k,samples:u,last:y})}let p=-1;return(c,d)=>{if(p!==c){p=c;for(const{geo:u,samples:f}of l){const m=u.attributes.position;for(let h=0;h<f.length;h++){const[g,b,x,v]=f[h],y=d[g],w=-y.rotation.y,M=.112+c*.179+g*.013,k=w+$(g===0?0:(.013-M)*.5,g===5?0:M*.5,b);m.setX(h,y.position.x+r[g]*b*F(w)-x*q(k)+v*F(k)),m.setZ(h,y.position.z+r[g]*b*q(w)+x*F(k)+v*q(k))}m.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingSphere(),u.computeBoundingBox()}if(l.length===2){const u=l[0].geo.attributes.normal,f=l[1].geo.attributes.normal,m=oe(),h=oe();for(let g=0;g<i;g++){const b=g+l[0].last;m.fromBufferAttribute(u,b).add(h.fromBufferAttribute(f,g)).normalize(),u.setXYZ(b,m.x,m.y,m.z),f.setXYZ(g,m.x,m.y,m.z)}}}}}function Xr(t,s,o,e,n,r){const a=[];s.traverse(u=>{if(!u.geometry)return;const f=u.geometry.attributes.position;for(let m=0;m<f.count;m++)a.push(f.getX(m)*Math.tan(o),f.getY(m)+s.position.y,f.getZ(m))});function i(u){const f=F(u),m=q(u);let h=1/0;for(let g=0;g<a.length;g+=3)h=Math.min(h,a[g]+a[g+1]*f-a[g+2]*m);return h}const l=i(0),p=t.position.y,c=e*(1.182+.103*q(.27+n*2.51+.77*e));let d=0;return u=>{if(u===d)return;d=u;const f=c*u;t.rotation.x=f,t.position.y=p+Math.max(r*.171*u,l-i(f))}}function Er(t,s,o,e,n,r,a){const i=[],l=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],p=[],c=[14.5,13.15,12.98,11.1,10.23,9];for(let f=0;f<6;f++){const m=E(t);m.name="腹节 "+(f+1),p.push(m);const h=c[f],g=v=>$(l[f],l[f+1],v)+.68*q(N*v),b=l[f];if(m.rotation.z=Math.atan2(wt[f+1]-wt[f],h),s.parentUid)continue;const x=[];for(const v of[-1,1]){let k=function(S,C){const D=.63*Math.pow(1-C,1.38),P=q(N*S)*(.52+.48*D),A=v*(.043+.079*F(N*S)+2.568*C+.039*q(f*2.71+4.7*S)+.021*P*q(12.4*S+5.71*f)),j=1.537*C-1.738*q(C*N)+.658*q(C*4.61+f*1.827)+.57*D*F(S*N*2.265-.51*f),R=g(S)+.48*q(S*N)+.161*F(7*A+4.3*S)-.559*Math.max(0,1-S*6)**2+.247*P;return[$(-2.38-.79*D,h+2.363+.51*D,S)+j,R*F(A),R*q(A)*.928]};const y=E(m,0,-.42*b,0),w=E(y,0,.42*b,0),M=[],z=Q([5,10,21][o],[6,11,19][o],(S,C)=>{const D=new H(8359550),P=V(1-Math.abs(S-.751-.111*q(6.2*C+.66*f))*5.129);return D.lerp(new H(2375493),P*.97),D.lerp(new H(16446685),V((C-.42)*1.56)+.18*q(11*S)),D.multiplyScalar(.943+.123*q(11*S+3.14*C+f)),M.push(...D.toArray()),k(S,C)},v>0);if(o===2&&(z.userData.motionGrid=[[21,19,v>0]]),z.setAttribute("color",new le(M,3)),U(w,Fo(z,1),e),o){const S=[];for(let C=0;C<=12;C++)S.push(k(.995,C/12));Fe(w,n,S,.168,13,4),U(w,Q(7,4,(C,D)=>{const P=(D-.5)*N;return[1.5+h*.78*C,-.52*b-3.6*q(N*C)+q(P)*1.2,v*(.54*b+2.4*q(N*C)+.85*F(P))]},v>0),r)}x.push(Xr(y,w,m.rotation.z,v,f,b))}i.push(x)}if(!s.parentUid){const f=E(p.at(-1),c.at(-1)-1,0,0);for(let m=-2;m<=2;m++){const h=E(f);h.rotation.y=m*.351+.031*q(s.seed+m*2.371),h.rotation.x=m*.084,h.position.y=.101-.998*Math.abs(m),h.position.z=m*.541;const g=[],b=Q(o?12:6,o?8:4,(x,v)=>{const y=v*2-1,w=new H(12162421);return w.lerp(new H(6325387),V(x*1.26)),w.lerp(new H(6964016),V((x-.81)*4.36)),g.push(...w.toArray()),[x*(20.1-1.73*Math.abs(m))-1.61*y*y+.31*F(8*y+2.67*m)*x,1.49*F(x*4.47)+1.14*Math.abs(y)+.25*q(y*9)-1.84*x,4.31*y*q(N*x)**.36]},!0);b.setAttribute("color",new le(g,3)),U(h,Fo(b,2),e),o>0&&Fe(h,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const d=Hr(t,s,o,a,l,c);function u(f){const m=V((f.heat[0]+f.heat[1])*.5);let h=-27,g=-11,b=-.02;const x=f.step>0?1:f.progress;for(let v=0;v<6;v++){const y=p[v];y.position.set(h,wt[v],g),y.rotation.y=-b,h+=c[v]*F(b),g+=c[v]*q(b),b+=.112+m*.179+v*.013;const w=f.removed.includes(v<3?0:1)?1:V(x*6-v);if(i[v])for(const M of i[v])M(w)}d(m,p)}return u({step:0,progress:0,removed:[],heat:[0,0]}),u}function Gr(t,s,o){const e=E(t);e.name="挤过的鲜柠角";const n=G(16777215,.303,0,{vertexColors:!0,side:ne}),r=G(16777215,.433,0,{vertexColors:!0,side:ne}),a=new H(16773040),i=new H(15903507),l=new H(16243292),p=new H(16566330),c=(b,x)=>{const v=Math.PI*(b-.5),y=17.01*q(v)+.92*(1-x*x)*F(v),w=(15.33+.937*q(v*3.47+.413))*F(v),M=.73*q(v*3)+x*(.147*F(v)+.481*w),k=15.839-.411*b-w*(1-.167*x*x)+.814*(1-F(v));return[y,k,M]},d=b=>{const x=Math.PI*(b-.5);return[17.01*q(x),16.653-.411*b+F(x)*(-.927+.704*q(3.44*x)+.091*q(21*b)),.73*q(x*3)+.46*F(x)]},u=(b,x,v,y)=>{const w=[],M=Q(b,x,(k,z)=>{const[S,C]=v(k,z);return w.push(...C.toArray()),S});return o===2&&(M.userData.motionGrid=[[b,x,!1]]),M.setAttribute("color",new le(w,3)),U(e,M,y)},f=[11,24,48][o];u(f,o?9:5,(b,x)=>{const v=c(b,x*2-1),y=i.clone().multiplyScalar(.821+.264*x+.123*q(b*14.5));return[v,y]},r);for(const b of[-1,1])u(f,o===2?23:o?14:6,(x,v)=>{const y=c(x,b),M=d(x).map((P,A)=>$(P,y[A],v)),k=Math.atan2(M[0]+1,Math.max(.031,16.4-M[1])),z=V(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(P=>Math.abs(P-k)))*30),S=qe(1.83*M[0],.81*M[1],1.76*M[2]),C=V((v-.789+.063*S)*14),D=l.clone().lerp(p,.46+.25*S);return D.lerp(a,Math.max(.643*z,C,V((.116-v)*16))),D.lerp(i,V((v-.934)*24)),M[2]+=b*(.294+.117*S-.21*z)*q(v*N)*q(x*N),[M,D.multiplyScalar(.956+.116*S)]},n);if(o){const b=ie(s.seed+1918),x=G(16768370,.246);de(e,x,o===2?97:24,v=>{const y=.162+.683*b(),w=.112+.631*b(),M=v%2?-1:1,k=c(y,M),z=d(y),[S,C,D]=z.map((A,j)=>$(A,k[j],w)),P=.362+.16*b();return[S,C,D+M*.16,P,.51+.472*b(),P*.867,-.38*M,.31*b(),Math.atan2(S,16.44-C)]},4)}e.updateWorldMatrix(!0,!0);const h=-new Ct().setFromObject(e,!0).min.y*1e3,g=de(t,ae("dew"),9,b=>[b*3-13,0,F(b*6)*7,1.17,2.14,.86],6,6);return b=>{const x=b.step===1?b.progress:0,v=q(x*N);e.position.set(47-43*v,h+v*54,-22+18*v),e.rotation.z=-.37*v,e.rotation.y=.34,e.scale.z=b.step>=2?.681:1-.319*V((x-.168)*2.77)-.15*v,g.visible=x>.23&&x<.84,g.position.y=24+17*V(1-(x-.24)*1.68)}}function Or(t,s=2){const{body:o,base:e,updates:n,finish:r,rest:a}=$e(t,"柠檬大虎虾",14),i=Ur(),l=re(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),p=re(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:ne}}),c={value:0},d=Wr(c);t.parentUid||Yr(o,t,s,i,l,p),n.push(Er(o,t,s,i,l,p,d)),t.parentUid||n.push(Gr(e,t,s));const u=[];o.traverse(m=>{m.name==="柠檬虾肉"&&u.push(m.geometry)}),n.push(m=>{c.value=m.step===1?V((m.progress-.261)*1.973):m.step>1?1:0,!m.grilling&&(m.step>0||m.progress>0||m.heat[0]>=1&&m.heat[1]>=1)&&(o.rotation.x=0,o.position.y=a[0])});const f=r();return f.userData.biteEffect=()=>{for(const m of u)m.setDrawRange(0,1/0)},Eo(f,s,m=>m.name==="柠檬虾肉")}function Zr(t){t.updateWorldMatrix(!0,!0);const s=t.matrixWorld.clone().invert(),o=new Ve,e=new Ve,n=new ce,r=[];return t.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const i=a.geometry,l=i.attributes.position;o.multiplyMatrices(s,a.matrixWorld),e.copy(o).invert();const p=new Float32Array(l.count*3),c=a.name==="奶油与焦化芝士";for(let d=0;d<l.count;d++){n.fromBufferAttribute(l,d).applyMatrix4(o).multiplyScalar(1e3);const u=Math.max(0,n.y-1.68),f=Fs(u/24.17),m=c?qe(.104*n.x,.122*n.y,.119*n.z):0,h=n.x*(c?.44+.039*f+.078*m:.702+.053*f),g=n.z*(c?.566+.039*f+.084*m:.895+.033*f),b=Math.hypot(h/js,g/As),x=Math.max(0,b-.584),v=c?.239+.084*f:.361+.046*f,y=x>0?(.584+x/(1+x/v))/b:1,w=h*y,M=g*y,k=b*y,z=Vs(w,M),S=c?.687+.056*m-.488*k*k:.658-.454*k*k,C=z+.09+u*S;n.set(w,C,M).multiplyScalar(.001).applyMatrix4(e).toArray(p,3*d)}i.morphAttributes.position=[new St(p,3)],i.morphTargetsRelative=!1,i.boundingBox=null,i.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const i of r)i.morphTargetInfluences[0]=a}}function $r(t,s,o,e,n){const r=t.worldToLocal(o.getWorldPosition(new ce)),a=new jo,i=(e+.5)*Math.PI*2/3;t.add(a),a.position.set(r.x,0,r.z),a.rotation.y=i;for(const g of o.children.slice())a.attach(g);o.attach(a);const l=Zr(a),p=new Cs(s,Math.min(1,n));Ps(p);const c=p.finish();c.name="玉米盅银匙",a.add(c);const d=a.position.clone(),u=a.quaternion.clone(),f=new Gt,m=new Ot(0,0,0,"YXZ"),h=Math.atan2(Math.sin(1.08-i),Math.cos(1.08-i));return(g,b,x,v)=>{const y=1-so(v/.206),w=so((v-.057)/.215),M=so((g-.201)/.297);Ds(c,[0,14.7*y+21.69*y**2,23.6*y],[-.529*y,0,.137*y]),c.visible=v>.005&&g<.827,l(w),a.position.copy(d),a.position.y+=.00173+.0162*w-.00497*b,m.set(-.362*w*(1-M)-.083*M,h*M,.034*M),a.quaternion.copy(u).multiply(f.setFromEuler(m))}}const{sqrt:Kr,abs:Jr,sign:Qr}=Math,e1=I/3;function t1(t){const s=Array.from({length:3},()=>({surface:[],inside:[]})),o=[];for(let e=3;e>=0;e--){const n=e===3,r=[],a=ie(t+35411*e+1234),i=[26.54,28.17,30.14,32.33][e];for(let l=0;l<732;l++){const p=a()*I,c=i*Kr(a()),d=c*q(p),u=c*F(p),f=.861+.245*a(),m=2.891*f;let h=!1;for(const w of r)if((d-w.x)**2+(u-w.z)**2<(m+w.dist)**2){h=!0;break}if(h)continue;const g=n?23.29+(a()-.5)*2.834+.32*(1-c/i):6.103+e*5.914+(a()-.5)*1.07,b=(p+.074*q(.337*c+1.93*q(p))+.061*q(g*.41-p)+I)%I,x=Math.min(2,Math.floor(b/e1)),v=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,y={x:d,y:g,z:u,dist:m,scale:f,pitch:v,yaw:a()*I,spin:(a()-.53)*2.17,tone:a(),r:c,phase:a()*I};r.push(y),n?(s[x].surface.push(y),o.push(y)):s[x].inside.push(y)}}return{out:s,crowns:o}}const o1=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],n1=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],s1=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],r1=t=>t*t*(3-2*t),rn=(t,s,o)=>r1(V((o-t)/(s-t))),an=t=>Qr(t)*Jr(t)**.836,a1=new H(16226567),c1=new H(16764726),i1=new H(16772261);function cn(t,s,o,e,n){const r=e===2&&n?15:e?8:5,a=r===15?o1:r===8?n1:s1,i=[],l=[],p=[],c=[],d=oe(),u=new Gt,f=new Ot,m=new H,h=new H,g=[];for(const v of o){const{x:y,y:w,z:M,scale:k,phase:z,tone:S,yaw:C,pitch:D,spin:P}=v,A=k*(3.576+.184*q(z)),j=k*(4.162+.371*F(z)),R=k*(2.716+.24*q(z*2));u.setFromEuler(f.set(D,C,P,"YXZ"));const T=i.length/3;let B=1/0,Y=0;const L=.217*F(z*.7);g.push([T,u.clone()]);for(let _=0;_<a.length;_++){const[W,Z]=a[_],X=rn(.22,1,W);for(let O=0;O<r;O++){const te=O*I/r,ee=an(F(te)),fe=an(q(te)),ye=Z*(1+.037*q(3*te+z)+.061*fe*W),ue=V(1-(1.13*fe-.241*W+.174*L)**2-(W+.391)**2)*Math.max(0,ee),he=1-rn(-.915,-.323,W),pe=ye*fe,je=W+.089*pe+.047*ye*ee+.067*X*pe*pe+.033*he*ye*q(te*3+z);d.set((pe+L*W+.067*pe*pe)*A,je*j,(ee*ye*(1-.187*ue)+.097*W*W+.059*pe*fe)*R),d.applyQuaternion(u),i.push(y+d.x,w+d.y,M+d.z),B=Math.min(B,w+d.y),Y=Math.max(Y,Math.hypot(y+d.x,M+d.z)-(30.51+.25*(w+d.y)));const Ye=V(.073+.704*S+.21*X+.055*pe);if(h.copy(a1).lerp(c1,Ye),m.copy(h).lerp(i1,.603*he+.413*ue),m.multiplyScalar(.962+.079*W+.079*pe),l.push(m.r,m.g,m.b),p.push(pe,W,ee*ye,-Math.max(he,ue)),_===a.length-1)continue;const Ke=T+_*r+O,Ae=T+_*r+(O+1)%r;c.push(Ke,Ae,Ke+r,Ae,Ae+r,Ke+r)}}if(B<1.686||Y>0){const _=Y*1.026/Math.max(v.r,.01),W=Math.max(0,1.686-B);for(let Z=T*3;Z<i.length;Z+=3)i[Z]-=y*_,i[Z+1]+=W,i[Z+2]-=M*_}}if(!i.length)return;const b=Oe(i,c,null,l),x=b.attributes.normal;for(const[v,y]of g)for(const w of[0,1]){d.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(y);const M=v+w*(a.length-1)*r;for(let k=0;k<r;k++)x.setXYZ(M+k,d.x,d.y,d.z)}b.setAttribute("cob",new le(p,4)),U(t,b,s).name=n?"sweetcorn":"cornHeart"}const l1=`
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
`,f1=`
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
`,u1=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,m1={kernel:l1,blanket:f1,foil:u1};function Po(t,s){const o=t==="foil",e=G(o?14868186:16777215,o?.296:.415,o?.764:0,{vertexColors:t==="kernel",side:o?ne:Io});return t==="blanket"&&(e.polygonOffset=!0,e.polygonOffsetUnits=4),e.customProgramCacheKey=()=>"isle38-gratin-"+t,e.onBeforeCompile=n=>{n.uniforms.pantry={value:Ze()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
`;n.vertexShader=r+`attribute vec4 cob;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mm=position;maize=cob;`),n.fragmentShader=r+`uniform sampler2D pantry; uniform float cobHeat;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float film=0.,width=.39,relief=0.;
     {
       vec2 uvField=mix(mm.xz+vec2(.487,-.452)*mm.y,mm.xy,max(0.,maize.w));
       ${t==="blanket"?`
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
       ${m1[t]}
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
       ${o?`
         // Foil catches the broad white porcelain, interrupted by the
         // dark rim and the window. Retain the fold normals, even in motion.
         float plate=1.-smoothstep(-.26,.36,glint.y);
         float bank=smoothstep(.061,.416,glint.x)*(1.-smoothstep(.27,.631,abs(glint.y-.281)));
         float post=1.-smoothstep(.037,.138,abs(glint.z+.416+.196*glint.y));
         vec3 room=mix(vec3(.891,.935,.981),vec3(.998,.764,.556),tableHours.y);
         vec3 day=mix(room,vec3(.273,.338,.473),tableHours.z);
         outgoingLight+=day*bank*.614*(1.-.816*post)+vec3(.316,.301,.274)*plate*(1.-.523*tableHours.z);
       `:""}
       outgoingLight+=buffetFilm(glint,.684*roughnessFactor)*film*${o?".633":".332"};
     #endif
     #include <opaque_fragment>
   `)},e}const{sqrt:Yn,max:go}=Math,It=I/3,Hn=t=>t*t*(3-2*t),at=(t,s,o)=>Hn(V((o-t)/(s-t)));function p1(t,s,o,e){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][o],a=o?[36,44][o-1]:11,i=s.seed%71,l=Q(r,n.length-1,(u,f,m,h)=>{const[g,b]=n[h],x=m===r?0:u*I;if(!g)return[0,b,0];const v=at(.639,4.17,b)*(1-at(25.11,26.81,b)),y=at(24.073,27.13,b),w=x+.038*q(x*3+i)+.019*q(9*x-.6)+.0037*F(x*14+.319*b),M=qe(.751*g*q(x),.419*b,.731*g*F(x)),k=F(a*w+.012*b+.18*q(3*x+.17*b)),z=g+v*(.713*k+.118*F(2*a*w)+.365*M)+.114*y*M,S=b+.022*F(4*x+i)+.071*v*M+y*(.119*F(x*6)+.244*M);return[z*q(x),S,z*F(x)]}),p=l.attributes.normal,c=new ce,d=new ce;for(let u=0;u<n.length;u++){const f=(r+1)*u;if(!u||u===n.length-1)for(let m=f;m<=f+r;m++)p.setXYZ(m,0,u?1:-1,0);else{c.fromBufferAttribute(p,f).add(d.fromBufferAttribute(p,f+r)).normalize();for(const m of[f,f+r])p.setXYZ(m,c.x,c.y,c.z)}}l.setAttribute("cob",new St(new Float32Array(4*p.count),4)),U(t,l,Po("foil",e)).name="压褶铝箔盅"}function d1(t,s){const o=ie(t+1732),e=o()*99,n=[];for(const a of s)if(a.r<30.8&&o()<.381){const i=1.617+4.393*o(),l=.429+.864*o();n.push({x:a.x+o()*3-1.5,z:a.z+o()*3-1.5,spread:1/(i*i),burn:l})}function r(a,i){const l=Yn(a*a+i*i),p=qe(a*.083,i*.083,e),c=qe(.193*a,.193*i,e+19),d=qe(.41*a,.41*i,e+11);let u=0,f=0,m=0;for(const b of n){const x=((a-b.x)**2+(i-b.z)**2)*b.spread;if(x>=1.67)continue;const v=(1-x/1.67)**1.518;u=go(u,v),f=go(f,v*b.burn)}for(const b of s){const x=(a-b.x)**2+(i-b.z)**2;x<29.1&&(m=go(m,(1-x/29.1)**2*b.scale))}const h=at(18.82,36.727,l+6.57*p+3.21*c);return[26.593+2.126*p+1.021*c+.424*d+m*1.358+2.019*u-h*(3.275+1.17*c),V(.941*f+.194*m+.153*c+.088*p),h]}return r}function h1(t,s,o,e,n,r){const a=[9,19,42][e],i=[6,12,28][e],l=[2,5,11][e],p=[],c=[],d=[],u=[],f=[];function m(y,w,M){const k=It*(o+y),z=(M-.5)*2.1,S=k+.061*q(w*8.83+1.71*q(k)+.536*z)+.054*q(6.47*M+2*k)+.024*F(k+.71*z+16.16*w),C=w*(28.731+7.54*M+.783*q(4.14*M)+.291*F(7*k+1.714*w+.718*M));let D=C*q(S),P=C*F(S);const[A,j,R]=n(D,P),T=1.718+.249*w;let B=T+(A-T)*M;if(r.length){const Y=D,L=P;for(const _ of r){const W=(_+.5)*It,Z=Y*q(W)+L*F(W),X=Math.abs(Y*F(W)-L*q(W)),O=at(-10.15,-.171,Z*.866-X*.5);if(O<=0)continue;const te=qe(Y*.211,L*.211,M*4.673),ee=O*(1-at(19,29,C)),fe=(1.62+2.321*te-4.838*M)*ee;D+=fe*q(W),P+=fe*F(W),B-=O*M*M*(3.027+1.711*te+.91*F(2.1+.41*C))}}return[D,B,P,j,R]}function h(y,w,M,k,z){const S=p.length/3;f.push([y,w,k]);for(let C=0;C<=w;C++)for(let D=0;D<=y;D++){const[P,A,j,R,T]=M(D/y,C/w);if(p.push(P,A,j),u.push(R,z===1?1:z>=0?at(.73,.985,C/w):0,T,z===1?0:z===2?-2-31*It*D/y:-1),d.push(P*.02,j*.02),D===y||C===w)continue;const B=S+C*(y+1)+D,Y=B+1,L=B+y+1,_=L+1;k?c.push(B,L,Y,Y,L,_):c.push(B,Y,L,Y,_,L)}}h(a,i,(y,w)=>m(y,w,1),!0,1),h(a,l,(y,w)=>m(y,1,w),!1,2),h(a,i,(y,w)=>m(y,w,0),!1,-1);const g=c.length;h(i,l,(y,w)=>m(0,y,w),!1,0),h(i,l,(y,w)=>m(1,y,w),!0,0);const b=Oe(p,c,d);b.setAttribute("cob",new le(u,4)),e===2&&(b.userData.motionGrid=f),b.userData.count=g;const x=b.attributes.normal;for(let y=0;y<=i;y++)for(let w=0;w<=(y?1:a);w++){const M=y*(a+1)+(y?w*a:w),k=p[3*M],z=p[3*M+2],S=n(k-.471,z)[0]-n(k+.471,z)[0],C=n(k,z-.471)[0]-n(k,z+.471)[0],D=Math.hypot(S,.942,C);x.setXYZ(M,S/D,.942/D,C/D)}const v=U(t,b,s);return v.name="奶油与焦化芝士",v}function g1(t,s,o,e){const n=[],r=ie(s.seed+1271*e+231),a=[9,19,31][o];for(let i=0;i<a;i++){const l=It*(e+.081+.838*r()),p=3+27.22*Yn(r()),c=I*r(),d=p*q(l),u=p*F(l),f=4.147+r()*4.614,m=r()*2.91-1.47,h=.68+.717*r(),g=26.19+.76*(1-p/31)+.037*i+1.13*r();n.push(Q(o===2?5:4,o?6:4,(b,x)=>{const v=b===0||b===1?0:1-.158*b,y=f*(2*b-1),w=h*v*q(I*x)+m*q(N*b);return[d+y*F(c)-w*q(c),g+.625*v*F(I*x)-1.776*(2*b-1)**2,u+y*q(c)+w*F(c)]},!0))}return ge(t,G(16772530,.483),n)}function v1(t,s,o){const e={value:s.heat[0]};s.parentUid||p1(t,s,o,e);const{out:n,crowns:r}=t1(s.seed),a=d1(s.seed,r),i=Po("kernel",e),l=Po("blanket",e),p=[],c=[],d=[];for(let u=0;u<3;u++){const f=Re(t,s,u);if(!f)continue;const{surface:m,inside:h}=n[u];cn(f,i,m,o,!0),o&&cn(f,i,h,o,!1);const g=h1(f,l,u,o,a,s.removed);d[u]=g,c.push(g.geometry),!s.parentUid&&!s.removed.length&&g.geometry.setDrawRange(0,g.geometry.userData.count);const b=s.heat[0]<.862&&g1(f,s,o,u);p.push(x=>{const v=Hn(V((x-.115)*1.461));g.scale.y=.823+.177*v,g.position.y=2.08*(1-g.scale.y),b&&(b.visible=x<.857,b.scale.set(1,1-.149*v,1),b.position.y=-3.78*v)})}return{apply(u){e.value=u.heat[0];for(const f of p)f(e.value)},split(){for(const u of c)u.setDrawRange(0,1/0)},contacts(u){const f=[],[m,h]=d[u].geometry.userData.motionGrid?.[0]||[19,12];for(const g of[-1,1]){const b=(u+g+3)%3;if(!d[b])continue;const x=g>0?m-1:1,v=w=>Math.round(h*w)*(m+1),y=g>0?[.327,.704]:[.244,.491,.821];for(const w of y)f.push({lifted:d[u],index:v(w)+x,stuck:d[b],other:v(w+.038)+m-x})}return f}}}function Xn(t,s=2){const o=E(t),e=[16,39,72][s];we(o,ae("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],e,0,0,0,8),se(o,ae("rim"),41.08,.53,.41,e,0,0,9),s&&se(o,ae("heavy"),32.81,.7,14.75,e,0,0,9);const n=be(o,ae("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)be(o,K(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return o}function x1(t,s=2){const{root:o,base:e}=ot("芝士玉米盅"),n=v1(e,t,s),r=[n.apply];if(!t.parentUid&&t.removed.length){const a=ie(t.seed+206);de(e,G(16767362,.319),s?32:8,()=>{const i=I*a(),l=26*a();return[q(i)*l,1.674,F(i)*l,.9+a()*2.9,.3,.6+a()*1.83,0,a()*N]},6)}if(!t.step){const a=E(e,0,24.89,-39),i=Xn(a,s);i.position.z=39,r.push(l=>{const p=l.progress;a.rotation.x=-1.52*p,a.position.y=24.89+4.3*p,a.position.z=-39-8*p})}return o.userData.biteEffect=()=>n.split(),s&&!t.parentUid&&(o.userData.supportBite=(a,i)=>{const l=$r(o,t,a,i,s),p=b1(t,a,i,n.contacts(i)),c=(d,u,f,m=.481)=>{l(d,u,f,m),p?.(d)};return c.lead=.136,c}),s===2&&(o.userData.reviewCut=a=>dt(o,i=>!!i.geometry.attributes.cob,a,()=>({cob:i},l)=>{i.buf[l*4+3]=1})),o.userData.update=(a,i=0)=>{if(+a.id==80)for(const l of r)l(a,i)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function b1(t,s,o,e){if(!e.length||(t.heat?.[0]||0)<.42)return;const n=ie(t.seed+3511*o),r=[],a=G(16771773,.302,0,{side:ne,emissive:4930846}),i=6,l=10;for(const{lifted:b,index:x,stuck:v,other:y}of e){const w=v.localToWorld(v.getVertexPosition(y,oe()));w.y-=.0027;const M=.044+n()*.024,k=66e-5+n()*68e-5,z=[];for(let S=0;S<2;S++){const C=U(s,Q(l,i,()=>[0,0,0]),a);C.frustumCulled=!1,C.raycast=()=>{},z.push(C)}r.push({lifted:b,point:x,free:oe(),plate:w,rest:M,width:k,lines:z,phase:n()*N})}const p=oe(),c=oe(),d=oe(),u=oe(),f=oe(),m=oe(),h=oe(1,0,0),g=oe(0,1,0);return b=>{s.updateWorldMatrix(!0,!0);for(const x of r){x.lifted.getVertexPosition(x.point,x.free),s.worldToLocal(x.free.applyMatrix4(x.lifted.matrixWorld));const v=s.worldToLocal(m.copy(x.plate)),y=v.distanceTo(x.free),w=V((y-x.rest)/.031);p.subVectors(v,x.free).normalize(),c.crossVectors(p,Math.abs(p.y)>.93?h:g).normalize(),d.crossVectors(p,c).normalize();for(let M=0;M<2;M++){const k=x.lines[M];if(k.visible=b>.061&&w<.993,!k.visible)continue;const z=k.geometry.attributes.position,S=.41+.16*q(x.phase);for(let C=0;C<=l;C++){const D=C/l,P=(M?1-S:S)*D*(1-w);u.lerpVectors(M?v:x.free,M?x.free:v,P),u.y-=(.0014+.031*y)*q(P*N)+.009*w*D*D,u.z+=.00134*q(x.phase+P*N)*q(P*N);const A=x.width*(.314+.731*(1-D)**2)*Math.sqrt(.017/(.017+y))*(1-w*.93);for(let j=0;j<=i;j++){const R=j*I/i;f.copy(u).addScaledVector(c,A*q(R)).addScaledVector(d,A*F(R)),z.setXYZ(j*(l+1)+C,f.x,f.y,f.z)}}z.needsUpdate=!0,k.geometry.computeVertexNormals()}}}}const{max:y1,abs:gt,sin:rt,cos:_t}=Math,w1=Qt([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),q1=`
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
`;function M1(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"照烧杏鲍菇",6.13),r=t.seed%461,a=r*.271,i={value:0},l=to("eringi",{grate:.616,grain:.117},q1,i),p=new H(15785402),c=new H(7819577),d=new H,u=s===2?54:s===1?18:8;for(let f=0;f<2;f++){let b=function(v,y,w,M){return h.push(v,y,w,gt(M)===3&&gt(.531-v)<.001?1:0),d.copy(p).lerp(c,y1(1-J(.039,.118,v),J(.792,1,gt(y))*(1-J(.269,.329,v)))).toArray()};const m=Re(o,t,f);if(!m)continue;const h=[],x=Jt(m,l,f?.531:0,f?1:.531,(v,y,w)=>{const[M,k,z]=w1(v),S=gt(y),C=J(.789,1,S),D=J(.921,1,v),P=1-J(0,.116,v),A=.81*(1-w*w);let j=z+y*(k+C*A)+.597*rt(v*7.7+a)+.511*y*_t(v*16.7+.514*a),R=M+(2.48*D-1.73*P)*y-.89*D*y*y+.813*y*rt(6.315*v+a);const T=Ft(r,R,j);R+=T*(.061+.25*D)+A*(D-P),j+=T*(.06+.245*C);const B=(1-J(.275,.322,v))*J(.091,.271,v),Y=C*B*(.55+.38*rt(j*.278+R*.531+a)),L=.549*R+.739*j,_=.663*R-.671*j,W=fe=>gt(fe-Math.floor(fe)-.5),Z=Math.min(W((L+.251*rt(.157*_+.21))*.0766+.23),W((_+.81*rt(.157*L+.751))*.08593+.697)),X=J(.114,.413,v)*(1-J(.84,1,S))*(1-J(.868,1,v))*(1-J(0,.211,Z))*(1-J(-1,-.51,w)),O=1.13*(1-y*y)*(.83+.19*_t(16.7*v+y)),te=4.97+.344*_t(v*7.5+1.9*y+a)+.093*T+O+.049*_t(j*2.4+y+R*.066)-X*1.104,ee=-1.81*Y+.269*rt(v*12.4+a)+.84*C*rt(7.51*v+y)-.878*D-.79*P+w*(te-1.616*C-1.13*D-1.781*P-.83*B*S**4);return[R,ee,j]},b,u,[6,13,29][s],[2,5,8][s],!0);x.name=f?"象牙色菌柄":"褐色菌盖",Mt(x.geometry,h)}return n.push(f=>{i.value=f.step?1:V(f.progress);const m=V((f.heat[0]+f.heat[1])*.5);o.scale.set(1-.054*m,1-.044*m,1-.091*m),o.position.y*=o.scale.y}),Eo(e(),s)}const{max:Nt,min:k1,abs:z1,sqrt:S1}=Math,C1=`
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
`;function En(t,s=2,o=!1){const e=E(t),n=G(16244911,.61,0,{side:ne}),r=o?I*.77:I,a=[16,32,48][s];function i(p,c,d=0){const u=p*r+.18,f=F(u),m=q(u);return[c,(7.41+d)*f,(7.41+d)*m+12.4*V(m*2.21,-1,1)]}U(e,Q(a,4,(p,c)=>i(p,c*17.33-8.665)),n);for(const p of[-1,1])U(e,Q(a,1,(c,d)=>i(c,p*6.93+d*.79,.082)),G(12621131,.36,.38,{side:ne}));const l=be(e,G(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return l.rotation.z=.03,l.userData.handle="peel",e}function ln(t,s,o){const e=t.attributes.normal,n=new ce,r=new ce;for(let a=1;a<s;a++){const i=o*(s+1)+a;n.fromBufferAttribute(e,a).add(r.fromBufferAttribute(e,i)).normalize();for(const l of[a,i])e.setXYZ(l,n.x,n.y,n.z)}for(let a=0;a<=o;a++){const i=a*(s+1);e.setXYZ(i,-1,0,0),e.setXYZ(i+s,1,0,0)}}function D1(t,s,o,e,n){const r=ie(s.seed+131*o+6237),a=[117.33,124.77,114.14][o],i=o*2.038+r()*1.63,l=4.83+.34*F(i),p=r()*1.66;function c(P){const A=q(N*P);return[a*(P-.5),.47*A*q(4.63*P+i)+.319*A+.26*F(7.2*P+i),A*(1.03*q(6.23*P+i)+.566*F(P*7.6+p))+.49*P*q(i)]}function d(P){const A=1-.183*P+.037*F(P*7.24+i)+.014*q(P*17.6+p),j=V((P-.784)/.216);return l*A*S1(Nt(0,1-j**1.41))}const u=new H(6329912),f=new H(10929988),m=new H(4747299),h=new H(8405330),g=new H,b=new H,x=[],v=[],y=[14,26,49][e],w=[8,14,21][e],M=Q(y,w,(P,A,j)=>{const R=Nt(0,(j-3)/(y-3)),T=j===0||j===y?0:j===1?.72:j===2?.988:1,[B,Y,L]=c(R),_=A*I+.046*q(R*5.41+i),W=T*F(_),Z=T*q(_),X=d(R)*(1+.032*F(3*_+i)+.022*q(5*_+4.5*R+p));return x.push(R,W,Z,j<3?1:0),g.copy(f).lerp(u,V(.143+.89*R+.15*F(3*_+R*5.67+i))),g.lerp(m,V((R-.377)*1.59)).multiplyScalar(.979+.069*q(2*_+p)),j<2&&g.lerp(f,.34),v.push(...g.toArray()),[B+(j<3?-.292+.22*W+.331*Z-.062*T:0),Y+W*X,L+Z*X*.952]},!0);ln(M,y,w),M.setAttribute("color",new le(v,3)),e===2&&(M.userData.motionGrid=[[y,w,!0]]),U(t,Mt(M,x),n).name="芦笋茎与髓";const k=[];function z(P,A,j,R,T,B){const Y=[],L=[],_=r(),W=r()*.3-.17,Z=Q(e===2?7:4,e===2?8:5,(X,O,te)=>{const ee=P+j*X/a,[fe,ye,ue]=c(ee),he=X===0||X===1?0:q(N*X)**.699*(1.124-.397*X),pe=q(I*O),je=F(I*O),Ye=d(ee),Ke=Math.min(R,Ye*1.068)*pe*he,Ae=A+W*X+Ke/Nt(.571,Ye),Je=F(Ae),nt=q(Ae),st=Ye-.529*(1-X)**1.73-.087+.175*X+he*(.187+T*((B?.493:.198)+.586*je)),it=V(.293+.427*je-.294*X+.127*_);b.copy(m).lerp(f,it*.817);const oo=V((X-.347)*1.341+.251*pe+.484*(_-.44));return b.lerp(h,oo*(B?.98:.668)).multiplyScalar(.72+.41*_+.31*z1(pe)),B||b.lerp(u,V(1.36-1.736*X)),Y.push(...b.toArray()),L.push(ee,Je*1.58,nt*1.58,0),[fe,ye+Je*st,ue+.954*nt*st]},!0);ln(Z,e===2?7:4,e===2?8:5),Z.setAttribute("color",new le(Y,3)),k.push(Mt(Z,L))}const S=[.112,.332,.534,.663,.737];for(let P=0;P<S.length;P++){const A=S[P]+.017*r();(e||P%2===0)&&z(A,i+2.377*P+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const C=[9,14,19][e];for(let P=0;P<C;P++){const A=P/(C-1),j=.739+.216*A+.009*r(),R=k1((.998-j)*a,11.738-6.286*A+2.379*r());z(j,i+2.314*P+.33*r(),R,3.85-1.173*A+.428*r(),.926+.17*r(),!0)}if(ge(t,n,k).name="苞片与笋尖",e){const P=new kn(1,0);de(t,G(16774867,.397),e===2?21:9,A=>{const j=.092+.678*r(),R=A%2*N+1.889*(r()-.49),[T,B,Y]=c(j),L=d(j)*(1+.032*F(3*R+i)+.022*q(5*R+4.5*j+p))-.061,_=.277+.266*r();return[T,B+F(R)*L,Y+q(R)*L*.955,_*1.317,.887*_,_,R,.554*r(),r()]},4,0,P),P.dispose()}t.updateMatrixWorld(!0);const D=new Ct().setFromObject(t,!0);return{p:t,i:o,low:-D.min.y,high:D.max.y}}function F1(t,s=2){const{body:o,finish:e,updates:n,rest:r}=$e(t,"海盐芦笋",7.57),a=to("asparagus",{grate:1.049,grain:.115,wet:.173},C1),i=[];for(let d=0;d<3;d++){const u=Re(o,t,d,(d-1)*2.03);u&&i.push(D1(u,t,d,s,a))}const l=!t.step&&En(o,s);function p(d){const u=d.step?1:d.progress,f=V((u-.72)/.28),m=d.face===1;let h=0;for(const{low:b,high:x}of i)h=Nt(h,m?x:b);const g=7.57+(h-7.57)*f;o.position.y=g;for(const{p:b,i:x,low:v,high:y}of i)b.position.y=f*(m?h-y:v-h),b.position.z=(x-1)*(11.549+3.227*f),b.rotation.y=[-.037,.018,.043][x]*f;l&&(l.position.set(-17-59*u,.152+8.13*f,0),l.rotation.z=.39*f,l.scale.z=1+.091*u)}p({step:1,face:0}),n.push(p);const c=e();return r[0]=Math.max(0,...i.map(d=>d.low)),r[1]=Math.max(0,...i.map(d=>d.high)),c.userData.update(t),Eo(c,s)}function P1(t,s=2){const{body:o,updates:e,finish:n}=$e(t,"蜂蜜菠萝圈",6.48),r=re(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:ne}}),a=ds(t.seed,!0),i=(l,p,c)=>{const d=I*l-N*.75,u=V((p+1)*.5),{eye:f,glow:m,body:h,channel:g,fine:b,long:x,tissue:v}=a(l,u,c),y=40.12+.919*h+.229*v-2.084*f-.516*c*c,w=12.3+.31*h+.137*v+.264*c*c,M=w+(y-w)*u,k=q(d)*M-2.13*(1-u),z=F(d)*M+1.16*(1-u),S=c*(5.81+.27*h+.17*v+.077*x+.047*b+.184*m-.463*g-.776*f)*(1-.147*Math.abs(p)**12);return[k,S,z]};for(let l=0;l<4;l++){const p=Re(o,t,l);if(!p)continue;const c=.25*l,d=c+.25;Jt(p,r,c,d,i,(g,b,x,v)=>{const y=V((b+1)*.5),{eye:w,glow:M,body:k,channel:z,long:S,tissue:C}=a(g,y,x),D=V((b-.76)*3.4),P=new H(16757781).lerp(new H(16774044),V(.692-.617*y+.279*M+.123*C+.163*S+.173*k));return P.lerp(new H(11883018),V(.584*w+.327*D+.201*z)),P.multiplyScalar(.991+.077*C-.171*z-.163*w),P.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const f=G(16229923,.179,0,{transparent:!0,opacity:.177,side:ne,depthWrite:!1}),m=U(p,Q(54,11,(g,b)=>{const x=$(c,d,b),v=a(x,.411,1),y=i(x,-.62+g*(1.18+.231*v.body)+.173*v.tissue,1);return y[1]+=.052+.131*q(g*N)*(.813+.326*v.long),y}),f,0,0,0,2),h=m.geometry.index.count;e.push(g=>{const b=V((g.step?1:g.progress)*4-l);m.visible=b>.003,m.geometry.setDrawRange(0,Math.floor(b*h/6)*6)})}return n()}function V1(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"黄油香菇",14.3),r=re(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:ne}}),a=re(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:ne}}),i=re(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:ne}}),l=t.seed%41;for(let p=0;p<2;p++){let m=function(x,v){const y=d+x*N,w=30.4+.93*F(y*6+l)+1.13*q(y*3)+.49*q(y*19),M=-13.53+19.57*v**2.19+.73*q(y*7)*v,k=Math.abs(q(y*3))*v,z=V(1-k*10.6)*V((.77-v)*13),S=new H(6173471).lerp(new H(10775878),v*.62+.23*q(v*43+2*y));return S.lerp(new H(16768931),z),f.push(...S.toArray()),[q(y)*w*v,M+z*1.86,F(y)*w*v]};const c=Re(o,t,p);if(!c)continue;const d=(p-1)*N,u=[16,36,72][s],f=[],h=Q(u,[8,19,32][s],m);h.setAttribute("color",new le(f,3)),U(c,h,r),U(c,Q(u,9,(x,v)=>{const y=d+x*N,w=30.4+.93*F(y*6+l)+1.13*q(y*3)+.49*q(y*19);return[q(y)*w*v,-2.46+8.55*v**1.47+.73*q(y*7)*v,F(y)*w*v]},!0),a);const g=[],b=[12,34,56][s];for(let x=0;x<b;x++){const v=d+(x+.27)/b*N;g.push(Q(s?8:4,2,(y,w)=>{const M=$(x%3===0?10.31:4.72,28.86+.37*F(v*19),y),k=v+.016*(w-.5)+.021*q(N*y);return[M*q(k),-2.13+8.46*(M/30)**1.41+2.91*q(w*N)*q(N*y)**.56+.47*q(v*7)*y,M*F(k)]},!0))}ge(c,i,g),U(c,_e([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,d,N),a);for(const x of[d,d+N]){const v=Q(s?24:9,3,(y,w)=>{const M=y*30.31,k=-12.6+18.67*y**2.16,z=-2.21+8.32*y**1.49;return[M*q(x),$(k,z,w),M*F(x)]});U(c,v,a)}if(p===0){const x=be(c,re(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),v=We(c,re(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(y=>{const w=y.step?1:y.progress,M=V(y.heat[0]*1.68);x.visible=w>.01&&M<.99,x.position.y=7.77+26*(1-w)-3.57*M,x.rotation.y=.23+(1-w)*.67,x.scale.set(1-.22*M,1-M,1-.21*M),v.visible=M>.03,v.scale.set(8.3*M,2.04*M,9.75*M)})}}return e()}const{min:Go,max:Xt,abs:qt}=Math,Ne=t=>new H(t),Ce=t=>V(t)**2*(3-2*V(t)),vo=new Map;function j1(t){if(vo.has(t))return vo.get(t);const s=Be(G(16777215,.668,0,{side:ne,vertexColors:!0}));if(vo.set(t,s),!t)return s;const o=Ze();return s.envMapIntensity=.77,s.onBeforeCompile=e=>{e.uniforms.coir={value:o};const n=`varying vec3 nut; varying vec2 strip;
`;e.vertexShader=n+e.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       nut=position;
       strip=uv;
    `),e.fragmentShader=n+`uniform sampler2D coir;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    `)},s.customProgramCacheKey=()=>"38f_coconut",s}function Oo(t,s,o,e,n,r,a=0,i=I){const l=[],p=[],c=[],d=[],u=o+1;for(let m=0;m<e.length;m++)for(let h=0;h<=o;h++){const g=a+h/o*i,{r:b,y:x,c:v,dx:y=0,dz:w=0}=r(g,e[m],h,m);if(l.push(b*q(g)+y,x,b*F(g)+w),c.push(v.r,v.g,v.b),p.push(g/I,n),!m||!h)continue;const M=h+u*m;d.push(M-u-1,M-u,M-1,M-1,M-u,M)}const f=Oe(l,d,p,c);if(i===I){const m=f.attributes.normal,h=new ce,g=new ce;for(let b=0;b<e.length;b++){const x=u*b;h.fromBufferAttribute(m,x),g.fromBufferAttribute(m,x+o),h.add(g).normalize(),h.toArray(m.array,x*3),h.toArray(m.array,(x+o)*3)}}return U(t,f,j1(s))}const A1=[[.047,0],[.047,29.82],[.56,33.18],[2.77,36.12],[7.3,40.34],[14.02,44.78],[19.34,47.41],[26.43,49.16],[37.78,49.87],[51.32,50.05],[64.81,49.91],[72.58,49.48],[78.19,49.17],[79.17,49.03],[80.04,48.63],[81.71,47.19],[88.37,42.21],[95.31,36.11],[102.71,29.87],[107.34,25.93],[109.64,23.71],[110.12,22.64],[110.18,21.54],[110.07,19.18],[109.81,18.31],[107.17,18.58,1],[99.92,26.01,1],[90,36.1,1],[74,43.08,1],[33,41.13,1],[17,28.1,1],[16.998,0,1]];function _1(t,s){let o=1;for(let e=0;e<6;e++){const n=e*N/3+.086*q(e*12.27+s)+s,a=(.891+.025*F(e*3.87+s))/Xt(.04,F(t-n));o=Go(o,a)-.006*Ce(1-qt(o-a)*39)}return o}function R1(t,s,o,e,n){const r=A1.filter(([d],u)=>s>0||u%2||[0,12,14,20,22,24,28,30,31].includes(u)),a=Ne(16775138),i=Ne(14269324),l=Ne(10927200),p=Array.from({length:o+1},(d,u)=>_1(u/o*I,e)),c=Oo(t,s,o,r,0,(d,[u,f,m],h)=>{if(m)return{y:u,r:f,c:Ne(15057294).multiplyScalar(.657+.313*Ce((u-67)/41))};const g=q(d)*f,b=F(d)*f,x=qe(g*.054,b*.056,u*.048+e),v=qe(g*.179,b*.159,u*.216),y=Ce(u/10),w=Ce((u-73.9)/7.4)*(1-Ce((u-98.3)/11.73)*.951),M=1-p[h],k=1-Ce((u-4.6)/16.5),z=.158+.238*x+.117*v+.262*k+.261*w+1.107*M*w,S=Ce((.079-M+.031*x+.027*v)*18)*Ce((u-75.2)/3.01)*(1-Ce((u-78.3)/2.27)),C=a.clone().lerp(i,V(z)).lerp(l,.44*S);C.multiplyScalar(.848+.137*y+.03*x+.06*v);const D=Ce((u-70.18)/8.83)*(1-Ce((u-87)/19)),P=u+D*(1.671*q(2*d+e)+1.07*F(d+e)+2.26*M)+y*(v*.187+.119*x),A=f*(1-.982*w*M)+(1.11*x+.258*v+.41*F(d+e*2))*Go(1,f/21)*(.86-.463*D),j=u>=70?xe(n,P)+5.12:0,R=u>=70?Xt(A,j)+.176*Ce(1-qt(A-j)*1.21):A;return{y:P,r:R,c:C}});c.name="椰青 · 六面削肩"}const fn=[[17,25],[33,38],[74,40],[90,33],[100,22.5],[107.16,14.99],[109.36,12.671],[110.19,13.23],[110.51,15.14],[110.19,17.64],[109.74,18.41],[107.17,18.62],[99.92,26.19],[90,36.19],[74,43.18],[33,41.17],[17,28.16],[17,25]];function un(t,s,o,e,n,r){const a=Ne(16775913),i=Ne(16375732);function l(c,[d,u],f,m){const h=qe(.096*u*q(c),.096*u*F(c),e+d*.15),g=Ce((d-95)/13),b=u+.274*h*g,x=a.clone().lerp(i,.104+.137*h).multiplyScalar(.71+.274*Ce((d-27)/76));return{r:b,y:d+.26*h*g,c:x}}const p=Oo(t,s,o,fn,1,l,n,r);for(const c of[n,n+r]){const d=Q(1,8,(u,f,m,h)=>{const g=l(c,fn[m?h:16-h]);return[g.r*q(c),g.y,g.r*F(c)]});U(p,d,G(16774617,.389,0,{side:ne}))}return p}const L1=[[0,21.61],[.51,21.88],[2.58,20.39],[5.23,16.88],[5.94,10.8],[6.18,6.26],[5.93,5.49],[5.28,5.14],[1,5.11],[-1.42,6.43],[-2.41,10.67],[-2.14,12.11],[-.42,14.4],[0,21.61]];function B1(t,s,o){const e=[18,38,69][o],n=s.seed%971*.097;R1(t,o,e,n,s);const r=un(t,o,Math.ceil(e*.394),n,-.19,2.47);r.name="可刮取的白椰肉",un(t,o,Math.ceil(e*.606),n,2.28,I-2.47).name="贴壳椰肉";const a=E(t,0,110.27,-20),i=Oo(a,o,e,L1,2,(l,[p,c])=>{const d=qe(c*q(l)*.164,c*F(l)*.147,n),u=V(.077+.306*d+.381*Ce((c-18.26)/3.7)+.38*(1-Ce((c-5.8)/1.6))),f=Ne(16774105).lerp(Ne(11893816),u);return{y:p+.261*d,r:c+.36*d,c:f}});return i.position.z=20,i.name="环切椰盖",{crescent:r,lid:a}}function I1(t,s,o,e){let n;const r=({uv:m,color:h},g,b)=>{m.buf[g*2+1]=-1;const x=qe(b.x*.207,b.y*.124,e*.081),v=V((qt(b.x)-33)*.086+.28*x),y=Ne(16576985).lerp(Ne(14265975),v);h.buf[3*g]=y.r,h.buf[3*g+1]=y.g,h.buf[3*g+2]=y.b};r.hollow=!0;const a=()=>{};a.hollow=!0;const l=dt(t,m=>{if(m.userData.fx)return!1;for(let h=m;h&&h!==t;h=h.parent)if(!h.visible)return!1;return!0},e,m=>m.parent.name==="液体"?!1:m.name==="椰青 · 六面削肩"||m.name==="环切椰盖"?r:(m.name==="纸吸管"&&(n=m.parent.parent.position.clone()),a)),p=Ue(o)*1e3;if(!o.ml||qt(e)>=40)return{...l,level:p};const c=Ne(16775908),d=Ne(13883054),u=n&&qt(e-n.z)<4.14,f=u?Math.sqrt(4.14**2-(e-n.z)**2):0;for(const m of[-1,1]){const h=[],g=Q(13,42,(b,x)=>{const v=$(17,p,x),y=xe(o,v),w=Math.sqrt(Xt(0,y*y-e*e)),M=u?Go(w,Xt(0,f+n.x*m)):0,k=m*$(M,w,b),z=V(.529-.268*x+.347*b+.079*q(.13*v+.73*b)),S=c.clone().lerp(d,z);return h.push(S.r,S.g,S.b),[k,v,e+.004]},m<0);g.setAttribute("color",new le(h,3)),U(s,g,G(16777215,.419,0,{vertexColors:!0,side:ne})).name="椰水切面"}return{...l,level:p}}const xo=new Map;function bo(t,s,o,e){t.save(),t.translate(s,o),t.rotate(-.34),t.fillStyle="#ffd3b3",t.beginPath(),t.arc(0,0,e,0,I),t.fill(),t.fillStyle="#fff1d5",t.beginPath(),t.arc(0,0,e*.94,0,I),t.fill();for(let n=0;n<10;n++){const r=I*n/10;t.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],t.beginPath(),t.moveTo(F(r)*e*.12,q(r)*e*.12),t.arc(0,0,e*.855,r+.04,r+I*.1-.04),t.closePath(),t.fill(),t.strokeStyle="#f7a17e",t.lineWidth=1.2;for(let a=0;a<7;a++){const i=r+.08+a*.062,l=a%3*.15;t.beginPath(),t.moveTo(F(i)*e*(.19+l),q(i)*e*(.19+l)),t.lineTo(F(i)*e*(.8-l*.4),q(i)*e*(.8-l*.4)),t.stroke()}}t.restore()}function yo(t,s,o,e,n){const r=t.createRadialGradient(s-.3*e,o-.4*e,1,s,o,e);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),t.fillStyle=r,t.beginPath(),t.arc(s,o,e,0,I),t.fill(),t.fillStyle="#3f344f",t.beginPath();for(let a=0;a<10;a++){const i=a*I/10+n,l=(a%2?.18:.35)*e;t.lineTo(s+.1*e+l*F(i),o-.38*e+l*q(i))}t.closePath(),t.fill()}function N1(t){const s=document.createElement("canvas"),o=s.width=t===108?512:1536,e=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[t],[a,i,l,p,c,d]=r,u=ie(537);n.fillStyle=a,n.fillRect(0,0,o,e);const f=o/2;if(t===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(o,510),n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill();for(let m=0;m<11;m++){const h=m*160-65;n.fillStyle=m%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,e),n.lineTo(h+64,428+m%3*50),n.lineTo(h+160,e),n.closePath(),n.fill()}bo(n,f,450,121),bo(n,f-318,297,74),bo(n,f+340,495,90),n.strokeStyle="#ffdbb0";for(let m=0;m<52;m++){const h=u()*o,g=90+u()*580;Math.abs(h-f)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,g,2+u()**2*8,0,I),n.stroke())}}else if(t===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let m=0;m<=o;m+=8)n.lineTo(m,432+38*q(m*.014));n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill(),yo(n,f-62,459,79,.43),yo(n,f+54,411,70,.91),yo(n,f+40,501,74,1.17)}else if(t===100)for(let m=0;m<9;m++)n.save(),n.translate(f,454),n.rotate(m*I/9+.21),n.fillStyle=m%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let m=0;m<16;m++){n.beginPath();for(let h=0;h<=o;h+=4)n.lineTo(h,352+m*13+22*q(h*.011+m*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=i,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",f,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(p,f,200),n.font="bold 23px sans-serif",n.fillText(c,f,251),n.fillStyle=l,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",f,655),n.font="21px serif",n.fillText(d+" mL",f,703),t!==108){n.textAlign="left",n.fillStyle=i,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=i;for(let m=160;m<360;m+=17)n.fillRect(60,m,128+104*u(),2.6);for(let m=65;m<280;m+=5+5*u())n.fillRect(m,474,1.5+u()*3.6,92)}return s}function Zo(t,s=.39,o=0){if(!xo.has(t)){const e={100:14135431,101:15893877,107:15391727,108:6833202}[t];let n;typeof document<"u"&&(n=Be(new qn(N1(t))),n.colorSpace=Mn,n.anisotropy=4),xo.set(t,Be(G(n?16777215:e,s,o,n?{map:n}:{})))}return xo.get(t)}function Gn(t,s,o,e,n,r,a=I){const i=_e([[o,n],[e,n]],r,-a*.5,a);return U(t,i,Zo(s,.48))}function On(t,s,o,e=2){const n=[16,34,62][e],r=G(14867406,.26,.74,{side:ne}),a=E(t,0,s,0),i=be(a,r,12.2,.37,10.4,o+4,.2,0,.18);i.userData.handle="peel";const l=e===2?12:5,p=U(a,Q(n,l,()=>[0,0,0],!0),r);p.userData.handle="peel";const c=p.geometry.getAttribute("position"),d=E(a);de(d,K(15785938,.27),e?11:5,f=>[F(f*2.12)*5,-.76,q(f*2.19)*3,1.2,.51,.97],6);let u=-1;return(f,m=!0)=>{if(i.visible=m,f===u)return;u=f;const h=o-f*o*2;for(let g=0;g<=n;g++){const b=(g/n-.5)*N,x=o*q(b),v=Math.max(0,x-h),y=Math.min(N*.91,v/4.1),w=Math.max(0,v-N*.91*4.1),M=Math.min(h,x)+4.1*q(y)-w*.79,k=4.1*(1-F(y))+w*.63;for(let z=0;z<=l;z++){const S=F(b)*o*(z/l*2-1);c.setXYZ(z*(n+1)+g,M,k+.12*F(1.91*S+.77*x),S)}g===n&&(i.position.set(M+5.12*F(y),k+5.12*q(y),0),i.rotation.z=y,d.position.set(M-o*.76,k*.62,0),d.rotation.z=.79*y,d.visible=f>.38)}c.needsUpdate=!0,p.geometry.computeVertexNormals(),p.geometry.computeBoundingSphere()}}function Zn(t,s=2){const o=E(t),e=[14,35,72][s],n=G(11641034,.35,0,{side:ne});if(we(o,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],e),s){const r=[],a=s===2?62:32;for(let i=0;i<a;i++){const l=I*i/a;r.push(new _o(.78,10,.51).translate(0,7.11,21.95).rotateY(l))}ge(o,K(12760538,.37),r),se(o,K(13747935,.33),17.74,.28,15.47,e),se(o,K(16776438,.4),7.04,.56,15.58,e),be(o,16777198,7.92,.27,.78,0,15.61,0,.09)}return o.userData.handle="cap",o}function T1(t,s,o){Xo(t,s,o);const e=[18,36,61][o],n=G(16315886,.41,0,{transparent:!0,opacity:.76,side:ne});we(t,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],e,0,0,0,11),Gn(t,107,22.45,80.16,31.06,e),se(t,K(12629458,.39),21.16,1.59,113.51,e),se(t,K(15921133,.4),20.54,1.06,111.18,e);const r=E(t);if(o>0){const f=[];for(let h=0;h<=54;h++){const g=I*h/18;f.push([20.15*q(g),117.76+h*.157,20.15*F(g)])}Fe(t,K(15261144,.41),f,.64,54,5);const m=ie(s.seed+1537);de(r,re(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=m()*I,g=m()*20+6;return[q(h)*g,11.63+m()*6.57,F(h)*g,1+m()*2.45,1.61,1.9]},6,0)}const a=E(t),i=re(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:ne}});function l(f,m){return U(a,Q(o===2?48:18,8,(h,g)=>{const b=f+h*m,x=.72*q(17*b)+.69*F(25*b)+2.58*Math.max(0,q(8*b))**6,v=91.71+2.23*F(b*3.25)+1.64*V(x),y=$(78.11-x,v,g),w=xe(s,y)-.31-.19*q(23*b+g*7);return[w*q(b),y,w*F(b)]}),i,0,0,0,6)}l(.77,I-1.54);const p=l(-.77,1.54),c=Pt(t,s,o,()=>31,13.09,86,62);let d,u;return s.step===0&&(d=Zn(t,o)),s.step<2&&(u=On(t,130.52,19.53,o)),f=>{if(d){const m=f.step>0?1:f.progress;d.position.y=115.87+11.78*m+24.71*V((m-.73)*3.71),d.rotation.y=m*I*2.76,d.rotation.z=.42*V((m-.78)*4.54),d.visible=m<.999}c&&(c.visible=f.ml>0),a.visible=f.ml<198||f.removed?.includes(0),p.visible=!f.finishStep,r.visible=(f.finishStep||0)<2,r.position.y=f.ml<=.005?-3.69:0,u&&u(f.step===1?f.progress:0,f.step===1||f.progress>.76)}}function W1(t,s,o=2){Xo(t,s,o);const e=[15,34,61][o],n=K(12040372,.18,.86);Gn(t,100,22.17,101.71,31.59,e);const r=[];for(const u of[-1,1])r.push(Ie([[12.93*u,166.68,-.2],[14.43*u,170.3,-4.8],[13.4*u,178.36,-12.8],[11.7*u,185,-14.4]],.94,14,5));if(ge(t,n,r),se(t,n,13.49,.98,168.42,e),se(t,ae("rim"),13.82,1.76,183.87,e,0,0,12),se(t,ae("heavy"),13.96,1.39,158.7,e,0,0,12),o){const u=[];for(let f=0;f<31;f++){const m=f*I/31;u.push(Ie([[31.4*q(m),106.33,31.4*F(m)],[31.61*q(m),116.4,31.61*F(m)],[29.2*q(m),128.1,29.2*F(m)]],.92,9,4))}ge(t,ae("heavy"),u,12),Pt(t,s,o,f=>xe(s,f)+1.88,9.42,148,98)}const a=E(t,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",Fe(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,o?31:15,6);const l=E(t,0,184.4,-14.4),p=[];for(const u of[-1,1])p.push(Xe(t,n,.95,1,11.7*u,184.21,-14.4,8));const c=E(l,0,3.94,14.4);c.userData.handle="cork";for(const u of[-1,1])Fe(c,n,[[11.7*u,-3.4,-14.4],[13.56*u,7.61,-8.14],[13.37*u,7.69,1.11]],.96,7,5);const d=re(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return we(c,d,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],e),se(c,K(11874080,.42),12.82,1.82,2.81,e),Xe(c,n,1.02,30,0,7.52,1.11,8).rotation.z=N/2,Xe(c,K(9254976,.36),8.3,.23,0,10.63,0,e),o&&se(c,K(15582346,.32,.16),5.82,.37,10.9,e),u=>{const f=V(u.step+u.progress),m=V(u.step-1+u.progress);a.rotation.x=-f*1.27;const h=V(m/.25)*(1-V((m-.39)/.54));l.position.y=184.4+f*.96+10.26*h,l.rotation.x=-2.79*V((m-.23)*1.39);for(const g of p)g.position.y=(184.4+l.position.y)*.5,g.scale.y=l.position.y-184.4+1.18}}function $n(t,s,o){const e=s===108,n=E(t);n.userData.handle="straw";const r=K(e?16182234:16773839,.51),a=e?o?14:8:[10,18,28][o],i=E(n),l=e?2.52:4.14,p=e?82.1:136.8,c=[[0,l],[p,l],[p+.26,l-.44],[p-.07,l-.56],[p-4.6,l-.56]];e||c.push([0,l-.56],[0,l]),we(i,r,c,a).name="纸吸管";const d=E(n,0,e?11.4:p-1.25,0),u=e?77.5:26.75,f=e?1.99:4.19,m=[[0,f],[u,f],[u+.23,f-.46],[u,f-.57],[u-5.3,f-.57]];if(e||m.push([0,f-.57],[0,f]),we(d,r,m,a),Xe(d,K(6634533,.71),f-.58,.21,0,u-4.7,0,10),o){const b=[];for(let x=0;x<8;x++)b.push(new Ao(f+.08,.22,4,e?a:Math.min(a,18)).rotateX(-N/2).translate(0,u-18+x*.91,0));ge(d,K(14733494,.42),b)}const h=E(n),g=e?ae("heavy"):G(14998203,.56);be(h,g,e?9.26:13.7,e?94.64:162.6,e?5.7:8.51,0,e?43.2:80.4,0,1.6,13);for(const b of[-1,e?88.45:159.12])be(h,16378321,e?9.45:14.86,3.58,1.81,0,b,0,.42);return{origin:n,inner:d,sleeve:h}}function U1(t,s,o=2){const e=[12,24,48][o],{lid:n,crescent:r}=B1(t,s,o);let a;if(s.step===0){a=E(n,0,6.44,20),a.userData.handle="tab",Xe(a,K(14136945,.35),6.04,5.82,0,-2.42,0,e);const c=se(a,K(7511878,.33),6.08,.99,1.02,e,4.77);c.rotation.z=.21}const i=$n(t,102,o),{origin:l,sleeve:p}=i;return c=>{const d=c.step+c.progress,u=c.lidLift??(c.finishStep?1:0);r.visible=(c.finishStep||0)<2,a&&(a.position.y=6.44+28*V(d),a.rotation.z=.93*V(d)),n.rotation.x=-1.87*V((u-.39)*1.68),p.visible=d<2;const f=V((d-1.71)/.29),m=ls.smoothstep(d,1,1.71),h=V(d-2),g=V((u-.44)*3.4),b=111*V(u/.42)-127.537*V((u-.76)/.24),x=1-f*f*(3-2*f),v=56.65*x+69.49*g,y=$(1.02061,.878,g),w=3.08+174.92*m-160.61*h+b;l.position.set(q(y)*v,w,F(y)*v),l.rotation.set(-.197*g,y,0,"YXZ"),p.position.set(0,3.08+2.4*(1-x)-w,56.65*(1-x)),p.rotation.x=.31*(1-x),p.scale.z=1-.74*(1-x)}}function Y1(t,s,o=2){const e=E(t),n=re(14730143,{rough:.58,grain:.29,dots:.1}),r=re(6832945,{rough:.55,grain:.31,scale:1.32}),i=[U(e,new _o(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const g=U(e,new zn(62.17,101.01,8,14),Zo(108,.58),0,51.97,h*21.36);h<0&&(g.rotation.y=N),i.push(g);const b=U(e,Q(1,1,(x,v)=>[(x-.5)*63.7,102.41+16.89*v,h*(1-v)*21.29]),h===1?n:r);b.material.side=ne,U(e,Q(3,2,(x,v)=>[h*(31.87-8.23*q(x*N)*q(v*N)),102.39+v*16.87,(x-.5)*42.59*(1-v)]),n),Fe(e,K(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}be(e,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)be(e,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const l=E(e,-11.88,111.13,10.56);l.rotation.x=.683,se(l,K(8475443,.3),4.12,.63,.21,18);const p=Xe(l,G(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:c,sleeve:d,inner:u}=$n(e,108,o),f=i.map(h=>h.geometry.attributes.position.clone());let m=-1;return h=>{const g=h.step+h.progress,b=V(g),x=V(g-1),v=V(g-2),y=h.crushed?V(+h.crushed):0;if(d.visible=g<1,d.position.set(8.6*b,-35*b,0),d.rotation.z=b*.23,u.position.y=11.02+64.76*x,c.position.set($(25.51,-11.88,b),5.71+119.27*b-118.96*v,$(24.3,10.56,b)),c.rotation.z=.01+.41*q(N*b),p.rotation.x=.41*v,y!==m){m=y;for(let w=0;w<i.length;w++){const M=i[w].geometry.attributes.position,k=f[w];for(let z=0;z<k.count;z++){const S=k.getX(z),C=k.getY(z),D=k.getZ(z),P=V(1-Math.abs(C)*.0194),A=P*P*(3-2*P),j=1-.33*A*y,R=(1.12*q(C*.28)+.91*q(2.27*C+S*.13))*A*y;M.setXYZ(z,S*(1+.092*A*y),C+R,w?(j-1)*21.16+R:D*j+Math.sign(D)*R)}M.needsUpdate=!0,i[w].geometry.computeVertexNormals()}}e.scale.set(1+.06*y,1-.23*y,1-.86*y)}}function H1(t,s){const{root:o,base:e}=ot("饮品拆封残件"),n=K(12030032,.29,.48);if(t===100)se(e,n,13.73,.86,.88,21),be(e,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(t===102&&s===0)Xe(e,13874036,6.14,5.72,0,2.97,0,19),se(e,7511878,6.08,.95,6.51,18,4.77);else if(t===107&&s===0)Zn(e,2);else if(t===107)On(e,1.81,18,2)(.71);else if(t===108||t===102){const r=t===108?91:151;be(e,t===108?ae("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])be(e,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return o}const wo=new Map;function X1(t){return wo.has(t)||wo.set(t,Be(G(16777215,t?.28:.39,t?.71:0,{side:ne,vertexColors:!0}))),wo.get(t)}function E1(t,s,o,e){if(s.length<2)return;const n=new Ve().copy(t.matrixWorld).invert(),r=new Ve,a=new Bo,i=[],l=[],p=[],c=[],d=new ce,u=new H;for(const h of s){const g=h.geometry,b=g.attributes,x=i.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let v=0;v<b.position.count;v++)d.fromBufferAttribute(b.position,v).applyMatrix4(r),i.push(d.x,d.y,d.z),d.fromBufferAttribute(b.normal,v).applyNormalMatrix(a),l.push(d.x,d.y,d.z),o.vertexColors&&(b.color?u.fromBufferAttribute(b.color,v):u.set(16777215),u.multiply(h.material.color),p.push(u.r,u.g,u.b));if(g.index)for(const v of g.index.array)c.push(v+x);else for(let v=0;v<b.position.count;v++)c.push(x+v);h.removeFromParent()}const f=new Zt;f.setAttribute("position",new le(i,3)),f.setAttribute("normal",new le(l,3)),p.length&&f.setAttribute("color",new le(p,3)),f.setIndex(c);const m=U(t,f,o);e!=null&&(m.userData.part=e)}function G1(t,s,o){if(!s.owner?.startsWith("stock:")||o>1||o===1&&+s.id!=79||+s.id==73||+s.id==104)return t;const e=t.children[0],n=new Map;t.updateWorldMatrix(!0,!0);function r(a,i){if(a.visible){if(i=a.userData.part??i,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const l=X1(a.material.metalness>.52),p=l.id+":"+i;n.has(p)||n.set(p,{part:i,m:l,list:[]}),n.get(p).list.push(a)}for(const l of a.children)r(l,i)}}r(e);for(const{list:a,m:i,part:l}of n.values())E1(e,a,i,l);return delete t.userData.setProgress,delete t.userData.update,t}const Vo={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function O1(t){const s=t.dipRemoved??t.removed,o=Vo[t.id].filter((i,l)=>!s.includes(l)),e=Math.min(...o.map(i=>i[0])),n=Math.max(...o.map(i=>i[1])),r=V((n-e)*.296,7.51,28.22),a=t.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-e)-r}}function mn(t,s,o=!1){const e=G(16777215,o?.28:.13,.018,{vertexColors:!0,side:ne,envMapIntensity:1.42,transparent:!o,opacity:o?1:t===1?.46:.61});return o||(e.depthWrite=!0),e.customProgramCacheKey=()=>"isle38-glaze-"+(o?"piece":"coating"),e.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),o||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},e}const vt=()=>({p:new ce,n:new ce,d:0});function Rt(t,s,o){const e=t.d/(t.d-s.d);return o.p.lerpVectors(t.p,s.p,e),o.n.lerpVectors(t.n,s.n,e).normalize(),o.d=0,o}function Z1(t,s,o,e,n,r,a,i){const l=[],p=[],c=[],d=[],u=ie(e.seed+o*8843),f=e.sauce===1,m=new H(f?14387752:5379334),h=new H(f?16763990:11749910),g=new H,b=new Ve().copy(t.matrixWorld).invert(),x=new Ve,v=new Bo,y=vt(),w=vt(),M=vt(),k=vt(),z=vt(),S=new ce,C=new ce,D=new ce,P=e.seed%67*.24;function A(L){const{p:_,n:W,d:Z}=L,X=V(Z*.162),O=.05+X*(.15+.043*F(.51*_.z+.29*_.y));l.push(_.x+W.x*O,_.y+W.y*O,_.z+W.z*O),p.push(W.x,W.y,W.z),g.copy(m).lerp(h,.56-.39*X+.12*q(.51*_.z+.33*_.x)).multiplyScalar(.79+u()*.35),c.push(g.r,g.g,g.b)}function j(L,_,W){if(L.n.y+_.n.y+W.n.y<-.93||(A(L),A(_),A(W),n===0||L.n.y+_.n.y+W.n.y<1.29))return;const Z=.5*D.crossVectors(S.subVectors(_.p,L.p),C.subVectors(W.p,L.p)).length(),X=Math.floor(Z*(f?.066:.019)*(n===2?1:.44)+u());for(let O=0;O<X;O++){const te=Math.sqrt(u()),ee=u(),fe=(1-te)*L.p.x+te*(1-ee)*_.p.x+te*ee*W.p.x,ye=(1-te)*L.p.y+te*(1-ee)*_.p.y+te*ee*W.p.y,ue=(1-te)*L.p.z+te*(1-ee)*_.p.z+te*ee*W.p.z;d.push([fe,ye+.32,ue])}}function R(L,_,W){j(L,Rt(L,_,k),Rt(L,W,z))}function T(L,_,W){const Z=Rt(_,W,k),X=Rt(L,W,z);j(L,_,Z),j(L,Z,X)}if(s.traverseVisible(L=>{if(!L.isMesh||L.isInstancedMesh||L.material.transparent||L.material.metalness>.68)return;const _=L.geometry,W=_.attributes.position,Z=_.attributes.normal,X=_.index?.array;if(!Z)return;x.multiplyMatrices(b,L.matrixWorld),v.getNormalMatrix(x);function O(ee,fe){const ye=X?X[fe]:fe,ue=ee.p.fromBufferAttribute(W,ye).applyMatrix4(x);ee.d=i*ue.x-a+.22*(ue.y-10)+1.65*q(.49*ue.z+P)+1.47*F(.144*ue.y+.31*ue.z)+.52*q(.81*ue.z+.54*ue.y),ee.n.fromBufferAttribute(Z,ye).applyNormalMatrix(v)}const te=Math.min(X?.length||W.count,_.drawRange.count);for(let ee=0;ee<te;ee+=3)switch(O(y,ee),O(w,ee+1),O(M,ee+2),(y.d>0?1:0)+(w.d>0?2:0)+(M.d>0?4:0)){case 1:R(y,w,M);break;case 2:R(w,M,y);break;case 4:R(M,y,w);break;case 3:T(y,w,M);break;case 5:T(M,y,w);break;case 6:T(w,M,y);break;case 7:j(y,w,M);break}}),!l.length)return;const B=E(t);B.name=f?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const Y=new Zt;if(Y.setAttribute("position",new le(l,3)),Y.setAttribute("normal",new le(p,3)),Y.setAttribute("color",new le(c,3)),U(B,Y,mn(e.sauce,r),0,0,0,3),d.length){const L=f?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];de(B,mn(e.sauce,r,!0),d.length,_=>{const W=(f?.68:.46)*(.66+u());return[...d[_],W,W*.78,W*(1.12+u()),.36*u(),N*u(),.55*u(),L[_%L.length]]},n===2?6:5,4)}B.matrix.multiplyMatrices(new Ve().copy(s.matrixWorld).invert(),t.matrixWorld),B.matrixAutoUpdate=!1,s.add(B)}function $1(t,s,o){if(!s.sauce||!Vo[s.id]||s.removed.length>=Vo[s.id].length)return t;const e=t.children[0],{edge:n,side:r}=O1(s),a={value:0};t.updateWorldMatrix(!0,!0);const i=[];e.traverseVisible(l=>{l.userData.part!=null&&i.push(l)});for(const l of i)Z1(e,l,l.userData.part,s,o,a,n,r);if(+s.id==73){const l=t.userData.update,p=t.userData.lift;t.userData.lift=c=>{p?.(c),a.value=c*10.65*(.0177/.95)**2},t.userData.update=(c,d)=>{l(c,d),a.value=(+c.held||0)*10.65*(.0177/.95)**2},t.userData.update(s,0)}return t}const Tt={x:-26,z:-6.2,r:2.73},Kn=t=>11.33+124.34*t;function K1(t){const{x:s,z:o}=Tt,e=E(t,s,0,o);e.name="伸缩吸管",e.userData.handle="sipper";const n=G(12796464,.318,.046),r=G(16770228,.351),a=G(7090209,.475),i=G(14076595,.254,.702),l=E(e),p=we(l,i,[[0,1.62],[0,2.13],[1,2.13],[1,1.59],[0,1.62]],24);p.name="吸管内芯",we(l,n,[[.01,1.69],[.04,2.1],[.24,2.42],[4.4,2.36],[4.6,2.19],[4.63,1.94]],22),se(l,r,2.37,.14,3.29,24),Fe(e,r,[[0,137,0],[0,146,0],[-1,150,.15],[-4,153,.84],[-9,156,1.41],[-18,161,3.33],[-28,166,5.7]],2.71,22,19);const d=E(e,-28,166,5.7);d.quaternion.setFromUnitVectors(oe(0,1,0),oe(-10,5,2.37).normalize()),we(d,n,[[-12.9,2.52],[-12.7,2.78],[.21,2.78],[.43,2.58],[.45,2.1],[-5,2.1]],24),Xe(d,a,2.19,.24,0,-.98,0,20),se(d,r,2.76,.17,-8.82,24),se(d,r,2.76,.15,-9.75,24),we(e,n,[[133,2.18],[133.24,2.7],[134.33,2.78],[147,2.79],[148,2.3]],24),se(e,i,2.73,.27,136.74,24);const u=G(0,1);return u.visible=!1,U(e,new fs(7.6,36,3,8),u,-13,154,2.34).quaternion.copy(d.quaternion),{root:e,pose(m){l.position.y=m,p.scale.y=Math.max(1,137-m)}}}function J1(t){let s;return o=>{const e=o.sipper!=null;e&&!s&&(s=K1(t)),s&&(s.root.visible=e,e&&s.pose(Kn(o.sipper)))}}function qo(t,s,o,e,n,r,a,i,l=.19){const p=new ms(o,{depth:e,bevelEnabled:i>0,bevelThickness:l,bevelSize:l,bevelSegments:1,curveSegments:i===2?24:10});return p.rotateX(-N/2),U(t,p,s,n,r,a)}function Mo(t,s,o,e){const n=new us;return n.absellipse(t,s,o,e,0,I,!0),n}function Q1(t,s){const o=K(13224905,.23,.81),e=K(6842723,.29,.64),n=K(9145480,.31,.74),r=[20,36,72][s];we(t,o,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),se(t,e,24.68,.52,118.77,r);const a=new no;a.absarc(0,0,22.67,0,I,!1),a.holes.push(Mo(-13.2,0,7.77,9.68)),qo(t,o,a,.43,0,119.05,0,s);const i=E(t,-5.66,119.52,0);i.name="压舌";const l=new no;l.absellipse(-7.6,0,7.13,9.07,0,I,!1),qo(i,n,l,.33,0,-.47,0,s,.16),We(i,o,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const p=We(t,G(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),c=de(t,G(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,m=>{const h=I*m/17,g=m%2?6.17:5.8;return[-13.23+F(h)*g,118.94+.98*q(h),q(h)*g*1.16,.72,.68,.75]},5,11);se(t,e,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const u=E(t,-.71,120.96,0);u.name="拉环",u.userData.handle="tab";const f=new no;if(f.moveTo(-7.25,-3.14),f.quadraticCurveTo(-8,-.04,-7.25,3.14),f.quadraticCurveTo(-4.3,6.2,.68,5.91),f.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),f.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),f.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),f.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),f.holes.push(Mo(11.77,0,5.05,4.74)),f.holes.push(Mo(0,0,3.29,3.72)),qo(u,o,f,.73,0,-.34,0,s,.27),Xe(t,e,2.12,1.71,-.71,120.56,0,12),We(t,o,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){se(u,n,5.77,.44,.49,r,11.77),se(u,o,5.33,.35,.68,r,11.77);for(const m of[1,-1])Fe(t,n,[[1.3,119.87,9.66*m],[8.8,119.88,12.21*m],[14.38,119.86,9.42*m]],.43,11,4)}return m=>{const h=m.step>0?1:V(m.progress||0);p.visible=h>.23,c.visible=h>.49&&m.ml>282,i.rotation.z=V((h-.18)/.58)*1.18,u.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function ea(t,s,o){const e=[19,36,72][o],n=K(13224905,.24,.84),r=E(t);we(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],e);const a=o===2?18:o?8:2,i=Array.from({length:a+1},(b,x)=>[13+90*x/a,31.19]),l=_e([[9.28,31.03],...i,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],e,-N),p=l.getAttribute("position"),c=l.getAttribute("uv");for(let b=0;b<p.count;b++)c.setY(b,(p.getY(b)-9.3)/108.48);U(r,l,Zo(101,.29,.32));const d=_e([[117.95,26.24],[111.5,27.87],[105,30.21],...i.map(([b])=>[b,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],e,-N);U(r,d,K(6381145,.38,.69));const u=Q1(r,o),f=[l,d],m=f.map(b=>b.attributes.position.clone());let h=0;const g=Pt(r,s,o,()=>31.2,16,102,104);return b=>{u(b),g&&(g.visible=!b.crushed);const x=b.crushed?V(+b.crushed):0;if(x!==h){for(let v=0;v<f.length;v++){const y=f[v],w=y.attributes.position,M=m[v];for(let k=0;k<M.count;k++){const z=M.getX(k),S=M.getY(k),C=M.getZ(k),D=Math.atan2(C,z),P=V((S-13)/90),A=Math.sqrt(Math.max(0,q(N*P)))*x,j=q(10*N*P+.86*q(3*D))*.15,R=1+A*(j-.12+.242*F(3*D+P*N)+.097*q(9*D+.42*P));w.setXYZ(k,z*R+3.5*A,S+A*(5.1*q(6*D+3*P)+2.9*F(2*D+6*P)),C*R-2.84*A)}w.needsUpdate=!0,y.computeVertexNormals(),y.computeBoundingSphere()}h=x}r.scale.set(1+.08*x,1-.74*x,1+.06*x)}}const pn=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,ta=`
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
`,oa=`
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
`;function na(t){const s=G(15072252,.089,.02,{transparent:!0}),o=new ve,e=new ve,n=new ce(.501,.482,.486).multiplyScalar(t);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:o},r.uniforms.uBath={value:e},r.uniforms.uIceNoise={value:Ze()},r.uniforms.uIceSize={value:n},r.vertexShader=pn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=pn+r.fragmentShader.replace("void main() {",ta+`
void main() {`).replace("#include <opaque_fragment>",oa)},{material:s,plane:o,tint:e,side:t}}function sa(){const t=G(14081112,.211,0,{side:ne,envMapIntensity:1.17});return t.customProgramCacheKey=()=>"isle38-lime-cells",t.onBeforeCompile=s=>{s.uniforms.uPulpField={value:Ze()},s.vertexShader=`varying vec3 vPulp;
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
      `)},t}function ra(t,s,o=2){const e=E(t);e.name="青柠薄轮";const n=ie(s.seed+491),r=[16,32,56][o],a=_e([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);$t(a,(l,p,c)=>{const d=Math.atan2(l,c),u=1+.008*q(9*d)+.006*F(18*d+p*.76);return[l*u,p+.081*q(7*d+p),c*u]}),U(e,a,re(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),Xe(e,K(15726252,.38),21.21,5.52,0,0,0,r);const i=[];for(let l=0;l<2;l++){const p=l===0?1:-1;for(let c=0;c<9;c++){const d=c*I/9+.018,u=I/9-.043;i.push(Q(o===2?7:3,o===2?6:3,(f,m)=>{const h=d+f*u,g=2.1+(17.8+.8*q(h*6)+.48*F(h*19))*m,b=.12+.62*q(f*N)*q(m*N);return[q(h)*g,(2.72+b)*p,F(h)*g]},l===0))}}if(ge(e,sa(),i),o===2){const l=[];for(let p=0;p<9;p++){const c=p*I/9;l.push(Ie([[1.17*q(c),3.21,1.17*F(c)],[8.44*q(c+.022),3.16,8.44*F(c+.022)],[13.75*q(c-.017),3.27,13.75*F(c-.017)],[20.93*q(c+.016),2.85,20.93*F(c+.016)]],.195,8,4))}ge(e,K(15789723,.27),l)}if(o>0){const l=o===2?152:42;de(e,G(16777215,.245,0,{vertexColors:!0}),l,p=>{const c=p%9,d=I*(c+.1+n()*.8)/9,u=4.2+n()*14,f=[16120218,15265125,16772721,13160772,16446613][p%5],m=p%4===0?-1:1;return[u*q(d),m*(3.09+.27*n()),u*F(d),.19+n()*.21,.25,.84+n()*1.14,0,d,0,f]},5),de(e,K(16774863,.37),4,p=>{const c=I*(p*2.31+.5)/9;return[q(c)*6.3,3.36,F(c)*6.3,.67,.29,1.55,0,c]},7),de(e,K(11650867,.41),o===2?78:28,p=>{const c=I*n(),d=22.71*(1+.008*q(9*c));return[d*q(c),n()*3.8-1.92,d*F(c),.23,.24,.22]},5)}return s.id===98&&e.traverse(l=>{l.isMesh&&(l.material.userData.shared&&(l.material=l.material.clone(),delete l.material.userData.shared),l.material.transparent=!0,l.material.forceSinglePass=!0,l.material.depthWrite=!0,l.renderOrder=3.28)}),e}function aa(t,s,o){const e=E(t);e.name="冰块";const n=ie(s),r=23.2+1.3*n(),a=new bn(r,r*.96,r*.97,o===2?2:1,2.24);$t(a,(l,p,c)=>{const d=Math.max(0,(l+p+c-r*.94)/3);return[l-d+.19*q(.34*p+.53*c),p-d+.21*q(.42*l+.36*c),c-d+.18*F(.49*p+.27*l)]});const i=na(r);if(e.contact=i,U(e,a,i.material,0,0,0,8.24),U(e,a,ae("back",!0),0,0,0,2),o){de(e,ae("bubble"),o===2?17:7,p=>{const c=n()*16-8,d=.17+n()*.45;return[n()*7-3.5,c,n()*7-3.5,d,2*d+n()*.9,d,.17,1.4*n(),.24]},5,4);const l=Q(7,3,(p,c)=>[p*15.28-7.14,(c-.5)*(1-p)*9.31+3.72*p+n()*1.42,4.14*F(p*3+c*.74)]);U(e,l,G(16777215,.27,.06,{transparent:!0,opacity:.14,side:ne}),0,0,0,3),ge(e,ae("rim"),[Ie([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),Ie([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(o>0){const l=G(13099756,.167,.066,{transparent:!0,opacity:.183});ge(e,l,[Ie([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),Ie([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),Ie([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return e}function ca(t){const s=t.node.quaternion;t.axes[0].set(1,0,0).applyQuaternion(s),t.axes[1].set(0,1,0).applyQuaternion(s),t.axes[2].set(0,0,1).applyQuaternion(s)}function Et(t,s){const o=t.axes,e=t.half;return Math.abs(o[0].dot(s))*e[0]+Math.abs(o[1].dot(s))*e[1]+Math.abs(o[2].dot(s))*e[2]+2.21}function ia(t,s,o){const e=t.node.position,n=s.node.position;if(o.subVectors(n,e),o.lengthSq()>1640)return;let r=1/0,a,i;for(let p=0;p<6;p++){const c=p<3?t.axes[p]:s.axes[p-3],d=o.dot(c),u=Et(t,c)+Et(s,c)-Math.abs(d);if(u<=0)return;u<r&&(r=u,a=c,i=d>0?1:-1)}const l=.505*r*i;e.addScaledVector(a,-l),n.addScaledVector(a,l)}function la(t,s,o){const e=t.node.position,n=t.axes,r=e.x-Tt.x,a=e.z-Tt.z;if(e.y<s-21||r*r+a*a>576)return;const i=(137+s)/2,l=e.y-i,p=137-i;let c=1/0,d=0,u=0,f=0;for(let m=0;m<8;m++){if(m<3)o.copy(n[m]);else if(m<6){const v=n[m-3];o.set(-v.z,0,v.x)}else m===6?o.set(r,0,a):o.set(0,1,0);const h=o.lengthSq();if(h<1e-5)continue;o.multiplyScalar(1/Math.sqrt(h));const g=r*o.x+l*o.y+a*o.z,x=Tt.r*Math.sqrt(Math.max(0,1-o.y*o.y))+p*Math.abs(o.y)+Et(t,o)-Math.abs(g);if(x<=0)return;if(x<c){const v=g<0?-1:1;c=x,d=o.x*v,u=o.y*v,f=o.z*v}}e.x+=d*c,e.y+=u*c,e.z+=f*c}function fa(t,s,o,e,n){const r=t.node.position,a=t.axes,i=t.half;for(let l=0;l<8;l++){n.copy(r);for(let d=0;d<3;d++)n.addScaledVector(a[d],(l>>d&1?1:-1)*i[d]);if(n.y>e+3&&t.falling)continue;const p=xe(s,n.y)-2.48,c=Math.hypot(n.x,n.z);c>p&&(r.x-=n.x*(1-p/c),r.z-=n.z*(1-p/c)),n.y<o+2.35&&(r.y+=o+2.35-n.y),n.y>e-2.31&&!t.falling&&(r.y-=n.y-e+2.31)}}function ua(t,s,o,e,n,r){const a=t.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let i=1/0;const l=r||n.y>0?1:-1;for(let p=0;p<9;p++){if(p<3?e.copy(t.axes[p]):p===3?e.copy(o):p<7?e.crossVectors(o,t.axes[p-4]):p===7?e.copy(n).addScaledVector(o,-n.dot(o)):e.set(0,1,0),e.lengthSq()<1e-6)continue;e.normalize();const c=e.dot(o),d=n.dot(e),f=3.34*Math.abs(c)+22.91*Math.sqrt(Math.max(0,1-c*c))+Et(t,e);if(Math.abs(d)>=f)return;Math.abs(e.y)>.003&&(i=Math.min(i,(f-Math.sign(e.y)*l*d)/Math.abs(e.y)))}a.y+=Math.min(7.3,i+.041)*l}function ma(t,s,o){const e=[];let n,r;const a=tt(s).min,i=tt(s).max,l=ie(s.seed+467),p=s.id===98?-.824+l()*.19:l()*I,c=oe(),d=oe(),u=oe(),f=new H;return(m,h=0)=>{const g=Math.min(3,m.ice||0);if(!e.length&&!n&&!m.lime&&!g)return;const b=r==null?0:Math.min(.09,Math.max(0,h-r)),x=r==null;r=h;const v=Ue(m)*1e3,y=q(m.tilt||0),w=F(m.tilt||0),M=m.pulse||0,k=m.swirl||0;if(m.lime&&!n&&(n=ra(t,m,o)),n){n.visible=!!m.lime;const D=!!m.limeSettled,P=V(v/Math.max(.27,w),a,i),A=V((P-a-(D?30:32))/(D?42:38)),j=A*A*(3-2*A),R=g&&!D?30.7:5.14,T=V(P-(g?38.74:7.2),a+5.32,i-13),B=1-V((m.dropLime||0)/.42),Y=.049+(g?1.27:.43)*j;n.rotation.set(Y+.017*q(h*1.5),.12+.036*q(h*.8),.05-.984*j+.11*k-.17*y),d.set(0,1,0).applyQuaternion(n.quaternion);const L=22.96*Math.sqrt(Math.max(0,1-d.y*d.y))+3.13*Math.abs(d.y),_=V($(a+R,T,j),a+L+.19,i-L-.35);n.position.set(16.37*j+.34*q(h*1.1),$(i+28,_,B*B),.18+8.64*j);for(let W=0;W<32;W++){const Z=(W>>1)*I/16;c.set(q(Z)*22.83,(W%2?1:-1)*2.92,F(Z)*22.83).applyQuaternion(n.quaternion).add(n.position);const X=Math.hypot(c.x,c.z),O=xe(m,c.y)-.22;X>O&&(n.position.x-=c.x*(1-O/X),n.position.z-=c.z*(1-O/X))}}for(;e.length<g;){const D=e.length,P=aa(t,m.seed+3+D*113,o),A=P.contact.side*.5;e.push({node:P,axes:[oe(),oe(),oe()],half:[A-2.24,A*.96-2.24,A*.97-2.24],velocity:oe(),target:oe(),falling:!1})}const[z,S]=m.hit;f.set(ct(m));const C=m.ml>0?1-(m.liquid[98]||0)/m.ml:0;for(let D=0;D<e.length;D++){const P=e[D],A=P.node;if(A.visible=D<g,D>=g)continue;const j=(n?.visible?[1.065,-1.065,N][D]:p+D*I/Math.max(g,2))+k*(m.id===98?.226:.37)+.037*F(h*.98+D),R=g===1?7:Math.min(16.36,xe(m,v)-14.47);let T=q(j)*R,B=F(j)*R;const Y=(v-y*T-[8.34,8.67,9.49][D])/Math.max(.28,w),L=m.id===98?V((v-58)/40)*(D===0?-.36:D===1?3.72:-2.49):0,_=V(Y+L+1.13*q(h*2.04+D*4)*M,a+12.3,i-12.4),W=V(1-Math.hypot(T-z*1e3,B-S*1e3)/31)*M;T+=(T-z*1e3)*W*.53,B+=(B-S*1e3)*W*.53;const Z=1-V(((m.dropIce||0)-.056*(2-D))/.42);if(P.falling=Z<1,P.target.set(T,$(i+21+D*5,_,Z*Z),B),x||P.falling)A.position.copy(P.target);else if(b>0){const O=Math.ceil(b/.016);for(let te=0;te<O;te++){const ee=b/O;P.velocity.addScaledVector(c.subVectors(P.target,A.position),ee*224),P.velocity.multiplyScalar(Math.exp(-ee*14)),A.position.addScaledVector(P.velocity,ee)}}const X=m.id===98?V((v-59)/43)*V(1-2*Math.abs(y)):0;A.rotation.set(.116*q(j)+.07*M+X*(D===0?.23:D===1?.144:-.188),.17*F(2.13*j)+1.57*D+.08*k+X*(D===0?.192:D===1?-.552:.392),.18*F(j)-.24*y+.073*q(2.16*j)+X*(D===0?.241:D===1?-.197:.148)),ca(P)}for(let D=0;D<8;D++){for(let P=0;P<g;P++){const A=e[P];for(let j=P+1;j<g;j++)ia(A,e[j],c);m.id===98&&m.sipper!=null&&la(A,Kn(m.sipper),c),n?.visible&&ua(A,n,d,c,u,m.limeSettled&&!m.dropLime)}for(let P=0;P<g;P++)fa(e[P],m,a,i,c)}for(let D=0;D<g;D++){const P=e[D],A=P.node.position,j=P.node.contact,R=P.axes;c.set(y,w,0),j.plane.set(c.dot(R[0]),c.dot(R[1]),c.dot(R[2]),v-y*A.x-w*A.y),j.tint.set(f.r,f.g,f.b,.14+.46*V(C*1.48))}}}function pa(t,s,o){const e=new lr().replay(t),n=new pt(e.bytes,e.n,e.n);return n.magFilter=n.minFilter=zt,n.generateMipmaps=!1,n.needsUpdate=!0,s.foamMap=n,o.userData.drawn={film:e,update(){n.needsUpdate=!0}},n}const da=`
   vec4 swirl=texture2D(cremaCells,foam*.681+vec2(.167,.692)+.061*uFroth.w);
   vec4 froth=texture2D(cremaCells,foam*1.469+.231*swirl.rr);
   float collar=smoothstep(.76,1.009,boundary+.07*(swirl.g-.5));
   vec2 flow=(swirl.rg-.5)*.009+(froth.br-.5)*.003;
   vec2 drift=foam+vec2(foam.y,-foam.x)*(.39*swirl.r+.49*(1.-radius));
   float wash=texture2D(cremaCells,drift*.456+.577*swirl.rg+vec2(.062,.396)).r-.5;
   // Milk and cocoa drift along the same stream. The wake subsides
   // after each sip, but subsequent sips continue to stretch the motif.
   vec2 displaced=foam;
   if(sip>0.){
      float tide=wetLip*(thin+.112*sipWake);
      displaced-=vec2(.163-.64*lip+.106*wash,.818-.076*swirl.r)*tide;
      displaced+=vec2(-foam.y,foam.x)*(.233*thin+.021*sipWake);
      displaced+=(froth.rg-.51)*tide*.109;
   }
   vec2 teaUV=clamp(displaced*(.494+.035*thin)+.5+flow,0.,1.);
   vec4 art=texture2D(film38,teaUV)*(1.-smoothstep(.939,.997,boundary));
   float ink=smoothstep(.341,.994,art.r+.112*(swirl.g-.5)+.044*(froth.b-.5));
   ink*=1.-thin*(.09+.361*wetLip);
   float coffee=clamp(.541+.611*wash+.166*(swirl.g-.5)-.443*collar+.128*art.g,.048,.99);
   vec3 brown=mix(vec3(.128,.041,.012),vec3(.66,.274,.084),coffee);
   brown=mix(brown,vec3(.844,.583,.281),art.g*.224);
   vec3 cream38=vec3(.974,.883,.763)*(1.+.137*wash-.039*art.g);
   float bubble=max(froth.a,swirl.a*(.41+.54*collar));
   float pin=smoothstep(.31,.75,bubble)*(.74+.26*collar);
   vec3 head=mix(brown,cream38,ink);
   vec4 dust38=texture2D(cremaCells,foam*2.732+swirl.bg*.094);
   float scatter38=.075+.792*dust38.b+.146*swirl.g;
   float powder=smoothstep(scatter38-.199,scatter38+.233,art.b);
   float tea=smoothstep(scatter38-.173,scatter38+.242,art.a);
   head=mix(head,vec3(.121,.033,.009)*(.627+.895*swirl.r),powder*.946);
   head=mix(head,vec3(.161,.262,.029)*(.644+.72*froth.r),tea*.952);
   head*=1.+(.117+.093*(tea+powder))*(froth.b-.5)-(.123+.106*collar)*pin;
   head*=1.-.391*smoothstep(.954,1.028,boundary);
   ink=clamp(ink+.564*powder+.589*tea,0.,1.);
`;let Te;function Jn(){if(Te)return Te;const t=128,s=new Uint8Array(t*t*4),o=ie(658134),e=i=>{const l=Float32Array.from({length:i*i},o),p=c=>c*c*(3-2*c);return(c,d)=>{const u=c*i/t,f=d*i/t,m=Math.floor(u),h=Math.floor(f),g=p(u-m),b=p(f-h),x=(m+1)%i,v=(h+1)%i;return(l[h*i+m]*(1-g)+l[h*i+x]*g)*(1-b)+(l[v*i+m]*(1-g)+l[v*i+x]*g)*b}},n=e(5),r=e(13),a=e(39);for(let i=0,l=0;i<t;i++)for(let p=0;p<t;p++)s[l++]=255*(.69*n(p,i)+.229*r(p,i)+.081*a(p,i)),s[l++]=255*(.58*r(i,p)+.31*a(i,p)+.11*o()),s[l++]=255*(.47*a(p,i)+.53*o()),s[l++]=o()<.056?124+131*o():0;return Te=new pt(s,t,t),Te.wrapS=Te.wrapT=wn,Te.minFilter=Lo,Te.magFilter=zt,Te.generateMipmaps=!0,Te.userData.shared=!0,Te.needsUpdate=!0,Te}const ha=`
  uniform sampler2D cremaCells;
  float plume(vec2 p,float w,float depth,float cusp){
      float rise=sqrt(abs(p.x)+.0009)*cusp;
      return length(vec2(p.x,(p.y+rise)*depth))-w;
  }
  float stroke(float d,float border){
     return 1.-smoothstep(-border,border,d);
  }
`,ga=`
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
`,va=`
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
`;function xa(t){t.uniforms.cremaCells={value:Jn()},t.fragmentShader=ha+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)}function ba(t,s,o,e){const n=dt(t,v=>{if(v.userData.fx)return!1;for(let y=v;y&&y!==t;y=y.parent)if(!y.visible)return!1;return!0},e,v=>{if(v.parent.name==="液体"||v.parent.name==="奶沫")return!1}),r=Ue(o)*1e3,a=xe(o,r);if(Math.abs(e)>=a||!o.ml)return n;const i=v=>Math.sqrt(Math.max(0,xe(o,v)**2-e*e)),l=V(1-o.reserve/44),p=.681+4.08*l,c=tt(o).min,d=r-p,u=new H(5776398),f=new H(13077330),m=new H(16772566),h=u.clone().lerp(f,.413*l),g=[],b=Q(48,50,(v,y)=>{const w=c+(d-c)*Math.min(1,y*1.25),M=(2*v-1)*i(w),k=V((y-.8)*5),z=V(1-(M*M+e*e)/(a*a)),S=r+.247+1.46*z*(.32+.88*l),C=.111*Math.sin(M*.138)+.047*Math.sin(M*.41),D=h.clone().lerp(f,.25*y).lerp(m,V((k-.179+C)*1.56));return g.push(D.r,D.g,D.b),[M,w+(S-w)*k,e+.002]});b.setAttribute("color",new le(g,3));const x=U(s,b,G(16777215,.487,0,{vertexColors:!0,side:ne}));return x.name="卡布奇诺 · 液体截面",{...n,level:r}}function dn(t,s,o,e,n){const r=F(e),a=q(e);if(a<1e-6)return N*t*t*V(n-s,0,o-s)*.001;const i=V((n-o*r)/a,-t,t),l=V((n-s*r)/a,-t,t),p=f=>t*t*Math.acos(-f/t)+f*Math.sqrt(Math.max(0,t*t-f*f)),c=f=>-2/3*Math.max(0,t*t-f*f)**1.5,d=p(i),u=(n/r-s)*(p(l)-d)-a/r*(c(l)-c(i));return .001*(d*(o-s)+u)}function ya(t,s,o,e,n,r){const a=s-1.88,i=4.19,l=N*a*a*(o-i)*.001,p=[],c=[];function d(k,z){const S=p.length/3;for(let C=0;C<=k;C++){const D=S+2*C;if(p.push(0,0,0,0,0,0),C===k)break;z?c.push(D,D+1,D+2,D+1,D+3,D+2):c.push(D,D+2,D+1,D+1,D+2,D+3)}return S}const u=d(r,!0),f=d(r/2,!0),m=d(r/2,!1),h=Oe(p,c);h.boundingSphere=new Sn(new ce(0,o/2,0),s+o);const g=G(n,.223,0,{side:ne,envMapIntensity:1.25}),b=U(t,h,g,0,0,0,7);b.name="配方小壶液体",b.userData.top=m;const x=U(t,Q(5,7,()=>[0,0,0]),g,0,0,0,8);x.name="配方小壶导流口",x.frustumCulled=!1;let v=-1,y=0;function w(k){if(v===k)return y;v=k;let z=0,S=N*.49991;for(let C=0;C<19;C++){const D=(z+S)/2,P=o*F(D)-a*q(D);dn(a,i,o,D,P)>k?z=D:S=D}return y=(z+S)/2,y}function M(k,z,S=0){if(b.visible=z>1e-4,x.visible=b.visible&&S>.005,!b.visible)return;const C=q(k),D=F(k);let P=o*D-a*C;if(k<1e-6)P=i+V(z/l)*(o-i);else if(!x.visible){let B=i*D-a*C,Y=P;for(let L=0;L<19;L++){const _=(B+Y)/2;dn(a,i,o,k,_)>z?Y=_:B=_}P=(B+Y)/2}const A=C<1e-6?1:V((P-i*D)/(C*a),-1,1),j=Math.acos(A),R=h.attributes.position;for(let B=0;B<=r;B++){const Y=$(j,I-j,B/r),L=a*F(Y),_=a*q(Y),W=V((P-C*L)/D,i,o);R.setXYZ(u+2*B,L,i,_),R.setXYZ(u+2*B+1,L,W,_),!(B>r/2)&&(R.setXYZ(f+2*B,L,i,-_),R.setXYZ(f+2*B+1,L,i,_),R.setXYZ(m+2*B,L,W,-_),R.setXYZ(m+2*B+1,L,W,_))}if(R.needsUpdate=!0,h.computeVertexNormals(),!x.visible)return;const T=x.geometry.attributes.position;for(let B=0;B<=5;B++){const Y=B/5,L=$(-a+.63,e-.46,Y),_=o-.26+.48*q(Y*N);for(let W=0;W<=7;W++){const Z=I*W/7;T.setXYZ(W*6+B,L,_+S*F(Z),S*q(Z))}}T.needsUpdate=!0,x.geometry.computeVertexNormals()}return{angle:w,fill:M}}const Qn=Be(G(16775925,.196));Qn.userData.finish="cup";function wa(t,s,o){const e=[18,42,88][o],n=Qn,r=K(3234388,.225);r.userData.finish="porcelain";const a=K(12355138,.24,.59),i=me[s.id].profile;we(t,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...i].reverse(),[7,0]],e),se(t,r,47.83,.72,59.79,e),se(t,a,47.88,.31,58.06,e),o&&(se(t,r,25.02,.54,1.76,e),se(t,r,11.37,.61,2.98,e),Fe(t,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const l=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],p=new kt(l.map(b=>new ce(...b))),c=[16,30,46][o],d=[8,12,20][o],u=Q(c,d,(b,x)=>{const v=p.getPoint(b),y=p.getTangent(b),w=1.36*Math.abs(b*2-1)**7,M=I*x,k=4.33+w+.28*F(9*b);return[v.x+k*q(M)*y.y,v.y-k*q(M)*y.x,6.48*F(M)*(1+.18*w)]},!0),f=u.attributes.normal,m=new ce,h=new ce;for(let b=0;b<=c;b++){const x=b+d*(c+1);m.fromBufferAttribute(f,b).add(h.fromBufferAttribute(f,x)).normalize(),f.setXYZ(b,m.x,m.y,m.z),f.setXYZ(x,m.x,m.y,m.z)}const g=Array.from(u.index.array);for(let b=1;b<d-1;b++){const x=b*(c+1),v=(b+1)*(c+1);g.push(0,v,x,c,c+x,c+v)}u.setIndex(g),U(t,u,n)}function qa(t,s,o){const e=[16,36,72][o],n=me[s.id].profile;eo(t,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,i])=>[a,i+1.88])],e,o);const r=_e([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],e);U(t,r,ae("wall"),0,0,0,12),o&&(U(t,r,ae("back",!0),0,0,0,1),se(t,ae("heavy"),31.57,.96,1.38,e,0,0,3),Pt(t,s,o,a=>45.68-.0015*(a-51)**2,26,74,85))}function Ma(t,s,o){const e=+s.id,n=[20,40,80][o],r=E(t);r.name="奶沫";const a=new ve,i={value:0},l=ie(s.seed+13),p=G(16770755,.426,0),c=e===104&&s.craft?pa(s.craft,p,r):null;p.customProgramCacheKey=()=>c?"isle38-etched-2":"isle38-microfoam-7-"+e,p.onBeforeCompile=m=>{m.uniforms.uFroth={value:a},c&&(m.uniforms.film38={value:c},m.uniforms.sipWake=i,m.fragmentShader=`uniform sampler2D film38;uniform float sipWake;
`+m.fragmentShader),m.vertexShader=`varying vec2 vHead;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),m.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+m.fragmentShader.replace("#include <color_fragment>",`
      vec2 foam=vHead;
      float sip=uFroth.y;
      float radius=length(foam);
      float pour=uFroth.x;
      float a=atan(foam.x,foam.y+.0001);
      float grain=fract(sin(dot(floor(foam*96.),vec2(17.19,59.51)))*997.89);
      float undulate=.007*sin(12.*a)+.013*sin(21.*a)+.015*cos(5.*a)+.012*(grain-.5);
      float boundary=radius+undulate;
      ${c?`
      // An off-centre sip peels a crescent off the near side. Foam is
      // carried towards the lowered rim. The pin bubbles set the edge.
      float lip=foam.x+.076-.144*uFroth.w;
      float wetLip=smoothstep(-.41,.882,foam.y)*max(0.,1.-lip*lip);
      if(sip>0.){
         float left=max(.074,.912-.257*sip)+.621*lip*lip;
         float nib=texture2D(cremaCells,foam*.82).b;
         float roll=.062*sipWake*sin(sipWake*6.89+foam.x);
         if(foam.y>left+roll+.117*(nib-.56)+.074*sin(4.67*a))discard;
      }`:`
      float sipped=foam.y+.079*cos(7.*foam.x)+.06*sin(4.*a);
      if(sip>0. && sipped>max(.17,.93-.29*sip)+.19*abs(foam.x)) discard;`}
      float thin=clamp(sip*.16,0.,.78);
      ${c?da:e===104?ga:va}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),xa(m)};const d=Q(n,o===2?14:6,(m,h)=>[q(m*I)*h,1.46*(1-h*h)+.07*q(9*m)*h,F(m*I)*h],!0);if(U(r,d,p).userData.preserved=!s.owner?.startsWith("stock:"),o){const m=G(16777215,.36,0,{vertexColors:!0});de(r,m,o===2?188:61,h=>{const g=.78+l()*.21,b=l()*I,x=.00183+l()**3*(e===104?.0089:.0067);return[g*q(b),1.46*(1-g*g),g*F(b),x,.143+.21*l(),x,0,0,0,e===104?[13932115,10705961,14196837,8405794][h%4]:[5075241,9151288,11583081,5073434][h%4]]},6)}const u=E(t),f=Ue({...s,ml:me[e].ml+me[e].recipe.ml,tilt:0})*1e3;return U(u,Q(n,3,(m,h)=>{const g=m*I,b=f+1.22*q(3*g)+.33*q(13*g)-(.76+.74*F(12*g))*h,x=xe(s,b)-.148;return[x*q(g),b,x*F(g)]}),re(e===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:ne}})),(m,h,g)=>{const b=1-m.reserve/me[e].recipe.ml;a.set(b,m.sipCount,h,s.seed%32/32),i.value=m.pulse||0,r.visible=m.ml>2&&!m.removed?.includes(0)&&Math.abs(m.tilt)<.024&&(e===104||b>.06),u.visible=!!m.sipCount&&b>.5,r.position.y=g+.247;const x=e===104?xe(m,g+.247)+.124:xe(m,g)-.17;r.scale.set(x,e===104?.32+.88*b:.64,x)}}function ka(t,s,o,e){const n=E(t),r=s.seed*.0164+2.64*e,a=re(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),i=(u,f,m)=>{const h=(u-.5)*2.43,g=q(u*N)**.61,b=16.73+6.26*f*g+.41*F(17*u+r);return[b*q(h),(3.18+.33*F(7*u+r))*m*(.41+.59*g),b*F(h)-12.27]},l=new H(14303316),p=new H(16761483),c=new H(16773068),d=new H(15698324);return Jt(n,a,0,1,i,(u,f,m,h)=>{const g=V((f-.73)*3.76),b=l.clone().lerp(p,V(.38+q(8*u+r)*.37+.039*q(57*u))),x=V((-f-.22)*.83);return c.clone().lerp(d,x*.59).lerp(b,h===2?1:g*.86).toArray()},[8,19,35][o],o===2?12:5,3),n}function za(t,s,o){const e=[0,1,2].map(r=>ka(t,s,o,r)),n=tt(s).min;return(r,a,i)=>{const l=r.step+r.progress,p=V(l-1)*I*1.72;for(let c=0;c<e.length;c++){const d=e[c],u=V((l-c*.196)*1.91);d.visible=u>.01&&!r.removed?.includes(0)&&c>=(r.finishStep||0);const f=p+I*c/3+.19*q(2.12*a+c)*(r.swirl+.19),m=Math.max(n+4.27+Math.max(0,c-(r.finishStep||0))*3.8,i-6.02-8.56*c);d.position.set(10.4*q(f),$(171+c*5,m,u*u),10.4*F(f));const h=V(r.ml/90);d.rotation.set((.27+.2*r.swirl+.24*q(c+4*l))*h+.06,f,.21*F(4*c+.5*a)*h)}}}function Sa(t,s,o){const e=E(t),n=K(12764869,.165,.88),r=me[s.id].rim*1e3;Fe(e,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=be(e,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,se(e,K(12818515,.19,.58),1.57,.41,r+7,14);const i=Q(o===2?24:12,5,(p,c)=>{const d=6.7*l(c)*q(p*I),u=9.7*l(c)*F(p*I);return[d*(1-u*.019),u,2.87*(1-c)]});function l(p){return Math.sqrt(p)}return U(e,i,G(13026492,.19,.85,{side:ne})),e}function Ca(t,s,o,e){const n=I*s*1.94,r=o.id===103?23.63:14.8,a=(1-V(s/.16))*V(1-s)+V((s-.83)/.17);t.position.set(r*q(n),$(23.1,e+38,a),r*F(n)),t.rotation.set(.083*F(n),n,.062*q(n))}function Da(t,s,o){const e=+s.id,n=E(t),r=E(n),a=[14,28,48][o],i=e===104,l=e===105,p=l?29:i?25:22,c=l?24:i?57:38,d=-p-(l?4:8),u=E(r,-d,-c,0),f=l?re(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):i?K(11974321,.23,.81):ae("heavy"),m=_e([[1.81,.01],[1.42,p*.6],[.42,p*.7],[.4,p*.89],[2.62,p],[.5*c,p+1.3],[c-3,p+.2],[c-.32,p+.6],[c+.56,p+.14],[c+.65,p-.91],[c,p-1.44],[.47*c,p-.9],[5,p-2],[3.54,.01]],a);if($t(m,(y,w,M)=>{const k=Math.atan2(M,-y),z=V((w-c*.63)/(.37*c))**1.66*Math.exp(-6.1*k*k);return[y+z*(d+p),w,M]}),U(u,m,f,0,0,0,10),!l&&(Fe(u,i?f:ae("rim"),[[p-.13,c*.79,0],[p+14,c*.81,0],[p+15,c*.51,0],[p+10,c*.24,0],[p,c*.21,0]],2.22,15,6,!1,10),!i))for(let y=0;y<3;y++)U(u,_e([[9+y*8,p+1.76],[9.8+y*8,p+1.76]],6,-.28,.56),K(7882032,.41));const h=i?16773077:l?6520101:7418134,g=ya(u,p,c,d,h,a),b=U(n,Q(15,7,()=>[0,0,0],!0),G(h,.17,0,{side:ne}),0,0,0,9);b.frustumCulled=!1;const x=me[s.id].rim*1e3;return{root:n,stage:(y,w,M,k)=>{const z=V((y-.13)/.8),S=V(y/.13)*(1-V((y-.93)/.07)),C=S*g.angle(k),D=V((y-.18)*2.31),P=i?$(18,-6,z)+8*q(21*z)*q(N*z):l?24:4.78,A=i?$(-16,19,z):-5.62,j=P+$(22.13,5,S),R=A-2.33,T=x+Math.max(l?3:7,c*F(C))+$(29,3,D)+14*V((z-.72)*4);r.position.set(j,T,R),r.rotation.z=C;const B=(i?$(3.17,.86,V((z-.72)*4.1)):l?2.52:1.89)*V(z*11)*V(13*(1-z));if(g.fill(C,k,B),b.visible=y>.13&&y<.93&&k>1e-4,!b.visible)return;const Y=b.geometry.attributes.position;for(let L=0;L<=15;L++){const _=L/15,W=$(j,P,_)+.41*q(2.69*_+M*3)*q(N*_),Z=$(T,w-1.4,_**1.37),X=$(R,A,_),O=B*(1-.39*_+.098*q(14.4*_-M*12.7));for(let te=0;te<=7;te++)Y.setXYZ(te*16+L,W+O*q(I*te/7),Z,X+O*F(I*te/7))}Y.needsUpdate=!0,b.geometry.computeVertexNormals()},mug:u,body:r,pool:g,stream:b}}function Fa(t,s,o){const e=E(t),n=K(12105910,.24,.77);we(e,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const c of[.63,14.1])se(e,n,22.75,.78,c,32);const r=[];for(let c=-10;c<=10;c++){const d=c*1.96,u=Math.sqrt(22.17**2-d*d);r.push(new ko(.124,.124,2*u,4).rotateX(N/2).translate(d,.18,0)),r.push(new ko(.136,.136,2*u,4).rotateZ(N/2).translate(0,.34,d))}ge(e,n,r),Fe(e,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=re(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),i=we(e,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),l=ie(s.seed+537),p=E(t);for(let c=0;c<3;c++){const d=de(p,a,o===2?98:35,()=>{const u=l()*I,f=Math.sqrt(l())*19.41;return[f*q(u),l()*11.9,f*F(u),.18+.49*l(),.23+.66*l(),.3+.24*l()]},5);d.position.y=c*12.38}return(c,d)=>{const u=q(c*I*6)*3.46;e.position.set(u,53.47+2.63*F(c*I*4.28),0),e.rotation.z=.052*u,i.scale.y=1-.996*c,p.position.set(u*.18,10.12,0);for(let f=0;f<3;f++){const m=p.children[f];m.position.y=36.13-(f*12.04+c*176.42+d*4)%36.13,m.visible=m.position.y<30.31}}}function Pa(t,s,o){const e=E(t),n=re(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=o===2?44:22,a=[];for(let i=0;i<r;i++){const l=I*i/r,p=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([c,d])=>[c*q(l),d,c*F(l)]);a.push(Ie(p,.396,12,4)),i%2===0&&a.push(Ie([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([c,d])=>[c*q(l),d,c*F(l)]),.352,8,4))}ge(e,n,a),we(e,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let i=0;i<3;i++)se(e,K(5850927,.67),8.91,.59,34.73+i*1.11,24);return i=>{e.position.set(5.38*q(11*N*i),4.66+1.59*q(7*N*i),2.14*F(12*N*i)),e.rotation.set(.164*q(i*13),1.22*i,.094*F(i*32.14))}}function Va(t,s,o){const e=E(t),n=re(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(be(e,n,12.24,12.39,12.4,0,0,0,.96),o){const r=ie(s.seed+213);de(e,K(16774879,.58),156,a=>{const i=a%3,l=r()<.5?-1:1;return[i===0?l*5.99:r()*11.98-5.99,i===1?l*6:r()*11.91-5.96,i===2?l*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return e}const ja={104:wa,105:qa};function Aa(t,s,o){const e=+s.id,n=1e3*me[e].rim,r=(e===104||e===105)&&Ma(t,s,o),a=e===99&&za(t,s,o),i=E(t);i.name="调饮小件";const l=E(t);if(e===106&&o){se(l,K(6892304,.29),36.82,.91,5.21,42),se(l,K(10247212,.36),33.74,.46,5.15,42);const g=ie(s.seed+49);de(l,K(6825991,.28),13,()=>{const b=g()*I,x=31+g()*9;return[x*q(b),5.31,x*F(b),.75+g(),.29,.83+g()]},5)}let p,c,d,u,f,m,h;return(g,b=0)=>{const x=g.progress,v=g.step,y=Ue(g)*1e3;r&&r(g,b,y),a&&a(g,b,y),l.visible=g.ml<.5,i.visible=o>0&&x>0&&x<1&&v<me[e].steps.length,i.visible&&(p&&(p.visible=!1),c&&(c.root.visible=!1),d&&(d.visible=!1),m&&(m.visible=!1),h&&(h.visible=!1),v===1&&[99,103,106].includes(e)&&(p??(p=Sa(i,g,o)),p.visible=!0,Ca(p,x,g,n)),e===106&&v===0&&(d??(d=Va(i,g,o)),d.visible=!0,d.position.set(4.11*q(x*7.41),$(n+28,13.23,V(x*1.24)**1.78),3.26*F(x*7.12)),d.rotation.set(.67*x,1.4*x,.23+.48*x),d.scale.setScalar(1-V((x-.61)*2.61))),!(!me[e].recipe||v>me[e].recipe.step)&&(c??(c=Da(i,g,o)),c.root.visible=!0,v===me[e].recipe.step?c.stage(x,y,b,g.reserve):e===105&&(c.body.position.set(1.53,n+42.7,-3.1),c.body.rotation.z=0,c.pool.fill(0,g.reserve),c.stream.visible=!1,v===0?(m??(m=E(c.mug)),m.visible=!0,u??(u=Fa(m,g,o)),u(x,b)):v===1&&(h??(h=E(c.mug)),h.visible=!0,f??(f=Pa(h,g,o)),f(x)))))}}function _a(t,s,o){const e=E(t),n=G(16764242,.115,.036,{transparent:!0,opacity:.81,side:ne,envMapIntensity:1.66}),r=o===2?44:26,a=5,i=U(e,Q(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);i.frustumCulled=!1;const l=ie(s.seed+1509),p=o===2?87:36,c=G(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});c.customProgramCacheKey=()=>"isle38-foam-cells",c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const d=new No(Dt(5),c,p);d.frustumCulled=!1,d.renderOrder=8.72,d.raycast=()=>{},t.add(d);const u=Array.from({length:p},()=>[l()*I,l(),l()**2,l()]),f=new Ve,m=new H;return(h,g,b)=>{const x=h.jet||0,v=h.foam||0,y=h.ml>4&&Math.abs(h.tilt)<.04;if(e.visible=y&&x>.016,d.visible=y&&(x>.061||v>.04),!d.visible&&!e.visible)return;const w=h.hit[0]*1e3,M=h.hit[1]*1e3,k=xe(h,b)-.64;if(m.set(me[h.lastPour]?.color||ct(h)),e.visible){const z=i.geometry.attributes.position,S=x*(1-.46*V(Math.hypot(w,M)/k));for(let C=0;C<=r;C++){const D=C*I/r,P=.48*q(D*9+g*14)+.37*F(D*3-g*7)+.21*q(D*5+g*11),A=1.12+.66*F(D*4+g*6)+1.77*Math.max(0,P)**2;for(let j=0;j<=a;j++){const R=j/a,T=2.67+4.13*R+1.93*R*R+1.33*S*P;let B=w+T*q(D),Y=M+T*F(D);const L=Math.hypot(B,Y);L>k&&(B*=k/L,Y*=k/L);const _=[-.08,.27,.93,1.27,.22,-.36][j],W=b+S*A*_;z.setXYZ(j*(r+1)+C,B,W,Y)}}z.needsUpdate=!0,i.geometry.computeVertexNormals(),n.color.copy(m),n.opacity=x*.79}if(d.visible){d.count=Math.min(p,Math.round(p*(x*.34+v*.85))),c.opacity=.32+.52*V(x+v);for(let z=0;z<d.count;z++){const[S,C,D,P]=u[z],A=(P+g*(.17+D*.23))%1,j=z%3===0,R=V(Math.min(A*7,(1-A)*11)),T=j?k-2.36*C:6.41+C*7.92+1.28*q(g*8+P*13);let B=T*q(S)+(j?0:w),Y=T*F(S)+(j?0:M);const L=Math.hypot(B,Y);L>k&&(B*=k/L,Y*=k/L);const _=(.34+1.34*D)*R;f.makeScale(_,_*.57,_),f.setPosition(B,b+.36+.44*x*q(13.21*C+9*g),Y),d.setMatrixAt(z,f)}d.instanceMatrix.needsUpdate=!0}}}function Ra(t,s,o){const e=o===2?74:29,n=ie(s.seed+473),r=G(16777215,.235,0,{transparent:!0,opacity:.54}),a=new No(Dt(5),r,e);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,t.add(a);const i=Array.from({length:e},(g,b)=>(a.setColorAt(b,new H([16764227,16417285,16099615,16768885][b%4])),[I*n(),.28+.67*n(),n(),n(),.19+.51*n()])),l=new Gt,p=new Ot,c=new ce,d=c.clone(),u=new Ve,{min:f,max:m,radius:h}=tt(s);return(g,b,x)=>{const v=(g.liquid[97]||0)/Math.max(1,g.ml),y=g.tilt||0,w=F(y),M=Math.abs(q(y)),k=y<0?-1:1,z=w<-.002?Math.max(f,(x+M*h)/w):f,S=w>.002?Math.min(m,(x+M*h)/w):m;if(a.visible=v>.02&&S>z+2.21,!a.visible)return;const C=Math.round(e*V(v*1.67));let D=0;for(let P=0;P<C;P++){const[A,j,R,T,B]=i[P],Y=(R+.038*b*(1+T))%1,L=$(z+1.03,S-1.18,1-Y),_=A+.039*q(b*.96+T*5.91)+g.swirl*.67,W=xe(g,L)-1.09,Z=M<1e-4?W:Math.min(W,(x-w*L-B*2.13)/M);if(Z<=-W)continue;const X=q(_)*j,O=$(-W,Z,.5+.5*X),te=Math.sqrt(Math.max(0,W*W-O*O)/(1-X*X));c.set(O*k,L,F(_)*j*te),l.setFromEuler(p.set(.53*q(_),_*.87,T*I+.19*F(b+A))),d.set(B*.68,B*(1.74+T),B*.57),a.setMatrixAt(D++,u.compose(c,l,d))}a.count=D,a.instanceMatrix.needsUpdate=!0}}function La(t,s){const o=new H,e=new H(16771768),n={tint:{value:new H},fill:{value:0}},r=new Cn({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:ps,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,i=U(t,new zn(a,a),r,0,.37,0,1);return i.rotation.x=-Math.PI/2,i.raycast=()=>{},i.userData.fx=!0,l=>{i.visible=Math.abs(l.tilt||0)<.019&&!l.held,i.visible&&(n.fill.value=V((l.ml||0)/150),n.tint.value.copy(e).lerp(o.set(ct(l)),.49))}}function Ba(t,s,o){const e=o===2?131:57,n=ie(s.seed+3191),r=[],a=[],i=[],l=[];for(let m=0;m<e;m++){const h=n()*6.283,g=n(),b=n(),x=n();for(let v=0;v<4;v++)r.push(h,g,b,x),l.push(0,0,0),a.push(v%2===0?-1:1,v<2?-1:1);i.push(4*m,4*m+1,4*m+2,4*m+1,4*m+3,4*m+2)}const p=new Zt;p.setAttribute("position",new le(l,3)),p.setAttribute("seed",new le(r,4)),p.setAttribute("corner",new le(a,2)),p.setIndex(i);const c=new ve,d=new ce,u=new Cn({uniforms:{flow:{value:c},hit:{value:d},uField:{value:Ze()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),f=U(t,p,u,0,0,0,6);return f.name="果肉 · 扩散",f.frustumCulled=!1,f.raycast=()=>{},(m,h,g)=>{const b=tt(m).min;if(f.visible=m.lastPour===97&&!!m.liquid[98]&&m.mix<.89&&g>b+20&&!m.tilt,!f.visible)return;const x=(m.liquid[97]||0)/m.ml;d.set(m.hit[0]*1e3,m.hit[1]*1e3,b);const v=V(1-x*.8),y=(o===2?.914:.97)*V(.97-m.mix)*V(x*22)*v;c.set(h,g,y,(g-b-11)*V(.63+1.29*x+m.mix*.58))}}function Ia(t,s,o,e){const n=t.profile;let r=1/0,a=-1/0;const i=(f,m)=>{if(!t.pitcher)return[-m,f];const h=V((f-t.rim*1e3+17)/17)**2;return[-m+h*(t.spout[0]+t.radius*1e3),f+h*(t.spout[1]-t.rim*1e3)]};function l(f,m,h,g){const b=s-o*f-e*m,x=s-o*h-e*g;if(b*x>0||Math.abs(b-x)<1e-9)return;const v=b/(b-x),y=e*$(f,h,v)-o*$(m,g,v);r=Math.min(r,y),a=Math.max(a,y)}for(let f=1;f<n.length;f++){const[m,h]=n[f-1],[g,b]=n[f];t.pitcher?l(...i(m,h),...i(g,b)):l(-h,m,-b,g),l(h,m,b,g)}const[p,c]=n[0],[d,u]=n.at(-1);return l(-c,p,c,p),l(...i(d,u),u,d),!Number.isFinite(r)||!Number.isFinite(a)?[0,0]:[r,a]}function Na(t,s,o){const e=me[t.id],n=e.rim*1e3,r=-(e.spout[0]+e.radius*1e3);let a=0,i=N*.5,l=0,p=0;for(let c=0;c<11;c++){const d=(a+i)*.5,u=Math.exp(-4.8*d*d);let f=V((o-n+17)/17)**2*u;for(let h=0;h<2;h++)f=V((o-f*(e.spout[1]-n)-n+17)/17)**2*u;const m=xe(t,o-f*(e.spout[1]-n));-m*F(d)-f*r<s?a=d:i=d,l=m*q(d),p=e.spout[2]*f}return[l,p]}const hn=`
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
`,gn=`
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
`;function vn(t,s=!1){const o=G(16777215,s?.12:.26,0,{side:s?ne:Io,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),e=!!t.cremaCells,n=!!t.cordial;return o.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(e?"-milk":"")+(n?"-cordial1":""),o.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=(s?`attribute float rimFactor;
`:"")+hn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),r.fragmentShader=(s?`#define SURFACE 1
`:"")+(e?`#define CAFE_MILK 1
`:"")+hn+(n?rr:"")+r.fragmentShader.replace("#include <color_fragment>",n?gn.replace("diffuseColor=vec4(",ar+`
  diffuseColor=vec4(`):gn).replace("#include <opaque_fragment>",`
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
        ${n?cr:""}
        #include <opaque_fragment>
      `)},o}function Ta(t,s){let o=t.liquid[98]||0;const e={};for(const i in t.liquid)+i!==s&&(e[i]=t.liquid[i]);const n=t.liquid[s]||0,r=n/t.ml,a=t.ml-n;return{frac:V(r),prior:ct({id:t.id,liquid:e}),priorJuice:a<.001?0:V((1-(e[98]||0)/a)*2.15),juice:V((1-o/t.ml)*1.25)}}function Wa(t,s,o){const e=[0,74,256][o];if(!e)return null;const n=ie(s.seed+611),r=new No(Dt(5),ae("bubble"),e);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,t.add(r);const a=Array.from({length:e},()=>({a:n()*I,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),i=new Ve,l=oe();let p,c;return(d,u,f)=>{const m=d.liquid,h=m[98]||m[101],g=tt(d).min+1,b=f-g-1;if(r.visible=b>1.25&&Math.abs(d.tilt)<.16&&!!h,!!r.visible){r.count=e,d.lime&&!c&&(c=t.parent.getObjectByName("青柠薄轮")),d.ice&&!p&&(p=t.parent.children.filter(x=>x.name==="冰块"));for(let x=0;x<r.count;x++){const v=a[x],y=!v.anchored,w=y?(v.phase+u*v.speed*.52)%1:v.phase;let M=g+b*w;const k=v.a+d.swirl*2.7,z=(xe(d,M)-1)*(y?v.r:.984);let S=q(k)*z+.55*q(w*15+k),C=F(k)*z,D=v.b*(y?Math.min(1,w*6,(1-w)*21):.72);if(c?.visible&&x%4===1){const A=22.47*v.r;l.set(A*q(k),3.83,A*F(k)).applyQuaternion(c.quaternion).add(c.position);const j=y?w:0;S=l.x+.38*q(16*j),C=l.z,M=$(l.y,f-.32,j),D*=1.11}else if(p?.length&&x%4===2){const A=p[x%p.length];l.set(9.28*q(k),-11.52,9.28*F(k)).applyQuaternion(A.quaternion).add(A.position),S=l.x,C=l.z,M=y?$(l.y,f-.44,w):l.y}(M>f-.22||M<g)&&(D=0);const P=y?V((w-.937)*19):0;i.makeScale(D*(1+.51*P),D*(1-.61*P),D*(1+.51*P)),i.setPosition(S,M,C),r.setMatrixAt(x,i)}r.instanceMatrix.needsUpdate=!0}}}function Ua(t,s,o){const e=me[s.id],n=e.profile,r=E(t);r.name="液体",r.userData.part=0;const a={uPlane:{value:new ve},uFlow:{value:new ve},uRatio:{value:new ve},uRecipe:{value:new ve},uDye:{value:new ve},uHit:{value:new Wt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new H},uNew:{value:new H},uBefore:{value:new H}},i=s.id===98?sr():null;i&&Object.assign(a,i.uniforms);const l=[14,32,64][o];(s.id===103||s.id===105)&&(a.cremaCells={value:Jn()});const p=we(r,vn(a),[[n[0][0],.01],...n],l,0,0,0,7);i&&(p.material.cordial=i.lens),e.pitcher&&Wn(p.geometry,+s.id);const c=[14,28,48][o],d=[2,6,20][o],u=U(r,Q(c,d,()=>[0,0,0],!0),vn(a,!0),0,0,0,8),f=new St(new Float32Array((c+1)*(d+1)),1);u.geometry.setAttribute("rimFactor",f),u.geometry.boundingSphere=new Sn(oe(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const m=o?Wa(r,s,o):null;let h,g,b,x,v,y;return(w,M=0)=>{if(r.visible=w.ml>.005&&!w.removed?.includes(0),!r.visible)return;const k=w.tilt||0,z=q(k),S=F(k),C=Ue(w,k)*1e3,D=+w.lastPour,P=Ta(w,D);i?.update(w);const A=tt(w).min,j=w.pulse||0,R=Math.abs(k)<.04&&w.jet||0,T=w.swirl||0,B=a;B.uPlane.value.set(z,S,C,Math.max(8,C-A)),B.uWidth.value=xe(w,C),B.uFlow.value.set(M,w.mix,j,w.foam||0),B.uHit.value.set(w.hit[0]*1e3,w.hit[1]*1e3),B.uRatio.value.set(P.frac,D===98?0:1,P.priorJuice,P.juice);const Y=e.recipe,L=w.step+w.progress,_=Y?V(1-w.reserve/Y.ml):0;B.uRecipe.value.set(+w.id,L,_,w.sipCount||0);const W=Y?.base||w.id,Z=(w.liquid[W]||0)+(Y&&w.liquid[Y.id]||0);B.uOrigin.value=V(Z/w.ml);const X=(w.id===103||w.id===104||w.id===105||w.id===106||w.id===107||w.id===97)&&B.uOrigin.value>.83;if(p.material.depthWrite=X,u.material.depthWrite=X,B.uDye.value.set((w.liquid[97]||0)/w.ml,(w.liquid[98]||0)/w.ml,(w.liquid[106]||0)/w.ml,T),B.uColour.value.set(ct(w)),B.uBefore.value.set(P.prior),B.uNew.value.set(me[D]?.color||16759360),o>0&&w.lastPour===97&&w.liquid[98]&&!h&&(h=Ba(r,w,o)),o>0&&w.jet>0&&!g&&(g=_a(r,w,o)),o>0&&w.liquid[97]&&!b&&(b=Ra(r,w,o)),h?.(w,M,C),m?.(w,M,C),g?.(w,M,C),b?.(w,M,C),C===x&&k===v&&!j&&!y&&!T&&!R)return;x=C,v=k,y=j+T+R;const[O,te]=Ia(e,C,z,S),ee=u.geometry.getAttribute("position");for(let fe=0;fe<=c;fe++){const ye=N*(fe/c-.5),ue=$(O,te,.5+.5*q(ye)),he=S*ue+z*C,pe=S*C-z*ue,je=xe(w,pe);let Ye=Math.sqrt(Math.max(0,je*je-he*he)),Ke=0;if(e.pitcher&&he<0&&pe>e.rim*1e3-17){const[Ae,Je]=Na(w,he,pe);Ye=Ae,Ke=Je}for(let Ae=0;Ae<=d;Ae++){const Je=q(N*(Ae/d-.5)),nt=Ye*Je+Ke,st=V(Math.sqrt(Math.max(0,1-Ye*Ye*(1-Je*Je)/(je*je))));f.setX(Ae*(c+1)+fe,st);const it=Math.hypot(he-w.hit[0]*1e3,nt-w.hit[1]*1e3),oo=1.48*q(.47*it-M*18)*Math.exp(-.039*it),es=.36*q(.37*he+.043*nt-M*12.5)+.21*q(.39*nt+.14*he-M*9.23),$o=.45*st**19+(oo*j+es*R)*(1-st**6)-1.41*T*(1-st)-1.77*R*Math.exp(-it*it/64);ee.setXYZ(Ae*(c+1)+fe,he+z*$o,pe+S*$o,nt)}}ee.needsUpdate=!0,f.needsUpdate=!0,u.geometry.computeVertexNormals()}}const Ya={...ja,97:sn,98:ho,99:ho,100:W1,101:ea,102:U1,103:ho,106:sn,107:T1,108:Y1};function Ha(t,s=2){const{root:o,base:e}=ot("饮品 "+t.id),n=+t.id,r=E(e),a=s===2&&(n===97||n===98)?La(e,t):null,i=(Ya[n]||Xo)(r,t,s),l=n===108?null:Ua(r,t,s),p=n===98?J1(r):null,c=ma(r,t,s),d=[99,103,104,105,106].includes(n)?Aa(r,t,s):null;return n===102&&s===2&&(o.userData.reviewCut=u=>I1(o,r,t,u)),n===104&&s===2&&(o.userData.reviewCut=u=>ba(o,r,t,u)),o.userData.update=(u,f=0)=>{+u.id===n&&(r.rotation.z=u.tilt||0,a?.(u),i?.(u,f),c(u,f),p?.(u),l?.(u,f),d?.(u,f))},o.userData.setProgress=u=>{t.progress=u,Fn(t),o.userData.update(t,0)},o.userData.update(t,0),o}const xn={73:Os,74:yr,75:Ir,76:jr,77:Mr,78:Fr,79:Or,80:x1,81:M1,82:F1,83:P1,84:V1};function Xa(t,s=2){Pn(t);let o;if(xn[t.id])o=$1(xn[t.id](t,s),t,s);else if(t.id>=97&&t.id<=108)o=Ha(t,s);else throw new RangeError("未知的餐品编号 "+t.id);return t.parentUid?Js(o,t):G1(o,t,s)}function Ea(t,s=0){const o=+t.id;if(o===73&&s===0)return Gs();const{root:e,base:n}=ot("用过的包装");if(o===78)Tn(n,1).position.set(0,5.64,0);else if(o===80)Xn(n,2);else if(o===82)En(n,1,!0).position.y=7.31;else return H1(o,s);return e}const ec=Object.freeze(Object.defineProperty({__proto__:null,capacity:hs,cook:gs,cooked:vs,drinkFinish:xs,drinkTick:bs,finishHint:ys,flip:ws,garnish:qs,impactPoint:Ms,kitchenInit:Pn,kitchenModel:Xa,kitchenSpecs:me,kitchenWaste:Ea,liquidColor:ct,pourInfo:Dn,recipeWork:Fn,rollAngle:To,sip:ks,surfaceHeight:Ue,transfer:zs},Symbol.toStringTag,{value:"Module"}));export{Ia as A,oe as B,Qs as C,Ha as D,ec as E,lr as F,N as P,Ja as a,ie as b,or as c,Qa as d,Xa as e,Ka as f,E as g,be as h,Us as i,G as j,Ea as k,we as l,U as m,Ws as n,Xe as o,Ks as p,se as q,Kt as r,er as s,We as t,_e as u,Fe as v,$t as w,ra as x,aa as y,Q as z};
