import{e as ts,bn as os,c as ns,d as Wt,cT as yn,bY as Ao,M as ss,aR as Ve,bo as Gt,C as H,Q as Ot,G as Ro,bX as _o,bR as zo,aS as Kt,aT as le,bW as wn,V as ae,by as kt,cU as Lo,b9 as ge,b as Mt,cr as Bo,L as zt,bt as qn,aV as To,cV as rs,v as pt,D as ne,b5 as St,b1 as Ct,c6 as as,aU as kn,cW as Mn,cX as is,F as Io,cY as cs,cZ as ls,u as fs,o as zn,m as us,c_ as ms,c$ as so,d0 as ps,d1 as ds,a_ as Sn,bj as Cn,cq as hs,b7 as No}from"./menu-DJooTfpr.js";import{k as me,y as V,z as Wo,q as Ue,A as xe,b as it,p as Dn,x as gs,B as et,r as Fn,j as Pn,c as vs,h as xs,m as bs,d as ys,e as ws,u as qs,f as ks,g as Ms,i as zs,a as Ss,t as Cs}from"./pineapple-_d5cXDq-.js";import{v as qe,af as Ds,D as Fs,$ as Ps,J as ro,L as Vs,ak as js}from"./tail-DspZQydP.js";import{s as As,a as Rs,W as _s,D as Ls}from"./silverSpoon-BqeaphtC.js";const W=Math.PI,T=W*2,k=Math.sin,P=Math.cos,oe=(t=0,s=0,o=0)=>new ae(t,s,o),Z=(t,s,o)=>t+(s-t)*o;function ce(t){let s=t|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function Te(t){return t.userData.shared=!0,t}function X(t=null,s=0,o=0,e=0){const n=new Ro;return n.position.set(s,o,e),t&&t.add(n),n}function tt(t){const s=X(),o=X(s);return s.name=t,o.scale.setScalar(.001),{root:s,base:o}}function _e(t,s,o,e=0,n=0,r=0){if(s.removed?.includes(o))return null;const a=X(t,e,n,r);return a.userData.part=o,a.name="bite-"+o,a}function G(t,s=.45,o=0,e={}){const n=new ss({color:t,roughness:s,metalness:o,...e});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const ao=new Map;function J(t,s=.45,o=0){const e=[t,s,o].join();return ao.has(e)||ao.set(e,Te(G(t,s,o))),ao.get(e)}function U(t,s,o,e=0,n=0,r=0,a=0){const c=new ts(s,typeof o=="number"?J(o):o);return c.position.set(e,n,r),c.renderOrder=a,t?.add(c),c}function Re(t,s=48,o=0,e=T){return new ns(t.map(([n,r])=>new Wt(r,n)),s,o,e)}function we(t,s,o,e=48,n=0,r=0,a=0,c=0){return U(t,Re(o,e),s,n,r,a,c)}function se(t,s,o,e,n,r=48,a=0,c=0,u=0,p=6){const i=U(t,new _o(o,e,p,r),s,a,n,c,u);return i.rotation.x=-W/2,i}function Oe(t,s,o,e,n,r,a,c=18,u=0,p=o){return U(t,new zo(o,p,e,c),s,n,r,a,u)}function be(t,s,o,e,n,r=0,a=0,c=0,u=0,p=0,i=2){return U(t,u?new yn(o,e,n,i,u):new Ao(o,e,n),s,r,a,c,p)}const io=new Map;function Dt(t){return io.has(t)||io.set(t,Te(new wn(1,t,Math.max(4,Math.round(t*.68))))),io.get(t)}function We(t,s,o,e,n,r,a,c,u=12,p=0){const i=U(t,Dt(u),s,o,e,n,p);return i.scale.set(r,a,c),i}function Fe(t,s,o,e,n=18,r=6,a=!1,c=0){const u=new kt(o.map(p=>p.isVector3?p:oe(...p)),a);return U(t,new Lo(u,n,e,r,a),s,0,0,0,c)}function Ee(t,s,o,e){const n=new Kt;return n.setAttribute("position",new le(t,3)),s&&n.setIndex(s),o&&n.setAttribute("uv",new le(o,2)),e&&n.setAttribute("color",new le(e,3)),n.computeVertexNormals(),n}function Q(t,s,o,e=!1){const n=[],r=[],a=[];for(let c=0;c<=s;c++)for(let u=0;u<=t;u++){const p=u/t,i=c/s;if(n.push(...o(p,i,u,c)),a.push(p,i),u===t||c===s)continue;const d=c*(t+1)+u,m=d+1,f=d+t+1,l=f+1;e?r.push(d,f,m,m,f,l):r.push(d,m,f,m,l,f)}return Ee(n,r,a)}function Zt(t,s){const o=t.getAttribute("position");for(let e=0;e<o.count;e++){const n=s(o.getX(e),o.getY(e),o.getZ(e),e);o.setXYZ(e,...n)}return o.needsUpdate=!0,t.computeVertexNormals(),t}function ve(t,s,o,e=0){if(!o.length)return null;const n=os(o,!1);for(const r of o)r.userData.shared||r.dispose();return U(t,n,s,0,0,0,e)}function he(t,s,o,e,n=6,r=0,a=null){if(o<=0)return null;const c=a||Dt(n),u=c.getAttribute("position"),p=[],i=[],d=[],m=new Ve,f=new Ot,l=new Gt,h=oe(),g=oe(),b=oe(),x=new H;for(let v=0;v<o;v++){const y=e(v);if(!y)continue;const[w,q,M,z,C=z,S=z,D=0,F=0,A=0,j]=y,_=p.length/3;m.compose(h.set(w,q,M),f.setFromEuler(l.set(D,F,A)),g.set(z,C,S)),j!=null&&x.set(j);for(let I=0;I<u.count;I++)b.fromBufferAttribute(u,I).applyMatrix4(m),p.push(b.x,b.y,b.z),j!=null&&d.push(x.r,x.g,x.b);if(c.index)for(const I of c.index.array)i.push(I+_)}return p.length?U(t,Ee(p,i.length?i:null,null,d.length?d:null),s,0,0,0,r):null}function Bs(t,s,o,e=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=e;a++){const c=(r+a/e)*W/2;n.push([(r===0||r===3?1:-1)*(t*.5-o)+o*P(c),(r<2?1:-1)*(s*.5-o)+o*k(c)])}return n}function Jo(t,s,o,e=4){const n=o.map(([a,c,u,p])=>Bs(c,u,p,e).map(([i,d])=>[i,a,d])),r=n[0].length;return U(t,Q(r,n.length-1,(a,c,u,p)=>n[p][u%r],!0),s)}let Vt;function ot(){if(Vt)return Vt;const t=256,s=ce(18301),o=new Uint8Array(t*t*4),e=Float32Array.from({length:65536},s),n=(c,u)=>e[(c&255)+((u&255)<<8)];function r(c,u,p){const i=Math.floor(c/p),d=Math.floor(u/p),m=t/p-1;let f=c/p-i,l=u/p-d;return f=f*f*(3-2*f),l=l*l*(3-2*l),Z(Z(n(i,d),n(i+1&m,d),f),Z(n(i,d+1&m),n(i+1&m,d+1&m),f),l)}for(let c=0;c<t;c++)for(let u=0;u<t;u++){const p=(c*t+u)*4,i=r(u,c,16),d=r(u,c,8),m=r(u,c,4),f=r(u,c,2);o[p]=Math.round(255*(.35*i+.23*d+.21*m+.13*f+.08*s())),o[p+1]=Math.round(255*(.35*m+.35*f+.3*s())),o[p+2]=Math.round(255*s()),o[p+3]=255}const a=Te(new Mt(o,t,t));return a.generateMipmaps=!0,a.minFilter=Bo,a.magFilter=zt,a.wrapS=a.wrapT=qn,a.needsUpdate=!0,Vt=a,Vt}const So=new WeakMap,Ts=`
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
`,Is=`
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
`,Ns=`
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
`,Ws=`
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
`;function re(t,s={}){const{pine:o=!1,rough:e=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:c=1,dots:u=.14,roasted:p=null,grate:i=.75,pigment:d=1,char:m=1,fibre:f=0,cutAt:l=1e4,toast:h=.25,rate:g=1,extra:b={}}=s,x=G(t,e,n,b),v=p!=null,y=Is+(s.joint?s.joint+`
#endif
`:Ns),w={qField:{value:ot()},qTexture:{value:new ge(r,a,c,u)},qHeat:{value:new ge(0,0,0,0)},qStyle:{value:new ge(0,i,d,m)},qSection:{value:new ge(f,l,h,g)},qRoast:{value:new H(p??t)}};return v&&(w.qPoses={value:Array.from({length:8},()=>new ge)},w.qTime={value:Array.from({length:8},()=>new ge(0,0,0,0))},So.set(x,w)),x.customProgramCacheKey=()=>o?"isle38-pineapple":v?"isle38-searing-2":"isle38-grain-2",x.onBeforeCompile=q=>{Object.assign(q.uniforms,w);const M=(o?`#define HONEY_RING
`:"")+(v?`#define GRATE
`:"")+Ts;q.vertexShader=M+(v?`attribute vec3 qRest; attribute vec3 qN;
`:"")+q.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),q.fragmentShader=M+q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+y).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",Ws)},x}function Us(t,s,o){t.updateWorldMatrix(!0,!0);const e=new Ve().copy(t.matrixWorld).invert(),n=new Set;t.traverse(a=>{if(!a.isMesh||!So.has(a.material))return;n.add(So.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const c=a.geometry,u=new Ve().multiplyMatrices(e,a.matrixWorld),p=new To().getNormalMatrix(u);c.setAttribute("qRest",c.attributes.position.clone().applyMatrix4(u)),c.setAttribute("qN",c.attributes.normal.clone().applyNormalMatrix(p))});const r=me[s.id].faces;return a=>{if(!n.size)return;const c=a.heat,u=a.sears.length>8?[...a.sears].sort((p,i)=>i.d-p.d).slice(0,8):a.sears;for(const p of n){p.qStyle.value.x=r,p.qHeat.value.set(c[0],c[1]||0,c[2]||0,c[3]||0);for(let i=0;i<8;i++){const d=u[i];if(!d){p.qTime.value[i].set(0,0,0,0);continue}const m=r===4?d.f*W*.5:d.f===2?W*.5:d.f*W;p.qPoses.value[i].set(P(d.a),k(d.a),d.x,d.z),p.qTime.value[i].set(d.d,P(m),k(m),o[d.f]??0)}}}}const $t=t=>(t>>>0)%13;function Ys(t,s=1){const o=$t(t),e=ce(12733+o*7997),n=512,r=256,a=new Uint8Array(n*r*4/(s*s)),c=new Float32Array(n*r);function u(h,g,b,x){const v=Math.max(0,Math.floor(h-b-1)),y=Math.min(n-1,h+b+1),w=Math.max(0,Math.floor(g-b-1)),q=Math.min(r-1,g+b+1);for(let M=w;M<=q;M++)for(let z=v;z<=y;z++){const C=V((b+.8-Math.sqrt((z-h)*(z-h)+(M-g)*(M-g)))/1.5);c[M*n+z]=Math.max(c[M*n+z],x*C)}}function p(h,g,b,x,v,y,w){const q=b;let M=0;const z=1.12;for(let C=0;C<x;C+=z){M=M*.72+(e()-.5)*.55,b=Z(b,q,.082)+.25*M,h+=P(b)*z,g+=k(b)*z;const S=v*(1-C/x)**.72*(.76+.22*P(C*.13)+e()*.25);u(h,g,Math.max(.14,S),w),y>0&&C>4&&e()<.034&&p(h,g,b+(e()>.5?-1:1)*(.48+e()*.72),x*(.1+.38*e()),S*.48,y-1,w*.95)}}const i=r*(.55+e()*.14);p(n+2,i,W+.24,392,7.7,2,.99),p(n*.8,i-20,W+.94,163,5.6,2,.96),p(n*.67,i-39,W-.79,219,4.8,2,.96),p(n+5,r*.075,W-.03,540,9,2,.98),p(-5,r*.906,.04,560,8,2,.95);for(let h=0;h<60;h++)p(e()*n,e()*r,(e()>.52?-1:1)*(.22+e()*1.05),22+e()*96,.55+e()**2*3.1,1,.45+e()*.53);for(let h=0;h<108;h++){const g=(e()>.51?1:-1)*(.45+e()*.78);p(e()*n,e()*r,g,13+e()*47,.54+e()**2*1.64,1,.27+e()*.52)}for(let h=0;h<1e3;h++){const g=e()*n,b=e()*r,x=e()**4*1.35;x>.12&&u(g,b,x,.22+e()*.62)}const d=Array.from({length:4096},e),m=(h,g)=>d[h*13+g*67&4095];function f(h,g){const b=Math.floor(h),x=Math.floor(g),v=h-b,y=g-x;return Z(Z(m(b,x),m(b+1,x),v),Z(m(b,x+1),m(b+1,x+1),v),y)}const l=s>>1;for(let h=l;h<r;h+=s)for(let g=l;g<n;g+=s){const b=((h-l)*n/s+g-l)/s,x=g+3*f(.05*g,.052*h)+2*k(h*.19+g*.014),v=h+7*k(g*.027+h*.011)+4*f(g*.024,h*.057)+1.15*f(g*.15,h*.25),y=V(Math.round(h+(f(g*.09,h*.15)-.5)*3),0,r-1)*n+V(Math.round(g+(f(g*.16,h*.06)-.5)*3),0,n-1),w=.36*f(.018*x,.03*v)+.26*f(.037*x,.095*v)+.27*f(.09*x,.44*v)+.11*e(),q=.94*x+.32*v+21*f(.006*x,.009*v)+6*f(.021*x,.029*v),M=.12*x-.81*v+18*f(.012*x,.008*v),z=.52*f(.203*q,.051*M)+.29*f(.366*q,.126*M)+.13*f(.094*x,.39*v)+.06*e();let C=c[y];if(s>1){let S=0;for(let D=0;D<s;D++)for(let F=0;F<s;F++)S+=c[(h-l+D)*n+g-l+F];C=.8*S/(s*s)+.2*C}a[4*b]=Math.round(255*C),a[4*b+1]=Math.round(255*w),a[4*b+2]=Math.round(255*V(.866*z+.11*w+.024*c[y])),a[4*b+3]=Math.round(255*V(.39*f(g*.031,h*.043)+.323*f(x*.073,v*.089)+.201*f(v*.213,x*.191)+.086*e()))}return a}const Ut=new Map,Hs=t=>Ut.get($t(t))?.value.image.width!==512;function Es(t,s,o=1){const e=$t(t);let n=Ut.get(e);if(n?.value.image.width>=512/o)return n;const r=Te(new Mt(s,512/o,256/o));return r.generateMipmaps=!0,r.minFilter=Bo,r.magFilter=zt,r.wrapS=r.wrapT=rs,r.needsUpdate=!0,n?(n.value.dispose(),n.value=r):(n={value:r},Ut.set(e,n)),n}function Xs(t,s){const o=Ut.get($t(t.seed)),e=s<2&&!t.step&&(o||t.owner?.startsWith("stock:"));if(o&&(e||!Hs(t.seed)))return o;const n=e?4:1;return Es(t.seed,Ys(t.seed,n),n)}const Qo=`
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
`,Gs=`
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
`;function Os(t,s){const o=G(16777215,.34),e=Xs(t,s);o.envMapIntensity=.79;const n={uRoast:{value:new Wt},uHeld:{value:0},uShine:{value:0},uMuscle:e,uMoist:{value:ot()},uPoses:{value:Array.from({length:10},()=>new ge)},uMoisture:{value:new Wt(1,1)},uContact:{value:Array.from({length:10},()=>new ge)}};o.customProgramCacheKey=()=>"isle38-muscle-4",o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=`attribute float steakCut;
`+Qo+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),a.fragmentShader=Qo+a.fragmentShader.replace("#include <color_fragment>",Gs).replace("#include <normal_fragment_maps>",`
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
      `)};function r(a){n.uRoast.value.set(a.heat[0],a.heat[1]),n.uMoisture.value.fromArray(a.moisture),n.uHeld.value=a.step?(+a.held||0)*(a.face?-1:1):0,n.uShine.value=V(Math.max(...a.heat)*1.05)*a.fat;const c=a.sears.length>10?[...a.sears].sort((u,p)=>p.d-u.d).slice(0,10):a.sears;for(let u=0;u<10;u++){const p=c[u];p&&n.uPoses.value[u].set(P(p.a),k(p.a),p.x,p.z),n.uContact.value[u].set(p?.d||0,p?.f||0,p?.sx||1,p?.sz||1)}}return r(t),{m:o,update:r,sag:n.uHeld}}function Co(t,s,o){const e=t%77,n=3.42*Math.exp(-((s-.653-.034*P(e))**2)/.0061)*V(.61+.64*o),r=1.83*Math.exp(-((s-.278)**2)/.008)*V(.33-.7*o),c=(18.92+5.61*s+1.76*k(s*7+e)+.82*qe(6.14*s,o*1.08,e)+r-n)*o+2.07*k(6*s+e)+.67*k(17*s+o*5+e)+.73*qe(12*s,o*3,e)+.35*qe(24*s,o*6,e+5.3);let u=-55.5+111*s;const p=Math.max(0,1-Math.abs(s-.5)*2),i=Math.max(0,Math.abs(o)-.69)/.31,d=Math.max(0,1-Math.abs(o-.21)*4.18);return u+=((.84*k(4*o+e)+2.21*o+7.16*d)*(1-s)+1.16*k(7*o)*s)*(1-p),u+=Math.sign(.5-s)*i*i*4*(1-p)**4,[u,c]}function Do(t,s,o){const e=o%37,n=V((Math.abs(s)-12-.042*t)/8),r=Math.exp(-(((t+.28*s-11)*.151)**2));return 5.29+.523*k(.076*t+.063*s+e)+.381*k(.12*s-.05*t+e)+.669*qe(t*.091,s*.137,e)+.118*qe(t*.24,s*.31,e+.45)+(1.053+.435*k(.274*t+e))*n-.761*r*(1-n)}function Ks(t,s,o,e,n){const r=e*.5,a=r+.5,c=[5,14,38][n],u=[8,17,43][n],p=[2,4,8][n],i=[],d=[],m=[],f=[];function l(v,y,w,q=!1){f.push([v,y,q]);const M=i.length/3;for(let z=0;z<=y;z++)for(let C=0;C<=v;C++){const[S,D,F]=w(C/v,z/y),[A,j]=Co(o,S,D),_=V(Math.min(S,1-S)*24.3),I=V((1-Math.abs(D))*5.87),Y=2.18*(1-Math.min(_,I))**1.61,L=Do(A,j,o),R=.29*k(.53*A+.39*j+.29*F)+.27*P(.31*A-.71*j+1.24*F)+.22*k(.19*A+.26*j),N=(L-Y)*F+.16*k(.24*A+.17*j),K=Math.max(0,1-F*F)**.64,E=A+(1-_)*K*Math.sign(S-.5)*(1.18+R),O=F-.2*k(A*.089+o%6),te=Math.exp(-((A-19+3*F)**2)/14)-.39*Math.exp(-((A-27-2*F)**2)/25),ee=.46*P(.73*A+.2*o+1.39*F)*V(.6-S)+.57*k(.369*A-1.96*F+.4*o),fe=.822*Math.exp(-(O*O)/.053)+.68*te,ye=j+(1-I)*K*Math.sign(D)*(1.966+R+.54*ee-fe);if(i.push(E,N,ye),d.push((E+56)/112,(ye+27+N*.5)/54),C===v||z===y)continue;const ue=M+(v+1)*z+C,de=ue+1,pe=ue+v+1,je=pe+1;q?m.push(ue,pe,de,de,pe,je):m.push(ue,de,pe,de,je,pe)}}for(const v of[-1,1])l(c,u,(y,w)=>[Z(r,a,y),w*2-1,v],v>0),l(c,p,(y,w)=>[Z(r,a,y),v,w*2-1],v<0);l(u,p,(v,y)=>[e?a:r,v*2-1,y*2-1],!!e);const h=m.length,g=i.length/3;l(u,p,(v,y)=>[.5,v*2-1,y*2-1],!e);const b=Ee(i,m,d),x=new Uint8Array(i.length/3);if(x.fill(255,g),b.setAttribute("steakCut",new St(x,1,!0)),b.userData.exterior=h,n===2&&Object.assign(b.userData,{count:h,motionGrid:f}),n){const v=b.attributes.normal,y=new Map,w=new ae,q=new ae;for(let M=0;M<i.length;M+=3){if(Math.abs(i[M])<.001)continue;const z=Math.round(i[M]*10)+","+Math.round(i[M+1]*10)+","+Math.round(i[M+2]*10),C=y.get(z);C?C.push(M/3):y.set(z,[M/3])}for(const M of y.values())if(!(M.length<2)){w.set(0,0,0);for(const z of M)w.add(q.fromBufferAttribute(v,z));w.normalize();for(const z of M)v.setXYZ(z,w.x,w.y,w.z)}}return U(t,b,s)}function Vn(t,s,o=!1){const e=X(t),n=J(10081724,.29);if(Jo(e,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){Jo(e,J(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])be(e,J(8568739,.38),94,.85,1,0,3.57,r,.3);if(o){const r=ce(1723);he(e,G(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return e}function jn(t,s,o=!1){const e=X(t),n=G(15268340,.09,.39,{transparent:!0,opacity:.15,side:ne,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=m=>{m.vertexShader=`varying vec2 kUV;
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
    `)};const r=X(e);be(r,J(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let m=0;m<(s?3:1);m++)be(r,16775145,.52,.28,7,1+m*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,c=s?9:3,u=U(e,Q(a,c,()=>[0,0,0],!0),n,0,0,0,9);u.frustumCulled=!1,u.userData.handle="peel";const p=U(e,Q(a,1,()=>[0,0,0],!0),G(16318460,.13,.19,{transparent:!0,opacity:.65,side:ne}),0,0,0,10);p.frustumCulled=!1;let i=-1;function d(m){const f=o?1:V(m);if(i===f)return;i=f;function l(h,g){const b=1-f,x=(g-.5)*73,v=126-4.5*Math.max(0,Math.abs(g-.5)*10-4)**2,y=o?21:0;if(h<=b){const D=Math.max(0,Math.abs(g-.5)*2-.57)*Math.max(0,Math.abs(h-.5)*2-.7),F=.161*k(13.25*h+4.61*g)*k(8.41*g)+2.45*D*P(81.82*g+37.15*h);return[(h-.5)*v,19.55+k(W*h)*(.34*k(5*g)-.8)+F,x]}const w=(h-b)*v,q=7.2+.025*w,M=(b-.5)*v,z=w/q,C=q*k(z),S=q*(1-P(z));return[M+C-w*.09+y,19.7+S+k(x*.9+w*.3)*f*.62-(o?15:0),x]}for(const[h,g,b]of[[u,c,!1],[p,1,!0]]){const x=h.geometry.attributes.position;for(let v=0;v<=g;v++)for(let y=0;y<=a;y++)x.setXYZ(v*(a+1)+y,...l(y/a,b?.986+.014*v:v/c));x.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere()}r.position.set(...l(1,.81)),r.rotation.z=f*126/(7.2+.025*f*126)}return d(0),d}function Zs(t=2){const{root:s,base:o}=tt("薄荷色生食托 · 余膜");return Vn(o,t,!0),jn(o,t,!0),s}function en(t,s){const o=t.onBeforeCompile,e=t.customProgramCacheKey();return t.customProgramCacheKey=()=>e+"-flex",t.onBeforeCompile=n=>{o(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},t}function tn(t,s,o){const e=X(t),{m:n,update:r,sag:a}=Os(s,o),c=[],u=[];for(let d=0;d<2;d++){const m=_e(e,s,d);if(!m)continue;const f=Ks(m,n,s.seed,d,o);if(f.userData.preserved=!0,s.removed?.length){const l=f.geometry.attributes.position;for(let h=0;h<l.count;h++){const g=l.getX(h),b=l.getY(h),x=l.getZ(h),v=V(1-Math.abs(g)*.32);if(v===0)continue;const y=.412+.262*qe(.86,b*.39,x*.33)+.316*qe(1.63,b*.15,x*.063);l.setX(h,g+(d?1:-1)*v*(y+.36*V((Math.abs(b)-3)*.4))),l.setY(h,b*(1-.042*v))}f.geometry.computeVertexNormals()}if(u.push(f),o>0){const l=ce(s.seed+193*d);he(m,en(G(16768931,.49),a),o===2?8:3,()=>{const[h,g]=Co(s.seed,d*.5+(d===0?.29:.015)+l()*.19,l()*.47-.236);return[h,Do(h,g,s.seed)+.19,g,.55,.31,1.28,l()*.2,l()*W,l()*.26]},6);for(let h=0;h<2;h++){const g=he(m,en(Qs(),a),o===2?15:4,()=>{const[b,x]=Co(s.seed,d*.5+.03+l()*.43,l()*1.55-.775),v=.17+l()**2*.73;return[b,(Do(b,x,s.seed)+.062)*(h?1:-1)+.16*k(.24*b+.17*x),x,v*1.19,.325*v,v*.759,0,l()*W]},6,3);c.push({drops:g,k:h})}}}if(u.length===2){Js(u[0],u[1]);for(const d of u)d.geometry.setDrawRange(0,d.geometry.userData.exterior);t.userData.openCut=()=>{for(const d of u)d.geometry.setDrawRange(0,1/0)}}const p=[0,0];if(s.step)for(const d of u){d.geometry.computeBoundingBox();const{min:m,max:f}=d.geometry.boundingBox;p[0]=Math.max(p[0],-m.y),p[1]=Math.max(p[1],f.y)}let i=0;return t.userData.lift=d=>{a.value=i*d},d=>{i=d.step?d.face?-1:1:0,r(d);const m=V((d.heat[0]+d.heat[1])*.5);e.rotation.x=Wo(d),e.scale.set(1-.05*m,1+.065*m,1-.085*m),e.position.y=s.step?p[d.face?1:0]*e.scale.y:7.07+.42*m;for(const{drops:f,k:l}of c)f.visible=d.heat[l]>.145,f.material.opacity=V((d.heat[l]-.14)*1.42,0,.81)*V(d.fat*2.62)}}function $s(t,s=2){const{root:o,base:e}=tt("雪花牛小排");if(t.displayStack){for(let u=0;u<3;u++){const p=X(e,(1-u)*8,3.2+u*10.7,(1-u)*29);p.rotation.y=(u-1)*.16,p.rotation.x=.129+.05*u;const i={...t,seed:t.seed+u};tn(p,i,Math.min(1,s))(i)}return o}const n=X(e),r=tn(n,t,s);s===2&&t.step&&(o.userData.reviewCut=u=>pt(o,p=>!p.userData.fx,u,p=>p.geometry.attributes.steakCut?({steakCut:i},d)=>{i.buf[d]=255}:null)),o.userData.biteEffect=n.userData.openCut,o.userData.lift=n.userData.lift;const a=!t.step;let c;return a&&(Vn(e,s),c=jn(e,s),n.position.y=3.55,o.userData.setProgress=c),o.userData.update=u=>{+u.id==73&&(r(u),c&&c(u.progress||0))},o.userData.update(t),o}function Js(t,s){const o=new Map,e=new ae,n=new ae;for(const r of[t,s]){const{position:a,normal:c}=r.geometry.attributes;for(let u=0;u<a.count;u++){if(Math.abs(a.getX(u))>.002||Math.abs(c.getX(u))>.72)continue;const p=Math.round(a.getY(u)*1e3)+","+Math.round(a.getZ(u)*1e3);if(r===t)o.set(p,[c,u]);else if(o.has(p)){const[i,d]=o.get(p);e.fromBufferAttribute(c,u).add(n.fromBufferAttribute(i,d)).normalize(),i.setXYZ(d,e.x,e.y,e.z),c.setXYZ(u,e.x,e.y,e.z)}}}}function Qs(){const t=G(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return t.customProgramCacheKey=()=>"isle38-beef-fat",t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},t}const Yt=new WeakMap,vt=8;function J1(t,s,o,e=!1){if(!o||t.step||!Number.isFinite(o.x+o.z))return;const n=Math.cos(s.angle),r=Math.sin(s.angle),a=(o.x-s.x)*1e3,c=(o.z-s.z)*1e3,u=(a*n-c*r)/.93,p=(a*r+c*n)*(t.face?-1:1)/.92,i=Math.max(1,Math.hypot((u-2)/32,(p-1)/18)),d=[Math.round(2+(u-2)/i),Math.round(1+(p-1)/i)],m=e?d:Yt.get(t)?.end??d;Yt.set(t,{from:m,end:d})}function Fo(t){return[[-11,-5],[-8,3],[-3,6],[-1,-3],[3,1],[6,5],[8,-2],[12,-5]][t]}function Q1(t,s){const o=t.negi74??(t.negi74=[]),e=Yt.get(t);for(let n=o.length;n<vt;n++){const r=(n+.126)/vt;if(t.progress<r)break;let a;if(e&&r>=s){const c=Math.min(1,(r-s)/Math.max(1e-4,t.progress-s));a=e.from.map((u,p)=>Math.round(u+(e.end[p]-u)*c))}o.push(a??Fo(n))}e&&(e.from=e.end),t.progress>=1&&Yt.delete(t)}function er(t,s){const o=[];function e(n){if(n.visible){if(n.userData.part===s){o.push(n);return}for(const r of n.children)e(r)}}return e(t),o}function ei(t,s){const o=new Ct;t.updateWorldMatrix(!0,!0);const e=new Ve().copy(t.matrixWorld).invert(),n=new Ve,r=new ae;for(const u of er(t,s))u.traverseVisible(p=>{if(!p.geometry||p.userData.fx)return;n.multiplyMatrices(e,p.matrixWorld);const i=p.geometry.attributes.position;for(let d=0;d<i.count;d++)p.isMesh?p.getVertexPosition(d,r):r.fromBufferAttribute(i,d),o.expandByPoint(r.applyMatrix4(n))});if(o.isEmpty())return null;const a=o.getCenter(new ae),c=o.getSize(new ae);return{center:{x:a.x,y:o.min.y,z:a.z},size:[c.x,c.z,c.y].map(u=>Math.max(.002,u))}}function tr(t,s){const o=new Ro;if(o.name=t.name+" · 分切",s.empty)return o;function e(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const c of[...a.children])e(c)||a.remove(c);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!e(t))return o;const n=new Ct;t.updateWorldMatrix(!0,!0);const r=new ae;if(t.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let c=0;c<a.geometry.attributes.position.count;c++)a.isMesh?a.getVertexPosition(c,r):r.fromBufferAttribute(a.geometry.attributes.position,c),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);t.position.set(-a.x,-n.min.y,-a.z)}return o.add(t),o.userData={...t.userData},o}function or(t){const s=Math.max(.27,Math.hypot(t.vx,t.vy,t.vz));return V(Math.sqrt(t.rate*1e-6/(Math.PI*s)),.001,.009)}function nr(t=!1){const s=G(16755752,.14,.017,{side:ne,transparent:!0,opacity:.97,envMapIntensity:1.21}),o=new ge,e=new ge,n=new ge(0,1,1,Number(t));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,c=1)=>{const u=r.color??16753178,p=u===14349311||u===14349815,i=u>>>16&255,d=u>>>8&255,m=u&255,f=V((i-m-73)/142)*V((d-60)/71);s.color.setHex(u),s.opacity=p?.54:.945,s.emissive.copy(s.color).multiplyScalar(p?.064:.156),o.set(r.x||0,r.y||0,r.z||0,a||0),e.set(r.vx||0,r.vy||0,r.vz||0,V((r.rate||0)/98)),n.set(Number(p),f,c,Number(t))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:o},r.uniforms.uJetVelocity={value:e},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:ot()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const An=[[1.31,.341,.002,.972,1.53],[.711,.867,.941,.118,.076],[.734,.211,.026,.635,1.1],[.51,.0012,.014,.995,2.71],[1.12,.21,.117,.568,1.34],[.928,.898,.746,.24,.261],[.953,.822,.658,.991,1.66],[.47,.149,.041,.931,1.26],[.227,.348,.038,.953,2.59],[.131,.022,.005,.918,3.86],[.575,.196,.417,.972,1.96],[.337,.092,.023,.945,1.82]],{min:mt,max:xt,sqrt:co,round:sr}=Math;function rr(t){let s=0,o=0,e=0,n=0,r=0,a=0;for(let m=0;m<12;m++){const f=t[m]||0;if(!f)continue;const l=An[m],h=f*l[4];r+=h,s+=f,o+=l[0]*h,e+=l[1]*h,n+=l[2]*h,a+=l[3]*f}if(s<=0)return[1,1,1,0];const c=(t[1]+t[5]*.68)/s,u=(t[6]+t[7]+t[8]+t[10]+t[11])/s,p=mt(.998,a/s+.307*co(xt(0,c*(1-c)))+.288*co(xt(0,u*(1-u)))),i=1+mt(.187,.28*c),d=m=>co(xt(0,mt(1,m*i/(1.5*r))));return[d(o),d(e),d(n),p]}const jt=192,ar=t=>t.reduce((s,o)=>s+o,0);function ir(t){let s;const o=new Uint8Array(4*jt),e=new Mt(o,jt,1);e.minFilter=e.magFilter=zt;const n={cordial:{value:e},veils:{value:ot()},eddy:{value:new ae},limeAt:{value:new ge},limeAxis:{value:new ae}};let r,a,c,u,p,i,d;function m(l){const h=l.strata||[An.map((y,w)=>l.liquid[97+w]||0)],g=h.map(rr),b=Ue(l,0)*1e3-11,x=[];let v=0;for(const[y,w]of h.entries()){if(v+=ar(w),y===h.length-1)break;const q=v/l.ml,M=l.ice?Math.max(0,11.85*l.ice+q*l.ml-l.ml*.73)*Math.min(q/.82,1):0,z=v+mt(M,l.ice*11.85)+(l.lime?7.1*q:0);x.push((Ue({id:98,ml:z},0)*1e3-11)/b)}for(let y=0;y<jt;y++){const w=(y+.5)/jt,q=g[0].slice();for(let M=0;M<x.length;M++){const z=mt(.142,23/(b+40),.35*((x[M+1]??1)-(x[M-1]??0))),C=xt(0,mt(1,.5+.5*(w-x[M])/xt(z,.009))),S=C*C*(3-2*C);for(let D=0;D<4;D++)q[D]+=(g[M+1][D]-q[D])*S}for(let M=0;M<4;M++)o[y*4+M]=sr(255*q[M])}e.needsUpdate=!0}function f(l){l.lime&&!s&&(s=t?.getObjectByName("青柠薄轮"));const h=n.limeAt.value;s?.visible&&l.lime?(h.set(s.position.x,s.position.y,s.position.z,1),n.limeAxis.value.set(0,1,0).applyQuaternion(s.quaternion)):h.w=0,(r!==l||c!==l.ml||a!==l.strata||u!==l.ice||p!==l.lime||i!==l.sipCount||d!==l.churn)&&(m(l),r=l,a=l.strata,u=l.ice,p=l.lime,c=l.ml,i=l.sipCount,d=l.churn),n.eddy.value.set(l.jet||0,l.swirl||0,(l.strata?.length||1)-1)}return{uniforms:n,update:f,lens:e}}const cr=`
uniform sampler2D cordial;
uniform sampler2D veils;
uniform vec3 eddy;
uniform vec4 limeAt;
uniform vec3 limeAxis;
varying vec3 lookThrough;
`,lr=`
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
  // The liquid at the front of a highball has a much longer optical
  // path through its centre. Near the glass it picks up a darker card,
  // lit from the far side. Keep suspended pulp and dairy out of this wash.
  float sodaRay=cooler*smoothstep(.04,.574,uDye.y);
  float chord=sqrt(clamp(windowF,.0,1.));
  float pool=(.37+.63*chord)*sodaRay;
  float frosted=clamp(.59+.38*swirl.r+.24*rind.g-.15*leftFace,0.,1.);
  float lensHue=smoothstep(.17,.39,tint.a);
  float ruby=smoothstep(.035,.28,channel.r-channel.g)*lensHue;
  vec3 core=mix(vec3(.664,.793,.857),channel,lensHue);
  surface=mix(surface,core,sodaRay*(.537+.327*ruby));
  opacity+=sodaRay*(.037+.052*chord+.128*lensHue+.043*frosted);
  opacity=max(opacity,juiceCloud*.709);
  #ifndef SURFACE
    float lap=.2+.44*rind.g+.188*swirl.r;
    float innerEdge=1.-smoothstep(.098,.538,abs(depth-.44*lap));
    float shadowEdge=1.-smoothstep(.35,1.71,abs(depth-1.86-.55*lap));
    opacity+=sodaRay*(.19*shadowEdge+.17*innerEdge);
  #endif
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
`,fr=`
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
    vec3 eye=normalize(vViewPosition);
    vec3 refracted38=refract(-eye,normal,.75019);
    float wing38=smoothstep(.52,.954,abs(normal.x));
    float back38=1.-smoothstep(.014,.312,abs(refracted38.x-.128));
    float caustic38=smoothstep(.58,.939,.36*yWarp+.46*swirl.g+.52*rind.b);
    float nearRim=smoothstep(.388,.61,edge)*(1.-smoothstep(.63,.891,edge));
    float ribbon=pow(max(0.,1.-abs(normal.x+.61-.051*swirl.r)),12.);
    float tone38=.84+.22*back38+.22*ribbon-.26*wing38;
    vec3 pass38=mix(vec3(.64,.848,.95),vec3(1.19,.17,.09),ruby);
    vec3 light38=pass38*(.49+.54*lit);
    #ifdef ISLE_DINING
       light38*=1.-.166*tableHours.y-.343*tableHours.z;
    #endif
    outgoingLight*=mix(1.,tone38,sodaRay);
    outgoingLight+=light38*pool*(.092+.277*back38+.458*caustic38+.29*nearRim+.165*ribbon);
    outgoingLight+=channel*juiceCloud*(.11+.28*sunbeam+.134*ruby);
    outgoingLight=mix(outgoingLight,vec3(.044,.071,.076),sodaRay*.59*shadowEdge);
    outgoingLight+=sodaRay*innerEdge*(.136+.861*back38+.449*wing38)*vec3(.846,.929,1.);
  #else
    outgoingLight+=pool*(.104+.124*milk)*vec3(.59,.84,1.);
    outgoingLight+=sodaRay*meniscus*vec3(.07,.12,.147);
    diffuseColor.a=clamp(diffuseColor.a+.043*sodaRay,.0,.969);
  #endif
  // A lime held against the near wall only has a few millimetres of
  // soda in front. Intersect this ray with its actual moving cut plane.
  if(limeAt.w>.5&&cooler>.01){
    vec3 intoGlass=normalize(lookThrough);
    float cosToSlice=dot(limeAxis,intoGlass);
    vec3 toSlice=limeAt.xyz-vWetPos;
    float travel=dot(toSlice,limeAxis)*sign(cosToSlice)/max(.033,abs(cosToSlice));
    float radius=length(travel*intoGlass-toSlice);
    float hit=smoothstep(.05,.43,abs(cosToSlice))*(1.-smoothstep(18.93,22.77,radius));
    hit*=smoothstep(-2.,2.,travel)*(1.-smoothstep(5.,48.,travel));
    diffuseColor.a*=1.-hit*.846*cooler;
  }
`,{ceil:Xe,min:Se,max:ze,sqrt:dt,hypot:on,floor:Je,round:He}=Math,lt=t=>Se(1,ze(0,t)),ur=272,Ge=44,ft=new Map;class mr{constructor(s=ur){this.n=s,this.pitch=s/(Ge*2),this.bytes=new Uint8Array(4*s*s),this.back=new Uint8Array(4*s*s),this.mark=0}replay(s){const o=this.n+JSON.stringify(s.layers),e=ft.get(o);if(e)this.bytes.set(e);else{this.bytes.fill(0);for(const n of s.layers)this.stroke(n);s.layers.length&&this.remember(s)}return this.mark++,this}remember(s){const o=this.n+JSON.stringify(s.layers);ft.has(o)||(ft.size===9&&ft.delete(ft.keys().next().value),ft.set(o,this.bytes.slice()))}stroke(s,o=0){const{path:e,tool:n,size:r}=s;if(e?.length){if(!o){const[a,c]=e[0];n==="milk"?this.push(a,c,11.7*r,0,0):n!=="stylus"&&this.line(s,a,c,a,c,1)}for(let a=Math.max(1,o);a<e.length;a++){const[c,u,p=1]=e[a],[i,d]=e[a-1],m=c-i,f=u-d,l=on(m,f);if(!(l<.01))if(n==="milk"){const h=Se(19,Xe(l/2.86)),g=l/h,b=dt(g*(2.71+5.84*p)*(.5+.5*r));for(let x=1;x<=h;x++)this.push(i+m*x/h,d+f*x/h,b,m/l,f/l)}else if(n==="stylus"){const h=Se(27,Xe(l/2.13));for(let g=1;g<=h;g++)this.pull(i+m*g/h,d+f*g/h,m/h,f/h,p,r)}else this.line(s,i,d,c,u,p)}this.mark++}}copyRect(s,o,e,n){const r=this.n*4,a=this.bytes,c=this.back;for(let u=ze(e,0);u<=Se(this.n-1,n);u++){const p=r*u+ze(s,0)*4,i=r*u+Se(o+1,this.n)*4;c.set(a.subarray(p,i),p)}}fetch(s,o,e){const n=this.n,r=this.back,a=this.bytes;o=Se(n-1.002,ze(0,o)),e=Se(n-1.002,ze(0,e));const c=Je(o),u=Je(e),p=n*4,i=4*(c+n*u),d=i+p,m=o-c,f=e-u,l=(1-f)*(1-m),h=m*(1-f),g=(1-m)*f,b=m*f;for(let x=0;x<4;x++)a[s+x]=He(l*r[i+x]+h*r[i+x+4]+g*r[d+x]+b*r[d+x+4])}push(s,o,e,n,r){const a=this.n,c=this.pitch,u=(s+Ge)*c-.5,p=(o+Ge)*c-.5,i=e*c,d=i*2.81+c*3.72,m=i*i,f=ze(0,Je(u-d)),l=Se(a-1,Xe(u+d)),h=ze(0,Je(p-d)),g=Se(a-1,Xe(p+d));this.copyRect(f-2,l+2,h-2,g+2);const b=this.bytes,x=(.694+.062*e)*c,v=n!==0||r!==0;for(let y=h;y<=g;y++)for(let w=f;w<=l;w++){const q=w-u,M=y-p,z=4*(y*a+w),C=q*q+M*M;if(C>=d*d)continue;const S=n*q+r*M,D=r*q-n*M,F=dt(1e-5+C),A=lt(1-F/d),j=A*A*(3-2*A),_=v?dt(.78*D*D+1.42*S*S):F,I=j*Se(.947,1-dt(ze(0,1-2.37*m/(C+m*.71)))),B=i*.245*j;this.fetch(z,w-q*I-n*B,y-M*I-r*B);const Y=lt(.5+(i-_)/x),L=Y*Y*(3-2*Y),R=lt(1.32-2.41*Math.abs((_-i)/ze(c*2.1,.56*i)-.31));b[z]=He(b[z]*(1-L)*(1-(v?.438:.876)*R)+254*L),b[z+1]=He((b[z+1]+(105-b[z+1])*R)*(1-L)),b[z+2]=He(b[z+2]*(1-L)),b[z+3]=He(b[z+3]*(1-L))}}pull(s,o,e,n,r,a){const c=this.n,u=this.pitch,p=(s+Ge)*u-.5,i=(o+Ge)*u-.5,d=(2.51+1.34*r)*a*u,m=on(e,n),f=e/m,l=n/m,h=(m+7.21)*u+d*2.08,g=ze(0,Je(p-h)),b=Se(c-1,Xe(p+h)),x=ze(0,Je(i-h)),v=Se(c-1,Xe(i+h)),y=Xe(u*m)+2;this.copyRect(g-y,b+y,x-y,v+y);for(let w=x;w<=v;w++)for(let q=g;q<=b;q++){const M=(q-p)*f+(w-i)*l,z=(q-p)*l-(w-i)*f,C=z*z/(d*d)+M*M/(1.46*d+u*m)**2;if(C>5)continue;const S=u*(.486+.275*r)*ze(0,(1.037-.2*C)/(1+1.36*C));this.fetch(4*(w*c+q),q-e*S,w-n*S)}}line(s,o,e,n,r,a){const{tool:c,size:u}=s,p=c==="crema",i=c==="dust"||c==="matcha",d=this.n,m=this.pitch,f=m*u*(i?6.6:p?1.384:1.084)*(.46+.52*a),l=(o+Ge)*m-.5,h=(e+Ge)*m-.5,g=(n+Ge)*m-.5,b=(r+Ge)*m-.5,x=g-l,v=b-h,y=ze(1e-4,x*x+v*v),w=ze(0,Je(Se(l,g)-f-3)),q=Se(d-1,Xe(ze(l,g)+f+3)),M=ze(0,Je(Se(h,b)-f-3)),z=Se(d-1,Xe(ze(h,b)+f+3)),C=this.bytes;for(let S=M;S<=z;S++)for(let D=w;D<=q;D++){const F=lt(((D-l)*x+(S-h)*v)/y),A=dt((D-l-F*x)**2+(S-h-F*v)**2),j=4*(S*d+D);if(i){const _=lt(1-A/f),I=j+(c==="dust"?2:3);C[I]=ze(C[I],He(251*_**.54))}else{const _=lt(.5+(f-A)/(m*.632+.562)),I=_*_*(3-2*_);C[j]=He(C[j]*(1-I)+(p?0:254*I)),C[j+1]=He(C[j+1]*(1-I)),C[j+2]=He(C[j+2]*(1-I)),C[j+3]=He(C[j+3]*(1-I))}}}}function Jt(t,s,o,e,n,r,a,c,u=3,p=!1){const i=[],d=[],m=[],f=[],l=p&&a>=32?[]:null;function h(v,y,w,q,M){const z=i.length/3;l&&l.push([v,y,q]);for(let C=0;C<=y;C++)for(let S=0;S<=v;S++){const[D,F,A]=w(S/v,C/y),j=n(D,F,A);if(i.push(...j),r&&d.push(...r(D,F,A,M,j)),f.push(D,(F+1)*.5),S===v||C===y)continue;const _=z+C*(v+1)+S,I=_+1,B=_+v+1,Y=B+1;q?m.push(_,B,I,I,B,Y):m.push(_,I,B,I,Y,B)}}for(const v of[-1,1])h(a,c,(y,w)=>[Z(o,e,y),w*2-1,v],v>0,v),h(a,u,(y,w)=>[Z(o,e,y),v,w*2-1],v<0,2*v),(!p||(v<0?o===0:e===1))&&h(c,u,(y,w)=>[v>0?e:o,y*2-1,w*2-1],v>0,3*v);const g=m.length,b=i.length/3;p&&h(c,u,(v,y)=>[o===0?e:o,v*2-1,y*2-1],o===0,o===0?3:-3);const x=Ee(i,m,f,r?d:null);return p&&Object.assign(x.userData,{count:g,vertices:b}),l&&(x.userData.motionGrid=l),U(t,x,s)}function Rn(t){const s=new Map,o=oe(),e=oe();for(const n of t){let c=function(i){const d=Math.round(1e3*r.getX(i))+","+Math.round(1e3*r.getY(i))+","+Math.round(1e3*r.getZ(i));s.has(d)||s.set(d,[]),s.get(d).push([a,i])};const{position:r,normal:a}=n.attributes,{vertices:u,motionGrid:p}=n.userData;if(p){let i=0;for(const[d,m]of p){if(i>=u)break;for(let f=0;f<=m;f++){if(!f||f===m)for(let l=0;l<=d;l++)c(i+l);else c(i),c(i+d);i+=d+1}}}else for(let i=0;i<u;i++)c(i);t.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){o.set(0,0,0);for(const[r,a]of n)o.add(e.fromBufferAttribute(r,a));o.normalize();for(const[r,a]of n)r.setXYZ(a,o.x,o.y,o.z)}}function lo(t,s,o,e,n=26,r=5){const a=Q(n,r,(c,u)=>{const[p,i,d]=o(c),[m,f,l]=o(Math.max(0,c-.003)),[h,g,b]=o(Math.min(1,c+.003)),x=oe(h-m,g-f,b-l).normalize(),v=oe(-x.z,0,x.x).normalize(),y=oe().crossVectors(v,x).normalize(),w=typeof e=="function"?e(c):e;return oe(p,i,d).addScaledVector(v,w*P(u*T)).addScaledVector(y,w*k(u*T)).toArray()},!0);return U(t,a,s)}function Ke(t,s,o){const{root:e,base:n}=tt(s),r=X(n,0,o,0),a=[],c=[o,o,o,o];function u(){const p=[];r.traverse(f=>{f.geometry?.userData.vertices&&p.push(f.geometry)}),p.length&&(Rn(p),e.userData.biteEffect=()=>{for(const f of p)f.setDrawRange(0,1/0)});const i=Us(r,t,c),d=+t.id,m=new Ct().setFromObject(r,!0);if(!m.isEmpty()){const f=o-m.min.y*1e3,l=m.max.y*1e3-o,h=-m.min.z*1e3,g=m.max.z*1e3;c.splice(0,4,...d===76?[f,g,l,h]:[f,l,g,h])}return e.userData.update=(f,l=0)=>{if(+f.id!==d)return;const h=d===78&&f.face===2&&!f.grilling&&!f.held;r.rotation.x=h?0:Wo(f),r.position.y=c[h?0:f.face]??o,i(f);for(const g of a)g(f,l);if(d===74||d===76||d===77){const g=Math.abs(k(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(c[f.face]??o)*g}},e.userData.setProgress=f=>e.userData.update({...t,progress:f}),e.userData.update(t),e}return{root:e,base:n,body:r,finish:u,updates:a,rest:c}}function Ht(t,s,o,e=14,n=0,r=0,a=0){const c=we(t,s,o,e,n,r,a);return c.rotation.z=-W/2,c}function Ne(t,s,o=18,e=5){const n=new kt(t.map(r=>oe(...r)));return new Lo(n,o,s,e,!1)}const Qt=Te(as(new URL(""+new URL("lingual-B7NPYoXh.webp",import.meta.url).href,import.meta.url).href,195,87,81));Qt.name="牛舌 · 斜切肌束";Qt.colorSpace=kn;Qt.flipY=!1;const pr=`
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
`,{sin:nn,cos:fo,abs:bt,max:_n,min:dr}=Math,hr=t=>t*t;function $(t,s,o){const e=V((o-t)/(s-t));return e*e*(3-2*e)}function eo(t){return s=>{const o=s*(t.length-1),e=Math.min(t.length-2,Math.floor(o)),n=o-e,r=t[_n(e-1,0)],a=t[e],c=t[e+1],u=t[dr(e+2,t.length-1)],p=n*n*(3-2*n),i=.5*n*(1-n);return a.map((d,m)=>d+(c[m]-d)*p+i*((1-n)*(c[m]-r[m])-n*(u[m]-d)))}}const gr=`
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
`;function Uo(t,s=!1){const o=!t&&!s,e=re(16777215,{grain:o?.145:.287,wet:o?.334:.33,scale:1.147,dots:o?.029:.062,roasted:7418645,grate:s?.878:t?.948:1.17,pigment:.93,toast:.23,joint:o?pr:gr,extra:{vertexColors:!0,map:o?Qt:null}}),n=e.onBeforeCompile;return e.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":t?"lamb":"tongue"),e.onBeforeCompile=r=>{n(r),r.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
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
    `)},e}function Yo(t,s,o,e,n,r,a=!1){const c=[],u=[],p=new H(a?14255992:r?11352366:12407638),i=new H(16174762),d=new H;let m;const f=(x,v,y)=>(m=o(x,v,y),m.p),l=(x,v,y,w)=>{const q=bt(w)===3&&bt(.5-x)<1e-5;if(c.push(x,v,y,q?1:0),u.push(m.dent||0,m.fat||0,m.mark??.47),!r&&!a){const M=.952+.112*m.mark-.197*m.dent,z=.876+.192*bt(y)**4+.312*m.fat;return[M,M*z,M*z*.956]}return d.copy(p).lerp(i,m.fat||0).multiplyScalar(.811+.338*(m.mark??.47)-.419*(m.dent||0)).toArray()},h=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],g=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],b=Jt(t,s,e*.5,e*.5+.5,f,l,h,g,(a?[2,4,8]:[3,6,12])[n],!0);if(!a&&!r){const{position:x,uv:v}=b.geometry.attributes;for(let y=0;y<x.count;y++){const w=x.getX(y),q=x.getZ(y),M=x.getY(y);v.setXY(y,.5+(w-.412*M)/100,.5+(q+.81*M)/76)}}return b.geometry.setAttribute("seam",new le(u,3)),b.geometry.setAttribute("joint",new le(c,4)),b.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",b}function Ho(t,s){return s!==2||(t.userData.reviewCut=o=>pt(t,e=>!e.userData.fx,o,e=>e.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),t}function Ft(t,s,o){return(nn(.362*s+.076*o+.013*t)+.751*fo(.139*s-.597*o-.217*t))*.436+.261*fo(.856*s+.449*o)+.156*nn(.724*o-1.13*s)+.091*fo(1.786*s+.989*o)}function Eo(t,s,o){return _n($(.804,1,bt(s)),$(.879,1,bt(2*t-1)))*(1-.091*hr(o))}const{abs:Pe,sin:ke,cos:Le,max:sn,min:Lt}=Math;function vr(t){const s=eo([[-42,-1.9,3.2,3.67],[-39.6,-1.5,9.62,5.54],[-33,-.1,15.89,6.42],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.34,26.23,8.08],[25,-.57,24.57,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),o=t.seed%359*.017;return(e,n,r)=>{const[a,c,u,p]=s(e),i=Eo(e,n,r),d=1-r*r,f=(1-$(.014,.135,Pe(e-.5)))*(.873*ke(5.167*n+1.32*r+.415)+.577*Le(11.2*n-3.716*r)+.436*ke(29.817*n+.965*r)+.188*ke(41.62*n+5.371*r)),l=$(1e-4,.184,Lt(e,1-e)),h=a+f+l*n*(1.81*ke(5.32*e+o)+1.04*Le(n*3.43))+.64*i*d*(2*e-1),g=c+n*(u+.37*d*i)+.47*ke(h*.316+n*2.57)+.73*Le(h*.137+o*.73),b=Ft(o,h,g),x=Math.hypot((h-5+1.86*b)*.032,(g-2.7+.91*b+.126*h)*.045),v=Pe(x+.086*ke(g*.264+h*.051)+.037*Le(.371*h)-1),y=.253*(1-$(.001,.059,v))*$(.034,.78,ke(g*.132+.734)+.52*b)+.052*$(.69,.988,x)+.11*$(.887,.998,Pe(n))*(.51+.35*b),w=h+.347*g+.414*ke(.137*g)+.186*b,q=r>0?Lt(Pe(w+12),Pe(.67*(h+15.7)-.704*g+.21*b)+.043):Lt(Pe(w-4.84+.069*g),Pe(w-26.84-.142*g)+.095,Pe(w+19.52-.208*g)+.036),z=(r>0?1-$(7.8,19.6,Math.hypot(h+13.2,g+.37)):1-$(.389+.161*ke(.118*h),.938,Pe(n-.231*ke(h*.12))))*$(.274,.967,Pe(r)),C=(1-$(0,3.211+.45*b,q))**1.74*z,S=(1-$(0,1.78,q))**1.43*z,D=p-.817*i-.69*$(.896,1,Pe(n))+.136*b+.381*ke(.112*h+.243*g+o)+.14*Le(.095*h-.322*g),F=r*D+.162*b+.273*Le(h*.192-g*.086),A=Z(F,7.913+.14*(F-7.913),$(7.55,8.64,F)),j=.989*i*d;return{p:[h+.52*j*(2*e-1),A-.743*r*S,g+.38*j*n],dent:C,fat:y,mark:V(.592+.206*b-.254*i+.121*ke(g*.15+h*.057))}}}const Ln=(t,s)=>-t*(t>0?1.991:2.53)*s;function Bn(t,s,o){return(2.03*$(.813,.998,1-t)*(1.07+.39*s)+1.113*$(.896,.99,t)+.634*$(.835,.99,Pe(s)))*$(.048,.977,-o)}function xr(t){const s=t.map(o=>{const e=o.geometry,{position:n,normal:r,seam:a,joint:c}=e.attributes,u=n.array.slice(),p=r.array.slice();for(let i=0;i<n.count;i++){const d=c.getZ(i),m=Ln(d,a.getX(i))+Bn(c.getX(i),c.getY(i),d);n.setY(i,u[3*i+1]+m)}return e.computeVertexNormals(),{g:e,dry:u,n:p}});return Rn(s.map(o=>o.g)),s.map(({g:o,dry:e,n})=>{const{position:r,normal:a,joint:c}=o.attributes,u=[];for(let i=0;i<r.count;i++){const d=3*i,m=r.array[d+1]-e[d+1],f=a.array;(m!==0||Pe(f[d]-n[d])+Pe(f[d+1]-n[d+1])+Pe(f[d+2]-n[d+2])>1e-5)&&u.push(d,m,c.getZ(i)>0?1:0,f[d]-n[d],f[d+1]-n[d+1],f[d+2]-n[d+2])}r.array.set(e),a.array.set(n);const p=new Float32Array(u);return(i,d)=>{for(let m=0;m<p.length;m+=6){const f=p[m],l=p[m+2]?d:i;r.array[f+1]=e[f+1]+p[m+1]*l;for(let h=0;h<3;h++)a.array[f+h]=n[f+h]+p[m+3+h]*l}a.needsUpdate=r.needsUpdate=!0}})}function br(t){let s=0,o=0,e;return n=>{const r=n.heat,a=$(.091,1,r[0]),c=$(.091,1,r[1]);for(const u of t)u.userData.preserved=r[0]+r[1]>.145;if(!(s===a&&o===c)){s=a,o=c,e??(e=xr(t));for(const u of e)u(a,c)}}}function yr(t,s,o,e,n){const r=G(16777215,.403,0,{vertexColors:!0,side:ne});let a=-1,c=0;const u=[],p=[];function i(l,h,g,b){const x=new H(g).multiplyScalar(b),v=new Float32Array(h.attributes.position.count*3);for(let y=0;y<v.length;y+=3)x.toArray(v,y);h.setAttribute("color",new St(v,3)),l.push(h)}function d(l,h,g){let b=.5+(l-1.4)*.0085,x=h/23,v;for(let w=0;w<4;w++)b=V(b,s?.515:.088,s?.911:.485),x=V(x,-.8,.8),v=e(b,x,g),b+=(l-v.p[0])*.0077,x+=(h-v.p[2])*.036;const y=v.p[1]+Ln(g,v.dent)+Bn(b,x,g);return[v.p[0],y*g,v.p[2]]}function m(l,h,g,b){let[x,v]=h.negi74?.[g]??Fo(g);Number.isFinite(x+v)||([x,v]=Fo(g));const y=ce(o.seed+7041+103*g),w=n===2?10:6;for(let q=0;q<w;q++){const M=q>=4,z=T*y(),C=(M?12.4:7.94)*Math.sqrt(y()),S=x+ke(z)*C;if((S>1.4?1:0)!==s)continue;let[D,F,A]=d(S,v+Le(z)*C,b);if(M){const E=new Mn(.134+.421*y()**1.83,0);E.setIndex(Array.from({length:E.attributes.position.count},(O,te)=>te)),E.scale(1,.72,1.3).rotateY(g*1.373).translate(D,b*(F+.053),A),i(l,E,q===8&&g%2?7884065:16708045,.81+.11*y());continue}for(let E=0;E<6&&p.some(O=>(O.x-D)**2+(O.z-A)**2<5.64);E++){const O=z+2.37*E+.33*g,te=3.16+E*1.39;[D,F,A]=d(S+ke(O)*te,v+Le(z)*C+Le(O)*te,b)}const j=T*y(),_=1.16+.853*y(),I=q===1||q===3&&g%2,B=.48+.381*y(),Y=.093+.361*y(),L=Z(I?2.18:3.91,I?4.63:5.99,y());let R=F+B*.78;for(let E=0;E<4;E++){const O=j+L*(E+.13)/3.3,te=d(D+ke(O)*_,A+Le(O)*_,b)[1];R=sn(R,te+.68*B-Y*ke(O-1.23))}for(const E of p)(E.x-D)**2+(E.z-A)**2<7.1&&(R=sn(R,Lt(F+2.317,E.h+.791*B+.29)));const N=n===2?12:7,K=Q(N,7,(E,O,te)=>{const ee=j+E*L,fe=te===0||te===N?0:1,ye=Le(O*T)*B*fe,ue=_*(1+.093*Le(2*ee)+.076*ke(3*ee+j))+ke(O*T)*(I?.612:.36)*fe;return[D+ke(ee)*ue,b*(R+ye+Y*ke(ee-1.23)),A+Le(ee)*ue]},b>0);i(l,K,I?g%3?15723439:16444873:[7378220,11847219,7776562,10403129][(q+g)%4],.82+.18*y()),p.push({x:D,z:A,h:R})}}function f(){for(const{o:l}of u)l.removeFromParent(),l.geometry.dispose();u.length=p.length=0,c=0}return(l,h)=>{const g=l.step?vt:V(Math.floor(l.progress*vt+.874),0,vt),b=l.face?-1:1;if(l.heat[0]<.92||l.heat[1]<.92||g===0){c&&f();return}const x=a!==l.face;if((x||c>g||l.step&&u.length>1)&&f(),a=l.face,g>c){const v=[];for(;c<g;c++)m(v,l,c,b);if(v.length){const y=ve(t,r,v);y.name="葱白、青葱与海盐",u.push({o:y,birth:l.step||x&&g>1?-1:h||null})}}for(const v of u){if(v.birth===-1||!h)continue;v.birth??(v.birth=h);const y=V((h-v.birth)*7.6);v.o.position.y=b*12*(1-y*y),y>=1&&(v.birth=-1)}}}function wr(t,s=2){const{body:o,finish:e,updates:n}=Ke(t,"厚切牛舌",8.38),r=[],a=Uo(!1),c=vr(t);for(let u=0;u<2;u++){const p=_e(o,t,u);if(!p)continue;const i=Yo(p,a,c,u,s,!1);s>0&&r.push(i),s>0&&n.push(yr(p,u,t,c,s))}return r.length&&n.unshift(br(r)),n.push(u=>{const p=V((u.heat[0]+u.heat[1])*.51);o.rotation.z=u.held?.164:0,o.scale.set(1-.07*p,1+.047*p,1-.08*p)}),Ho(e(),s)}const{sin:Qe,cos:At,abs:Tn,max:uo}=Math,qr=eo([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),ut=(t,s)=>1-$(.17*s,s,Tn(t));function kr(t){const s=t%61*.237;return(o,e,n)=>{const[r,a,c,u]=qr(o),p=Eo(o,e,n),i=$(.768,1,Tn(e)),d=e*.441+s,m=r+1.984*e*At(10.27*o+d)+.17*Qe(13.331*e+o)+p*(1-n*n)*(o<.5?-1.2:1.2);let f=a+e*c+.481*Qe(m*.19+d)+.178*At(m*.568-.241*d)+.76*e*i*(1-n*n);const l=Ft(s,m,f);f+=.521*l*i+.179*l;const h=f-.288*m+1.83*Qe(.147*m+s)+.492*n+.675*l,g=e+.078*Qe(.19*m+d)+.064*l+.074*n,b=ut(h-6.117,2.266+1.37*Qe(.095*m))*.926,x=ut(h-2.39*Qe(.214*f)+6.619,1.73+.52*n)*.74,v=ut(.421*m+.764*f-.76*Qe(.14*m)+.36*l+6.711,1.286)*$(.42,.95,o),y=V(uo(b,x,v,.968*$(.476,.837,g),.66*$(.685,.923,-g))+.047*l),w=m+f*.288+.249*l,q=uo(ut(w+24.62,1.4),ut(w-4.624,1.908),ut(w-17.693,1.622))*$(.272,.941,e),M=-2.618*(1-$(.021,.247,o))*$(-.294,.782,e)-1.677*$(.743,.96,o)*$(.012,.92,-e)+.31*i*Qe(.271*m+.216*f),z=uo(1.073,u+.367*y-.946*p-.741*i+.312*l-.957*q),C=n*z+M+.181*l+.21*At(.327*f+.23*m),S=C>4.343?4.343+.115*(C-4.343):C;return{p:[m,S,f],dent:q,fat:y,mark:V(.537+.213*l+.263*y-.171*p+.121*At(.21*m+.221*f))}}}function Mr(t,s=2){const{body:o,finish:e,updates:n}=Ke(t,"柚子胡椒猪颈肉",5.32),r=kr(t.seed),a=Uo(!1,!0),c=G(16777215,.472,0,{vertexColors:!0});for(let u=0;u<2;u++){const p=_e(o,t,u);if(!p||(Yo(p,a,r,u,s,!1,!0),!s))continue;const i=ce(t.seed+217*u),d=he(p,c,s===2?17:7,m=>{const f=.131+1.347*(i()-.51),l=u*.5+.039+.415*i(),[h,g,b]=r(l,f,-1).p,x=.351+.871*i();return[h,g+.079,b,x*.514,.201+.22*i(),x*(.751+.683*i()),i()*.386,i()*T,i()*.172,[13736488,10262567,15059017,6768163,9610300][m%5]]},5);d.name="柚皮与青椒"}return n.push(u=>{const p=V((u.heat[0]+u.heat[1])*.547);o.scale.set(1-.084*p,1+.097*p,1-.126*p),o.rotation.z=(u.held||0)*.083}),Ho(e(),s)}const{sin:Me,cos:De,abs:mo,pow:zr,max:Bt}=Math;function Sr(t){const s=eo([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),o=t%43;return(e,n,r)=>{const[a,c,u,p]=s(e),i=1-$(.219,.53,e),d=Eo(e,n,r),m=1-r*r,f=a+n*(.981*Me(4.46*e+1.61*n)-3.47*$(.546,1,e))+(e>.5?1.17:-1.05)*m*d,l=u+.76*De(.37*f+.94*n)+.63*Me(f*.453+.067*o)+.32*De(1.27*f),h=c+n*(l+1.374*d*m)+.917*Me(f*.116+1.57*n),g=Ft(o,f,h),b=mo(n+.465-.138*Me(.087*f)-.021*g),x=mo(n-.713+.087*De(f*.14)-.013*g),v=.83*(1-$(0,.109,b))+.49*(1-$(0,.097,x)),y=1.123*d+.66*$(.737,1,mo(n)),w=p-.381+g*.604+.723*Me(.263*f+.102*h)-v-y,q=p-.271+.361*g-y-.571*De(.112*f-.219*h),M=r*Z(q,w,(r+1)*.5)+.864*i+.24*Me(.21*f),z=Z(M,-10.631+.088*(M+10.631),$(10.18,11.1,-M)),C=V((1-$(0,.089,b))*.516+(1-$(.01,.142,x))*.69+$(.816,1,n)*.628+.35*i*$(.21,.8,-n)),S=.47+.157*De(.17*f-.094*h)+.278*g-.173*d;return{p:[f,z,h],fat:C,dent:.539*v,mark:V(S)}}}function In(t,s){const o=t.attributes.normal,e=new ae,n=new ae;for(let r=0;r<s;r++){const a=r+o.count-s;e.fromBufferAttribute(o,r).add(n.fromBufferAttribute(o,a)).normalize(),o.setXYZ(r,e.x,e.y,e.z),o.setXYZ(a,e.x,e.y,e.z)}return t}function Cr(t,s,o,e){const n=[8,23,62][e],r=[7,14,27][e],a=[],c=new H(16768169),u=new H(12281666),p=Q(n,r,(f,l)=>{const h=T*l,g=.392+.577*f,[b,x,v]=o(g,1,0).p,y=f===0||f===1?0:zr(Me(Math.PI*f),.424),w=1+.031*Me(17*f+s.seed%8)+.022*De(f*19+h)+.029*De(f*41+2*h),q=y*(8.43+1.481*Me(Math.PI*f)+.57*De(f*9.26)),M=y*(3.614+2.24*Me(Math.PI*f)+.778*De(f*12.49)),z=Me(h),C=De(h),S=V(.189+.16*Me(f*29+2*C)+.11*Ft(2,b,v)+.172*(1-C));return a.push(...c.clone().lerp(u,S).toArray()),[b+.66*C*y+f*.37,x+q*z*w,v-1.14-1.699*y*Bt(0,z)+M*C*(1.034-.046*z)*w]});In(p,n+1),e===2&&(p.userData.motionGrid=[[n,r,!1]]),p.setAttribute("color",new le(a,3));const i=re(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});i.customProgramCacheKey=()=>"isle38-roasted-rind";const d=i.onBeforeCompile;i.onBeforeCompile=f=>{d(f),f.fragmentShader=f.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const m=U(t,p,i);m.name="煎过的脂盖"}function Dr(t,s,o){const e=[12,27,62][s],n=[8,13,23][s],r=[],a=new H(15782306),c=new H(10106914),u=Q(e,n,(m,f,l)=>{const h=f*T,g=-66.4+98.8*m,b=$(.27,.488,m),x=l===0||l===e?0:1,v=1+.097*Me(.19*g-.72)+.61*b+.47*Me(m*Math.PI+1.27)*b,y=1-.03*Me(m*T+.468),w=-4.19+.01187*Bt(0,-g-30)**2-.183*Bt(0,g+30)-.00183*Bt(0,g+30)**2,[q,M]=[Me(h),De(h)],z=x*(3.03+.328*De(h*3+.7))*v,C=x*(3.43+.451*De(2*h+.17))*v,S=V(.88*b+.06*Me(g*.457)+.29*(1-x));return r.push(...a.clone().lerp(c,S).multiplyScalar(.963+.081*De(h*4+g*.16)).toArray()),[g+(.911-.74*b)*M*z*.163,-.733+1.04*b+q*C*y,w+M*z]}),p=u.attributes.position;for(let m=0;m<=n;m++){const f=m*(e+1);p.setX(f+1,-66.18+.092*De(T*m/n))}u.computeVertexNormals(),In(u,e+1),s===2&&(u.userData.motionGrid=[[e,n,!1]]),u.setAttribute("color",new le(r,3));const i=re(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),d=i.onBeforeCompile;i.customProgramCacheKey=()=>"isle38-rib-bone",i.onBeforeCompile=m=>{d(m),m.fragmentShader=m.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},U(t,u,i).name="弧形肋骨"}function Fr(t,s,o,e,n){const r=[],a=ce(e+o*307),c=new H,u=new H(6844456),p=new H(3552537),i=(l,h,g,b,x)=>{const v=[],y=Q(n===2?12:7,n===2?7:5,(w,q)=>{const M=T*q,z=w===0||w===1?0:Me(w*Math.PI)**.487,C=s(l+g*w,h+b*w,1).p,S=x*z*De(M);return c.copy(p).lerp(u,.45+.43*Me(M)),v.push(...c.toArray()),[C[0]+S*b*2.76,C[1]+.268+x*.316*Me(M)*z+.478*w*w,C[2]-S*g*10.58]});y.setAttribute("color",new le(v,3)),r.push(y)},d=o?.574:.342,m=o?-.173:.33;i(d,m,.106,-.058,.281);for(let l=0;l<(o?6:4);l++){const h=l*.016;i(d+h,m-h*.61,.055+.032*a(),(l%2?-1:1)*(.124+.129*a()),.587+.17*a())}const f=re(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});ve(t,f,r).name="迷迭香嫩梢"}function Nn(t,s){const o=X(t,-47,0,0),e=G(16774105,.66,0,{side:ne});Ht(o,e,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])Ht(o,J(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return o.userData.handle="peel",o}function Pr(t,s=2){const{body:o,updates:e,finish:n}=Ke(t,"迷迭香羊排",11.1);if(!t.parentUid&&(Dr(o,s),t.step===0)){const u=Nn(o,s);e.push(p=>{const i=p.progress||0;u.position.set(-47-42*i,-.733+2.12*i,1.25+26.838*i),u.rotation.y=.459+.164*i,u.rotation.z=-.122*i})}const r=Sr(t.seed),a=Uo(!0);for(let u=0;u<2;u++){const p=_e(o,t,u);p&&(Yo(p,a,r,u,s,!0),s&&Fr(p,r,u,t.seed,s))}const c=_e(o,t,2);return c&&Cr(c,t,r,s),Ho(n(),s)}function Vr(t,s,o,e,n,r){const a=ce(s.seed+o*179),c=[12.53,13.2,12.56,12.47][o],u=a()*W,p=(f,l)=>Math.sign(f)*Math.pow(Math.abs(f),l),i=Q([8,14,28][r],[5,9,17][r],(f,l)=>{const h=f*T,g=(l-.5)*W,b=1+.041*k(4*h+u)+.055*k(6*h-4*g)+.027*P(11*h+5*g)+.024*k(14*h-9*g),x=c*p(P(g)*k(h),.49)*b,v=(12.2+2.7*jr(o))*p(P(g)*P(h),.61)*b,y=(12.9+1.7*P(u))*p(k(g),.53)*b;return[x+.08*v,y,v+.11*x]});U(t,i,e);const d=[],m=r===2?6:r?4:2;for(let f=0;f<m;f++){const l=-c*.65+c*1.35*(f+.36*(a()-.5))/(m-1),h=[];for(let g=0;g<=9;g++){const b=-.86+2.91*g/9+.31*a();h.push([l+.92*k(b*4+u),12.16*P(b)+.63*P(l*.64),12.03*k(b)])}d.push(Ne(h,1.95+a()*.67,r?12:6,r?6:4))}if(ve(t,n,d),r){const f=G(16768155,.53);he(t,f,r===2?13:5,()=>{const l=(a()-.5)*17,h=(a()-.5)*14;return[l,13.35+.46*P(l*.64)-h*h*.023,h,.47,.3,1.13,0,a()*W]},6)}}function jr(t){return[.36,.01,.33,.11][t]}function Ar(t,s=2){const{body:o,finish:e,updates:n}=Ke(t,"味噌鸡腿串",14.5),r=re(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=re(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),c=re(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!t.parentUid){const u=re(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});Ht(o,u,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),be(o,J(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let p=0;p<2;p++)be(o,J(10577972,.5),.64,3,4.9,76+p*2,0,0,.3)}for(let u=0;u<4;u++){const p=_e(o,t,u,[-59.5,-21.2,5.9,44.4][u],0,0);if(!p)continue;const i=X(p);if(i.rotation.x=[.08,-.28,.29,-.1][u],i.rotation.z=.075*P(t.seed+u),Vr(i,t,u,r,a,s),(u===0||u===2)&&(Ht(p,c,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const d=[];for(let m=0;m<4;m++){const f=m*W*.5+.17;d.push(Ne([[13.64,7.98*P(f),7.98*k(f)],[19,8.59*P(f),8.59*k(f)],[24.8,8.06*P(f),8.06*k(f)]],.26,6,4))}ve(p,re(9350978,{roasted:7754517}),d)}}return n.push(u=>{const p=V(u.heat.reduce((i,d)=>i+d,0)*.25);o.scale.set(1,1-.048*p,1-.077*p),o.position.y=14.54-.76*p}),e()}const po=new Map;function ie(t="wall",s=!1){const o=t+(s?"B":"F"),e=t==="through";if(!e&&po.has(o))return po.get(o);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076],fluted:[.18,.52,.34,.104]}[t],[r,a,c,u]=n,p=G(15267576,u,.07,{side:s?is:t==="rim"||t==="heavy"?ne:Io,transparent:!0,opacity:r,envMapIntensity:1.3});if(e&&(p.userData.lens={behind:{value:null},region:{value:new ge},uWaterLine:{value:new ge}}),p.customProgramCacheKey=()=>"isle38-crystal-7-"+o,p.onBeforeCompile=i=>{e&&(Object.assign(i.uniforms,p.userData.lens),i.vertexShader=`uniform vec4 uWaterLine; varying vec2 vWindow;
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
           vec2 bendXY=normal.xy*vec2(1.684+.352*grazing,.727-.37*grazing);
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
    `.replace("RIM",a.toFixed(3)).replace("SHINE",c.toFixed(3)))},t==="cold"){const i=p.onBeforeCompile;p.onBeforeCompile=d=>{i(d),d.vertexShader=`varying vec3 vBottle;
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
      `)}}return(t==="cut"||t==="fluted")&&(p.onBeforeCompile=i=>{i.vertexShader=`varying vec2 vFlute;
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
        #ifdef CRYSTAL_FLUTED
        // The ridges turn in and out of the window light. Keep the
        // valley dark even where the drink is a pale, clear highball.
        float glint=smoothstep(.23,.87,abs(incoming.x-.075))*smoothstep(-.696,.832,R.x);
        float flash=.49*glint+.51*bay;
        float crest=arc*smoothstep(.076,.55,R.x)+.39*line;
        float shadow=smoothstep(.261,.47,d)*smoothstep(-.038,.431,-R.x);
        vec3 gleam=mix(vec3(.029,.042,.052),probe,.164+flash*.62);
        outgoingLight=gleam+vec3(.821,.898,.978)*flash*(.21+crest*1.3);
        diffuseColor.a=(.039+.189*shadow+.058*line+flash*(.226+.267*crest))*smoothstep(.01,.173,vFlute.y);
        #else
        vec3 gleam=mix(vec3(.026,.071,.092),vec3(.93,.89,.79),.54+.36*R.x);
        outgoingLight=mix(gleam,probe,.34)+vec3(.582,.597,.552)*sheen;
        diffuseColor.a=clamp(.056+.302*line+.231*arc+.193*bay,.041,.573)*smoothstep(.0,.23,vFlute.y);
        #endif
        #include <opaque_fragment>
      `),t==="fluted"&&(i.fragmentShader=`#define CRYSTAL_FLUTED
`+i.fragmentShader)}),(t==="bubble"||t==="dew")&&(p.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),e||po.set(o,Te(p)),p}function Wn(t,s){const[o,e,n]=me[s].spout,r=me[s].rim*1e3;return Zt(t,(a,c,u)=>{const p=V((c-r+17)/17),i=Math.atan2(u,-a),d=p*p*Math.exp(-i*i*4.8);return[a+(o+me[s].radius*1e3)*d,c+d*(e-r),u+d*n]})}function to(t,s,o,e,n,r){const a=Re(o,e);if(r&&r(a),n>0){const m=n===2&&[97,98,99,103,105,106].includes(s),f=U(t,a,ie(m?"through":"back",!0),0,0,0,1);m&&(f.name="杯壁内侧")}const c=U(t,a,ie(),0,0,0,10),u=me[s],p=u.radius*1e3,i=u.rim*1e3,d=Re([[i-1.5,p+1.84],[i-.24,p+1.83],[i+.4,p+1.6],[i+.68,p+.96],[i+.5,p+.26],[i,p],[i-1.48,p]],e);if(r&&r(d),U(t,d,ie("rim"),0,0,0,11),n>0){const m=Re([[i-1.27,p],[i-.77,p]],e);r&&r(m),U(t,m,G(3693139,.19,.39,{transparent:!0,opacity:.56,side:ne}),0,0,0,12)}return c}let ho;function Pt(t,s,o,e,n,r,a=125){if(!o)return null;const c=ce(7961+s.seed);return ho||(ho=Te(new wn(1,6,3,0,T,0,W*.59).rotateX(W*.5))),he(t,ie("dew"),o===2?a:Math.round(a*.25),()=>{const u=c()*T,p=Z(n,r,c()),i=e(p)+.14,d=.19+c()**3*1.13;return[i*k(u),p,i*P(u),d*.91,d*(.94+c()*.46+.27*(d>1.19)),d*.64,0,u]},6,13,ho)}function go(t,s,o){const e=[18,36,72][o],n=+s.id,r=me[n].profile,a=to(t,n,r.map(([f,l])=>[f,l+1.88]),e,o),c=r[0][0],u=r[0][1],p=Re([[1.29,.001],[1.25,u-8],[.11,u-5],[.08,u-.54],[.83,u+.86],[2.05,u+1.52],[c,u+1.88],[c+.8,u],[c,.01]],e);if(U(t,p,ie("heavy"),0,0,0,2),o>0){se(t,ie("rim"),u+.2,.64,1.2,e,0,0,2),se(t,ie("rim"),u+.3,.68,c,e,0,0,2);const f=o===2?16:12,l=[],h=n===98?49:n===103?31:24;for(let g=0;g<f;g++){const b=g*T/f;l.push(Q(8,7,(x,v)=>{const y=Math.round(v*7),w=[.65,.93,1,.98,.93,.86,.62,.03][y],q=[1.26,4.62,c,h*.53,h*.82,h*.93,h,h+2.7][y],M=b+(x-.5)*T*.925/f*w,z=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(x*8)],S=(q<c?Z(u+1.27,u+1.91,q/c):xe(s,q)+1.94)+w*z*(1.29+.2*k(v*W));return[S*k(M),q,S*P(M)]}))}ve(t,ie(n===98?"fluted":"cut"),l,11)}const i=Pt(t,s,o,f=>xe(s,f)+1.88,14,me[n].rim*1e3-6,n===98?172:296),d=n===98&&t.getObjectByName("杯壁内侧")?.material?.userData?.lens?.uWaterLine.value,m=o===2&&n===98?ie("cold"):null;return f=>{const l=f.ml>0||f.ice>0||f.sipCount>0;i&&(i.visible=l),d&&d.set(k(f.tilt),P(f.tilt),f.ml?Ue(f)*1e3:0,f.ml>0?1:0),m&&(a.material=l?m:ie())}}function Rr(t,s,o){const e=me[s.id],[n,r,a]=e.spout,c=e.radius*1e3,u=e.rim*1e3,p=nr(!0),i=o?18:8,d=8,m=U(t,Q(i,d,()=>[0,0,0]),p,0,0,0,7.88);m.name="壶口回流",m.frustumCulled=!1,m.raycast=()=>{};const f=Array.from({length:4},()=>new ae),l=new cs(...f),h=new ae,g=new ae;return(b,x=0)=>{if(m.visible=b.ml>.005&&b.tilt>.35,!m.visible)return;const v=Dn(b);if(m.visible=v.rate>.1,!m.visible)return;const y=k(b.tilt),w=P(b.tilt),q=Math.max(.001,Math.hypot(v.vx,v.vy)),M=(w*v.vx+y*v.vy)/q,z=(w*v.vy-y*v.vx)/q,C=Ue(b)*1e3,S=or(v)*1e3,D=u-18,F=V((C-D*w)/y-.91*S,-c+2.1,-.42*c);f[0].set(F,D,0),f[1].set(-c+.27*S,u-1.72,.11),f[2].set(n-9.4*M,r-9.4*z,a),f[3].set(n+M*.95,r+z*.95,a);const A=m.geometry.attributes.position;for(let j=0;j<=i;j++){const _=j/i;l.getPoint(_,h),l.getTangent(_,g);const I=S*(.97+.043*k(x*24.1+7.31*_));for(let B=0;B<=d;B++){const Y=B*T/d,L=I*P(Y)*Z(.68,1,_*_),R=I*k(Y)*Z(1.31,1,_);A.setXYZ(B*(i+1)+j,h.x-g.y*L,h.y+g.x*L,h.z+R)}}A.needsUpdate=!0,m.geometry.computeVertexNormals(),p.userData.setFlow({...v,x:n*.001,y:r*.001,z:a*.001},x,1)}}function rn(t,s,o){const e=+s.id,n=[18,36,72][o],r=me[e].profile;to(t,e,r.map(([h,g])=>[h,g+1.88]),n,o,h=>Wn(h,e));const a=r[0][1],c=r[0][0];we(t,ie("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[c,a+1.88],[c+.86,a],[c,.01]],n,0,0,0,2),o&&se(t,ie("rim"),a-.47,.87,.88,n,0,0,2);const u=e===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(Fe(t,ie("heavy"),u,4.61,o?36:14,o===2?14:8,!1,10),o){Fe(t,ie("back"),u.map(([h,g,b])=>[h+.6,g,b]),2.86,24,8,!1,9);for(const[h,g,b]of[u[0],u.at(-1)])We(t,ie("heavy"),h,g,b,4.6,6.7,6.42,10,9)}const[p,i,d]=me[e].spout,m=Rr(t,s,o),f=X(t,p-.44,i+.28,d);let l;if(o&&(l=G(16752917,.19,.03,{transparent:!0,opacity:.62}),Fe(f,l,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),We(f,l,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),e===106){we(t,J(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),se(t,J(7225638,.62),35.2,.82,85,n),se(t,J(7225638,.62),33.5,.86,100,n);for(let h=0;h<5;h++){const g=20+h*9;U(t,Re([[g,xe(s,g)+2],[g+.76,xe(s,g+.76)+2]],9,-.14,.28),J(15195580,.32))}}return(h,g)=>{l&&(f.visible=h.lipWet>.006,f.visible&&(l.color.set(it(h)),l.opacity=.78*h.lipWet,f.scale.set(1,.77+.49*h.lipWet,.55+.46*h.lipWet))),m(h,g)}}function Xo(t,s,o){const e=me[s.id].profile,n=[16,36,64][o];to(t,+s.id,e.map(([c,u])=>[c,u+1.88]),n,o);const[r,a]=e[0];we(t,ie("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function _r(t,s,o){const e=ce(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][o],a=[6,15,33][o],c=X(t,0,-.72,0);c.name="扇贝 · 放射肋";function u(x,v,y){const w=(x-.5)*2,q=w*1.339+.014*k(7*x),M=P(T*n*x+.2*k(24*x)),z=70.2*(1-.51*Math.abs(w)**2.03)+1.08*M+.4*P(11*w),C=3.34+v*z,S=k(q)*(C+3.5),D=C*P(q)-33.5,F=V(Math.hypot(S*.0219,D*.025),0,1.3),j=(.45+.55*v)*(1.12*M+.22*P(T*n*2*x)+.13*k(17*x)),_=o>0?.12*k(v*61+x*4):0,I=3.15+9.8*F*F+j+_+(y<0?-1.72:0);return[S,I,D]}const p=re(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:ne}}),i=new H(16771023),d=new H(14719861),m=new H(13271146),f=new H(11227936);function l(x,v,y){const w=.5+.5*P(T*n*x+.2*k(24*x)),q=V((v-.77)*4.27),M=V(.47+.22*P(x*91)+.26*k(T*n*x)+.08*k(33*v)),z=(y>0?i:d).clone();y>0?z.lerp(f,q*(.19+.69*M)):z.lerp(m,.19+.35*M);const C=(.42+.49*w+.144*e()+.072*k(55*v))*(.66+.34*V(v*1.48));return z.multiplyScalar(C).toArray()}const h=[];for(const x of[-1,1]){const v=[],y=Q(r,a,(w,q)=>(v.push(...l(w,q,x)),u(w,q,x)),x>0);y.setAttribute("color",new le(v,3)),h.push(y)}for(const x of[0,1,2,3]){const v=[],y=Q(x<2?r:a,1,(w,q)=>{const M=x===2?0:x===3?1:w,z=x<2?x:w;return v.push(...l(M,z,1)),u(M,z,q>.5?1:-1)},x%2===0);y.setAttribute("color",new le(v,3)),h.push(y)}ve(c,p,h);const g=G(15912877,.37,0,{side:ne}),b=[];for(const x of[-1,1])b.push(Q(8,6,(v,y)=>{const w=x*(v*17.5+1.8),q=-35.7+y*(13-v*3)+.73*k(v*2.7);return[w,9.2+v*1.89+(1-y)*3.05+.26*k(v*23),q]},x>0));if(ve(c,g,b),be(c,J(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),o>0){const x=[];for(let y=0;y<=r;y++)x.push(u(y/r,1,-1));Fe(c,J(16767923,.34),x,.43,r,5);const v=G(10704935,.41);he(c,v,o===2?46:16,()=>{const y=e(),w=.72+e()*.23,[q,M,z]=u(y,w,1);return[q,M+.11,z,.19+e()*.52,.19,.35+e()*.48,0,(y-.5)*2.5]},5)}}function Lr(t,s,o){const e=_e(t,s,0,-3,6.88,3.21);if(!e)return()=>{};const n=ce(s.seed+215),r=[14,42,96][o],a=19.41,c=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],u=[],p=Q(r,c.length-1,(y,w,q,M)=>{const[z,C]=c[M],S=y*T,D=.45*k(3*S)+.38*k(7*S+w)+.22*k(14*S-w)+.26*k(31*S+w*.7),F=C*(1+.084*k(S)+D*.056),A=new H(16772314).multiplyScalar(.77+.14*(z/a)+.074*k(29*S+w)+.06*n());return u.push(...A.toArray()),[F*k(S),z+.12*k(6*S)*C/16,F*P(S)*.91]});p.setAttribute("color",new le(u,3));const i=re(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:ne}});U(e,p,i);const d=re(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:ne,vertexColors:!0}}),m=[],f=Q(r,[3,5,12][o],(y,w)=>{const q=T*y,M=(13.18+.52*k(5*q)+.32*P(17*q))*w,z=new H(16773072);return z.lerp(new H(10637587),V(.81*w**2+.14*k(11*q+w*2)+n()*.42)),m.push(...z.toArray()),[M*k(q),20.28-.94*w*w+.1*k(13*q)*w,M*P(q)*.91]},!0);f.setAttribute("color",new le(m,3));const l=U(e,f,d);if(o>0){const y=[];for(let w=0;w<(o===2?36:18);w++){const q=w/(o===2?36:18)*T,M=[];for(let z=3;z<9;z++){const[C,S]=c[z],D=z/(c.length-1),F=.45*k(3*q)+.38*k(7*q+D)+.22*k(14*q-D)+.26*k(31*q+D*.7),A=S*(1+.084*k(q)+F*.056);M.push(oe(A*k(q),C,A*P(q)*.91))}y.push(new Lo(new kt(M),6,.14,4,!1))}ve(e,G(15056792,.28),y)}const h=be(e,re(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);h.rotation.y=.26;const g=We(e,re(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),b=X(e,-5.2,20.74,-.83);if(he(b,G(16777215,.33,0,{vertexColors:!0}),o?17:6,y=>{const w=n()*T,q=n()*4;return[k(w)*q,n()*2.75,P(w)*q,1.14,.71,.58,n(),n()*W,n()-.5,[4945702,6521912,2444050,10201660][y%4]]},5),o===2){const y=[];for(let w=0;w<5;w++)y.push(new _o(n()*.47+1.1,.4,4,9).rotateX(W*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));ve(b,J(6591274,.34),y)}const x=new H(16774633),v=new H(16370059);return y=>{const w=y.heat[0],q=V(w*2.17),M=V((w-.29)*1.45);i.color.copy(x).lerp(v,M*.74),d.color.set(16777215).lerp(v,M*.63),l.visible=w>.36,h.visible=q<.99,h.scale.set(1-.34*q,1-q,1-.26*q),h.position.y=20.24+5.23*(1-q),g.visible=q>.14,g.scale.set(8+q*4,.35+.59*q,6+4*q),b.position.set(-6.4*(1-q)-2.1,20.61+.76*q,0),e.scale.set(1-.063*M,1-.045*M,1-.063*M)}}function Br(t,s,o){const e=_e(t,s,1);if(!e)return()=>{};const n=re(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:ne}}),r=[16,43,86][o],a=Q(r,8,(p,i)=>{const d=(-.68+p*1.64)*W,m=T*i,f=20.25+3.11*P(m)+k(d*3)+1.04*P(d*17);return[f*k(d)-2,8.86+k(m)*2.66+1.05*k(d*14),f*P(d)+2.93]});U(e,a,n);const c=We(e,re(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,o?18:8);c.rotation.y=.58;const u=new H(14844468);return p=>n.color.set(16366195).lerp(u,V(p.heat[0]))}function Tr(t,s,o){const e=ce(s.seed+83),n=X(t,0,0,2.6),r=re(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:ne}}),a=[16,28,54][o];U(n,Q(a,6,(p,i)=>{const d=p*T,m=i*(28.2+k(d*12)*.87);return[k(d)*m,.3*i**5+.06*P(d*7)*i,P(d)*m*.93]},!0),r,0,0,0,3);const c=X(n);he(c,G(16777215,.32,0,{vertexColors:!0}),[8,26,56][o],p=>{const i=e()*T,d=14+e()*12;return[k(i)*d,e()*1.22,P(i)*d*.93,.77+e()*1.16,.8+e()*.5,.63+e()*.65,e(),e()*W,e(),[16042616,16769451,15116113,13734978,7245097][p%5]]},5);const u=[];if(o>0)for(let p=0;p<(o===2?3:1);p++){const i=he(n,ie("dew"),o===2?24:16,()=>{const d=e()*T,m=17.1+e()*9.56,f=.34+e()**2*1.45;return[k(d)*m,.12,P(d)*m*.93,f,f*.69,f]},6,5);u.push(i)}return(p,i)=>{const d=V(p.heat[0]*2.28),m=V(p.temp*1.1+.23*d);n.scale.set(.69+.31*d,1,.69+.31*d),n.position.y=5.58+1.51*d,r.opacity=.49+.33*d;for(let h=0;h<u.length;h++)u[h].visible=d>.2&&m>.05,u[h].scale.y=.14+m*(.76+.69*k(i*(6+h)+3.1*h));const f=p.step?1:p.progress,l=p.removed?.length===2;c.position.y=.1+.29*d+(1-f)*16,c.visible=f>.02,c.scale.setScalar((.54+.46*f)*(l?.55:1)),n.scale.multiplyScalar(l?.57:1)}}function Ir(t,s=2){const{root:o,base:e}=tt("蒜香黄油扇贝");t.parentUid||_r(e,t,s);const n=X(e,0,t.parentUid?-6.73:0,0),r=[Lr(n,t,s),Br(n,t,s)];return t.parentUid||r.push(Tr(e,t,s)),o.userData.update=(a,c=0)=>{if(+a.id==75)for(const u of r)u(a,c)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function oo(t,s,o,e){const n=re(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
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
    `)},n}function qt(t,s){if(s.length!==4*t.attributes.position.count)throw Error("recipe coordinate count");return t.setAttribute("recipe",new le(s,4)),t}function Go(t,s,o=e=>!e.userData.fx){return s!==2||(t.userData.reviewCut=e=>pt(t,o,e,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),t}const Nr=`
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
`,Wr=`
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
`,Un={side:ne,vertexColors:!0},Ur=t=>oo("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:Un},Nr,t),Yr=()=>oo("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:Un},Wr);function Po(t,s){const o=t.attributes.uv,e=new Float32Array(4*o.count);for(let n=0;n<o.count;n++){const r=o.getX(n),a=o.getY(n);e.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return qt(t,e)}function Hr(t,s,o,e,n,r){const a=X(t,-45,0,-10.67);a.name="虾头 · 额剑与触须";const c=ce(s.seed+81);function u(m){return Math.max(.077,1-(m*2-1)**2)**.31*(12.9+2.41*m)+1.9*m**7}function p(m,f){const l=Math.exp(-22*Math.sin(f)**2)*Math.max(0,P(f)),h=u(m)*(.978+.012*k(5*f+m)+.028*k(3*f-3.46*m)-.045*Math.exp(-((m-.806)**2)/.00157)+.058*l),g=1.63*k(6.31*f+1.48)*Math.pow(m,6);return[-19+40*m+2.42*P(f)+g,h*P(f)-.4+1.19*l*(1-m),k(f)*h*.86]}const i=[],d=Q([8,14,27][o],[10,20,37][o],(m,f)=>{const l=f*T,h=new H(4547422);return h.lerp(new H(15458755),.832*V(.346-.79*P(l)+c()*.091)),h.lerp(new H(3947572),.48*V(1-Math.abs(m-.71)*19)),h.multiplyScalar(.882+.41*c()),i.push(...h.toArray()),p(m,l)},!0);o===2&&(d.userData.motionGrid=[[27,37,!0]]),d.setAttribute("color",new le(i,3)),U(a,Po(d,0),e);for(const m of[-1,1]){We(a,n,-12.7,4.3,6.72*m,3.36,2,2.5,o?12:6),We(a,J(2628880,.14,.35),-14,5,8.31*m,2.34,2.32,2.28,o?14:7),o&&We(a,J(16775382,.17),-14.62,6.33,9.69*m,.56,.51,.42,6),lo(a,r,(h=>g=>[-12-13.451*k(g*W)+52*g**1.78*h,2.91-13.82*k(g*W*.76),m*(6.7+15.3*k(g*W*.64)+2.13*g)])(1),h=>.75-.64*h,o===2?39:15,o?6:4),lo(a,n,h=>[-13-15*h,1.5-2.85*k(W*h),m*(5.2+10.4*h)],h=>.57-.43*h,o?14:7,5);const l=[];for(let h=0;h<5;h++){const g=-6.8+h*5.12+.84*c(),b=1.43+2.26*c(),x=1.67*c()+1.82,v=12.23+h*.91+.72*c(),y=new kt([oe(g,-3.8,6.61*m),oe(g+x,-6.53,10.51*m),oe(g+b+.4*h,-9.41,m*v),oe(g-5.7+.48*h,-12.16-c()*.83,m*(v+2.334)),oe(g-9.87-1.27*c(),-12.83,m*(v+6.717-.316*h)),oe(g-14.53+1.63*c(),-13.21,m*(v+6.483-.534*h))]),w=oe(),q=oe(),M=oe(),z=oe(),C=oe(0,1,0);l.push(Q(o===2?16:9,o?6:4,(S,D)=>{y.getPoint(S,z),y.getTangent(S,w),q.crossVectors(w,C).normalize(),M.crossVectors(w,q);const F=1-.974*S**1.67,A=1+.31*Math.exp(-((S-.386)**2)/.008),j=(.989-.043*h)*F*A;return z.addScaledVector(q,P(D*T)*j).addScaledVector(M,k(D*T)*j*.823).toArray()},!0))}ve(a,n,l)}if(lo(a,r,m=>[-7-21.7*m,8.31+4.8*m-.82*k(8*m),0],m=>2.2*(1-m)+.13,o?19:8,o?7:4),o>0){const m=[];for(let f=0;f<7;f++){const l=f/8,h=-7-21.7*l,g=8.31+4.8*l-.82*k(8*l);m.push(new ls(.73,3.5-l*1.18,5).rotateZ(.64).translate(h,g+1.52,0))}ve(a,r,m),he(a,G(8140834,.424),o===2?62:19,()=>{const f=.23+.55*c(),l=(c()-.5)*3.3;return[...p(f,l),.19+c()*.22,.151,.248]},5)}}const yt=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function Er(t,s,o,e,n,r){const a=[3,7,14][o],c=[9,18,32][o],u=[];for(let i=0;i<2;i++){let x=function(C,S=1,D=!1){const F=f.length/3,A=i*3+C/a,j=A/6,_=Math.min(5,Math.floor(A)),I=A-_;for(let B=0;B<c;B++){const Y=B*T/c,L=P(Y),R=k(Y),N=Ds(1-j,L,R,!0),K=qe(9*j,L*1.82,R*2.16),E=Z(n[_],n[_+1],I)-.692,O=j+.088*R+.021*K,te=Math.exp(-((O-.516)**2)/.0019)*V(.592-.55*R)+Math.exp(-((j-.219-.064*R)**2)/.0025)*V(.481+.55*R),ee=E*(.957+.111*K-.139*N-.114*te+.023*k(Y*2+j*8.1))*S,fe=R+.14*k(7.8*j)+.037*K,ye=ee*L-.118*ee*Math.exp(-25*fe*fe)*Math.max(0,L)+.117*ee*Math.max(0,-L)**5,ue=ee*R*.958+.023*ee*L*Math.sin(j*7.2),de=V((.382-L+.43*K)*.59+.318*N+.121*V(K+.24));f.push(0,ye+Z(yt[_],yt[_+1],I),0),g.push(.67+.12*de,.63-.073*de,.556-.174*de),b.push(j,L*S,R*S,D?1:0),h.push(j,B/c);const pe=S*S*(.34*K+.147*P(4.7*Y+3.13*j)+.33*N),je=D?(i?-1:1)*(1-S)*(.172+.352*qe(L*3*S,R*3*S,S*2.2)):0;m.push([_,I,ue,C===0||C===a*3?pe+je:0])}return F},v=function(C,S){for(let D=0;D<c;D++){const F=(D+1)%c;l.push(C+D,C+F,S+D,S+D,C+F,S+F)}},w=function(C,S){let D=x(C,1,!0);const F=o===2?6:3;for(let A=1;A<=F;A++){const j=x(C,1-A/F,!0);S?v(j,D):v(D,j),D=j}};const d=_e(t,s,i);if(!d)continue;const m=[],f=[],l=[],h=[],g=[],b=[];let y=x(0);for(let C=1;C<=a*3;C++){const S=x(C);v(y,S),y=S}w(i?a*3:0,!i);const q=l.length;w(i?0:a*3,!!i);const M=qt(Ee(f,l,h,g),b);!s.removed.length&&!s.parentUid&&M.setDrawRange(0,q);const z=U(d,M,e);z.name="柠檬虾肉",u.push({geo:M,samples:m,last:y})}let p=-1;return(i,d)=>{if(p!==i){p=i;for(const{geo:m,samples:f}of u){const l=m.attributes.position;for(let h=0;h<f.length;h++){const[g,b,x,v]=f[h],y=d[g],w=-y.rotation.y,q=.112+i*.179+g*.013,M=w+Z(g===0?0:(.013-q)*.5,g===5?0:q*.5,b);l.setX(h,y.position.x+r[g]*b*P(w)-x*k(M)+v*P(M)),l.setZ(h,y.position.z+r[g]*b*k(w)+x*P(M)+v*k(M))}l.needsUpdate=!0,m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox()}if(u.length===2){const m=u[0].geo.attributes.normal,f=u[1].geo.attributes.normal,l=oe(),h=oe();for(let g=0;g<c;g++){const b=g+u[0].last;l.fromBufferAttribute(m,b).add(h.fromBufferAttribute(f,g)).normalize(),m.setXYZ(b,l.x,l.y,l.z),f.setXYZ(g,l.x,l.y,l.z)}}}}}function Xr(t,s,o,e,n,r){const a=[];s.traverse(m=>{if(!m.geometry)return;const f=m.geometry.attributes.position;for(let l=0;l<f.count;l++)a.push(f.getX(l)*Math.tan(o),f.getY(l)+s.position.y,f.getZ(l))});function c(m){const f=P(m),l=k(m);let h=1/0;for(let g=0;g<a.length;g+=3)h=Math.min(h,a[g]+a[g+1]*f-a[g+2]*l);return h}const u=c(0),p=t.position.y,i=e*(1.182+.103*k(.27+n*2.51+.77*e));let d=0;return m=>{if(m===d)return;d=m;const f=i*m;t.rotation.x=f,t.position.y=p+Math.max(r*.171*m,u-c(f))}}function Gr(t,s,o,e,n,r,a){const c=[],u=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],p=[],i=[14.5,13.15,12.98,11.1,10.23,9];for(let f=0;f<6;f++){const l=X(t);l.name="腹节 "+(f+1),p.push(l);const h=i[f],g=v=>Z(u[f],u[f+1],v)+.68*k(W*v),b=u[f];if(l.rotation.z=Math.atan2(yt[f+1]-yt[f],h),s.parentUid)continue;const x=[];for(const v of[-1,1]){let M=function(C,S){const D=.63*Math.pow(1-S,1.38),F=k(W*C)*(.52+.48*D),A=v*(.043+.079*P(W*C)+2.568*S+.039*k(f*2.71+4.7*C)+.021*F*k(12.4*C+5.71*f)),j=1.537*S-1.738*k(S*W)+.658*k(S*4.61+f*1.827)+.57*D*P(C*W*2.265-.51*f),_=g(C)+.48*k(C*W)+.161*P(7*A+4.3*C)-.559*Math.max(0,1-C*6)**2+.247*F;return[Z(-2.38-.79*D,h+2.363+.51*D,C)+j,_*P(A),_*k(A)*.928]};const y=X(l,0,-.42*b,0),w=X(y,0,.42*b,0),q=[],z=Q([5,10,21][o],[6,11,19][o],(C,S)=>{const D=new H(8359550),F=V(1-Math.abs(C-.751-.111*k(6.2*S+.66*f))*5.129);return D.lerp(new H(2375493),F*.97),D.lerp(new H(16446685),V((S-.42)*1.56)+.18*k(11*C)),D.multiplyScalar(.943+.123*k(11*C+3.14*S+f)),q.push(...D.toArray()),M(C,S)},v>0);if(o===2&&(z.userData.motionGrid=[[21,19,v>0]]),z.setAttribute("color",new le(q,3)),U(w,Po(z,1),e),o){const C=[];for(let S=0;S<=12;S++)C.push(M(.995,S/12));Fe(w,n,C,.168,13,4),U(w,Q(7,4,(S,D)=>{const F=(D-.5)*W;return[1.5+h*.78*S,-.52*b-3.6*k(W*S)+k(F)*1.2,v*(.54*b+2.4*k(W*S)+.85*P(F))]},v>0),r)}x.push(Xr(y,w,l.rotation.z,v,f,b))}c.push(x)}if(!s.parentUid){const f=X(p.at(-1),i.at(-1)-1,0,0);for(let l=-2;l<=2;l++){const h=X(f);h.rotation.y=l*.351+.031*k(s.seed+l*2.371),h.rotation.x=l*.084,h.position.y=.101-.998*Math.abs(l),h.position.z=l*.541;const g=[],b=Q(o?12:6,o?8:4,(x,v)=>{const y=v*2-1,w=new H(12162421);return w.lerp(new H(6325387),V(x*1.26)),w.lerp(new H(6964016),V((x-.81)*4.36)),g.push(...w.toArray()),[x*(20.1-1.73*Math.abs(l))-1.61*y*y+.31*P(8*y+2.67*l)*x,1.49*P(x*4.47)+1.14*Math.abs(y)+.25*k(y*9)-1.84*x,4.31*y*k(W*x)**.36]},!0);b.setAttribute("color",new le(g,3)),U(h,Po(b,2),e),o>0&&Fe(h,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const d=Er(t,s,o,a,u,i);function m(f){const l=V((f.heat[0]+f.heat[1])*.5);let h=-27,g=-11,b=-.02;const x=f.step>0?1:f.progress;for(let v=0;v<6;v++){const y=p[v];y.position.set(h,yt[v],g),y.rotation.y=-b,h+=i[v]*P(b),g+=i[v]*k(b),b+=.112+l*.179+v*.013;const w=f.removed.includes(v<3?0:1)?1:V(x*6-v);if(c[v])for(const q of c[v])q(w)}d(l,p)}return m({step:0,progress:0,removed:[],heat:[0,0]}),m}function Or(t,s,o){const e=X(t);e.name="挤过的鲜柠角";const n=G(16777215,.303,0,{vertexColors:!0,side:ne}),r=G(16777215,.433,0,{vertexColors:!0,side:ne}),a=new H(16773040),c=new H(15903507),u=new H(16243292),p=new H(16566330),i=(b,x)=>{const v=Math.PI*(b-.5),y=17.01*k(v)+.92*(1-x*x)*P(v),w=(15.33+.937*k(v*3.47+.413))*P(v),q=.73*k(v*3)+x*(.147*P(v)+.481*w),M=15.839-.411*b-w*(1-.167*x*x)+.814*(1-P(v));return[y,M,q]},d=b=>{const x=Math.PI*(b-.5);return[17.01*k(x),16.653-.411*b+P(x)*(-.927+.704*k(3.44*x)+.091*k(21*b)),.73*k(x*3)+.46*P(x)]},m=(b,x,v,y)=>{const w=[],q=Q(b,x,(M,z)=>{const[C,S]=v(M,z);return w.push(...S.toArray()),C});return o===2&&(q.userData.motionGrid=[[b,x,!1]]),q.setAttribute("color",new le(w,3)),U(e,q,y)},f=[11,24,48][o];m(f,o?9:5,(b,x)=>{const v=i(b,x*2-1),y=c.clone().multiplyScalar(.821+.264*x+.123*k(b*14.5));return[v,y]},r);for(const b of[-1,1])m(f,o===2?23:o?14:6,(x,v)=>{const y=i(x,b),q=d(x).map((F,A)=>Z(F,y[A],v)),M=Math.atan2(q[0]+1,Math.max(.031,16.4-q[1])),z=V(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(F=>Math.abs(F-M)))*30),C=qe(1.83*q[0],.81*q[1],1.76*q[2]),S=V((v-.789+.063*C)*14),D=u.clone().lerp(p,.46+.25*C);return D.lerp(a,Math.max(.643*z,S,V((.116-v)*16))),D.lerp(c,V((v-.934)*24)),q[2]+=b*(.294+.117*C-.21*z)*k(v*W)*k(x*W),[q,D.multiplyScalar(.956+.116*C)]},n);if(o){const b=ce(s.seed+1918),x=G(16768370,.246);he(e,x,o===2?97:24,v=>{const y=.162+.683*b(),w=.112+.631*b(),q=v%2?-1:1,M=i(y,q),z=d(y),[C,S,D]=z.map((A,j)=>Z(A,M[j],w)),F=.362+.16*b();return[C,S,D+q*.16,F,.51+.472*b(),F*.867,-.38*q,.31*b(),Math.atan2(C,16.44-S)]},4)}e.updateWorldMatrix(!0,!0);const h=-new Ct().setFromObject(e,!0).min.y*1e3,g=he(t,ie("dew"),9,b=>[b*3-13,0,P(b*6)*7,1.17,2.14,.86],6,6);return b=>{const x=b.step===1?b.progress:0,v=k(x*W);e.position.set(47-43*v,h+v*54,-22+18*v),e.rotation.z=-.37*v,e.rotation.y=.34,e.scale.z=b.step>=2?.681:1-.319*V((x-.168)*2.77)-.15*v,g.visible=x>.23&&x<.84,g.position.y=24+17*V(1-(x-.24)*1.68)}}function Kr(t,s=2){const{body:o,base:e,updates:n,finish:r,rest:a}=Ke(t,"柠檬大虎虾",14),c=Yr(),u=re(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),p=re(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:ne}}),i={value:0},d=Ur(i);t.parentUid||Hr(o,t,s,c,u,p),n.push(Gr(o,t,s,c,u,p,d)),t.parentUid||n.push(Or(e,t,s));const m=[];o.traverse(l=>{l.name==="柠檬虾肉"&&m.push(l.geometry)}),n.push(l=>{i.value=l.step===1?V((l.progress-.261)*1.973):l.step>1?1:0,!l.grilling&&(l.step>0||l.progress>0||l.heat[0]>=1&&l.heat[1]>=1)&&(o.rotation.x=0,o.position.y=a[0])});const f=r();return f.userData.biteEffect=()=>{for(const l of m)l.setDrawRange(0,1/0)},Go(f,s,l=>l.name==="柠檬虾肉")}function Zr(t){t.updateWorldMatrix(!0,!0);const s=t.matrixWorld.clone().invert(),o=new Ve,e=new Ve,n=new ae,r=[];return t.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const c=a.geometry,u=c.attributes.position;o.multiplyMatrices(s,a.matrixWorld),e.copy(o).invert();const p=new Float32Array(u.count*3),i=a.name==="奶油与焦化芝士";for(let d=0;d<u.count;d++){n.fromBufferAttribute(u,d).applyMatrix4(o).multiplyScalar(1e3);const m=Math.max(0,n.y-1.68),f=Vs(m/24.17),l=i?qe(.104*n.x,.122*n.y,.119*n.z):0,h=n.x*(i?.44+.039*f+.078*l:.702+.053*f),g=n.z*(i?.566+.039*f+.084*l:.895+.033*f),b=Math.hypot(h/_s,g/Ls),x=Math.max(0,b-.584),v=i?.239+.084*f:.361+.046*f,y=x>0?(.584+x/(1+x/v))/b:1,w=h*y,q=g*y,M=b*y,z=Rs(w,q),C=i?.687+.056*l-.488*M*M:.658-.454*M*M,S=z+.09+m*C;n.set(w,S,q).multiplyScalar(.001).applyMatrix4(e).toArray(p,3*d)}c.morphAttributes.position=[new St(p,3)],c.morphTargetsRelative=!1,c.boundingBox=null,c.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const c of r)c.morphTargetInfluences[0]=a}}function $r(t,s,o,e,n){const r=t.worldToLocal(o.getWorldPosition(new ae)),a=new Ro,c=(e+.5)*Math.PI*2/3;t.add(a),a.position.set(r.x,0,r.z),a.rotation.y=c;for(const g of o.children.slice())a.attach(g);o.attach(a);const u=Zr(a),p=new Fs(s,Math.min(1,n));As(p);const i=p.finish();i.name="玉米盅银匙",a.add(i);const d=a.position.clone(),m=a.quaternion.clone(),f=new Ot,l=new Gt(0,0,0,"YXZ"),h=Math.atan2(Math.sin(1.08-c),Math.cos(1.08-c));return(g,b,x,v)=>{const y=1-ro(v/.206),w=ro((v-.057)/.215),q=ro((g-.201)/.297);Ps(i,[0,14.7*y+21.69*y**2,23.6*y],[-.529*y,0,.137*y]),i.visible=v>.005&&g<.827,u(w),a.position.copy(d),a.position.y+=.00173+.0162*w-.00497*b,l.set(-.362*w*(1-q)-.083*q,h*q,.034*q),a.quaternion.copy(m).multiply(f.setFromEuler(l))}}const{sqrt:Jr,abs:Qr,sign:ea}=Math,ta=T/3;function oa(t){const s=Array.from({length:3},()=>({surface:[],inside:[]})),o=[];for(let e=3;e>=0;e--){const n=e===3,r=[],a=ce(t+35411*e+1234),c=[26.54,28.17,30.14,32.33][e];for(let u=0;u<732;u++){const p=a()*T,i=c*Jr(a()),d=i*k(p),m=i*P(p),f=.861+.245*a(),l=2.891*f;let h=!1;for(const w of r)if((d-w.x)**2+(m-w.z)**2<(l+w.dist)**2){h=!0;break}if(h)continue;const g=n?23.29+(a()-.5)*2.834+.32*(1-i/c):6.103+e*5.914+(a()-.5)*1.07,b=(p+.074*k(.337*i+1.93*k(p))+.061*k(g*.41-p)+T)%T,x=Math.min(2,Math.floor(b/ta)),v=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,y={x:d,y:g,z:m,dist:l,scale:f,pitch:v,yaw:a()*T,spin:(a()-.53)*2.17,tone:a(),r:i,phase:a()*T};r.push(y),n?(s[x].surface.push(y),o.push(y)):s[x].inside.push(y)}}return{out:s,crowns:o}}const na=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],sa=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],ra=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],aa=t=>t*t*(3-2*t),an=(t,s,o)=>aa(V((o-t)/(s-t))),cn=t=>ea(t)*Qr(t)**.836,ia=new H(16226567),ca=new H(16764726),la=new H(16772261);function ln(t,s,o,e,n){const r=e===2&&n?15:e?8:5,a=r===15?na:r===8?sa:ra,c=[],u=[],p=[],i=[],d=oe(),m=new Ot,f=new Gt,l=new H,h=new H,g=[];for(const v of o){const{x:y,y:w,z:q,scale:M,phase:z,tone:C,yaw:S,pitch:D,spin:F}=v,A=M*(3.576+.184*k(z)),j=M*(4.162+.371*P(z)),_=M*(2.716+.24*k(z*2));m.setFromEuler(f.set(D,S,F,"YXZ"));const I=c.length/3;let B=1/0,Y=0;const L=.217*P(z*.7);g.push([I,m.clone()]);for(let R=0;R<a.length;R++){const[N,K]=a[R],E=an(.22,1,N);for(let O=0;O<r;O++){const te=O*T/r,ee=cn(P(te)),fe=cn(k(te)),ye=K*(1+.037*k(3*te+z)+.061*fe*N),ue=V(1-(1.13*fe-.241*N+.174*L)**2-(N+.391)**2)*Math.max(0,ee),de=1-an(-.915,-.323,N),pe=ye*fe,je=N+.089*pe+.047*ye*ee+.067*E*pe*pe+.033*de*ye*k(te*3+z);d.set((pe+L*N+.067*pe*pe)*A,je*j,(ee*ye*(1-.187*ue)+.097*N*N+.059*pe*fe)*_),d.applyQuaternion(m),c.push(y+d.x,w+d.y,q+d.z),B=Math.min(B,w+d.y),Y=Math.max(Y,Math.hypot(y+d.x,q+d.z)-(30.51+.25*(w+d.y)));const Ye=V(.073+.704*C+.21*E+.055*pe);if(h.copy(ia).lerp(ca,Ye),l.copy(h).lerp(la,.603*de+.413*ue),l.multiplyScalar(.962+.079*N+.079*pe),u.push(l.r,l.g,l.b),p.push(pe,N,ee*ye,-Math.max(de,ue)),R===a.length-1)continue;const Ze=I+R*r+O,Ae=I+R*r+(O+1)%r;i.push(Ze,Ae,Ze+r,Ae,Ae+r,Ze+r)}}if(B<1.686||Y>0){const R=Y*1.026/Math.max(v.r,.01),N=Math.max(0,1.686-B);for(let K=I*3;K<c.length;K+=3)c[K]-=y*R,c[K+1]+=N,c[K+2]-=q*R}}if(!c.length)return;const b=Ee(c,i,null,u),x=b.attributes.normal;for(const[v,y]of g)for(const w of[0,1]){d.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(y);const q=v+w*(a.length-1)*r;for(let M=0;M<r;M++)x.setXYZ(q+M,d.x,d.y,d.z)}b.setAttribute("cob",new le(p,4)),U(t,b,s).name=n?"sweetcorn":"cornHeart"}const fa=`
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
`,ua=`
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
`,ma=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,pa={kernel:fa,blanket:ua,foil:ma};function Vo(t,s){const o=t==="foil",e=G(o?14868186:16777215,o?.296:.415,o?.764:0,{vertexColors:t==="kernel",side:o?ne:Io});return t==="blanket"&&(e.polygonOffset=!0,e.polygonOffsetUnits=4),e.customProgramCacheKey=()=>"isle38-gratin-"+t,e.onBeforeCompile=n=>{n.uniforms.pantry={value:ot()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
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
       ${pa[t]}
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
   `)},e}const{sqrt:Yn,max:vo}=Math,Tt=T/3,Hn=t=>t*t*(3-2*t),at=(t,s,o)=>Hn(V((o-t)/(s-t)));function da(t,s,o,e){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][o],a=o?[36,44][o-1]:11,c=s.seed%71,u=Q(r,n.length-1,(m,f,l,h)=>{const[g,b]=n[h],x=l===r?0:m*T;if(!g)return[0,b,0];const v=at(.639,4.17,b)*(1-at(25.11,26.81,b)),y=at(24.073,27.13,b),w=x+.038*k(x*3+c)+.019*k(9*x-.6)+.0037*P(x*14+.319*b),q=qe(.751*g*k(x),.419*b,.731*g*P(x)),M=P(a*w+.012*b+.18*k(3*x+.17*b)),z=g+v*(.713*M+.118*P(2*a*w)+.365*q)+.114*y*q,C=b+.022*P(4*x+c)+.071*v*q+y*(.119*P(x*6)+.244*q);return[z*k(x),C,z*P(x)]}),p=u.attributes.normal,i=new ae,d=new ae;for(let m=0;m<n.length;m++){const f=(r+1)*m;if(!m||m===n.length-1)for(let l=f;l<=f+r;l++)p.setXYZ(l,0,m?1:-1,0);else{i.fromBufferAttribute(p,f).add(d.fromBufferAttribute(p,f+r)).normalize();for(const l of[f,f+r])p.setXYZ(l,i.x,i.y,i.z)}}u.setAttribute("cob",new St(new Float32Array(4*p.count),4)),U(t,u,Vo("foil",e)).name="压褶铝箔盅"}function ha(t,s){const o=ce(t+1732),e=o()*99,n=[];for(const a of s)if(a.r<30.8&&o()<.381){const c=1.617+4.393*o(),u=.429+.864*o();n.push({x:a.x+o()*3-1.5,z:a.z+o()*3-1.5,spread:1/(c*c),burn:u})}function r(a,c){const u=Yn(a*a+c*c),p=qe(a*.083,c*.083,e),i=qe(.193*a,.193*c,e+19),d=qe(.41*a,.41*c,e+11);let m=0,f=0,l=0;for(const b of n){const x=((a-b.x)**2+(c-b.z)**2)*b.spread;if(x>=1.67)continue;const v=(1-x/1.67)**1.518;m=vo(m,v),f=vo(f,v*b.burn)}for(const b of s){const x=(a-b.x)**2+(c-b.z)**2;x<29.1&&(l=vo(l,(1-x/29.1)**2*b.scale))}const h=at(18.82,36.727,u+6.57*p+3.21*i);return[26.593+2.126*p+1.021*i+.424*d+l*1.358+2.019*m-h*(3.275+1.17*i),V(.941*f+.194*l+.153*i+.088*p),h]}return r}function ga(t,s,o,e,n,r){const a=[9,19,42][e],c=[6,12,28][e],u=[2,5,11][e],p=[],i=[],d=[],m=[],f=[];function l(y,w,q){const M=Tt*(o+y),z=(q-.5)*2.1,C=M+.061*k(w*8.83+1.71*k(M)+.536*z)+.054*k(6.47*q+2*M)+.024*P(M+.71*z+16.16*w),S=w*(28.731+7.54*q+.783*k(4.14*q)+.291*P(7*M+1.714*w+.718*q));let D=S*k(C),F=S*P(C);const[A,j,_]=n(D,F),I=1.718+.249*w;let B=I+(A-I)*q;if(r.length){const Y=D,L=F;for(const R of r){const N=(R+.5)*Tt,K=Y*k(N)+L*P(N),E=Math.abs(Y*P(N)-L*k(N)),O=at(-10.15,-.171,K*.866-E*.5);if(O<=0)continue;const te=qe(Y*.211,L*.211,q*4.673),ee=O*(1-at(19,29,S)),fe=(1.62+2.321*te-4.838*q)*ee;D+=fe*k(N),F+=fe*P(N),B-=O*q*q*(3.027+1.711*te+.91*P(2.1+.41*S))}}return[D,B,F,j,_]}function h(y,w,q,M,z){const C=p.length/3;f.push([y,w,M]);for(let S=0;S<=w;S++)for(let D=0;D<=y;D++){const[F,A,j,_,I]=q(D/y,S/w);if(p.push(F,A,j),m.push(_,z===1?1:z>=0?at(.73,.985,S/w):0,I,z===1?0:z===2?-2-31*Tt*D/y:-1),d.push(F*.02,j*.02),D===y||S===w)continue;const B=C+S*(y+1)+D,Y=B+1,L=B+y+1,R=L+1;M?i.push(B,L,Y,Y,L,R):i.push(B,Y,L,Y,R,L)}}h(a,c,(y,w)=>l(y,w,1),!0,1),h(a,u,(y,w)=>l(y,1,w),!1,2),h(a,c,(y,w)=>l(y,w,0),!1,-1);const g=i.length;h(c,u,(y,w)=>l(0,y,w),!1,0),h(c,u,(y,w)=>l(1,y,w),!0,0);const b=Ee(p,i,d);b.setAttribute("cob",new le(m,4)),e===2&&(b.userData.motionGrid=f),b.userData.count=g;const x=b.attributes.normal;for(let y=0;y<=c;y++)for(let w=0;w<=(y?1:a);w++){const q=y*(a+1)+(y?w*a:w),M=p[3*q],z=p[3*q+2],C=n(M-.471,z)[0]-n(M+.471,z)[0],S=n(M,z-.471)[0]-n(M,z+.471)[0],D=Math.hypot(C,.942,S);x.setXYZ(q,C/D,.942/D,S/D)}const v=U(t,b,s);return v.name="奶油与焦化芝士",v}function va(t,s,o,e){const n=[],r=ce(s.seed+1271*e+231),a=[9,19,31][o];for(let c=0;c<a;c++){const u=Tt*(e+.081+.838*r()),p=3+27.22*Yn(r()),i=T*r(),d=p*k(u),m=p*P(u),f=4.147+r()*4.614,l=r()*2.91-1.47,h=.68+.717*r(),g=26.19+.76*(1-p/31)+.037*c+1.13*r();n.push(Q(o===2?5:4,o?6:4,(b,x)=>{const v=b===0||b===1?0:1-.158*b,y=f*(2*b-1),w=h*v*k(T*x)+l*k(W*b);return[d+y*P(i)-w*k(i),g+.625*v*P(T*x)-1.776*(2*b-1)**2,m+y*k(i)+w*P(i)]},!0))}return ve(t,G(16772530,.483),n)}function xa(t,s,o){const e={value:s.heat[0]};s.parentUid||da(t,s,o,e);const{out:n,crowns:r}=oa(s.seed),a=ha(s.seed,r),c=Vo("kernel",e),u=Vo("blanket",e),p=[],i=[],d=[];for(let m=0;m<3;m++){const f=_e(t,s,m);if(!f)continue;const{surface:l,inside:h}=n[m];ln(f,c,l,o,!0),o&&ln(f,c,h,o,!1);const g=ga(f,u,m,o,a,s.removed);d[m]=g,i.push(g.geometry),!s.parentUid&&!s.removed.length&&g.geometry.setDrawRange(0,g.geometry.userData.count);const b=s.heat[0]<.862&&va(f,s,o,m);p.push(x=>{const v=Hn(V((x-.115)*1.461));g.scale.y=.823+.177*v,g.position.y=2.08*(1-g.scale.y),b&&(b.visible=x<.857,b.scale.set(1,1-.149*v,1),b.position.y=-3.78*v)})}return{apply(m){e.value=m.heat[0];for(const f of p)f(e.value)},split(){for(const m of i)m.setDrawRange(0,1/0)},contacts(m){const f=[],[l,h]=d[m].geometry.userData.motionGrid?.[0]||[19,12];for(const g of[-1,1]){const b=(m+g+3)%3;if(!d[b])continue;const x=g>0?l-1:1,v=w=>Math.round(h*w)*(l+1),y=g>0?[.327,.704]:[.244,.491,.821];for(const w of y)f.push({lifted:d[m],index:v(w)+x,stuck:d[b],other:v(w+.038)+l-x})}return f}}}function En(t,s=2){const o=X(t),e=[16,39,72][s];we(o,ie("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],e,0,0,0,8),se(o,ie("rim"),41.08,.53,.41,e,0,0,9),s&&se(o,ie("heavy"),32.81,.7,14.75,e,0,0,9);const n=be(o,ie("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)be(o,J(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return o}function ba(t,s=2){const{root:o,base:e}=tt("芝士玉米盅"),n=xa(e,t,s),r=[n.apply];if(!t.parentUid&&t.removed.length){const a=ce(t.seed+206);he(e,G(16767362,.319),s?32:8,()=>{const c=T*a(),u=26*a();return[k(c)*u,1.674,P(c)*u,.9+a()*2.9,.3,.6+a()*1.83,0,a()*W]},6)}if(!t.step){const a=X(e,0,24.89,-39),c=En(a,s);c.position.z=39,r.push(u=>{const p=u.progress;a.rotation.x=-1.52*p,a.position.y=24.89+4.3*p,a.position.z=-39-8*p})}return o.userData.biteEffect=()=>n.split(),s&&!t.parentUid&&(o.userData.supportBite=(a,c)=>{const u=$r(o,t,a,c,s),p=ya(t,a,c,n.contacts(c)),i=(d,m,f,l=.481)=>{u(d,m,f,l),p?.(d)};return i.lead=.136,i}),s===2&&(o.userData.reviewCut=a=>pt(o,c=>!!c.geometry.attributes.cob,a,()=>({cob:c},u)=>{c.buf[u*4+3]=1})),o.userData.update=(a,c=0)=>{if(+a.id==80)for(const u of r)u(a,c)},o.userData.setProgress=a=>o.userData.update({...t,progress:a}),o.userData.update(t),o}function ya(t,s,o,e){if(!e.length||(t.heat?.[0]||0)<.42)return;const n=ce(t.seed+3511*o),r=[],a=G(16771773,.302,0,{side:ne,emissive:4930846}),c=6,u=10;for(const{lifted:b,index:x,stuck:v,other:y}of e){const w=v.localToWorld(v.getVertexPosition(y,oe()));w.y-=.0027;const q=.044+n()*.024,M=66e-5+n()*68e-5,z=[];for(let C=0;C<2;C++){const S=U(s,Q(u,c,()=>[0,0,0]),a);S.frustumCulled=!1,S.raycast=()=>{},z.push(S)}r.push({lifted:b,point:x,free:oe(),plate:w,rest:q,width:M,lines:z,phase:n()*W})}const p=oe(),i=oe(),d=oe(),m=oe(),f=oe(),l=oe(),h=oe(1,0,0),g=oe(0,1,0);return b=>{s.updateWorldMatrix(!0,!0);for(const x of r){x.lifted.getVertexPosition(x.point,x.free),s.worldToLocal(x.free.applyMatrix4(x.lifted.matrixWorld));const v=s.worldToLocal(l.copy(x.plate)),y=v.distanceTo(x.free),w=V((y-x.rest)/.031);p.subVectors(v,x.free).normalize(),i.crossVectors(p,Math.abs(p.y)>.93?h:g).normalize(),d.crossVectors(p,i).normalize();for(let q=0;q<2;q++){const M=x.lines[q];if(M.visible=b>.061&&w<.993,!M.visible)continue;const z=M.geometry.attributes.position,C=.41+.16*k(x.phase);for(let S=0;S<=u;S++){const D=S/u,F=(q?1-C:C)*D*(1-w);m.lerpVectors(q?v:x.free,q?x.free:v,F),m.y-=(.0014+.031*y)*k(F*W)+.009*w*D*D,m.z+=.00134*k(x.phase+F*W)*k(F*W);const A=x.width*(.314+.731*(1-D)**2)*Math.sqrt(.017/(.017+y))*(1-w*.93);for(let j=0;j<=c;j++){const _=j*T/c;f.copy(m).addScaledVector(i,A*k(_)).addScaledVector(d,A*P(_)),z.setXYZ(j*(u+1)+S,f.x,f.y,f.z)}}z.needsUpdate=!0,M.geometry.computeVertexNormals()}}}}const{max:wa,abs:ht,sin:rt,cos:Rt}=Math,qa=eo([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),ka=`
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
`;function Ma(t,s=2){const{body:o,finish:e,updates:n}=Ke(t,"照烧杏鲍菇",6.13),r=t.seed%461,a=r*.271,c={value:0},u=oo("eringi",{grate:.616,grain:.117},ka,c),p=new H(15785402),i=new H(7819577),d=new H,m=s===2?54:s===1?18:8;for(let f=0;f<2;f++){let b=function(v,y,w,q){return h.push(v,y,w,ht(q)===3&&ht(.531-v)<.001?1:0),d.copy(p).lerp(i,wa(1-$(.039,.118,v),$(.792,1,ht(y))*(1-$(.269,.329,v)))).toArray()};const l=_e(o,t,f);if(!l)continue;const h=[],x=Jt(l,u,f?.531:0,f?1:.531,(v,y,w)=>{const[q,M,z]=qa(v),C=ht(y),S=$(.789,1,C),D=$(.921,1,v),F=1-$(0,.116,v),A=.81*(1-w*w);let j=z+y*(M+S*A)+.597*rt(v*7.7+a)+.511*y*Rt(v*16.7+.514*a),_=q+(2.48*D-1.73*F)*y-.89*D*y*y+.813*y*rt(6.315*v+a);const I=Ft(r,_,j);_+=I*(.061+.25*D)+A*(D-F),j+=I*(.06+.245*S);const B=(1-$(.275,.322,v))*$(.091,.271,v),Y=S*B*(.55+.38*rt(j*.278+_*.531+a)),L=.549*_+.739*j,R=.663*_-.671*j,N=fe=>ht(fe-Math.floor(fe)-.5),K=Math.min(N((L+.251*rt(.157*R+.21))*.0766+.23),N((R+.81*rt(.157*L+.751))*.08593+.697)),E=$(.114,.413,v)*(1-$(.84,1,C))*(1-$(.868,1,v))*(1-$(0,.211,K))*(1-$(-1,-.51,w)),O=1.13*(1-y*y)*(.83+.19*Rt(16.7*v+y)),te=4.97+.344*Rt(v*7.5+1.9*y+a)+.093*I+O+.049*Rt(j*2.4+y+_*.066)-E*1.104,ee=-1.81*Y+.269*rt(v*12.4+a)+.84*S*rt(7.51*v+y)-.878*D-.79*F+w*(te-1.616*S-1.13*D-1.781*F-.83*B*C**4);return[_,ee,j]},b,m,[6,13,29][s],[2,5,8][s],!0);x.name=f?"象牙色菌柄":"褐色菌盖",qt(x.geometry,h)}return n.push(f=>{c.value=f.step?1:V(f.progress);const l=V((f.heat[0]+f.heat[1])*.5);o.scale.set(1-.054*l,1-.044*l,1-.091*l),o.position.y*=o.scale.y}),Go(e(),s)}const{max:It,min:za,abs:Sa,sqrt:Ca}=Math,Da=`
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
`;function Xn(t,s=2,o=!1){const e=X(t),n=G(16244911,.61,0,{side:ne}),r=o?T*.77:T,a=[16,32,48][s];function c(p,i,d=0){const m=p*r+.18,f=P(m),l=k(m);return[i,(7.41+d)*f,(7.41+d)*l+12.4*V(l*2.21,-1,1)]}U(e,Q(a,4,(p,i)=>c(p,i*17.33-8.665)),n);for(const p of[-1,1])U(e,Q(a,1,(i,d)=>c(i,p*6.93+d*.79,.082)),G(12621131,.36,.38,{side:ne}));const u=be(e,G(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return u.rotation.z=.03,u.userData.handle="peel",e}function fn(t,s,o){const e=t.attributes.normal,n=new ae,r=new ae;for(let a=1;a<s;a++){const c=o*(s+1)+a;n.fromBufferAttribute(e,a).add(r.fromBufferAttribute(e,c)).normalize();for(const u of[a,c])e.setXYZ(u,n.x,n.y,n.z)}for(let a=0;a<=o;a++){const c=a*(s+1);e.setXYZ(c,-1,0,0),e.setXYZ(c+s,1,0,0)}}function Fa(t,s,o,e,n){const r=ce(s.seed+131*o+6237),a=[117.33,124.77,114.14][o],c=o*2.038+r()*1.63,u=4.83+.34*P(c),p=r()*1.66;function i(F){const A=k(W*F);return[a*(F-.5),.47*A*k(4.63*F+c)+.319*A+.26*P(7.2*F+c),A*(1.03*k(6.23*F+c)+.566*P(F*7.6+p))+.49*F*k(c)]}function d(F){const A=1-.183*F+.037*P(F*7.24+c)+.014*k(F*17.6+p),j=V((F-.784)/.216);return u*A*Ca(It(0,1-j**1.41))}const m=new H(6329912),f=new H(10929988),l=new H(4747299),h=new H(8405330),g=new H,b=new H,x=[],v=[],y=[14,26,49][e],w=[8,14,21][e],q=Q(y,w,(F,A,j)=>{const _=It(0,(j-3)/(y-3)),I=j===0||j===y?0:j===1?.72:j===2?.988:1,[B,Y,L]=i(_),R=A*T+.046*k(_*5.41+c),N=I*P(R),K=I*k(R),E=d(_)*(1+.032*P(3*R+c)+.022*k(5*R+4.5*_+p));return x.push(_,N,K,j<3?1:0),g.copy(f).lerp(m,V(.143+.89*_+.15*P(3*R+_*5.67+c))),g.lerp(l,V((_-.377)*1.59)).multiplyScalar(.979+.069*k(2*R+p)),j<2&&g.lerp(f,.34),v.push(...g.toArray()),[B+(j<3?-.292+.22*N+.331*K-.062*I:0),Y+N*E,L+K*E*.952]},!0);fn(q,y,w),q.setAttribute("color",new le(v,3)),e===2&&(q.userData.motionGrid=[[y,w,!0]]),U(t,qt(q,x),n).name="芦笋茎与髓";const M=[];function z(F,A,j,_,I,B){const Y=[],L=[],R=r(),N=r()*.3-.17,K=Q(e===2?7:4,e===2?8:5,(E,O,te)=>{const ee=F+j*E/a,[fe,ye,ue]=i(ee),de=E===0||E===1?0:k(W*E)**.699*(1.124-.397*E),pe=k(T*O),je=P(T*O),Ye=d(ee),Ze=Math.min(_,Ye*1.068)*pe*de,Ae=A+N*E+Ze/It(.571,Ye),$e=P(Ae),nt=k(Ae),st=Ye-.529*(1-E)**1.73-.087+.175*E+de*(.187+I*((B?.493:.198)+.586*je)),ct=V(.293+.427*je-.294*E+.127*R);b.copy(l).lerp(f,ct*.817);const no=V((E-.347)*1.341+.251*pe+.484*(R-.44));return b.lerp(h,no*(B?.98:.668)).multiplyScalar(.72+.41*R+.31*Sa(pe)),B||b.lerp(m,V(1.36-1.736*E)),Y.push(...b.toArray()),L.push(ee,$e*1.58,nt*1.58,0),[fe,ye+$e*st,ue+.954*nt*st]},!0);fn(K,e===2?7:4,e===2?8:5),K.setAttribute("color",new le(Y,3)),M.push(qt(K,L))}const C=[.112,.332,.534,.663,.737];for(let F=0;F<C.length;F++){const A=C[F]+.017*r();(e||F%2===0)&&z(A,c+2.377*F+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const S=[9,14,19][e];for(let F=0;F<S;F++){const A=F/(S-1),j=.739+.216*A+.009*r(),_=za((.998-j)*a,11.738-6.286*A+2.379*r());z(j,c+2.314*F+.33*r(),_,3.85-1.173*A+.428*r(),.926+.17*r(),!0)}if(ve(t,n,M).name="苞片与笋尖",e){const F=new Mn(1,0);he(t,G(16774867,.397),e===2?21:9,A=>{const j=.092+.678*r(),_=A%2*W+1.889*(r()-.49),[I,B,Y]=i(j),L=d(j)*(1+.032*P(3*_+c)+.022*k(5*_+4.5*j+p))-.061,R=.277+.266*r();return[I,B+P(_)*L,Y+k(_)*L*.955,R*1.317,.887*R,R,_,.554*r(),r()]},4,0,F),F.dispose()}t.updateMatrixWorld(!0);const D=new Ct().setFromObject(t,!0);return{p:t,i:o,low:-D.min.y,high:D.max.y}}function Pa(t,s=2){const{body:o,finish:e,updates:n,rest:r}=Ke(t,"海盐芦笋",7.57),a=oo("asparagus",{grate:1.049,grain:.115,wet:.173},Da),c=[];for(let d=0;d<3;d++){const m=_e(o,t,d,(d-1)*2.03);m&&c.push(Fa(m,t,d,s,a))}const u=!t.step&&Xn(o,s);function p(d){const m=d.step?1:d.progress,f=V((m-.72)/.28),l=d.face===1;let h=0;for(const{low:b,high:x}of c)h=It(h,l?x:b);const g=7.57+(h-7.57)*f;o.position.y=g;for(const{p:b,i:x,low:v,high:y}of c)b.position.y=f*(l?h-y:v-h),b.position.z=(x-1)*(11.549+3.227*f),b.rotation.y=[-.037,.018,.043][x]*f;u&&(u.position.set(-17-59*m,.152+8.13*f,0),u.rotation.z=.39*f,u.scale.z=1+.091*m)}p({step:1,face:0}),n.push(p);const i=e();return r[0]=Math.max(0,...c.map(d=>d.low)),r[1]=Math.max(0,...c.map(d=>d.high)),i.userData.update(t),Go(i,s)}function Va(t,s=2){const{body:o,updates:e,finish:n}=Ke(t,"蜂蜜菠萝圈",6.48),r=re(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:ne}}),a=gs(t.seed,!0),c=(u,p,i)=>{const d=T*u-W*.75,m=V((p+1)*.5),{eye:f,glow:l,body:h,channel:g,fine:b,long:x,tissue:v}=a(u,m,i),y=40.12+.919*h+.229*v-2.084*f-.516*i*i,w=12.3+.31*h+.137*v+.264*i*i,q=w+(y-w)*m,M=k(d)*q-2.13*(1-m),z=P(d)*q+1.16*(1-m),C=i*(5.81+.27*h+.17*v+.077*x+.047*b+.184*l-.463*g-.776*f)*(1-.147*Math.abs(p)**12);return[M,C,z]};for(let u=0;u<4;u++){const p=_e(o,t,u);if(!p)continue;const i=.25*u,d=i+.25;Jt(p,r,i,d,c,(g,b,x,v)=>{const y=V((b+1)*.5),{eye:w,glow:q,body:M,channel:z,long:C,tissue:S}=a(g,y,x),D=V((b-.76)*3.4),F=new H(16757781).lerp(new H(16774044),V(.692-.617*y+.279*q+.123*S+.163*C+.173*M));return F.lerp(new H(11883018),V(.584*w+.327*D+.201*z)),F.multiplyScalar(.991+.077*S-.171*z-.163*w),F.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const f=G(16229923,.179,0,{transparent:!0,opacity:.177,side:ne,depthWrite:!1}),l=U(p,Q(54,11,(g,b)=>{const x=Z(i,d,b),v=a(x,.411,1),y=c(x,-.62+g*(1.18+.231*v.body)+.173*v.tissue,1);return y[1]+=.052+.131*k(g*W)*(.813+.326*v.long),y}),f,0,0,0,2),h=l.geometry.index.count;e.push(g=>{const b=V((g.step?1:g.progress)*4-u);l.visible=b>.003,l.geometry.setDrawRange(0,Math.floor(b*h/6)*6)})}return n()}function ja(t,s=2){const{body:o,finish:e,updates:n}=Ke(t,"黄油香菇",14.3),r=re(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:ne}}),a=re(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:ne}}),c=re(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:ne}}),u=t.seed%41;for(let p=0;p<2;p++){let l=function(x,v){const y=d+x*W,w=30.4+.93*P(y*6+u)+1.13*k(y*3)+.49*k(y*19),q=-13.53+19.57*v**2.19+.73*k(y*7)*v,M=Math.abs(k(y*3))*v,z=V(1-M*10.6)*V((.77-v)*13),C=new H(6173471).lerp(new H(10775878),v*.62+.23*k(v*43+2*y));return C.lerp(new H(16768931),z),f.push(...C.toArray()),[k(y)*w*v,q+z*1.86,P(y)*w*v]};const i=_e(o,t,p);if(!i)continue;const d=(p-1)*W,m=[16,36,72][s],f=[],h=Q(m,[8,19,32][s],l);h.setAttribute("color",new le(f,3)),U(i,h,r),U(i,Q(m,9,(x,v)=>{const y=d+x*W,w=30.4+.93*P(y*6+u)+1.13*k(y*3)+.49*k(y*19);return[k(y)*w*v,-2.46+8.55*v**1.47+.73*k(y*7)*v,P(y)*w*v]},!0),a);const g=[],b=[12,34,56][s];for(let x=0;x<b;x++){const v=d+(x+.27)/b*W;g.push(Q(s?8:4,2,(y,w)=>{const q=Z(x%3===0?10.31:4.72,28.86+.37*P(v*19),y),M=v+.016*(w-.5)+.021*k(W*y);return[q*k(M),-2.13+8.46*(q/30)**1.41+2.91*k(w*W)*k(W*y)**.56+.47*k(v*7)*y,q*P(M)]},!0))}ve(i,c,g),U(i,Re([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,d,W),a);for(const x of[d,d+W]){const v=Q(s?24:9,3,(y,w)=>{const q=y*30.31,M=-12.6+18.67*y**2.16,z=-2.21+8.32*y**1.49;return[q*k(x),Z(M,z,w),q*P(x)]});U(i,v,a)}if(p===0){const x=be(i,re(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),v=We(i,re(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(y=>{const w=y.step?1:y.progress,q=V(y.heat[0]*1.68);x.visible=w>.01&&q<.99,x.position.y=7.77+26*(1-w)-3.57*q,x.rotation.y=.23+(1-w)*.67,x.scale.set(1-.22*q,1-q,1-.21*q),v.visible=q>.03,v.scale.set(8.3*q,2.04*q,9.75*q)})}}return e()}const{min:Oo,max:Et,abs:wt}=Math,Be=t=>new H(t),Ce=t=>V(t)**2*(3-2*V(t)),xo=new Map;function Aa(t){if(xo.has(t))return xo.get(t);const s=Te(G(16777215,.668,0,{side:ne,vertexColors:!0}));if(xo.set(t,s),!t)return s;const o=ot();return s.envMapIntensity=.77,s.onBeforeCompile=e=>{e.uniforms.coir={value:o};const n=`varying vec3 nut; varying vec2 strip;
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
    `)},s.customProgramCacheKey=()=>"38f_coconut",s}function Ko(t,s,o,e,n,r,a=0,c=T){const u=[],p=[],i=[],d=[],m=o+1;for(let l=0;l<e.length;l++)for(let h=0;h<=o;h++){const g=a+h/o*c,{r:b,y:x,c:v,dx:y=0,dz:w=0}=r(g,e[l],h,l);if(u.push(b*k(g)+y,x,b*P(g)+w),i.push(v.r,v.g,v.b),p.push(g/T,n),!l||!h)continue;const q=h+m*l;d.push(q-m-1,q-m,q-1,q-1,q-m,q)}const f=Ee(u,d,p,i);if(c===T){const l=f.attributes.normal,h=new ae,g=new ae;for(let b=0;b<e.length;b++){const x=m*b;h.fromBufferAttribute(l,x),g.fromBufferAttribute(l,x+o),h.add(g).normalize(),h.toArray(l.array,x*3),h.toArray(l.array,(x+o)*3)}}return U(t,f,Aa(s))}const Ra=[[.047,0],[.047,29.82],[.56,33.18],[2.77,36.12],[7.3,40.34],[14.02,44.78],[19.34,47.41],[26.43,49.16],[37.78,49.87],[51.32,50.05],[64.81,49.91],[72.58,49.48],[78.19,49.17],[79.17,49.03],[80.04,48.63],[81.71,47.19],[88.37,42.21],[95.31,36.11],[102.71,29.87],[107.34,25.93],[109.64,23.71],[110.12,22.64],[110.18,21.54],[110.07,19.18],[109.81,18.31],[107.17,18.58,1],[99.92,26.01,1],[90,36.1,1],[74,43.08,1],[33,41.13,1],[17,28.1,1],[16.998,0,1]];function _a(t,s){let o=1;for(let e=0;e<6;e++){const n=e*W/3+.086*k(e*12.27+s)+s,a=(.891+.025*P(e*3.87+s))/Et(.04,P(t-n));o=Oo(o,a)-.006*Ce(1-wt(o-a)*39)}return o}function La(t,s,o,e,n){const r=Ra.filter(([d],m)=>s>0||m%2||[0,12,14,20,22,24,28,30,31].includes(m)),a=Be(16775138),c=Be(14269324),u=Be(10927200),p=Array.from({length:o+1},(d,m)=>_a(m/o*T,e)),i=Ko(t,s,o,r,0,(d,[m,f,l],h)=>{if(l)return{y:m,r:f,c:Be(15057294).multiplyScalar(.657+.313*Ce((m-67)/41))};const g=k(d)*f,b=P(d)*f,x=qe(g*.054,b*.056,m*.048+e),v=qe(g*.179,b*.159,m*.216),y=Ce(m/10),w=Ce((m-73.9)/7.4)*(1-Ce((m-98.3)/11.73)*.951),q=1-p[h],M=1-Ce((m-4.6)/16.5),z=.158+.238*x+.117*v+.262*M+.261*w+1.107*q*w,C=Ce((.079-q+.031*x+.027*v)*18)*Ce((m-75.2)/3.01)*(1-Ce((m-78.3)/2.27)),S=a.clone().lerp(c,V(z)).lerp(u,.44*C);S.multiplyScalar(.848+.137*y+.03*x+.06*v);const D=Ce((m-70.18)/8.83)*(1-Ce((m-87)/19)),F=m+D*(1.671*k(2*d+e)+1.07*P(d+e)+2.26*q)+y*(v*.187+.119*x),A=f*(1-.982*w*q)+(1.11*x+.258*v+.41*P(d+e*2))*Oo(1,f/21)*(.86-.463*D),j=m>=70?xe(n,F)+5.12:0,_=m>=70?Et(A,j)+.176*Ce(1-wt(A-j)*1.21):A;return{y:F,r:_,c:S}});i.name="椰青 · 六面削肩"}const un=[[17,25],[33,38],[74,40],[90,33],[100,22.5],[107.16,14.99],[109.36,12.671],[110.19,13.23],[110.51,15.14],[110.19,17.64],[109.74,18.41],[107.17,18.62],[99.92,26.19],[90,36.19],[74,43.18],[33,41.17],[17,28.16],[17,25]];function mn(t,s,o,e,n,r){const a=Be(16775913),c=Be(16375732);function u(i,[d,m],f,l){const h=qe(.096*m*k(i),.096*m*P(i),e+d*.15),g=Ce((d-95)/13),b=m+.274*h*g,x=a.clone().lerp(c,.104+.137*h).multiplyScalar(.71+.274*Ce((d-27)/76));return{r:b,y:d+.26*h*g,c:x}}const p=Ko(t,s,o,un,1,u,n,r);for(const i of[n,n+r]){const d=Q(1,8,(m,f,l,h)=>{const g=u(i,un[l?h:16-h]);return[g.r*k(i),g.y,g.r*P(i)]});U(p,d,G(16774617,.389,0,{side:ne}))}return p}const Ba=[[0,21.61],[.51,21.88],[2.58,20.39],[5.23,16.88],[5.94,10.8],[6.18,6.26],[5.93,5.49],[5.28,5.14],[1,5.11],[-1.42,6.43],[-2.41,10.67],[-2.14,12.11],[-.42,14.4],[0,21.61]];function Ta(t,s,o){const e=[18,38,69][o],n=s.seed%971*.097;La(t,o,e,n,s);const r=mn(t,o,Math.ceil(e*.394),n,-.19,2.47);r.name="可刮取的白椰肉",mn(t,o,Math.ceil(e*.606),n,2.28,T-2.47).name="贴壳椰肉";const a=X(t,0,110.27,-20),c=Ko(a,o,e,Ba,2,(u,[p,i])=>{const d=qe(i*k(u)*.164,i*P(u)*.147,n),m=V(.077+.306*d+.381*Ce((i-18.26)/3.7)+.38*(1-Ce((i-5.8)/1.6))),f=Be(16774105).lerp(Be(11893816),m);return{y:p+.261*d,r:i+.36*d,c:f}});return c.position.z=20,c.name="环切椰盖",{crescent:r,lid:a}}function Ia(t,s,o,e){let n;const r=({uv:l,color:h},g,b)=>{l.buf[g*2+1]=-1;const x=qe(b.x*.207,b.y*.124,e*.081),v=V((wt(b.x)-33)*.086+.28*x),y=Be(16576985).lerp(Be(14265975),v);h.buf[3*g]=y.r,h.buf[3*g+1]=y.g,h.buf[3*g+2]=y.b};r.hollow=!0;const a=()=>{};a.hollow=!0;const u=pt(t,l=>{if(l.userData.fx)return!1;for(let h=l;h&&h!==t;h=h.parent)if(!h.visible)return!1;return!0},e,l=>l.parent.name==="液体"?!1:l.name==="椰青 · 六面削肩"||l.name==="环切椰盖"?r:(l.name==="纸吸管"&&(n=l.parent.parent.position.clone()),a)),p=Ue(o)*1e3;if(!o.ml||wt(e)>=40)return{...u,level:p};const i=Be(16775908),d=Be(13883054),m=n&&wt(e-n.z)<4.14,f=m?Math.sqrt(4.14**2-(e-n.z)**2):0;for(const l of[-1,1]){const h=[],g=Q(13,42,(b,x)=>{const v=Z(17,p,x),y=xe(o,v),w=Math.sqrt(Et(0,y*y-e*e)),q=m?Oo(w,Et(0,f+n.x*l)):0,M=l*Z(q,w,b),z=V(.529-.268*x+.347*b+.079*k(.13*v+.73*b)),C=i.clone().lerp(d,z);return h.push(C.r,C.g,C.b),[M,v,e+.004]},l<0);g.setAttribute("color",new le(h,3)),U(s,g,G(16777215,.419,0,{vertexColors:!0,side:ne})).name="椰水切面"}return{...u,level:p}}const bo=new Map;function yo(t,s,o,e){t.save(),t.translate(s,o),t.rotate(-.34),t.fillStyle="#ffd3b3",t.beginPath(),t.arc(0,0,e,0,T),t.fill(),t.fillStyle="#fff1d5",t.beginPath(),t.arc(0,0,e*.94,0,T),t.fill();for(let n=0;n<10;n++){const r=T*n/10;t.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],t.beginPath(),t.moveTo(P(r)*e*.12,k(r)*e*.12),t.arc(0,0,e*.855,r+.04,r+T*.1-.04),t.closePath(),t.fill(),t.strokeStyle="#f7a17e",t.lineWidth=1.2;for(let a=0;a<7;a++){const c=r+.08+a*.062,u=a%3*.15;t.beginPath(),t.moveTo(P(c)*e*(.19+u),k(c)*e*(.19+u)),t.lineTo(P(c)*e*(.8-u*.4),k(c)*e*(.8-u*.4)),t.stroke()}}t.restore()}function wo(t,s,o,e,n){const r=t.createRadialGradient(s-.3*e,o-.4*e,1,s,o,e);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),t.fillStyle=r,t.beginPath(),t.arc(s,o,e,0,T),t.fill(),t.fillStyle="#3f344f",t.beginPath();for(let a=0;a<10;a++){const c=a*T/10+n,u=(a%2?.18:.35)*e;t.lineTo(s+.1*e+u*P(c),o-.38*e+u*k(c))}t.closePath(),t.fill()}function Na(t){const s=document.createElement("canvas"),o=s.width=t===108?512:1536,e=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[t],[a,c,u,p,i,d]=r,m=ce(537);n.fillStyle=a,n.fillRect(0,0,o,e);const f=o/2;if(t===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(o,510),n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill();for(let l=0;l<11;l++){const h=l*160-65;n.fillStyle=l%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(h,e),n.lineTo(h+64,428+l%3*50),n.lineTo(h+160,e),n.closePath(),n.fill()}yo(n,f,450,121),yo(n,f-318,297,74),yo(n,f+340,495,90),n.strokeStyle="#ffdbb0";for(let l=0;l<52;l++){const h=m()*o,g=90+m()*580;Math.abs(h-f)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(h,g,2+m()**2*8,0,T),n.stroke())}}else if(t===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let l=0;l<=o;l+=8)n.lineTo(l,432+38*k(l*.014));n.lineTo(o,e),n.lineTo(0,e),n.closePath(),n.fill(),wo(n,f-62,459,79,.43),wo(n,f+54,411,70,.91),wo(n,f+40,501,74,1.17)}else if(t===100)for(let l=0;l<9;l++)n.save(),n.translate(f,454),n.rotate(l*T/9+.21),n.fillStyle=l%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let l=0;l<16;l++){n.beginPath();for(let h=0;h<=o;h+=4)n.lineTo(h,352+l*13+22*k(h*.011+l*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=c,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",f,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(p,f,200),n.font="bold 23px sans-serif",n.fillText(i,f,251),n.fillStyle=u,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",f,655),n.font="21px serif",n.fillText(d+" mL",f,703),t!==108){n.textAlign="left",n.fillStyle=c,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=c;for(let l=160;l<360;l+=17)n.fillRect(60,l,128+104*m(),2.6);for(let l=65;l<280;l+=5+5*m())n.fillRect(l,474,1.5+m()*3.6,92)}return s}function Zo(t,s=.39,o=0){if(!bo.has(t)){const e={100:14135431,101:15893877,107:15391727,108:6833202}[t];let n;typeof document<"u"&&(n=Te(new fs(Na(t))),n.colorSpace=kn,n.anisotropy=4),bo.set(t,Te(G(n?16777215:e,s,o,n?{map:n}:{})))}return bo.get(t)}function Gn(t,s,o,e,n,r,a=T){const c=Re([[o,n],[e,n]],r,-a*.5,a);return U(t,c,Zo(s,.48))}function On(t,s,o,e=2){const n=[16,34,62][e],r=G(14867406,.26,.74,{side:ne}),a=X(t,0,s,0),c=be(a,r,12.2,.37,10.4,o+4,.2,0,.18);c.userData.handle="peel";const u=e===2?12:5,p=U(a,Q(n,u,()=>[0,0,0],!0),r);p.userData.handle="peel";const i=p.geometry.getAttribute("position"),d=X(a);he(d,J(15785938,.27),e?11:5,f=>[P(f*2.12)*5,-.76,k(f*2.19)*3,1.2,.51,.97],6);let m=-1;return(f,l=!0)=>{if(c.visible=l,f===m)return;m=f;const h=o-f*o*2;for(let g=0;g<=n;g++){const b=(g/n-.5)*W,x=o*k(b),v=Math.max(0,x-h),y=Math.min(W*.91,v/4.1),w=Math.max(0,v-W*.91*4.1),q=Math.min(h,x)+4.1*k(y)-w*.79,M=4.1*(1-P(y))+w*.63;for(let z=0;z<=u;z++){const C=P(b)*o*(z/u*2-1);i.setXYZ(z*(n+1)+g,q,M+.12*P(1.91*C+.77*x),C)}g===n&&(c.position.set(q+5.12*P(y),M+5.12*k(y),0),c.rotation.z=y,d.position.set(q-o*.76,M*.62,0),d.rotation.z=.79*y,d.visible=f>.38)}i.needsUpdate=!0,p.geometry.computeVertexNormals(),p.geometry.computeBoundingSphere()}}function Kn(t,s=2){const o=X(t),e=[14,35,72][s],n=G(11641034,.35,0,{side:ne});if(we(o,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],e),s){const r=[],a=s===2?62:32;for(let c=0;c<a;c++){const u=T*c/a;r.push(new Ao(.78,10,.51).translate(0,7.11,21.95).rotateY(u))}ve(o,J(12760538,.37),r),se(o,J(13747935,.33),17.74,.28,15.47,e),se(o,J(16776438,.4),7.04,.56,15.58,e),be(o,16777198,7.92,.27,.78,0,15.61,0,.09)}return o.userData.handle="cap",o}function Wa(t,s,o){Xo(t,s,o);const e=[18,36,61][o],n=G(16315886,.41,0,{transparent:!0,opacity:.76,side:ne});we(t,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],e,0,0,0,11),Gn(t,107,22.45,80.16,31.06,e),se(t,J(12629458,.39),21.16,1.59,113.51,e),se(t,J(15921133,.4),20.54,1.06,111.18,e);const r=X(t);if(o>0){const f=[];for(let h=0;h<=54;h++){const g=T*h/18;f.push([20.15*k(g),117.76+h*.157,20.15*P(g)])}Fe(t,J(15261144,.41),f,.64,54,5);const l=ce(s.seed+1537);he(r,re(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const h=l()*T,g=l()*20+6;return[k(h)*g,11.63+l()*6.57,P(h)*g,1+l()*2.45,1.61,1.9]},6,0)}const a=X(t),c=re(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:ne}});function u(f,l){return U(a,Q(o===2?48:18,8,(h,g)=>{const b=f+h*l,x=.72*k(17*b)+.69*P(25*b)+2.58*Math.max(0,k(8*b))**6,v=91.71+2.23*P(b*3.25)+1.64*V(x),y=Z(78.11-x,v,g),w=xe(s,y)-.31-.19*k(23*b+g*7);return[w*k(b),y,w*P(b)]}),c,0,0,0,6)}u(.77,T-1.54);const p=u(-.77,1.54),i=Pt(t,s,o,()=>31,13.09,86,62);let d,m;return s.step===0&&(d=Kn(t,o)),s.step<2&&(m=On(t,130.52,19.53,o)),f=>{if(d){const l=f.step>0?1:f.progress;d.position.y=115.87+11.78*l+24.71*V((l-.73)*3.71),d.rotation.y=l*T*2.76,d.rotation.z=.42*V((l-.78)*4.54),d.visible=l<.999}i&&(i.visible=f.ml>0),a.visible=f.ml<198||f.removed?.includes(0),p.visible=!f.finishStep,r.visible=(f.finishStep||0)<2,r.position.y=f.ml<=.005?-3.69:0,m&&m(f.step===1?f.progress:0,f.step===1||f.progress>.76)}}function Ua(t,s,o=2){Xo(t,s,o);const e=[15,34,61][o],n=J(12040372,.18,.86);Gn(t,100,22.17,101.71,31.59,e);const r=[];for(const m of[-1,1])r.push(Ne([[12.93*m,166.68,-.2],[14.43*m,170.3,-4.8],[13.4*m,178.36,-12.8],[11.7*m,185,-14.4]],.94,14,5));if(ve(t,n,r),se(t,n,13.49,.98,168.42,e),se(t,ie("rim"),13.82,1.76,183.87,e,0,0,12),se(t,ie("heavy"),13.96,1.39,158.7,e,0,0,12),o){const m=[];for(let f=0;f<31;f++){const l=f*T/31;m.push(Ne([[31.4*k(l),106.33,31.4*P(l)],[31.61*k(l),116.4,31.61*P(l)],[29.2*k(l),128.1,29.2*P(l)]],.92,9,4))}ve(t,ie("heavy"),m,12),Pt(t,s,o,f=>xe(s,f)+1.88,9.42,148,98)}const a=X(t,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",Fe(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,o?31:15,6);const u=X(t,0,184.4,-14.4),p=[];for(const m of[-1,1])p.push(Oe(t,n,.95,1,11.7*m,184.21,-14.4,8));const i=X(u,0,3.94,14.4);i.userData.handle="cork";for(const m of[-1,1])Fe(i,n,[[11.7*m,-3.4,-14.4],[13.56*m,7.61,-8.14],[13.37*m,7.69,1.11]],.96,7,5);const d=re(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return we(i,d,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],e),se(i,J(11874080,.42),12.82,1.82,2.81,e),Oe(i,n,1.02,30,0,7.52,1.11,8).rotation.z=W/2,Oe(i,J(9254976,.36),8.3,.23,0,10.63,0,e),o&&se(i,J(15582346,.32,.16),5.82,.37,10.9,e),m=>{const f=V(m.step+m.progress),l=V(m.step-1+m.progress);a.rotation.x=-f*1.27;const h=V(l/.25)*(1-V((l-.39)/.54));u.position.y=184.4+f*.96+10.26*h,u.rotation.x=-2.79*V((l-.23)*1.39);for(const g of p)g.position.y=(184.4+u.position.y)*.5,g.scale.y=u.position.y-184.4+1.18}}function Zn(t,s,o){const e=s===108,n=X(t);n.userData.handle="straw";const r=J(e?16182234:16773839,.51),a=e?o?14:8:[10,18,28][o],c=X(n),u=e?2.52:4.14,p=e?82.1:136.8,i=[[0,u],[p,u],[p+.26,u-.44],[p-.07,u-.56],[p-4.6,u-.56]];e||i.push([0,u-.56],[0,u]),we(c,r,i,a).name="纸吸管";const d=X(n,0,e?11.4:p-1.25,0),m=e?77.5:26.75,f=e?1.99:4.19,l=[[0,f],[m,f],[m+.23,f-.46],[m,f-.57],[m-5.3,f-.57]];if(e||l.push([0,f-.57],[0,f]),we(d,r,l,a),Oe(d,J(6634533,.71),f-.58,.21,0,m-4.7,0,10),o){const b=[];for(let x=0;x<8;x++)b.push(new _o(f+.08,.22,4,e?a:Math.min(a,18)).rotateX(-W/2).translate(0,m-18+x*.91,0));ve(d,J(14733494,.42),b)}const h=X(n),g=e?ie("heavy"):G(14998203,.56);be(h,g,e?9.26:13.7,e?94.64:162.6,e?5.7:8.51,0,e?43.2:80.4,0,1.6,13);for(const b of[-1,e?88.45:159.12])be(h,16378321,e?9.45:14.86,3.58,1.81,0,b,0,.42);return{origin:n,inner:d,sleeve:h}}function Ya(t,s,o=2){const e=[12,24,48][o],{lid:n,crescent:r}=Ta(t,s,o);let a;if(s.step===0){a=X(n,0,6.44,20),a.userData.handle="tab",Oe(a,J(14136945,.35),6.04,5.82,0,-2.42,0,e);const i=se(a,J(7511878,.33),6.08,.99,1.02,e,4.77);i.rotation.z=.21}const c=Zn(t,102,o),{origin:u,sleeve:p}=c;return i=>{const d=i.step+i.progress,m=i.lidLift??(i.finishStep?1:0);r.visible=(i.finishStep||0)<2,a&&(a.position.y=6.44+28*V(d),a.rotation.z=.93*V(d)),n.rotation.x=-1.87*V((m-.39)*1.68),p.visible=d<2;const f=V((d-1.71)/.29),l=us.smoothstep(d,1,1.71),h=V(d-2),g=V((m-.44)*3.4),b=111*V(m/.42)-127.537*V((m-.76)/.24),x=1-f*f*(3-2*f),v=56.65*x+69.49*g,y=Z(1.02061,.878,g),w=3.08+174.92*l-160.61*h+b;u.position.set(k(y)*v,w,P(y)*v),u.rotation.set(-.197*g,y,0,"YXZ"),p.position.set(0,3.08+2.4*(1-x)-w,56.65*(1-x)),p.rotation.x=.31*(1-x),p.scale.z=1-.74*(1-x)}}function Ha(t,s,o=2){const e=X(t),n=re(14730143,{rough:.58,grain:.29,dots:.1}),r=re(6832945,{rough:.55,grain:.31,scale:1.32}),c=[U(e,new Ao(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const h of[-1,1]){const g=U(e,new zn(62.17,101.01,8,14),Zo(108,.58),0,51.97,h*21.36);h<0&&(g.rotation.y=W),c.push(g);const b=U(e,Q(1,1,(x,v)=>[(x-.5)*63.7,102.41+16.89*v,h*(1-v)*21.29]),h===1?n:r);b.material.side=ne,U(e,Q(3,2,(x,v)=>[h*(31.87-8.23*k(x*W)*k(v*W)),102.39+v*16.87,(x-.5)*42.59*(1-v)]),n),Fe(e,J(12030313,.38),[[h*31.67,102.77,-20.71],[h*27.56,111.64,0],[h*31.67,102.77,20.71]],.52,8,4)}be(e,r,64.18,9.34,1.72,0,123.17,0,.78);for(let h=0;h<4;h++)be(e,10056012,61.48,.4,.42,0,123+h*1.08,1.03);const u=X(e,-11.88,111.13,10.56);u.rotation.x=.683,se(u,J(8475443,.3),4.12,.63,.21,18);const p=Oe(u,G(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:i,sleeve:d,inner:m}=Zn(e,108,o),f=c.map(h=>h.geometry.attributes.position.clone());let l=-1;return h=>{const g=h.step+h.progress,b=V(g),x=V(g-1),v=V(g-2),y=h.crushed?V(+h.crushed):0;if(d.visible=g<1,d.position.set(8.6*b,-35*b,0),d.rotation.z=b*.23,m.position.y=11.02+64.76*x,i.position.set(Z(25.51,-11.88,b),5.71+119.27*b-118.96*v,Z(24.3,10.56,b)),i.rotation.z=.01+.41*k(W*b),p.rotation.x=.41*v,y!==l){l=y;for(let w=0;w<c.length;w++){const q=c[w].geometry.attributes.position,M=f[w];for(let z=0;z<M.count;z++){const C=M.getX(z),S=M.getY(z),D=M.getZ(z),F=V(1-Math.abs(S)*.0194),A=F*F*(3-2*F),j=1-.33*A*y,_=(1.12*k(S*.28)+.91*k(2.27*S+C*.13))*A*y;q.setXYZ(z,C*(1+.092*A*y),S+_,w?(j-1)*21.16+_:D*j+Math.sign(D)*_)}q.needsUpdate=!0,c[w].geometry.computeVertexNormals()}}e.scale.set(1+.06*y,1-.23*y,1-.86*y)}}function Ea(t,s){const{root:o,base:e}=tt("饮品拆封残件"),n=J(12030032,.29,.48);if(t===100)se(e,n,13.73,.86,.88,21),be(e,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(t===102&&s===0)Oe(e,13874036,6.14,5.72,0,2.97,0,19),se(e,7511878,6.08,.95,6.51,18,4.77);else if(t===107&&s===0)Kn(e,2);else if(t===107)On(e,1.81,18,2)(.71);else if(t===108||t===102){const r=t===108?91:151;be(e,t===108?ie("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])be(e,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return o}const qo=new Map;function Xa(t){return qo.has(t)||qo.set(t,Te(G(16777215,t?.28:.39,t?.71:0,{side:ne,vertexColors:!0}))),qo.get(t)}function Ga(t,s,o,e){if(s.length<2)return;const n=new Ve().copy(t.matrixWorld).invert(),r=new Ve,a=new To,c=[],u=[],p=[],i=[],d=new ae,m=new H;for(const h of s){const g=h.geometry,b=g.attributes,x=c.length/3;r.multiplyMatrices(n,h.matrixWorld),a.getNormalMatrix(r);for(let v=0;v<b.position.count;v++)d.fromBufferAttribute(b.position,v).applyMatrix4(r),c.push(d.x,d.y,d.z),d.fromBufferAttribute(b.normal,v).applyNormalMatrix(a),u.push(d.x,d.y,d.z),o.vertexColors&&(b.color?m.fromBufferAttribute(b.color,v):m.set(16777215),m.multiply(h.material.color),p.push(m.r,m.g,m.b));if(g.index)for(const v of g.index.array)i.push(v+x);else for(let v=0;v<b.position.count;v++)i.push(x+v);h.removeFromParent()}const f=new Kt;f.setAttribute("position",new le(c,3)),f.setAttribute("normal",new le(u,3)),p.length&&f.setAttribute("color",new le(p,3)),f.setIndex(i);const l=U(t,f,o);e!=null&&(l.userData.part=e)}function Oa(t,s,o){if(!s.owner?.startsWith("stock:")||o>1||o===1&&+s.id!=79||+s.id==73||+s.id==104)return t;const e=t.children[0],n=new Map;t.updateWorldMatrix(!0,!0);function r(a,c){if(a.visible){if(c=a.userData.part??c,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const u=Xa(a.material.metalness>.52),p=u.id+":"+c;n.has(p)||n.set(p,{part:c,m:u,list:[]}),n.get(p).list.push(a)}for(const u of a.children)r(u,c)}}r(e);for(const{list:a,m:c,part:u}of n.values())Ga(e,a,c,u);return delete t.userData.setProgress,delete t.userData.update,t}const jo={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function Ka(t){const s=t.dipRemoved??t.removed,o=jo[t.id].filter((c,u)=>!s.includes(u)),e=Math.min(...o.map(c=>c[0])),n=Math.max(...o.map(c=>c[1])),r=V((n-e)*.296,7.51,28.22),a=t.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-e)-r}}function pn(t,s,o=!1){const e=G(16777215,o?.28:.13,.018,{vertexColors:!0,side:ne,envMapIntensity:1.42,transparent:!o,opacity:o?1:t===1?.46:.61});return o||(e.depthWrite=!0),e.customProgramCacheKey=()=>"isle38-glaze-"+(o?"piece":"coating"),e.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),o||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},e}const gt=()=>({p:new ae,n:new ae,d:0});function _t(t,s,o){const e=t.d/(t.d-s.d);return o.p.lerpVectors(t.p,s.p,e),o.n.lerpVectors(t.n,s.n,e).normalize(),o.d=0,o}function Za(t,s,o,e,n,r,a,c){const u=[],p=[],i=[],d=[],m=ce(e.seed+o*8843),f=e.sauce===1,l=new H(f?14387752:5379334),h=new H(f?16763990:11749910),g=new H,b=new Ve().copy(t.matrixWorld).invert(),x=new Ve,v=new To,y=gt(),w=gt(),q=gt(),M=gt(),z=gt(),C=new ae,S=new ae,D=new ae,F=e.seed%67*.24;function A(L){const{p:R,n:N,d:K}=L,E=V(K*.162),O=.05+E*(.15+.043*P(.51*R.z+.29*R.y));u.push(R.x+N.x*O,R.y+N.y*O,R.z+N.z*O),p.push(N.x,N.y,N.z),g.copy(l).lerp(h,.56-.39*E+.12*k(.51*R.z+.33*R.x)).multiplyScalar(.79+m()*.35),i.push(g.r,g.g,g.b)}function j(L,R,N){if(L.n.y+R.n.y+N.n.y<-.93||(A(L),A(R),A(N),n===0||L.n.y+R.n.y+N.n.y<1.29))return;const K=.5*D.crossVectors(C.subVectors(R.p,L.p),S.subVectors(N.p,L.p)).length(),E=Math.floor(K*(f?.066:.019)*(n===2?1:.44)+m());for(let O=0;O<E;O++){const te=Math.sqrt(m()),ee=m(),fe=(1-te)*L.p.x+te*(1-ee)*R.p.x+te*ee*N.p.x,ye=(1-te)*L.p.y+te*(1-ee)*R.p.y+te*ee*N.p.y,ue=(1-te)*L.p.z+te*(1-ee)*R.p.z+te*ee*N.p.z;d.push([fe,ye+.32,ue])}}function _(L,R,N){j(L,_t(L,R,M),_t(L,N,z))}function I(L,R,N){const K=_t(R,N,M),E=_t(L,N,z);j(L,R,K),j(L,K,E)}if(s.traverseVisible(L=>{if(!L.isMesh||L.isInstancedMesh||L.material.transparent||L.material.metalness>.68)return;const R=L.geometry,N=R.attributes.position,K=R.attributes.normal,E=R.index?.array;if(!K)return;x.multiplyMatrices(b,L.matrixWorld),v.getNormalMatrix(x);function O(ee,fe){const ye=E?E[fe]:fe,ue=ee.p.fromBufferAttribute(N,ye).applyMatrix4(x);ee.d=c*ue.x-a+.22*(ue.y-10)+1.65*k(.49*ue.z+F)+1.47*P(.144*ue.y+.31*ue.z)+.52*k(.81*ue.z+.54*ue.y),ee.n.fromBufferAttribute(K,ye).applyNormalMatrix(v)}const te=Math.min(E?.length||N.count,R.drawRange.count);for(let ee=0;ee<te;ee+=3)switch(O(y,ee),O(w,ee+1),O(q,ee+2),(y.d>0?1:0)+(w.d>0?2:0)+(q.d>0?4:0)){case 1:_(y,w,q);break;case 2:_(w,q,y);break;case 4:_(q,y,w);break;case 3:I(y,w,q);break;case 5:I(q,y,w);break;case 6:I(w,q,y);break;case 7:j(y,w,q);break}}),!u.length)return;const B=X(t);B.name=f?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const Y=new Kt;if(Y.setAttribute("position",new le(u,3)),Y.setAttribute("normal",new le(p,3)),Y.setAttribute("color",new le(i,3)),U(B,Y,pn(e.sauce,r),0,0,0,3),d.length){const L=f?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];he(B,pn(e.sauce,r,!0),d.length,R=>{const N=(f?.68:.46)*(.66+m());return[...d[R],N,N*.78,N*(1.12+m()),.36*m(),W*m(),.55*m(),L[R%L.length]]},n===2?6:5,4)}B.matrix.multiplyMatrices(new Ve().copy(s.matrixWorld).invert(),t.matrixWorld),B.matrixAutoUpdate=!1,s.add(B)}function $a(t,s,o){if(!s.sauce||!jo[s.id]||s.removed.length>=jo[s.id].length)return t;const e=t.children[0],{edge:n,side:r}=Ka(s),a={value:0};t.updateWorldMatrix(!0,!0);const c=[];e.traverseVisible(u=>{u.userData.part!=null&&c.push(u)});for(const u of c)Za(e,u,u.userData.part,s,o,a,n,r);if(+s.id==73){const u=t.userData.update,p=t.userData.lift;t.userData.lift=i=>{p?.(i),a.value=i*10.65*(.0177/.95)**2},t.userData.update=(i,d)=>{u(i,d),a.value=(+i.held||0)*10.65*(.0177/.95)**2},t.userData.update(s,0)}return t}const Nt={x:-26,z:-6.2,r:2.73},$n=t=>11.33+124.34*t;function Ja(t){const{x:s,z:o}=Nt,e=X(t,s,0,o);e.name="伸缩吸管",e.userData.handle="sipper";const n=G(12796464,.318,.046),r=G(16770228,.351),a=G(7090209,.475),c=G(14076595,.254,.702),u=X(e),p=we(u,c,[[0,1.62],[0,2.13],[1,2.13],[1,1.59],[0,1.62]],24);p.name="吸管内芯",we(u,n,[[.01,1.69],[.04,2.1],[.24,2.42],[4.4,2.36],[4.6,2.19],[4.63,1.94]],22),se(u,r,2.37,.14,3.29,24),Fe(e,r,[[0,137,0],[0,146,0],[-1,150,.15],[-4,153,.84],[-9,156,1.41],[-18,161,3.33],[-28,166,5.7]],2.71,22,19);const d=X(e,-28,166,5.7);d.quaternion.setFromUnitVectors(oe(0,1,0),oe(-10,5,2.37).normalize()),we(d,n,[[-12.9,2.52],[-12.7,2.78],[.21,2.78],[.43,2.58],[.45,2.1],[-5,2.1]],24),Oe(d,a,2.19,.24,0,-.98,0,20),se(d,r,2.76,.17,-8.82,24),se(d,r,2.76,.15,-9.75,24),we(e,n,[[133,2.18],[133.24,2.7],[134.33,2.78],[147,2.79],[148,2.3]],24),se(e,c,2.73,.27,136.74,24);const m=G(0,1);return m.visible=!1,U(e,new ms(7.6,36,3,8),m,-13,154,2.34).quaternion.copy(d.quaternion),{root:e,pose(l){u.position.y=l,p.scale.y=Math.max(1,137-l)}}}function Qa(t){let s;return o=>{const e=o.sipper!=null;e&&!s&&(s=Ja(t)),s&&(s.root.visible=e,e&&s.pose($n(o.sipper)))}}function ko(t,s,o,e,n,r,a,c,u=.19){const p=new ds(o,{depth:e,bevelEnabled:c>0,bevelThickness:u,bevelSize:u,bevelSegments:1,curveSegments:c===2?24:10});return p.rotateX(-W/2),U(t,p,s,n,r,a)}function Mo(t,s,o,e){const n=new ps;return n.absellipse(t,s,o,e,0,T,!0),n}function e1(t,s){const o=J(13224905,.23,.81),e=J(6842723,.29,.64),n=J(9145480,.31,.74),r=[20,36,72][s];we(t,o,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),se(t,e,24.68,.52,118.77,r);const a=new so;a.absarc(0,0,22.67,0,T,!1),a.holes.push(Mo(-13.2,0,7.77,9.68)),ko(t,o,a,.43,0,119.05,0,s);const c=X(t,-5.66,119.52,0);c.name="压舌";const u=new so;u.absellipse(-7.6,0,7.13,9.07,0,T,!1),ko(c,n,u,.33,0,-.47,0,s,.16),We(c,o,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const p=We(t,G(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),i=he(t,G(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,l=>{const h=T*l/17,g=l%2?6.17:5.8;return[-13.23+P(h)*g,118.94+.98*k(h),k(h)*g*1.16,.72,.68,.75]},5,11);se(t,e,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const m=X(t,-.71,120.96,0);m.name="拉环",m.userData.handle="tab";const f=new so;if(f.moveTo(-7.25,-3.14),f.quadraticCurveTo(-8,-.04,-7.25,3.14),f.quadraticCurveTo(-4.3,6.2,.68,5.91),f.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),f.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),f.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),f.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),f.holes.push(Mo(11.77,0,5.05,4.74)),f.holes.push(Mo(0,0,3.29,3.72)),ko(m,o,f,.73,0,-.34,0,s,.27),Oe(t,e,2.12,1.71,-.71,120.56,0,12),We(t,o,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){se(m,n,5.77,.44,.49,r,11.77),se(m,o,5.33,.35,.68,r,11.77);for(const l of[1,-1])Fe(t,n,[[1.3,119.87,9.66*l],[8.8,119.88,12.21*l],[14.38,119.86,9.42*l]],.43,11,4)}return l=>{const h=l.step>0?1:V(l.progress||0);p.visible=h>.23,i.visible=h>.49&&l.ml>282,c.rotation.z=V((h-.18)/.58)*1.18,m.rotation.z=h<.78?h*1.61:1.26-(h-.78)*4.87}}function t1(t,s,o){const e=[19,36,72][o],n=J(13224905,.24,.84),r=X(t);we(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],e);const a=o===2?18:o?8:2,c=Array.from({length:a+1},(b,x)=>[13+90*x/a,31.19]),u=Re([[9.28,31.03],...c,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],e,-W),p=u.getAttribute("position"),i=u.getAttribute("uv");for(let b=0;b<p.count;b++)i.setY(b,(p.getY(b)-9.3)/108.48);U(r,u,Zo(101,.29,.32));const d=Re([[117.95,26.24],[111.5,27.87],[105,30.21],...c.map(([b])=>[b,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],e,-W);U(r,d,J(6381145,.38,.69));const m=e1(r,o),f=[u,d],l=f.map(b=>b.attributes.position.clone());let h=0;const g=Pt(r,s,o,()=>31.2,16,102,104);return b=>{m(b),g&&(g.visible=!b.crushed);const x=b.crushed?V(+b.crushed):0;if(x!==h){for(let v=0;v<f.length;v++){const y=f[v],w=y.attributes.position,q=l[v];for(let M=0;M<q.count;M++){const z=q.getX(M),C=q.getY(M),S=q.getZ(M),D=Math.atan2(S,z),F=V((C-13)/90),A=Math.sqrt(Math.max(0,k(W*F)))*x,j=k(10*W*F+.86*k(3*D))*.15,_=1+A*(j-.12+.242*P(3*D+F*W)+.097*k(9*D+.42*F));w.setXYZ(M,z*_+3.5*A,C+A*(5.1*k(6*D+3*F)+2.9*P(2*D+6*F)),S*_-2.84*A)}w.needsUpdate=!0,y.computeVertexNormals(),y.computeBoundingSphere()}h=x}r.scale.set(1+.08*x,1-.74*x,1+.06*x)}}const dn=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,o1=`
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
`,n1=`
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
`;function s1(t){const s=G(15072252,.089,.02,{transparent:!0}),o=new ge,e=new ge,n=new ae(.501,.482,.486).multiplyScalar(t);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:o},r.uniforms.uBath={value:e},r.uniforms.uIceNoise={value:ot()},r.uniforms.uIceSize={value:n},r.vertexShader=dn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=dn+r.fragmentShader.replace("void main() {",o1+`
void main() {`).replace("#include <opaque_fragment>",n1)},{material:s,plane:o,tint:e,side:t}}function r1(){const t=js(!0),s=G(16777215,.273,0,{map:t,bumpMap:t,bumpScale:134e-6,envMapIntensity:1.026});return s.customProgramCacheKey=()=>"isle38-lime-cut",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
        vec4 cell=texture2D(map,vMapUv);
        float limb=length(vMapUv-.5)*2.;
        vec3 juice=mix(vec3(.739,.778,.279),vec3(.391,.513,.078),smoothstep(.17,.936,limb));
        juice*=.663+.43*cell.r+.382*cell.g;
        vec3 albedo=vec3(.927,.951,.587)*(.895+.16*cell.g);
        diffuseColor.rgb=mix(juice,albedo,cell.a);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.368,.176,cell.b*(1.-cell.a));
      `).replace("#include <opaque_fragment>",`
        float edge=1.-abs(dot(normalize(vViewPosition),normal));
        outgoingLight+=mix(vec3(.323,.397,.065),vec3(.576,.567,.307),cell.a)*(.223+.406*cell.b+.261*edge*edge);
        #include <opaque_fragment>
      `)},s}function a1(t,s,o=2){const e=X(t);e.name="青柠薄轮";const n=[21,32,54][o],r=ce(s.seed+491)()*T,a=(i,d,m)=>{const f=Math.atan2(i,m),l=1+.0046*k(3*f+r)+.0029*P(7*f);return[i*l,d+m*.003+.047*k(f*4+r),m*l]},c=Re([[-2.62,21.35],[-2.64,22.2],[-2.02,22.69],[.3,22.78],[1.91,22.63],[2.67,22.18],[2.62,21.35]],n);U(e,Zt(c,a),re(7446819,{grain:.43,wet:.43,dots:.34,rough:.347,scale:1.44}));const u=[],p=[[1.89,2.767],[4.12,2.847],[12,2.928],[18.08,2.771],[20.68,2.713],[21.35,2.62]];for(const i of[-1,1]){const d=[0,i*2.6,0],m=[],f=[.5,.5];for(const[l,[h,g]]of p.entries())for(let b=0;b<n;b++){const x=b*T/n;d.push(...a(h*k(x),g*i,h*P(x))),f.push(.5+k(x+r)*h/44,.5+P(x+r)*h/44);const v=l*n+1+b,y=l*n+1+(b+1)%n;l===0?m.push(0,v,y):m.push(v-n,v,y-n,y-n,v,y)}u.push(Ee(d,i<0?m.reverse():m,f))}return ve(e,r1(),u),s.id===98&&e.traverse(i=>{i.isMesh&&(i.material.userData.shared&&(i.material=i.material.clone(),delete i.material.userData.shared),i.material.transparent=!0,i.material.forceSinglePass=!0,i.material.depthWrite=!0,i.renderOrder=3.28)}),e}function i1(t,s,o){const e=X(t);e.name="冰块";const n=ce(s),r=23.2+1.3*n(),a=new yn(r,r*.96,r*.97,o===2?2:1,2.24);Zt(a,(u,p,i)=>{const d=Math.max(0,(u+p+i-r*.94)/3);return[u-d+.19*k(.34*p+.53*i),p-d+.21*k(.42*u+.36*i),i-d+.18*P(.49*p+.27*u)]});const c=s1(r);if(e.contact=c,U(e,a,c.material,0,0,0,8.24).userData.seatGlass=!0,U(e,a,ie("back",!0),0,0,0,2),o){he(e,ie("bubble"),o===2?17:7,p=>{const i=n()*16-8,d=.17+n()*.45;return[n()*7-3.5,i,n()*7-3.5,d,2*d+n()*.9,d,.17,1.4*n(),.24]},5,4);const u=Q(7,3,(p,i)=>[p*15.28-7.14,(i-.5)*(1-p)*9.31+3.72*p+n()*1.42,4.14*P(p*3+i*.74)]);U(e,u,G(16777215,.27,.06,{transparent:!0,opacity:.14,side:ne}),0,0,0,3),ve(e,ie("rim"),[Ne([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),Ne([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(o>0){const u=G(13099756,.167,.066,{transparent:!0,opacity:.183});ve(e,u,[Ne([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),Ne([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),Ne([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return e}function c1(t){const s=t.node.quaternion;t.axes[0].set(1,0,0).applyQuaternion(s),t.axes[1].set(0,1,0).applyQuaternion(s),t.axes[2].set(0,0,1).applyQuaternion(s)}function Xt(t,s){const o=t.axes,e=t.half;return Math.abs(o[0].dot(s))*e[0]+Math.abs(o[1].dot(s))*e[1]+Math.abs(o[2].dot(s))*e[2]+2.21}function l1(t,s,o){const e=t.node.position,n=s.node.position;if(o.subVectors(n,e),o.lengthSq()>1640)return;let r=1/0,a,c;for(let p=0;p<6;p++){const i=p<3?t.axes[p]:s.axes[p-3],d=o.dot(i),m=Xt(t,i)+Xt(s,i)-Math.abs(d);if(m<=0)return;m<r&&(r=m,a=i,c=d>0?1:-1)}const u=.505*r*c;e.addScaledVector(a,-u),n.addScaledVector(a,u)}function f1(t,s,o){const e=t.node.position,n=t.axes,r=e.x-Nt.x,a=e.z-Nt.z;if(e.y<s-21||r*r+a*a>576)return;const c=(137+s)/2,u=e.y-c,p=137-c;let i=1/0,d=0,m=0,f=0;for(let l=0;l<8;l++){if(l<3)o.copy(n[l]);else if(l<6){const v=n[l-3];o.set(-v.z,0,v.x)}else l===6?o.set(r,0,a):o.set(0,1,0);const h=o.lengthSq();if(h<1e-5)continue;o.multiplyScalar(1/Math.sqrt(h));const g=r*o.x+u*o.y+a*o.z,x=Nt.r*Math.sqrt(Math.max(0,1-o.y*o.y))+p*Math.abs(o.y)+Xt(t,o)-Math.abs(g);if(x<=0)return;if(x<i){const v=g<0?-1:1;i=x,d=o.x*v,m=o.y*v,f=o.z*v}}e.x+=d*i,e.y+=m*i,e.z+=f*i}function u1(t,s,o,e,n){const r=t.node.position,a=t.axes,c=t.half;for(let u=0;u<8;u++){n.copy(r);for(let d=0;d<3;d++)n.addScaledVector(a[d],(u>>d&1?1:-1)*c[d]);if(n.y>e+3&&t.falling)continue;const p=xe(s,n.y)-2.48,i=Math.hypot(n.x,n.z);i>p&&(r.x-=n.x*(1-p/i),r.z-=n.z*(1-p/i)),n.y<o+2.35&&(r.y+=o+2.35-n.y),n.y>e-2.31&&!t.falling&&(r.y-=n.y-e+2.31)}}function m1(t,s,o,e,n,r){const a=t.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let c=1/0;const u=r||n.y>0?1:-1;for(let p=0;p<9;p++){if(p<3?e.copy(t.axes[p]):p===3?e.copy(o):p<7?e.crossVectors(o,t.axes[p-4]):p===7?e.copy(n).addScaledVector(o,-n.dot(o)):e.set(0,1,0),e.lengthSq()<1e-6)continue;e.normalize();const i=e.dot(o),d=n.dot(e),f=3.34*Math.abs(i)+22.91*Math.sqrt(Math.max(0,1-i*i))+Xt(t,e);if(Math.abs(d)>=f)return;Math.abs(e.y)>.003&&(c=Math.min(c,(f-Math.sign(e.y)*u*d)/Math.abs(e.y)))}a.y+=Math.min(7.3,c+.041)*u}function p1(t,s,o){const e=[];let n,r;const a=et(s).min,c=et(s).max,u=ce(s.seed+467),p=s.id===98?-.824+u()*.19:u()*T,i=oe(),d=oe(),m=oe(),f=new H;return(l,h=0)=>{const g=Math.min(3,l.ice||0);if(!e.length&&!n&&!l.lime&&!g)return;const b=r==null?0:Math.min(.09,Math.max(0,h-r)),x=r==null;r=h;const v=Ue(l)*1e3,y=k(l.tilt||0),w=P(l.tilt||0),q=l.pulse||0,M=l.swirl||0;if(l.lime&&!n&&(n=a1(t,l,o)),n){n.visible=!!l.lime;const D=!!l.limeSettled,F=V(v/Math.max(.27,w),a,c),A=V((F-a-(D?30:32))/(D?42:38)),j=A*A*(3-2*A),_=g&&!D?30.7:5.14,I=V(F-(g?38.74:7.2),a+5.32,c-13),B=1-V((l.dropLime||0)/.42),Y=.049+(g?1.27:.43)*j;n.rotation.set(Y+.017*k(h*1.5),.12+.036*k(h*.8),.05-.984*j+.11*M-.17*y),d.set(0,1,0).applyQuaternion(n.quaternion);const L=22.96*Math.sqrt(Math.max(0,1-d.y*d.y))+3.13*Math.abs(d.y),R=V(Z(a+_,I,j),a+L+.19,c-L-.35);n.position.set(16.37*j+.34*k(h*1.1),Z(c+28,R,B*B),.18+8.64*j);for(let N=0;N<32;N++){const K=(N>>1)*T/16;i.set(k(K)*22.83,(N%2?1:-1)*2.92,P(K)*22.83).applyQuaternion(n.quaternion).add(n.position);const E=Math.hypot(i.x,i.z),O=xe(l,i.y)-.22;E>O&&(n.position.x-=i.x*(1-O/E),n.position.z-=i.z*(1-O/E))}}for(;e.length<g;){const D=e.length,F=i1(t,l.seed+3+D*113,o),A=F.contact.side*.5;e.push({node:F,axes:[oe(),oe(),oe()],half:[A-2.24,A*.96-2.24,A*.97-2.24],velocity:oe(),target:oe(),falling:!1})}const[z,C]=l.hit;f.set(it(l));const S=l.ml>0?1-(l.liquid[98]||0)/l.ml:0;for(let D=0;D<e.length;D++){const F=e[D],A=F.node;if(A.visible=D<g,D>=g)continue;const j=(n?.visible?[1.065,-1.065,W][D]:p+D*T/Math.max(g,2))+M*(l.id===98?.226:.37)+.037*P(h*.98+D),_=g===1?7:Math.min(16.36,xe(l,v)-14.47);let I=k(j)*_,B=P(j)*_;const Y=(v-y*I-[8.34,8.67,9.49][D])/Math.max(.28,w),L=l.id===98?V((v-58)/40)*(D===0?-.36:D===1?3.72:-2.49):0,R=V(Y+L+1.13*k(h*2.04+D*4)*q,a+12.3,c-12.4),N=V(1-Math.hypot(I-z*1e3,B-C*1e3)/31)*q;I+=(I-z*1e3)*N*.53,B+=(B-C*1e3)*N*.53;const K=1-V(((l.dropIce||0)-.056*(2-D))/.42);if(F.falling=K<1,F.target.set(I,Z(c+21+D*5,R,K*K),B),x||F.falling)A.position.copy(F.target);else if(b>0){const O=Math.ceil(b/.016);for(let te=0;te<O;te++){const ee=b/O;F.velocity.addScaledVector(i.subVectors(F.target,A.position),ee*224),F.velocity.multiplyScalar(Math.exp(-ee*14)),A.position.addScaledVector(F.velocity,ee)}}const E=l.id===98?V((v-59)/43)*V(1-2*Math.abs(y)):0;A.rotation.set(.116*k(j)+.07*q+E*(D===0?.23:D===1?.144:-.188),.17*P(2.13*j)+1.57*D+.08*M+E*(D===0?.192:D===1?-.552:.392),.18*P(j)-.24*y+.073*k(2.16*j)+E*(D===0?.241:D===1?-.197:.148)),c1(F)}for(let D=0;D<8;D++){for(let F=0;F<g;F++){const A=e[F];for(let j=F+1;j<g;j++)l1(A,e[j],i);l.id===98&&l.sipper!=null&&f1(A,$n(l.sipper),i),n?.visible&&m1(A,n,d,i,m,l.limeSettled&&!l.dropLime)}for(let F=0;F<g;F++)u1(e[F],l,a,c,i)}for(let D=0;D<g;D++){const F=e[D],A=F.node.position,j=F.node.contact,_=F.axes;i.set(y,w,0),j.plane.set(i.dot(_[0]),i.dot(_[1]),i.dot(_[2]),v-y*A.x-w*A.y),j.tint.set(f.r,f.g,f.b,.14+.46*V(S*1.48))}}}function d1(t,s,o){const e=new mr().replay(t),n=new Mt(e.bytes,e.n,e.n);return n.magFilter=n.minFilter=zt,n.generateMipmaps=!1,n.needsUpdate=!0,s.foamMap=n,o.userData.drawn={film:e,update(){n.needsUpdate=!0}},n}const h1=`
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
`;let Ie;function Jn(){if(Ie)return Ie;const t=128,s=new Uint8Array(t*t*4),o=ce(658134),e=c=>{const u=Float32Array.from({length:c*c},o),p=i=>i*i*(3-2*i);return(i,d)=>{const m=i*c/t,f=d*c/t,l=Math.floor(m),h=Math.floor(f),g=p(m-l),b=p(f-h),x=(l+1)%c,v=(h+1)%c;return(u[h*c+l]*(1-g)+u[h*c+x]*g)*(1-b)+(u[v*c+l]*(1-g)+u[v*c+x]*g)*b}},n=e(5),r=e(13),a=e(39);for(let c=0,u=0;c<t;c++)for(let p=0;p<t;p++)s[u++]=255*(.69*n(p,c)+.229*r(p,c)+.081*a(p,c)),s[u++]=255*(.58*r(c,p)+.31*a(c,p)+.11*o()),s[u++]=255*(.47*a(p,c)+.53*o()),s[u++]=o()<.056?124+131*o():0;return Ie=new Mt(s,t,t),Ie.wrapS=Ie.wrapT=qn,Ie.minFilter=Bo,Ie.magFilter=zt,Ie.generateMipmaps=!0,Ie.userData.shared=!0,Ie.needsUpdate=!0,Ie}const g1=`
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
`,x1=`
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
`;function b1(t){t.uniforms.cremaCells={value:Jn()},t.fragmentShader=g1+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)}function y1(t,s,o,e){const n=pt(t,v=>{if(v.userData.fx)return!1;for(let y=v;y&&y!==t;y=y.parent)if(!y.visible)return!1;return!0},e,v=>{if(v.parent.name==="液体"||v.parent.name==="奶沫")return!1}),r=Ue(o)*1e3,a=xe(o,r);if(Math.abs(e)>=a||!o.ml)return n;const c=v=>Math.sqrt(Math.max(0,xe(o,v)**2-e*e)),u=V(1-o.reserve/44),p=.681+4.08*u,i=et(o).min,d=r-p,m=new H(5776398),f=new H(13077330),l=new H(16772566),h=m.clone().lerp(f,.413*u),g=[],b=Q(48,50,(v,y)=>{const w=i+(d-i)*Math.min(1,y*1.25),q=(2*v-1)*c(w),M=V((y-.8)*5),z=V(1-(q*q+e*e)/(a*a)),C=r+.247+1.46*z*(.32+.88*u),S=.111*Math.sin(q*.138)+.047*Math.sin(q*.41),D=h.clone().lerp(f,.25*y).lerp(l,V((M-.179+S)*1.56));return g.push(D.r,D.g,D.b),[q,w+(C-w)*M,e+.002]});b.setAttribute("color",new le(g,3));const x=U(s,b,G(16777215,.487,0,{vertexColors:!0,side:ne}));return x.name="卡布奇诺 · 液体截面",{...n,level:r}}function hn(t,s,o,e,n){const r=P(e),a=k(e);if(a<1e-6)return W*t*t*V(n-s,0,o-s)*.001;const c=V((n-o*r)/a,-t,t),u=V((n-s*r)/a,-t,t),p=f=>t*t*Math.acos(-f/t)+f*Math.sqrt(Math.max(0,t*t-f*f)),i=f=>-2/3*Math.max(0,t*t-f*f)**1.5,d=p(c),m=(n/r-s)*(p(u)-d)-a/r*(i(u)-i(c));return .001*(d*(o-s)+m)}function w1(t,s,o,e,n,r){const a=s-1.88,c=4.19,u=W*a*a*(o-c)*.001,p=[],i=[];function d(M,z){const C=p.length/3;for(let S=0;S<=M;S++){const D=C+2*S;if(p.push(0,0,0,0,0,0),S===M)break;z?i.push(D,D+1,D+2,D+1,D+3,D+2):i.push(D,D+2,D+1,D+1,D+2,D+3)}return C}const m=d(r,!0),f=d(r/2,!0),l=d(r/2,!1),h=Ee(p,i);h.boundingSphere=new Sn(new ae(0,o/2,0),s+o);const g=G(n,.223,0,{side:ne,envMapIntensity:1.25}),b=U(t,h,g,0,0,0,7);b.name="配方小壶液体",b.userData.top=l;const x=U(t,Q(5,7,()=>[0,0,0]),g,0,0,0,8);x.name="配方小壶导流口",x.frustumCulled=!1;let v=-1,y=0;function w(M){if(v===M)return y;v=M;let z=0,C=W*.49991;for(let S=0;S<19;S++){const D=(z+C)/2,F=o*P(D)-a*k(D);hn(a,c,o,D,F)>M?z=D:C=D}return y=(z+C)/2,y}function q(M,z,C=0){if(b.visible=z>1e-4,x.visible=b.visible&&C>.005,!b.visible)return;const S=k(M),D=P(M);let F=o*D-a*S;if(M<1e-6)F=c+V(z/u)*(o-c);else if(!x.visible){let B=c*D-a*S,Y=F;for(let L=0;L<19;L++){const R=(B+Y)/2;hn(a,c,o,M,R)>z?Y=R:B=R}F=(B+Y)/2}const A=S<1e-6?1:V((F-c*D)/(S*a),-1,1),j=Math.acos(A),_=h.attributes.position;for(let B=0;B<=r;B++){const Y=Z(j,T-j,B/r),L=a*P(Y),R=a*k(Y),N=V((F-S*L)/D,c,o);_.setXYZ(m+2*B,L,c,R),_.setXYZ(m+2*B+1,L,N,R),!(B>r/2)&&(_.setXYZ(f+2*B,L,c,-R),_.setXYZ(f+2*B+1,L,c,R),_.setXYZ(l+2*B,L,N,-R),_.setXYZ(l+2*B+1,L,N,R))}if(_.needsUpdate=!0,h.computeVertexNormals(),!x.visible)return;const I=x.geometry.attributes.position;for(let B=0;B<=5;B++){const Y=B/5,L=Z(-a+.63,e-.46,Y),R=o-.26+.48*k(Y*W);for(let N=0;N<=7;N++){const K=T*N/7;I.setXYZ(N*6+B,L,R+C*P(K),C*k(K))}}I.needsUpdate=!0,x.geometry.computeVertexNormals()}return{angle:w,fill:q}}const Qn=Te(G(16775925,.196));Qn.userData.finish="cup";function q1(t,s,o){const e=[18,42,88][o],n=Qn,r=J(3234388,.225);r.userData.finish="porcelain";const a=J(12355138,.24,.59),c=me[s.id].profile;we(t,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...c].reverse(),[7,0]],e),se(t,r,47.83,.72,59.79,e),se(t,a,47.88,.31,58.06,e),o&&(se(t,r,25.02,.54,1.76,e),se(t,r,11.37,.61,2.98,e),Fe(t,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const u=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],p=new kt(u.map(b=>new ae(...b))),i=[16,30,46][o],d=[8,12,20][o],m=Q(i,d,(b,x)=>{const v=p.getPoint(b),y=p.getTangent(b),w=1.36*Math.abs(b*2-1)**7,q=T*x,M=4.33+w+.28*P(9*b);return[v.x+M*k(q)*y.y,v.y-M*k(q)*y.x,6.48*P(q)*(1+.18*w)]},!0),f=m.attributes.normal,l=new ae,h=new ae;for(let b=0;b<=i;b++){const x=b+d*(i+1);l.fromBufferAttribute(f,b).add(h.fromBufferAttribute(f,x)).normalize(),f.setXYZ(b,l.x,l.y,l.z),f.setXYZ(x,l.x,l.y,l.z)}const g=Array.from(m.index.array);for(let b=1;b<d-1;b++){const x=b*(i+1),v=(b+1)*(i+1);g.push(0,v,x,i,i+x,i+v)}m.setIndex(g),U(t,m,n)}function k1(t,s,o){const e=[16,36,72][o],n=me[s.id].profile;to(t,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,c])=>[a,c+1.88])],e,o);const r=Re([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],e);U(t,r,ie("wall"),0,0,0,12),o&&(U(t,r,ie("back",!0),0,0,0,1),se(t,ie("heavy"),31.57,.96,1.38,e,0,0,3),Pt(t,s,o,a=>45.68-.0015*(a-51)**2,26,74,85))}function M1(t,s,o){const e=+s.id,n=[20,40,80][o],r=X(t);r.name="奶沫";const a=new ge,c={value:0},u=ce(s.seed+13),p=G(16770755,.426,0),i=e===104&&s.craft?d1(s.craft,p,r):null;p.customProgramCacheKey=()=>i?"isle38-etched-2":"isle38-microfoam-7-"+e,p.onBeforeCompile=l=>{l.uniforms.uFroth={value:a},i&&(l.uniforms.film38={value:i},l.uniforms.sipWake=c,l.fragmentShader=`uniform sampler2D film38;uniform float sipWake;
`+l.fragmentShader),l.vertexShader=`varying vec2 vHead;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),l.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+l.fragmentShader.replace("#include <color_fragment>",`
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
      ${i?h1:e===104?v1:x1}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),b1(l)};const d=Q(n,o===2?14:6,(l,h)=>[k(l*T)*h,1.46*(1-h*h)+.07*k(9*l)*h,P(l*T)*h],!0);if(U(r,d,p).userData.preserved=!s.owner?.startsWith("stock:"),o){const l=G(16777215,.36,0,{vertexColors:!0});he(r,l,o===2?188:61,h=>{const g=.78+u()*.21,b=u()*T,x=.00183+u()**3*(e===104?.0089:.0067);return[g*k(b),1.46*(1-g*g),g*P(b),x,.143+.21*u(),x,0,0,0,e===104?[13932115,10705961,14196837,8405794][h%4]:[5075241,9151288,11583081,5073434][h%4]]},6)}const m=X(t),f=Ue({...s,ml:me[e].ml+me[e].recipe.ml,tilt:0})*1e3;return U(m,Q(n,3,(l,h)=>{const g=l*T,b=f+1.22*k(3*g)+.33*k(13*g)-(.76+.74*P(12*g))*h,x=xe(s,b)-.148;return[x*k(g),b,x*P(g)]}),re(e===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:ne}})),(l,h,g)=>{const b=1-l.reserve/me[e].recipe.ml;a.set(b,l.sipCount,h,s.seed%32/32),c.value=l.pulse||0,r.visible=l.ml>2&&!l.removed?.includes(0)&&Math.abs(l.tilt)<.024&&(e===104||b>.06),m.visible=!!l.sipCount&&b>.5,r.position.y=g+.247;const x=e===104?xe(l,g+.247)+.124:xe(l,g)-.17;r.scale.set(x,e===104?.32+.88*b:.64,x)}}function z1(t,s,o,e){const n=X(t),r=s.seed*.0164+2.64*e,a=re(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),c=(m,f,l)=>{const h=(m-.5)*2.43,g=k(m*W)**.61,b=16.73+6.26*f*g+.41*P(17*m+r);return[b*k(h),(3.18+.33*P(7*m+r))*l*(.41+.59*g),b*P(h)-12.27]},u=new H(14303316),p=new H(16761483),i=new H(16773068),d=new H(15698324);return Jt(n,a,0,1,c,(m,f,l,h)=>{const g=V((f-.73)*3.76),b=u.clone().lerp(p,V(.38+k(8*m+r)*.37+.039*k(57*m))),x=V((-f-.22)*.83);return i.clone().lerp(d,x*.59).lerp(b,h===2?1:g*.86).toArray()},[8,19,35][o],o===2?12:5,3),n}function S1(t,s,o){const e=[0,1,2].map(r=>z1(t,s,o,r)),n=et(s).min;return(r,a,c)=>{const u=r.step+r.progress,p=V(u-1)*T*1.72;for(let i=0;i<e.length;i++){const d=e[i],m=V((u-i*.196)*1.91);d.visible=m>.01&&!r.removed?.includes(0)&&i>=(r.finishStep||0);const f=p+T*i/3+.19*k(2.12*a+i)*(r.swirl+.19),l=Math.max(n+4.27+Math.max(0,i-(r.finishStep||0))*3.8,c-6.02-8.56*i);d.position.set(10.4*k(f),Z(171+i*5,l,m*m),10.4*P(f));const h=V(r.ml/90);d.rotation.set((.27+.2*r.swirl+.24*k(i+4*u))*h+.06,f,.21*P(4*i+.5*a)*h)}}}function C1(t,s,o){const e=X(t),n=J(12764869,.165,.88),r=me[s.id].rim*1e3;Fe(e,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=be(e,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,se(e,J(12818515,.19,.58),1.57,.41,r+7,14);const c=Q(o===2?24:12,5,(p,i)=>{const d=6.7*u(i)*k(p*T),m=9.7*u(i)*P(p*T);return[d*(1-m*.019),m,2.87*(1-i)]});function u(p){return Math.sqrt(p)}return U(e,c,G(13026492,.19,.85,{side:ne})),e}function D1(t,s,o,e){const n=T*s*1.94,r=o.id===103?23.63:14.8,a=(1-V(s/.16))*V(1-s)+V((s-.83)/.17);t.position.set(r*k(n),Z(23.1,e+38,a),r*P(n)),t.rotation.set(.083*P(n),n,.062*k(n))}function F1(t,s,o){const e=+s.id,n=X(t),r=X(n),a=[14,28,48][o],c=e===104,u=e===105,p=u?29:c?25:22,i=u?24:c?57:38,d=-p-(u?4:8),m=X(r,-d,-i,0),f=u?re(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):c?J(11974321,.23,.81):ie("heavy"),l=Re([[1.81,.01],[1.42,p*.6],[.42,p*.7],[.4,p*.89],[2.62,p],[.5*i,p+1.3],[i-3,p+.2],[i-.32,p+.6],[i+.56,p+.14],[i+.65,p-.91],[i,p-1.44],[.47*i,p-.9],[5,p-2],[3.54,.01]],a);if(Zt(l,(y,w,q)=>{const M=Math.atan2(q,-y),z=V((w-i*.63)/(.37*i))**1.66*Math.exp(-6.1*M*M);return[y+z*(d+p),w,q]}),U(m,l,f,0,0,0,10),!u&&(Fe(m,c?f:ie("rim"),[[p-.13,i*.79,0],[p+14,i*.81,0],[p+15,i*.51,0],[p+10,i*.24,0],[p,i*.21,0]],2.22,15,6,!1,10),!c))for(let y=0;y<3;y++)U(m,Re([[9+y*8,p+1.76],[9.8+y*8,p+1.76]],6,-.28,.56),J(7882032,.41));const h=c?16773077:u?6520101:7418134,g=w1(m,p,i,d,h,a),b=U(n,Q(15,7,()=>[0,0,0],!0),G(h,.17,0,{side:ne}),0,0,0,9);b.frustumCulled=!1;const x=me[s.id].rim*1e3;return{root:n,stage:(y,w,q,M)=>{const z=V((y-.13)/.8),C=V(y/.13)*(1-V((y-.93)/.07)),S=C*g.angle(M),D=V((y-.18)*2.31),F=c?Z(18,-6,z)+8*k(21*z)*k(W*z):u?24:4.78,A=c?Z(-16,19,z):-5.62,j=F+Z(22.13,5,C),_=A-2.33,I=x+Math.max(u?3:7,i*P(S))+Z(29,3,D)+14*V((z-.72)*4);r.position.set(j,I,_),r.rotation.z=S;const B=(c?Z(3.17,.86,V((z-.72)*4.1)):u?2.52:1.89)*V(z*11)*V(13*(1-z));if(g.fill(S,M,B),b.visible=y>.13&&y<.93&&M>1e-4,!b.visible)return;const Y=b.geometry.attributes.position;for(let L=0;L<=15;L++){const R=L/15,N=Z(j,F,R)+.41*k(2.69*R+q*3)*k(W*R),K=Z(I,w-1.4,R**1.37),E=Z(_,A,R),O=B*(1-.39*R+.098*k(14.4*R-q*12.7));for(let te=0;te<=7;te++)Y.setXYZ(te*16+L,N+O*k(T*te/7),K,E+O*P(T*te/7))}Y.needsUpdate=!0,b.geometry.computeVertexNormals()},mug:m,body:r,pool:g,stream:b}}function P1(t,s,o){const e=X(t),n=J(12105910,.24,.77);we(e,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const i of[.63,14.1])se(e,n,22.75,.78,i,32);const r=[];for(let i=-10;i<=10;i++){const d=i*1.96,m=Math.sqrt(22.17**2-d*d);r.push(new zo(.124,.124,2*m,4).rotateX(W/2).translate(d,.18,0)),r.push(new zo(.136,.136,2*m,4).rotateZ(W/2).translate(0,.34,d))}ve(e,n,r),Fe(e,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=re(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),c=we(e,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),u=ce(s.seed+537),p=X(t);for(let i=0;i<3;i++){const d=he(p,a,o===2?98:35,()=>{const m=u()*T,f=Math.sqrt(u())*19.41;return[f*k(m),u()*11.9,f*P(m),.18+.49*u(),.23+.66*u(),.3+.24*u()]},5);d.position.y=i*12.38}return(i,d)=>{const m=k(i*T*6)*3.46;e.position.set(m,53.47+2.63*P(i*T*4.28),0),e.rotation.z=.052*m,c.scale.y=1-.996*i,p.position.set(m*.18,10.12,0);for(let f=0;f<3;f++){const l=p.children[f];l.position.y=36.13-(f*12.04+i*176.42+d*4)%36.13,l.visible=l.position.y<30.31}}}function V1(t,s,o){const e=X(t),n=re(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=o===2?44:22,a=[];for(let c=0;c<r;c++){const u=T*c/r,p=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([i,d])=>[i*k(u),d,i*P(u)]);a.push(Ne(p,.396,12,4)),c%2===0&&a.push(Ne([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([i,d])=>[i*k(u),d,i*P(u)]),.352,8,4))}ve(e,n,a),we(e,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let c=0;c<3;c++)se(e,J(5850927,.67),8.91,.59,34.73+c*1.11,24);return c=>{e.position.set(5.38*k(11*W*c),4.66+1.59*k(7*W*c),2.14*P(12*W*c)),e.rotation.set(.164*k(c*13),1.22*c,.094*P(c*32.14))}}function j1(t,s,o){const e=X(t),n=re(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(be(e,n,12.24,12.39,12.4,0,0,0,.96),o){const r=ce(s.seed+213);he(e,J(16774879,.58),156,a=>{const c=a%3,u=r()<.5?-1:1;return[c===0?u*5.99:r()*11.98-5.99,c===1?u*6:r()*11.91-5.96,c===2?u*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return e}const A1={104:q1,105:k1};function R1(t,s,o){const e=+s.id,n=1e3*me[e].rim,r=(e===104||e===105)&&M1(t,s,o),a=e===99&&S1(t,s,o),c=X(t);c.name="调饮小件";const u=X(t);if(e===106&&o){se(u,J(6892304,.29),36.82,.91,5.21,42),se(u,J(10247212,.36),33.74,.46,5.15,42);const g=ce(s.seed+49);he(u,J(6825991,.28),13,()=>{const b=g()*T,x=31+g()*9;return[x*k(b),5.31,x*P(b),.75+g(),.29,.83+g()]},5)}let p,i,d,m,f,l,h;return(g,b=0)=>{const x=g.progress,v=g.step,y=Ue(g)*1e3;r&&r(g,b,y),a&&a(g,b,y),u.visible=g.ml<.5,c.visible=o>0&&x>0&&x<1&&v<me[e].steps.length,c.visible&&(p&&(p.visible=!1),i&&(i.root.visible=!1),d&&(d.visible=!1),l&&(l.visible=!1),h&&(h.visible=!1),v===1&&[99,103,106].includes(e)&&(p??(p=C1(c,g,o)),p.visible=!0,D1(p,x,g,n)),e===106&&v===0&&(d??(d=j1(c,g,o)),d.visible=!0,d.position.set(4.11*k(x*7.41),Z(n+28,13.23,V(x*1.24)**1.78),3.26*P(x*7.12)),d.rotation.set(.67*x,1.4*x,.23+.48*x),d.scale.setScalar(1-V((x-.61)*2.61))),!(!me[e].recipe||v>me[e].recipe.step)&&(i??(i=F1(c,g,o)),i.root.visible=!0,v===me[e].recipe.step?i.stage(x,y,b,g.reserve):e===105&&(i.body.position.set(1.53,n+42.7,-3.1),i.body.rotation.z=0,i.pool.fill(0,g.reserve),i.stream.visible=!1,v===0?(l??(l=X(i.mug)),l.visible=!0,m??(m=P1(l,g,o)),m(x,b)):v===1&&(h??(h=X(i.mug)),h.visible=!0,f??(f=V1(h,g,o)),f(x)))))}}function _1(t,s,o){const e=X(t),n=G(16764242,.115,.036,{transparent:!0,opacity:.81,side:ne,envMapIntensity:1.66}),r=o===2?44:26,a=5,c=U(e,Q(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);c.frustumCulled=!1;const u=ce(s.seed+1509),p=o===2?87:36,i=G(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});i.customProgramCacheKey=()=>"isle38-foam-cells",i.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const d=new No(Dt(5),i,p);d.frustumCulled=!1,d.renderOrder=8.72,d.raycast=()=>{},t.add(d);const m=Array.from({length:p},()=>[u()*T,u(),u()**2,u()]),f=new Ve,l=new H;return(h,g,b)=>{const x=h.jet||0,v=h.foam||0,y=h.ml>4&&Math.abs(h.tilt)<.04;if(e.visible=y&&x>.016,d.visible=y&&(x>.061||v>.04),!d.visible&&!e.visible)return;const w=h.hit[0]*1e3,q=h.hit[1]*1e3,M=xe(h,b)-.64;if(l.set(me[h.lastPour]?.color||it(h)),e.visible){const z=c.geometry.attributes.position,C=x*(1-.46*V(Math.hypot(w,q)/M));for(let S=0;S<=r;S++){const D=S*T/r,F=.48*k(D*9+g*14)+.37*P(D*3-g*7)+.21*k(D*5+g*11),A=1.12+.66*P(D*4+g*6)+1.77*Math.max(0,F)**2;for(let j=0;j<=a;j++){const _=j/a,I=2.67+4.13*_+1.93*_*_+1.33*C*F;let B=w+I*k(D),Y=q+I*P(D);const L=Math.hypot(B,Y);L>M&&(B*=M/L,Y*=M/L);const R=[-.08,.27,.93,1.27,.22,-.36][j],N=b+C*A*R;z.setXYZ(j*(r+1)+S,B,N,Y)}}z.needsUpdate=!0,c.geometry.computeVertexNormals(),n.color.copy(l),n.opacity=x*.79}if(d.visible){d.count=Math.min(p,Math.round(p*(x*.34+v*.85))),i.opacity=.32+.52*V(x+v);for(let z=0;z<d.count;z++){const[C,S,D,F]=m[z],A=(F+g*(.17+D*.23))%1,j=z%3===0,_=V(Math.min(A*7,(1-A)*11)),I=j?M-2.36*S:6.41+S*7.92+1.28*k(g*8+F*13);let B=I*k(C)+(j?0:w),Y=I*P(C)+(j?0:q);const L=Math.hypot(B,Y);L>M&&(B*=M/L,Y*=M/L);const R=(.34+1.34*D)*_;f.makeScale(R,R*.57,R),f.setPosition(B,b+.36+.44*x*k(13.21*S+9*g),Y),d.setMatrixAt(z,f)}d.instanceMatrix.needsUpdate=!0}}}function L1(t,s,o){const e=o===2?74:29,n=ce(s.seed+473),r=G(16777215,.235,0,{transparent:!0,opacity:.54}),a=new No(Dt(5),r,e);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,t.add(a);const c=Array.from({length:e},(g,b)=>(a.setColorAt(b,new H([16764227,16417285,16099615,16768885][b%4])),[T*n(),.28+.67*n(),n(),n(),.19+.51*n()])),u=new Ot,p=new Gt,i=new ae,d=i.clone(),m=new Ve,{min:f,max:l,radius:h}=et(s);return(g,b,x)=>{const v=(g.liquid[97]||0)/Math.max(1,g.ml),y=g.tilt||0,w=P(y),q=Math.abs(k(y)),M=y<0?-1:1,z=w<-.002?Math.max(f,(x+q*h)/w):f,C=w>.002?Math.min(l,(x+q*h)/w):l;if(a.visible=v>.02&&C>z+2.21,!a.visible)return;const S=Math.round(e*V(v*1.67));let D=0;for(let F=0;F<S;F++){const[A,j,_,I,B]=c[F],Y=(_+.038*b*(1+I))%1,L=Z(z+1.03,C-1.18,1-Y),R=A+.039*k(b*.96+I*5.91)+g.swirl*.67,N=xe(g,L)-1.09,K=q<1e-4?N:Math.min(N,(x-w*L-B*2.13)/q);if(K<=-N)continue;const E=k(R)*j,O=Z(-N,K,.5+.5*E),te=Math.sqrt(Math.max(0,N*N-O*O)/(1-E*E));i.set(O*M,L,P(R)*j*te),u.setFromEuler(p.set(.53*k(R),R*.87,I*T+.19*P(b+A))),d.set(B*.68,B*(1.74+I),B*.57),a.setMatrixAt(D++,m.compose(i,u,d))}a.count=D,a.instanceMatrix.needsUpdate=!0}}function B1(t,s){const o=new H,e=new H(16771768),n={tint:{value:new H},fill:{value:0}},r=new Cn({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:hs,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,c=U(t,new zn(a,a),r,0,.37,0,1);return c.rotation.x=-Math.PI/2,c.raycast=()=>{},c.userData.fx=!0,u=>{c.visible=Math.abs(u.tilt||0)<.019&&!u.held,c.visible&&(n.fill.value=V((u.ml||0)/150),n.tint.value.copy(e).lerp(o.set(it(u)),.49))}}function T1(t,s,o){const e=o===2?131:57,n=ce(s.seed+3191),r=[],a=[],c=[],u=[];for(let l=0;l<e;l++){const h=n()*6.283,g=n(),b=n(),x=n();for(let v=0;v<4;v++)r.push(h,g,b,x),u.push(0,0,0),a.push(v%2===0?-1:1,v<2?-1:1);c.push(4*l,4*l+1,4*l+2,4*l+1,4*l+3,4*l+2)}const p=new Kt;p.setAttribute("position",new le(u,3)),p.setAttribute("seed",new le(r,4)),p.setAttribute("corner",new le(a,2)),p.setIndex(c);const i=new ge,d=new ae,m=new Cn({uniforms:{flow:{value:i},hit:{value:d},uField:{value:ot()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),f=U(t,p,m,0,0,0,6);return f.name="果肉 · 扩散",f.frustumCulled=!1,f.raycast=()=>{},(l,h,g)=>{const b=et(l).min;if(f.visible=l.lastPour===97&&!!l.liquid[98]&&l.mix<.89&&g>b+20&&!l.tilt,!f.visible)return;const x=(l.liquid[97]||0)/l.ml;d.set(l.hit[0]*1e3,l.hit[1]*1e3,b);const v=V(1-x*.8),y=(o===2?.914:.97)*V(.97-l.mix)*V(x*22)*v;i.set(h,g,y,(g-b-11)*V(.63+1.29*x+l.mix*.58))}}function I1(t,s,o,e){const n=t.profile;let r=1/0,a=-1/0;const c=(f,l)=>{if(!t.pitcher)return[-l,f];const h=V((f-t.rim*1e3+17)/17)**2;return[-l+h*(t.spout[0]+t.radius*1e3),f+h*(t.spout[1]-t.rim*1e3)]};function u(f,l,h,g){const b=s-o*f-e*l,x=s-o*h-e*g;if(b*x>0||Math.abs(b-x)<1e-9)return;const v=b/(b-x),y=e*Z(f,h,v)-o*Z(l,g,v);r=Math.min(r,y),a=Math.max(a,y)}for(let f=1;f<n.length;f++){const[l,h]=n[f-1],[g,b]=n[f];t.pitcher?u(...c(l,h),...c(g,b)):u(-h,l,-b,g),u(h,l,b,g)}const[p,i]=n[0],[d,m]=n.at(-1);return u(-i,p,i,p),u(...c(d,m),m,d),!Number.isFinite(r)||!Number.isFinite(a)?[0,0]:[r,a]}function N1(t,s,o){const e=me[t.id],n=e.rim*1e3,r=-(e.spout[0]+e.radius*1e3);let a=0,c=W*.5,u=0,p=0;for(let i=0;i<11;i++){const d=(a+c)*.5,m=Math.exp(-4.8*d*d);let f=V((o-n+17)/17)**2*m;for(let h=0;h<2;h++)f=V((o-f*(e.spout[1]-n)-n+17)/17)**2*m;const l=xe(t,o-f*(e.spout[1]-n));-l*P(d)-f*r<s?a=d:c=d,u=l*k(d),p=e.spout[2]*f}return[u,p]}const gn=`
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
`,vn=`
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
`;function xn(t,s=!1){const o=G(16777215,s?.12:.26,0,{side:s?ne:Io,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),e=!!t.cremaCells,n=!!t.cordial;return o.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(e?"-milk":"")+(n?"-cordial2":""),o.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=(s?`attribute float rimFactor;
`:"")+gn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),n&&(r.vertexShader=`varying vec3 lookThrough;
`+r.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      lookThrough=mvPosition.xyz*mat3(modelViewMatrix)*1000.;
    `)),r.fragmentShader=(s?`#define SURFACE 1
`:"")+(e?`#define CAFE_MILK 1
`:"")+gn+(n?cr:"")+r.fragmentShader.replace("#include <color_fragment>",n?vn.replace("diffuseColor=vec4(",lr+`
  diffuseColor=vec4(`):vn).replace("#include <opaque_fragment>",`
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
          diffuseColor.a+=band*(vessel==98.?.315:.54);
          diffuseColor.a=min(1.,diffuseColor.a+line*(vessel==98.?.18:.56));
        #endif
        ${n?fr:""}
        #include <opaque_fragment>
      `)},o}function W1(t,s){let o=t.liquid[98]||0;const e={};for(const c in t.liquid)+c!==s&&(e[c]=t.liquid[c]);const n=t.liquid[s]||0,r=n/t.ml,a=t.ml-n;return{frac:V(r),prior:it({id:t.id,liquid:e}),priorJuice:a<.001?0:V((1-(e[98]||0)/a)*2.15),juice:V((1-o/t.ml)*1.25)}}function U1(t,s,o){const e=[0,74,256][o];if(!e)return null;const n=ce(s.seed+611),r=new No(Dt(5),ie("bubble"),e);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,t.add(r);const a=Array.from({length:e},()=>({a:n()*T,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),c=new Ve,u=oe();let p,i;return(d,m,f)=>{const l=d.liquid,h=l[98]||l[101],g=et(d).min+1,b=f-g-1;if(r.visible=b>1.25&&Math.abs(d.tilt)<.16&&!!h,!!r.visible){r.count=e,d.lime&&!i&&(i=t.parent.getObjectByName("青柠薄轮")),d.ice&&!p&&(p=t.parent.children.filter(x=>x.name==="冰块"));for(let x=0;x<r.count;x++){const v=a[x],y=!v.anchored,w=y?(v.phase+m*v.speed*.52)%1:v.phase;let q=g+b*w;const M=v.a+d.swirl*2.7,z=(xe(d,q)-1)*(y?v.r:.984);let C=k(M)*z+.55*k(w*15+M),S=P(M)*z,D=v.b*(y?Math.min(1,w*6,(1-w)*21):.72);if(i?.visible&&x%4===1){const A=22.47*v.r;u.set(A*k(M),3.83,A*P(M)).applyQuaternion(i.quaternion).add(i.position);const j=y?w:0;C=u.x+.38*k(16*j),S=u.z,q=Z(u.y,f-.32,j),D*=1.11}else if(p?.length&&x%4===2){const A=p[x%p.length];u.set(9.28*k(M),-11.52,9.28*P(M)).applyQuaternion(A.quaternion).add(A.position),C=u.x,S=u.z,q=y?Z(u.y,f-.44,w):u.y}(q>f-.22||q<g)&&(D=0);const F=y?V((w-.937)*19):0;c.makeScale(D*(1+.51*F),D*(1-.61*F),D*(1+.51*F)),c.setPosition(C,q,S),r.setMatrixAt(x,c)}r.instanceMatrix.needsUpdate=!0}}}function Y1(t,s,o){const e=me[s.id],n=e.profile,r=X(t);r.name="液体",r.userData.part=0;const a={uPlane:{value:new ge},uFlow:{value:new ge},uRatio:{value:new ge},uRecipe:{value:new ge},uDye:{value:new ge},uHit:{value:new Wt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new H},uNew:{value:new H},uBefore:{value:new H}},c=s.id===98?ir(t):null;c&&Object.assign(a,c.uniforms);const u=[14,32,64][o];(s.id===103||s.id===105)&&(a.cremaCells={value:Jn()});const p=we(r,xn(a),[[n[0][0],.01],...n],u,0,0,0,7);c&&(p.material.cordial=c.lens),e.pitcher&&Wn(p.geometry,+s.id);const i=[14,28,48][o],d=[2,6,20][o],m=U(r,Q(i,d,()=>[0,0,0],!0),xn(a,!0),0,0,0,8);p.userData.seatGlass=m.userData.seatGlass=!0;const f=new St(new Float32Array((i+1)*(d+1)),1);m.geometry.setAttribute("rimFactor",f),m.geometry.boundingSphere=new Sn(oe(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const l=o?U1(r,s,o):null;let h,g,b,x,v,y;return(w,q=0)=>{if(r.visible=w.ml>.005&&!w.removed?.includes(0),!r.visible)return;const M=w.tilt||0,z=k(M),C=P(M),S=Ue(w,M)*1e3,D=+w.lastPour,F=W1(w,D);c?.update(w);const A=et(w).min,j=w.pulse||0,_=Math.abs(M)<.04&&w.jet||0,I=w.swirl||0,B=a;B.uPlane.value.set(z,C,S,Math.max(8,S-A)),B.uWidth.value=xe(w,S),B.uFlow.value.set(q,w.mix,j,w.foam||0),B.uHit.value.set(w.hit[0]*1e3,w.hit[1]*1e3),B.uRatio.value.set(F.frac,D===98?0:1,F.priorJuice,F.juice);const Y=e.recipe,L=w.step+w.progress,R=Y?V(1-w.reserve/Y.ml):0;B.uRecipe.value.set(+w.id,L,R,w.sipCount||0);const N=Y?.base||w.id,K=(w.liquid[N]||0)+(Y&&w.liquid[Y.id]||0);B.uOrigin.value=V(K/w.ml);const E=(w.id===103||w.id===104||w.id===105||w.id===106||w.id===107||w.id===97)&&B.uOrigin.value>.83;if(p.material.depthWrite=E,m.material.depthWrite=E,B.uDye.value.set((w.liquid[97]||0)/w.ml,(w.liquid[98]||0)/w.ml,(w.liquid[106]||0)/w.ml,I),B.uColour.value.set(it(w)),B.uBefore.value.set(F.prior),B.uNew.value.set(me[D]?.color||16759360),o>0&&w.lastPour===97&&w.liquid[98]&&!h&&(h=T1(r,w,o)),o>0&&w.jet>0&&!g&&(g=_1(r,w,o)),o>0&&w.liquid[97]&&!b&&(b=L1(r,w,o)),h?.(w,q,S),l?.(w,q,S),g?.(w,q,S),b?.(w,q,S),S===x&&M===v&&!j&&!y&&!I&&!_)return;x=S,v=M,y=j+I+_;const[O,te]=I1(e,S,z,C),ee=m.geometry.getAttribute("position");for(let fe=0;fe<=i;fe++){const ye=W*(fe/i-.5),ue=Z(O,te,.5+.5*k(ye)),de=C*ue+z*S,pe=C*S-z*ue,je=xe(w,pe);let Ye=Math.sqrt(Math.max(0,je*je-de*de)),Ze=0;if(e.pitcher&&de<0&&pe>e.rim*1e3-17){const[Ae,$e]=N1(w,de,pe);Ye=Ae,Ze=$e}for(let Ae=0;Ae<=d;Ae++){const $e=k(W*(Ae/d-.5)),nt=Ye*$e+Ze,st=V(Math.sqrt(Math.max(0,1-Ye*Ye*(1-$e*$e)/(je*je))));f.setX(Ae*(i+1)+fe,st);const ct=Math.hypot(de-w.hit[0]*1e3,nt-w.hit[1]*1e3),no=1.48*k(.47*ct-q*18)*Math.exp(-.039*ct),es=.36*k(.37*de+.043*nt-q*12.5)+.21*k(.39*nt+.14*de-q*9.23),$o=.45*st**19+(no*j+es*_)*(1-st**6)-1.41*I*(1-st)-1.77*_*Math.exp(-ct*ct/64);ee.setXYZ(Ae*(i+1)+fe,de+z*$o,pe+C*$o,nt)}}ee.needsUpdate=!0,f.needsUpdate=!0,m.geometry.computeVertexNormals()}}const H1={...A1,97:rn,98:go,99:go,100:Ua,101:t1,102:Ya,103:go,106:rn,107:Wa,108:Ha};function E1(t,s=2){const{root:o,base:e}=tt("饮品 "+t.id),n=+t.id,r=X(e),a=s===2&&(n===97||n===98)?B1(e,t):null,c=(H1[n]||Xo)(r,t,s),u=n===108?null:Y1(r,t,s),p=n===98?Qa(r):null,i=p1(r,t,s),d=[99,103,104,105,106].includes(n)?R1(r,t,s):null;return n===102&&s===2&&(o.userData.reviewCut=m=>Ia(o,r,t,m)),n===104&&s===2&&(o.userData.reviewCut=m=>y1(o,r,t,m)),o.userData.update=(m,f=0)=>{+m.id===n&&(r.rotation.z=m.tilt||0,a?.(m),c?.(m,f),i(m,f),p?.(m),u?.(m,f),d?.(m,f))},o.userData.setProgress=m=>{t.progress=m,Fn(t),o.userData.update(t,0)},o.userData.update(t,0),o}const bn={73:$s,74:wr,75:Ir,76:Ar,77:Mr,78:Pr,79:Kr,80:ba,81:Ma,82:Pa,83:Va,84:ja};function X1(t,s=2){Pn(t);let o;if(bn[t.id])o=$a(bn[t.id](t,s),t,s);else if(t.id>=97&&t.id<=108)o=E1(t,s);else throw new RangeError("未知的餐品编号 "+t.id);return t.parentUid?tr(o,t):Oa(o,t,s)}function G1(t,s=0){const o=+t.id;if(o===73&&s===0)return Zs();const{root:e,base:n}=tt("用过的包装");if(o===78)Nn(n,1).position.set(0,5.64,0);else if(o===80)En(n,2);else if(o===82)Xn(n,1,!0).position.y=7.31;else return Ea(o,s);return e}const ti=Object.freeze(Object.defineProperty({__proto__:null,capacity:vs,cook:xs,cooked:bs,drinkFinish:ys,drinkTick:ws,finishHint:qs,flip:ks,garnish:Ms,impactPoint:zs,kitchenInit:Pn,kitchenModel:X1,kitchenSpecs:me,kitchenWaste:G1,liquidColor:it,pourInfo:Dn,recipeWork:Fn,rollAngle:Wo,sip:Ss,surfaceHeight:Ue,transfer:Cs},Symbol.toStringTag,{value:"Module"}));export{I1 as A,oe as B,or as C,E1 as D,ti as E,mr as F,W as P,Q1 as a,ce as b,rr as c,ei as d,X1 as e,J1 as f,X as g,be as h,Es as i,G as j,G1 as k,we as l,U as m,Hs as n,Oe as o,er as p,se as q,$t as r,nr as s,We as t,Re as u,Fe as v,Zt as w,a1 as x,i1 as y,Q as z};
