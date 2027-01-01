import{an as Gn,aV as Do,cR as Fo,cS as gn,cT as Po,a2 as On,bd as wo,aB as $n,cx as Kn,ap as Nt,$ as Fe,a5 as H,a4 as Et,aD as Xt,a6 as wt,a7 as le,bp as vn,a3 as ce,aU as qt,cU as Vo,aL as Mt,bN as jo,ah as zt,aM as xn,ao as ve,cV as Ao,cW as Zn,cF as mt,a9 as te,ai as kt,ac as St,cX as bn,cY as Jn,bt as _o,cZ as Qn,c_ as es,aR as ts,ag as os,aS as yn,cC as ns,c$ as ss,d0 as eo,d1 as rs,d2 as as,a1 as wn,az as qn,bM as cs,al as Ro}from"./marks-DWOrA0Vg.js";import{k as ue,B as V,C as Lo,q as Te,D as xe,e as at,p as Mn,A as is,E as et,r as zn,m as kn,c as ls,j as fs,n as us,d as ps,h as ms,u as ds,f as hs,g as gs,i as vs,b as xs,t as bs}from"./pineapple-DUHl-aKO.js";import{G as we,ad as ys,D as ws,_ as qs,I as to,R as Ms}from"./tail-BNf_l58f.js";import{s as zs,a as ks,W as Ss,D as Cs}from"./silverSpoon-M0joOLAl.js";const T=Math.PI,I=T*2,q=Math.sin,F=Math.cos,Q=(t=0,s=0,o=0)=>new ce(t,s,o),O=(t,s,o)=>t+(s-t)*o;function ie(t){let s=t|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function We(t){return t.userData.shared=!0,t}function E(t=null,s=0,o=0,e=0){const n=new Do;return n.position.set(s,o,e),t&&t.add(n),n}function tt(t){const s=E(),o=E(s);return s.name=t,o.scale.setScalar(.001),{root:s,base:o}}function Ae(t,s,o,e=0,n=0,r=0){if(s.removed?.includes(o))return null;const a=E(t,e,n,r);return a.userData.part=o,a.name="bite-"+o,a}function X(t,s=.45,o=0,e={}){const n=new Gn({color:t,roughness:s,metalness:o,...e});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const oo=new Map;function $(t,s=.45,o=0){const e=[t,s,o].join();return oo.has(e)||oo.set(e,We(X(t,s,o))),oo.get(e)}function U(t,s,o,e=0,n=0,r=0,a=0){const c=new On(s,typeof o=="number"?$(o):o);return c.position.set(e,n,r),c.renderOrder=a,t?.add(c),c}function je(t,s=48,o=0,e=I){return new Kn(t.map(([n,r])=>new Nt(r,n)),s,o,e)}function ye(t,s,o,e=48,n=0,r=0,a=0,c=0){return U(t,je(o,e),s,n,r,a,c)}function se(t,s,o,e,n,r=48,a=0,c=0,f=0,m=6){const i=U(t,new Fo(o,e,m,r),s,a,n,c,f);return i.rotation.x=-T/2,i}function He(t,s,o,e,n,r,a,c=18,f=0,m=o){return U(t,new wo(o,m,e,c),s,n,r,a,f)}function be(t,s,o,e,n,r=0,a=0,c=0,f=0,m=0,i=2){return U(t,f?new gn(o,e,n,i,f):new Po(o,e,n),s,r,a,c,m)}const no=new Map;function Ct(t){return no.has(t)||no.set(t,We(new vn(1,t,Math.max(4,Math.round(t*.68))))),no.get(t)}function Ne(t,s,o,e,n,r,a,c,f=12,m=0){const i=U(t,Ct(f),s,o,e,n,m);return i.scale.set(r,a,c),i}function De(t,s,o,e,n=18,r=6,a=!1,c=0){const f=new qt(o.map(m=>m.isVector3?m:Q(...m)),a);return U(t,new Vo(f,n,e,r,a),s,0,0,0,c)}function Ge(t,s,o,e){const n=new wt;return n.setAttribute("position",new le(t,3)),s&&n.setIndex(s),o&&n.setAttribute("uv",new le(o,2)),e&&n.setAttribute("color",new le(e,3)),n.computeVertexNormals(),n}function Z(t,s,o,e=!1){const n=[],r=[],a=[];for(let c=0;c<=s;c++)for(let f=0;f<=t;f++){const m=f/t,i=c/s;if(n.push(...o(m,i,f,c)),a.push(m,i),f===t||c===s)continue;const d=c*(t+1)+f,u=d+1,l=d+t+1,p=l+1;e?r.push(d,l,u,u,l,p):r.push(d,u,l,u,p,l)}return Ge(n,r,a)}function Gt(t,s){const o=t.getAttribute("position");for(let e=0;e<o.count;e++){const n=s(o.getX(e),o.getY(e),o.getZ(e),e);o.setXYZ(e,...n)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function ge(t,s,o,e=0){if(!o.length)return null;const n=$n(o,!1);for(const r of o)r.userData.shared||r.dispose();return U(t,n,s,0,0,0,e)}function me(t,s,o,e,n=6,r=0,a=null){if(o<=0)return null;const c=a||Ct(n),f=c.getAttribute("position"),m=[],i=[],d=[],u=new Fe,l=new Et,p=new Xt,h=Q(),g=Q(),x=Q(),v=new H;for(let b=0;b<o;b++){const y=e(b);if(!y)continue;const[w,M,z,k,S=k,C=k,D=0,P=0,A=0,j]=y,_=m.length/3;u.compose(h.set(w,M,z),l.setFromEuler(p.set(D,P,A)),g.set(k,S,C)),j!=null&&v.set(j);for(let W=0;W<f.count;W++)x.fromBufferAttribute(f,W).applyMatrix4(u),m.push(x.x,x.y,x.z),j!=null&&d.push(v.r,v.g,v.b);if(c.index)for(const W of c.index.array)i.push(W+_)}return m.length?U(t,Ge(m,i.length?i:null,null,d.length?d:null),s,0,0,0,r):null}function Ds(t,s,o,e=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=e;a++){const c=(r+a/e)*T/2;n.push([(r===0||r===3?1:-1)*(t*.5-o)+o*F(c),(r<2?1:-1)*(s*.5-o)+o*q(c)])}return n}function Go(t,s,o,e=4){const n=o.map(([a,c,f,m])=>Ds(c,f,m,e).map(([i,d])=>[i,a,d])),r=n[0].length;return U(t,Z(r,n.length-1,(a,c,f,m)=>n[m][f%r],!0),s)}let Pt;function Oe(){if(Pt)return Pt;const t=256,s=ie(18301),o=new Uint8Array(t*t*4),e=Float32Array.from({length:65536},s),n=(c,f)=>e[(c&255)+((f&255)<<8)];function r(c,f,m){const i=Math.floor(c/m),d=Math.floor(f/m),u=t/m-1;let l=c/m-i,p=f/m-d;return l=l*l*(3-2*l),p=p*p*(3-2*p),O(O(n(i,d),n(i+1&u,d),l),O(n(i,d+1&u),n(i+1&u,d+1&u),l),p)}for(let c=0;c<t;c++)for(let f=0;f<t;f++){const m=(c*t+f)*4,i=r(f,c,16),d=r(f,c,8),u=r(f,c,4),l=r(f,c,2);o[m]=Math.round(255*(.35*i+.23*d+.21*u+.13*l+.08*s())),o[m+1]=Math.round(255*(.35*u+.35*l+.3*s())),o[m+2]=Math.round(255*s()),o[m+3]=255}const a=We(new Mt(o,t,t));return a.generateMipmaps=!0,a.minFilter=jo,a.magFilter=zt,a.wrapS=a.wrapT=xn,a.needsUpdate=!0,Pt=a,Pt}const qo=new WeakMap,Fs=`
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
`,Ps=`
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
`,Vs=`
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
`,js=`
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
`;function re(t,s={}){const{pine:o=!1,rough:e=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:c=1,dots:f=.14,roasted:m=null,grate:i=.75,pigment:d=1,char:u=1,fibre:l=0,cutAt:p=1e4,toast:h=.25,rate:g=1,extra:x={}}=s,v=X(t,e,n,x),b=m!=null,y=Ps+(s.joint?s.joint+`
#endif
`:Vs),w={qField:{value:Oe()},qTexture:{value:new ve(r,a,c,f)},qHeat:{value:new ve(0,0,0,0)},qStyle:{value:new ve(0,i,d,u)},qSection:{value:new ve(l,p,h,g)},qRoast:{value:new H(m??t)}};return b&&(w.qPoses={value:Array.from({length:8},()=>new ve)},w.qTime={value:Array.from({length:8},()=>new ve(0,0,0,0))},qo.set(v,w)),v.customProgramCacheKey=()=>o?"isle38-pineapple":b?"isle38-searing-2":"isle38-grain-2",v.onBeforeCompile=M=>{Object.assign(M.uniforms,w);const z=(o?`#define HONEY_RING
`:"")+(b?`#define GRATE
`:"")+Fs;M.vertexShader=z+(b?`attribute vec3 qRest; attribute vec3 qN;
`:"")+M.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),M.fragmentShader=z+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+y).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",js)},v}function As(t,s,o){t.updateWorldMatrix(!0,!0);const e=new Fe().copy(t.matrixWorld).invert(),n=new Set;t.traverse(a=>{if(!a.isMesh||!qo.has(a.material))return;n.add(qo.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const c=a.geometry,f=new Fe().multiplyMatrices(e,a.matrixWorld),m=new Ao().getNormalMatrix(f);c.setAttribute("qRest",c.attributes.position.clone().applyMatrix4(f)),c.setAttribute("qN",c.attributes.normal.clone().applyNormalMatrix(m))});const r=ue[s.id].faces;return a=>{if(!n.size)return;const c=a.heat,f=a.sears.length>8?[...a.sears].sort((m,i)=>i.d-m.d).slice(0,8):a.sears;for(const m of n){m.qStyle.value.x=r,m.qHeat.value.set(c[0],c[1]||0,c[2]||0,c[3]||0);for(let i=0;i<8;i++){const d=f[i];if(!d){m.qTime.value[i].set(0,0,0,0);continue}const u=r===4?d.f*T*.5:d.f===2?T*.5:d.f*T;m.qPoses.value[i].set(F(d.a),q(d.a),d.x,d.z),m.qTime.value[i].set(d.d,F(u),q(u),o[d.f]??0)}}}}const Ot=t=>(t>>>0)%13;function _s(t,s=1){const o=Ot(t),e=ie(12733+o*7997),n=512,r=256,a=new Uint8Array(n*r*4/(s*s)),c=new Float32Array(n*r);function f(h,g,x,v){const b=Math.max(0,Math.floor(h-x-1)),y=Math.min(n-1,h+x+1),w=Math.max(0,Math.floor(g-x-1)),M=Math.min(r-1,g+x+1);for(let z=w;z<=M;z++)for(let k=b;k<=y;k++){const S=V((x+.8-Math.sqrt((k-h)*(k-h)+(z-g)*(z-g)))/1.5);c[z*n+k]=Math.max(c[z*n+k],v*S)}}function m(h,g,x,v,b,y,w){const M=x;let z=0;const k=1.12;for(let S=0;S<v;S+=k){z=z*.72+(e()-.5)*.55,x=O(x,M,.082)+.25*z,h+=F(x)*k,g+=q(x)*k;const C=b*(1-S/v)**.72*(.76+.22*F(S*.13)+e()*.25);f(h,g,Math.max(.14,C),w),y>0&&S>4&&e()<.034&&m(h,g,x+(e()>.5?-1:1)*(.48+e()*.72),v*(.1+.38*e()),C*.48,y-1,w*.95)}}const i=r*(.55+e()*.14);m(n+2,i,T+.24,392,7.7,2,.99),m(n*.8,i-20,T+.94,163,5.6,2,.96),m(n*.67,i-39,T-.79,219,4.8,2,.96),m(n+5,r*.075,T-.03,540,9,2,.98),m(-5,r*.906,.04,560,8,2,.95);for(let h=0;h<60;h++)m(e()*n,e()*r,(e()>.52?-1:1)*(.22+e()*1.05),22+e()*96,.55+e()**2*3.1,1,.45+e()*.53);for(let h=0;h<108;h++){const g=(e()>.51?1:-1)*(.45+e()*.78);m(e()*n,e()*r,g,13+e()*47,.54+e()**2*1.64,1,.27+e()*.52)}for(let h=0;h<1e3;h++){const g=e()*n,x=e()*r,v=e()**4*1.35;v>.12&&f(g,x,v,.22+e()*.62)}const d=Array.from({length:4096},e),u=(h,g)=>d[h*13+g*67&4095];function l(h,g){const x=Math.floor(h),v=Math.floor(g),b=h-x,y=g-v;return O(O(u(x,v),u(x+1,v),b),O(u(x,v+1),u(x+1,v+1),b),y)}const p=s>>1;for(let h=p;h<r;h+=s)for(let g=p;g<n;g+=s){const x=((h-p)*n/s+g-p)/s,v=g+3*l(.05*g,.052*h)+2*q(h*.19+g*.014),b=h+7*q(g*.027+h*.011)+4*l(g*.024,h*.057)+1.15*l(g*.15,h*.25),y=V(Math.round(h+(l(g*.09,h*.15)-.5)*3),0,r-1)*n+V(Math.round(g+(l(g*.16,h*.06)-.5)*3),0,n-1),w=.36*l(.018*v,.03*b)+.26*l(.037*v,.095*b)+.27*l(.09*v,.44*b)+.11*e(),M=.94*v+.32*b+21*l(.006*v,.009*b)+6*l(.021*v,.029*b),z=.12*v-.81*b+18*l(.012*v,.008*b),k=.52*l(.203*M,.051*z)+.29*l(.366*M,.126*z)+.13*l(.094*v,.39*b)+.06*e();let S=c[y];if(s>1){let C=0;for(let D=0;D<s;D++)for(let P=0;P<s;P++)C+=c[(h-p+D)*n+g-p+P];S=.8*C/(s*s)+.2*S}a[4*x]=Math.round(255*S),a[4*x+1]=Math.round(255*w),a[4*x+2]=Math.round(255*V(.866*k+.11*w+.024*c[y])),a[4*x+3]=Math.round(255*V(.39*l(g*.031,h*.043)+.323*l(v*.073,b*.089)+.201*l(b*.213,v*.191)+.086*e()))}return a}const Tt=new Map,Rs=t=>Tt.get(Ot(t))?.value.image.width!==512;function Ls(t,s,o=1){const e=Ot(t);let n=Tt.get(e);if(n?.value.image.width>=512/o)return n;const r=We(new Mt(s,512/o,256/o));return r.generateMipmaps=!0,r.minFilter=jo,r.magFilter=zt,r.wrapS=r.wrapT=Zn,r.needsUpdate=!0,n?(n.value.dispose(),n.value=r):(n={value:r},Tt.set(e,n)),n}function Bs(t,s){const o=Tt.get(Ot(t.seed)),e=s<2&&!t.step&&(o||t.owner?.startsWith("stock:"));if(o&&(e||!Rs(t.seed)))return o;const n=e?4:1;return Ls(t.seed,_s(t.seed,n),n)}const Oo=`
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
`,Is=`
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
`;function Ns(t,s){const o=X(16777215,.34),e=Bs(t,s);o.envMapIntensity=.79;const n={uRoast:{value:new Nt},uHeld:{value:0},uShine:{value:0},uMuscle:e,uMoist:{value:Oe()},uPoses:{value:Array.from({length:10},()=>new ve)},uMoisture:{value:new Nt(1,1)},uContact:{value:Array.from({length:10},()=>new ve)}};o.customProgramCacheKey=()=>"isle38-muscle-4",o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=`attribute float steakCut;
`+Oo+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),a.fragmentShader=Oo+a.fragmentShader.replace("#include <color_fragment>",Is).replace("#include <normal_fragment_maps>",`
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
      `)};function r(a){n.uRoast.value.set(a.heat[0],a.heat[1]),n.uMoisture.value.fromArray(a.moisture),n.uHeld.value=a.step?(+a.held||0)*(a.face?-1:1):0,n.uShine.value=V(Math.max(...a.heat)*1.05)*a.fat;const c=a.sears.length>10?[...a.sears].sort((f,m)=>m.d-f.d).slice(0,10):a.sears;for(let f=0;f<10;f++){const m=c[f];m&&n.uPoses.value[f].set(F(m.a),q(m.a),m.x,m.z),n.uContact.value[f].set(m?.d||0,m?.f||0,m?.sx||1,m?.sz||1)}}return r(t),{m:o,update:r,sag:n.uHeld}}function Mo(t,s,o){const e=t%77,n=3.42*Math.exp(-((s-.653-.034*F(e))**2)/.0061)*V(.61+.64*o),r=1.83*Math.exp(-((s-.278)**2)/.008)*V(.33-.7*o),c=(18.92+5.61*s+1.76*q(s*7+e)+.82*we(6.14*s,o*1.08,e)+r-n)*o+2.07*q(6*s+e)+.67*q(17*s+o*5+e)+.73*we(12*s,o*3,e)+.35*we(24*s,o*6,e+5.3);let f=-55.5+111*s;const m=Math.max(0,1-Math.abs(s-.5)*2),i=Math.max(0,Math.abs(o)-.69)/.31,d=Math.max(0,1-Math.abs(o-.21)*4.18);return f+=((.84*q(4*o+e)+2.21*o+7.16*d)*(1-s)+1.16*q(7*o)*s)*(1-m),f+=Math.sign(.5-s)*i*i*4*(1-m)**4,[f,c]}function zo(t,s,o){const e=o%37,n=V((Math.abs(s)-12-.042*t)/8),r=Math.exp(-(((t+.28*s-11)*.151)**2));return 5.29+.523*q(.076*t+.063*s+e)+.381*q(.12*s-.05*t+e)+.669*we(t*.091,s*.137,e)+.118*we(t*.24,s*.31,e+.45)+(1.053+.435*q(.274*t+e))*n-.761*r*(1-n)}function Ts(t,s,o,e,n){const r=e*.5,a=r+.5,c=[5,14,38][n],f=[8,17,43][n],m=[2,4,8][n],i=[],d=[],u=[],l=[];function p(b,y,w,M=!1){l.push([b,y,M]);const z=i.length/3;for(let k=0;k<=y;k++)for(let S=0;S<=b;S++){const[C,D,P]=w(S/b,k/y),[A,j]=Mo(o,C,D),_=V(Math.min(C,1-C)*24.3),W=V((1-Math.abs(D))*5.87),Y=2.18*(1-Math.min(_,W))**1.61,B=zo(A,j,o),R=.29*q(.53*A+.39*j+.29*P)+.27*F(.31*A-.71*j+1.24*P)+.22*q(.19*A+.26*j),N=(B-Y)*P+.16*q(.24*A+.17*j),G=Math.max(0,1-P*P)**.64,K=A+(1-_)*G*Math.sign(C-.5)*(1.18+R),J=P-.2*q(A*.089+o%6),ne=Math.exp(-((A-19+3*P)**2)/14)-.39*Math.exp(-((A-27-2*P)**2)/25),oe=.46*F(.73*A+.2*o+1.39*P)*V(.6-C)+.57*q(.369*A-1.96*P+.4*o),fe=.822*Math.exp(-(J*J)/.053)+.68*ne,Me=j+(1-W)*G*Math.sign(D)*(1.966+R+.54*oe-fe);if(i.push(K,N,Me),d.push((K+56)/112,(Me+27+N*.5)/54),S===b||k===y)continue;const de=z+(b+1)*k+S,he=de+1,pe=de+b+1,Pe=pe+1;M?u.push(de,pe,he,he,pe,Pe):u.push(de,he,pe,he,Pe,pe)}}for(const b of[-1,1])p(c,f,(y,w)=>[O(r,a,y),w*2-1,b],b>0),p(c,m,(y,w)=>[O(r,a,y),b,w*2-1],b<0);p(f,m,(b,y)=>[e?a:r,b*2-1,y*2-1],!!e);const h=u.length,g=i.length/3;p(f,m,(b,y)=>[.5,b*2-1,y*2-1],!e);const x=Ge(i,u,d),v=new Uint8Array(i.length/3);if(v.fill(255,g),x.setAttribute("steakCut",new kt(v,1,!0)),x.userData.exterior=h,n===2&&Object.assign(x.userData,{count:h,motionGrid:l}),n){const b=x.attributes.normal,y=new Map,w=new ce,M=new ce;for(let z=0;z<i.length;z+=3){if(Math.abs(i[z])<.001)continue;const k=Math.round(i[z]*10)+","+Math.round(i[z+1]*10)+","+Math.round(i[z+2]*10),S=y.get(k);S?S.push(z/3):y.set(k,[z/3])}for(const z of y.values())if(!(z.length<2)){w.set(0,0,0);for(const k of z)w.add(M.fromBufferAttribute(b,k));w.normalize();for(const k of z)b.setXYZ(k,w.x,w.y,w.z)}}return U(t,x,s)}function Sn(t,s,o=!1){const e=E(t),n=$(10081724,.29);if(Go(e,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Go(e,$(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])be(e,$(8568739,.38),94,.85,1,0,3.57,r,.3);if(o){const r=ie(1723);me(e,X(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return e}function Cn(t,s,o=!1){const e=E(t),n=X(15268340,.09,.39,{transparent:!0,opacity:.15,side:te,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=u=>{u.vertexShader=`varying vec2 kUV;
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
    `)};const r=E(e);be(r,$(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let u=0;u<(s?3:1);u++)be(r,16775145,.52,.28,7,1+u*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,c=s?9:3,f=U(e,Z(a,c,()=>[0,0,0],!0),n,0,0,0,9);f.frustumCulled=!1,f.userData.handle="peel";const m=U(e,Z(a,1,()=>[0,0,0],!0),X(16318460,.13,.19,{transparent:!0,opacity:.65,side:te}),0,0,0,10);m.frustumCulled=!1;let i=-1;function d(u){const l=o?1:V(u);if(i===l)return;i=l;function p(h,g){const x=1-l,v=(g-.5)*73,b=126-4.5*Math.max(0,Math.abs(g-.5)*10-4)**2,y=o?21:0;if(h<=x){const D=Math.max(0,Math.abs(g-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),P=.161*q(13.25*h+4.61*g)*q(8.41*g)+2.45*D*F(81.82*g+37.15*h);return[(h-.5)*b,19.55+q(T*h)*(.34*q(5*g)-.8)+P,v]}const w=(h-x)*b,M=7.2+.025*w,z=(x-.5)*b,k=w/M,S=M*q(k),C=M*(1-F(k));return[z+S-w*.09+y,19.7+C+q(v*.9+w*.3)*l*.62-(o?15:0),v]}for(const[h,g,x]of[[f,c,!1],[m,1,!0]]){const v=h.geometry.attributes.position;for(let b=0;b<=g;b++)for(let y=0;y<=a;y++)v.setXYZ(b*(a+1)+y,...p(y/a,x?.986+.014*b:b/c));v.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...p(1,.81)),r.rotation.z=l*126/(7.2+.025*l*126)}return d(0),d}function Ws(t=2){const{root:s,base:o}=tt("薄荷色生食托 · 余膜");return Sn(o,t,!0),Cn(o,t,!0),s}function $o(t,s){const o=t.onBeforeCompile,e=t.customProgramCacheKey();return t.customProgramCacheKey=()=>e+"-flex",t.onBeforeCompile=n=>{o(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},t}function Ko(t,s,o){const e=E(t),{m:n,update:r,sag:a}=Ns(s,o),c=[],f=[];for(let d=0;d<2;d++){const u=Ae(e,s,d);if(!u)continue;const l=Ts(u,n,s.seed,d,o);if(l.userData.preserved=!0,s.removed?.length){const p=l.geometry.attributes.position;for(let h=0;h<p.count;h++){const g=p.getX(h),x=p.getY(h),v=p.getZ(h),b=V(1-Math.abs(g)*.32);if(b===0)continue;const y=.412+.262*we(.86,x*.39,v*.33)+.316*we(1.63,x*.15,v*.063);p.setX(h,g+(d?1:-1)*b*(y+.36*V((Math.abs(x)-3)*.4))),p.setY(h,x*(1-.042*b))}l.geometry.computeVertexNormals()}if(f.push(l),o>0){const p=ie(s.seed+193*d);me(u,$o(X(16768931,.49),a),o===2?8:3,()=>{const[h,g]=Mo(s.seed,d*.5+(d===0?.29:.015)+p()*.19,p()*.47-.236);return[h,zo(h,g,s.seed)+.19,g,.55,.31,1.28,p()*.2,p()*T,p()*.26]},6);for(let h=0;h<2;h++){const g=me(u,$o(Hs(),a),o===2?15:4,()=>{const[x,v]=Mo(s.seed,d*.5+.03+p()*.43,p()*1.55-.775),b=.17+p()**2*.73;return[x,(zo(x,v,s.seed)+.062)*(h?1:-1)+.16*q(.24*x+.17*v),v,b*1.19,.325*b,b*.759,0,p()*T]},6,3);c.push({drops:g,k:h})}}}if(f.length===2){Ys(f[0],f[1]);for(const d of f)d.geometry.setDrawRange(0,d.geometry.userData.exterior);t.userData.openCut=()=>{for(const d of f)d.geometry.setDrawRange(0,1/0)}}const m=[0,0];if(s.step)for(const d of f){d.geometry.computeBoundingBox();const{min:u,max:l}=d.geometry.boundingBox;m[0]=Math.max(m[0],-u.y),m[1]=Math.max(m[1],l.y)}let i=0;return t.userData.lift=d=>{a.value=i*d},d=>{i=d.step?d.face?-1:1:0,r(d);const u=V((d.heat[0]+d.heat[1])*.5);e.rotation.x=Lo(d),e.scale.set(1-.05*u,1+.065*u,1-.085*u),e.position.y=s.step?m[d.face?1:0]*e.scale.y:7.07+.42*u;for(const{drops:l,k:p}of c)l.visible=d.heat[p]>.145,l.material.opacity=V((d.heat[p]-.14)*1.42,0,.81)*V(d.fat*2.62)}}function Us(t,s=2){const{root:o,base:e}=tt("雪花牛小排");if(t.displayStack){for(let f=0;f<3;f++){const m=E(e,(1-f)*8,3.2+f*10.7,(1-f)*29);m.rotation.y=(f-1)*.16,m.rotation.x=.129+.05*f;const i={...t,seed:t.seed+f};Ko(m,i,Math.min(1,s))(i)}return o}const n=E(e),r=Ko(n,t,s);s===2&&t.step&&(o.userData.reviewCut=f=>mt(o,m=>!m.userData.fx,f,m=>m.geometry.attributes.steakCut?({steakCut:i},d)=>{i.buf[d]=255}:null)),o.userData.biteEffect=n.userData.openCut,o.userData.lift=n.userData.lift;const a=!t.step;let c;return a&&(Sn(e,s),c=Cn(e,s),n.position.y=3.55,o.userData.setProgress=c),o.userData.update=f=>{+f.id==73&&(r(f),c&&c(f.progress||0))},o.userData.update(t),o}function Ys(t,s){const o=new Map,e=new ce,n=new ce;for(const r of[t,s]){const{position:a,normal:c}=r.geometry.attributes;for(let f=0;f<a.count;f++){if(Math.abs(a.getX(f))>.002||Math.abs(c.getX(f))>.72)continue;const m=Math.round(a.getY(f)*1e3)+","+Math.round(a.getZ(f)*1e3);if(r===t)o.set(m,[c,f]);else if(o.has(m)){const[i,d]=o.get(m);e.fromBufferAttribute(c,f).add(n.fromBufferAttribute(i,d)).normalize(),i.setXYZ(d,e.x,e.y,e.z),c.setXYZ(f,e.x,e.y,e.z)}}}}function Hs(){const t=X(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return t.customProgramCacheKey=()=>"isle38-beef-fat",t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},t}function Es(t,s){const o=[];function e(n){if(n.visible){if(n.userData.part===s){o.push(n);return}for(const r of n.children)e(r)}}return e(t),o}function Wa(t,s){const o=new St;t.updateWorldMatrix(!0,!0);const e=new Fe().copy(t.matrixWorld).invert(),n=new Fe,r=new ce;for(const f of Es(t,s))f.traverseVisible(m=>{if(!m.geometry||m.userData.fx)return;n.multiplyMatrices(e,m.matrixWorld);const i=m.geometry.attributes.position;for(let d=0;d<i.count;d++)m.isMesh?m.getVertexPosition(d,r):r.fromBufferAttribute(i,d),o.expandByPoint(r.applyMatrix4(n))});if(o.isEmpty())return null;const a=o.getCenter(new ce),c=o.getSize(new ce);return{center:{x:a.x,y:o.min.y,z:a.z},size:[c.x,c.z,c.y].map(f=>Math.max(.002,f))}}function Xs(t,s){const o=new Do;if(o.name=t.name+" · 分切",s.empty)return o;function e(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const c of[...a.children])e(c)||a.remove(c);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!e(t))return o;const n=new St;t.updateWorldMatrix(!0,!0);const r=new ce;if(t.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let c=0;c<a.geometry.attributes.position.count;c++)a.isMesh?a.getVertexPosition(c,r):r.fromBufferAttribute(a.geometry.attributes.position,c),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);t.position.set(-a.x,-n.min.y,-a.z)}return o.add(t),o.userData={...t.userData},o}function Gs(t){const s=Math.max(.27,Math.hypot(t.vx,t.vy,t.vz));return V(Math.sqrt(t.rate*1e-6/(Math.PI*s)),.001,.009)}function Os(t=!1){const s=X(16755752,.14,.017,{side:te,transparent:!0,opacity:.97,envMapIntensity:1.21}),o=new ve,e=new ve,n=new ve(0,1,1,Number(t));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,c=1)=>{const f=r.color??16753178,m=f===14349311||f===14349815,i=f>>>16&255,d=f>>>8&255,u=f&255,l=V((i-u-73)/142)*V((d-60)/71);s.color.setHex(f),s.opacity=m?.54:.945,s.emissive.copy(s.color).multiplyScalar(m?.064:.156),o.set(r.x||0,r.y||0,r.z||0,a||0),e.set(r.vx||0,r.vy||0,r.vz||0,V((r.rate||0)/98)),n.set(Number(m),l,c,Number(t))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:o},r.uniforms.uJetVelocity={value:e},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:Oe()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const Dn=[[1.31,.341,.002,.972,1.53],[.711,.867,.941,.118,.076],[.734,.211,.026,.635,1.1],[.51,.0012,.014,.995,2.71],[1.12,.21,.117,.568,1.34],[.928,.898,.746,.24,.261],[.953,.822,.658,.991,1.66],[.47,.149,.041,.931,1.26],[.227,.348,.038,.953,2.59],[.131,.022,.005,.918,3.86],[.575,.196,.417,.972,1.96],[.337,.092,.023,.945,1.82]],{min:ut,max:vt,sqrt:so,round:$s}=Math;function Ks(t){let s=0,o=0,e=0,n=0,r=0,a=0;for(let u=0;u<12;u++){const l=t[u]||0;if(!l)continue;const p=Dn[u],h=l*p[4];r+=h,s+=l,o+=p[0]*h,e+=p[1]*h,n+=p[2]*h,a+=p[3]*l}if(s<=0)return[1,1,1,0];const c=(t[1]+t[5]*.68)/s,f=(t[6]+t[7]+t[8]+t[10]+t[11])/s,m=ut(.998,a/s+.307*so(vt(0,c*(1-c)))+.288*so(vt(0,f*(1-f)))),i=1+ut(.187,.28*c),d=u=>so(vt(0,ut(1,u*i/(1.5*r))));return[d(o),d(e),d(n),m]}const Vt=192,Zs=t=>t.reduce((s,o)=>s+o,0);function Js(){const t=new Uint8Array(4*Vt),s=new Mt(t,Vt,1);s.minFilter=s.magFilter=zt;const o={cordial:{value:s},veils:{value:Oe()},eddy:{value:new ce}};let e,n,r,a,c,f,m;function i(u){const l=u.strata||[Dn.map((v,b)=>u.liquid[97+b]||0)],p=l.map(Ks),h=Te(u,0)*1e3-11,g=[];let x=0;for(const[v,b]of l.entries()){if(x+=Zs(b),v===l.length-1)break;const y=x/u.ml,w=u.ice?Math.max(0,11.85*u.ice+y*u.ml-u.ml*.73)*Math.min(y/.82,1):0,M=x+ut(w,u.ice*11.85)+(u.lime?7.1*y:0);g.push((Te({id:98,ml:M},0)*1e3-11)/h)}for(let v=0;v<Vt;v++){const b=(v+.5)/Vt,y=p[0].slice();for(let w=0;w<g.length;w++){const M=ut(.142,23/(h+40),.35*((g[w+1]??1)-(g[w-1]??0))),z=vt(0,ut(1,.5+.5*(b-g[w])/vt(M,.009))),k=z*z*(3-2*z);for(let S=0;S<4;S++)y[S]+=(p[w+1][S]-y[S])*k}for(let w=0;w<4;w++)t[v*4+w]=$s(255*y[w])}s.needsUpdate=!0}function d(u){(e!==u||r!==u.ml||n!==u.strata||a!==u.ice||c!==u.lime||f!==u.sipCount||m!==u.churn)&&(i(u),e=u,n=u.strata,a=u.ice,c=u.lime,r=u.ml,f=u.sipCount,m=u.churn),o.eddy.value.set(u.jet||0,u.swirl||0,(u.strata?.length||1)-1)}return{uniforms:o,update:d,lens:s}}const Qs=`
uniform sampler2D cordial;
uniform sampler2D veils;
uniform vec3 eddy;
`,er=`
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
`,tr=`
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
`,{ceil:Ee,min:ke,max:ze,sqrt:dt,hypot:Zo,floor:Je,round:Ye}=Math,it=t=>ke(1,ze(0,t)),or=272,Xe=44,lt=new Map;class nr{constructor(s=or){this.n=s,this.pitch=s/(Xe*2),this.bytes=new Uint8Array(4*s*s),this.back=new Uint8Array(4*s*s),this.mark=0}replay(s){const o=this.n+JSON.stringify(s.layers),e=lt.get(o);if(e)this.bytes.set(e);else{this.bytes.fill(0);for(const n of s.layers)this.stroke(n);s.layers.length&&this.remember(s)}return this.mark++,this}remember(s){const o=this.n+JSON.stringify(s.layers);lt.has(o)||(lt.size===9&&lt.delete(lt.keys().next().value),lt.set(o,this.bytes.slice()))}stroke(s,o=0){const{path:e,tool:n,size:r}=s;if(e?.length){if(!o){const[a,c]=e[0];n==="milk"?this.push(a,c,11.7*r,0,0):n!=="stylus"&&this.line(s,a,c,a,c,1)}for(let a=Math.max(1,o);a<e.length;a++){const[c,f,m=1]=e[a],[i,d]=e[a-1],u=c-i,l=f-d,p=Zo(u,l);if(!(p<.01))if(n==="milk"){const h=ke(19,Ee(p/2.86)),g=p/h,x=dt(g*(2.71+5.84*m)*(.5+.5*r));for(let v=1;v<=h;v++)this.push(i+u*v/h,d+l*v/h,x,u/p,l/p)}else if(n==="stylus"){const h=ke(27,Ee(p/2.13));for(let g=1;g<=h;g++)this.pull(i+u*g/h,d+l*g/h,u/h,l/h,m,r)}else this.line(s,i,d,c,f,m)}this.mark++}}copyRect(s,o,e,n){const r=this.n*4,a=this.bytes,c=this.back;for(let f=ze(e,0);f<=ke(this.n-1,n);f++){const m=r*f+ze(s,0)*4,i=r*f+ke(o+1,this.n)*4;c.set(a.subarray(m,i),m)}}fetch(s,o,e){const n=this.n,r=this.back,a=this.bytes;o=ke(n-1.002,ze(0,o)),e=ke(n-1.002,ze(0,e));const c=Je(o),f=Je(e),m=n*4,i=4*(c+n*f),d=i+m,u=o-c,l=e-f,p=(1-l)*(1-u),h=u*(1-l),g=(1-u)*l,x=u*l;for(let v=0;v<4;v++)a[s+v]=Ye(p*r[i+v]+h*r[i+v+4]+g*r[d+v]+x*r[d+v+4])}push(s,o,e,n,r){const a=this.n,c=this.pitch,f=(s+Xe)*c-.5,m=(o+Xe)*c-.5,i=e*c,d=i*2.81+c*3.72,u=i*i,l=ze(0,Je(f-d)),p=ke(a-1,Ee(f+d)),h=ze(0,Je(m-d)),g=ke(a-1,Ee(m+d));this.copyRect(l-2,p+2,h-2,g+2);const x=this.bytes,v=(.694+.062*e)*c,b=n!==0||r!==0;for(let y=h;y<=g;y++)for(let w=l;w<=p;w++){const M=w-f,z=y-m,k=4*(y*a+w),S=M*M+z*z;if(S>=d*d)continue;const C=n*M+r*z,D=r*M-n*z,P=dt(1e-5+S),A=it(1-P/d),j=A*A*(3-2*A),_=b?dt(.78*D*D+1.42*C*C):P,W=j*ke(.947,1-dt(ze(0,1-2.37*u/(S+u*.71)))),L=i*.245*j;this.fetch(k,w-M*W-n*L,y-z*W-r*L);const Y=it(.5+(i-_)/v),B=Y*Y*(3-2*Y),R=it(1.32-2.41*Math.abs((_-i)/ze(c*2.1,.56*i)-.31));x[k]=Ye(x[k]*(1-B)*(1-(b?.438:.876)*R)+254*B),x[k+1]=Ye((x[k+1]+(105-x[k+1])*R)*(1-B)),x[k+2]=Ye(x[k+2]*(1-B)),x[k+3]=Ye(x[k+3]*(1-B))}}pull(s,o,e,n,r,a){const c=this.n,f=this.pitch,m=(s+Xe)*f-.5,i=(o+Xe)*f-.5,d=(2.51+1.34*r)*a*f,u=Zo(e,n),l=e/u,p=n/u,h=(u+7.21)*f+d*2.08,g=ze(0,Je(m-h)),x=ke(c-1,Ee(m+h)),v=ze(0,Je(i-h)),b=ke(c-1,Ee(i+h)),y=Ee(f*u)+2;this.copyRect(g-y,x+y,v-y,b+y);for(let w=v;w<=b;w++)for(let M=g;M<=x;M++){const z=(M-m)*l+(w-i)*p,k=(M-m)*p-(w-i)*l,S=k*k/(d*d)+z*z/(1.46*d+f*u)**2;if(S>5)continue;const C=f*(.486+.275*r)*ze(0,(1.037-.2*S)/(1+1.36*S));this.fetch(4*(w*c+M),M-e*C,w-n*C)}}line(s,o,e,n,r,a){const{tool:c,size:f}=s,m=c==="crema",i=c==="dust"||c==="matcha",d=this.n,u=this.pitch,l=u*f*(i?6.6:m?1.384:1.084)*(.46+.52*a),p=(o+Xe)*u-.5,h=(e+Xe)*u-.5,g=(n+Xe)*u-.5,x=(r+Xe)*u-.5,v=g-p,b=x-h,y=ze(1e-4,v*v+b*b),w=ze(0,Je(ke(p,g)-l-3)),M=ke(d-1,Ee(ze(p,g)+l+3)),z=ze(0,Je(ke(h,x)-l-3)),k=ke(d-1,Ee(ze(h,x)+l+3)),S=this.bytes;for(let C=z;C<=k;C++)for(let D=w;D<=M;D++){const P=it(((D-p)*v+(C-h)*b)/y),A=dt((D-p-P*v)**2+(C-h-P*b)**2),j=4*(C*d+D);if(i){const _=it(1-A/l),W=j+(c==="dust"?2:3);S[W]=ze(S[W],Ye(251*_**.54))}else{const _=it(.5+(l-A)/(u*.632+.562)),W=_*_*(3-2*_);S[j]=Ye(S[j]*(1-W)+(m?0:254*W)),S[j+1]=Ye(S[j+1]*(1-W)),S[j+2]=Ye(S[j+2]*(1-W)),S[j+3]=Ye(S[j+3]*(1-W))}}}}function $t(t,s,o,e,n,r,a,c,f=3,m=!1){const i=[],d=[],u=[],l=[],p=m&&a>=32?[]:null;function h(b,y,w,M,z){const k=i.length/3;p&&p.push([b,y,M]);for(let S=0;S<=y;S++)for(let C=0;C<=b;C++){const[D,P,A]=w(C/b,S/y),j=n(D,P,A);if(i.push(...j),r&&d.push(...r(D,P,A,z,j)),l.push(D,(P+1)*.5),C===b||S===y)continue;const _=k+S*(b+1)+C,W=_+1,L=_+b+1,Y=L+1;M?u.push(_,L,W,W,L,Y):u.push(_,W,L,W,Y,L)}}for(const b of[-1,1])h(a,c,(y,w)=>[O(o,e,y),w*2-1,b],b>0,b),h(a,f,(y,w)=>[O(o,e,y),b,w*2-1],b<0,2*b),(!m||(b<0?o===0:e===1))&&h(c,f,(y,w)=>[b>0?e:o,y*2-1,w*2-1],b>0,3*b);const g=u.length,x=i.length/3;m&&h(c,f,(b,y)=>[o===0?e:o,b*2-1,y*2-1],o===0,o===0?3:-3);const v=Ge(i,u,l,r?d:null);return m&&Object.assign(v.userData,{count:g,vertices:x}),p&&(v.userData.motionGrid=p),U(t,v,s)}function sr(t){const s=new Map,o=Q(),e=Q();for(const n of t){const{position:r,normal:a}=n.attributes;for(let c=0;c<n.userData.vertices;c++){const f=Math.round(1e3*r.getX(c))+","+Math.round(1e3*r.getY(c))+","+Math.round(1e3*r.getZ(c));s.has(f)||s.set(f,[]),s.get(f).push([a,c])}t.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){o.set(0,0,0);for(const[r,a]of n)o.add(e.fromBufferAttribute(r,a));o.normalize();for(const[r,a]of n)r.setXYZ(a,o.x,o.y,o.z)}}function ro(t,s,o,e,n=26,r=5){const a=Z(n,r,(c,f)=>{const[m,i,d]=o(c),[u,l,p]=o(Math.max(0,c-.003)),[h,g,x]=o(Math.min(1,c+.003)),v=Q(h-u,g-l,x-p).normalize(),b=Q(-v.z,0,v.x).normalize(),y=Q().crossVectors(b,v).normalize(),w=typeof e=="function"?e(c):e;return Q(m,i,d).addScaledVector(b,w*F(f*I)).addScaledVector(y,w*q(f*I)).toArray()},!0);return U(t,a,s)}function $e(t,s,o){const{root:e,base:n}=tt(s),r=E(n,0,o,0),a=[],c=[o,o,o,o];function f(){const m=[];r.traverse(l=>{l.geometry?.userData.vertices&&m.push(l.geometry)}),m.length&&(sr(m),e.userData.biteEffect=()=>{for(const l of m)l.setDrawRange(0,1/0)});const i=As(r,t,c),d=+t.id,u=new St().setFromObject(r,!0);if(!u.isEmpty()){const l=o-u.min.y*1e3,p=u.max.y*1e3-o,h=-u.min.z*1e3,g=u.max.z*1e3;c.splice(0,4,...d===76?[l,g,p,h]:[l,p,g,h])}return e.userData.update=(l,p=0)=>{if(+l.id!==d)return;const h=d===78&&l.face===2&&!l.grilling&&!l.held;r.rotation.x=h?0:Lo(l),r.position.y=c[h?0:l.face]??o,i(l);for(const g of a)g(l,p);if(d===74||d===76||d===77){const g=Math.abs(q(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(c[l.face]??o)*g}},e.userData.setProgress=l=>e.userData.update({...t,progress:l}),e.userData.update(t),e}return{root:e,base:n,body:r,finish:f,updates:a,rest:c}}function Wt(t,s,o,e=14,n=0,r=0,a=0){const c=ye(t,s,o,e,n,r,a);return c.rotation.z=-T/2,c}function Re(t,s,o=18,e=5){const n=new qt(t.map(r=>Q(...r)));return new Vo(n,o,s,e,!1)}const{sin:Jo,cos:ao,abs:Ut,max:Fn,min:rr}=Math,ar=t=>t*t;function ee(t,s,o){const e=V((o-t)/(s-t));return e*e*(3-2*e)}function Kt(t){return s=>{const o=s*(t.length-1),e=Math.min(t.length-2,Math.floor(o)),n=o-e,r=t[Fn(e-1,0)],a=t[e],c=t[e+1],f=t[rr(e+2,t.length-1)],m=n*n*(3-2*n),i=.5*n*(1-n);return a.map((d,u)=>d+(c[u]-d)*m+i*((1-n)*(c[u]-r[u])-n*(f[u]-d)))}}const cr=`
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
`;function Bo(t,s=!1){const o=re(16777215,{grain:.287,wet:.33,scale:1.147,dots:.062,roasted:7418645,grate:s?.878:t?.948:.67,pigment:.93,toast:.23,joint:cr,extra:{vertexColors:!0}}),e=o.onBeforeCompile;return o.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":t?"lamb":"tongue"),o.onBeforeCompile=n=>{e(n),n.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 jointCoord=joint; jointVein=seam;`),n.fragmentShader=`varying vec4 jointCoord; varying vec3 jointVein;
`+(s?`#define TONTORO
`:t?`#define RIB_EYE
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
    `)},o}function Io(t,s,o,e,n,r,a=!1){const c=[],f=[],m=new H(a?14255992:r?11352366:12407638),i=new H(16174762),d=new H;let u;const l=(v,b,y)=>(u=o(v,b,y),u.p),p=(v,b,y,w)=>{const M=Ut(w)===3&&Ut(.5-v)<1e-5;return c.push(v,b,y,M?1:0),f.push(u.dent||0,u.fat||0,u.mark??.47),d.copy(m).lerp(i,u.fat||0).multiplyScalar(.811+.338*(u.mark??.47)-.419*(u.dent||0)).toArray()},h=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],g=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],x=$t(t,s,e*.5,e*.5+.5,l,p,h,g,(a?[2,4,8]:[3,6,12])[n],!0);return x.geometry.setAttribute("seam",new le(f,3)),x.geometry.setAttribute("joint",new le(c,4)),x.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",x}function No(t,s){return s!==2||(t.userData.reviewCut=o=>mt(t,e=>!e.userData.fx,o,e=>e.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),t}function Dt(t,s,o){return(Jo(.362*s+.076*o+.013*t)+.751*ao(.139*s-.597*o-.217*t))*.436+.261*ao(.856*s+.449*o)+.156*Jo(.724*o-1.13*s)+.091*ao(1.786*s+.989*o)}function To(t,s,o){return Fn(ee(.804,1,Ut(s)),ee(.879,1,Ut(2*t-1)))*(1-.091*ar(o))}const{abs:Be,sin:_e,cos:pt,max:Qo,min:en}=Math;function ir(t){const s=Kt([[-42,-1.9,3.2,3.67],[-39.6,-1.3,11.1,5.92],[-33,1.1,16.7,6.38],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.74,26.73,8.01],[25,1.17,23.02,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),o=t.seed%359*.017;return(e,n,r)=>{const[a,c,f,m]=s(e),i=To(e,n,r),d=1-r*r,u=a+n*(1.97*_e(5.32*e+o)+1.24*pt(n*3.43))+.94*i*d*(e<.5?-1:1),l=c+n*(f+.63*d*i)+.47*_e(u*.316+n*2.57)+.73*pt(u*.137+o*.73),p=Dt(o,u,l),h=Math.hypot((u-5+.91*p)*.034,(l-3.46+.61*p+.07*u)*.051),g=.522*(1-ee(.013,.075,Be(h-1)))+.122*(1-ee(.018,.11,Be(n+.099*_e(.119*u)+.31))),x=u+.363*l+.46*_e(l*.177)+.25*p,v=Be(x+9)+.17*p,b=Be(.693*(u+13)-.742*l+1.36),y=r>0?en(v,b+.117):en(Be(x-13.41-.074*l),Be(x+3.25)+.26,Be(x-27.65)+.321+.429*ee(.09,.81,n),Be(x+26.2)+.409+.48*ee(-.39,.56,-n)),w=r>0?1-ee(8,25,Math.hypot(u+11,l)):1-ee(.307+.196*_e(u*.41),.947,Be(n+.137*_e(u*.14))),M=(1-ee(.099,2.477,y))*w*ee(.15,.931,Be(r)),z=m-1.16*i-.78*ee(.836,1,Be(n))+.351*p+.33*_e(u*.34+.27*l),k=r*(z-1.57*M)+.217*p+.269*pt(u*.21-l*.076),S=O(k,7.85+.075*(k-7.85),ee(7.28,8.45,k));return{p:[u,S,l],fat:g,dent:M,mark:V(.584+.234*p-.241*i+.102*_e(l*.15+u*.057))}}}function lr(t,s,o,e,n){const r=ie(o.seed+6481+s),a=[],c=n===2?14:7;function f(g,x){const v=new H(x).multiplyScalar(.78+.28*r()),b=new Float32Array(3*g.attributes.position.count);for(let y=0;y<b.length;y+=3)v.toArray(b,y);g.setAttribute("color",new kt(b,3)),a.push(g)}const m=[];for(let g=0;g<c;g++){const x=I*r(),v=Math.sqrt(r()),b=.5+(s?1:-1)*(.013+.083*v*(_e(x)+1)*.57),y=.041+.297*v*pt(x)-.05*s,[w,M,z]=e(b,y,-1).p;let k=0;for(const L of m)(L.x-w)**2+(L.z-z)**2<5.02&&(k=Qo(k,L.h+1.12));const S=I*r(),C=.767+.647*r(),D=g>=c*.63,P=(D?1.36:1.16)*C,A=.612+.354*r(),j=.157+.57*r(),_=O(D?3.34:1.64,D?5.88:4.23,r()),W=Z(n===2?11:7,8,(L,Y,B,R)=>{const N=S+L*_,G=B===0||B===(n===2?11:7)?0:1,K=pt(Y*I)*A*G,J=P+_e(Y*I)*(D?.41:.681)*G;return[w+_e(N)*J,M-k-.41-K-j*_e(N-1.23),z+pt(N)*J]});f(W,D?g%3===0?6788905:10401604:g%2===0?13950081:16117189),m.push({x:w,z,h:k})}if(n===2)for(let g=0;g<23;g++){const x=.5+(s?1:-1)*(.038+r()*.304),[v,b,y]=e(x,(r()-.5)*1.561,-1).p,w=.134+.457*r()**1.7,M=new bn(w,0),z=new wt;for(const[k,S]of Object.entries(M.attributes))z.setAttribute(k,S);z.setIndex(Array.from({length:z.attributes.position.count},(k,S)=>S)),z.scale(1,.83,1.394).rotateY(g*1.123).translate(v,b-.024,y),f(z,g%5?16774358:7228705)}const i=X(16777215,.372,0,{vertexColors:!0,side:te}),d=ge(t,i,a);d.name="葱白、青葱与海盐";let u=-1;const l=Float32Array.from(d.geometry.attributes.position.array);let p;function h(){p=Float32Array.from(l);for(let g=0;g<p.length;g+=3){const x=V((l[g]+42)*.01167),v=V(l[g+2]/25,-1,1);p[g+1]=e(x,v,1).p[1]+Qo(0,e(x,v,-1).p[1]-l[g+1])}}return g=>{const x=g.step?1:g.progress;if(d.visible=x>.02&&g.heat[0]>=.92&&g.heat[1]>=.92,!d.visible)return;const v=g.face===1?-1:1;if(u!==g.face){const b=d.geometry.attributes.position;v>0&&!p&&h(),b.array.set(v<0?l:p),b.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere(),d.geometry.computeBoundingBox(),u=g.face}d.position.y=v*(1-x)*(11+2.4*s),d.rotation.y=(1-x)*(s?.26:-.26)}}function fr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"厚切牛舌",8.38),r=Bo(!1),a=ir(t);for(let c=0;c<2;c++){const f=Ae(o,t,c);if(f&&(Io(f,r,a,c,s,!1),s>0)){let m;n.push(i=>{!m&&i.heat[0]>=.92&&i.heat[1]>=.92&&(i.step||i.progress>.01)&&(m=lr(f,c,t,a,s)),m?.(i)})}}return n.push(c=>{const f=V((c.heat[0]+c.heat[1])*.51);o.rotation.z=c.held?.16:0,o.scale.set(1-.07*f,1+.047*f,1-.08*f)}),No(e(),s)}const{sin:Qe,cos:jt,abs:Pn,max:co}=Math,ur=Kt([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),ft=(t,s)=>1-ee(.17*s,s,Pn(t));function pr(t){const s=t%61*.237;return(o,e,n)=>{const[r,a,c,f]=ur(o),m=To(o,e,n),i=ee(.768,1,Pn(e)),d=e*.441+s,u=r+1.984*e*jt(10.27*o+d)+.17*Qe(13.331*e+o)+m*(1-n*n)*(o<.5?-1.2:1.2);let l=a+e*c+.481*Qe(u*.19+d)+.178*jt(u*.568-.241*d)+.76*e*i*(1-n*n);const p=Dt(s,u,l);l+=.521*p*i+.179*p;const h=l-.288*u+1.83*Qe(.147*u+s)+.492*n+.675*p,g=e+.078*Qe(.19*u+d)+.064*p+.074*n,x=ft(h-6.117,2.266+1.37*Qe(.095*u))*.926,v=ft(h-2.39*Qe(.214*l)+6.619,1.73+.52*n)*.74,b=ft(.421*u+.764*l-.76*Qe(.14*u)+.36*p+6.711,1.286)*ee(.42,.95,o),y=V(co(x,v,b,.968*ee(.476,.837,g),.66*ee(.685,.923,-g))+.047*p),w=u+l*.288+.249*p,M=co(ft(w+24.62,1.4),ft(w-4.624,1.908),ft(w-17.693,1.622))*ee(.272,.941,e),z=-2.618*(1-ee(.021,.247,o))*ee(-.294,.782,e)-1.677*ee(.743,.96,o)*ee(.012,.92,-e)+.31*i*Qe(.271*u+.216*l),k=co(1.073,f+.367*y-.946*m-.741*i+.312*p-.957*M),S=n*k+z+.181*p+.21*jt(.327*l+.23*u),C=S>4.343?4.343+.115*(S-4.343):S;return{p:[u,C,l],dent:M,fat:y,mark:V(.537+.213*p+.263*y-.171*m+.121*jt(.21*u+.221*l))}}}function mr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"柚子胡椒猪颈肉",5.32),r=pr(t.seed),a=Bo(!1,!0),c=X(16777215,.472,0,{vertexColors:!0});for(let f=0;f<2;f++){const m=Ae(o,t,f);if(!m||(Io(m,a,r,f,s,!1,!0),!s))continue;const i=ie(t.seed+217*f),d=me(m,c,s===2?17:7,u=>{const l=.131+1.347*(i()-.51),p=f*.5+.039+.415*i(),[h,g,x]=r(p,l,-1).p,v=.351+.871*i();return[h,g+.079,x,v*.514,.201+.22*i(),v*(.751+.683*i()),i()*.386,i()*I,i()*.172,[13736488,10262567,15059017,6768163,9610300][u%5]]},5);d.name="柚皮与青椒"}return n.push(f=>{const m=V((f.heat[0]+f.heat[1])*.547);o.scale.set(1-.084*m,1+.097*m,1-.126*m),o.rotation.z=(f.held||0)*.083}),No(e(),s)}const{sin:qe,cos:Ce,abs:io,pow:dr,max:Rt}=Math;function hr(t){const s=Kt([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),o=t%43;return(e,n,r)=>{const[a,c,f,m]=s(e),i=1-ee(.219,.53,e),d=To(e,n,r),u=1-r*r,l=a+n*(.981*qe(4.46*e+1.61*n)-3.47*ee(.546,1,e))+(e>.5?1.17:-1.05)*u*d,p=f+.76*Ce(.37*l+.94*n)+.63*qe(l*.453+.067*o)+.32*Ce(1.27*l),h=c+n*(p+1.374*d*u)+.917*qe(l*.116+1.57*n),g=Dt(o,l,h),x=io(n+.465-.138*qe(.087*l)-.021*g),v=io(n-.713+.087*Ce(l*.14)-.013*g),b=.83*(1-ee(0,.109,x))+.49*(1-ee(0,.097,v)),y=1.123*d+.66*ee(.737,1,io(n)),w=m-.381+g*.604+.723*qe(.263*l+.102*h)-b-y,M=m-.271+.361*g-y-.571*Ce(.112*l-.219*h),z=r*O(M,w,(r+1)*.5)+.864*i+.24*qe(.21*l),k=O(z,-10.631+.088*(z+10.631),ee(10.18,11.1,-z)),S=V((1-ee(0,.089,x))*.516+(1-ee(.01,.142,v))*.69+ee(.816,1,n)*.628+.35*i*ee(.21,.8,-n)),C=.47+.157*Ce(.17*l-.094*h)+.278*g-.173*d;return{p:[l,k,h],fat:S,dent:.539*b,mark:V(C)}}}function Vn(t,s){const o=t.attributes.normal,e=new ce,n=new ce;for(let r=0;r<s;r++){const a=r+o.count-s;e.fromBufferAttribute(o,r).add(n.fromBufferAttribute(o,a)).normalize(),o.setXYZ(r,e.x,e.y,e.z),o.setXYZ(a,e.x,e.y,e.z)}return t}function gr(t,s,o,e){const n=[8,23,62][e],r=[7,14,27][e],a=[],c=new H(16768169),f=new H(12281666),m=Z(n,r,(l,p)=>{const h=I*p,g=.392+.577*l,[x,v,b]=o(g,1,0).p,y=l===0||l===1?0:dr(qe(Math.PI*l),.424),w=1+.031*qe(17*l+s.seed%8)+.022*Ce(l*19+h)+.029*Ce(l*41+2*h),M=y*(8.43+1.481*qe(Math.PI*l)+.57*Ce(l*9.26)),z=y*(3.614+2.24*qe(Math.PI*l)+.778*Ce(l*12.49)),k=qe(h),S=Ce(h),C=V(.189+.16*qe(l*29+2*S)+.11*Dt(2,x,b)+.172*(1-S));return a.push(...c.clone().lerp(f,C).toArray()),[x+.66*S*y+l*.37,v+M*k*w,b-1.14-1.699*y*Rt(0,k)+z*S*(1.034-.046*k)*w]});Vn(m,n+1),e===2&&(m.userData.motionGrid=[[n,r,!1]]),m.setAttribute("color",new le(a,3));const i=re(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});i.customProgramCacheKey=()=>"isle38-roasted-rind";const d=i.onBeforeCompile;i.onBeforeCompile=l=>{d(l),l.fragmentShader=l.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const u=U(t,m,i);u.name="煎过的脂盖"}function vr(t,s,o){const e=[12,27,62][s],n=[8,13,23][s],r=[],a=new H(15782306),c=new H(10106914),f=Z(e,n,(u,l,p)=>{const h=l*I,g=-66.4+98.8*u,x=ee(.27,.488,u),v=p===0||p===e?0:1,b=1+.097*qe(.19*g-.72)+.61*x+.47*qe(u*Math.PI+1.27)*x,y=1-.03*qe(u*I+.468),w=-4.19+.01187*Rt(0,-g-30)**2-.183*Rt(0,g+30)-.00183*Rt(0,g+30)**2,[M,z]=[qe(h),Ce(h)],k=v*(3.03+.328*Ce(h*3+.7))*b,S=v*(3.43+.451*Ce(2*h+.17))*b,C=V(.88*x+.06*qe(g*.457)+.29*(1-v));return r.push(...a.clone().lerp(c,C).multiplyScalar(.963+.081*Ce(h*4+g*.16)).toArray()),[g+(.911-.74*x)*z*k*.163,-.733+1.04*x+M*S*y,w+z*k]}),m=f.attributes.position;for(let u=0;u<=n;u++){const l=u*(e+1);m.setX(l+1,-66.18+.092*Ce(I*u/n))}f.computeVertexNormals(),Vn(f,e+1),s===2&&(f.userData.motionGrid=[[e,n,!1]]),f.setAttribute("color",new le(r,3));const i=re(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),d=i.onBeforeCompile;i.customProgramCacheKey=()=>"isle38-rib-bone",i.onBeforeCompile=u=>{d(u),u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},U(t,f,i).name="弧形肋骨"}function xr(t,s,o,e,n){const r=[],a=ie(e+o*307),c=new H,f=new H(6844456),m=new H(3552537),i=(p,h,g,x,v)=>{const b=[],y=Z(n===2?12:7,n===2?7:5,(w,M)=>{const z=I*M,k=w===0||w===1?0:qe(w*Math.PI)**.487,S=s(p+g*w,h+x*w,1).p,C=v*k*Ce(z);return c.copy(m).lerp(f,.45+.43*qe(z)),b.push(...c.toArray()),[S[0]+C*x*2.76,S[1]+.268+v*.316*qe(z)*k+.478*w*w,S[2]-C*g*10.58]});y.setAttribute("color",new le(b,3)),r.push(y)},d=o?.574:.342,u=o?-.173:.33;i(d,u,.106,-.058,.281);for(let p=0;p<(o?6:4);p++){const h=p*.016;i(d+h,u-h*.61,.055+.032*a(),(p%2?-1:1)*(.124+.129*a()),.587+.17*a())}const l=re(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});ge(t,l,r).name="迷迭香嫩梢"}function jn(t,s){const o=E(t,-47,0,0),e=X(16774105,.66,0,{side:te});Wt(o,e,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])Wt(o,$(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return o.userData.handle="peel",o}function br(t,s=2){const{body:o,updates:e,finish:n}=$e(t,"迷迭香羊排",11.1);if(!t.parentUid&&(vr(o,s),t.step===0)){const f=jn(o,s);e.push(m=>{const i=m.progress||0;f.position.set(-47-42*i,-.733+2.12*i,1.25+26.838*i),f.rotation.y=.459+.164*i,f.rotation.z=-.122*i})}const r=hr(t.seed),a=Bo(!0);for(let f=0;f<2;f++){const m=Ae(o,t,f);m&&(Io(m,a,r,f,s,!0),s&&xr(m,r,f,t.seed,s))}const c=Ae(o,t,2);return c&&gr(c,t,r,s),No(n(),s)}function yr(t,s,o,e,n,r){const a=ie(s.seed+o*179),c=[12.53,13.2,12.56,12.47][o],f=a()*T,m=(l,p)=>Math.sign(l)*Math.pow(Math.abs(l),p),i=Z([8,14,28][r],[5,9,17][r],(l,p)=>{const h=l*I,g=(p-.5)*T,x=1+.041*q(4*h+f)+.055*q(6*h-4*g)+.027*F(11*h+5*g)+.024*q(14*h-9*g),v=c*m(F(g)*q(h),.49)*x,b=(12.2+2.7*wr(o))*m(F(g)*F(h),.61)*x,y=(12.9+1.7*F(f))*m(q(g),.53)*x;return[v+.08*b,y,b+.11*v]});U(t,i,e);const d=[],u=r===2?6:r?4:2;for(let l=0;l<u;l++){const p=-c*.65+c*1.35*(l+.36*(a()-.5))/(u-1),h=[];for(let g=0;g<=9;g++){const x=-.86+2.91*g/9+.31*a();h.push([p+.92*q(x*4+f),12.16*F(x)+.63*F(p*.64),12.03*q(x)])}d.push(Re(h,1.95+a()*.67,r?12:6,r?6:4))}if(ge(t,n,d),r){const l=X(16768155,.53);me(t,l,r===2?13:5,()=>{const p=(a()-.5)*17,h=(a()-.5)*14;return[p,13.35+.46*F(p*.64)-h*h*.023,h,.47,.3,1.13,0,a()*T]},6)}}function wr(t){return[.36,.01,.33,.11][t]}function qr(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"味噌鸡腿串",14.5),r=re(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=re(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),c=re(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!t.parentUid){const f=re(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});Wt(o,f,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),be(o,$(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let m=0;m<2;m++)be(o,$(10577972,.5),.64,3,4.9,76+m*2,0,0,.3)}for(let f=0;f<4;f++){const m=Ae(o,t,f,[-59.5,-21.2,5.9,44.4][f],0,0);if(!m)continue;const i=E(m);if(i.rotation.x=[.08,-.28,.29,-.1][f],i.rotation.z=.075*F(t.seed+f),yr(i,t,f,r,a,s),(f===0||f===2)&&(Wt(m,c,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const d=[];for(let u=0;u<4;u++){const l=u*T*.5+.17;d.push(Re([[13.64,7.98*F(l),7.98*q(l)],[19,8.59*F(l),8.59*q(l)],[24.8,8.06*F(l),8.06*q(l)]],.26,6,4))}ge(m,re(9350978,{roasted:7754517}),d)}}return n.push(f=>{const m=V(f.heat.reduce((i,d)=>i+d,0)*.25);o.scale.set(1,1-.048*m,1-.077*m),o.position.y=14.54-.76*m}),e()}const lo=new Map;function ae(t="wall",s=!1){const o=t+(s?"B":"F"),e=t==="through";if(!e&&lo.has(o))return lo.get(o);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076]}[t],[r,a,c,f]=n,m=X(15267576,f,.07,{side:s?Jn:t==="rim"||t==="heavy"?te:_o,transparent:!0,opacity:r,envMapIntensity:1.3});if(e&&(m.userData.lens={behind:{value:null},region:{value:new ve},uWaterLine:{value:new ve}}),m.customProgramCacheKey=()=>"isle38-crystal-7-"+o,m.onBeforeCompile=i=>{e&&(Object.assign(i.uniforms,m.userData.lens),i.vertexShader=`uniform vec4 uWaterLine; varying vec2 vWindow;
`+i.vertexShader.replace("#include <project_vertex>",`
         #include <project_vertex>
         vWindow=vec2(uWaterLine.z-dot(position.xy,uWaterLine.xy),
            clamp(projectionMatrix[1][1]*.0163/max(.025,-mvPosition.z),.0,.43)*uWaterLine.w);
       `),i.fragmentShader=`uniform vec4 region; uniform sampler2D behind; varying vec2 vWindow;
`+i.fragmentShader),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
    `.replace("RIM",a.toFixed(3)).replace("SHINE",c.toFixed(3)))},t==="cold"){const i=m.onBeforeCompile;m.onBeforeCompile=d=>{i(d),d.vertexShader=`varying vec3 vBottle;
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
      `)}}return t==="cut"&&(m.onBeforeCompile=i=>{i.vertexShader=`varying vec2 vFlute;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFlute=uv;`),i.fragmentShader=`varying vec2 vFlute;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}),(t==="bubble"||t==="dew")&&(m.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),e||lo.set(o,We(m)),m}function An(t,s){const[o,e,n]=ue[s].spout,r=ue[s].rim*1e3;return Gt(t,(a,c,f)=>{const m=V((c-r+17)/17),i=Math.atan2(f,-a),d=m*m*Math.exp(-i*i*4.8);return[a+(o+ue[s].radius*1e3)*d,c+d*(e-r),f+d*n]})}function Zt(t,s,o,e,n,r){const a=je(o,e);if(r&&r(a),n>0){const u=n===2&&[97,98,99,103,105,106].includes(s),l=U(t,a,ae(u?"through":"back",!0),0,0,0,1);u&&(l.name="杯壁内侧")}const c=U(t,a,ae(),0,0,0,10),f=ue[s],m=f.radius*1e3,i=f.rim*1e3,d=je([[i-1.5,m+1.84],[i-.24,m+1.83],[i+.4,m+1.6],[i+.68,m+.96],[i+.5,m+.26],[i,m],[i-1.48,m]],e);if(r&&r(d),U(t,d,ae("rim"),0,0,0,11),n>0){const u=je([[i-1.27,m],[i-.77,m]],e);r&&r(u),U(t,u,X(3693139,.19,.39,{transparent:!0,opacity:.56,side:te}),0,0,0,12)}return c}let fo;function Ft(t,s,o,e,n,r,a=125){if(!o)return null;const c=ie(7961+s.seed);return fo||(fo=We(new vn(1,6,3,0,I,0,T*.59).rotateX(T*.5))),me(t,ae("dew"),o===2?a:Math.round(a*.25),()=>{const f=c()*I,m=O(n,r,c()),i=e(m)+.14,d=.19+c()**3*1.13;return[i*q(f),m,i*F(f),d*.91,d*(.94+c()*.46+.27*(d>1.19)),d*.64,0,f]},6,13,fo)}function uo(t,s,o){const e=[18,36,72][o],n=+s.id,r=ue[n].profile,a=Zt(t,n,r.map(([l,p])=>[l,p+1.88]),e,o),c=r[0][0],f=r[0][1],m=je([[1.29,.001],[1.25,f-8],[.11,f-5],[.08,f-.54],[.83,f+.86],[2.05,f+1.52],[c,f+1.88],[c+.8,f],[c,.01]],e);if(U(t,m,ae("heavy"),0,0,0,2),o>0){se(t,ae("rim"),f+.2,.64,1.2,e,0,0,2),se(t,ae("rim"),f+.3,.68,c,e,0,0,2);const l=o===2?16:12,p=[],h=n===98?49:n===103?31:24;for(let g=0;g<l;g++){const x=g*I/l;p.push(Z(8,7,(v,b)=>{const y=Math.round(b*7),w=[.65,.93,1,.98,.93,.86,.62,.03][y],M=[1.26,4.62,c,h*.53,h*.82,h*.93,h,h+2.7][y],z=x+(v-.5)*I*.925/l*w,k=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(v*8)],C=(M<c?O(f+1.27,f+1.91,M/c):xe(s,M)+1.94)+w*k*(1.29+.2*q(b*T));return[C*q(z),M,C*F(z)]}))}ge(t,ae("cut"),p,11)}const i=Ft(t,s,o,l=>xe(s,l)+1.88,14,ue[n].rim*1e3-6,n===98?172:296),d=n===98&&t.getObjectByName("杯壁内侧")?.material?.userData?.lens?.uWaterLine.value,u=o===2&&n===98?ae("cold"):null;return l=>{const p=l.ml>0||l.ice>0||l.sipCount>0;i&&(i.visible=p),d&&d.set(q(l.tilt),F(l.tilt),l.ml?Te(l)*1e3:0,l.ml>0?1:0),u&&(a.material=p?u:ae())}}function Mr(t,s,o){const e=ue[s.id],[n,r,a]=e.spout,c=e.radius*1e3,f=e.rim*1e3,m=Os(!0),i=o?18:8,d=8,u=U(t,Z(i,d,()=>[0,0,0]),m,0,0,0,7.88);u.name="壶口回流",u.frustumCulled=!1,u.raycast=()=>{};const l=Array.from({length:4},()=>new ce),p=new Qn(...l),h=new ce,g=new ce;return(x,v=0)=>{if(u.visible=x.ml>.005&&x.tilt>.35,!u.visible)return;const b=Mn(x);if(u.visible=b.rate>.1,!u.visible)return;const y=q(x.tilt),w=F(x.tilt),M=Math.max(.001,Math.hypot(b.vx,b.vy)),z=(w*b.vx+y*b.vy)/M,k=(w*b.vy-y*b.vx)/M,S=Te(x)*1e3,C=Gs(b)*1e3,D=f-18,P=V((S-D*w)/y-.91*C,-c+2.1,-.42*c);l[0].set(P,D,0),l[1].set(-c+.27*C,f-1.72,.11),l[2].set(n-9.4*z,r-9.4*k,a),l[3].set(n+z*.95,r+k*.95,a);const A=u.geometry.attributes.position;for(let j=0;j<=i;j++){const _=j/i;p.getPoint(_,h),p.getTangent(_,g);const W=C*(.97+.043*q(v*24.1+7.31*_));for(let L=0;L<=d;L++){const Y=L*I/d,B=W*F(Y)*O(.68,1,_*_),R=W*q(Y)*O(1.31,1,_);A.setXYZ(L*(i+1)+j,h.x-g.y*B,h.y+g.x*B,h.z+R)}}A.needsUpdate=!0,u.geometry.computeVertexNormals(),m.userData.setFlow({...b,x:n*.001,y:r*.001,z:a*.001},v,1)}}function tn(t,s,o){const e=+s.id,n=[18,36,72][o],r=ue[e].profile;Zt(t,e,r.map(([h,g])=>[h,g+1.88]),n,o,h=>An(h,e));const a=r[0][1],c=r[0][0];ye(t,ae("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[c,a+1.88],[c+.86,a],[c,.01]],n,0,0,0,2),o&&se(t,ae("rim"),a-.47,.87,.88,n,0,0,2);const f=e===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(De(t,ae("heavy"),f,4.61,o?36:14,o===2?14:8,!1,10),o){De(t,ae("back"),f.map(([h,g,x])=>[h+.6,g,x]),2.86,24,8,!1,9);for(const[h,g,x]of[f[0],f.at(-1)])Ne(t,ae("heavy"),h,g,x,4.6,6.7,6.42,10,9)}const[m,i,d]=ue[e].spout,u=Mr(t,s,o),l=E(t,m-.44,i+.28,d);let p;if(o&&(p=X(16752917,.19,.03,{transparent:!0,opacity:.62}),De(l,p,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Ne(l,p,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),e===106){ye(t,$(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),se(t,$(7225638,.62),35.2,.82,85,n),se(t,$(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const g=20+h*9;U(t,je([[g,xe(s,g)+2],[g+.76,xe(s,g+.76)+2]],9,-.14,.28),$(15195580,.32))}}return(h,g)=>{p&&(l.visible=h.lipWet>.006,l.visible&&(p.color.set(at(h)),p.opacity=.78*h.lipWet,l.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),u(h,g)}}function Wo(t,s,o){const e=ue[s.id].profile,n=[16,36,64][o];Zt(t,+s.id,e.map(([c,f])=>[c,f+1.88]),n,o);const[r,a]=e[0];ye(t,ae("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function zr(t,s,o){const e=ie(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][o],a=[6,15,33][o],c=E(t,0,-.72,0);c.name="扇贝 · 放射肋";function f(v,b,y){const w=(v-.5)*2,M=w*1.339+.014*q(7*v),z=F(I*n*v+.2*q(24*v)),k=70.2*(1-.51*Math.abs(w)**2.03)+1.08*z+.4*F(11*w),S=3.34+b*k,C=q(M)*(S+3.5),D=S*F(M)-33.5,P=V(Math.hypot(C*.0219,D*.025),0,1.3),j=(.45+.55*b)*(1.12*z+.22*F(I*n*2*v)+.13*q(17*v)),_=o>0?.12*q(b*61+v*4):0,W=3.15+9.8*P*P+j+_+(y<0?-1.72:0);return[C,W,D]}const m=re(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:te}}),i=new H(16771023),d=new H(14719861),u=new H(13271146),l=new H(11227936);function p(v,b,y){const w=.5+.5*F(I*n*v+.2*q(24*v)),M=V((b-.77)*4.27),z=V(.47+.22*F(v*91)+.26*q(I*n*v)+.08*q(33*b)),k=(y>0?i:d).clone();y>0?k.lerp(l,M*(.19+.69*z)):k.lerp(u,.19+.35*z);const S=(.42+.49*w+.144*e()+.072*q(55*b))*(.66+.34*V(b*1.48));return k.multiplyScalar(S).toArray()}const h=[];for(const v of[-1,1]){const b=[],y=Z(r,a,(w,M)=>(b.push(...p(w,M,v)),f(w,M,v)),v>0);y.setAttribute("color",new le(b,3)),h.push(y)}for(const v of[0,1,2,3]){const b=[],y=Z(v<2?r:a,1,(w,M)=>{const z=v===2?0:v===3?1:w,k=v<2?v:w;return b.push(...p(z,k,1)),f(z,k,M>.5?1:-1)},v%2===0);y.setAttribute("color",new le(b,3)),h.push(y)}ge(c,m,h);const g=X(15912877,.37,0,{side:te}),x=[];for(const v of[-1,1])x.push(Z(8,6,(b,y)=>{const w=v*(b*17.5+1.8),M=-35.7+y*(13-b*3)+.73*q(b*2.7);return[w,9.2+b*1.89+(1-y)*3.05+.26*q(b*23),M]},v>0));if(ge(c,g,x),be(c,$(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),o>0){const v=[];for(let y=0;y<=r;y++)v.push(f(y/r,1,-1));De(c,$(16767923,.34),v,.43,r,5);const b=X(10704935,.41);me(c,b,o===2?46:16,()=>{const y=e(),w=.72+e()*.23,[M,z,k]=f(y,w,1);return[M,z+.11,k,.19+e()*.52,.19,.35+e()*.48,0,(y-.5)*2.5]},5)}}function kr(t,s,o){const e=Ae(t,s,0,-3,6.88,3.21);if(!e)return()=>{};const n=ie(s.seed+215),r=[14,42,96][o],a=19.41,c=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],f=[],m=Z(r,c.length-1,(y,w,M,z)=>{const[k,S]=c[z],C=y*I,D=.45*q(3*C)+.38*q(7*C+w)+.22*q(14*C-w)+.26*q(31*C+w*.7),P=S*(1+.084*q(C)+D*.056),A=new H(16772314).multiplyScalar(.77+.14*(k/a)+.074*q(29*C+w)+.06*n());return f.push(...A.toArray()),[P*q(C),k+.12*q(6*C)*S/16,P*F(C)*.91]});m.setAttribute("color",new le(f,3));const i=re(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:te}});U(e,m,i);const d=re(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:te,vertexColors:!0}}),u=[],l=Z(r,[3,5,12][o],(y,w)=>{const M=I*y,z=(13.18+.52*q(5*M)+.32*F(17*M))*w,k=new H(16773072);return k.lerp(new H(10637587),V(.81*w**2+.14*q(11*M+w*2)+n()*.42)),u.push(...k.toArray()),[z*q(M),20.28-.94*w*w+.1*q(13*M)*w,z*F(M)*.91]},!0);l.setAttribute("color",new le(u,3));const p=U(e,l,d);if(o>0){const y=[];for(let w=0;w<(o===2?36:18);w++){const M=w/(o===2?36:18)*I,z=[];for(let k=3;k<9;k++){const[S,C]=c[k],D=k/(c.length-1),P=.45*q(3*M)+.38*q(7*M+D)+.22*q(14*M-D)+.26*q(31*M+D*.7),A=C*(1+.084*q(M)+P*.056);z.push(Q(A*q(M),S,A*F(M)*.91))}y.push(new Vo(new qt(z),6,.14,4,!1))}ge(e,X(15056792,.28),y)}const h=be(e,re(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const g=Ne(e,re(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),x=E(e,-5.2,20.74,-.83);if(me(x,X(16777215,.33,0,{vertexColors:!0}),o?17:6,y=>{const w=n()*I,M=n()*4;return[q(w)*M,n()*2.75,F(w)*M,1.14,.71,.58,n(),n()*T,n()-.5,[4945702,6521912,2444050,10201660][y%4]]},5),o===2){const y=[];for(let w=0;w<5;w++)y.push(new Fo(n()*.47+1.1,.4,4,9).rotateX(T*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));ge(x,$(6591274,.34),y)}const v=new H(16774633),b=new H(16370059);return y=>{const w=y.heat[0],M=V(w*2.17),z=V((w-.29)*1.45);i.color.copy(v).lerp(b,z*.74),d.color.set(16777215).lerp(b,z*.63),p.visible=w>.36,h.visible=M<.99,h.scale.set(1-.34*M,1-M,1-.26*M),h.position.y=20.24+5.23*(1-M),g.visible=M>.14,g.scale.set(8+M*4,.35+.59*M,6+4*M),x.position.set(-6.4*(1-M)-2.1,20.61+.76*M,0),e.scale.set(1-.063*z,1-.045*z,1-.063*z)}}function Sr(t,s,o){const e=Ae(t,s,1);if(!e)return()=>{};const n=re(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:te}}),r=[16,43,86][o],a=Z(r,8,(m,i)=>{const d=(-.68+m*1.64)*T,u=I*i,l=20.25+3.11*F(u)+q(d*3)+1.04*F(d*17);return[l*q(d)-2,8.86+q(u)*2.66+1.05*q(d*14),l*F(d)+2.93]});U(e,a,n);const c=Ne(e,re(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,o?18:8);c.rotation.y=.58;const f=new H(14844468);return m=>n.color.set(16366195).lerp(f,V(m.heat[0]))}function Cr(t,s,o){const e=ie(s.seed+83),n=E(t,0,0,2.6),r=re(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:te}}),a=[16,28,54][o];U(n,Z(a,6,(m,i)=>{const d=m*I,u=i*(28.2+q(d*12)*.87);return[q(d)*u,.3*i**5+.06*F(d*7)*i,F(d)*u*.93]},!0),r,0,0,0,3);const c=E(n);me(c,X(16777215,.32,0,{vertexColors:!0}),[8,26,56][o],m=>{const i=e()*I,d=14+e()*12;return[q(i)*d,e()*1.22,F(i)*d*.93,.77+e()*1.16,.8+e()*.5,.63+e()*.65,e(),e()*T,e(),[16042616,16769451,15116113,13734978,7245097][m%5]]},5);const f=[];if(o>0)for(let m=0;m<(o===2?3:1);m++){const i=me(n,ae("dew"),o===2?24:16,()=>{const d=e()*I,u=17.1+e()*9.56,l=.34+e()**2*1.45;return[q(d)*u,.12,F(d)*u*.93,l,l*.69,l]},6,5);f.push(i)}return(m,i)=>{const d=V(m.heat[0]*2.28),u=V(m.temp*1.1+.23*d);n.scale.set(.69+.31*d,1,.69+.31*d),n.position.y=5.58+1.51*d,r.opacity=.49+.33*d;for(let h=0;h<f.length;h++)f[h].visible=d>.2&&u>.05,f[h].scale.y=.14+u*(.76+.69*q(i*(6+h)+3.1*h));const l=m.step?1:m.progress,p=m.removed?.length===2;c.position.y=.1+.29*d+(1-l)*16,c.visible=l>.02,c.scale.setScalar((.54+.46*l)*(p?.55:1)),n.scale.multiplyScalar(p?.57:1)}}function Dr(t,s=2){const{root:o,base:e}=tt("蒜香黄油扇贝");t.parentUid||zr(e,t,s);const n=E(e,0,t.parentUid?-6.73:0,0),r=[kr(n,t,s),Sr(n,t,s)];return t.parentUid||r.push(Cr(e,t,s)),o.userData.update=(a,c=0)=>{if(+a.id==75)for(const f of r)f(a,c)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function Jt(t,s,o,e){const n=re(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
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
    `)},n}function yt(t,s){if(s.length!==4*t.attributes.position.count)throw Error("recipe coordinate count");return t.setAttribute("recipe",new le(s,4)),t}function Uo(t,s,o=e=>!e.userData.fx){return s!==2||(t.userData.reviewCut=e=>mt(t,o,e,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),t}const Fr=`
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
`,Pr=`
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
`,_n={side:te,vertexColors:!0},Vr=t=>Jt("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:_n},Fr,t),jr=()=>Jt("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:_n},Pr);function ko(t,s){const o=t.attributes.uv,e=new Float32Array(4*o.count);for(let n=0;n<o.count;n++){const r=o.getX(n),a=o.getY(n);e.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return yt(t,e)}function Ar(t,s,o,e,n,r){const a=E(t,-45,0,-10.67);a.name="虾头 · 额剑与触须";const c=ie(s.seed+81);function f(u){return Math.max(.077,1-(u*2-1)**2)**.31*(12.9+2.41*u)+1.9*u**7}function m(u,l){const p=Math.exp(-22*Math.sin(l)**2)*Math.max(0,F(l)),h=f(u)*(.978+.012*q(5*l+u)+.028*q(3*l-3.46*u)-.045*Math.exp(-((u-.806)**2)/.00157)+.058*p),g=1.63*q(6.31*l+1.48)*Math.pow(u,6);return[-19+40*u+2.42*F(l)+g,h*F(l)-.4+1.19*p*(1-u),q(l)*h*.86]}const i=[],d=Z([8,14,27][o],[10,20,37][o],(u,l)=>{const p=l*I,h=new H(4547422);return h.lerp(new H(15458755),.832*V(.346-.79*F(p)+c()*.091)),h.lerp(new H(3947572),.48*V(1-Math.abs(u-.71)*19)),h.multiplyScalar(.882+.41*c()),i.push(...h.toArray()),m(u,p)},!0);o===2&&(d.userData.motionGrid=[[27,37,!0]]),d.setAttribute("color",new le(i,3)),U(a,ko(d,0),e);for(const u of[-1,1]){Ne(a,n,-12.7,4.3,6.72*u,3.36,2,2.5,o?12:6),Ne(a,$(2628880,.14,.35),-14,5,8.31*u,2.34,2.32,2.28,o?14:7),o&&Ne(a,$(16775382,.17),-14.62,6.33,9.69*u,.56,.51,.42,6),ro(a,r,(h=>g=>[-12-13.451*q(g*T)+52*g**1.78*h,2.91-13.82*q(g*T*.76),u*(6.7+15.3*q(g*T*.64)+2.13*g)])(1),h=>.75-.64*h,o===2?39:15,o?6:4),ro(a,n,h=>[-13-15*h,1.5-2.85*q(T*h),u*(5.2+10.4*h)],h=>.57-.43*h,o?14:7,5);const p=[];for(let h=0;h<5;h++){const g=-6.8+h*5.12+.84*c(),x=1.43+2.26*c(),v=1.67*c()+1.82,b=12.23+h*.91+.72*c(),y=new qt([Q(g,-3.8,6.61*u),Q(g+v,-6.53,10.51*u),Q(g+x+.4*h,-9.41,u*b),Q(g-5.7+.48*h,-12.16-c()*.83,u*(b+2.334)),Q(g-9.87-1.27*c(),-12.83,u*(b+6.717-.316*h)),Q(g-14.53+1.63*c(),-13.21,u*(b+6.483-.534*h))]),w=Q(),M=Q(),z=Q(),k=Q(),S=Q(0,1,0);p.push(Z(o===2?16:9,o?6:4,(C,D)=>{y.getPoint(C,k),y.getTangent(C,w),M.crossVectors(w,S).normalize(),z.crossVectors(w,M);const P=1-.974*C**1.67,A=1+.31*Math.exp(-((C-.386)**2)/.008),j=(.989-.043*h)*P*A;return k.addScaledVector(M,F(D*I)*j).addScaledVector(z,q(D*I)*j*.823).toArray()},!0))}ge(a,n,p)}if(ro(a,r,u=>[-7-21.7*u,8.31+4.8*u-.82*q(8*u),0],u=>2.2*(1-u)+.13,o?19:8,o?7:4),o>0){const u=[];for(let l=0;l<7;l++){const p=l/8,h=-7-21.7*p,g=8.31+4.8*p-.82*q(8*p);u.push(new es(.73,3.5-p*1.18,5).rotateZ(.64).translate(h,g+1.52,0))}ge(a,r,u),me(a,X(8140834,.424),o===2?62:19,()=>{const l=.23+.55*c(),p=(c()-.5)*3.3;return[...m(l,p),.19+c()*.22,.151,.248]},5)}}const xt=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function _r(t,s,o,e,n,r){const a=[3,7,14][o],c=[9,18,32][o],f=[];for(let i=0;i<2;i++){let v=function(S,C=1,D=!1){const P=l.length/3,A=i*3+S/a,j=A/6,_=Math.min(5,Math.floor(A)),W=A-_;for(let L=0;L<c;L++){const Y=L*I/c,B=F(Y),R=q(Y),N=ys(1-j,B,R,!0),G=we(9*j,B*1.82,R*2.16),K=O(n[_],n[_+1],W)-.692,J=j+.088*R+.021*G,ne=Math.exp(-((J-.516)**2)/.0019)*V(.592-.55*R)+Math.exp(-((j-.219-.064*R)**2)/.0025)*V(.481+.55*R),oe=K*(.957+.111*G-.139*N-.114*ne+.023*q(Y*2+j*8.1))*C,fe=R+.14*q(7.8*j)+.037*G,Me=oe*B-.118*oe*Math.exp(-25*fe*fe)*Math.max(0,B)+.117*oe*Math.max(0,-B)**5,de=oe*R*.958+.023*oe*B*Math.sin(j*7.2),he=V((.382-B+.43*G)*.59+.318*N+.121*V(G+.24));l.push(0,Me+O(xt[_],xt[_+1],W),0),g.push(.67+.12*he,.63-.073*he,.556-.174*he),x.push(j,B*C,R*C,D?1:0),h.push(j,L/c);const pe=C*C*(.34*G+.147*F(4.7*Y+3.13*j)+.33*N),Pe=D?(i?-1:1)*(1-C)*(.172+.352*we(B*3*C,R*3*C,C*2.2)):0;u.push([_,W,de,S===0||S===a*3?pe+Pe:0])}return P},b=function(S,C){for(let D=0;D<c;D++){const P=(D+1)%c;p.push(S+D,S+P,C+D,C+D,S+P,C+P)}},w=function(S,C){let D=v(S,1,!0);const P=o===2?6:3;for(let A=1;A<=P;A++){const j=v(S,1-A/P,!0);C?b(j,D):b(D,j),D=j}};const d=Ae(t,s,i);if(!d)continue;const u=[],l=[],p=[],h=[],g=[],x=[];let y=v(0);for(let S=1;S<=a*3;S++){const C=v(S);b(y,C),y=C}w(i?a*3:0,!i);const M=p.length;w(i?0:a*3,!!i);const z=yt(Ge(l,p,h,g),x);!s.removed.length&&!s.parentUid&&z.setDrawRange(0,M);const k=U(d,z,e);k.name="柠檬虾肉",f.push({geo:z,samples:u,last:y})}let m=-1;return(i,d)=>{if(m!==i){m=i;for(const{geo:u,samples:l}of f){const p=u.attributes.position;for(let h=0;h<l.length;h++){const[g,x,v,b]=l[h],y=d[g],w=-y.rotation.y,M=.112+i*.179+g*.013,z=w+O(g===0?0:(.013-M)*.5,g===5?0:M*.5,x);p.setX(h,y.position.x+r[g]*x*F(w)-v*q(z)+b*F(z)),p.setZ(h,y.position.z+r[g]*x*q(w)+v*F(z)+b*q(z))}p.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingSphere(),u.computeBoundingBox()}if(f.length===2){const u=f[0].geo.attributes.normal,l=f[1].geo.attributes.normal,p=Q(),h=Q();for(let g=0;g<c;g++){const x=g+f[0].last;p.fromBufferAttribute(u,x).add(h.fromBufferAttribute(l,g)).normalize(),u.setXYZ(x,p.x,p.y,p.z),l.setXYZ(g,p.x,p.y,p.z)}}}}}function Rr(t,s,o,e,n,r){const a=[];s.traverse(u=>{if(!u.geometry)return;const l=u.geometry.attributes.position;for(let p=0;p<l.count;p++)a.push(l.getX(p)*Math.tan(o),l.getY(p)+s.position.y,l.getZ(p))});function c(u){const l=F(u),p=q(u);let h=1/0;for(let g=0;g<a.length;g+=3)h=Math.min(h,a[g]+a[g+1]*l-a[g+2]*p);return h}const f=c(0),m=t.position.y,i=e*(1.182+.103*q(.27+n*2.51+.77*e));let d=0;return u=>{if(u===d)return;d=u;const l=i*u;t.rotation.x=l,t.position.y=m+Math.max(r*.171*u,f-c(l))}}function Lr(t,s,o,e,n,r,a){const c=[],f=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],m=[],i=[14.5,13.15,12.98,11.1,10.23,9];for(let l=0;l<6;l++){const p=E(t);p.name="腹节 "+(l+1),m.push(p);const h=i[l],g=b=>O(f[l],f[l+1],b)+.68*q(T*b),x=f[l];if(p.rotation.z=Math.atan2(xt[l+1]-xt[l],h),s.parentUid)continue;const v=[];for(const b of[-1,1]){let z=function(S,C){const D=.63*Math.pow(1-C,1.38),P=q(T*S)*(.52+.48*D),A=b*(.043+.079*F(T*S)+2.568*C+.039*q(l*2.71+4.7*S)+.021*P*q(12.4*S+5.71*l)),j=1.537*C-1.738*q(C*T)+.658*q(C*4.61+l*1.827)+.57*D*F(S*T*2.265-.51*l),_=g(S)+.48*q(S*T)+.161*F(7*A+4.3*S)-.559*Math.max(0,1-S*6)**2+.247*P;return[O(-2.38-.79*D,h+2.363+.51*D,S)+j,_*F(A),_*q(A)*.928]};const y=E(p,0,-.42*x,0),w=E(y,0,.42*x,0),M=[],k=Z([5,10,21][o],[6,11,19][o],(S,C)=>{const D=new H(8359550),P=V(1-Math.abs(S-.751-.111*q(6.2*C+.66*l))*5.129);return D.lerp(new H(2375493),P*.97),D.lerp(new H(16446685),V((C-.42)*1.56)+.18*q(11*S)),D.multiplyScalar(.943+.123*q(11*S+3.14*C+l)),M.push(...D.toArray()),z(S,C)},b>0);if(o===2&&(k.userData.motionGrid=[[21,19,b>0]]),k.setAttribute("color",new le(M,3)),U(w,ko(k,1),e),o){const S=[];for(let C=0;C<=12;C++)S.push(z(.995,C/12));De(w,n,S,.168,13,4),U(w,Z(7,4,(C,D)=>{const P=(D-.5)*T;return[1.5+h*.78*C,-.52*x-3.6*q(T*C)+q(P)*1.2,b*(.54*x+2.4*q(T*C)+.85*F(P))]},b>0),r)}v.push(Rr(y,w,p.rotation.z,b,l,x))}c.push(v)}if(!s.parentUid){const l=E(m.at(-1),i.at(-1)-1,0,0);for(let p=-2;p<=2;p++){const h=E(l);h.rotation.y=p*.351+.031*q(s.seed+p*2.371),h.rotation.x=p*.084,h.position.y=.101-.998*Math.abs(p),h.position.z=p*.541;const g=[],x=Z(o?12:6,o?8:4,(v,b)=>{const y=b*2-1,w=new H(12162421);return w.lerp(new H(6325387),V(v*1.26)),w.lerp(new H(6964016),V((v-.81)*4.36)),g.push(...w.toArray()),[v*(20.1-1.73*Math.abs(p))-1.61*y*y+.31*F(8*y+2.67*p)*v,1.49*F(v*4.47)+1.14*Math.abs(y)+.25*q(y*9)-1.84*v,4.31*y*q(T*v)**.36]},!0);x.setAttribute("color",new le(g,3)),U(h,ko(x,2),e),o>0&&De(h,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const d=_r(t,s,o,a,f,i);function u(l){const p=V((l.heat[0]+l.heat[1])*.5);let h=-27,g=-11,x=-.02;const v=l.step>0?1:l.progress;for(let b=0;b<6;b++){const y=m[b];y.position.set(h,xt[b],g),y.rotation.y=-x,h+=i[b]*F(x),g+=i[b]*q(x),x+=.112+p*.179+b*.013;const w=l.removed.includes(b<3?0:1)?1:V(v*6-b);if(c[b])for(const M of c[b])M(w)}d(p,m)}return u({step:0,progress:0,removed:[],heat:[0,0]}),u}function Br(t,s,o){const e=E(t);e.name="挤过的鲜柠角";const n=X(16777215,.303,0,{vertexColors:!0,side:te}),r=X(16777215,.433,0,{vertexColors:!0,side:te}),a=new H(16773040),c=new H(15903507),f=new H(16243292),m=new H(16566330),i=(x,v)=>{const b=Math.PI*(x-.5),y=17.01*q(b)+.92*(1-v*v)*F(b),w=(15.33+.937*q(b*3.47+.413))*F(b),M=.73*q(b*3)+v*(.147*F(b)+.481*w),z=15.839-.411*x-w*(1-.167*v*v)+.814*(1-F(b));return[y,z,M]},d=x=>{const v=Math.PI*(x-.5);return[17.01*q(v),16.653-.411*x+F(v)*(-.927+.704*q(3.44*v)+.091*q(21*x)),.73*q(v*3)+.46*F(v)]},u=(x,v,b,y)=>{const w=[],M=Z(x,v,(z,k)=>{const[S,C]=b(z,k);return w.push(...C.toArray()),S});return o===2&&(M.userData.motionGrid=[[x,v,!1]]),M.setAttribute("color",new le(w,3)),U(e,M,y)},l=[11,24,48][o];u(l,o?9:5,(x,v)=>{const b=i(x,v*2-1),y=c.clone().multiplyScalar(.821+.264*v+.123*q(x*14.5));return[b,y]},r);for(const x of[-1,1])u(l,o===2?23:o?14:6,(v,b)=>{const y=i(v,x),M=d(v).map((P,A)=>O(P,y[A],b)),z=Math.atan2(M[0]+1,Math.max(.031,16.4-M[1])),k=V(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(P=>Math.abs(P-z)))*30),S=we(1.83*M[0],.81*M[1],1.76*M[2]),C=V((b-.789+.063*S)*14),D=f.clone().lerp(m,.46+.25*S);return D.lerp(a,Math.max(.643*k,C,V((.116-b)*16))),D.lerp(c,V((b-.934)*24)),M[2]+=x*(.294+.117*S-.21*k)*q(b*T)*q(v*T),[M,D.multiplyScalar(.956+.116*S)]},n);if(o){const x=ie(s.seed+1918),v=X(16768370,.246);me(e,v,o===2?97:24,b=>{const y=.162+.683*x(),w=.112+.631*x(),M=b%2?-1:1,z=i(y,M),k=d(y),[S,C,D]=k.map((A,j)=>O(A,z[j],w)),P=.362+.16*x();return[S,C,D+M*.16,P,.51+.472*x(),P*.867,-.38*M,.31*x(),Math.atan2(S,16.44-C)]},4)}e.updateWorldMatrix(!0,!0);const h=-new St().setFromObject(e,!0).min.y*1e3,g=me(t,ae("dew"),9,x=>[x*3-13,0,F(x*6)*7,1.17,2.14,.86],6,6);return x=>{const v=x.step===1?x.progress:0,b=q(v*T);e.position.set(47-43*b,h+b*54,-22+18*b),e.rotation.z=-.37*b,e.rotation.y=.34,e.scale.z=x.step>=2?.681:1-.319*V((v-.168)*2.77)-.15*b,g.visible=v>.23&&v<.84,g.position.y=24+17*V(1-(v-.24)*1.68)}}function Ir(t,s=2){const{body:o,base:e,updates:n,finish:r,rest:a}=$e(t,"柠檬大虎虾",14),c=jr(),f=re(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),m=re(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:te}}),i={value:0},d=Vr(i);t.parentUid||Ar(o,t,s,c,f,m),n.push(Lr(o,t,s,c,f,m,d)),t.parentUid||n.push(Br(e,t,s));const u=[];o.traverse(p=>{p.name==="柠檬虾肉"&&u.push(p.geometry)}),n.push(p=>{i.value=p.step===1?V((p.progress-.261)*1.973):p.step>1?1:0,!p.grilling&&(p.step>0||p.progress>0||p.heat[0]>=1&&p.heat[1]>=1)&&(o.rotation.x=0,o.position.y=a[0])});const l=r();return l.userData.biteEffect=()=>{for(const p of u)p.setDrawRange(0,1/0)},Uo(l,s,p=>p.name==="柠檬虾肉")}function Nr(t){t.updateWorldMatrix(!0,!0);const s=t.matrixWorld.clone().invert(),o=new Fe,e=new Fe,n=new ce,r=[];return t.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const c=a.geometry,f=c.attributes.position;o.multiplyMatrices(s,a.matrixWorld),e.copy(o).invert();const m=new Float32Array(f.count*3),i=a.name==="奶油与焦化芝士";for(let d=0;d<f.count;d++){n.fromBufferAttribute(f,d).applyMatrix4(o).multiplyScalar(1e3);const u=Math.max(0,n.y-1.68),l=Ms(u/24.17),p=i?we(.104*n.x,.122*n.y,.119*n.z):0,h=n.x*(i?.44+.039*l+.078*p:.702+.053*l),g=n.z*(i?.566+.039*l+.084*p:.895+.033*l),x=Math.hypot(h/Ss,g/Cs),v=Math.max(0,x-.584),b=i?.239+.084*l:.361+.046*l,y=v>0?(.584+v/(1+v/b))/x:1,w=h*y,M=g*y,z=x*y,k=ks(w,M),S=i?.687+.056*p-.488*z*z:.658-.454*z*z,C=k+.09+u*S;n.set(w,C,M).multiplyScalar(.001).applyMatrix4(e).toArray(m,3*d)}c.morphAttributes.position=[new kt(m,3)],c.morphTargetsRelative=!1,c.boundingBox=null,c.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const c of r)c.morphTargetInfluences[0]=a}}function Tr(t,s,o,e,n){const r=t.worldToLocal(o.getWorldPosition(new ce)),a=new Do,c=(e+.5)*Math.PI*2/3;t.add(a),a.position.set(r.x,0,r.z),a.rotation.y=c;for(const g of o.children.slice())a.attach(g);o.attach(a);const f=Nr(a),m=new ws(s,Math.min(1,n));zs(m);const i=m.finish();i.name="玉米盅银匙",a.add(i);const d=a.position.clone(),u=a.quaternion.clone(),l=new Et,p=new Xt(0,0,0,"YXZ"),h=Math.atan2(Math.sin(1.08-c),Math.cos(1.08-c));return(g,x,v,b)=>{const y=1-to(b/.206),w=to((b-.057)/.215),M=to((g-.201)/.297);qs(i,[0,14.7*y+21.69*y**2,23.6*y],[-.529*y,0,.137*y]),i.visible=b>.005&&g<.827,f(w),a.position.copy(d),a.position.y+=.00173+.0162*w-.00497*x,p.set(-.362*w*(1-M)-.083*M,h*M,.034*M),a.quaternion.copy(u).multiply(l.setFromEuler(p))}}const{sqrt:Wr,abs:Ur,sign:Yr}=Math,Hr=I/3;function Er(t){const s=Array.from({length:3},()=>({surface:[],inside:[]})),o=[];for(let e=3;e>=0;e--){const n=e===3,r=[],a=ie(t+35411*e+1234),c=[26.54,28.17,30.14,32.33][e];for(let f=0;f<732;f++){const m=a()*I,i=c*Wr(a()),d=i*q(m),u=i*F(m),l=.861+.245*a(),p=2.891*l;let h=!1;for(const w of r)if((d-w.x)**2+(u-w.z)**2<(p+w.dist)**2){h=!0;break}if(h)continue;const g=n?23.29+(a()-.5)*2.834+.32*(1-i/c):6.103+e*5.914+(a()-.5)*1.07,x=(m+.074*q(.337*i+1.93*q(m))+.061*q(g*.41-m)+I)%I,v=Math.min(2,Math.floor(x/Hr)),b=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,y={x:d,y:g,z:u,dist:p,scale:l,pitch:b,yaw:a()*I,spin:(a()-.53)*2.17,tone:a(),r:i,phase:a()*I};r.push(y),n?(s[v].surface.push(y),o.push(y)):s[v].inside.push(y)}}return{out:s,crowns:o}}const Xr=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],Gr=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],Or=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],$r=t=>t*t*(3-2*t),on=(t,s,o)=>$r(V((o-t)/(s-t))),nn=t=>Yr(t)*Ur(t)**.836,Kr=new H(16226567),Zr=new H(16764726),Jr=new H(16772261);function sn(t,s,o,e,n){const r=e===2&&n?15:e?8:5,a=r===15?Xr:r===8?Gr:Or,c=[],f=[],m=[],i=[],d=Q(),u=new Et,l=new Xt,p=new H,h=new H,g=[];for(const b of o){const{x:y,y:w,z:M,scale:z,phase:k,tone:S,yaw:C,pitch:D,spin:P}=b,A=z*(3.576+.184*q(k)),j=z*(4.162+.371*F(k)),_=z*(2.716+.24*q(k*2));u.setFromEuler(l.set(D,C,P,"YXZ"));const W=c.length/3;let L=1/0,Y=0;const B=.217*F(k*.7);g.push([W,u.clone()]);for(let R=0;R<a.length;R++){const[N,G]=a[R],K=on(.22,1,N);for(let J=0;J<r;J++){const ne=J*I/r,oe=nn(F(ne)),fe=nn(q(ne)),Me=G*(1+.037*q(3*ne+k)+.061*fe*N),de=V(1-(1.13*fe-.241*N+.174*B)**2-(N+.391)**2)*Math.max(0,oe),he=1-on(-.915,-.323,N),pe=Me*fe,Pe=N+.089*pe+.047*Me*oe+.067*K*pe*pe+.033*he*Me*q(ne*3+k);d.set((pe+B*N+.067*pe*pe)*A,Pe*j,(oe*Me*(1-.187*de)+.097*N*N+.059*pe*fe)*_),d.applyQuaternion(u),c.push(y+d.x,w+d.y,M+d.z),L=Math.min(L,w+d.y),Y=Math.max(Y,Math.hypot(y+d.x,M+d.z)-(30.51+.25*(w+d.y)));const Ue=V(.073+.704*S+.21*K+.055*pe);if(h.copy(Kr).lerp(Zr,Ue),p.copy(h).lerp(Jr,.603*he+.413*de),p.multiplyScalar(.962+.079*N+.079*pe),f.push(p.r,p.g,p.b),m.push(pe,N,oe*Me,-Math.max(he,de)),R===a.length-1)continue;const Ke=W+R*r+J,Ve=W+R*r+(J+1)%r;i.push(Ke,Ve,Ke+r,Ve,Ve+r,Ke+r)}}if(L<1.686||Y>0){const R=Y*1.026/Math.max(b.r,.01),N=Math.max(0,1.686-L);for(let G=W*3;G<c.length;G+=3)c[G]-=y*R,c[G+1]+=N,c[G+2]-=M*R}}if(!c.length)return;const x=Ge(c,i,null,f),v=x.attributes.normal;for(const[b,y]of g)for(const w of[0,1]){d.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(y);const M=b+w*(a.length-1)*r;for(let z=0;z<r;z++)v.setXYZ(M+z,d.x,d.y,d.z)}x.setAttribute("cob",new le(m,4)),U(t,x,s).name=n?"sweetcorn":"cornHeart"}const Qr=`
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
`,e1=`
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
`,t1=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,o1={kernel:Qr,blanket:e1,foil:t1};function So(t,s){const o=t==="foil",e=X(o?14868186:16777215,o?.296:.415,o?.764:0,{vertexColors:t==="kernel",side:o?te:_o});return t==="blanket"&&(e.polygonOffset=!0,e.polygonOffsetUnits=4),e.customProgramCacheKey=()=>"isle38-gratin-"+t,e.onBeforeCompile=n=>{n.uniforms.pantry={value:Oe()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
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
       ${o1[t]}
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
   `)},e}const{sqrt:Rn,max:po}=Math,Lt=I/3,Ln=t=>t*t*(3-2*t),rt=(t,s,o)=>Ln(V((o-t)/(s-t)));function n1(t,s,o,e){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][o],a=o?[36,44][o-1]:11,c=s.seed%71,f=Z(r,n.length-1,(u,l,p,h)=>{const[g,x]=n[h],v=p===r?0:u*I;if(!g)return[0,x,0];const b=rt(.639,4.17,x)*(1-rt(25.11,26.81,x)),y=rt(24.073,27.13,x),w=v+.038*q(v*3+c)+.019*q(9*v-.6)+.0037*F(v*14+.319*x),M=we(.751*g*q(v),.419*x,.731*g*F(v)),z=F(a*w+.012*x+.18*q(3*v+.17*x)),k=g+b*(.713*z+.118*F(2*a*w)+.365*M)+.114*y*M,S=x+.022*F(4*v+c)+.071*b*M+y*(.119*F(v*6)+.244*M);return[k*q(v),S,k*F(v)]}),m=f.attributes.normal,i=new ce,d=new ce;for(let u=0;u<n.length;u++){const l=(r+1)*u;if(!u||u===n.length-1)for(let p=l;p<=l+r;p++)m.setXYZ(p,0,u?1:-1,0);else{i.fromBufferAttribute(m,l).add(d.fromBufferAttribute(m,l+r)).normalize();for(const p of[l,l+r])m.setXYZ(p,i.x,i.y,i.z)}}f.setAttribute("cob",new kt(new Float32Array(4*m.count),4)),U(t,f,So("foil",e)).name="压褶铝箔盅"}function s1(t,s){const o=ie(t+1732),e=o()*99,n=[];for(const a of s)if(a.r<30.8&&o()<.381){const c=1.617+4.393*o(),f=.429+.864*o();n.push({x:a.x+o()*3-1.5,z:a.z+o()*3-1.5,spread:1/(c*c),burn:f})}function r(a,c){const f=Rn(a*a+c*c),m=we(a*.083,c*.083,e),i=we(.193*a,.193*c,e+19),d=we(.41*a,.41*c,e+11);let u=0,l=0,p=0;for(const x of n){const v=((a-x.x)**2+(c-x.z)**2)*x.spread;if(v>=1.67)continue;const b=(1-v/1.67)**1.518;u=po(u,b),l=po(l,b*x.burn)}for(const x of s){const v=(a-x.x)**2+(c-x.z)**2;v<29.1&&(p=po(p,(1-v/29.1)**2*x.scale))}const h=rt(18.82,36.727,f+6.57*m+3.21*i);return[26.593+2.126*m+1.021*i+.424*d+p*1.358+2.019*u-h*(3.275+1.17*i),V(.941*l+.194*p+.153*i+.088*m),h]}return r}function r1(t,s,o,e,n,r){const a=[9,19,42][e],c=[6,12,28][e],f=[2,5,11][e],m=[],i=[],d=[],u=[],l=[];function p(y,w,M){const z=Lt*(o+y),k=(M-.5)*2.1,S=z+.061*q(w*8.83+1.71*q(z)+.536*k)+.054*q(6.47*M+2*z)+.024*F(z+.71*k+16.16*w),C=w*(28.731+7.54*M+.783*q(4.14*M)+.291*F(7*z+1.714*w+.718*M));let D=C*q(S),P=C*F(S);const[A,j,_]=n(D,P),W=1.718+.249*w;let L=W+(A-W)*M;if(r.length){const Y=D,B=P;for(const R of r){const N=(R+.5)*Lt,G=Y*q(N)+B*F(N),K=Math.abs(Y*F(N)-B*q(N)),J=rt(-10.15,-.171,G*.866-K*.5);if(J<=0)continue;const ne=we(Y*.211,B*.211,M*4.673),oe=J*(1-rt(19,29,C)),fe=(1.62+2.321*ne-4.838*M)*oe;D+=fe*q(N),P+=fe*F(N),L-=J*M*M*(3.027+1.711*ne+.91*F(2.1+.41*C))}}return[D,L,P,j,_]}function h(y,w,M,z,k){const S=m.length/3;l.push([y,w,z]);for(let C=0;C<=w;C++)for(let D=0;D<=y;D++){const[P,A,j,_,W]=M(D/y,C/w);if(m.push(P,A,j),u.push(_,k===1?1:k>=0?rt(.73,.985,C/w):0,W,k===1?0:k===2?-2-31*Lt*D/y:-1),d.push(P*.02,j*.02),D===y||C===w)continue;const L=S+C*(y+1)+D,Y=L+1,B=L+y+1,R=B+1;z?i.push(L,B,Y,Y,B,R):i.push(L,Y,B,Y,R,B)}}h(a,c,(y,w)=>p(y,w,1),!0,1),h(a,f,(y,w)=>p(y,1,w),!1,2),h(a,c,(y,w)=>p(y,w,0),!1,-1);const g=i.length;h(c,f,(y,w)=>p(0,y,w),!1,0),h(c,f,(y,w)=>p(1,y,w),!0,0);const x=Ge(m,i,d);x.setAttribute("cob",new le(u,4)),e===2&&(x.userData.motionGrid=l),x.userData.count=g;const v=x.attributes.normal;for(let y=0;y<=c;y++)for(let w=0;w<=(y?1:a);w++){const M=y*(a+1)+(y?w*a:w),z=m[3*M],k=m[3*M+2],S=n(z-.471,k)[0]-n(z+.471,k)[0],C=n(z,k-.471)[0]-n(z,k+.471)[0],D=Math.hypot(S,.942,C);v.setXYZ(M,S/D,.942/D,C/D)}const b=U(t,x,s);return b.name="奶油与焦化芝士",b}function a1(t,s,o,e){const n=[],r=ie(s.seed+1271*e+231),a=[9,19,31][o];for(let c=0;c<a;c++){const f=Lt*(e+.081+.838*r()),m=3+27.22*Rn(r()),i=I*r(),d=m*q(f),u=m*F(f),l=4.147+r()*4.614,p=r()*2.91-1.47,h=.68+.717*r(),g=26.19+.76*(1-m/31)+.037*c+1.13*r();n.push(Z(o===2?5:4,o?6:4,(x,v)=>{const b=x===0||x===1?0:1-.158*x,y=l*(2*x-1),w=h*b*q(I*v)+p*q(T*x);return[d+y*F(i)-w*q(i),g+.625*b*F(I*v)-1.776*(2*x-1)**2,u+y*q(i)+w*F(i)]},!0))}return ge(t,X(16772530,.483),n)}function c1(t,s,o){const e={value:s.heat[0]};s.parentUid||n1(t,s,o,e);const{out:n,crowns:r}=Er(s.seed),a=s1(s.seed,r),c=So("kernel",e),f=So("blanket",e),m=[],i=[],d=[];for(let u=0;u<3;u++){const l=Ae(t,s,u);if(!l)continue;const{surface:p,inside:h}=n[u];sn(l,c,p,o,!0),o&&sn(l,c,h,o,!1);const g=r1(l,f,u,o,a,s.removed);d[u]=g,i.push(g.geometry),!s.parentUid&&!s.removed.length&&g.geometry.setDrawRange(0,g.geometry.userData.count);const x=s.heat[0]<.862&&a1(l,s,o,u);m.push(v=>{const b=Ln(V((v-.115)*1.461));g.scale.y=.823+.177*b,g.position.y=2.08*(1-g.scale.y),x&&(x.visible=v<.857,x.scale.set(1,1-.149*b,1),x.position.y=-3.78*b)})}return{apply(u){e.value=u.heat[0];for(const l of m)l(e.value)},split(){for(const u of i)u.setDrawRange(0,1/0)},contacts(u){const l=[],[p,h]=d[u].geometry.userData.motionGrid?.[0]||[19,12];for(const g of[-1,1]){const x=(u+g+3)%3;if(!d[x])continue;const v=g>0?p-1:1,b=w=>Math.round(h*w)*(p+1),y=g>0?[.327,.704]:[.244,.491,.821];for(const w of y)l.push({lifted:d[u],index:b(w)+v,stuck:d[x],other:b(w+.038)+p-v})}return l}}}function Bn(t,s=2){const o=E(t),e=[16,39,72][s];ye(o,ae("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],e,0,0,0,8),se(o,ae("rim"),41.08,.53,.41,e,0,0,9),s&&se(o,ae("heavy"),32.81,.7,14.75,e,0,0,9);const n=be(o,ae("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)be(o,$(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return o}function i1(t,s=2){const{root:o,base:e}=tt("芝士玉米盅"),n=c1(e,t,s),r=[n.apply];if(!t.parentUid&&t.removed.length){const a=ie(t.seed+206);me(e,X(16767362,.319),s?32:8,()=>{const c=I*a(),f=26*a();return[q(c)*f,1.674,F(c)*f,.9+a()*2.9,.3,.6+a()*1.83,0,a()*T]},6)}if(!t.step){const a=E(e,0,24.89,-39),c=Bn(a,s);c.position.z=39,r.push(f=>{const m=f.progress;a.rotation.x=-1.52*m,a.position.y=24.89+4.3*m,a.position.z=-39-8*m})}return o.userData.biteEffect=()=>n.split(),s&&!t.parentUid&&(o.userData.supportBite=(a,c)=>{const f=Tr(o,t,a,c,s),m=l1(t,a,c,n.contacts(c)),i=(d,u,l,p=.481)=>{f(d,u,l,p),m?.(d)};return i.lead=.136,i}),s===2&&(o.userData.reviewCut=a=>mt(o,c=>!!c.geometry.attributes.cob,a,()=>({cob:c},f)=>{c.buf[f*4+3]=1})),o.userData.update=(a,c=0)=>{if(+a.id==80)for(const f of r)f(a,c)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function l1(t,s,o,e){if(!e.length||(t.heat?.[0]||0)<.42)return;const n=ie(t.seed+3511*o),r=[],a=X(16771773,.302,0,{side:te,emissive:4930846}),c=6,f=10;for(const{lifted:x,index:v,stuck:b,other:y}of e){const w=b.localToWorld(b.getVertexPosition(y,Q()));w.y-=.0027;const M=.044+n()*.024,z=66e-5+n()*68e-5,k=[];for(let S=0;S<2;S++){const C=U(s,Z(f,c,()=>[0,0,0]),a);C.frustumCulled=!1,C.raycast=()=>{},k.push(C)}r.push({lifted:x,point:v,free:Q(),plate:w,rest:M,width:z,lines:k,phase:n()*T})}const m=Q(),i=Q(),d=Q(),u=Q(),l=Q(),p=Q(),h=Q(1,0,0),g=Q(0,1,0);return x=>{s.updateWorldMatrix(!0,!0);for(const v of r){v.lifted.getVertexPosition(v.point,v.free),s.worldToLocal(v.free.applyMatrix4(v.lifted.matrixWorld));const b=s.worldToLocal(p.copy(v.plate)),y=b.distanceTo(v.free),w=V((y-v.rest)/.031);m.subVectors(b,v.free).normalize(),i.crossVectors(m,Math.abs(m.y)>.93?h:g).normalize(),d.crossVectors(m,i).normalize();for(let M=0;M<2;M++){const z=v.lines[M];if(z.visible=x>.061&&w<.993,!z.visible)continue;const k=z.geometry.attributes.position,S=.41+.16*q(v.phase);for(let C=0;C<=f;C++){const D=C/f,P=(M?1-S:S)*D*(1-w);u.lerpVectors(M?b:v.free,M?v.free:b,P),u.y-=(.0014+.031*y)*q(P*T)+.009*w*D*D,u.z+=.00134*q(v.phase+P*T)*q(P*T);const A=v.width*(.314+.731*(1-D)**2)*Math.sqrt(.017/(.017+y))*(1-w*.93);for(let j=0;j<=c;j++){const _=j*I/c;l.copy(u).addScaledVector(i,A*q(_)).addScaledVector(d,A*F(_)),k.setXYZ(j*(f+1)+C,l.x,l.y,l.z)}}k.needsUpdate=!0,z.geometry.computeVertexNormals()}}}}const{max:f1,abs:ht,sin:st,cos:At}=Math,u1=Kt([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),p1=`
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
`;function m1(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"照烧杏鲍菇",6.13),r=t.seed%461,a=r*.271,c={value:0},f=Jt("eringi",{grate:.616,grain:.117},p1,c),m=new H(15785402),i=new H(7819577),d=new H,u=s===2?54:s===1?18:8;for(let l=0;l<2;l++){let x=function(b,y,w,M){return h.push(b,y,w,ht(M)===3&&ht(.531-b)<.001?1:0),d.copy(m).lerp(i,f1(1-ee(.039,.118,b),ee(.792,1,ht(y))*(1-ee(.269,.329,b)))).toArray()};const p=Ae(o,t,l);if(!p)continue;const h=[],v=$t(p,f,l?.531:0,l?1:.531,(b,y,w)=>{const[M,z,k]=u1(b),S=ht(y),C=ee(.789,1,S),D=ee(.921,1,b),P=1-ee(0,.116,b),A=.81*(1-w*w);let j=k+y*(z+C*A)+.597*st(b*7.7+a)+.511*y*At(b*16.7+.514*a),_=M+(2.48*D-1.73*P)*y-.89*D*y*y+.813*y*st(6.315*b+a);const W=Dt(r,_,j);_+=W*(.061+.25*D)+A*(D-P),j+=W*(.06+.245*C);const L=(1-ee(.275,.322,b))*ee(.091,.271,b),Y=C*L*(.55+.38*st(j*.278+_*.531+a)),B=.549*_+.739*j,R=.663*_-.671*j,N=fe=>ht(fe-Math.floor(fe)-.5),G=Math.min(N((B+.251*st(.157*R+.21))*.0766+.23),N((R+.81*st(.157*B+.751))*.08593+.697)),K=ee(.114,.413,b)*(1-ee(.84,1,S))*(1-ee(.868,1,b))*(1-ee(0,.211,G))*(1-ee(-1,-.51,w)),J=1.13*(1-y*y)*(.83+.19*At(16.7*b+y)),ne=4.97+.344*At(b*7.5+1.9*y+a)+.093*W+J+.049*At(j*2.4+y+_*.066)-K*1.104,oe=-1.81*Y+.269*st(b*12.4+a)+.84*C*st(7.51*b+y)-.878*D-.79*P+w*(ne-1.616*C-1.13*D-1.781*P-.83*L*S**4);return[_,oe,j]},x,u,[6,13,29][s],[2,5,8][s],!0);v.name=l?"象牙色菌柄":"褐色菌盖",yt(v.geometry,h)}return n.push(l=>{c.value=l.step?1:V(l.progress);const p=V((l.heat[0]+l.heat[1])*.5);o.scale.set(1-.054*p,1-.044*p,1-.091*p),o.position.y*=o.scale.y}),Uo(e(),s)}const{max:Bt,min:d1,abs:h1,sqrt:g1}=Math,v1=`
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
`;function In(t,s=2,o=!1){const e=E(t),n=X(16244911,.61,0,{side:te}),r=o?I*.77:I,a=[16,32,48][s];function c(m,i,d=0){const u=m*r+.18,l=F(u),p=q(u);return[i,(7.41+d)*l,(7.41+d)*p+12.4*V(p*2.21,-1,1)]}U(e,Z(a,4,(m,i)=>c(m,i*17.33-8.665)),n);for(const m of[-1,1])U(e,Z(a,1,(i,d)=>c(i,m*6.93+d*.79,.082)),X(12621131,.36,.38,{side:te}));const f=be(e,X(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return f.rotation.z=.03,f.userData.handle="peel",e}function rn(t,s,o){const e=t.attributes.normal,n=new ce,r=new ce;for(let a=1;a<s;a++){const c=o*(s+1)+a;n.fromBufferAttribute(e,a).add(r.fromBufferAttribute(e,c)).normalize();for(const f of[a,c])e.setXYZ(f,n.x,n.y,n.z)}for(let a=0;a<=o;a++){const c=a*(s+1);e.setXYZ(c,-1,0,0),e.setXYZ(c+s,1,0,0)}}function x1(t,s,o,e,n){const r=ie(s.seed+131*o+6237),a=[117.33,124.77,114.14][o],c=o*2.038+r()*1.63,f=4.83+.34*F(c),m=r()*1.66;function i(P){const A=q(T*P);return[a*(P-.5),.47*A*q(4.63*P+c)+.319*A+.26*F(7.2*P+c),A*(1.03*q(6.23*P+c)+.566*F(P*7.6+m))+.49*P*q(c)]}function d(P){const A=1-.183*P+.037*F(P*7.24+c)+.014*q(P*17.6+m),j=V((P-.784)/.216);return f*A*g1(Bt(0,1-j**1.41))}const u=new H(6329912),l=new H(10929988),p=new H(4747299),h=new H(8405330),g=new H,x=new H,v=[],b=[],y=[14,26,49][e],w=[8,14,21][e],M=Z(y,w,(P,A,j)=>{const _=Bt(0,(j-3)/(y-3)),W=j===0||j===y?0:j===1?.72:j===2?.988:1,[L,Y,B]=i(_),R=A*I+.046*q(_*5.41+c),N=W*F(R),G=W*q(R),K=d(_)*(1+.032*F(3*R+c)+.022*q(5*R+4.5*_+m));return v.push(_,N,G,j<3?1:0),g.copy(l).lerp(u,V(.143+.89*_+.15*F(3*R+_*5.67+c))),g.lerp(p,V((_-.377)*1.59)).multiplyScalar(.979+.069*q(2*R+m)),j<2&&g.lerp(l,.34),b.push(...g.toArray()),[L+(j<3?-.292+.22*N+.331*G-.062*W:0),Y+N*K,B+G*K*.952]},!0);rn(M,y,w),M.setAttribute("color",new le(b,3)),e===2&&(M.userData.motionGrid=[[y,w,!0]]),U(t,yt(M,v),n).name="芦笋茎与髓";const z=[];function k(P,A,j,_,W,L){const Y=[],B=[],R=r(),N=r()*.3-.17,G=Z(e===2?7:4,e===2?8:5,(K,J,ne)=>{const oe=P+j*K/a,[fe,Me,de]=i(oe),he=K===0||K===1?0:q(T*K)**.699*(1.124-.397*K),pe=q(I*J),Pe=F(I*J),Ue=d(oe),Ke=Math.min(_,Ue*1.068)*pe*he,Ve=A+N*K+Ke/Bt(.571,Ue),Ze=F(Ve),ot=q(Ve),nt=Ue-.529*(1-K)**1.73-.087+.175*K+he*(.187+W*((L?.493:.198)+.586*Pe)),ct=V(.293+.427*Pe-.294*K+.127*R);x.copy(p).lerp(l,ct*.817);const Qt=V((K-.347)*1.341+.251*pe+.484*(R-.44));return x.lerp(h,Qt*(L?.98:.668)).multiplyScalar(.72+.41*R+.31*h1(pe)),L||x.lerp(u,V(1.36-1.736*K)),Y.push(...x.toArray()),B.push(oe,Ze*1.58,ot*1.58,0),[fe,Me+Ze*nt,de+.954*ot*nt]},!0);rn(G,e===2?7:4,e===2?8:5),G.setAttribute("color",new le(Y,3)),z.push(yt(G,B))}const S=[.112,.332,.534,.663,.737];for(let P=0;P<S.length;P++){const A=S[P]+.017*r();(e||P%2===0)&&k(A,c+2.377*P+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const C=[9,14,19][e];for(let P=0;P<C;P++){const A=P/(C-1),j=.739+.216*A+.009*r(),_=d1((.998-j)*a,11.738-6.286*A+2.379*r());k(j,c+2.314*P+.33*r(),_,3.85-1.173*A+.428*r(),.926+.17*r(),!0)}if(ge(t,n,z).name="苞片与笋尖",e){const P=new bn(1,0);me(t,X(16774867,.397),e===2?21:9,A=>{const j=.092+.678*r(),_=A%2*T+1.889*(r()-.49),[W,L,Y]=i(j),B=d(j)*(1+.032*F(3*_+c)+.022*q(5*_+4.5*j+m))-.061,R=.277+.266*r();return[W,L+F(_)*B,Y+q(_)*B*.955,R*1.317,.887*R,R,_,.554*r(),r()]},4,0,P),P.dispose()}t.updateMatrixWorld(!0);const D=new St().setFromObject(t,!0);return{p:t,i:o,low:-D.min.y,high:D.max.y}}function b1(t,s=2){const{body:o,finish:e,updates:n,rest:r}=$e(t,"海盐芦笋",7.57),a=Jt("asparagus",{grate:1.049,grain:.115,wet:.173},v1),c=[];for(let d=0;d<3;d++){const u=Ae(o,t,d,(d-1)*2.03);u&&c.push(x1(u,t,d,s,a))}const f=!t.step&&In(o,s);function m(d){const u=d.step?1:d.progress,l=V((u-.72)/.28),p=d.face===1;let h=0;for(const{low:x,high:v}of c)h=Bt(h,p?v:x);const g=7.57+(h-7.57)*l;o.position.y=g;for(const{p:x,i:v,low:b,high:y}of c)x.position.y=l*(p?h-y:b-h),x.position.z=(v-1)*(11.549+3.227*l),x.rotation.y=[-.037,.018,.043][v]*l;f&&(f.position.set(-17-59*u,.152+8.13*l,0),f.rotation.z=.39*l,f.scale.z=1+.091*u)}m({step:1,face:0}),n.push(m);const i=e();return r[0]=Math.max(0,...c.map(d=>d.low)),r[1]=Math.max(0,...c.map(d=>d.high)),i.userData.update(t),Uo(i,s)}function y1(t,s=2){const{body:o,updates:e,finish:n}=$e(t,"蜂蜜菠萝圈",6.48),r=re(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:te}}),a=is(t.seed,!0),c=(f,m,i)=>{const d=I*f-T*.75,u=V((m+1)*.5),{eye:l,glow:p,body:h,channel:g,fine:x,long:v,tissue:b}=a(f,u,i),y=40.12+.919*h+.229*b-2.084*l-.516*i*i,w=12.3+.31*h+.137*b+.264*i*i,M=w+(y-w)*u,z=q(d)*M-2.13*(1-u),k=F(d)*M+1.16*(1-u),S=i*(5.81+.27*h+.17*b+.077*v+.047*x+.184*p-.463*g-.776*l)*(1-.147*Math.abs(m)**12);return[z,S,k]};for(let f=0;f<4;f++){const m=Ae(o,t,f);if(!m)continue;const i=.25*f,d=i+.25;$t(m,r,i,d,c,(g,x,v,b)=>{const y=V((x+1)*.5),{eye:w,glow:M,body:z,channel:k,long:S,tissue:C}=a(g,y,v),D=V((x-.76)*3.4),P=new H(16757781).lerp(new H(16774044),V(.692-.617*y+.279*M+.123*C+.163*S+.173*z));return P.lerp(new H(11883018),V(.584*w+.327*D+.201*k)),P.multiplyScalar(.991+.077*C-.171*k-.163*w),P.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const l=X(16229923,.179,0,{transparent:!0,opacity:.177,side:te,depthWrite:!1}),p=U(m,Z(54,11,(g,x)=>{const v=O(i,d,x),b=a(v,.411,1),y=c(v,-.62+g*(1.18+.231*b.body)+.173*b.tissue,1);return y[1]+=.052+.131*q(g*T)*(.813+.326*b.long),y}),l,0,0,0,2),h=p.geometry.index.count;e.push(g=>{const x=V((g.step?1:g.progress)*4-f);p.visible=x>.003,p.geometry.setDrawRange(0,Math.floor(x*h/6)*6)})}return n()}function w1(t,s=2){const{body:o,finish:e,updates:n}=$e(t,"黄油香菇",14.3),r=re(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:te}}),a=re(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:te}}),c=re(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:te}}),f=t.seed%41;for(let m=0;m<2;m++){let p=function(v,b){const y=d+v*T,w=30.4+.93*F(y*6+f)+1.13*q(y*3)+.49*q(y*19),M=-13.53+19.57*b**2.19+.73*q(y*7)*b,z=Math.abs(q(y*3))*b,k=V(1-z*10.6)*V((.77-b)*13),S=new H(6173471).lerp(new H(10775878),b*.62+.23*q(b*43+2*y));return S.lerp(new H(16768931),k),l.push(...S.toArray()),[q(y)*w*b,M+k*1.86,F(y)*w*b]};const i=Ae(o,t,m);if(!i)continue;const d=(m-1)*T,u=[16,36,72][s],l=[],h=Z(u,[8,19,32][s],p);h.setAttribute("color",new le(l,3)),U(i,h,r),U(i,Z(u,9,(v,b)=>{const y=d+v*T,w=30.4+.93*F(y*6+f)+1.13*q(y*3)+.49*q(y*19);return[q(y)*w*b,-2.46+8.55*b**1.47+.73*q(y*7)*b,F(y)*w*b]},!0),a);const g=[],x=[12,34,56][s];for(let v=0;v<x;v++){const b=d+(v+.27)/x*T;g.push(Z(s?8:4,2,(y,w)=>{const M=O(v%3===0?10.31:4.72,28.86+.37*F(b*19),y),z=b+.016*(w-.5)+.021*q(T*y);return[M*q(z),-2.13+8.46*(M/30)**1.41+2.91*q(w*T)*q(T*y)**.56+.47*q(b*7)*y,M*F(z)]},!0))}ge(i,c,g),U(i,je([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,d,T),a);for(const v of[d,d+T]){const b=Z(s?24:9,3,(y,w)=>{const M=y*30.31,z=-12.6+18.67*y**2.16,k=-2.21+8.32*y**1.49;return[M*q(v),O(z,k,w),M*F(v)]});U(i,b,a)}if(m===0){const v=be(i,re(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),b=Ne(i,re(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(y=>{const w=y.step?1:y.progress,M=V(y.heat[0]*1.68);v.visible=w>.01&&M<.99,v.position.y=7.77+26*(1-w)-3.57*M,v.rotation.y=.23+(1-w)*.67,v.scale.set(1-.22*M,1-M,1-.21*M),b.visible=M>.03,b.scale.set(8.3*M,2.04*M,9.75*M)})}}return e()}const{min:Yo,max:Yt,abs:bt}=Math,Le=t=>new H(t),Se=t=>V(t)**2*(3-2*V(t)),mo=new Map;function q1(t){if(mo.has(t))return mo.get(t);const s=We(X(16777215,.668,0,{side:te,vertexColors:!0}));if(mo.set(t,s),!t)return s;const o=Oe();return s.envMapIntensity=.77,s.onBeforeCompile=e=>{e.uniforms.coir={value:o};const n=`varying vec3 nut; varying vec2 strip;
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
    `)},s.customProgramCacheKey=()=>"38f_coconut",s}function Ho(t,s,o,e,n,r,a=0,c=I){const f=[],m=[],i=[],d=[],u=o+1;for(let p=0;p<e.length;p++)for(let h=0;h<=o;h++){const g=a+h/o*c,{r:x,y:v,c:b,dx:y=0,dz:w=0}=r(g,e[p],h,p);if(f.push(x*q(g)+y,v,x*F(g)+w),i.push(b.r,b.g,b.b),m.push(g/I,n),!p||!h)continue;const M=h+u*p;d.push(M-u-1,M-u,M-1,M-1,M-u,M)}const l=Ge(f,d,m,i);if(c===I){const p=l.attributes.normal,h=new ce,g=new ce;for(let x=0;x<e.length;x++){const v=u*x;h.fromBufferAttribute(p,v),g.fromBufferAttribute(p,v+o),h.add(g).normalize(),h.toArray(p.array,v*3),h.toArray(p.array,(v+o)*3)}}return U(t,l,q1(s))}const M1=[[.047,0],[.047,29.82],[.56,33.18],[2.77,36.12],[7.3,40.34],[14.02,44.78],[19.34,47.41],[26.43,49.16],[37.78,49.87],[51.32,50.05],[64.81,49.91],[72.58,49.48],[78.19,49.17],[79.17,49.03],[80.04,48.63],[81.71,47.19],[88.37,42.21],[95.31,36.11],[102.71,29.87],[107.34,25.93],[109.64,23.71],[110.12,22.64],[110.18,21.54],[110.07,19.18],[109.81,18.31],[107.17,18.58,1],[99.92,26.01,1],[90,36.1,1],[74,43.08,1],[33,41.13,1],[17,28.1,1],[16.998,0,1]];function z1(t,s){let o=1;for(let e=0;e<6;e++){const n=e*T/3+.086*q(e*12.27+s)+s,a=(.891+.025*F(e*3.87+s))/Yt(.04,F(t-n));o=Yo(o,a)-.006*Se(1-bt(o-a)*39)}return o}function k1(t,s,o,e,n){const r=M1.filter(([d],u)=>s>0||u%2||[0,12,14,20,22,24,28,30,31].includes(u)),a=Le(16775138),c=Le(14269324),f=Le(10927200),m=Array.from({length:o+1},(d,u)=>z1(u/o*I,e)),i=Ho(t,s,o,r,0,(d,[u,l,p],h)=>{if(p)return{y:u,r:l,c:Le(15057294).multiplyScalar(.657+.313*Se((u-67)/41))};const g=q(d)*l,x=F(d)*l,v=we(g*.054,x*.056,u*.048+e),b=we(g*.179,x*.159,u*.216),y=Se(u/10),w=Se((u-73.9)/7.4)*(1-Se((u-98.3)/11.73)*.951),M=1-m[h],z=1-Se((u-4.6)/16.5),k=.158+.238*v+.117*b+.262*z+.261*w+1.107*M*w,S=Se((.079-M+.031*v+.027*b)*18)*Se((u-75.2)/3.01)*(1-Se((u-78.3)/2.27)),C=a.clone().lerp(c,V(k)).lerp(f,.44*S);C.multiplyScalar(.848+.137*y+.03*v+.06*b);const D=Se((u-70.18)/8.83)*(1-Se((u-87)/19)),P=u+D*(1.671*q(2*d+e)+1.07*F(d+e)+2.26*M)+y*(b*.187+.119*v),A=l*(1-.982*w*M)+(1.11*v+.258*b+.41*F(d+e*2))*Yo(1,l/21)*(.86-.463*D),j=u>=70?xe(n,P)+5.12:0,_=u>=70?Yt(A,j)+.176*Se(1-bt(A-j)*1.21):A;return{y:P,r:_,c:C}});i.name="椰青 · 六面削肩"}const an=[[17,25],[33,38],[74,40],[90,33],[100,22.5],[107.16,14.99],[109.36,12.671],[110.19,13.23],[110.51,15.14],[110.19,17.64],[109.74,18.41],[107.17,18.62],[99.92,26.19],[90,36.19],[74,43.18],[33,41.17],[17,28.16],[17,25]];function cn(t,s,o,e,n,r){const a=Le(16775913),c=Le(16375732);function f(i,[d,u],l,p){const h=we(.096*u*q(i),.096*u*F(i),e+d*.15),g=Se((d-95)/13),x=u+.274*h*g,v=a.clone().lerp(c,.104+.137*h).multiplyScalar(.71+.274*Se((d-27)/76));return{r:x,y:d+.26*h*g,c:v}}const m=Ho(t,s,o,an,1,f,n,r);for(const i of[n,n+r]){const d=Z(1,8,(u,l,p,h)=>{const g=f(i,an[p?h:16-h]);return[g.r*q(i),g.y,g.r*F(i)]});U(m,d,X(16774617,.389,0,{side:te}))}return m}const S1=[[0,21.61],[.51,21.88],[2.58,20.39],[5.23,16.88],[5.94,10.8],[6.18,6.26],[5.93,5.49],[5.28,5.14],[1,5.11],[-1.42,6.43],[-2.41,10.67],[-2.14,12.11],[-.42,14.4],[0,21.61]];function C1(t,s,o){const e=[18,38,69][o],n=s.seed%971*.097;k1(t,o,e,n,s);const r=cn(t,o,Math.ceil(e*.394),n,-.19,2.47);r.name="可刮取的白椰肉",cn(t,o,Math.ceil(e*.606),n,2.28,I-2.47).name="贴壳椰肉";const a=E(t,0,110.27,-20),c=Ho(a,o,e,S1,2,(f,[m,i])=>{const d=we(i*q(f)*.164,i*F(f)*.147,n),u=V(.077+.306*d+.381*Se((i-18.26)/3.7)+.38*(1-Se((i-5.8)/1.6))),l=Le(16774105).lerp(Le(11893816),u);return{y:m+.261*d,r:i+.36*d,c:l}});return c.position.z=20,c.name="环切椰盖",{crescent:r,lid:a}}function D1(t,s,o,e){let n;const r=({uv:p,color:h},g,x)=>{p.buf[g*2+1]=-1;const v=we(x.x*.207,x.y*.124,e*.081),b=V((bt(x.x)-33)*.086+.28*v),y=Le(16576985).lerp(Le(14265975),b);h.buf[3*g]=y.r,h.buf[3*g+1]=y.g,h.buf[3*g+2]=y.b};r.hollow=!0;const a=()=>{};a.hollow=!0;const f=mt(t,p=>{if(p.userData.fx)return!1;for(let h=p;h&&h!==t;h=h.parent)if(!h.visible)return!1;return!0},e,p=>p.parent.name==="液体"?!1:p.name==="椰青 · 六面削肩"||p.name==="环切椰盖"?r:(p.name==="纸吸管"&&(n=p.parent.parent.position.clone()),a)),m=Te(o)*1e3;if(!o.ml||bt(e)>=40)return{...f,level:m};const i=Le(16775908),d=Le(13883054),u=n&&bt(e-n.z)<4.14,l=u?Math.sqrt(4.14**2-(e-n.z)**2):0;for(const p of[-1,1]){const h=[],g=Z(13,42,(x,v)=>{const b=O(17,m,v),y=xe(o,b),w=Math.sqrt(Yt(0,y*y-e*e)),M=u?Yo(w,Yt(0,l+n.x*p)):0,z=p*O(M,w,x),k=V(.529-.268*v+.347*x+.079*q(.13*b+.73*x)),S=i.clone().lerp(d,k);return h.push(S.r,S.g,S.b),[z,b,e+.004]},p<0);g.setAttribute("color",new le(h,3)),U(s,g,X(16777215,.419,0,{vertexColors:!0,side:te})).name="椰水切面"}return{...f,level:m}}const ho=new Map;function go(t,s,o,e){t.save(),t.translate(s,o),t.rotate(-.34),t.fillStyle="#ffd3b3",t.beginPath(),t.arc(0,0,e,0,I),t.fill(),t.fillStyle="#fff1d5",t.beginPath(),t.arc(0,0,e*.94,0,I),t.fill();for(let n=0;n<10;n++){const r=I*n/10;t.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],t.beginPath(),t.moveTo(F(r)*e*.12,q(r)*e*.12),t.arc(0,0,e*.855,r+.04,r+I*.1-.04),t.closePath(),t.fill(),t.strokeStyle="#f7a17e",t.lineWidth=1.2;for(let a=0;a<7;a++){const c=r+.08+a*.062,f=a%3*.15;t.beginPath(),t.moveTo(F(c)*e*(.19+f),q(c)*e*(.19+f)),t.lineTo(F(c)*e*(.8-f*.4),q(c)*e*(.8-f*.4)),t.stroke()}}t.restore()}function vo(t,s,o,e,n){const r=t.createRadialGradient(s-.3*e,o-.4*e,1,s,o,e);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),t.fillStyle=r,t.beginPath(),t.arc(s,o,e,0,I),t.fill(),t.fillStyle="#3f344f",t.beginPath();for(let a=0;a<10;a++){const c=a*I/10+n,f=(a%2?.18:.35)*e;t.lineTo(s+.1*e+f*F(c),o-.38*e+f*q(c))}t.closePath(),t.fill()}function F1(t){const s=document.createElement("canvas"),o=s.width=t===108?512:1536,e=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[t],[a,c,f,m,i,d]=r,u=ie(537);n.fillStyle=a,n.fillRect(0,0,o,e);const l=o/2;if(t===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(o,510),n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill();for(let p=0;p<11;p++){const h=p*160-65;n.fillStyle=p%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,e),n.lineTo(h+64,428+p%3*50),n.lineTo(h+160,e),n.closePath(),n.fill()}go(n,l,450,121),go(n,l-318,297,74),go(n,l+340,495,90),n.strokeStyle="#ffdbb0";for(let p=0;p<52;p++){const h=u()*o,g=90+u()*580;Math.abs(h-l)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,g,2+u()**2*8,0,I),n.stroke())}}else if(t===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let p=0;p<=o;p+=8)n.lineTo(p,432+38*q(p*.014));n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill(),vo(n,l-62,459,79,.43),vo(n,l+54,411,70,.91),vo(n,l+40,501,74,1.17)}else if(t===100)for(let p=0;p<9;p++)n.save(),n.translate(l,454),n.rotate(p*I/9+.21),n.fillStyle=p%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let p=0;p<16;p++){n.beginPath();for(let h=0;h<=o;h+=4)n.lineTo(h,352+p*13+22*q(h*.011+p*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=c,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",l,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(m,l,200),n.font="bold 23px sans-serif",n.fillText(i,l,251),n.fillStyle=f,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",l,655),n.font="21px serif",n.fillText(d+" mL",l,703),t!==108){n.textAlign="left",n.fillStyle=c,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=c;for(let p=160;p<360;p+=17)n.fillRect(60,p,128+104*u(),2.6);for(let p=65;p<280;p+=5+5*u())n.fillRect(p,474,1.5+u()*3.6,92)}return s}function Eo(t,s=.39,o=0){if(!ho.has(t)){const e={100:14135431,101:15893877,107:15391727,108:6833202}[t];let n;typeof document<"u"&&(n=We(new ts(F1(t))),n.colorSpace=os,n.anisotropy=4),ho.set(t,We(X(n?16777215:e,s,o,n?{map:n}:{})))}return ho.get(t)}function Nn(t,s,o,e,n,r,a=I){const c=je([[o,n],[e,n]],r,-a*.5,a);return U(t,c,Eo(s,.48))}function Tn(t,s,o,e=2){const n=[16,34,62][e],r=X(14867406,.26,.74,{side:te}),a=E(t,0,s,0),c=be(a,r,12.2,.37,10.4,o+4,.2,0,.18);c.userData.handle="peel";const f=e===2?12:5,m=U(a,Z(n,f,()=>[0,0,0],!0),r);m.userData.handle="peel";const i=m.geometry.getAttribute("position"),d=E(a);me(d,$(15785938,.27),e?11:5,l=>[F(l*2.12)*5,-.76,q(l*2.19)*3,1.2,.51,.97],6);let u=-1;return(l,p=!0)=>{if(c.visible=p,l===u)return;u=l;const h=o-l*o*2;for(let g=0;g<=n;g++){const x=(g/n-.5)*T,v=o*q(x),b=Math.max(0,v-h),y=Math.min(T*.91,b/4.1),w=Math.max(0,b-T*.91*4.1),M=Math.min(h,v)+4.1*q(y)-w*.79,z=4.1*(1-F(y))+w*.63;for(let k=0;k<=f;k++){const S=F(x)*o*(k/f*2-1);i.setXYZ(k*(n+1)+g,M,z+.12*F(1.91*S+.77*v),S)}g===n&&(c.position.set(M+5.12*F(y),z+5.12*q(y),0),c.rotation.z=y,d.position.set(M-o*.76,z*.62,0),d.rotation.z=.79*y,d.visible=l>.38)}i.needsUpdate=!0,m.geometry.computeVertexNormals(),m.geometry.computeBoundingSphere()}}function Wn(t,s=2){const o=E(t),e=[14,35,72][s],n=X(11641034,.35,0,{side:te});if(ye(o,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],e),s){const r=[],a=s===2?62:32;for(let c=0;c<a;c++){const f=I*c/a;r.push(new Po(.78,10,.51).translate(0,7.11,21.95).rotateY(f))}ge(o,$(12760538,.37),r),se(o,$(13747935,.33),17.74,.28,15.47,e),se(o,$(16776438,.4),7.04,.56,15.58,e),be(o,16777198,7.92,.27,.78,0,15.61,0,.09)}return o.userData.handle="cap",o}function P1(t,s,o){Wo(t,s,o);const e=[18,36,61][o],n=X(16315886,.41,0,{transparent:!0,opacity:.76,side:te});ye(t,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],e,0,0,0,11),Nn(t,107,22.45,80.16,31.06,e),se(t,$(12629458,.39),21.16,1.59,113.51,e),se(t,$(15921133,.4),20.54,1.06,111.18,e);const r=E(t);if(o>0){const l=[];for(let h=0;h<=54;h++){const g=I*h/18;l.push([20.15*q(g),117.76+h*.157,20.15*F(g)])}De(t,$(15261144,.41),l,.64,54,5);const p=ie(s.seed+1537);me(r,re(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=p()*I,g=p()*20+6;return[q(h)*g,11.63+p()*6.57,F(h)*g,1+p()*2.45,1.61,1.9]},6,0)}const a=E(t),c=re(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:te}});function f(l,p){return U(a,Z(o===2?48:18,8,(h,g)=>{const x=l+h*p,v=.72*q(17*x)+.69*F(25*x)+2.58*Math.max(0,q(8*x))**6,b=91.71+2.23*F(x*3.25)+1.64*V(v),y=O(78.11-v,b,g),w=xe(s,y)-.31-.19*q(23*x+g*7);return[w*q(x),y,w*F(x)]}),c,0,0,0,6)}f(.77,I-1.54);const m=f(-.77,1.54),i=Ft(t,s,o,()=>31,13.09,86,62);let d,u;return s.step===0&&(d=Wn(t,o)),s.step<2&&(u=Tn(t,130.52,19.53,o)),l=>{if(d){const p=l.step>0?1:l.progress;d.position.y=115.87+11.78*p+24.71*V((p-.73)*3.71),d.rotation.y=p*I*2.76,d.rotation.z=.42*V((p-.78)*4.54),d.visible=p<.999}i&&(i.visible=l.ml>0),a.visible=l.ml<198||l.removed?.includes(0),m.visible=!l.finishStep,r.visible=(l.finishStep||0)<2,r.position.y=l.ml<=.005?-3.69:0,u&&u(l.step===1?l.progress:0,l.step===1||l.progress>.76)}}function V1(t,s,o=2){Wo(t,s,o);const e=[15,34,61][o],n=$(12040372,.18,.86);Nn(t,100,22.17,101.71,31.59,e);const r=[];for(const u of[-1,1])r.push(Re([[12.93*u,166.68,-.2],[14.43*u,170.3,-4.8],[13.4*u,178.36,-12.8],[11.7*u,185,-14.4]],.94,14,5));if(ge(t,n,r),se(t,n,13.49,.98,168.42,e),se(t,ae("rim"),13.82,1.76,183.87,e,0,0,12),se(t,ae("heavy"),13.96,1.39,158.7,e,0,0,12),o){const u=[];for(let l=0;l<31;l++){const p=l*I/31;u.push(Re([[31.4*q(p),106.33,31.4*F(p)],[31.61*q(p),116.4,31.61*F(p)],[29.2*q(p),128.1,29.2*F(p)]],.92,9,4))}ge(t,ae("heavy"),u,12),Ft(t,s,o,l=>xe(s,l)+1.88,9.42,148,98)}const a=E(t,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",De(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,o?31:15,6);const f=E(t,0,184.4,-14.4),m=[];for(const u of[-1,1])m.push(He(t,n,.95,1,11.7*u,184.21,-14.4,8));const i=E(f,0,3.94,14.4);i.userData.handle="cork";for(const u of[-1,1])De(i,n,[[11.7*u,-3.4,-14.4],[13.56*u,7.61,-8.14],[13.37*u,7.69,1.11]],.96,7,5);const d=re(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return ye(i,d,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],e),se(i,$(11874080,.42),12.82,1.82,2.81,e),He(i,n,1.02,30,0,7.52,1.11,8).rotation.z=T/2,He(i,$(9254976,.36),8.3,.23,0,10.63,0,e),o&&se(i,$(15582346,.32,.16),5.82,.37,10.9,e),u=>{const l=V(u.step+u.progress),p=V(u.step-1+u.progress);a.rotation.x=-l*1.27;const h=V(p/.25)*(1-V((p-.39)/.54));f.position.y=184.4+l*.96+10.26*h,f.rotation.x=-2.79*V((p-.23)*1.39);for(const g of m)g.position.y=(184.4+f.position.y)*.5,g.scale.y=f.position.y-184.4+1.18}}function Un(t,s,o){const e=s===108,n=E(t);n.userData.handle="straw";const r=$(e?16182234:16773839,.51),a=e?o?14:8:[10,18,28][o],c=E(n),f=e?2.52:4.14,m=e?82.1:136.8,i=[[0,f],[m,f],[m+.26,f-.44],[m-.07,f-.56],[m-4.6,f-.56]];e||i.push([0,f-.56],[0,f]),ye(c,r,i,a).name="纸吸管";const d=E(n,0,e?11.4:m-1.25,0),u=e?77.5:26.75,l=e?1.99:4.19,p=[[0,l],[u,l],[u+.23,l-.46],[u,l-.57],[u-5.3,l-.57]];if(e||p.push([0,l-.57],[0,l]),ye(d,r,p,a),He(d,$(6634533,.71),l-.58,.21,0,u-4.7,0,10),o){const x=[];for(let v=0;v<8;v++)x.push(new Fo(l+.08,.22,4,e?a:Math.min(a,18)).rotateX(-T/2).translate(0,u-18+v*.91,0));ge(d,$(14733494,.42),x)}const h=E(n),g=e?ae("heavy"):X(14998203,.56);be(h,g,e?9.26:13.7,e?94.64:162.6,e?5.7:8.51,0,e?43.2:80.4,0,1.6,13);for(const x of[-1,e?88.45:159.12])be(h,16378321,e?9.45:14.86,3.58,1.81,0,x,0,.42);return{origin:n,inner:d,sleeve:h}}function j1(t,s,o=2){const e=[12,24,48][o],{lid:n,crescent:r}=C1(t,s,o);let a;if(s.step===0){a=E(n,0,6.44,20),a.userData.handle="tab",He(a,$(14136945,.35),6.04,5.82,0,-2.42,0,e);const i=se(a,$(7511878,.33),6.08,.99,1.02,e,4.77);i.rotation.z=.21}const c=Un(t,102,o),{origin:f,sleeve:m}=c;return i=>{const d=i.step+i.progress,u=i.lidLift??(i.finishStep?1:0);r.visible=(i.finishStep||0)<2,a&&(a.position.y=6.44+28*V(d),a.rotation.z=.93*V(d)),n.rotation.x=-1.87*V((u-.39)*1.68),m.visible=d<2;const l=V((d-1.71)/.29),p=ns.smoothstep(d,1,1.71),h=V(d-2),g=V((u-.44)*3.4),x=111*V(u/.42)-127.537*V((u-.76)/.24),v=1-l*l*(3-2*l),b=56.65*v+69.49*g,y=O(1.02061,.878,g),w=3.08+174.92*p-160.61*h+x;f.position.set(q(y)*b,w,F(y)*b),f.rotation.set(-.197*g,y,0,"YXZ"),m.position.set(0,3.08+2.4*(1-v)-w,56.65*(1-v)),m.rotation.x=.31*(1-v),m.scale.z=1-.74*(1-v)}}function A1(t,s,o=2){const e=E(t),n=re(14730143,{rough:.58,grain:.29,dots:.1}),r=re(6832945,{rough:.55,grain:.31,scale:1.32}),c=[U(e,new Po(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const g=U(e,new yn(62.17,101.01,8,14),Eo(108,.58),0,51.97,h*21.36);h<0&&(g.rotation.y=T),c.push(g);const x=U(e,Z(1,1,(v,b)=>[(v-.5)*63.7,102.41+16.89*b,h*(1-b)*21.29]),h===1?n:r);x.material.side=te,U(e,Z(3,2,(v,b)=>[h*(31.87-8.23*q(v*T)*q(b*T)),102.39+b*16.87,(v-.5)*42.59*(1-b)]),n),De(e,$(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}be(e,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)be(e,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const f=E(e,-11.88,111.13,10.56);f.rotation.x=.683,se(f,$(8475443,.3),4.12,.63,.21,18);const m=He(f,X(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:i,sleeve:d,inner:u}=Un(e,108,o),l=c.map(h=>h.geometry.attributes.position.clone());let p=-1;return h=>{const g=h.step+h.progress,x=V(g),v=V(g-1),b=V(g-2),y=h.crushed?V(+h.crushed):0;if(d.visible=g<1,d.position.set(8.6*x,-35*x,0),d.rotation.z=x*.23,u.position.y=11.02+64.76*v,i.position.set(O(25.51,-11.88,x),5.71+119.27*x-118.96*b,O(24.3,10.56,x)),i.rotation.z=.01+.41*q(T*x),m.rotation.x=.41*b,y!==p){p=y;for(let w=0;w<c.length;w++){const M=c[w].geometry.attributes.position,z=l[w];for(let k=0;k<z.count;k++){const S=z.getX(k),C=z.getY(k),D=z.getZ(k),P=V(1-Math.abs(C)*.0194),A=P*P*(3-2*P),j=1-.33*A*y,_=(1.12*q(C*.28)+.91*q(2.27*C+S*.13))*A*y;M.setXYZ(k,S*(1+.092*A*y),C+_,w?(j-1)*21.16+_:D*j+Math.sign(D)*_)}M.needsUpdate=!0,c[w].geometry.computeVertexNormals()}}e.scale.set(1+.06*y,1-.23*y,1-.86*y)}}function _1(t,s){const{root:o,base:e}=tt("饮品拆封残件"),n=$(12030032,.29,.48);if(t===100)se(e,n,13.73,.86,.88,21),be(e,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(t===102&&s===0)He(e,13874036,6.14,5.72,0,2.97,0,19),se(e,7511878,6.08,.95,6.51,18,4.77);else if(t===107&&s===0)Wn(e,2);else if(t===107)Tn(e,1.81,18,2)(.71);else if(t===108||t===102){const r=t===108?91:151;be(e,t===108?ae("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])be(e,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return o}const xo=new Map;function R1(t){return xo.has(t)||xo.set(t,We(X(16777215,t?.28:.39,t?.71:0,{side:te,vertexColors:!0}))),xo.get(t)}function L1(t,s,o,e){if(s.length<2)return;const n=new Fe().copy(t.matrixWorld).invert(),r=new Fe,a=new Ao,c=[],f=[],m=[],i=[],d=new ce,u=new H;for(const h of s){const g=h.geometry,x=g.attributes,v=c.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let b=0;b<x.position.count;b++)d.fromBufferAttribute(x.position,b).applyMatrix4(r),c.push(d.x,d.y,d.z),d.fromBufferAttribute(x.normal,b).applyNormalMatrix(a),f.push(d.x,d.y,d.z),o.vertexColors&&(x.color?u.fromBufferAttribute(x.color,b):u.set(16777215),u.multiply(h.material.color),m.push(u.r,u.g,u.b));if(g.index)for(const b of g.index.array)i.push(b+v);else for(let b=0;b<x.position.count;b++)i.push(v+b);h.removeFromParent()}const l=new wt;l.setAttribute("position",new le(c,3)),l.setAttribute("normal",new le(f,3)),m.length&&l.setAttribute("color",new le(m,3)),l.setIndex(i);const p=U(t,l,o);e!=null&&(p.userData.part=e)}function B1(t,s,o){if(!s.owner?.startsWith("stock:")||o>1||o===1&&+s.id!=79||+s.id==73||+s.id==104)return t;const e=t.children[0],n=new Map;t.updateWorldMatrix(!0,!0);function r(a,c){if(a.visible){if(c=a.userData.part??c,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const f=R1(a.material.metalness>.52),m=f.id+":"+c;n.has(m)||n.set(m,{part:c,m:f,list:[]}),n.get(m).list.push(a)}for(const f of a.children)r(f,c)}}r(e);for(const{list:a,m:c,part:f}of n.values())L1(e,a,c,f);return delete t.userData.setProgress,delete t.userData.update,t}const Co={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function I1(t){const s=t.dipRemoved??t.removed,o=Co[t.id].filter((c,f)=>!s.includes(f)),e=Math.min(...o.map(c=>c[0])),n=Math.max(...o.map(c=>c[1])),r=V((n-e)*.296,7.51,28.22),a=t.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-e)-r}}function ln(t,s,o=!1){const e=X(16777215,o?.28:.13,.018,{vertexColors:!0,side:te,envMapIntensity:1.42,transparent:!o,opacity:o?1:t===1?.46:.61});return o||(e.depthWrite=!0),e.customProgramCacheKey=()=>"isle38-glaze-"+(o?"piece":"coating"),e.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),o||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},e}const gt=()=>({p:new ce,n:new ce,d:0});function _t(t,s,o){const e=t.d/(t.d-s.d);return o.p.lerpVectors(t.p,s.p,e),o.n.lerpVectors(t.n,s.n,e).normalize(),o.d=0,o}function N1(t,s,o,e,n,r,a,c){const f=[],m=[],i=[],d=[],u=ie(e.seed+o*8843),l=e.sauce===1,p=new H(l?14387752:5379334),h=new H(l?16763990:11749910),g=new H,x=new Fe().copy(t.matrixWorld).invert(),v=new Fe,b=new Ao,y=gt(),w=gt(),M=gt(),z=gt(),k=gt(),S=new ce,C=new ce,D=new ce,P=e.seed%67*.24;function A(B){const{p:R,n:N,d:G}=B,K=V(G*.162),J=.05+K*(.15+.043*F(.51*R.z+.29*R.y));f.push(R.x+N.x*J,R.y+N.y*J,R.z+N.z*J),m.push(N.x,N.y,N.z),g.copy(p).lerp(h,.56-.39*K+.12*q(.51*R.z+.33*R.x)).multiplyScalar(.79+u()*.35),i.push(g.r,g.g,g.b)}function j(B,R,N){if(B.n.y+R.n.y+N.n.y<-.93||(A(B),A(R),A(N),n===0||B.n.y+R.n.y+N.n.y<1.29))return;const G=.5*D.crossVectors(S.subVectors(R.p,B.p),C.subVectors(N.p,B.p)).length(),K=Math.floor(G*(l?.066:.019)*(n===2?1:.44)+u());for(let J=0;J<K;J++){const ne=Math.sqrt(u()),oe=u(),fe=(1-ne)*B.p.x+ne*(1-oe)*R.p.x+ne*oe*N.p.x,Me=(1-ne)*B.p.y+ne*(1-oe)*R.p.y+ne*oe*N.p.y,de=(1-ne)*B.p.z+ne*(1-oe)*R.p.z+ne*oe*N.p.z;d.push([fe,Me+.32,de])}}function _(B,R,N){j(B,_t(B,R,z),_t(B,N,k))}function W(B,R,N){const G=_t(R,N,z),K=_t(B,N,k);j(B,R,G),j(B,G,K)}if(s.traverseVisible(B=>{if(!B.isMesh||B.isInstancedMesh||B.material.transparent||B.material.metalness>.68)return;const R=B.geometry,N=R.attributes.position,G=R.attributes.normal,K=R.index?.array;if(!G)return;v.multiplyMatrices(x,B.matrixWorld),b.getNormalMatrix(v);function J(oe,fe){const Me=K?K[fe]:fe,de=oe.p.fromBufferAttribute(N,Me).applyMatrix4(v);oe.d=c*de.x-a+.22*(de.y-10)+1.65*q(.49*de.z+P)+1.47*F(.144*de.y+.31*de.z)+.52*q(.81*de.z+.54*de.y),oe.n.fromBufferAttribute(G,Me).applyNormalMatrix(b)}const ne=Math.min(K?.length||N.count,R.drawRange.count);for(let oe=0;oe<ne;oe+=3)switch(J(y,oe),J(w,oe+1),J(M,oe+2),(y.d>0?1:0)+(w.d>0?2:0)+(M.d>0?4:0)){case 1:_(y,w,M);break;case 2:_(w,M,y);break;case 4:_(M,y,w);break;case 3:W(y,w,M);break;case 5:W(M,y,w);break;case 6:W(w,M,y);break;case 7:j(y,w,M);break}}),!f.length)return;const L=E(t);L.name=l?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const Y=new wt;if(Y.setAttribute("position",new le(f,3)),Y.setAttribute("normal",new le(m,3)),Y.setAttribute("color",new le(i,3)),U(L,Y,ln(e.sauce,r),0,0,0,3),d.length){const B=l?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];me(L,ln(e.sauce,r,!0),d.length,R=>{const N=(l?.68:.46)*(.66+u());return[...d[R],N,N*.78,N*(1.12+u()),.36*u(),T*u(),.55*u(),B[R%B.length]]},n===2?6:5,4)}L.matrix.multiplyMatrices(new Fe().copy(s.matrixWorld).invert(),t.matrixWorld),L.matrixAutoUpdate=!1,s.add(L)}function T1(t,s,o){if(!s.sauce||!Co[s.id]||s.removed.length>=Co[s.id].length)return t;const e=t.children[0],{edge:n,side:r}=I1(s),a={value:0};t.updateWorldMatrix(!0,!0);const c=[];e.traverseVisible(f=>{f.userData.part!=null&&c.push(f)});for(const f of c)N1(e,f,f.userData.part,s,o,a,n,r);if(+s.id==73){const f=t.userData.update,m=t.userData.lift;t.userData.lift=i=>{m?.(i),a.value=i*10.65*(.0177/.95)**2},t.userData.update=(i,d)=>{f(i,d),a.value=(+i.held||0)*10.65*(.0177/.95)**2},t.userData.update(s,0)}return t}const It={x:-26,z:-6.2,r:2.73},Yn=t=>11.33+124.34*t;function W1(t){const{x:s,z:o}=It,e=E(t,s,0,o);e.name="伸缩吸管",e.userData.handle="sipper";const n=X(12796464,.318,.046),r=X(16770228,.351),a=X(7090209,.475),c=X(14076595,.254,.702),f=E(e),m=ye(f,c,[[0,1.62],[0,2.13],[1,2.13],[1,1.59],[0,1.62]],24);m.name="吸管内芯",ye(f,n,[[.01,1.69],[.04,2.1],[.24,2.42],[4.4,2.36],[4.6,2.19],[4.63,1.94]],22),se(f,r,2.37,.14,3.29,24),De(e,r,[[0,137,0],[0,146,0],[-1,150,.15],[-4,153,.84],[-9,156,1.41],[-18,161,3.33],[-28,166,5.7]],2.71,22,19);const d=E(e,-28,166,5.7);d.quaternion.setFromUnitVectors(Q(0,1,0),Q(-10,5,2.37).normalize()),ye(d,n,[[-12.9,2.52],[-12.7,2.78],[.21,2.78],[.43,2.58],[.45,2.1],[-5,2.1]],24),He(d,a,2.19,.24,0,-.98,0,20),se(d,r,2.76,.17,-8.82,24),se(d,r,2.76,.15,-9.75,24),ye(e,n,[[133,2.18],[133.24,2.7],[134.33,2.78],[147,2.79],[148,2.3]],24),se(e,c,2.73,.27,136.74,24);const u=X(0,1);return u.visible=!1,U(e,new ss(7.6,36,3,8),u,-13,154,2.34).quaternion.copy(d.quaternion),{root:e,pose(p){f.position.y=p,m.scale.y=Math.max(1,137-p)}}}function U1(t){let s;return o=>{const e=o.sipper!=null;e&&!s&&(s=W1(t)),s&&(s.root.visible=e,e&&s.pose(Yn(o.sipper)))}}function bo(t,s,o,e,n,r,a,c,f=.19){const m=new as(o,{depth:e,bevelEnabled:c>0,bevelThickness:f,bevelSize:f,bevelSegments:1,curveSegments:c===2?24:10});return m.rotateX(-T/2),U(t,m,s,n,r,a)}function yo(t,s,o,e){const n=new rs;return n.absellipse(t,s,o,e,0,I,!0),n}function Y1(t,s){const o=$(13224905,.23,.81),e=$(6842723,.29,.64),n=$(9145480,.31,.74),r=[20,36,72][s];ye(t,o,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),se(t,e,24.68,.52,118.77,r);const a=new eo;a.absarc(0,0,22.67,0,I,!1),a.holes.push(yo(-13.2,0,7.77,9.68)),bo(t,o,a,.43,0,119.05,0,s);const c=E(t,-5.66,119.52,0);c.name="压舌";const f=new eo;f.absellipse(-7.6,0,7.13,9.07,0,I,!1),bo(c,n,f,.33,0,-.47,0,s,.16),Ne(c,o,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const m=Ne(t,X(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),i=me(t,X(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,p=>{const h=I*p/17,g=p%2?6.17:5.8;return[-13.23+F(h)*g,118.94+.98*q(h),q(h)*g*1.16,.72,.68,.75]},5,11);se(t,e,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const u=E(t,-.71,120.96,0);u.name="拉环",u.userData.handle="tab";const l=new eo;if(l.moveTo(-7.25,-3.14),l.quadraticCurveTo(-8,-.04,-7.25,3.14),l.quadraticCurveTo(-4.3,6.2,.68,5.91),l.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),l.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),l.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),l.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),l.holes.push(yo(11.77,0,5.05,4.74)),l.holes.push(yo(0,0,3.29,3.72)),bo(u,o,l,.73,0,-.34,0,s,.27),He(t,e,2.12,1.71,-.71,120.56,0,12),Ne(t,o,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){se(u,n,5.77,.44,.49,r,11.77),se(u,o,5.33,.35,.68,r,11.77);for(const p of[1,-1])De(t,n,[[1.3,119.87,9.66*p],[8.8,119.88,12.21*p],[14.38,119.86,9.42*p]],.43,11,4)}return p=>{const h=p.step>0?1:V(p.progress||0);m.visible=h>.23,i.visible=h>.49&&p.ml>282,c.rotation.z=V((h-.18)/.58)*1.18,u.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function H1(t,s,o){const e=[19,36,72][o],n=$(13224905,.24,.84),r=E(t);ye(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],e);const a=o===2?18:o?8:2,c=Array.from({length:a+1},(x,v)=>[13+90*v/a,31.19]),f=je([[9.28,31.03],...c,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],e,-T),m=f.getAttribute("position"),i=f.getAttribute("uv");for(let x=0;x<m.count;x++)i.setY(x,(m.getY(x)-9.3)/108.48);U(r,f,Eo(101,.29,.32));const d=je([[117.95,26.24],[111.5,27.87],[105,30.21],...c.map(([x])=>[x,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],e,-T);U(r,d,$(6381145,.38,.69));const u=Y1(r,o),l=[f,d],p=l.map(x=>x.attributes.position.clone());let h=0;const g=Ft(r,s,o,()=>31.2,16,102,104);return x=>{u(x),g&&(g.visible=!x.crushed);const v=x.crushed?V(+x.crushed):0;if(v!==h){for(let b=0;b<l.length;b++){const y=l[b],w=y.attributes.position,M=p[b];for(let z=0;z<M.count;z++){const k=M.getX(z),S=M.getY(z),C=M.getZ(z),D=Math.atan2(C,k),P=V((S-13)/90),A=Math.sqrt(Math.max(0,q(T*P)))*v,j=q(10*T*P+.86*q(3*D))*.15,_=1+A*(j-.12+.242*F(3*D+P*T)+.097*q(9*D+.42*P));w.setXYZ(z,k*_+3.5*A,S+A*(5.1*q(6*D+3*P)+2.9*F(2*D+6*P)),C*_-2.84*A)}w.needsUpdate=!0,y.computeVertexNormals(),y.computeBoundingSphere()}h=v}r.scale.set(1+.08*v,1-.74*v,1+.06*v)}}const fn=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,E1=`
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
`,X1=`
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
`;function G1(t){const s=X(15072252,.089,.02,{transparent:!0}),o=new ve,e=new ve,n=new ce(.501,.482,.486).multiplyScalar(t);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:o},r.uniforms.uBath={value:e},r.uniforms.uIceNoise={value:Oe()},r.uniforms.uIceSize={value:n},r.vertexShader=fn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=fn+r.fragmentShader.replace("void main() {",E1+`
void main() {`).replace("#include <opaque_fragment>",X1)},{material:s,plane:o,tint:e,side:t}}function O1(){const t=X(14081112,.211,0,{side:te,envMapIntensity:1.17});return t.customProgramCacheKey=()=>"isle38-lime-cells",t.onBeforeCompile=s=>{s.uniforms.uPulpField={value:Oe()},s.vertexShader=`varying vec3 vPulp;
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
      `)},t}function $1(t,s,o=2){const e=E(t);e.name="青柠薄轮";const n=ie(s.seed+491),r=[16,32,56][o],a=je([[-2.7,20.75],[-2.64,22.1],[-1.77,22.73],[.36,22.82],[1.85,22.65],[2.72,22.03],[2.77,20.76]],r);Gt(a,(f,m,i)=>{const d=Math.atan2(f,i),u=1+.008*q(9*d)+.006*F(18*d+m*.76);return[f*u,m+.081*q(7*d+m),i*u]}),U(e,a,re(9084966,{grain:.72,wet:.66,dots:.54,rough:.27,scale:1.91})),He(e,$(15726252,.38),21.21,5.52,0,0,0,r);const c=[];for(let f=0;f<2;f++){const m=f===0?1:-1;for(let i=0;i<9;i++){const d=i*I/9+.018,u=I/9-.043;c.push(Z(o===2?7:3,o===2?6:3,(l,p)=>{const h=d+l*u,g=2.1+(17.8+.8*q(h*6)+.48*F(h*19))*p,x=.12+.62*q(l*T)*q(p*T);return[q(h)*g,(2.72+x)*m,F(h)*g]},f===0))}}if(ge(e,O1(),c),o===2){const f=[];for(let m=0;m<9;m++){const i=m*I/9;f.push(Re([[1.17*q(i),3.21,1.17*F(i)],[8.44*q(i+.022),3.16,8.44*F(i+.022)],[13.75*q(i-.017),3.27,13.75*F(i-.017)],[20.93*q(i+.016),2.85,20.93*F(i+.016)]],.195,8,4))}ge(e,$(15789723,.27),f)}if(o>0){const f=o===2?152:42;me(e,X(16777215,.245,0,{vertexColors:!0}),f,m=>{const i=m%9,d=I*(i+.1+n()*.8)/9,u=4.2+n()*14,l=[16120218,15265125,16772721,13160772,16446613][m%5],p=m%4===0?-1:1;return[u*q(d),p*(3.09+.27*n()),u*F(d),.19+n()*.21,.25,.84+n()*1.14,0,d,0,l]},5),me(e,$(16774863,.37),4,m=>{const i=I*(m*2.31+.5)/9;return[q(i)*6.3,3.36,F(i)*6.3,.67,.29,1.55,0,i]},7),me(e,$(11650867,.41),o===2?78:28,m=>{const i=I*n(),d=22.71*(1+.008*q(9*i));return[d*q(i),n()*3.8-1.92,d*F(i),.23,.24,.22]},5)}return s.id===98&&e.traverse(f=>{f.isMesh&&(f.material.userData.shared&&(f.material=f.material.clone(),delete f.material.userData.shared),f.material.transparent=!0,f.material.forceSinglePass=!0,f.material.depthWrite=!0,f.renderOrder=3.28)}),e}function K1(t,s,o){const e=E(t);e.name="冰块";const n=ie(s),r=23.2+1.3*n(),a=new gn(r,r*.96,r*.97,o===2?2:1,2.24);Gt(a,(f,m,i)=>{const d=Math.max(0,(f+m+i-r*.94)/3);return[f-d+.19*q(.34*m+.53*i),m-d+.21*q(.42*f+.36*i),i-d+.18*F(.49*m+.27*f)]});const c=G1(r);if(e.contact=c,U(e,a,c.material,0,0,0,8.24),U(e,a,ae("back",!0),0,0,0,2),o){me(e,ae("bubble"),o===2?17:7,m=>{const i=n()*16-8,d=.17+n()*.45;return[n()*7-3.5,i,n()*7-3.5,d,2*d+n()*.9,d,.17,1.4*n(),.24]},5,4);const f=Z(7,3,(m,i)=>[m*15.28-7.14,(i-.5)*(1-m)*9.31+3.72*m+n()*1.42,4.14*F(m*3+i*.74)]);U(e,f,X(16777215,.27,.06,{transparent:!0,opacity:.14,side:te}),0,0,0,3),ge(e,ae("rim"),[Re([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),Re([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(o>0){const f=X(13099756,.167,.066,{transparent:!0,opacity:.183});ge(e,f,[Re([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),Re([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),Re([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return e}function Z1(t){const s=t.node.quaternion;t.axes[0].set(1,0,0).applyQuaternion(s),t.axes[1].set(0,1,0).applyQuaternion(s),t.axes[2].set(0,0,1).applyQuaternion(s)}function Ht(t,s){const o=t.axes,e=t.half;return Math.abs(o[0].dot(s))*e[0]+Math.abs(o[1].dot(s))*e[1]+Math.abs(o[2].dot(s))*e[2]+2.21}function J1(t,s,o){const e=t.node.position,n=s.node.position;if(o.subVectors(n,e),o.lengthSq()>1640)return;let r=1/0,a,c;for(let m=0;m<6;m++){const i=m<3?t.axes[m]:s.axes[m-3],d=o.dot(i),u=Ht(t,i)+Ht(s,i)-Math.abs(d);if(u<=0)return;u<r&&(r=u,a=i,c=d>0?1:-1)}const f=.505*r*c;e.addScaledVector(a,-f),n.addScaledVector(a,f)}function Q1(t,s,o){const e=t.node.position,n=t.axes,r=e.x-It.x,a=e.z-It.z;if(e.y<s-21||r*r+a*a>576)return;const c=(137+s)/2,f=e.y-c,m=137-c;let i=1/0,d=0,u=0,l=0;for(let p=0;p<8;p++){if(p<3)o.copy(n[p]);else if(p<6){const b=n[p-3];o.set(-b.z,0,b.x)}else p===6?o.set(r,0,a):o.set(0,1,0);const h=o.lengthSq();if(h<1e-5)continue;o.multiplyScalar(1/Math.sqrt(h));const g=r*o.x+f*o.y+a*o.z,v=It.r*Math.sqrt(Math.max(0,1-o.y*o.y))+m*Math.abs(o.y)+Ht(t,o)-Math.abs(g);if(v<=0)return;if(v<i){const b=g<0?-1:1;i=v,d=o.x*b,u=o.y*b,l=o.z*b}}e.x+=d*i,e.y+=u*i,e.z+=l*i}function ea(t,s,o,e,n){const r=t.node.position,a=t.axes,c=t.half;for(let f=0;f<8;f++){n.copy(r);for(let d=0;d<3;d++)n.addScaledVector(a[d],(f>>d&1?1:-1)*c[d]);if(n.y>e+3&&t.falling)continue;const m=xe(s,n.y)-2.48,i=Math.hypot(n.x,n.z);i>m&&(r.x-=n.x*(1-m/i),r.z-=n.z*(1-m/i)),n.y<o+2.35&&(r.y+=o+2.35-n.y),n.y>e-2.31&&!t.falling&&(r.y-=n.y-e+2.31)}}function ta(t,s,o,e,n,r){const a=t.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let c=1/0;const f=r||n.y>0?1:-1;for(let m=0;m<9;m++){if(m<3?e.copy(t.axes[m]):m===3?e.copy(o):m<7?e.crossVectors(o,t.axes[m-4]):m===7?e.copy(n).addScaledVector(o,-n.dot(o)):e.set(0,1,0),e.lengthSq()<1e-6)continue;e.normalize();const i=e.dot(o),d=n.dot(e),l=3.34*Math.abs(i)+22.91*Math.sqrt(Math.max(0,1-i*i))+Ht(t,e);if(Math.abs(d)>=l)return;Math.abs(e.y)>.003&&(c=Math.min(c,(l-Math.sign(e.y)*f*d)/Math.abs(e.y)))}a.y+=Math.min(7.3,c+.041)*f}function oa(t,s,o){const e=[];let n,r;const a=et(s).min,c=et(s).max,f=ie(s.seed+467),m=s.id===98?-.824+f()*.19:f()*I,i=Q(),d=Q(),u=Q(),l=new H;return(p,h=0)=>{const g=Math.min(3,p.ice||0);if(!e.length&&!n&&!p.lime&&!g)return;const x=r==null?0:Math.min(.09,Math.max(0,h-r)),v=r==null;r=h;const b=Te(p)*1e3,y=q(p.tilt||0),w=F(p.tilt||0),M=p.pulse||0,z=p.swirl||0;if(p.lime&&!n&&(n=$1(t,p,o)),n){n.visible=!!p.lime;const D=!!p.limeSettled,P=V(b/Math.max(.27,w),a,c),A=V((P-a-(D?30:32))/(D?42:38)),j=A*A*(3-2*A),_=g&&!D?30.7:5.14,W=V(P-(g?38.74:7.2),a+5.32,c-13),L=1-V((p.dropLime||0)/.42),Y=.049+(g?1.27:.43)*j;n.rotation.set(Y+.017*q(h*1.5),.12+.036*q(h*.8),.05-.984*j+.11*z-.17*y),d.set(0,1,0).applyQuaternion(n.quaternion);const B=22.96*Math.sqrt(Math.max(0,1-d.y*d.y))+3.13*Math.abs(d.y),R=V(O(a+_,W,j),a+B+.19,c-B-.35);n.position.set(16.37*j+.34*q(h*1.1),O(c+28,R,L*L),.18+8.64*j);for(let N=0;N<32;N++){const G=(N>>1)*I/16;i.set(q(G)*22.83,(N%2?1:-1)*2.92,F(G)*22.83).applyQuaternion(n.quaternion).add(n.position);const K=Math.hypot(i.x,i.z),J=xe(p,i.y)-.22;K>J&&(n.position.x-=i.x*(1-J/K),n.position.z-=i.z*(1-J/K))}}for(;e.length<g;){const D=e.length,P=K1(t,p.seed+3+D*113,o),A=P.contact.side*.5;e.push({node:P,axes:[Q(),Q(),Q()],half:[A-2.24,A*.96-2.24,A*.97-2.24],velocity:Q(),target:Q(),falling:!1})}const[k,S]=p.hit;l.set(at(p));const C=p.ml>0?1-(p.liquid[98]||0)/p.ml:0;for(let D=0;D<e.length;D++){const P=e[D],A=P.node;if(A.visible=D<g,D>=g)continue;const j=(n?.visible?[1.065,-1.065,T][D]:m+D*I/Math.max(g,2))+z*(p.id===98?.226:.37)+.037*F(h*.98+D),_=g===1?7:Math.min(16.36,xe(p,b)-14.47);let W=q(j)*_,L=F(j)*_;const Y=(b-y*W-[8.34,8.67,9.49][D])/Math.max(.28,w),B=p.id===98?V((b-58)/40)*(D===0?-.36:D===1?3.72:-2.49):0,R=V(Y+B+1.13*q(h*2.04+D*4)*M,a+12.3,c-12.4),N=V(1-Math.hypot(W-k*1e3,L-S*1e3)/31)*M;W+=(W-k*1e3)*N*.53,L+=(L-S*1e3)*N*.53;const G=1-V(((p.dropIce||0)-.056*(2-D))/.42);if(P.falling=G<1,P.target.set(W,O(c+21+D*5,R,G*G),L),v||P.falling)A.position.copy(P.target);else if(x>0){const J=Math.ceil(x/.016);for(let ne=0;ne<J;ne++){const oe=x/J;P.velocity.addScaledVector(i.subVectors(P.target,A.position),oe*224),P.velocity.multiplyScalar(Math.exp(-oe*14)),A.position.addScaledVector(P.velocity,oe)}}const K=p.id===98?V((b-59)/43)*V(1-2*Math.abs(y)):0;A.rotation.set(.116*q(j)+.07*M+K*(D===0?.23:D===1?.144:-.188),.17*F(2.13*j)+1.57*D+.08*z+K*(D===0?.192:D===1?-.552:.392),.18*F(j)-.24*y+.073*q(2.16*j)+K*(D===0?.241:D===1?-.197:.148)),Z1(P)}for(let D=0;D<8;D++){for(let P=0;P<g;P++){const A=e[P];for(let j=P+1;j<g;j++)J1(A,e[j],i);p.id===98&&p.sipper!=null&&Q1(A,Yn(p.sipper),i),n?.visible&&ta(A,n,d,i,u,p.limeSettled&&!p.dropLime)}for(let P=0;P<g;P++)ea(e[P],p,a,c,i)}for(let D=0;D<g;D++){const P=e[D],A=P.node.position,j=P.node.contact,_=P.axes;i.set(y,w,0),j.plane.set(i.dot(_[0]),i.dot(_[1]),i.dot(_[2]),b-y*A.x-w*A.y),j.tint.set(l.r,l.g,l.b,.14+.46*V(C*1.48))}}}function na(t,s,o){const e=new nr().replay(t),n=new Mt(e.bytes,e.n,e.n);return n.magFilter=n.minFilter=zt,n.generateMipmaps=!1,n.needsUpdate=!0,s.foamMap=n,o.userData.drawn={film:e,update(){n.needsUpdate=!0}},n}const sa=`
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
`;let Ie;function Hn(){if(Ie)return Ie;const t=128,s=new Uint8Array(t*t*4),o=ie(658134),e=c=>{const f=Float32Array.from({length:c*c},o),m=i=>i*i*(3-2*i);return(i,d)=>{const u=i*c/t,l=d*c/t,p=Math.floor(u),h=Math.floor(l),g=m(u-p),x=m(l-h),v=(p+1)%c,b=(h+1)%c;return(f[h*c+p]*(1-g)+f[h*c+v]*g)*(1-x)+(f[b*c+p]*(1-g)+f[b*c+v]*g)*x}},n=e(5),r=e(13),a=e(39);for(let c=0,f=0;c<t;c++)for(let m=0;m<t;m++)s[f++]=255*(.69*n(m,c)+.229*r(m,c)+.081*a(m,c)),s[f++]=255*(.58*r(c,m)+.31*a(c,m)+.11*o()),s[f++]=255*(.47*a(m,c)+.53*o()),s[f++]=o()<.056?124+131*o():0;return Ie=new Mt(s,t,t),Ie.wrapS=Ie.wrapT=xn,Ie.minFilter=jo,Ie.magFilter=zt,Ie.generateMipmaps=!0,Ie.userData.shared=!0,Ie.needsUpdate=!0,Ie}const ra=`
  uniform sampler2D cremaCells;
  float plume(vec2 p,float w,float depth,float cusp){
      float rise=sqrt(abs(p.x)+.0009)*cusp;
      return length(vec2(p.x,(p.y+rise)*depth))-w;
  }
  float stroke(float d,float border){
     return 1.-smoothstep(-border,border,d);
  }
`,aa=`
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
`,ca=`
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
`;function ia(t){t.uniforms.cremaCells={value:Hn()},t.fragmentShader=ra+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)}function la(t,s,o,e){const n=mt(t,b=>{if(b.userData.fx)return!1;for(let y=b;y&&y!==t;y=y.parent)if(!y.visible)return!1;return!0},e,b=>{if(b.parent.name==="液体"||b.parent.name==="奶沫")return!1}),r=Te(o)*1e3,a=xe(o,r);if(Math.abs(e)>=a||!o.ml)return n;const c=b=>Math.sqrt(Math.max(0,xe(o,b)**2-e*e)),f=V(1-o.reserve/44),m=.681+4.08*f,i=et(o).min,d=r-m,u=new H(5776398),l=new H(13077330),p=new H(16772566),h=u.clone().lerp(l,.413*f),g=[],x=Z(48,50,(b,y)=>{const w=i+(d-i)*Math.min(1,y*1.25),M=(2*b-1)*c(w),z=V((y-.8)*5),k=V(1-(M*M+e*e)/(a*a)),S=r+.247+1.46*k*(.32+.88*f),C=.111*Math.sin(M*.138)+.047*Math.sin(M*.41),D=h.clone().lerp(l,.25*y).lerp(p,V((z-.179+C)*1.56));return g.push(D.r,D.g,D.b),[M,w+(S-w)*z,e+.002]});x.setAttribute("color",new le(g,3));const v=U(s,x,X(16777215,.487,0,{vertexColors:!0,side:te}));return v.name="卡布奇诺 · 液体截面",{...n,level:r}}function un(t,s,o,e,n){const r=F(e),a=q(e);if(a<1e-6)return T*t*t*V(n-s,0,o-s)*.001;const c=V((n-o*r)/a,-t,t),f=V((n-s*r)/a,-t,t),m=l=>t*t*Math.acos(-l/t)+l*Math.sqrt(Math.max(0,t*t-l*l)),i=l=>-2/3*Math.max(0,t*t-l*l)**1.5,d=m(c),u=(n/r-s)*(m(f)-d)-a/r*(i(f)-i(c));return .001*(d*(o-s)+u)}function fa(t,s,o,e,n,r){const a=s-1.88,c=4.19,f=T*a*a*(o-c)*.001,m=[],i=[];function d(z,k){const S=m.length/3;for(let C=0;C<=z;C++){const D=S+2*C;if(m.push(0,0,0,0,0,0),C===z)break;k?i.push(D,D+1,D+2,D+1,D+3,D+2):i.push(D,D+2,D+1,D+1,D+2,D+3)}return S}const u=d(r,!0),l=d(r/2,!0),p=d(r/2,!1),h=Ge(m,i);h.boundingSphere=new wn(new ce(0,o/2,0),s+o);const g=X(n,.223,0,{side:te,envMapIntensity:1.25}),x=U(t,h,g,0,0,0,7);x.name="配方小壶液体",x.userData.top=p;const v=U(t,Z(5,7,()=>[0,0,0]),g,0,0,0,8);v.name="配方小壶导流口",v.frustumCulled=!1;let b=-1,y=0;function w(z){if(b===z)return y;b=z;let k=0,S=T*.49991;for(let C=0;C<19;C++){const D=(k+S)/2,P=o*F(D)-a*q(D);un(a,c,o,D,P)>z?k=D:S=D}return y=(k+S)/2,y}function M(z,k,S=0){if(x.visible=k>1e-4,v.visible=x.visible&&S>.005,!x.visible)return;const C=q(z),D=F(z);let P=o*D-a*C;if(z<1e-6)P=c+V(k/f)*(o-c);else if(!v.visible){let L=c*D-a*C,Y=P;for(let B=0;B<19;B++){const R=(L+Y)/2;un(a,c,o,z,R)>k?Y=R:L=R}P=(L+Y)/2}const A=C<1e-6?1:V((P-c*D)/(C*a),-1,1),j=Math.acos(A),_=h.attributes.position;for(let L=0;L<=r;L++){const Y=O(j,I-j,L/r),B=a*F(Y),R=a*q(Y),N=V((P-C*B)/D,c,o);_.setXYZ(u+2*L,B,c,R),_.setXYZ(u+2*L+1,B,N,R),!(L>r/2)&&(_.setXYZ(l+2*L,B,c,-R),_.setXYZ(l+2*L+1,B,c,R),_.setXYZ(p+2*L,B,N,-R),_.setXYZ(p+2*L+1,B,N,R))}if(_.needsUpdate=!0,h.computeVertexNormals(),!v.visible)return;const W=v.geometry.attributes.position;for(let L=0;L<=5;L++){const Y=L/5,B=O(-a+.63,e-.46,Y),R=o-.26+.48*q(Y*T);for(let N=0;N<=7;N++){const G=I*N/7;W.setXYZ(N*6+L,B,R+S*F(G),S*q(G))}}W.needsUpdate=!0,v.geometry.computeVertexNormals()}return{angle:w,fill:M}}const En=We(X(16775925,.196));En.userData.finish="cup";function ua(t,s,o){const e=[18,42,88][o],n=En,r=$(3234388,.225);r.userData.finish="porcelain";const a=$(12355138,.24,.59),c=ue[s.id].profile;ye(t,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...c].reverse(),[7,0]],e),se(t,r,47.83,.72,59.79,e),se(t,a,47.88,.31,58.06,e),o&&(se(t,r,25.02,.54,1.76,e),se(t,r,11.37,.61,2.98,e),De(t,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const f=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],m=new qt(f.map(x=>new ce(...x))),i=[16,30,46][o],d=[8,12,20][o],u=Z(i,d,(x,v)=>{const b=m.getPoint(x),y=m.getTangent(x),w=1.36*Math.abs(x*2-1)**7,M=I*v,z=4.33+w+.28*F(9*x);return[b.x+z*q(M)*y.y,b.y-z*q(M)*y.x,6.48*F(M)*(1+.18*w)]},!0),l=u.attributes.normal,p=new ce,h=new ce;for(let x=0;x<=i;x++){const v=x+d*(i+1);p.fromBufferAttribute(l,x).add(h.fromBufferAttribute(l,v)).normalize(),l.setXYZ(x,p.x,p.y,p.z),l.setXYZ(v,p.x,p.y,p.z)}const g=Array.from(u.index.array);for(let x=1;x<d-1;x++){const v=x*(i+1),b=(x+1)*(i+1);g.push(0,b,v,i,i+v,i+b)}u.setIndex(g),U(t,u,n)}function pa(t,s,o){const e=[16,36,72][o],n=ue[s.id].profile;Zt(t,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,c])=>[a,c+1.88])],e,o);const r=je([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],e);U(t,r,ae("wall"),0,0,0,12),o&&(U(t,r,ae("back",!0),0,0,0,1),se(t,ae("heavy"),31.57,.96,1.38,e,0,0,3),Ft(t,s,o,a=>45.68-.0015*(a-51)**2,26,74,85))}function ma(t,s,o){const e=+s.id,n=[20,40,80][o],r=E(t);r.name="奶沫";const a=new ve,c={value:0},f=ie(s.seed+13),m=X(16770755,.426,0),i=e===104&&s.craft?na(s.craft,m,r):null;m.customProgramCacheKey=()=>i?"isle38-etched-2":"isle38-microfoam-7-"+e,m.onBeforeCompile=p=>{p.uniforms.uFroth={value:a},i&&(p.uniforms.film38={value:i},p.uniforms.sipWake=c,p.fragmentShader=`uniform sampler2D film38;uniform float sipWake;
`+p.fragmentShader),p.vertexShader=`varying vec2 vHead;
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
      ${i?`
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
      ${i?sa:e===104?aa:ca}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),ia(p)};const d=Z(n,o===2?14:6,(p,h)=>[q(p*I)*h,1.46*(1-h*h)+.07*q(9*p)*h,F(p*I)*h],!0);if(U(r,d,m).userData.preserved=!s.owner?.startsWith("stock:"),o){const p=X(16777215,.36,0,{vertexColors:!0});me(r,p,o===2?188:61,h=>{const g=.78+f()*.21,x=f()*I,v=.00183+f()**3*(e===104?.0089:.0067);return[g*q(x),1.46*(1-g*g),g*F(x),v,.143+.21*f(),v,0,0,0,e===104?[13932115,10705961,14196837,8405794][h%4]:[5075241,9151288,11583081,5073434][h%4]]},6)}const u=E(t),l=Te({...s,ml:ue[e].ml+ue[e].recipe.ml,tilt:0})*1e3;return U(u,Z(n,3,(p,h)=>{const g=p*I,x=l+1.22*q(3*g)+.33*q(13*g)-(.76+.74*F(12*g))*h,v=xe(s,x)-.148;return[v*q(g),x,v*F(g)]}),re(e===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:te}})),(p,h,g)=>{const x=1-p.reserve/ue[e].recipe.ml;a.set(x,p.sipCount,h,s.seed%32/32),c.value=p.pulse||0,r.visible=p.ml>2&&!p.removed?.includes(0)&&Math.abs(p.tilt)<.024&&(e===104||x>.06),u.visible=!!p.sipCount&&x>.5,r.position.y=g+.247;const v=e===104?xe(p,g+.247)+.124:xe(p,g)-.17;r.scale.set(v,e===104?.32+.88*x:.64,v)}}function da(t,s,o,e){const n=E(t),r=s.seed*.0164+2.64*e,a=re(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),c=(u,l,p)=>{const h=(u-.5)*2.43,g=q(u*T)**.61,x=16.73+6.26*l*g+.41*F(17*u+r);return[x*q(h),(3.18+.33*F(7*u+r))*p*(.41+.59*g),x*F(h)-12.27]},f=new H(14303316),m=new H(16761483),i=new H(16773068),d=new H(15698324);return $t(n,a,0,1,c,(u,l,p,h)=>{const g=V((l-.73)*3.76),x=f.clone().lerp(m,V(.38+q(8*u+r)*.37+.039*q(57*u))),v=V((-l-.22)*.83);return i.clone().lerp(d,v*.59).lerp(x,h===2?1:g*.86).toArray()},[8,19,35][o],o===2?12:5,3),n}function ha(t,s,o){const e=[0,1,2].map(r=>da(t,s,o,r)),n=et(s).min;return(r,a,c)=>{const f=r.step+r.progress,m=V(f-1)*I*1.72;for(let i=0;i<e.length;i++){const d=e[i],u=V((f-i*.196)*1.91);d.visible=u>.01&&!r.removed?.includes(0)&&i>=(r.finishStep||0);const l=m+I*i/3+.19*q(2.12*a+i)*(r.swirl+.19),p=Math.max(n+4.27+Math.max(0,i-(r.finishStep||0))*3.8,c-6.02-8.56*i);d.position.set(10.4*q(l),O(171+i*5,p,u*u),10.4*F(l));const h=V(r.ml/90);d.rotation.set((.27+.2*r.swirl+.24*q(i+4*f))*h+.06,l,.21*F(4*i+.5*a)*h)}}}function ga(t,s,o){const e=E(t),n=$(12764869,.165,.88),r=ue[s.id].rim*1e3;De(e,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=be(e,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,se(e,$(12818515,.19,.58),1.57,.41,r+7,14);const c=Z(o===2?24:12,5,(m,i)=>{const d=6.7*f(i)*q(m*I),u=9.7*f(i)*F(m*I);return[d*(1-u*.019),u,2.87*(1-i)]});function f(m){return Math.sqrt(m)}return U(e,c,X(13026492,.19,.85,{side:te})),e}function va(t,s,o,e){const n=I*s*1.94,r=o.id===103?23.63:14.8,a=(1-V(s/.16))*V(1-s)+V((s-.83)/.17);t.position.set(r*q(n),O(23.1,e+38,a),r*F(n)),t.rotation.set(.083*F(n),n,.062*q(n))}function xa(t,s,o){const e=+s.id,n=E(t),r=E(n),a=[14,28,48][o],c=e===104,f=e===105,m=f?29:c?25:22,i=f?24:c?57:38,d=-m-(f?4:8),u=E(r,-d,-i,0),l=f?re(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):c?$(11974321,.23,.81):ae("heavy"),p=je([[1.81,.01],[1.42,m*.6],[.42,m*.7],[.4,m*.89],[2.62,m],[.5*i,m+1.3],[i-3,m+.2],[i-.32,m+.6],[i+.56,m+.14],[i+.65,m-.91],[i,m-1.44],[.47*i,m-.9],[5,m-2],[3.54,.01]],a);if(Gt(p,(y,w,M)=>{const z=Math.atan2(M,-y),k=V((w-i*.63)/(.37*i))**1.66*Math.exp(-6.1*z*z);return[y+k*(d+m),w,M]}),U(u,p,l,0,0,0,10),!f&&(De(u,c?l:ae("rim"),[[m-.13,i*.79,0],[m+14,i*.81,0],[m+15,i*.51,0],[m+10,i*.24,0],[m,i*.21,0]],2.22,15,6,!1,10),!c))for(let y=0;y<3;y++)U(u,je([[9+y*8,m+1.76],[9.8+y*8,m+1.76]],6,-.28,.56),$(7882032,.41));const h=c?16773077:f?6520101:7418134,g=fa(u,m,i,d,h,a),x=U(n,Z(15,7,()=>[0,0,0],!0),X(h,.17,0,{side:te}),0,0,0,9);x.frustumCulled=!1;const v=ue[s.id].rim*1e3;return{root:n,stage:(y,w,M,z)=>{const k=V((y-.13)/.8),S=V(y/.13)*(1-V((y-.93)/.07)),C=S*g.angle(z),D=V((y-.18)*2.31),P=c?O(18,-6,k)+8*q(21*k)*q(T*k):f?24:4.78,A=c?O(-16,19,k):-5.62,j=P+O(22.13,5,S),_=A-2.33,W=v+Math.max(f?3:7,i*F(C))+O(29,3,D)+14*V((k-.72)*4);r.position.set(j,W,_),r.rotation.z=C;const L=(c?O(3.17,.86,V((k-.72)*4.1)):f?2.52:1.89)*V(k*11)*V(13*(1-k));if(g.fill(C,z,L),x.visible=y>.13&&y<.93&&z>1e-4,!x.visible)return;const Y=x.geometry.attributes.position;for(let B=0;B<=15;B++){const R=B/15,N=O(j,P,R)+.41*q(2.69*R+M*3)*q(T*R),G=O(W,w-1.4,R**1.37),K=O(_,A,R),J=L*(1-.39*R+.098*q(14.4*R-M*12.7));for(let ne=0;ne<=7;ne++)Y.setXYZ(ne*16+B,N+J*q(I*ne/7),G,K+J*F(I*ne/7))}Y.needsUpdate=!0,x.geometry.computeVertexNormals()},mug:u,body:r,pool:g,stream:x}}function ba(t,s,o){const e=E(t),n=$(12105910,.24,.77);ye(e,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const i of[.63,14.1])se(e,n,22.75,.78,i,32);const r=[];for(let i=-10;i<=10;i++){const d=i*1.96,u=Math.sqrt(22.17**2-d*d);r.push(new wo(.124,.124,2*u,4).rotateX(T/2).translate(d,.18,0)),r.push(new wo(.136,.136,2*u,4).rotateZ(T/2).translate(0,.34,d))}ge(e,n,r),De(e,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=re(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),c=ye(e,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),f=ie(s.seed+537),m=E(t);for(let i=0;i<3;i++){const d=me(m,a,o===2?98:35,()=>{const u=f()*I,l=Math.sqrt(f())*19.41;return[l*q(u),f()*11.9,l*F(u),.18+.49*f(),.23+.66*f(),.3+.24*f()]},5);d.position.y=i*12.38}return(i,d)=>{const u=q(i*I*6)*3.46;e.position.set(u,53.47+2.63*F(i*I*4.28),0),e.rotation.z=.052*u,c.scale.y=1-.996*i,m.position.set(u*.18,10.12,0);for(let l=0;l<3;l++){const p=m.children[l];p.position.y=36.13-(l*12.04+i*176.42+d*4)%36.13,p.visible=p.position.y<30.31}}}function ya(t,s,o){const e=E(t),n=re(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=o===2?44:22,a=[];for(let c=0;c<r;c++){const f=I*c/r,m=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([i,d])=>[i*q(f),d,i*F(f)]);a.push(Re(m,.396,12,4)),c%2===0&&a.push(Re([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([i,d])=>[i*q(f),d,i*F(f)]),.352,8,4))}ge(e,n,a),ye(e,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let c=0;c<3;c++)se(e,$(5850927,.67),8.91,.59,34.73+c*1.11,24);return c=>{e.position.set(5.38*q(11*T*c),4.66+1.59*q(7*T*c),2.14*F(12*T*c)),e.rotation.set(.164*q(c*13),1.22*c,.094*F(c*32.14))}}function wa(t,s,o){const e=E(t),n=re(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(be(e,n,12.24,12.39,12.4,0,0,0,.96),o){const r=ie(s.seed+213);me(e,$(16774879,.58),156,a=>{const c=a%3,f=r()<.5?-1:1;return[c===0?f*5.99:r()*11.98-5.99,c===1?f*6:r()*11.91-5.96,c===2?f*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return e}const qa={104:ua,105:pa};function Ma(t,s,o){const e=+s.id,n=1e3*ue[e].rim,r=(e===104||e===105)&&ma(t,s,o),a=e===99&&ha(t,s,o),c=E(t);c.name="调饮小件";const f=E(t);if(e===106&&o){se(f,$(6892304,.29),36.82,.91,5.21,42),se(f,$(10247212,.36),33.74,.46,5.15,42);const g=ie(s.seed+49);me(f,$(6825991,.28),13,()=>{const x=g()*I,v=31+g()*9;return[v*q(x),5.31,v*F(x),.75+g(),.29,.83+g()]},5)}let m,i,d,u,l,p,h;return(g,x=0)=>{const v=g.progress,b=g.step,y=Te(g)*1e3;r&&r(g,x,y),a&&a(g,x,y),f.visible=g.ml<.5,c.visible=o>0&&v>0&&v<1&&b<ue[e].steps.length,c.visible&&(m&&(m.visible=!1),i&&(i.root.visible=!1),d&&(d.visible=!1),p&&(p.visible=!1),h&&(h.visible=!1),b===1&&[99,103,106].includes(e)&&(m??(m=ga(c,g,o)),m.visible=!0,va(m,v,g,n)),e===106&&b===0&&(d??(d=wa(c,g,o)),d.visible=!0,d.position.set(4.11*q(v*7.41),O(n+28,13.23,V(v*1.24)**1.78),3.26*F(v*7.12)),d.rotation.set(.67*v,1.4*v,.23+.48*v),d.scale.setScalar(1-V((v-.61)*2.61))),!(!ue[e].recipe||b>ue[e].recipe.step)&&(i??(i=xa(c,g,o)),i.root.visible=!0,b===ue[e].recipe.step?i.stage(v,y,x,g.reserve):e===105&&(i.body.position.set(1.53,n+42.7,-3.1),i.body.rotation.z=0,i.pool.fill(0,g.reserve),i.stream.visible=!1,b===0?(p??(p=E(i.mug)),p.visible=!0,u??(u=ba(p,g,o)),u(v,x)):b===1&&(h??(h=E(i.mug)),h.visible=!0,l??(l=ya(h,g,o)),l(v)))))}}function za(t,s,o){const e=E(t),n=X(16764242,.115,.036,{transparent:!0,opacity:.81,side:te,envMapIntensity:1.66}),r=o===2?44:26,a=5,c=U(e,Z(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);c.frustumCulled=!1;const f=ie(s.seed+1509),m=o===2?87:36,i=X(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});i.customProgramCacheKey=()=>"isle38-foam-cells",i.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const d=new Ro(Ct(5),i,m);d.frustumCulled=!1,d.renderOrder=8.72,d.raycast=()=>{},t.add(d);const u=Array.from({length:m},()=>[f()*I,f(),f()**2,f()]),l=new Fe,p=new H;return(h,g,x)=>{const v=h.jet||0,b=h.foam||0,y=h.ml>4&&Math.abs(h.tilt)<.04;if(e.visible=y&&v>.016,d.visible=y&&(v>.061||b>.04),!d.visible&&!e.visible)return;const w=h.hit[0]*1e3,M=h.hit[1]*1e3,z=xe(h,x)-.64;if(p.set(ue[h.lastPour]?.color||at(h)),e.visible){const k=c.geometry.attributes.position,S=v*(1-.46*V(Math.hypot(w,M)/z));for(let C=0;C<=r;C++){const D=C*I/r,P=.48*q(D*9+g*14)+.37*F(D*3-g*7)+.21*q(D*5+g*11),A=1.12+.66*F(D*4+g*6)+1.77*Math.max(0,P)**2;for(let j=0;j<=a;j++){const _=j/a,W=2.67+4.13*_+1.93*_*_+1.33*S*P;let L=w+W*q(D),Y=M+W*F(D);const B=Math.hypot(L,Y);B>z&&(L*=z/B,Y*=z/B);const R=[-.08,.27,.93,1.27,.22,-.36][j],N=x+S*A*R;k.setXYZ(j*(r+1)+C,L,N,Y)}}k.needsUpdate=!0,c.geometry.computeVertexNormals(),n.color.copy(p),n.opacity=v*.79}if(d.visible){d.count=Math.min(m,Math.round(m*(v*.34+b*.85))),i.opacity=.32+.52*V(v+b);for(let k=0;k<d.count;k++){const[S,C,D,P]=u[k],A=(P+g*(.17+D*.23))%1,j=k%3===0,_=V(Math.min(A*7,(1-A)*11)),W=j?z-2.36*C:6.41+C*7.92+1.28*q(g*8+P*13);let L=W*q(S)+(j?0:w),Y=W*F(S)+(j?0:M);const B=Math.hypot(L,Y);B>z&&(L*=z/B,Y*=z/B);const R=(.34+1.34*D)*_;l.makeScale(R,R*.57,R),l.setPosition(L,x+.36+.44*v*q(13.21*C+9*g),Y),d.setMatrixAt(k,l)}d.instanceMatrix.needsUpdate=!0}}}function ka(t,s,o){const e=o===2?74:29,n=ie(s.seed+473),r=X(16777215,.235,0,{transparent:!0,opacity:.54}),a=new Ro(Ct(5),r,e);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,t.add(a);const c=Array.from({length:e},(g,x)=>(a.setColorAt(x,new H([16764227,16417285,16099615,16768885][x%4])),[I*n(),.28+.67*n(),n(),n(),.19+.51*n()])),f=new Et,m=new Xt,i=new ce,d=i.clone(),u=new Fe,{min:l,max:p,radius:h}=et(s);return(g,x,v)=>{const b=(g.liquid[97]||0)/Math.max(1,g.ml),y=g.tilt||0,w=F(y),M=Math.abs(q(y)),z=y<0?-1:1,k=w<-.002?Math.max(l,(v+M*h)/w):l,S=w>.002?Math.min(p,(v+M*h)/w):p;if(a.visible=b>.02&&S>k+2.21,!a.visible)return;const C=Math.round(e*V(b*1.67));let D=0;for(let P=0;P<C;P++){const[A,j,_,W,L]=c[P],Y=(_+.038*x*(1+W))%1,B=O(k+1.03,S-1.18,1-Y),R=A+.039*q(x*.96+W*5.91)+g.swirl*.67,N=xe(g,B)-1.09,G=M<1e-4?N:Math.min(N,(v-w*B-L*2.13)/M);if(G<=-N)continue;const K=q(R)*j,J=O(-N,G,.5+.5*K),ne=Math.sqrt(Math.max(0,N*N-J*J)/(1-K*K));i.set(J*z,B,F(R)*j*ne),f.setFromEuler(m.set(.53*q(R),R*.87,W*I+.19*F(x+A))),d.set(L*.68,L*(1.74+W),L*.57),a.setMatrixAt(D++,u.compose(i,f,d))}a.count=D,a.instanceMatrix.needsUpdate=!0}}function Sa(t,s){const o=new H,e=new H(16771768),n={tint:{value:new H},fill:{value:0}},r=new qn({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:cs,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,c=U(t,new yn(a,a),r,0,.37,0,1);return c.rotation.x=-Math.PI/2,c.raycast=()=>{},c.userData.fx=!0,f=>{c.visible=Math.abs(f.tilt||0)<.019&&!f.held,c.visible&&(n.fill.value=V((f.ml||0)/150),n.tint.value.copy(e).lerp(o.set(at(f)),.49))}}function Ca(t,s,o){const e=o===2?131:57,n=ie(s.seed+3191),r=[],a=[],c=[],f=[];for(let p=0;p<e;p++){const h=n()*6.283,g=n(),x=n(),v=n();for(let b=0;b<4;b++)r.push(h,g,x,v),f.push(0,0,0),a.push(b%2===0?-1:1,b<2?-1:1);c.push(4*p,4*p+1,4*p+2,4*p+1,4*p+3,4*p+2)}const m=new wt;m.setAttribute("position",new le(f,3)),m.setAttribute("seed",new le(r,4)),m.setAttribute("corner",new le(a,2)),m.setIndex(c);const i=new ve,d=new ce,u=new qn({uniforms:{flow:{value:i},hit:{value:d},uField:{value:Oe()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),l=U(t,m,u,0,0,0,6);return l.name="果肉 · 扩散",l.frustumCulled=!1,l.raycast=()=>{},(p,h,g)=>{const x=et(p).min;if(l.visible=p.lastPour===97&&!!p.liquid[98]&&p.mix<.89&&g>x+20&&!p.tilt,!l.visible)return;const v=(p.liquid[97]||0)/p.ml;d.set(p.hit[0]*1e3,p.hit[1]*1e3,x);const b=V(1-v*.8),y=(o===2?.914:.97)*V(.97-p.mix)*V(v*22)*b;i.set(h,g,y,(g-x-11)*V(.63+1.29*v+p.mix*.58))}}function Da(t,s,o,e){const n=t.profile;let r=1/0,a=-1/0;const c=(l,p)=>{if(!t.pitcher)return[-p,l];const h=V((l-t.rim*1e3+17)/17)**2;return[-p+h*(t.spout[0]+t.radius*1e3),l+h*(t.spout[1]-t.rim*1e3)]};function f(l,p,h,g){const x=s-o*l-e*p,v=s-o*h-e*g;if(x*v>0||Math.abs(x-v)<1e-9)return;const b=x/(x-v),y=e*O(l,h,b)-o*O(p,g,b);r=Math.min(r,y),a=Math.max(a,y)}for(let l=1;l<n.length;l++){const[p,h]=n[l-1],[g,x]=n[l];t.pitcher?f(...c(p,h),...c(g,x)):f(-h,p,-x,g),f(h,p,x,g)}const[m,i]=n[0],[d,u]=n.at(-1);return f(-i,m,i,m),f(...c(d,u),u,d),!Number.isFinite(r)||!Number.isFinite(a)?[0,0]:[r,a]}function Fa(t,s,o){const e=ue[t.id],n=e.rim*1e3,r=-(e.spout[0]+e.radius*1e3);let a=0,c=T*.5,f=0,m=0;for(let i=0;i<11;i++){const d=(a+c)*.5,u=Math.exp(-4.8*d*d);let l=V((o-n+17)/17)**2*u;for(let h=0;h<2;h++)l=V((o-l*(e.spout[1]-n)-n+17)/17)**2*u;const p=xe(t,o-l*(e.spout[1]-n));-p*F(d)-l*r<s?a=d:c=d,f=p*q(d),m=e.spout[2]*l}return[f,m]}const pn=`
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
`,mn=`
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
`;function dn(t,s=!1){const o=X(16777215,s?.12:.26,0,{side:s?te:_o,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),e=!!t.cremaCells,n=!!t.cordial;return o.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(e?"-milk":"")+(n?"-cordial1":""),o.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=(s?`attribute float rimFactor;
`:"")+pn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),r.fragmentShader=(s?`#define SURFACE 1
`:"")+(e?`#define CAFE_MILK 1
`:"")+pn+(n?Qs:"")+r.fragmentShader.replace("#include <color_fragment>",n?mn.replace("diffuseColor=vec4(",er+`
  diffuseColor=vec4(`):mn).replace("#include <opaque_fragment>",`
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
        ${n?tr:""}
        #include <opaque_fragment>
      `)},o}function Pa(t,s){let o=t.liquid[98]||0;const e={};for(const c in t.liquid)+c!==s&&(e[c]=t.liquid[c]);const n=t.liquid[s]||0,r=n/t.ml,a=t.ml-n;return{frac:V(r),prior:at({id:t.id,liquid:e}),priorJuice:a<.001?0:V((1-(e[98]||0)/a)*2.15),juice:V((1-o/t.ml)*1.25)}}function Va(t,s,o){const e=[0,74,256][o];if(!e)return null;const n=ie(s.seed+611),r=new Ro(Ct(5),ae("bubble"),e);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,t.add(r);const a=Array.from({length:e},()=>({a:n()*I,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),c=new Fe,f=Q();let m,i;return(d,u,l)=>{const p=d.liquid,h=p[98]||p[101],g=et(d).min+1,x=l-g-1;if(r.visible=x>1.25&&Math.abs(d.tilt)<.16&&!!h,!!r.visible){r.count=e,d.lime&&!i&&(i=t.parent.getObjectByName("青柠薄轮")),d.ice&&!m&&(m=t.parent.children.filter(v=>v.name==="冰块"));for(let v=0;v<r.count;v++){const b=a[v],y=!b.anchored,w=y?(b.phase+u*b.speed*.52)%1:b.phase;let M=g+x*w;const z=b.a+d.swirl*2.7,k=(xe(d,M)-1)*(y?b.r:.984);let S=q(z)*k+.55*q(w*15+z),C=F(z)*k,D=b.b*(y?Math.min(1,w*6,(1-w)*21):.72);if(i?.visible&&v%4===1){const A=22.47*b.r;f.set(A*q(z),3.83,A*F(z)).applyQuaternion(i.quaternion).add(i.position);const j=y?w:0;S=f.x+.38*q(16*j),C=f.z,M=O(f.y,l-.32,j),D*=1.11}else if(m?.length&&v%4===2){const A=m[v%m.length];f.set(9.28*q(z),-11.52,9.28*F(z)).applyQuaternion(A.quaternion).add(A.position),S=f.x,C=f.z,M=y?O(f.y,l-.44,w):f.y}(M>l-.22||M<g)&&(D=0);const P=y?V((w-.937)*19):0;c.makeScale(D*(1+.51*P),D*(1-.61*P),D*(1+.51*P)),c.setPosition(S,M,C),r.setMatrixAt(v,c)}r.instanceMatrix.needsUpdate=!0}}}function ja(t,s,o){const e=ue[s.id],n=e.profile,r=E(t);r.name="液体",r.userData.part=0;const a={uPlane:{value:new ve},uFlow:{value:new ve},uRatio:{value:new ve},uRecipe:{value:new ve},uDye:{value:new ve},uHit:{value:new Nt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new H},uNew:{value:new H},uBefore:{value:new H}},c=s.id===98?Js():null;c&&Object.assign(a,c.uniforms);const f=[14,32,64][o];(s.id===103||s.id===105)&&(a.cremaCells={value:Hn()});const m=ye(r,dn(a),[[n[0][0],.01],...n],f,0,0,0,7);c&&(m.material.cordial=c.lens),e.pitcher&&An(m.geometry,+s.id);const i=[14,28,48][o],d=[2,6,20][o],u=U(r,Z(i,d,()=>[0,0,0],!0),dn(a,!0),0,0,0,8),l=new kt(new Float32Array((i+1)*(d+1)),1);u.geometry.setAttribute("rimFactor",l),u.geometry.boundingSphere=new wn(Q(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const p=o?Va(r,s,o):null;let h,g,x,v,b,y;return(w,M=0)=>{if(r.visible=w.ml>.005&&!w.removed?.includes(0),!r.visible)return;const z=w.tilt||0,k=q(z),S=F(z),C=Te(w,z)*1e3,D=+w.lastPour,P=Pa(w,D);c?.update(w);const A=et(w).min,j=w.pulse||0,_=Math.abs(z)<.04&&w.jet||0,W=w.swirl||0,L=a;L.uPlane.value.set(k,S,C,Math.max(8,C-A)),L.uWidth.value=xe(w,C),L.uFlow.value.set(M,w.mix,j,w.foam||0),L.uHit.value.set(w.hit[0]*1e3,w.hit[1]*1e3),L.uRatio.value.set(P.frac,D===98?0:1,P.priorJuice,P.juice);const Y=e.recipe,B=w.step+w.progress,R=Y?V(1-w.reserve/Y.ml):0;L.uRecipe.value.set(+w.id,B,R,w.sipCount||0);const N=Y?.base||w.id,G=(w.liquid[N]||0)+(Y&&w.liquid[Y.id]||0);L.uOrigin.value=V(G/w.ml);const K=(w.id===103||w.id===104||w.id===105||w.id===106||w.id===107||w.id===97)&&L.uOrigin.value>.83;if(m.material.depthWrite=K,u.material.depthWrite=K,L.uDye.value.set((w.liquid[97]||0)/w.ml,(w.liquid[98]||0)/w.ml,(w.liquid[106]||0)/w.ml,W),L.uColour.value.set(at(w)),L.uBefore.value.set(P.prior),L.uNew.value.set(ue[D]?.color||16759360),o>0&&w.lastPour===97&&w.liquid[98]&&!h&&(h=Ca(r,w,o)),o>0&&w.jet>0&&!g&&(g=za(r,w,o)),o>0&&w.liquid[97]&&!x&&(x=ka(r,w,o)),h?.(w,M,C),p?.(w,M,C),g?.(w,M,C),x?.(w,M,C),C===v&&z===b&&!j&&!y&&!W&&!_)return;v=C,b=z,y=j+W+_;const[J,ne]=Da(e,C,k,S),oe=u.geometry.getAttribute("position");for(let fe=0;fe<=i;fe++){const Me=T*(fe/i-.5),de=O(J,ne,.5+.5*q(Me)),he=S*de+k*C,pe=S*C-k*de,Pe=xe(w,pe);let Ue=Math.sqrt(Math.max(0,Pe*Pe-he*he)),Ke=0;if(e.pitcher&&he<0&&pe>e.rim*1e3-17){const[Ve,Ze]=Fa(w,he,pe);Ue=Ve,Ke=Ze}for(let Ve=0;Ve<=d;Ve++){const Ze=q(T*(Ve/d-.5)),ot=Ue*Ze+Ke,nt=V(Math.sqrt(Math.max(0,1-Ue*Ue*(1-Ze*Ze)/(Pe*Pe))));l.setX(Ve*(i+1)+fe,nt);const ct=Math.hypot(he-w.hit[0]*1e3,ot-w.hit[1]*1e3),Qt=1.48*q(.47*ct-M*18)*Math.exp(-.039*ct),Xn=.36*q(.37*he+.043*ot-M*12.5)+.21*q(.39*ot+.14*he-M*9.23),Xo=.45*nt**19+(Qt*j+Xn*_)*(1-nt**6)-1.41*W*(1-nt)-1.77*_*Math.exp(-ct*ct/64);oe.setXYZ(Ve*(i+1)+fe,he+k*Xo,pe+S*Xo,ot)}}oe.needsUpdate=!0,l.needsUpdate=!0,u.geometry.computeVertexNormals()}}const Aa={...qa,97:tn,98:uo,99:uo,100:V1,101:H1,102:j1,103:uo,106:tn,107:P1,108:A1};function _a(t,s=2){const{root:o,base:e}=tt("饮品 "+t.id),n=+t.id,r=E(e),a=s===2&&(n===97||n===98)?Sa(e,t):null,c=(Aa[n]||Wo)(r,t,s),f=n===108?null:ja(r,t,s),m=n===98?U1(r):null,i=oa(r,t,s),d=[99,103,104,105,106].includes(n)?Ma(r,t,s):null;return n===102&&s===2&&(o.userData.reviewCut=u=>D1(o,r,t,u)),n===104&&s===2&&(o.userData.reviewCut=u=>la(o,r,t,u)),o.userData.update=(u,l=0)=>{+u.id===n&&(r.rotation.z=u.tilt||0,a?.(u),c?.(u,l),i(u,l),m?.(u),f?.(u,l),d?.(u,l))},o.userData.setProgress=u=>{t.progress=u,zn(t),o.userData.update(t,0)},o.userData.update(t,0),o}const hn={73:Us,74:fr,75:Dr,76:qr,77:mr,78:br,79:Ir,80:i1,81:m1,82:b1,83:y1,84:w1};function Ra(t,s=2){kn(t);let o;if(hn[t.id])o=T1(hn[t.id](t,s),t,s);else if(t.id>=97&&t.id<=108)o=_a(t,s);else throw new RangeError("未知的餐品编号 "+t.id);return t.parentUid?Xs(o,t):B1(o,t,s)}function La(t,s=0){const o=+t.id;if(o===73&&s===0)return Ws();const{root:e,base:n}=tt("用过的包装");if(o===78)jn(n,1).position.set(0,5.64,0);else if(o===80)Bn(n,2);else if(o===82)In(n,1,!0).position.y=7.31;else return _1(o,s);return e}const Ua=Object.freeze(Object.defineProperty({__proto__:null,capacity:ls,cook:fs,cooked:us,drinkFinish:ps,drinkTick:ms,finishHint:ds,flip:hs,garnish:gs,impactPoint:vs,kitchenInit:kn,kitchenModel:Ra,kitchenSpecs:ue,kitchenWaste:La,liquidColor:at,pourInfo:Mn,recipeWork:zn,rollAngle:Lo,sip:xs,surfaceHeight:Te,transfer:bs},Symbol.toStringTag,{value:"Module"}));export{Gs as A,_a as B,Ua as C,nr as F,T as P,ie as a,Ks as b,Wa as c,Ra as d,be as e,X as f,E as g,He as h,Ls as i,se as j,La as k,ye as l,U as m,Rs as n,Ne as o,Es as p,je as q,Ot as r,Os as s,De as t,$1 as u,K1 as v,Gt as w,Z as x,Da as y,Q as z};
