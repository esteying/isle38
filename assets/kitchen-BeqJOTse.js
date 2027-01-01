import{e as Nn,bn as Fs,c as Ps,d as Zt,cV as Tn,bY as $o,M as Zo,aR as Se,bo as no,C as H,Q as so,G as Ko,bX as Jo,bR as Io,aS as At,aT as le,bW as Wn,V as K,by as jt,cW as Qo,b9 as he,b as Rt,ct as en,L as _t,bt as Un,aV as ro,cX as Vs,v as qt,D as se,b5 as ot,b1 as pt,c5 as As,b7 as ao,c3 as js,c6 as Rs,aU as Yn,cY as Hn,cZ as _s,F as tn,c_ as Ls,c$ as Bs,u as Is,o as En,m as Ns,d0 as Ts,cr as go,d1 as Ws,cs as Us,a_ as Gn,bj as Xn,cq as Ys}from"./menu-CbZAY-Aw.js";import{k as ue,y as V,z as on,m as On,q as Ye,A as be,b as dt,p as $n,x as Hs,B as nt,r as Zn,j as Kn,c as Es,h as Gs,d as Xs,e as Os,u as $s,f as Zs,g as Ks,i as Js,a as Qs,t as er}from"./pineapple-BDIM2xLt.js";import{v as Me,af as tr,D as or,$ as nr,J as vo,L as sr,ak as rr}from"./tail-CVrL6Lo1.js";import{s as ar,a as ir,W as cr,D as lr}from"./silverSpoon-DkQ9LP5p.js";const W=Math.PI,I=W*2,M=Math.sin,P=Math.cos,ne=(e=0,s=0,o=0)=>new K(e,s,o),Z=(e,s,o)=>e+(s-e)*o;function ce(e){let s=e|0;return()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296)}function Ne(e){return e.userData.shared=!0,e}function G(e=null,s=0,o=0,t=0){const n=new Ko;return n.position.set(s,o,t),e&&e.add(n),n}function st(e){const s=G(),o=G(s);return s.name=e,o.scale.setScalar(.001),{root:s,base:o}}function Le(e,s,o,t=0,n=0,r=0){if(s.removed?.includes(o))return null;const a=G(e,t,n,r);return a.userData.part=o,a.name="bite-"+o,a}function X(e,s=.45,o=0,t={}){const n=new Zo({color:e,roughness:s,metalness:o,...t});return n.transparent&&(n.depthWrite=!1,n.forceSinglePass=!0),n}const xo=new Map;function Q(e,s=.45,o=0){const t=[e,s,o].join();return xo.has(t)||xo.set(t,Ne(X(e,s,o))),xo.get(t)}function Y(e,s,o,t=0,n=0,r=0,a=0){const l=new Nn(s,typeof o=="number"?Q(o):o);return l.position.set(t,n,r),l.renderOrder=a,e?.add(l),l}function _e(e,s=48,o=0,t=I){return new Ps(e.map(([n,r])=>new Zt(r,n)),s,o,t)}function qe(e,s,o,t=48,n=0,r=0,a=0,l=0){return Y(e,_e(o,t),s,n,r,a,l)}function re(e,s,o,t,n,r=48,a=0,l=0,u=0,m=6){const c=Y(e,new Jo(o,t,m,r),s,a,n,l,u);return c.rotation.x=-W/2,c}function $e(e,s,o,t,n,r,a,l=18,u=0,m=o){return Y(e,new Io(o,m,t,l),s,n,r,a,u)}function ye(e,s,o,t,n,r=0,a=0,l=0,u=0,m=0,c=2){return Y(e,u?new Tn(o,t,n,c,u):new $o(o,t,n),s,r,a,l,m)}const bo=new Map;function Lt(e){return bo.has(e)||bo.set(e,Ne(new Wn(1,e,Math.max(4,Math.round(e*.68))))),bo.get(e)}function Ue(e,s,o,t,n,r,a,l,u=12,m=0){const c=Y(e,Lt(u),s,o,t,n,m);return c.scale.set(r,a,l),c}function Ve(e,s,o,t,n=18,r=6,a=!1,l=0){const u=new jt(o.map(m=>m.isVector3?m:ne(...m)),a);return Y(e,new Qo(u,n,t,r,a),s,0,0,0,l)}function Ge(e,s,o,t){const n=new At;return n.setAttribute("position",new le(e,3)),s&&n.setIndex(s),o&&n.setAttribute("uv",new le(o,2)),t&&n.setAttribute("color",new le(t,3)),n.computeVertexNormals(),n}function ee(e,s,o,t=!1){const n=[],r=[],a=[];for(let l=0;l<=s;l++)for(let u=0;u<=e;u++){const m=u/e,c=l/s;if(n.push(...o(m,c,u,l)),a.push(m,c),u===e||l===s)continue;const h=l*(e+1)+u,p=h+1,f=h+e+1,i=f+1;t?r.push(h,f,p,p,f,i):r.push(h,p,f,p,i,f)}return Ge(n,r,a)}function io(e,s){const o=e.getAttribute("position");for(let t=0;t<o.count;t++){const n=s(o.getX(t),o.getY(t),o.getZ(t),t);o.setXYZ(t,...n)}return o.needsUpdate=!0,e.computeVertexNormals(),e}function xe(e,s,o,t=0){if(!o.length)return null;const n=Fs(o,!1);for(const r of o)r.userData.shared||r.dispose();return Y(e,n,s,0,0,0,t)}function ge(e,s,o,t,n=6,r=0,a=null){if(o<=0)return null;const l=a||Lt(n),u=l.getAttribute("position"),m=[],c=[],h=[],p=new Se,f=new so,i=new no,d=ne(),g=ne(),x=ne(),b=new H;for(let v=0;v<o;v++){const y=t(v);if(!y)continue;const[w,q,k,z,C=z,S=z,D=0,F=0,j=0,A]=y,R=m.length/3;p.compose(d.set(w,q,k),f.setFromEuler(i.set(D,F,j)),g.set(z,C,S)),A!=null&&b.set(A);for(let N=0;N<u.count;N++)x.fromBufferAttribute(u,N).applyMatrix4(p),m.push(x.x,x.y,x.z),A!=null&&h.push(b.r,b.g,b.b);if(l.index)for(const N of l.index.array)c.push(N+R)}return m.length?Y(e,Ge(m,c.length?c:null,null,h.length?h:null),s,0,0,0,r):null}function fr(e,s,o,t=4){const n=[];for(let r=0;r<4;r++)for(let a=0;a<=t;a++){const l=(r+a/t)*W/2;n.push([(r===0||r===3?1:-1)*(e*.5-o)+o*P(l),(r<2?1:-1)*(s*.5-o)+o*M(l)])}return n}function hn(e,s,o,t=4){const n=o.map(([a,l,u,m])=>fr(l,u,m,t).map(([c,h])=>[c,a,h])),r=n[0].length;return Y(e,ee(r,n.length-1,(a,l,u,m)=>n[m][u%r],!0),s)}let Nt;function rt(){if(Nt)return Nt;const e=256,s=ce(18301),o=new Uint8Array(e*e*4),t=Float32Array.from({length:65536},s),n=(l,u)=>t[(l&255)+((u&255)<<8)];function r(l,u,m){const c=Math.floor(l/m),h=Math.floor(u/m),p=e/m-1;let f=l/m-c,i=u/m-h;return f=f*f*(3-2*f),i=i*i*(3-2*i),Z(Z(n(c,h),n(c+1&p,h),f),Z(n(c,h+1&p),n(c+1&p,h+1&p),f),i)}for(let l=0;l<e;l++)for(let u=0;u<e;u++){const m=(l*e+u)*4,c=r(u,l,16),h=r(u,l,8),p=r(u,l,4),f=r(u,l,2);o[m]=Math.round(255*(.35*c+.23*h+.21*p+.13*f+.08*s())),o[m+1]=Math.round(255*(.35*p+.35*f+.3*s())),o[m+2]=Math.round(255*s()),o[m+3]=255}const a=Ne(new Rt(o,e,e));return a.generateMipmaps=!0,a.minFilter=en,a.magFilter=_t,a.wrapS=a.wrapT=Un,a.needsUpdate=!0,Nt=a,Nt}const No=new WeakMap,ur=`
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
`,mr=`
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
`,pr=`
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
`,dr=`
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
`;function ae(e,s={}){const{pine:o=!1,rough:t=.38,metal:n=0,grain:r=.37,wet:a=.22,scale:l=1,dots:u=.14,roasted:m=null,grate:c=.75,pigment:h=1,char:p=1,fibre:f=0,cutAt:i=1e4,toast:d=.25,rate:g=1,extra:x={}}=s,b=X(e,t,n,x),v=m!=null,y=mr+(s.joint?s.joint+`
#endif
`:pr),w={qField:{value:rt()},qTexture:{value:new he(r,a,l,u)},qHeat:{value:new he(0,0,0,0)},qStyle:{value:new he(0,c,h,p)},qSection:{value:new he(f,i,d,g)},qRoast:{value:new H(m??e)}};return v&&(w.qPoses={value:Array.from({length:8},()=>new he)},w.qTime={value:Array.from({length:8},()=>new he(0,0,0,0))},No.set(b,w)),b.customProgramCacheKey=()=>o?"isle38-pineapple":v?"isle38-searing-2":"isle38-grain-2",b.onBeforeCompile=q=>{Object.assign(q.uniforms,w);const k=(o?`#define HONEY_RING
`:"")+(v?`#define GRATE
`:"")+ur;q.vertexShader=k+(v?`attribute vec3 qRest; attribute vec3 qN;
`:"")+q.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef GRATE
          qSkin=qRest;
          qSlope=qN;
        #else
          qSkin=position;
          qSlope=normal;
        #endif
      `),q.fragmentShader=k+q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+y).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor-.063*qTexture.y+.127*qShade+.153*qNoise,.149,.97);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 small=vec3(qFieldV.gbr-.5)*qTexture.x*.238+qLift*qSection.x*vec3(.327,.11,.481);
        normal=normalize(normal+mat3(viewMatrix)*small);
      `).replace("#include <opaque_fragment>",dr)},b}function hr(e,s,o){e.updateWorldMatrix(!0,!0);const t=new Se().copy(e.matrixWorld).invert(),n=new Set;e.traverse(a=>{if(!a.isMesh||!No.has(a.material))return;n.add(No.get(a.material)),(a.geometry.userData.shared||a.geometry.hasAttribute("qRest"))&&(a.geometry=a.geometry.clone(),delete a.geometry.userData.shared);const l=a.geometry,u=new Se().multiplyMatrices(t,a.matrixWorld),m=new ro().getNormalMatrix(u);l.setAttribute("qRest",l.attributes.position.clone().applyMatrix4(u)),l.setAttribute("qN",l.attributes.normal.clone().applyNormalMatrix(m))});const r=ue[s.id].faces;return a=>{if(!n.size)return;const l=a.heat,u=a.sears.length>8?[...a.sears].sort((m,c)=>c.d-m.d).slice(0,8):a.sears;for(const m of n){m.qStyle.value.x=r,m.qHeat.value.set(l[0],l[1]||0,l[2]||0,l[3]||0);for(let c=0;c<8;c++){const h=u[c];if(!h){m.qTime.value[c].set(0,0,0,0);continue}const p=r===4?h.f*W*.5:h.f===2?W*.5:h.f*W;m.qPoses.value[c].set(P(h.a),M(h.a),h.x,h.z),m.qTime.value[c].set(h.d,P(p),M(p),o[h.f]??0)}}}}const co=e=>(e>>>0)%13;function gr(e,s=1){const o=co(e),t=ce(12733+o*7997),n=512,r=256,a=new Uint8Array(n*r*4/(s*s)),l=new Float32Array(n*r);function u(d,g,x,b){const v=Math.max(0,Math.floor(d-x-1)),y=Math.min(n-1,d+x+1),w=Math.max(0,Math.floor(g-x-1)),q=Math.min(r-1,g+x+1);for(let k=w;k<=q;k++)for(let z=v;z<=y;z++){const C=V((x+.8-Math.sqrt((z-d)*(z-d)+(k-g)*(k-g)))/1.5);l[k*n+z]=Math.max(l[k*n+z],b*C)}}function m(d,g,x,b,v,y,w){const q=x;let k=0;const z=1.12;for(let C=0;C<b;C+=z){k=k*.72+(t()-.5)*.55,x=Z(x,q,.082)+.25*k,d+=P(x)*z,g+=M(x)*z;const S=v*(1-C/b)**.72*(.76+.22*P(C*.13)+t()*.25);u(d,g,Math.max(.14,S),w),y>0&&C>4&&t()<.034&&m(d,g,x+(t()>.5?-1:1)*(.48+t()*.72),b*(.1+.38*t()),S*.48,y-1,w*.95)}}const c=r*(.55+t()*.14);m(n+2,c,W+.24,392,7.7,2,.99),m(n*.8,c-20,W+.94,163,5.6,2,.96),m(n*.67,c-39,W-.79,219,4.8,2,.96),m(n+5,r*.075,W-.03,540,9,2,.98),m(-5,r*.906,.04,560,8,2,.95);for(let d=0;d<60;d++)m(t()*n,t()*r,(t()>.52?-1:1)*(.22+t()*1.05),22+t()*96,.55+t()**2*3.1,1,.45+t()*.53);for(let d=0;d<108;d++){const g=(t()>.51?1:-1)*(.45+t()*.78);m(t()*n,t()*r,g,13+t()*47,.54+t()**2*1.64,1,.27+t()*.52)}for(let d=0;d<1e3;d++){const g=t()*n,x=t()*r,b=t()**4*1.35;b>.12&&u(g,x,b,.22+t()*.62)}const h=Array.from({length:4096},t),p=(d,g)=>h[d*13+g*67&4095];function f(d,g){const x=Math.floor(d),b=Math.floor(g),v=d-x,y=g-b;return Z(Z(p(x,b),p(x+1,b),v),Z(p(x,b+1),p(x+1,b+1),v),y)}const i=s>>1;for(let d=i;d<r;d+=s)for(let g=i;g<n;g+=s){const x=((d-i)*n/s+g-i)/s,b=g+3*f(.05*g,.052*d)+2*M(d*.19+g*.014),v=d+7*M(g*.027+d*.011)+4*f(g*.024,d*.057)+1.15*f(g*.15,d*.25),y=V(Math.round(d+(f(g*.09,d*.15)-.5)*3),0,r-1)*n+V(Math.round(g+(f(g*.16,d*.06)-.5)*3),0,n-1),w=.36*f(.018*b,.03*v)+.26*f(.037*b,.095*v)+.27*f(.09*b,.44*v)+.11*t(),q=.94*b+.32*v+21*f(.006*b,.009*v)+6*f(.021*b,.029*v),k=.12*b-.81*v+18*f(.012*b,.008*v),z=.52*f(.203*q,.051*k)+.29*f(.366*q,.126*k)+.13*f(.094*b,.39*v)+.06*t();let C=l[y];if(s>1){let S=0;for(let D=0;D<s;D++)for(let F=0;F<s;F++)S+=l[(d-i+D)*n+g-i+F];C=.8*S/(s*s)+.2*C}a[4*x]=Math.round(255*C),a[4*x+1]=Math.round(255*w),a[4*x+2]=Math.round(255*V(.866*z+.11*w+.024*l[y])),a[4*x+3]=Math.round(255*V(.39*f(g*.031,d*.043)+.323*f(b*.073,v*.089)+.201*f(v*.213,b*.191)+.086*t()))}return a}const Kt=new Map,vr=e=>Kt.get(co(e))?.value.image.width!==512;function xr(e,s,o=1){const t=co(e);let n=Kt.get(t);if(n?.value.image.width>=512/o)return n;const r=Ne(new Rt(s,512/o,256/o));return r.generateMipmaps=!0,r.minFilter=en,r.magFilter=_t,r.wrapS=r.wrapT=Vs,r.needsUpdate=!0,n?(n.value.dispose(),n.value=r):(n={value:r},Kt.set(t,n)),n}function br(e,s){const o=Kt.get(co(e.seed)),t=s<2&&!e.step&&(o||e.owner?.startsWith("stock:"));if(o&&(t||!vr(e.seed)))return o;const n=t?4:1;return xr(e.seed,gr(e.seed,n),n)}const gn=`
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
`,yr=`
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
`;function wr(e,s){const o=X(16777215,.34),t=br(e,s);o.envMapIntensity=.79;const n={uRoast:{value:new Zt},uHeld:{value:0},uShine:{value:0},uMuscle:t,uMoist:{value:rt()},uPoses:{value:Array.from({length:10},()=>new he)},uMoisture:{value:new Zt(1,1)},uContact:{value:Array.from({length:10},()=>new he)}};o.customProgramCacheKey=()=>"isle38-muscle-4",o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=`attribute float steakCut;
`+gn+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vKLocal=position;
      vKNormal=normal;
      vSteakInterior=steakCut;
      float bend=pow(abs(position.x)*.0177,2.);
      transformed.y-=uHeld*bend*10.;
    `),a.fragmentShader=gn+a.fragmentShader.replace("#include <color_fragment>",yr).replace("#include <normal_fragment_maps>",`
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
      `)};function r(a){n.uRoast.value.set(a.heat[0],a.heat[1]),n.uMoisture.value.fromArray(a.moisture),n.uHeld.value=a.step?(+a.held||0)*(a.face?-1:1):0,n.uShine.value=V(Math.max(...a.heat)*1.05)*a.fat;const l=a.sears.length>10?[...a.sears].sort((u,m)=>m.d-u.d).slice(0,10):a.sears;for(let u=0;u<10;u++){const m=l[u];m&&n.uPoses.value[u].set(P(m.a),M(m.a),m.x,m.z),n.uContact.value[u].set(m?.d||0,m?.f||0,m?.sx||1,m?.sz||1)}}return r(e),{m:o,update:r,sag:n.uHeld}}function To(e,s,o){const t=e%77,n=3.42*Math.exp(-((s-.653-.034*P(t))**2)/.0061)*V(.61+.64*o),r=1.83*Math.exp(-((s-.278)**2)/.008)*V(.33-.7*o),l=(18.92+5.61*s+1.76*M(s*7+t)+.82*Me(6.14*s,o*1.08,t)+r-n)*o+2.07*M(6*s+t)+.67*M(17*s+o*5+t)+.73*Me(12*s,o*3,t)+.35*Me(24*s,o*6,t+5.3);let u=-55.5+111*s;const m=Math.max(0,1-Math.abs(s-.5)*2),c=Math.max(0,Math.abs(o)-.69)/.31,h=Math.max(0,1-Math.abs(o-.21)*4.18);return u+=((.84*M(4*o+t)+2.21*o+7.16*h)*(1-s)+1.16*M(7*o)*s)*(1-m),u+=Math.sign(.5-s)*c*c*4*(1-m)**4,[u,l]}function Wo(e,s,o){const t=o%37,n=V((Math.abs(s)-12-.042*e)/8),r=Math.exp(-(((e+.28*s-11)*.151)**2));return 5.29+.523*M(.076*e+.063*s+t)+.381*M(.12*s-.05*e+t)+.669*Me(e*.091,s*.137,t)+.118*Me(e*.24,s*.31,t+.45)+(1.053+.435*M(.274*e+t))*n-.761*r*(1-n)}function qr(e,s,o,t,n){const r=t*.5,a=r+.5,l=[5,14,38][n],u=[8,17,43][n],m=[2,4,8][n],c=[],h=[],p=[],f=[];function i(v,y,w,q=!1){f.push([v,y,q]);const k=c.length/3;for(let z=0;z<=y;z++)for(let C=0;C<=v;C++){const[S,D,F]=w(C/v,z/y),[j,A]=To(o,S,D),R=V(Math.min(S,1-S)*24.3),N=V((1-Math.abs(D))*5.87),U=2.18*(1-Math.min(R,N))**1.61,L=Wo(j,A,o),_=.29*M(.53*j+.39*A+.29*F)+.27*P(.31*j-.71*A+1.24*F)+.22*M(.19*j+.26*A),T=(L-U)*F+.16*M(.24*j+.17*A),$=Math.max(0,1-F*F)**.64,E=j+(1-R)*$*Math.sign(S-.5)*(1.18+_),O=F-.2*M(j*.089+o%6),oe=Math.exp(-((j-19+3*F)**2)/14)-.39*Math.exp(-((j-27-2*F)**2)/25),te=.46*P(.73*j+.2*o+1.39*F)*V(.6-S)+.57*M(.369*j-1.96*F+.4*o),fe=.822*Math.exp(-(O*O)/.053)+.68*oe,we=A+(1-N)*$*Math.sign(D)*(1.966+_+.54*te-fe);if(c.push(E,T,we),h.push((E+56)/112,(we+27+T*.5)/54),C===v||z===y)continue;const me=k+(v+1)*z+C,de=me+1,pe=me+v+1,je=pe+1;q?p.push(me,pe,de,de,pe,je):p.push(me,de,pe,de,je,pe)}}for(const v of[-1,1])i(l,u,(y,w)=>[Z(r,a,y),w*2-1,v],v>0),i(l,m,(y,w)=>[Z(r,a,y),v,w*2-1],v<0);i(u,m,(v,y)=>[t?a:r,v*2-1,y*2-1],!!t);const d=p.length,g=c.length/3;i(u,m,(v,y)=>[.5,v*2-1,y*2-1],!t);const x=Ge(c,p,h),b=new Uint8Array(c.length/3);if(b.fill(255,g),x.setAttribute("steakCut",new ot(b,1,!0)),x.userData.exterior=d,n===2&&Object.assign(x.userData,{count:d,motionGrid:f}),n){const v=x.attributes.normal,y=new Map,w=new K,q=new K;for(let k=0;k<c.length;k+=3){if(Math.abs(c[k])<.001)continue;const z=Math.round(c[k]*10)+","+Math.round(c[k+1]*10)+","+Math.round(c[k+2]*10),C=y.get(z);C?C.push(k/3):y.set(z,[k/3])}for(const k of y.values())if(!(k.length<2)){w.set(0,0,0);for(const z of k)w.add(q.fromBufferAttribute(v,z));w.normalize();for(const z of k)v.setXYZ(z,w.x,w.y,w.z)}}return Y(e,x,s)}function Jn(e,s,o=!1){const t=G(e),n=Q(10081724,.29);if(hn(t,n,[[0,.5,.5,.15],[0,113,60,7],[.8,118,66,8],[3,120,68,8],[16.7,126,74,9],[18,129,77,9],[19,129,77,9],[19,126,74,8],[18.7,123,71,8],[4,117,65,7],[3,114,62,6],[3,.5,.5,.15]],s?5:2),s){hn(t,Q(13954012,.36),[[18.9,129.1,77.1,9],[19.2,128.6,76.6,9],[19.2,124,72,7]],5);for(const r of[-27,27])ye(t,Q(8568739,.38),94,.85,1,0,3.57,r,.3);if(o){const r=ce(1723);ge(t,X(10042669,.19,0,{transparent:!0,opacity:.32}),11,()=>[r()*80-40,3.17,r()*39-20,r()*11+1,.16,1.25*r()+.2,0,.5*r()],8)}}return t}function Qn(e,s,o=!1){const t=G(e),n=X(15268340,.09,.39,{transparent:!0,opacity:.15,side:se,envMapIntensity:1.9});n.customProgramCacheKey=()=>"isle38-soft-film",n.onBeforeCompile=p=>{p.vertexShader=`varying vec2 kUV;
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
    `)};const r=G(t);ye(r,Q(15187874,.41),13,.36,14,1,.34,0,.18).rotation.y=-.1;for(let p=0;p<(s?3:1);p++)ye(r,16775145,.52,.28,7,1+p*1.5,.61,0).rotation.y=-.1;r.userData.handle="peel";const a=s?46:16,l=s?9:3,u=Y(t,ee(a,l,()=>[0,0,0],!0),n,0,0,0,9);u.frustumCulled=!1,u.userData.handle="peel";const m=Y(t,ee(a,1,()=>[0,0,0],!0),X(16318460,.13,.19,{transparent:!0,opacity:.65,side:se}),0,0,0,10);m.frustumCulled=!1;let c=-1;function h(p){const f=o?1:V(p);if(c===f)return;c=f;function i(d,g){const x=1-f,b=(g-.5)*73,v=126-4.5*Math.max(0,Math.abs(g-.5)*10-4)**2,y=o?21:0;if(d<=x){const D=Math.max(0,Math.abs(g-.5)*2-.57)*Math.max(0,Math.abs(d-.5)*2-.7),F=.161*M(13.25*d+4.61*g)*M(8.41*g)+2.45*D*P(81.82*g+37.15*d);return[(d-.5)*v,19.55+M(W*d)*(.34*M(5*g)-.8)+F,b]}const w=(d-x)*v,q=7.2+.025*w,k=(x-.5)*v,z=w/q,C=q*M(z),S=q*(1-P(z));return[k+C-w*.09+y,19.7+S+M(b*.9+w*.3)*f*.62-(o?15:0),b]}for(const[d,g,x]of[[u,l,!1],[m,1,!0]]){const b=d.geometry.attributes.position;for(let v=0;v<=g;v++)for(let y=0;y<=a;y++)b.setXYZ(v*(a+1)+y,...i(y/a,x?.986+.014*v:v/l));b.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere()}r.position.set(...i(1,.81)),r.rotation.z=f*126/(7.2+.025*f*126)}return h(0),h}function Mr(e=2){const{root:s,base:o}=st("薄荷色生食托 · 余膜");return Jn(o,e,!0),Qn(o,e,!0),s}function vn(e,s){const o=e.onBeforeCompile,t=e.customProgramCacheKey();return e.customProgramCacheKey=()=>t+"-flex",e.onBeforeCompile=n=>{o(n),n.uniforms.uHeld=s,n.vertexShader=`uniform float uHeld;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uHeld*position.x*position.x*.0031329;
    `)},e}function xn(e,s,o){const t=G(e),{m:n,update:r,sag:a}=wr(s,o),l=[],u=[];for(let h=0;h<2;h++){const p=Le(t,s,h);if(!p)continue;const f=qr(p,n,s.seed,h,o);if(f.userData.preserved=!0,s.tare&&!s.removed?.length&&(p.position.x+=h?3.4:-2.91,p.position.z+=h?1.19:-1.38,p.rotation.y+=h?.061:-.049),s.removed?.length){const i=f.geometry.attributes.position;for(let d=0;d<i.count;d++){const g=i.getX(d),x=i.getY(d),b=i.getZ(d),v=V(1-Math.abs(g)*.32);if(v===0)continue;const y=.412+.262*Me(.86,x*.39,b*.33)+.316*Me(1.63,x*.15,b*.063);i.setX(d,g+(h?1:-1)*v*(y+.36*V((Math.abs(x)-3)*.4))),i.setY(d,x*(1-.042*v))}f.geometry.computeVertexNormals()}if(u.push(f),o>0){const i=ce(s.seed+193*h);ge(p,vn(X(16768931,.49),a),o===2?8:3,()=>{const[d,g]=To(s.seed,h*.5+(h===0?.29:.015)+i()*.19,i()*.47-.236);return[d,Wo(d,g,s.seed)+.19,g,.55,.31,1.28,i()*.2,i()*W,i()*.26]},6);for(let d=0;d<2;d++){const g=ge(p,vn(Sr(),a),o===2?15:4,()=>{const[x,b]=To(s.seed,h*.5+.03+i()*.43,i()*1.55-.775),v=.17+i()**2*.73;return[x,(Wo(x,b,s.seed)+.062)*(d?1:-1)+.16*M(.24*x+.17*b),b,v*1.19,.325*v,v*.759,0,i()*W]},6,3);l.push({drops:g,k:d})}}}if(u.length===2&&!s.tare){zr(u[0],u[1]);for(const h of u)h.geometry.setDrawRange(0,h.geometry.userData.exterior);e.userData.openCut=()=>{for(const h of u)h.geometry.setDrawRange(0,1/0)}}const m=[0,0];if(s.step)for(const h of u){h.geometry.computeBoundingBox();const{min:p,max:f}=h.geometry.boundingBox;m[0]=Math.max(m[0],-p.y),m[1]=Math.max(m[1],f.y)}let c=0;return e.userData.lift=h=>{a.value=c*h},h=>{c=h.step?h.face?-1:1:0,r(h);const p=V((h.heat[0]+h.heat[1])*.5);t.rotation.x=on(h),t.scale.set(1-.05*p,1+.065*p,1-.085*p),t.position.y=s.step?m[h.face?1:0]*t.scale.y:7.07+.42*p;for(const{drops:f,k:i}of l)f.visible=h.heat[i]>.145,f.material.opacity=V((h.heat[i]-.14)*1.42,0,.81)*V(h.fat*2.62)}}function kr(e,s=2){const{root:o,base:t}=st("雪花牛小排");if(e.displayStack){for(let u=0;u<3;u++){const m=G(t,(1-u)*8,3.2+u*10.7,(1-u)*29);m.rotation.y=(u-1)*.16,m.rotation.x=.129+.05*u;const c={...e,seed:e.seed+u};xn(m,c,Math.min(1,s))(c)}return o}const n=G(t),r=xn(n,e,s);s===2&&e.step&&(o.userData.reviewCut=u=>qt(o,m=>!m.userData.fx,u,m=>m.geometry.attributes.steakCut?({steakCut:c},h)=>{c.buf[h]=255}:null)),o.userData.biteEffect=n.userData.openCut,o.userData.lift=n.userData.lift;const a=!e.step;let l;return a&&(Jn(t,s),l=Qn(t,s),n.position.y=3.55,o.userData.setProgress=l),o.userData.update=u=>{+u.id==73&&(r(u),l&&l(u.progress||0))},o.userData.update(e),o}function zr(e,s){const o=new Map,t=new K,n=new K;for(const r of[e,s]){const{position:a,normal:l}=r.geometry.attributes;for(let u=0;u<a.count;u++){if(Math.abs(a.getX(u))>.002||Math.abs(l.getX(u))>.72)continue;const m=Math.round(a.getY(u)*1e3)+","+Math.round(a.getZ(u)*1e3);if(r===e)o.set(m,[l,u]);else if(o.has(m)){const[c,h]=o.get(m);t.fromBufferAttribute(l,u).add(n.fromBufferAttribute(c,h)).normalize(),c.setXYZ(h,t.x,t.y,t.z),l.setXYZ(u,t.x,t.y,t.z)}}}}function Sr(){const e=X(15572299,.146,0,{transparent:!0,opacity:.57,envMapIntensity:1.09});return e.customProgramCacheKey=()=>"isle38-beef-fat",e.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normal))),1.63);
      float bright=smoothstep(.374,1.12,outgoingLight.g);
      outgoingLight=mix(vec3(.361,.091,.023),outgoingLight,.67);
      diffuseColor.a=clamp(diffuseColor.a*(.146+.367*rim+.685*bright),.0,.726);
      #include <opaque_fragment>
    `)},e}const Jt=13.7,Uo=.0232,Ii=.0439,nn=e=>Number.isInteger(e)&&e>=73&&e<=84?ue[e].parts.length:0;function es(e,s){return e.tare?.[s]||[0,0,0,0]}function Cr(e,s,o,t,n){var l;if(!Number.isInteger(s)||s<0||s>=nn(e.id)||!Number.isInteger(e.id)||e.removed.includes(s)||e.waste||e.empty||e.grilling||!On(e)||e.step<ue[e.id].steps.length||![1,-1].includes(o)||![1,2].includes(t)||!Number.isFinite(n)||n<=.11)return!1;const r=(o>0?2:0)+t-1,a=Math.min(Jt,Math.round(n*10)/10);return es(e,s)[r]>=a?!1:(e.tare??(e.tare={}),(l=e.tare)[s]??(l[s]=[0,0,0,0]),e.tare[s][r]=a,e.tareLast=[s,o,t],!0)}function Ni(e){const s=e.tareLast;if(delete e.tareLast,e.tare===void 0)return;const o=e.tare;delete e.tare;const t=nn(e.id);if(!(e.waste||e.empty||!t)){for(let n=0;n<t;n++){if(e.removed.includes(n))continue;const r=o?.[n];if(Array.isArray(r))for(let a=0;a<4;a++)Cr(e,n,a<2?-1:1,1+a%2,r[a])}Array.isArray(s)&&Number.isInteger(s[0])&&e.tare?.[s[0]]&&[-1,1].includes(s[1])&&[1,2].includes(s[2])&&(e.tareLast=s.slice(0,3))}}const ut=(e,s=0,o=1)=>Math.max(s,Math.min(o,e)),Dr=e=>ut(e)**2*(3-2*ut(e));function Ti(e,s){return e&&nn(e.id)>0&&!e.waste&&!e.empty&&!e.grilling&&!e.owner.startsWith("stock:")&&s?.b?.type==="seat"&&s.inReach(e)&&(!s.hand||s.hand===e)}function Wi(e,s=Jt){const o=(.066-Uo)/(.066-Uo+.001*s);return e<-.335?o*ut((e+1.12)/.785):o+(1-o)*ut((e+.335)/.587)}function Ui(e,s,o=.062,t=Jt){const n=e<=0?1:2,r=(n*2-3)*o,a=Math.abs(r-e),l=1-Dr((a-.021)/.031),u=ut(s,0,1)*l,m=ut(u,0,1),c=ut(t,0,Jt)*.001;return{which:n,lateral:r+(e-r)*(1-.91*m),bottom:.066-(.066-Uo+c)*m,level:m}}const Qt=new WeakMap,St=8;function Yi(e,s,o,t=!1){if(!o||e.step||!Number.isFinite(o.x+o.z))return;const n=Math.cos(s.angle),r=Math.sin(s.angle),a=(o.x-s.x)*1e3,l=(o.z-s.z)*1e3,u=(a*n-l*r)/.93,m=(a*r+l*n)*(e.face?-1:1)/.92,c=Math.max(1,Math.hypot((u-2)/32,(m-1)/18)),h=[Math.round(2+(u-2)/c),Math.round(1+(m-1)/c)],p=t?h:Qt.get(e)?.end??h;Qt.set(e,{from:p,end:h})}function Yo(e){return[[-11,-5],[-8,3],[-3,6],[-1,-3],[3,1],[6,5],[8,-2],[12,-5]][e]}function Hi(e,s){const o=e.negi74??(e.negi74=[]),t=Qt.get(e);for(let n=o.length;n<St;n++){const r=(n+.126)/St;if(e.progress<r)break;let a;if(t&&r>=s){const l=Math.min(1,(r-s)/Math.max(1e-4,e.progress-s));a=t.from.map((u,m)=>Math.round(u+(t.end[m]-u)*l))}o.push(a??Yo(n))}t&&(t.from=t.end),e.progress>=1&&Qt.delete(e)}function ts(e,s){const o=[];function t(n){if(n.visible){if(n.userData.part===s){o.push(n);return}for(const r of n.children)t(r)}}return t(e),o}function Ei(e,s){const o=new pt;e.updateWorldMatrix(!0,!0);const t=new Se().copy(e.matrixWorld).invert(),n=new Se,r=new K;for(const u of ts(e,s))u.traverseVisible(m=>{if(!m.geometry||m.userData.fx)return;n.multiplyMatrices(t,m.matrixWorld);const c=m.geometry.attributes.position;for(let h=0;h<c.count;h++)m.isMesh?m.getVertexPosition(h,r):r.fromBufferAttribute(c,h),o.expandByPoint(r.applyMatrix4(n))});if(o.isEmpty())return null;const a=o.getCenter(new K),l=o.getSize(new K);return{center:{x:a.x,y:o.min.y,z:a.z},size:[l.x,l.z,l.y].map(u=>Math.max(.002,u))}}function Fr(e,s){const o=new Ko;if(o.name=e.name+" · 分切",s.empty)return o;function t(a){if(Number.isInteger(a.userData.part))return!s.removed.includes(a.userData.part);for(const l of[...a.children])t(l)||a.remove(l);return a.children.length?!0:(a.geometry&&!a.geometry.userData.shared&&a.geometry.dispose(),!1)}if(!t(e))return o;const n=new pt;e.updateWorldMatrix(!0,!0);const r=new K;if(e.traverseVisible(a=>{if(!(!a.geometry||a.userData.fx))for(let l=0;l<a.geometry.attributes.position.count;l++)a.isMesh?a.getVertexPosition(l,r):r.fromBufferAttribute(a.geometry.attributes.position,l),n.expandByPoint(r.applyMatrix4(a.matrixWorld))}),!n.isEmpty()){const a=n.getCenter(r);e.position.set(-a.x,-n.min.y,-a.z)}return o.add(e),o.userData={...e.userData},o}function Pr(e){const s=Math.max(.27,Math.hypot(e.vx,e.vy,e.vz));return V(Math.sqrt(e.rate*1e-6/(Math.PI*s)),.001,.009)}function Vr(e=!1){const s=X(16755752,.14,.017,{side:se,transparent:!0,opacity:.97,envMapIntensity:1.21}),o=new he,t=new he,n=new he(0,1,1,Number(e));return s.customProgramCacheKey=()=>"isle38-moving-jet",s.userData.setFlow=(r,a,l=1)=>{const u=r.color??16753178,m=u===14349311||u===14349815,c=u>>>16&255,h=u>>>8&255,p=u&255,f=V((c-p-73)/142)*V((h-60)/71);s.color.setHex(u),s.opacity=m?.54:.945,s.emissive.copy(s.color).multiplyScalar(m?.064:.156),o.set(r.x||0,r.y||0,r.z||0,a||0),t.set(r.vx||0,r.vy||0,r.vz||0,V((r.rate||0)/98)),n.set(Number(m),f,l,Number(e))},s.onBeforeCompile=r=>{r.uniforms.uJetOrigin={value:o},r.uniforms.uJetVelocity={value:t},r.uniforms.uJetStyle={value:n},r.uniforms.uJetField={value:rt()},r.vertexShader=`varying vec4 vJetPoint;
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
    `)},s}const os=[[1.31,.341,.002,.972,1.53],[.711,.867,.941,.118,.076],[.734,.211,.026,.635,1.1],[.51,.0012,.014,.995,2.71],[1.12,.21,.117,.568,1.34],[.928,.898,.746,.24,.261],[.953,.822,.658,.991,1.66],[.47,.149,.041,.931,1.26],[.227,.348,.038,.953,2.59],[.131,.022,.005,.918,3.86],[.575,.196,.417,.972,1.96],[.337,.092,.023,.945,1.82]],{min:wt,max:Ct,sqrt:yo,round:Ar}=Math;function jr(e){let s=0,o=0,t=0,n=0,r=0,a=0;for(let p=0;p<12;p++){const f=e[p]||0;if(!f)continue;const i=os[p],d=f*i[4];r+=d,s+=f,o+=i[0]*d,t+=i[1]*d,n+=i[2]*d,a+=i[3]*f}if(s<=0)return[1,1,1,0];const l=(e[1]+e[5]*.68)/s,u=(e[6]+e[7]+e[8]+e[10]+e[11])/s,m=wt(.998,a/s+.307*yo(Ct(0,l*(1-l)))+.288*yo(Ct(0,u*(1-u)))),c=1+wt(.187,.28*l),h=p=>yo(Ct(0,wt(1,p*c/(1.5*r))));return[h(o),h(t),h(n),m]}const Tt=192,Rr=e=>e.reduce((s,o)=>s+o,0);function _r(e){let s;const o=new Uint8Array(4*Tt),t=new Rt(o,Tt,1);t.minFilter=t.magFilter=_t;const n={cordial:{value:t},veils:{value:rt()},eddy:{value:new K},limeAt:{value:new he},limeAxis:{value:new K}};let r,a,l,u,m,c,h;function p(i){const d=i.strata||[os.map((y,w)=>i.liquid[97+w]||0)],g=d.map(jr),x=Ye(i,0)*1e3-11,b=[];let v=0;for(const[y,w]of d.entries()){if(v+=Rr(w),y===d.length-1)break;const q=v/i.ml,k=i.ice?Math.max(0,11.85*i.ice+q*i.ml-i.ml*.73)*Math.min(q/.82,1):0,z=v+wt(k,i.ice*11.85)+(i.lime?7.1*q:0);b.push((Ye({id:98,ml:z},0)*1e3-11)/x)}for(let y=0;y<Tt;y++){const w=(y+.5)/Tt,q=g[0].slice();for(let k=0;k<b.length;k++){const z=wt(.142,23/(x+40),.35*((b[k+1]??1)-(b[k-1]??0))),C=Ct(0,wt(1,.5+.5*(w-b[k])/Ct(z,.009))),S=C*C*(3-2*C);for(let D=0;D<4;D++)q[D]+=(g[k+1][D]-q[D])*S}for(let k=0;k<4;k++)o[y*4+k]=Ar(255*q[k])}t.needsUpdate=!0}function f(i){i.lime&&!s&&(s=e?.getObjectByName("青柠薄轮"));const d=n.limeAt.value;s?.visible&&i.lime?(d.set(s.position.x,s.position.y,s.position.z,1),n.limeAxis.value.set(0,1,0).applyQuaternion(s.quaternion)):d.w=0,(r!==i||l!==i.ml||a!==i.strata||u!==i.ice||m!==i.lime||c!==i.sipCount||h!==i.churn)&&(p(i),r=i,a=i.strata,u=i.ice,m=i.lime,l=i.ml,c=i.sipCount,h=i.churn),n.eddy.value.set(i.jet||0,i.swirl||0,(i.strata?.length||1)-1)}return{uniforms:n,update:f,lens:t}}const Lr=`
uniform sampler2D cordial;
uniform sampler2D veils;
uniform vec3 eddy;
uniform vec4 limeAt;
uniform vec3 limeAxis;
varying vec3 lookThrough;
`,Br=`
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
`,Ir=`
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
`,{ceil:Xe,min:De,max:Ce,sqrt:Mt,hypot:bn,floor:Qe,round:Ee}=Math,gt=e=>De(1,Ce(0,e)),Nr=272,Oe=44,vt=new Map;class Tr{constructor(s=Nr){this.n=s,this.pitch=s/(Oe*2),this.bytes=new Uint8Array(4*s*s),this.back=new Uint8Array(4*s*s),this.mark=0}replay(s){const o=this.n+JSON.stringify(s.layers),t=vt.get(o);if(t)this.bytes.set(t);else{this.bytes.fill(0);for(const n of s.layers)this.stroke(n);s.layers.length&&this.remember(s)}return this.mark++,this}remember(s){const o=this.n+JSON.stringify(s.layers);vt.has(o)||(vt.size===9&&vt.delete(vt.keys().next().value),vt.set(o,this.bytes.slice()))}stroke(s,o=0){const{path:t,tool:n,size:r}=s;if(t?.length){if(!o){const[a,l]=t[0];n==="milk"?this.push(a,l,11.7*r,0,0):n!=="stylus"&&this.line(s,a,l,a,l,1)}for(let a=Math.max(1,o);a<t.length;a++){const[l,u,m=1]=t[a],[c,h]=t[a-1],p=l-c,f=u-h,i=bn(p,f);if(!(i<.01))if(n==="milk"){const d=De(19,Xe(i/2.86)),g=i/d,x=Mt(g*(2.71+5.84*m)*(.5+.5*r));for(let b=1;b<=d;b++)this.push(c+p*b/d,h+f*b/d,x,p/i,f/i)}else if(n==="stylus"){const d=De(27,Xe(i/2.13));for(let g=1;g<=d;g++)this.pull(c+p*g/d,h+f*g/d,p/d,f/d,m,r)}else this.line(s,c,h,l,u,m)}this.mark++}}copyRect(s,o,t,n){const r=this.n*4,a=this.bytes,l=this.back;for(let u=Ce(t,0);u<=De(this.n-1,n);u++){const m=r*u+Ce(s,0)*4,c=r*u+De(o+1,this.n)*4;l.set(a.subarray(m,c),m)}}fetch(s,o,t){const n=this.n,r=this.back,a=this.bytes;o=De(n-1.002,Ce(0,o)),t=De(n-1.002,Ce(0,t));const l=Qe(o),u=Qe(t),m=n*4,c=4*(l+n*u),h=c+m,p=o-l,f=t-u,i=(1-f)*(1-p),d=p*(1-f),g=(1-p)*f,x=p*f;for(let b=0;b<4;b++)a[s+b]=Ee(i*r[c+b]+d*r[c+b+4]+g*r[h+b]+x*r[h+b+4])}push(s,o,t,n,r){const a=this.n,l=this.pitch,u=(s+Oe)*l-.5,m=(o+Oe)*l-.5,c=t*l,h=c*2.81+l*3.72,p=c*c,f=Ce(0,Qe(u-h)),i=De(a-1,Xe(u+h)),d=Ce(0,Qe(m-h)),g=De(a-1,Xe(m+h));this.copyRect(f-2,i+2,d-2,g+2);const x=this.bytes,b=(.694+.062*t)*l,v=n!==0||r!==0;for(let y=d;y<=g;y++)for(let w=f;w<=i;w++){const q=w-u,k=y-m,z=4*(y*a+w),C=q*q+k*k;if(C>=h*h)continue;const S=n*q+r*k,D=r*q-n*k,F=Mt(1e-5+C),j=gt(1-F/h),A=j*j*(3-2*j),R=v?Mt(.78*D*D+1.42*S*S):F,N=A*De(.947,1-Mt(Ce(0,1-2.37*p/(C+p*.71)))),B=c*.245*A;this.fetch(z,w-q*N-n*B,y-k*N-r*B);const U=gt(.5+(c-R)/b),L=U*U*(3-2*U),_=gt(1.32-2.41*Math.abs((R-c)/Ce(l*2.1,.56*c)-.31));x[z]=Ee(x[z]*(1-L)*(1-(v?.438:.876)*_)+254*L),x[z+1]=Ee((x[z+1]+(105-x[z+1])*_)*(1-L)),x[z+2]=Ee(x[z+2]*(1-L)),x[z+3]=Ee(x[z+3]*(1-L))}}pull(s,o,t,n,r,a){const l=this.n,u=this.pitch,m=(s+Oe)*u-.5,c=(o+Oe)*u-.5,h=(2.51+1.34*r)*a*u,p=bn(t,n),f=t/p,i=n/p,d=(p+7.21)*u+h*2.08,g=Ce(0,Qe(m-d)),x=De(l-1,Xe(m+d)),b=Ce(0,Qe(c-d)),v=De(l-1,Xe(c+d)),y=Xe(u*p)+2;this.copyRect(g-y,x+y,b-y,v+y);for(let w=b;w<=v;w++)for(let q=g;q<=x;q++){const k=(q-m)*f+(w-c)*i,z=(q-m)*i-(w-c)*f,C=z*z/(h*h)+k*k/(1.46*h+u*p)**2;if(C>5)continue;const S=u*(.486+.275*r)*Ce(0,(1.037-.2*C)/(1+1.36*C));this.fetch(4*(w*l+q),q-t*S,w-n*S)}}line(s,o,t,n,r,a){const{tool:l,size:u}=s,m=l==="crema",c=l==="dust"||l==="matcha",h=this.n,p=this.pitch,f=p*u*(c?6.6:m?1.384:1.084)*(.46+.52*a),i=(o+Oe)*p-.5,d=(t+Oe)*p-.5,g=(n+Oe)*p-.5,x=(r+Oe)*p-.5,b=g-i,v=x-d,y=Ce(1e-4,b*b+v*v),w=Ce(0,Qe(De(i,g)-f-3)),q=De(h-1,Xe(Ce(i,g)+f+3)),k=Ce(0,Qe(De(d,x)-f-3)),z=De(h-1,Xe(Ce(d,x)+f+3)),C=this.bytes;for(let S=k;S<=z;S++)for(let D=w;D<=q;D++){const F=gt(((D-i)*b+(S-d)*v)/y),j=Mt((D-i-F*b)**2+(S-d-F*v)**2),A=4*(S*h+D);if(c){const R=gt(1-j/f),N=A+(l==="dust"?2:3);C[N]=Ce(C[N],Ee(251*R**.54))}else{const R=gt(.5+(f-j)/(p*.632+.562)),N=R*R*(3-2*R);C[A]=Ee(C[A]*(1-N)+(m?0:254*N)),C[A+1]=Ee(C[A+1]*(1-N)),C[A+2]=Ee(C[A+2]*(1-N)),C[A+3]=Ee(C[A+3]*(1-N))}}}}const{max:yn,min:Wr,abs:ct}=Math,ns=.364,ss=Math.cos(ns),rs=Math.sin(ns),as=-.381,Ur=Math.cos(as),Yr=Math.sin(as);function Ho(e,s){return(-e.x*s.sign*ss+e.y*rs)*Ur-e.z*s.sign*Yr}const xt=new K,wo=new K,wn=new K,ve=new K,Hr=new K;function Er(e,s){const o=ts(e,s);if(!o.length)return;const t=new Se().copy(e.matrixWorld).invert(),n=[],r=new pt;let a=0;for(const i of o)i.traverseVisible(d=>{const g=d.geometry,x=g?.attributes?.position;if(!d.isMesh||d.isInstancedMesh||!x||!g.attributes.normal||d.userData.fx||d.userData.tare||d.material.transparent||d.material.metalness>.6||d.material.visible===!1)return;const b=new Se().multiplyMatrices(t,d.matrixWorld);g.boundingBox||g.computeBoundingBox();const v=g.boundingBox.clone().applyMatrix4(b);r.union(v);const y=x.count;n.push({o:d,matrix:b,count:y,box:v}),a+=y});if(a<3)return;r.getSize(xt);const l=xt.z>xt.x*1.08;xt.set(+!l,0,+l),wo.set(0,1,0),wn.crossVectors(xt,wo);const u=new Se().makeBasis(xt,wo,wn),m=new pt,c=u.clone().invert();for(const i of n){const d=new Se().multiplyMatrices(c,i.matrix),g=i.o.geometry.attributes.position;for(let x=0;x<i.count;x++)m.expandByPoint(ve.fromBufferAttribute(g,x).applyMatrix4(d))}const h=m.getCenter(new K),p=m.getSize(new K).multiplyScalar(.5);u.setPosition(ve.copy(h).applyMatrix4(u)),c.copy(u).invert();const f=[];for(const i of[-1,1])f.push({sign:i,level:1/0,tip:new K,support:[],reach:0,width:0});for(const i of n){i.frame=new Se().multiplyMatrices(c,i.matrix),i.normals=new ro().getNormalMatrix(i.frame);const d=i.o.geometry.attributes.position;for(let g=0;g<i.count;g++){ve.fromBufferAttribute(d,g).applyMatrix4(i.frame);for(const x of f){const b=Ho(ve,x);b<x.level&&(x.level=b,x.tip.copy(ve))}}}for(const i of f){i.where=-i.sign*p.x*.512,i.hi=-1/0,i.lo=1/0;const d=new K,g=new K,x=new K;let b=1/0;for(const v of n){const y=v.o.geometry.attributes.position;for(let w=0;w<v.count;w++){ve.fromBufferAttribute(y,w).applyMatrix4(v.frame);const q=ct(ve.x-i.where)+ct(ve.z)*.646-ct(ve.y)*.18;q<b&&(b=q,x.copy(ve))}}i.where=x.x;for(const v of n){const y=v.o.geometry.attributes.position;for(let w=0;w<v.count;w++){if(ve.fromBufferAttribute(y,w).applyMatrix4(v.frame),Ho(ve,i)-i.level<.0057){const k=ct(ve.z)+.245*ct(ve.x*rs+ve.y*ss);k>i.width&&(i.width=k)}ct(ve.x-x.x)>.00511||ct(ve.z-x.z)>.00671||(ve.y>i.hi&&(g.copy(ve),i.hi=ve.y),ve.y<i.lo&&(d.copy(ve),i.lo=ve.y))}}i.mid=Hr.addVectors(g,d).multiplyScalar(.5).clone(),i.thick=yn(.00181,i.hi-i.lo),i.reach=Wr(13.7,yn(4.2,p.x*801))}return{spans:n,body:u,flat:c,ends:f,h:p,count:a}}function Gr(e){const s=new Zo({color:16777215,roughness:.26,metalness:0,transparent:!0,opacity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,envMapIntensity:1.17});return s.name="酱汁 · 两端水线",s.customProgramCacheKey=()=>"brushed-tare-3",s.onBeforeCompile=o=>{o.uniforms.plunge=e,o.vertexShader=`attribute vec2 endGap;varying vec2 weir;varying vec3 surfacePoint;
`+o.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     weir=endGap;
     surfacePoint=position*1000.;
   `),o.fragmentShader=`uniform vec4 plunge;varying vec2 weir;varying vec3 surfacePoint;
`+o.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 front=mix(vec2(-42.),plunge.xy-weir.x,step(vec2(.1),plunge.xy));
     vec2 rear=mix(vec2(-42.),plunge.zw-weir.y,step(vec2(.1),plunge.zw));
     vec2 margin=max(front,rear);
     float capillary=.864*sin(dot(surfacePoint,vec3(.36,-.45,.49)))+
       .476*sin(dot(surfacePoint,vec3(-1.55,.076,.33)))+
       .22*sin(dot(surfacePoint,vec3(.69,1.9,-.95)));
     vec2 pool=margin+capillary;
     float amt=max(pool.x,pool.y);
     if(amt<-.83)discard;
     float border=smoothstep(-.8,1.,amt);
     float thick=smoothstep(.12,6.71,amt);
     float garlic=smoothstep(-.16,1.42,pool.x);
     float amber=smoothstep(-.16,1.02,pool.y);
     vec3 sweet=mix(vec3(.49,.175,.027),vec3(.972,.518,.079),.47+.28*capillary);
     sweet*=1.-.437*amber;
     vec3 citrus=mix(vec3(.084,.006,.002),vec3(.309,.042,.005),.43+.23*capillary);
     diffuseColor.rgb=mix(citrus,sweet,garlic);
     diffuseColor.a=border*(.49+.217*thick-.057*garlic+.036*capillary);
   `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=.196+garlic*.10+.041*capillary+.053*(1.-thick);
   `).replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float card=pow(max(0.,dot(R,normalize(vec3(-.31,.81,.39)))),17.);
      float rim=pow(max(0.,dot(R,normalize(vec3(.611,.64,-.54)))),31.);
      outgoingLight+=vec3(.998,.893,.732)*(.68*card+.912*rim+pow(max(R.z,0.),33.)*.44);
      #include <opaque_fragment>
   `)},s}const et=new K,bt=new K,qo=new K,Xr=new K,Or=new K,Wt=new K,qn=new K,$r=new K(0,1,0),lt=new js;function is(e){return e.userData.fx=!0,e.userData.tare=!0,e.userData.preserved=!0,e.raycast=()=>{},e.castShadow=!1,e.receiveShadow=!0,e}function Eo(e,s){return 1e3*(Ho(e,s)-s.level)}function Zr(e,s,o,t){const n=new As(1,0),r=n.attributes.position;for(let m=0;m<r.count;m++){const c=r.getX(m),h=r.getZ(m);r.setXYZ(m,c*(1+.24*h),r.getY(m)*.87+.13*c*c,h*(1+.16*c))}n.computeVertexNormals();const a=new Zo({roughness:.352}),l=is(new ao(n,a,Math.max(o.length,1)));e.add(l),l.name="挂汁 · 蒜末与柚皮",l.frustumCulled=!1;const u=[];for(const[m,c]of o){const h=m.x>0,p=s.ends[h?1:0],f=Eo(m,p),i=t()<.79,d=t(),g=i?d<.15?14915360:d<.56?16771999:15647597:15636290;lt.position.copy(m).addScaledVector(c,i?38e-5:25e-5),lt.quaternion.setFromUnitVectors($r,c),lt.rotateY(t()*6.283),lt.rotateZ((t()-.5)*.34);const x=(.58+t()*.97)*.001;lt.scale.set(x*(i?1.11:1.53),x*(i?.47:.33),x*(i?.69:.27)),lt.updateMatrix(),u.push([lt.matrix.clone(),new H(g),f,(h?2:0)+(i?0:1)])}return m=>{let c=0;for(const[h,p,f,i]of u)m[i]>.1&&m[i]>f+.27&&(l.setMatrixAt(c,h),l.setColorAt(c,p),c++);l.count=c,l.visible=c>0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)}}function Kr(e,s,o,t){const n=new At,r=new Float32Array(3*s.count),a=new Float32Array(r.length),l=new Float32Array(s.count*2),u=[],m=[],c=ce(o.seed+t*451);let h=0;const p=s.ends[0],f=s.ends[1];for(const q of s.spans){const k=q.o.geometry,{position:z,normal:C}=k.attributes;for(let F=0;F<q.count;F++){et.fromBufferAttribute(z,F).applyMatrix4(q.frame),bt.fromBufferAttribute(C,F).applyNormalMatrix(q.normals);const j=h+F;et.addScaledVector(bt,88e-6+57e-6*c()).toArray(r,j*3),bt.toArray(a,j*3),l[j*2]=Eo(et,p),l[j*2+1]=Eo(et,f)}const S=k.index?.array,D=Math.min(k.drawRange.start+k.drawRange.count,S?.length??z.count);for(let F=k.drawRange.start;F<D-2;F+=3){const j=h+(S?S[F]:F),A=h+(S?S[F+1]:F+1),R=h+(S?S[F+2]:F+2);if(Math.min(l[j*2],l[A*2],l[R*2],l[j*2+1],l[A*2+1],l[R*2+1])>15.18)continue;u.push(j,A,R),et.fromArray(r,j*3),bt.fromArray(r,A*3),qo.fromArray(r,R*3),Wt.crossVectors(Xr.subVectors(bt,et),Or.subVectors(qo,et));const N=Wt.length()*5e5;let B=Math.min(5,Math.floor(N*.033+c()));if(B)for(Wt.normalize();B--&&m.length<168;){const U=Math.sqrt(c()),L=c();qn.copy(et).multiplyScalar(1-U).addScaledVector(bt,U*(1-L)).addScaledVector(qo,U*L),m.push([qn.clone(),Wt.clone()])}}h+=q.count}n.setIndex(u),n.setAttribute("position",new ot(r,3)),n.setAttribute("normal",new ot(a,3)),n.setAttribute("endGap",new ot(l,2));const i={value:new he},d=Gr(i),g=is(new Nn(n,d));g.name="挂汁 · "+t,g.renderOrder=3;let b=s.spans[0].o;for(;b.parent&&b!==e&&b.userData.part!==t;)b=b.parent;g.matrix.copy(b.matrixWorld).invert().multiply(e.matrixWorld).multiply(s.body),g.matrixAutoUpdate=!1,b.add(g);const v=Zr(g,s,m,c);let y="";const w=q=>{const k=es(q,t),z=k.join("/");z!==y&&(y=z,g.visible=k.some(Boolean),i.value.fromArray(k),v(k))};return w(o),w}function Jr(e,s){if(!s.tare||s.empty)return e;e.updateWorldMatrix(!0,!0);for(const o of Object.keys(s.tare)){const t=+o;if(s.removed.includes(t))continue;const n=Er(e,t);n&&Kr(e,n,s,t)}return e}function lo(e,s,o,t,n,r,a,l,u=3,m=!1){const c=[],h=[],p=[],f=[],i=m&&a>=32?[]:null;function d(v,y,w,q,k){const z=c.length/3;i&&i.push([v,y,q]);for(let C=0;C<=y;C++)for(let S=0;S<=v;S++){const[D,F,j]=w(S/v,C/y),A=n(D,F,j);if(c.push(...A),r&&h.push(...r(D,F,j,k,A)),f.push(D,(F+1)*.5),S===v||C===y)continue;const R=z+C*(v+1)+S,N=R+1,B=R+v+1,U=B+1;q?p.push(R,B,N,N,B,U):p.push(R,N,B,N,U,B)}}for(const v of[-1,1])d(a,l,(y,w)=>[Z(o,t,y),w*2-1,v],v>0,v),d(a,u,(y,w)=>[Z(o,t,y),v,w*2-1],v<0,2*v),(!m||(v<0?o===0:t===1))&&d(l,u,(y,w)=>[v>0?t:o,y*2-1,w*2-1],v>0,3*v);const g=p.length,x=c.length/3;m&&d(l,u,(v,y)=>[o===0?t:o,v*2-1,y*2-1],o===0,o===0?3:-3);const b=Ge(c,p,f,r?h:null);return m&&Object.assign(b.userData,{count:g,vertices:x}),i&&(b.userData.motionGrid=i),Y(e,b,s)}function cs(e){const s=new Map,o=ne(),t=ne();for(const n of e){let l=function(c){const h=Math.round(1e3*r.getX(c))+","+Math.round(1e3*r.getY(c))+","+Math.round(1e3*r.getZ(c));s.has(h)||s.set(h,[]),s.get(h).push([a,c])};const{position:r,normal:a}=n.attributes,{vertices:u,motionGrid:m}=n.userData;if(m){let c=0;for(const[h,p]of m){if(c>=u)break;for(let f=0;f<=p;f++){if(!f||f===p)for(let i=0;i<=h;i++)l(c+i);else l(c),l(c+h);c+=h+1}}}else for(let c=0;c<u;c++)l(c);e.length>1&&n.setDrawRange(0,n.userData.count)}for(const n of s.values())if(n.length!==1){o.set(0,0,0);for(const[r,a]of n)o.add(t.fromBufferAttribute(r,a));o.normalize();for(const[r,a]of n)r.setXYZ(a,o.x,o.y,o.z)}}function Mo(e,s,o,t,n=26,r=5){const a=ee(n,r,(l,u)=>{const[m,c,h]=o(l),[p,f,i]=o(Math.max(0,l-.003)),[d,g,x]=o(Math.min(1,l+.003)),b=ne(d-p,g-f,x-i).normalize(),v=ne(-b.z,0,b.x).normalize(),y=ne().crossVectors(v,b).normalize(),w=typeof t=="function"?t(l):t;return ne(m,c,h).addScaledVector(v,w*P(u*I)).addScaledVector(y,w*M(u*I)).toArray()},!0);return Y(e,a,s)}function Ze(e,s,o){const{root:t,base:n}=st(s),r=G(n,0,o,0),a=[],l=[o,o,o,o];function u(){const m=[];r.traverse(f=>{f.geometry?.userData.vertices&&m.push(f.geometry)}),m.length&&(cs(m),t.userData.biteEffect=()=>{for(const f of m)f.setDrawRange(0,1/0)});const c=hr(r,e,l),h=+e.id,p=new pt().setFromObject(r,!0);if(!p.isEmpty()){const f=o-p.min.y*1e3,i=p.max.y*1e3-o,d=-p.min.z*1e3,g=p.max.z*1e3;l.splice(0,4,...h===76?[f,g,i,d]:[f,i,g,d])}return t.userData.update=(f,i=0)=>{if(+f.id!==h)return;const d=h===78&&f.face===2&&!f.grilling&&!f.held;r.rotation.x=d?0:on(f),r.position.y=l[d?0:f.face]??o,c(f);for(const g of a)g(f,i);if(h===74||h===76||h===77){const g=Math.abs(M(r.rotation.x))>.7?r.scale.z:r.scale.y;r.position.y=(l[f.face]??o)*g}},t.userData.setProgress=f=>t.userData.update({...e,progress:f}),t.userData.update(e),t}return{root:t,base:n,body:r,finish:u,updates:a,rest:l}}function eo(e,s,o,t=14,n=0,r=0,a=0){const l=qe(e,s,o,t,n,r,a);return l.rotation.z=-W/2,l}function We(e,s,o=18,t=5){const n=new jt(e.map(r=>ne(...r)));return new Qo(n,o,s,t,!1)}const fo=Ne(Rs(new URL(""+new URL("lingual-B7NPYoXh.webp",import.meta.url).href,import.meta.url).href,195,87,81));fo.name="牛舌 · 斜切肌束";fo.colorSpace=Yn;fo.flipY=!1;const Qr=`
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
`,{sin:Mn,cos:ko,abs:Dt,max:ls,min:ea}=Math,ta=e=>e*e;function J(e,s,o){const t=V((o-e)/(s-e));return t*t*(3-2*t)}function uo(e){return s=>{const o=s*(e.length-1),t=Math.min(e.length-2,Math.floor(o)),n=o-t,r=e[ls(t-1,0)],a=e[t],l=e[t+1],u=e[ea(t+2,e.length-1)],m=n*n*(3-2*n),c=.5*n*(1-n);return a.map((h,p)=>h+(l[p]-h)*m+c*((1-n)*(l[p]-r[p])-n*(u[p]-h)))}}const oa=`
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
`;function sn(e,s=!1){const o=!e&&!s,t=ae(16777215,{grain:o?.145:.287,wet:o?.334:.33,scale:1.147,dots:o?.029:.062,roasted:7418645,grate:s?.878:e?.948:1.17,pigment:.93,toast:.23,joint:o?Qr:oa,extra:{vertexColors:!0,map:o?fo:null}}),n=t.onBeforeCompile;return t.customProgramCacheKey=()=>"isle38-butcher-"+(s?"tontoro":e?"lamb":"tongue"),t.onBeforeCompile=r=>{n(r),r.vertexShader=`attribute vec4 joint; attribute vec3 seam; varying vec4 jointCoord; varying vec3 jointVein;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 jointCoord=joint; jointVein=seam;`),r.fragmentShader=`varying vec4 jointCoord; varying vec3 jointVein;
`+(s?`#define TONTORO
`:e?`#define RIB_EYE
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
    `)},t}function rn(e,s,o,t,n,r,a=!1){const l=[],u=[],m=new H(a?14255992:r?11352366:12407638),c=new H(16174762),h=new H;let p;const f=(b,v,y)=>(p=o(b,v,y),p.p),i=(b,v,y,w)=>{const q=Dt(w)===3&&Dt(.5-b)<1e-5;if(l.push(b,v,y,q?1:0),u.push(p.dent||0,p.fat||0,p.mark??.47),!r&&!a){const k=.952+.112*p.mark-.197*p.dent,z=.876+.192*Dt(y)**4+.312*p.fat;return[k,k*z,k*z*.956]}return h.copy(m).lerp(c,p.fat||0).multiplyScalar(.811+.338*(p.mark??.47)-.419*(p.dent||0)).toArray()},d=(a?[6,15,44]:r?[6,17,48]:[7,19,56])[n],g=(a?[6,12,32]:r?[7,19,53]:[8,23,61])[n],x=lo(e,s,t*.5,t*.5+.5,f,i,d,g,(a?[2,4,8]:[3,6,12])[n],!0);if(!a&&!r){const{position:b,uv:v}=x.geometry.attributes;for(let y=0;y<b.count;y++){const w=b.getX(y),q=b.getZ(y),k=b.getY(y);v.setXY(y,.5+(w-.412*k)/100,.5+(q+.81*k)/76)}}return x.geometry.setAttribute("seam",new le(u,3)),x.geometry.setAttribute("joint",new le(l,4)),x.name=a?"猪颈肉和脂边":r?"瘦肉眼":"牛舌肌束",x}function an(e,s){return s!==2||(e.userData.reviewCut=o=>qt(e,t=>!t.userData.fx,o,t=>t.geometry.attributes.joint?({joint:n},r)=>{n.buf[r*4+3]=1}:null)),e}function Bt(e,s,o){return(Mn(.362*s+.076*o+.013*e)+.751*ko(.139*s-.597*o-.217*e))*.436+.261*ko(.856*s+.449*o)+.156*Mn(.724*o-1.13*s)+.091*ko(1.786*s+.989*o)}function cn(e,s,o){return ls(J(.804,1,Dt(s)),J(.879,1,Dt(2*e-1)))*(1-.091*ta(o))}const{abs:Ae,sin:ke,cos:Be,max:kn,min:Et}=Math;function na(e){const s=uo([[-42,-1.9,3.2,3.67],[-39.6,-1.5,9.62,5.54],[-33,-.1,15.89,6.42],[-24,.1,21.1,7.01],[-10,.8,24.8,7.53],[1.4,1.5,26.37,8.32],[13.4,.34,26.23,8.08],[25,-.57,24.57,8.87],[35,-.94,18.41,8.24],[40.81,-1.82,10.7,7.4],[42.7,-2.96,3.6,5.16]]),o=e.seed%359*.017;return(t,n,r)=>{const[a,l,u,m]=s(t),c=cn(t,n,r),h=1-r*r,f=(1-J(.014,.135,Ae(t-.5)))*(.873*ke(5.167*n+1.32*r+.415)+.577*Be(11.2*n-3.716*r)+.436*ke(29.817*n+.965*r)+.188*ke(41.62*n+5.371*r)),i=J(1e-4,.184,Et(t,1-t)),d=a+f+i*n*(1.81*ke(5.32*t+o)+1.04*Be(n*3.43))+.64*c*h*(2*t-1),g=l+n*(u+.37*h*c)+.47*ke(d*.316+n*2.57)+.73*Be(d*.137+o*.73),x=Bt(o,d,g),b=Math.hypot((d-5+1.86*x)*.032,(g-2.7+.91*x+.126*d)*.045),v=Ae(b+.086*ke(g*.264+d*.051)+.037*Be(.371*d)-1),y=.253*(1-J(.001,.059,v))*J(.034,.78,ke(g*.132+.734)+.52*x)+.052*J(.69,.988,b)+.11*J(.887,.998,Ae(n))*(.51+.35*x),w=d+.347*g+.414*ke(.137*g)+.186*x,q=r>0?Et(Ae(w+12),Ae(.67*(d+15.7)-.704*g+.21*x)+.043):Et(Ae(w-4.84+.069*g),Ae(w-26.84-.142*g)+.095,Ae(w+19.52-.208*g)+.036),z=(r>0?1-J(7.8,19.6,Math.hypot(d+13.2,g+.37)):1-J(.389+.161*ke(.118*d),.938,Ae(n-.231*ke(d*.12))))*J(.274,.967,Ae(r)),C=(1-J(0,3.211+.45*x,q))**1.74*z,S=(1-J(0,1.78,q))**1.43*z,D=m-.817*c-.69*J(.896,1,Ae(n))+.136*x+.381*ke(.112*d+.243*g+o)+.14*Be(.095*d-.322*g),F=r*D+.162*x+.273*Be(d*.192-g*.086),j=Z(F,7.913+.14*(F-7.913),J(7.55,8.64,F)),A=.989*c*h;return{p:[d+.52*A*(2*t-1),j-.743*r*S,g+.38*A*n],dent:C,fat:y,mark:V(.592+.206*x-.254*c+.121*ke(g*.15+d*.057))}}}const fs=(e,s)=>-e*(e>0?1.991:2.53)*s;function us(e,s,o){return(2.03*J(.813,.998,1-e)*(1.07+.39*s)+1.113*J(.896,.99,e)+.634*J(.835,.99,Ae(s)))*J(.048,.977,-o)}function sa(e){const s=e.map(o=>{const t=o.geometry,{position:n,normal:r,seam:a,joint:l}=t.attributes,u=n.array.slice(),m=r.array.slice();for(let c=0;c<n.count;c++){const h=l.getZ(c),p=fs(h,a.getX(c))+us(l.getX(c),l.getY(c),h);n.setY(c,u[3*c+1]+p)}return t.computeVertexNormals(),{g:t,dry:u,n:m}});return cs(s.map(o=>o.g)),s.map(({g:o,dry:t,n})=>{const{position:r,normal:a,joint:l}=o.attributes,u=[];for(let c=0;c<r.count;c++){const h=3*c,p=r.array[h+1]-t[h+1],f=a.array;(p!==0||Ae(f[h]-n[h])+Ae(f[h+1]-n[h+1])+Ae(f[h+2]-n[h+2])>1e-5)&&u.push(h,p,l.getZ(c)>0?1:0,f[h]-n[h],f[h+1]-n[h+1],f[h+2]-n[h+2])}r.array.set(t),a.array.set(n);const m=new Float32Array(u);return(c,h)=>{for(let p=0;p<m.length;p+=6){const f=m[p],i=m[p+2]?h:c;r.array[f+1]=t[f+1]+m[p+1]*i;for(let d=0;d<3;d++)a.array[f+d]=n[f+d]+m[p+3+d]*i}a.needsUpdate=r.needsUpdate=!0}})}function ra(e){let s=0,o=0,t;return n=>{const r=n.heat,a=J(.091,1,r[0]),l=J(.091,1,r[1]);for(const u of e)u.userData.preserved=r[0]+r[1]>.145;if(!(s===a&&o===l)){s=a,o=l,t??(t=sa(e));for(const u of t)u(a,l)}}}function aa(e,s,o,t,n){const r=X(16777215,.403,0,{vertexColors:!0,side:se});let a=-1,l=0;const u=[],m=[];function c(i,d,g,x){const b=new H(g).multiplyScalar(x),v=new Float32Array(d.attributes.position.count*3);for(let y=0;y<v.length;y+=3)b.toArray(v,y);d.setAttribute("color",new ot(v,3)),i.push(d)}function h(i,d,g){let x=.5+(i-1.4)*.0085,b=d/23,v;for(let w=0;w<4;w++)x=V(x,s?.515:.088,s?.911:.485),b=V(b,-.8,.8),v=t(x,b,g),x+=(i-v.p[0])*.0077,b+=(d-v.p[2])*.036;const y=v.p[1]+fs(g,v.dent)+us(x,b,g);return[v.p[0],y*g,v.p[2]]}function p(i,d,g,x){let[b,v]=d.negi74?.[g]??Yo(g);Number.isFinite(b+v)||([b,v]=Yo(g));const y=ce(o.seed+7041+103*g),w=n===2?10:6;for(let q=0;q<w;q++){const k=q>=4,z=I*y(),C=(k?12.4:7.94)*Math.sqrt(y()),S=b+ke(z)*C;if((S>1.4?1:0)!==s)continue;let[D,F,j]=h(S,v+Be(z)*C,x);if(k){const E=new Hn(.134+.421*y()**1.83,0);E.setIndex(Array.from({length:E.attributes.position.count},(O,oe)=>oe)),E.scale(1,.72,1.3).rotateY(g*1.373).translate(D,x*(F+.053),j),c(i,E,q===8&&g%2?7884065:16708045,.81+.11*y());continue}for(let E=0;E<6&&m.some(O=>(O.x-D)**2+(O.z-j)**2<5.64);E++){const O=z+2.37*E+.33*g,oe=3.16+E*1.39;[D,F,j]=h(S+ke(O)*oe,v+Be(z)*C+Be(O)*oe,x)}const A=I*y(),R=1.16+.853*y(),N=q===1||q===3&&g%2,B=.48+.381*y(),U=.093+.361*y(),L=Z(N?2.18:3.91,N?4.63:5.99,y());let _=F+B*.78;for(let E=0;E<4;E++){const O=A+L*(E+.13)/3.3,oe=h(D+ke(O)*R,j+Be(O)*R,x)[1];_=kn(_,oe+.68*B-U*ke(O-1.23))}for(const E of m)(E.x-D)**2+(E.z-j)**2<7.1&&(_=kn(_,Et(F+2.317,E.h+.791*B+.29)));const T=n===2?12:7,$=ee(T,7,(E,O,oe)=>{const te=A+E*L,fe=oe===0||oe===T?0:1,we=Be(O*I)*B*fe,me=R*(1+.093*Be(2*te)+.076*ke(3*te+A))+ke(O*I)*(N?.612:.36)*fe;return[D+ke(te)*me,x*(_+we+U*ke(te-1.23)),j+Be(te)*me]},x>0);c(i,$,N?g%3?15723439:16444873:[7378220,11847219,7776562,10403129][(q+g)%4],.82+.18*y()),m.push({x:D,z:j,h:_})}}function f(){for(const{o:i}of u)i.removeFromParent(),i.geometry.dispose();u.length=m.length=0,l=0}return(i,d)=>{const g=i.step?St:V(Math.floor(i.progress*St+.874),0,St),x=i.face?-1:1;if(i.heat[0]<.92||i.heat[1]<.92||g===0){l&&f();return}const b=a!==i.face;if((b||l>g||i.step&&u.length>1)&&f(),a=i.face,g>l){const v=[];for(;l<g;l++)p(v,i,l,x);if(v.length){const y=xe(e,r,v);y.name="葱白、青葱与海盐",u.push({o:y,birth:i.step||b&&g>1?-1:d||null})}}for(const v of u){if(v.birth===-1||!d)continue;v.birth??(v.birth=d);const y=V((d-v.birth)*7.6);v.o.position.y=x*12*(1-y*y),y>=1&&(v.birth=-1)}}}function ia(e,s=2){const{body:o,finish:t,updates:n}=Ze(e,"厚切牛舌",8.38),r=[],a=sn(!1),l=na(e);for(let u=0;u<2;u++){const m=Le(o,e,u);if(!m)continue;const c=rn(m,a,l,u,s,!1);s>0&&r.push(c),s>0&&n.push(aa(m,u,e,l,s))}return r.length&&n.unshift(ra(r)),n.push(u=>{const m=V((u.heat[0]+u.heat[1])*.51);o.rotation.z=u.held?.164:0,o.scale.set(1-.07*m,1+.047*m,1-.08*m)}),an(t(),s)}const{sin:tt,cos:Ut,abs:ms,max:zo}=Math,ca=uo([[-48.57,1.61,5.27,2.93],[-46.54,3.17,12.97,3.617],[-40.846,3.89,18.39,4.145],[-32.485,2.872,20.12,4.282],[-24.71,.416,20.838,3.819],[-14.96,-1.37,19.53,3.76],[-6.87,-1.94,18.774,3.44],[3.196,-3.107,19.92,3.835],[12.39,-3.543,21.03,4.267],[21.19,-3.74,19.57,4.383],[31.74,-2.79,18.73,4.044],[39.372,.09,15.877,3.613],[45.58,.163,12.473,3.526],[48.61,-1.637,5.734,3.12]]),yt=(e,s)=>1-J(.17*s,s,ms(e));function la(e){const s=e%61*.237;return(o,t,n)=>{const[r,a,l,u]=ca(o),m=cn(o,t,n),c=J(.768,1,ms(t)),h=t*.441+s,p=r+1.984*t*Ut(10.27*o+h)+.17*tt(13.331*t+o)+m*(1-n*n)*(o<.5?-1.2:1.2);let f=a+t*l+.481*tt(p*.19+h)+.178*Ut(p*.568-.241*h)+.76*t*c*(1-n*n);const i=Bt(s,p,f);f+=.521*i*c+.179*i;const d=f-.288*p+1.83*tt(.147*p+s)+.492*n+.675*i,g=t+.078*tt(.19*p+h)+.064*i+.074*n,x=yt(d-6.117,2.266+1.37*tt(.095*p))*.926,b=yt(d-2.39*tt(.214*f)+6.619,1.73+.52*n)*.74,v=yt(.421*p+.764*f-.76*tt(.14*p)+.36*i+6.711,1.286)*J(.42,.95,o),y=V(zo(x,b,v,.968*J(.476,.837,g),.66*J(.685,.923,-g))+.047*i),w=p+f*.288+.249*i,q=zo(yt(w+24.62,1.4),yt(w-4.624,1.908),yt(w-17.693,1.622))*J(.272,.941,t),k=-2.618*(1-J(.021,.247,o))*J(-.294,.782,t)-1.677*J(.743,.96,o)*J(.012,.92,-t)+.31*c*tt(.271*p+.216*f),z=zo(1.073,u+.367*y-.946*m-.741*c+.312*i-.957*q),C=n*z+k+.181*i+.21*Ut(.327*f+.23*p),S=C>4.343?4.343+.115*(C-4.343):C;return{p:[p,S,f],dent:q,fat:y,mark:V(.537+.213*i+.263*y-.171*m+.121*Ut(.21*p+.221*f))}}}function fa(e,s=2){const{body:o,finish:t,updates:n}=Ze(e,"柚子胡椒猪颈肉",5.32),r=la(e.seed),a=sn(!1,!0),l=X(16777215,.472,0,{vertexColors:!0});for(let u=0;u<2;u++){const m=Le(o,e,u);if(!m||(rn(m,a,r,u,s,!1,!0),!s))continue;const c=ce(e.seed+217*u),h=ge(m,l,s===2?17:7,p=>{const f=.131+1.347*(c()-.51),i=u*.5+.039+.415*c(),[d,g,x]=r(i,f,-1).p,b=.351+.871*c();return[d,g+.079,x,b*.514,.201+.22*c(),b*(.751+.683*c()),c()*.386,c()*I,c()*.172,[13736488,10262567,15059017,6768163,9610300][p%5]]},5);h.name="柚皮与青椒"}return n.push(u=>{const m=V((u.heat[0]+u.heat[1])*.547);o.scale.set(1-.084*m,1+.097*m,1-.126*m),o.rotation.z=(u.held||0)*.083}),an(t(),s)}const{sin:ze,cos:Pe,abs:So,pow:ua,max:Gt}=Math;function ma(e){const s=uo([[-33.26,-3.93,1.72,2.56],[-29.2,-4.34,4.23,4.98],[-20.87,-5.41,6.48,6.53],[-9.58,-6.06,9.71,7.66],[1.23,-3.51,16.83,9.07],[16.61,-.38,23.73,10.68],[31.67,1.61,24.63,11.07],[43.08,3.12,21.86,10.99],[54.72,3.08,17.57,10.43],[61.71,.568,10.39,8.26],[64.14,-1.17,3.7,6.08]]),o=e%43;return(t,n,r)=>{const[a,l,u,m]=s(t),c=1-J(.219,.53,t),h=cn(t,n,r),p=1-r*r,f=a+n*(.981*ze(4.46*t+1.61*n)-3.47*J(.546,1,t))+(t>.5?1.17:-1.05)*p*h,i=u+.76*Pe(.37*f+.94*n)+.63*ze(f*.453+.067*o)+.32*Pe(1.27*f),d=l+n*(i+1.374*h*p)+.917*ze(f*.116+1.57*n),g=Bt(o,f,d),x=So(n+.465-.138*ze(.087*f)-.021*g),b=So(n-.713+.087*Pe(f*.14)-.013*g),v=.83*(1-J(0,.109,x))+.49*(1-J(0,.097,b)),y=1.123*h+.66*J(.737,1,So(n)),w=m-.381+g*.604+.723*ze(.263*f+.102*d)-v-y,q=m-.271+.361*g-y-.571*Pe(.112*f-.219*d),k=r*Z(q,w,(r+1)*.5)+.864*c+.24*ze(.21*f),z=Z(k,-10.631+.088*(k+10.631),J(10.18,11.1,-k)),C=V((1-J(0,.089,x))*.516+(1-J(.01,.142,b))*.69+J(.816,1,n)*.628+.35*c*J(.21,.8,-n)),S=.47+.157*Pe(.17*f-.094*d)+.278*g-.173*h;return{p:[f,z,d],fat:C,dent:.539*v,mark:V(S)}}}function ps(e,s){const o=e.attributes.normal,t=new K,n=new K;for(let r=0;r<s;r++){const a=r+o.count-s;t.fromBufferAttribute(o,r).add(n.fromBufferAttribute(o,a)).normalize(),o.setXYZ(r,t.x,t.y,t.z),o.setXYZ(a,t.x,t.y,t.z)}return e}function pa(e,s,o,t){const n=[8,23,62][t],r=[7,14,27][t],a=[],l=new H(16768169),u=new H(12281666),m=ee(n,r,(f,i)=>{const d=I*i,g=.392+.577*f,[x,b,v]=o(g,1,0).p,y=f===0||f===1?0:ua(ze(Math.PI*f),.424),w=1+.031*ze(17*f+s.seed%8)+.022*Pe(f*19+d)+.029*Pe(f*41+2*d),q=y*(8.43+1.481*ze(Math.PI*f)+.57*Pe(f*9.26)),k=y*(3.614+2.24*ze(Math.PI*f)+.778*Pe(f*12.49)),z=ze(d),C=Pe(d),S=V(.189+.16*ze(f*29+2*C)+.11*Bt(2,x,v)+.172*(1-C));return a.push(...l.clone().lerp(u,S).toArray()),[x+.66*C*y+f*.37,b+q*z*w,v-1.14-1.699*y*Gt(0,z)+k*C*(1.034-.046*z)*w]});ps(m,n+1),t===2&&(m.userData.motionGrid=[[n,r,!1]]),m.setAttribute("color",new le(a,3));const c=ae(16777215,{rough:.337,grain:.66,wet:.626,scale:.934,dots:.396,roasted:11757093,pigment:.84,grate:.61,extra:{vertexColors:!0}});c.customProgramCacheKey=()=>"isle38-roasted-rind";const h=c.onBeforeCompile;c.onBeforeCompile=f=>{h(f),f.fragmentShader=f.fragmentShader.replace("vec2 qUv=(qSkin.xz+qSkin.y*vec2(.64,.83))*.019*qTexture.z;","vec2 qUv=vec2(qSkin.x+.341*qSkin.z,qSkin.y+.37*qSkin.z)*.012899;").replace("#include <roughnessmap_fragment>",`
       float renderFat=smoothstep(.173,.843,qStrength);
       float glazeFat=smoothstep(.28,.715,.595*qFieldV.r+.218*qDetail.r+.174*qDetail.g);
       float toastFat=smoothstep(.481,.648,.73*qFieldV.r+.16*qDetail.r+.083*qDetail.g);
       vec3 yellow=mix(vec3(.267,.061,.012),vec3(.601,.253,.072),glazeFat);
       yellow=mix(yellow,vec3(.079,.013,.004),clamp(toastFat+.583*qShade,0.,1.));
       diffuseColor.rgb=mix(diffuseColor.rgb,yellow,renderFat*.969);
       #include <roughnessmap_fragment>
    `)};const p=Y(e,m,c);p.name="煎过的脂盖"}function da(e,s,o){const t=[12,27,62][s],n=[8,13,23][s],r=[],a=new H(15782306),l=new H(10106914),u=ee(t,n,(p,f,i)=>{const d=f*I,g=-66.4+98.8*p,x=J(.27,.488,p),b=i===0||i===t?0:1,v=1+.097*ze(.19*g-.72)+.61*x+.47*ze(p*Math.PI+1.27)*x,y=1-.03*ze(p*I+.468),w=-4.19+.01187*Gt(0,-g-30)**2-.183*Gt(0,g+30)-.00183*Gt(0,g+30)**2,[q,k]=[ze(d),Pe(d)],z=b*(3.03+.328*Pe(d*3+.7))*v,C=b*(3.43+.451*Pe(2*d+.17))*v,S=V(.88*x+.06*ze(g*.457)+.29*(1-b));return r.push(...a.clone().lerp(l,S).multiplyScalar(.963+.081*Pe(d*4+g*.16)).toArray()),[g+(.911-.74*x)*k*z*.163,-.733+1.04*x+q*C*y,w+k*z]}),m=u.attributes.position;for(let p=0;p<=n;p++){const f=p*(t+1);m.setX(f+1,-66.18+.092*Pe(I*p/n))}u.computeVertexNormals(),ps(u,t+1),s===2&&(u.userData.motionGrid=[[t,n,!1]]),u.setAttribute("color",new le(r,3));const c=ae(16777215,{grain:.446,wet:.178,scale:1.02,rough:.57,roasted:9523746,pigment:.423,grate:.383,extra:{vertexColors:!0}}),h=c.onBeforeCompile;c.customProgramCacheKey=()=>"isle38-rib-bone",c.onBeforeCompile=p=>{h(p),p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},Y(e,u,c).name="弧形肋骨"}function ha(e,s,o,t,n){const r=[],a=ce(t+o*307),l=new H,u=new H(6844456),m=new H(3552537),c=(i,d,g,x,b)=>{const v=[],y=ee(n===2?12:7,n===2?7:5,(w,q)=>{const k=I*q,z=w===0||w===1?0:ze(w*Math.PI)**.487,C=s(i+g*w,d+x*w,1).p,S=b*z*Pe(k);return l.copy(m).lerp(u,.45+.43*ze(k)),v.push(...l.toArray()),[C[0]+S*x*2.76,C[1]+.268+b*.316*ze(k)*z+.478*w*w,C[2]-S*g*10.58]});y.setAttribute("color",new le(v,3)),r.push(y)},h=o?.574:.342,p=o?-.173:.33;c(h,p,.106,-.058,.281);for(let i=0;i<(o?6:4);i++){const d=i*.016;c(h+d,p-d*.61,.055+.032*a(),(i%2?-1:1)*(.124+.129*a()),.587+.17*a())}const f=ae(16777215,{grain:.14,rough:.398,wet:.193,roasted:4537362,grate:.16,pigment:.536,extra:{vertexColors:!0}});xe(e,f,r).name="迷迭香嫩梢"}function ds(e,s){const o=G(e,-47,0,0),t=X(16774105,.66,0,{side:se});eo(o,t,[[-19,5.58],[-18.5,6.15],[10.7,6.22],[11.2,5.9]],s?20:10);for(const n of[-13,-11])eo(o,Q(9665368,.4,.16),[[-.41,6.31],[.41,6.31]],14,n);return o.userData.handle="peel",o}function ga(e,s=2){const{body:o,updates:t,finish:n}=Ze(e,"迷迭香羊排",11.1);if(!e.parentUid&&(da(o,s),e.step===0)){const u=ds(o,s);t.push(m=>{const c=m.progress||0;u.position.set(-47-42*c,-.733+2.12*c,1.25+26.838*c),u.rotation.y=.459+.164*c,u.rotation.z=-.122*c})}const r=ma(e.seed),a=sn(!0);for(let u=0;u<2;u++){const m=Le(o,e,u);m&&(rn(m,a,r,u,s,!0),s&&ha(m,r,u,e.seed,s))}const l=Le(o,e,2);return l&&pa(l,e,r,s),an(n(),s)}function va(e,s,o,t,n,r){const a=ce(s.seed+o*179),l=[12.53,13.2,12.56,12.47][o],u=a()*W,m=(f,i)=>Math.sign(f)*Math.pow(Math.abs(f),i),c=ee([8,14,28][r],[5,9,17][r],(f,i)=>{const d=f*I,g=(i-.5)*W,x=1+.041*M(4*d+u)+.055*M(6*d-4*g)+.027*P(11*d+5*g)+.024*M(14*d-9*g),b=l*m(P(g)*M(d),.49)*x,v=(12.2+2.7*xa(o))*m(P(g)*P(d),.61)*x,y=(12.9+1.7*P(u))*m(M(g),.53)*x;return[b+.08*v,y,v+.11*b]});Y(e,c,t);const h=[],p=r===2?6:r?4:2;for(let f=0;f<p;f++){const i=-l*.65+l*1.35*(f+.36*(a()-.5))/(p-1),d=[];for(let g=0;g<=9;g++){const x=-.86+2.91*g/9+.31*a();d.push([i+.92*M(x*4+u),12.16*P(x)+.63*P(i*.64),12.03*M(x)])}h.push(We(d,1.95+a()*.67,r?12:6,r?6:4))}if(xe(e,n,h),r){const f=X(16768155,.53);ge(e,f,r===2?13:5,()=>{const i=(a()-.5)*17,d=(a()-.5)*14;return[i,13.35+.46*P(i*.64)-d*d*.023,d,.47,.3,1.13,0,a()*W]},6)}}function xa(e){return[.36,.01,.33,.11][e]}function ba(e,s=2){const{body:o,finish:t,updates:n}=Ze(e,"味噌鸡腿串",14.5),r=ae(13334875,{rough:.32,grain:.58,wet:.65,roasted:11489312,grate:1.11,dots:.41}),a=ae(15117171,{rough:.34,grain:.65,wet:.8,roasted:10836772,grate:.97,dots:.56}),l=ae(14870185,{rough:.46,wet:.38,grain:.31,roasted:11904072,pigment:.71});if(!e.parentUid){const u=ae(14265965,{grain:.44,wet:.06,roasted:9593406,grate:.69,pigment:.52});eo(o,u,[[-84,.1],[-73,1.53],[71,1.78],[83,1.71],[84,.35]],12),ye(o,Q(14266225,.5),21,2.88,5.1,73,0,0,1.16);for(let m=0;m<2;m++)ye(o,Q(10577972,.5),.64,3,4.9,76+m*2,0,0,.3)}for(let u=0;u<4;u++){const m=Le(o,e,u,[-59.5,-21.2,5.9,44.4][u],0,0);if(!m)continue;const c=G(m);if(c.rotation.x=[.08,-.28,.29,-.1][u],c.rotation.z=.075*P(e.seed+u),va(c,e,u,r,a,s),(u===0||u===2)&&(eo(m,l,[[-6,0],[-6,7.7],[-5.3,8.14],[2.3,8.68],[6,8.21],[6,0]],18,19.12),s>0)){const h=[];for(let p=0;p<4;p++){const f=p*W*.5+.17;h.push(We([[13.64,7.98*P(f),7.98*M(f)],[19,8.59*P(f),8.59*M(f)],[24.8,8.06*P(f),8.06*M(f)]],.26,6,4))}xe(m,ae(9350978,{roasted:7754517}),h)}}return n.push(u=>{const m=V(u.heat.reduce((c,h)=>c+h,0)*.25);o.scale.set(1,1-.048*m,1-.077*m),o.position.y=14.54-.76*m}),t()}const Co=new Map;function ie(e="wall",s=!1){const o=e+(s?"B":"F"),t=e==="through";if(!t&&Co.has(o))return Co.get(o);const n={wall:[.023,.613,.571,.096],cold:[.023,.591,.57,.099],back:[.027,.336,.162,.135],through:[.026,.327,.16,.129],rim:[.192,.574,.609,.113],heavy:[.137,.528,.496,.118],dew:[.35,.69,.56,.069],bubble:[.42,.71,.65,.095],film:[.05,.38,.2,.15],cut:[.18,.61,.49,.076],fluted:[.18,.52,.34,.104]}[e],[r,a,l,u]=n,m=X(15267576,u,.07,{side:s?_s:e==="rim"||e==="heavy"?se:tn,transparent:!0,opacity:r,envMapIntensity:1.3});if(t&&(m.userData.lens={behind:{value:null},region:{value:new he},uWaterLine:{value:new he}}),m.customProgramCacheKey=()=>"isle38-crystal-7-"+o,m.onBeforeCompile=c=>{t&&(Object.assign(c.uniforms,m.userData.lens),c.vertexShader=`uniform vec4 uWaterLine; varying vec2 vWindow;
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
      ${t?`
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
    `.replace("RIM",a.toFixed(3)).replace("SHINE",l.toFixed(3)))},e==="cold"){const c=m.onBeforeCompile;m.onBeforeCompile=h=>{c(h),h.vertexShader=`varying vec3 vBottle;
`+h.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vBottle=position;
      `),h.fragmentShader=`varying vec3 vBottle;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}}return(e==="cut"||e==="fluted")&&(m.onBeforeCompile=c=>{c.vertexShader=`varying vec2 vFlute;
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
      `),e==="fluted"&&(c.fragmentShader=`#define CRYSTAL_FLUTED
`+c.fragmentShader)}),(e==="bubble"||e==="dew")&&(m.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float ring=pow(1.-incidence,.69);
        float glint=pow(max(0.,dot(normalize(vec3(-.52,.62,.57)),normal)),3.2);
        float low=pow(max(0.,dot(normal,normalize(vec3(.35,-.74,.57)))),6.);
        vec3 scatter=mix(vec3(.83,.818,.721),vec3(.009,.018,.024),clamp(ring*1.39,0.,1.));
        outgoingLight=scatter+glint*1.419+outgoingLight*.061+vec3(1.,.934,.829)*low*.898;
        diffuseColor.a=clamp(.041+.422*ring+glint*.766+.357*low,.065,.881);
        #include <opaque_fragment>
      `)}),t||Co.set(o,Ne(m)),m}function hs(e,s){const[o,t,n]=ue[s].spout,r=ue[s].rim*1e3;return io(e,(a,l,u)=>{const m=V((l-r+17)/17),c=Math.atan2(u,-a),h=m*m*Math.exp(-c*c*4.8);return[a+(o+ue[s].radius*1e3)*h,l+h*(t-r),u+h*n]})}function mo(e,s,o,t,n,r){const a=_e(o,t);if(r&&r(a),n>0){const p=n===2&&[97,98,99,103,105,106].includes(s),f=Y(e,a,ie(p?"through":"back",!0),0,0,0,1);p&&(f.name="杯壁内侧")}const l=Y(e,a,ie(),0,0,0,10),u=ue[s],m=u.radius*1e3,c=u.rim*1e3,h=_e([[c-1.5,m+1.84],[c-.24,m+1.83],[c+.4,m+1.6],[c+.68,m+.96],[c+.5,m+.26],[c,m],[c-1.48,m]],t);if(r&&r(h),Y(e,h,ie("rim"),0,0,0,11),n>0){const p=_e([[c-1.27,m],[c-.77,m]],t);r&&r(p),Y(e,p,X(3693139,.19,.39,{transparent:!0,opacity:.56,side:se}),0,0,0,12)}return l}let Do;function It(e,s,o,t,n,r,a=125){if(!o)return null;const l=ce(7961+s.seed);return Do||(Do=Ne(new Wn(1,6,3,0,I,0,W*.59).rotateX(W*.5))),ge(e,ie("dew"),o===2?a:Math.round(a*.25),()=>{const u=l()*I,m=Z(n,r,l()),c=t(m)+.14,h=.19+l()**3*1.13;return[c*M(u),m,c*P(u),h*.91,h*(.94+l()*.46+.27*(h>1.19)),h*.64,0,u]},6,13,Do)}function Fo(e,s,o){const t=[18,36,72][o],n=+s.id,r=ue[n].profile,a=mo(e,n,r.map(([f,i])=>[f,i+1.88]),t,o),l=r[0][0],u=r[0][1],m=_e([[1.29,.001],[1.25,u-8],[.11,u-5],[.08,u-.54],[.83,u+.86],[2.05,u+1.52],[l,u+1.88],[l+.8,u],[l,.01]],t);if(Y(e,m,ie("heavy"),0,0,0,2),o>0){re(e,ie("rim"),u+.2,.64,1.2,t,0,0,2),re(e,ie("rim"),u+.3,.68,l,t,0,0,2);const f=o===2?16:12,i=[],d=n===98?49:n===103?31:24;for(let g=0;g<f;g++){const x=g*I/f;i.push(ee(8,7,(b,v)=>{const y=Math.round(v*7),w=[.65,.93,1,.98,.93,.86,.62,.03][y],q=[1.26,4.62,l,d*.53,d*.82,d*.93,d,d+2.7][y],k=x+(b-.5)*I*.925/f*w,z=[0,.81,.92,.77,.69,.75,.92,.83,0][Math.round(b*8)],S=(q<l?Z(u+1.27,u+1.91,q/l):be(s,q)+1.94)+w*z*(1.29+.2*M(v*W));return[S*M(k),q,S*P(k)]}))}xe(e,ie(n===98?"fluted":"cut"),i,11)}const c=It(e,s,o,f=>be(s,f)+1.88,14,ue[n].rim*1e3-6,n===98?172:296),h=n===98&&e.getObjectByName("杯壁内侧")?.material?.userData?.lens?.uWaterLine.value,p=o===2&&n===98?ie("cold"):null;return f=>{const i=f.ml>0||f.ice>0||f.sipCount>0;c&&(c.visible=i),h&&h.set(M(f.tilt),P(f.tilt),f.ml?Ye(f)*1e3:0,f.ml>0?1:0),p&&(a.material=i?p:ie())}}function ya(e,s,o){const t=ue[s.id],[n,r,a]=t.spout,l=t.radius*1e3,u=t.rim*1e3,m=Vr(!0),c=o?18:8,h=8,p=Y(e,ee(c,h,()=>[0,0,0]),m,0,0,0,7.88);p.name="壶口回流",p.frustumCulled=!1,p.raycast=()=>{};const f=Array.from({length:4},()=>new K),i=new Ls(...f),d=new K,g=new K;return(x,b=0)=>{if(p.visible=x.ml>.005&&x.tilt>.35,!p.visible)return;const v=$n(x);if(p.visible=v.rate>.1,!p.visible)return;const y=M(x.tilt),w=P(x.tilt),q=Math.max(.001,Math.hypot(v.vx,v.vy)),k=(w*v.vx+y*v.vy)/q,z=(w*v.vy-y*v.vx)/q,C=Ye(x)*1e3,S=Pr(v)*1e3,D=u-18,F=V((C-D*w)/y-.91*S,-l+2.1,-.42*l);f[0].set(F,D,0),f[1].set(-l+.27*S,u-1.72,.11),f[2].set(n-9.4*k,r-9.4*z,a),f[3].set(n+k*.95,r+z*.95,a);const j=p.geometry.attributes.position;for(let A=0;A<=c;A++){const R=A/c;i.getPoint(R,d),i.getTangent(R,g);const N=S*(.97+.043*M(b*24.1+7.31*R));for(let B=0;B<=h;B++){const U=B*I/h,L=N*P(U)*Z(.68,1,R*R),_=N*M(U)*Z(1.31,1,R);j.setXYZ(B*(c+1)+A,d.x-g.y*L,d.y+g.x*L,d.z+_)}}j.needsUpdate=!0,p.geometry.computeVertexNormals(),m.userData.setFlow({...v,x:n*.001,y:r*.001,z:a*.001},b,1)}}function zn(e,s,o){const t=+s.id,n=[18,36,72][o],r=ue[t].profile;mo(e,t,r.map(([d,g])=>[d,g+1.88]),n,o,d=>hs(d,t));const a=r[0][1],l=r[0][0];qe(e,ie("heavy"),[[1.2,.02],[1.2,a-8],[.24,a-5],[.12,a-.71],[.8,a+.88],[2.6,a+1.39],[l,a+1.88],[l+.86,a],[l,.01]],n,0,0,0,2),o&&re(e,ie("rim"),a-.47,.87,.88,n,0,0,2);const u=t===97?[[28,98,0],[41,105,0],[56,105,0],[63.4,94,0],[62,78,0],[55,63,0],[39.8,51.3,0]]:[[28,98,0],[56,108,0],[67.9,94,0],[65,71,0],[56,55,0],[41,41,0]];if(Ve(e,ie("heavy"),u,4.61,o?36:14,o===2?14:8,!1,10),o){Ve(e,ie("back"),u.map(([d,g,x])=>[d+.6,g,x]),2.86,24,8,!1,9);for(const[d,g,x]of[u[0],u.at(-1)])Ue(e,ie("heavy"),d,g,x,4.6,6.7,6.42,10,9)}const[m,c,h]=ue[t].spout,p=ya(e,s,o),f=G(e,m-.44,c+.28,h);let i;if(o&&(i=X(16752917,.19,.03,{transparent:!0,opacity:.62}),Ve(f,i,[[.34,-1.59,-2.8],[.16,-.77,-.7],[.78,-.16,2.14],[2.86,.17,2.78]],.53,12,5,!1,12),Ue(f,i,.27,-1.42,-.22,1.14,1.17,1.23,9,12)),t===106){qe(e,Q(11103550,.51),[[79,31],[79.5,35],[82,36],[101,34],[104,33],[104,27]],n),re(e,Q(7225638,.62),35.2,.82,85,n),re(e,Q(7225638,.62),33.5,.86,100,n);for(let d=0;d<5;d++){const g=20+d*9;Y(e,_e([[g,be(s,g)+2],[g+.76,be(s,g+.76)+2]],9,-.14,.28),Q(15195580,.32))}}return(d,g)=>{i&&(f.visible=d.lipWet>.006,f.visible&&(i.color.set(dt(d)),i.opacity=.78*d.lipWet,f.scale.set(1,.77+.49*d.lipWet,.55+.46*d.lipWet))),p(d,g)}}function ln(e,s,o){const t=ue[s.id].profile,n=[16,36,64][o];mo(e,+s.id,t.map(([l,u])=>[l,u+1.88]),n,o);const[r,a]=t[0];qe(e,ie("heavy"),[[.32,.01],[.15,a],[1.57,a+1.5],[r,a+1.85],[r,.01]],n,0,0,0,2)}function wa(e,s,o){const t=ce(s.seed+817),n=16+s.seed%3,r=[n*2,n*5,n*9][o],a=[6,15,33][o],l=G(e,0,-.72,0);l.name="扇贝 · 放射肋";function u(b,v,y){const w=(b-.5)*2,q=w*1.339+.014*M(7*b),k=P(I*n*b+.2*M(24*b)),z=70.2*(1-.51*Math.abs(w)**2.03)+1.08*k+.4*P(11*w),C=3.34+v*z,S=M(q)*(C+3.5),D=C*P(q)-33.5,F=V(Math.hypot(S*.0219,D*.025),0,1.3),A=(.45+.55*v)*(1.12*k+.22*P(I*n*2*b)+.13*M(17*b)),R=o>0?.12*M(v*61+b*4):0,N=3.15+9.8*F*F+A+R+(y<0?-1.72:0);return[S,N,D]}const m=ae(16777215,{rough:.295,grain:.36,wet:.32,scale:1.6,dots:.15,extra:{vertexColors:!0,side:se}}),c=new H(16771023),h=new H(14719861),p=new H(13271146),f=new H(11227936);function i(b,v,y){const w=.5+.5*P(I*n*b+.2*M(24*b)),q=V((v-.77)*4.27),k=V(.47+.22*P(b*91)+.26*M(I*n*b)+.08*M(33*v)),z=(y>0?c:h).clone();y>0?z.lerp(f,q*(.19+.69*k)):z.lerp(p,.19+.35*k);const C=(.42+.49*w+.144*t()+.072*M(55*v))*(.66+.34*V(v*1.48));return z.multiplyScalar(C).toArray()}const d=[];for(const b of[-1,1]){const v=[],y=ee(r,a,(w,q)=>(v.push(...i(w,q,b)),u(w,q,b)),b>0);y.setAttribute("color",new le(v,3)),d.push(y)}for(const b of[0,1,2,3]){const v=[],y=ee(b<2?r:a,1,(w,q)=>{const k=b===2?0:b===3?1:w,z=b<2?b:w;return v.push(...i(k,z,1)),u(k,z,q>.5?1:-1)},b%2===0);y.setAttribute("color",new le(v,3)),d.push(y)}xe(l,m,d);const g=X(15912877,.37,0,{side:se}),x=[];for(const b of[-1,1])x.push(ee(8,6,(v,y)=>{const w=b*(v*17.5+1.8),q=-35.7+y*(13-v*3)+.73*M(v*2.7);return[w,9.2+v*1.89+(1-y)*3.05+.26*M(v*23),q]},b>0));if(xe(l,g,x),ye(l,Q(14462600,.43),15,5.9,9.5,0,10.52,-30.42,2.1),o>0){const b=[];for(let y=0;y<=r;y++)b.push(u(y/r,1,-1));Ve(l,Q(16767923,.34),b,.43,r,5);const v=X(10704935,.41);ge(l,v,o===2?46:16,()=>{const y=t(),w=.72+t()*.23,[q,k,z]=u(y,w,1);return[q,k+.11,z,.19+t()*.52,.19,.35+t()*.48,0,(y-.5)*2.5]},5)}}function qa(e,s,o){const t=Le(e,s,0,-3,6.88,3.21);if(!t)return()=>{};const n=ce(s.seed+215),r=[14,42,96][o],a=19.41,l=[[0,0],[.18,12.8],[.72,14.7],[1.95,15.92],[4.64,16.5],[9.65,16.97],[14.25,16.53],[16.64,16.15],[18.15,15.28],[18.8,14.26],[19.3,12.79],[19.68,8.45],[19.86,4.4],[20.1,0]],u=[],m=ee(r,l.length-1,(y,w,q,k)=>{const[z,C]=l[k],S=y*I,D=.45*M(3*S)+.38*M(7*S+w)+.22*M(14*S-w)+.26*M(31*S+w*.7),F=C*(1+.084*M(S)+D*.056),j=new H(16772314).multiplyScalar(.77+.14*(z/a)+.074*M(29*S+w)+.06*n());return u.push(...j.toArray()),[F*M(S),z+.12*M(6*S)*C/16,F*P(S)*.91]});m.setAttribute("color",new le(u,3));const c=ae(16777215,{rough:.25,grain:.45,wet:.54,scale:1,dots:.15,extra:{vertexColors:!0,side:se}});Y(t,m,c);const h=ae(16770752,{rough:.24,grain:.65,wet:1.16,scale:1,dots:.63,extra:{side:se,vertexColors:!0}}),p=[],f=ee(r,[3,5,12][o],(y,w)=>{const q=I*y,k=(13.18+.52*M(5*q)+.32*P(17*q))*w,z=new H(16773072);return z.lerp(new H(10637587),V(.81*w**2+.14*M(11*q+w*2)+n()*.42)),p.push(...z.toArray()),[k*M(q),20.28-.94*w*w+.1*M(13*q)*w,k*P(q)*.91]},!0);f.setAttribute("color",new le(p,3));const i=Y(t,f,h);if(o>0){const y=[];for(let w=0;w<(o===2?36:18);w++){const q=w/(o===2?36:18)*I,k=[];for(let z=3;z<9;z++){const[C,S]=l[z],D=z/(l.length-1),F=.45*M(3*q)+.38*M(7*q+D)+.22*M(14*q-D)+.26*M(31*q+D*.7),j=S*(1+.084*M(q)+F*.056);k.push(ne(j*M(q),C,j*P(q)*.91))}y.push(new Qo(new jt(k),6,.14,4,!1))}xe(t,X(15056792,.28),y)}const d=ye(t,ae(16767862,{rough:.25,grain:.17,wet:.36}),13.14,10.47,12.83,2.08,25.47,.31,1.25);d.rotation.y=.26;const g=Ue(t,ae(14383379,{rough:.17,wet:1.25,scale:17,grain:.73,extra:{transparent:!0,opacity:.63}}),.35,20.11,.04,12,.87,10,16,4),x=G(t,-5.2,20.74,-.83);if(ge(x,X(16777215,.33,0,{vertexColors:!0}),o?17:6,y=>{const w=n()*I,q=n()*4;return[M(w)*q,n()*2.75,P(w)*q,1.14,.71,.58,n(),n()*W,n()-.5,[4945702,6521912,2444050,10201660][y%4]]},5),o===2){const y=[];for(let w=0;w<5;w++)y.push(new Jo(n()*.47+1.1,.4,4,9).rotateX(W*.38+n()*.6).translate((n()-.5)*4,.84+n()*1.56,(n()-.5)*5));xe(x,Q(6591274,.34),y)}const b=new H(16774633),v=new H(16370059);return y=>{const w=y.heat[0],q=V(w*2.17),k=V((w-.29)*1.45);c.color.copy(b).lerp(v,k*.74),h.color.set(16777215).lerp(v,k*.63),i.visible=w>.36,d.visible=q<.99,d.scale.set(1-.34*q,1-q,1-.26*q),d.position.y=20.24+5.23*(1-q),g.visible=q>.14,g.scale.set(8+q*4,.35+.59*q,6+4*q),x.position.set(-6.4*(1-q)-2.1,20.61+.76*q,0),t.scale.set(1-.063*k,1-.045*k,1-.063*k)}}function Ma(e,s,o){const t=Le(e,s,1);if(!t)return()=>{};const n=ae(16366195,{rough:.27,grain:.58,wet:.72,scale:1.38,dots:.35,extra:{side:se}}),r=[16,43,86][o],a=ee(r,8,(m,c)=>{const h=(-.68+m*1.64)*W,p=I*c,f=20.25+3.11*P(p)+M(h*3)+1.04*P(h*17);return[f*M(h)-2,8.86+M(p)*2.66+1.05*M(h*14),f*P(h)+2.93]});Y(t,a,n);const l=Ue(t,ae(14382127,{rough:.23,grain:.39,wet:1.1,scale:16}),14.6,9.74,11.04,6.32,4.78,12.83,o?18:8);l.rotation.y=.58;const u=new H(14844468);return m=>n.color.set(16366195).lerp(u,V(m.heat[0]))}function ka(e,s,o){const t=ce(s.seed+83),n=G(e,0,0,2.6),r=ae(14320917,{rough:.16,metal:.07,grain:.74,wet:1.25,scale:1,dots:.55,extra:{transparent:!0,opacity:.79,side:se}}),a=[16,28,54][o];Y(n,ee(a,6,(m,c)=>{const h=m*I,p=c*(28.2+M(h*12)*.87);return[M(h)*p,.3*c**5+.06*P(h*7)*c,P(h)*p*.93]},!0),r,0,0,0,3);const l=G(n);ge(l,X(16777215,.32,0,{vertexColors:!0}),[8,26,56][o],m=>{const c=t()*I,h=14+t()*12;return[M(c)*h,t()*1.22,P(c)*h*.93,.77+t()*1.16,.8+t()*.5,.63+t()*.65,t(),t()*W,t(),[16042616,16769451,15116113,13734978,7245097][m%5]]},5);const u=[];if(o>0)for(let m=0;m<(o===2?3:1);m++){const c=ge(n,ie("dew"),o===2?24:16,()=>{const h=t()*I,p=17.1+t()*9.56,f=.34+t()**2*1.45;return[M(h)*p,.12,P(h)*p*.93,f,f*.69,f]},6,5);u.push(c)}return(m,c)=>{const h=V(m.heat[0]*2.28),p=V(m.temp*1.1+.23*h);n.scale.set(.69+.31*h,1,.69+.31*h),n.position.y=5.58+1.51*h,r.opacity=.49+.33*h;for(let d=0;d<u.length;d++)u[d].visible=h>.2&&p>.05,u[d].scale.y=.14+p*(.76+.69*M(c*(6+d)+3.1*d));const f=m.step?1:m.progress,i=m.removed?.length===2;l.position.y=.1+.29*h+(1-f)*16,l.visible=f>.02,l.scale.setScalar((.54+.46*f)*(i?.55:1)),n.scale.multiplyScalar(i?.57:1)}}function za(e,s=2){const{root:o,base:t}=st("蒜香黄油扇贝");e.parentUid||wa(t,e,s);const n=G(t,0,e.parentUid?-6.73:0,0),r=[qa(n,e,s),Ma(n,e,s)];return e.parentUid||r.push(ka(t,e,s)),o.userData.update=(a,l=0)=>{if(+a.id==75)for(const u of r)u(a,l)},o.userData.setProgress=a=>o.userData.update({...e,progress:a}),o.userData.update(e),o}function po(e,s,o,t){const n=ae(16777215,{grain:.074,wet:.114,scale:1.241,dots:0,roasted:8995353,toast:.164,extra:{vertexColors:!0},...s,joint:`
    qCut=recipePoint.w;
    float ready=smoothstep(.093,.973,qStrength);
    float excess=smoothstep(1.29,2.32,qStrength);
    float fleck=(qFieldV.r-.516)*.431+(qDetail.g-.49)*.318+(qFieldV.b-.5)*.103;
    float relief=0.,smoothOil=0.,sheenWidth=.439;
    { ${o} }
    diffuseColor.rgb=max(diffuseColor.rgb,vec3(.00058));
   `}),r=n.onBeforeCompile;return n.customProgramCacheKey=()=>"isle38-grill-"+e,n.onBeforeCompile=a=>{r(a),a.uniforms.glazeLevel=t||{value:0},a.vertexShader=`attribute vec4 recipe; varying vec4 recipePoint;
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
    `)},n}function Vt(e,s){if(s.length!==4*e.attributes.position.count)throw Error("recipe coordinate count");return e.setAttribute("recipe",new le(s,4)),e}function fn(e,s,o=t=>!t.userData.fx){return s!==2||(e.userData.reviewCut=t=>qt(e,o,t,n=>n.geometry.hasAttribute("recipe")?({recipe:r},a)=>{r.buf[4*a+3]=1}:null)),e}const Sa=`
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
`,Ca=`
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
`,gs={side:se,vertexColors:!0},Da=e=>po("tiger-tail",{grain:.121,wet:.257,grate:.094,extra:gs},Sa,e),Fa=()=>po("tiger-shell",{grain:.139,wet:.241,grate:.842,extra:gs},Ca);function Go(e,s){const o=e.attributes.uv,t=new Float32Array(4*o.count);for(let n=0;n<o.count;n++){const r=o.getX(n),a=o.getY(n);t.set([r,s===1?a:s===0?.38*(1-Math.cos(a*6.283185)):.42,s,0],n*4)}return Vt(e,t)}function Pa(e,s,o,t,n,r){const a=G(e,-45,0,-10.67);a.name="虾头 · 额剑与触须";const l=ce(s.seed+81);function u(p){return Math.max(.077,1-(p*2-1)**2)**.31*(12.9+2.41*p)+1.9*p**7}function m(p,f){const i=Math.exp(-22*Math.sin(f)**2)*Math.max(0,P(f)),d=u(p)*(.978+.012*M(5*f+p)+.028*M(3*f-3.46*p)-.045*Math.exp(-((p-.806)**2)/.00157)+.058*i),g=1.63*M(6.31*f+1.48)*Math.pow(p,6);return[-19+40*p+2.42*P(f)+g,d*P(f)-.4+1.19*i*(1-p),M(f)*d*.86]}const c=[],h=ee([8,14,27][o],[10,20,37][o],(p,f)=>{const i=f*I,d=new H(4547422);return d.lerp(new H(15458755),.832*V(.346-.79*P(i)+l()*.091)),d.lerp(new H(3947572),.48*V(1-Math.abs(p-.71)*19)),d.multiplyScalar(.882+.41*l()),c.push(...d.toArray()),m(p,i)},!0);o===2&&(h.userData.motionGrid=[[27,37,!0]]),h.setAttribute("color",new le(c,3)),Y(a,Go(h,0),t);for(const p of[-1,1]){Ue(a,n,-12.7,4.3,6.72*p,3.36,2,2.5,o?12:6),Ue(a,Q(2628880,.14,.35),-14,5,8.31*p,2.34,2.32,2.28,o?14:7),o&&Ue(a,Q(16775382,.17),-14.62,6.33,9.69*p,.56,.51,.42,6),Mo(a,r,(d=>g=>[-12-13.451*M(g*W)+52*g**1.78*d,2.91-13.82*M(g*W*.76),p*(6.7+15.3*M(g*W*.64)+2.13*g)])(1),d=>.75-.64*d,o===2?39:15,o?6:4),Mo(a,n,d=>[-13-15*d,1.5-2.85*M(W*d),p*(5.2+10.4*d)],d=>.57-.43*d,o?14:7,5);const i=[];for(let d=0;d<5;d++){const g=-6.8+d*5.12+.84*l(),x=1.43+2.26*l(),b=1.67*l()+1.82,v=12.23+d*.91+.72*l(),y=new jt([ne(g,-3.8,6.61*p),ne(g+b,-6.53,10.51*p),ne(g+x+.4*d,-9.41,p*v),ne(g-5.7+.48*d,-12.16-l()*.83,p*(v+2.334)),ne(g-9.87-1.27*l(),-12.83,p*(v+6.717-.316*d)),ne(g-14.53+1.63*l(),-13.21,p*(v+6.483-.534*d))]),w=ne(),q=ne(),k=ne(),z=ne(),C=ne(0,1,0);i.push(ee(o===2?16:9,o?6:4,(S,D)=>{y.getPoint(S,z),y.getTangent(S,w),q.crossVectors(w,C).normalize(),k.crossVectors(w,q);const F=1-.974*S**1.67,j=1+.31*Math.exp(-((S-.386)**2)/.008),A=(.989-.043*d)*F*j;return z.addScaledVector(q,P(D*I)*A).addScaledVector(k,M(D*I)*A*.823).toArray()},!0))}xe(a,n,i)}if(Mo(a,r,p=>[-7-21.7*p,8.31+4.8*p-.82*M(8*p),0],p=>2.2*(1-p)+.13,o?19:8,o?7:4),o>0){const p=[];for(let f=0;f<7;f++){const i=f/8,d=-7-21.7*i,g=8.31+4.8*i-.82*M(8*i);p.push(new Bs(.73,3.5-i*1.18,5).rotateZ(.64).translate(d,g+1.52,0))}xe(a,r,p),ge(a,X(8140834,.424),o===2?62:19,()=>{const f=.23+.55*l(),i=(l()-.5)*3.3;return[...m(f,i),.19+l()*.22,.151,.248]},5)}}const Ft=[-1.32,-1.91,-2.67,-3.69,-4.27,-5.08,-5.77];function Va(e,s,o,t,n,r){const a=[3,7,14][o],l=[9,18,32][o],u=[];for(let c=0;c<2;c++){let b=function(C,S=1,D=!1){const F=f.length/3,j=c*3+C/a,A=j/6,R=Math.min(5,Math.floor(j)),N=j-R;for(let B=0;B<l;B++){const U=B*I/l,L=P(U),_=M(U),T=tr(1-A,L,_,!0),$=Me(9*A,L*1.82,_*2.16),E=Z(n[R],n[R+1],N)-.692,O=A+.088*_+.021*$,oe=Math.exp(-((O-.516)**2)/.0019)*V(.592-.55*_)+Math.exp(-((A-.219-.064*_)**2)/.0025)*V(.481+.55*_),te=E*(.957+.111*$-.139*T-.114*oe+.023*M(U*2+A*8.1))*S,fe=_+.14*M(7.8*A)+.037*$,we=te*L-.118*te*Math.exp(-25*fe*fe)*Math.max(0,L)+.117*te*Math.max(0,-L)**5,me=te*_*.958+.023*te*L*Math.sin(A*7.2),de=V((.382-L+.43*$)*.59+.318*T+.121*V($+.24));f.push(0,we+Z(Ft[R],Ft[R+1],N),0),g.push(.67+.12*de,.63-.073*de,.556-.174*de),x.push(A,L*S,_*S,D?1:0),d.push(A,B/l);const pe=S*S*(.34*$+.147*P(4.7*U+3.13*A)+.33*T),je=D?(c?-1:1)*(1-S)*(.172+.352*Me(L*3*S,_*3*S,S*2.2)):0;p.push([R,N,me,C===0||C===a*3?pe+je:0])}return F},v=function(C,S){for(let D=0;D<l;D++){const F=(D+1)%l;i.push(C+D,C+F,S+D,S+D,C+F,S+F)}},w=function(C,S){let D=b(C,1,!0);const F=o===2?6:3;for(let j=1;j<=F;j++){const A=b(C,1-j/F,!0);S?v(A,D):v(D,A),D=A}};const h=Le(e,s,c);if(!h)continue;const p=[],f=[],i=[],d=[],g=[],x=[];let y=b(0);for(let C=1;C<=a*3;C++){const S=b(C);v(y,S),y=S}w(c?a*3:0,!c);const q=i.length;w(c?0:a*3,!!c);const k=Vt(Ge(f,i,d,g),x);!s.removed.length&&!s.parentUid&&k.setDrawRange(0,q);const z=Y(h,k,t);z.name="柠檬虾肉",u.push({geo:k,samples:p,last:y})}let m=-1;return(c,h)=>{if(m!==c){m=c;for(const{geo:p,samples:f}of u){const i=p.attributes.position;for(let d=0;d<f.length;d++){const[g,x,b,v]=f[d],y=h[g],w=-y.rotation.y,q=.112+c*.179+g*.013,k=w+Z(g===0?0:(.013-q)*.5,g===5?0:q*.5,x);i.setX(d,y.position.x+r[g]*x*P(w)-b*M(k)+v*P(k)),i.setZ(d,y.position.z+r[g]*x*M(w)+b*P(k)+v*M(k))}i.needsUpdate=!0,p.computeVertexNormals(),p.computeBoundingSphere(),p.computeBoundingBox()}if(u.length===2){const p=u[0].geo.attributes.normal,f=u[1].geo.attributes.normal,i=ne(),d=ne();for(let g=0;g<l;g++){const x=g+u[0].last;i.fromBufferAttribute(p,x).add(d.fromBufferAttribute(f,g)).normalize(),p.setXYZ(x,i.x,i.y,i.z),f.setXYZ(g,i.x,i.y,i.z)}}}}}function Aa(e,s,o,t,n,r){const a=[];s.traverse(p=>{if(!p.geometry)return;const f=p.geometry.attributes.position;for(let i=0;i<f.count;i++)a.push(f.getX(i)*Math.tan(o),f.getY(i)+s.position.y,f.getZ(i))});function l(p){const f=P(p),i=M(p);let d=1/0;for(let g=0;g<a.length;g+=3)d=Math.min(d,a[g]+a[g+1]*f-a[g+2]*i);return d}const u=l(0),m=e.position.y,c=t*(1.182+.103*M(.27+n*2.51+.77*t));let h=0;return p=>{if(p===h)return;h=p;const f=c*p;e.rotation.x=f,e.position.y=m+Math.max(r*.171*p,u-l(f))}}function ja(e,s,o,t,n,r,a){const l=[],u=[12.7,12.43,11.85,10.61,8.71,7.05,5.1],m=[],c=[14.5,13.15,12.98,11.1,10.23,9];for(let f=0;f<6;f++){const i=G(e);i.name="腹节 "+(f+1),m.push(i);const d=c[f],g=v=>Z(u[f],u[f+1],v)+.68*M(W*v),x=u[f];if(i.rotation.z=Math.atan2(Ft[f+1]-Ft[f],d),s.parentUid)continue;const b=[];for(const v of[-1,1]){let k=function(C,S){const D=.63*Math.pow(1-S,1.38),F=M(W*C)*(.52+.48*D),j=v*(.043+.079*P(W*C)+2.568*S+.039*M(f*2.71+4.7*C)+.021*F*M(12.4*C+5.71*f)),A=1.537*S-1.738*M(S*W)+.658*M(S*4.61+f*1.827)+.57*D*P(C*W*2.265-.51*f),R=g(C)+.48*M(C*W)+.161*P(7*j+4.3*C)-.559*Math.max(0,1-C*6)**2+.247*F;return[Z(-2.38-.79*D,d+2.363+.51*D,C)+A,R*P(j),R*M(j)*.928]};const y=G(i,0,-.42*x,0),w=G(y,0,.42*x,0),q=[],z=ee([5,10,21][o],[6,11,19][o],(C,S)=>{const D=new H(8359550),F=V(1-Math.abs(C-.751-.111*M(6.2*S+.66*f))*5.129);return D.lerp(new H(2375493),F*.97),D.lerp(new H(16446685),V((S-.42)*1.56)+.18*M(11*C)),D.multiplyScalar(.943+.123*M(11*C+3.14*S+f)),q.push(...D.toArray()),k(C,S)},v>0);if(o===2&&(z.userData.motionGrid=[[21,19,v>0]]),z.setAttribute("color",new le(q,3)),Y(w,Go(z,1),t),o){const C=[];for(let S=0;S<=12;S++)C.push(k(.995,S/12));Ve(w,n,C,.168,13,4),Y(w,ee(7,4,(S,D)=>{const F=(D-.5)*W;return[1.5+d*.78*S,-.52*x-3.6*M(W*S)+M(F)*1.2,v*(.54*x+2.4*M(W*S)+.85*P(F))]},v>0),r)}b.push(Aa(y,w,i.rotation.z,v,f,x))}l.push(b)}if(!s.parentUid){const f=G(m.at(-1),c.at(-1)-1,0,0);for(let i=-2;i<=2;i++){const d=G(f);d.rotation.y=i*.351+.031*M(s.seed+i*2.371),d.rotation.x=i*.084,d.position.y=.101-.998*Math.abs(i),d.position.z=i*.541;const g=[],x=ee(o?12:6,o?8:4,(b,v)=>{const y=v*2-1,w=new H(12162421);return w.lerp(new H(6325387),V(b*1.26)),w.lerp(new H(6964016),V((b-.81)*4.36)),g.push(...w.toArray()),[b*(20.1-1.73*Math.abs(i))-1.61*y*y+.31*P(8*y+2.67*i)*b,1.49*P(b*4.47)+1.14*Math.abs(y)+.25*M(y*9)-1.84*b,4.31*y*M(W*b)**.36]},!0);x.setAttribute("color",new le(g,3)),Y(d,Go(x,2),t),o>0&&Ve(d,r,[[.81,1.44,0],[8,-.96,0],[16,-2.96,0]],.36,6,4)}}const h=Va(e,s,o,a,u,c);function p(f){const i=V((f.heat[0]+f.heat[1])*.5);let d=-27,g=-11,x=-.02;const b=f.step>0?1:f.progress;for(let v=0;v<6;v++){const y=m[v];y.position.set(d,Ft[v],g),y.rotation.y=-x,d+=c[v]*P(x),g+=c[v]*M(x),x+=.112+i*.179+v*.013;const w=f.removed.includes(v<3?0:1)?1:V(b*6-v);if(l[v])for(const q of l[v])q(w)}h(i,m)}return p({step:0,progress:0,removed:[],heat:[0,0]}),p}function Ra(e,s,o){const t=G(e);t.name="挤过的鲜柠角";const n=X(16777215,.303,0,{vertexColors:!0,side:se}),r=X(16777215,.433,0,{vertexColors:!0,side:se}),a=new H(16773040),l=new H(15903507),u=new H(16243292),m=new H(16566330),c=(x,b)=>{const v=Math.PI*(x-.5),y=17.01*M(v)+.92*(1-b*b)*P(v),w=(15.33+.937*M(v*3.47+.413))*P(v),q=.73*M(v*3)+b*(.147*P(v)+.481*w),k=15.839-.411*x-w*(1-.167*b*b)+.814*(1-P(v));return[y,k,q]},h=x=>{const b=Math.PI*(x-.5);return[17.01*M(b),16.653-.411*x+P(b)*(-.927+.704*M(3.44*b)+.091*M(21*x)),.73*M(b*3)+.46*P(b)]},p=(x,b,v,y)=>{const w=[],q=ee(x,b,(k,z)=>{const[C,S]=v(k,z);return w.push(...S.toArray()),C});return o===2&&(q.userData.motionGrid=[[x,b,!1]]),q.setAttribute("color",new le(w,3)),Y(t,q,y)},f=[11,24,48][o];p(f,o?9:5,(x,b)=>{const v=c(x,b*2-1),y=l.clone().multiplyScalar(.821+.264*b+.123*M(x*14.5));return[v,y]},r);for(const x of[-1,1])p(f,o===2?23:o?14:6,(b,v)=>{const y=c(b,x),q=h(b).map((F,j)=>Z(F,y[j],v)),k=Math.atan2(q[0]+1,Math.max(.031,16.4-q[1])),z=V(1-Math.min(...[-1.123,-.623,-.127,.304,.998].map(F=>Math.abs(F-k)))*30),C=Me(1.83*q[0],.81*q[1],1.76*q[2]),S=V((v-.789+.063*C)*14),D=u.clone().lerp(m,.46+.25*C);return D.lerp(a,Math.max(.643*z,S,V((.116-v)*16))),D.lerp(l,V((v-.934)*24)),q[2]+=x*(.294+.117*C-.21*z)*M(v*W)*M(b*W),[q,D.multiplyScalar(.956+.116*C)]},n);if(o){const x=ce(s.seed+1918),b=X(16768370,.246);ge(t,b,o===2?97:24,v=>{const y=.162+.683*x(),w=.112+.631*x(),q=v%2?-1:1,k=c(y,q),z=h(y),[C,S,D]=z.map((j,A)=>Z(j,k[A],w)),F=.362+.16*x();return[C,S,D+q*.16,F,.51+.472*x(),F*.867,-.38*q,.31*x(),Math.atan2(C,16.44-S)]},4)}t.updateWorldMatrix(!0,!0);const d=-new pt().setFromObject(t,!0).min.y*1e3,g=ge(e,ie("dew"),9,x=>[x*3-13,0,P(x*6)*7,1.17,2.14,.86],6,6);return x=>{const b=x.step===1?x.progress:0,v=M(b*W);t.position.set(47-43*v,d+v*54,-22+18*v),t.rotation.z=-.37*v,t.rotation.y=.34,t.scale.z=x.step>=2?.681:1-.319*V((b-.168)*2.77)-.15*v,g.visible=b>.23&&b<.84,g.position.y=24+17*V(1-(b-.24)*1.68)}}function _a(e,s=2){const{body:o,base:t,updates:n,finish:r,rest:a}=Ze(e,"柠檬大虎虾",14),l=Fa(),u=ae(12954254,{rough:.362,grain:.29,wet:.34,roasted:14185765,pigment:.784}),m=ae(10911063,{rough:.336,grain:.263,wet:.434,roasted:13452566,grate:.48,extra:{side:se}}),c={value:0},h=Da(c);e.parentUid||Pa(o,e,s,l,u,m),n.push(ja(o,e,s,l,u,m,h)),e.parentUid||n.push(Ra(t,e,s));const p=[];o.traverse(i=>{i.name==="柠檬虾肉"&&p.push(i.geometry)}),n.push(i=>{c.value=i.step===1?V((i.progress-.261)*1.973):i.step>1?1:0,!i.grilling&&(i.step>0||i.progress>0||i.heat[0]>=1&&i.heat[1]>=1)&&(o.rotation.x=0,o.position.y=a[0])});const f=r();return f.userData.biteEffect=()=>{for(const i of p)i.setDrawRange(0,1/0)},fn(f,s,i=>i.name==="柠檬虾肉")}function La(e){e.updateWorldMatrix(!0,!0);const s=e.matrixWorld.clone().invert(),o=new Se,t=new Se,n=new K,r=[];return e.traverseVisible(a=>{if(!a.isMesh||a.userData.fx||a.geometry.userData.shared)return;const l=a.geometry,u=l.attributes.position;o.multiplyMatrices(s,a.matrixWorld),t.copy(o).invert();const m=new Float32Array(u.count*3),c=a.name==="奶油与焦化芝士";for(let h=0;h<u.count;h++){n.fromBufferAttribute(u,h).applyMatrix4(o).multiplyScalar(1e3);const p=Math.max(0,n.y-1.68),f=sr(p/24.17),i=c?Me(.104*n.x,.122*n.y,.119*n.z):0,d=n.x*(c?.44+.039*f+.078*i:.702+.053*f),g=n.z*(c?.566+.039*f+.084*i:.895+.033*f),x=Math.hypot(d/cr,g/lr),b=Math.max(0,x-.584),v=c?.239+.084*f:.361+.046*f,y=b>0?(.584+b/(1+b/v))/x:1,w=d*y,q=g*y,k=x*y,z=ir(w,q),C=c?.687+.056*i-.488*k*k:.658-.454*k*k,S=z+.09+p*C;n.set(w,S,q).multiplyScalar(.001).applyMatrix4(t).toArray(m,3*h)}l.morphAttributes.position=[new ot(m,3)],l.morphTargetsRelative=!1,l.boundingBox=null,l.boundingSphere=null,a.updateMorphTargets(),r.push(a)}),a=>{for(const l of r)l.morphTargetInfluences[0]=a}}function Ba(e,s,o,t,n){const r=e.worldToLocal(o.getWorldPosition(new K)),a=new Ko,l=(t+.5)*Math.PI*2/3;e.add(a),a.position.set(r.x,0,r.z),a.rotation.y=l;for(const g of o.children.slice())a.attach(g);o.attach(a);const u=La(a),m=new or(s,Math.min(1,n));ar(m);const c=m.finish();c.name="玉米盅银匙",a.add(c);const h=a.position.clone(),p=a.quaternion.clone(),f=new so,i=new no(0,0,0,"YXZ"),d=Math.atan2(Math.sin(1.08-l),Math.cos(1.08-l));return(g,x,b,v)=>{const y=1-vo(v/.206),w=vo((v-.057)/.215),q=vo((g-.201)/.297);nr(c,[0,14.7*y+21.69*y**2,23.6*y],[-.529*y,0,.137*y]),c.visible=v>.005&&g<.827,u(w),a.position.copy(h),a.position.y+=.00173+.0162*w-.00497*x,i.set(-.362*w*(1-q)-.083*q,d*q,.034*q),a.quaternion.copy(p).multiply(f.setFromEuler(i))}}const{sqrt:Ia,abs:Na,sign:Ta}=Math,Wa=I/3;function Ua(e){const s=Array.from({length:3},()=>({surface:[],inside:[]})),o=[];for(let t=3;t>=0;t--){const n=t===3,r=[],a=ce(e+35411*t+1234),l=[26.54,28.17,30.14,32.33][t];for(let u=0;u<732;u++){const m=a()*I,c=l*Ia(a()),h=c*M(m),p=c*P(m),f=.861+.245*a(),i=2.891*f;let d=!1;for(const w of r)if((h-w.x)**2+(p-w.z)**2<(i+w.dist)**2){d=!0;break}if(d)continue;const g=n?23.29+(a()-.5)*2.834+.32*(1-c/l):6.103+t*5.914+(a()-.5)*1.07,x=(m+.074*M(.337*c+1.93*M(m))+.061*M(g*.41-m)+I)%I,b=Math.min(2,Math.floor(x/Wa)),v=a()<.29?(a()-.5)*6.03:(a()-.5)*2.31,y={x:h,y:g,z:p,dist:i,scale:f,pitch:v,yaw:a()*I,spin:(a()-.53)*2.17,tone:a(),r:c,phase:a()*I};r.push(y),n?(s[b].surface.push(y),o.push(y)):s[b].inside.push(y)}}return{out:s,crowns:o}}const Ya=[[-.99,0],[-.968,.416],[-.886,.536],[-.661,.594],[-.447,.688],[-.207,.833],[-.063,.906],[.278,1.006],[.527,1.027],[.731,.979],[.883,.843],[.966,.551],[1,0]],Ha=[[-.986,0],[-.937,.49],[-.152,.829],[.523,1],[.91,.881],[1,0]],Ea=[[-.952,0],[-.745,.582],[.557,.976],[.953,.796],[1,0]],Ga=e=>e*e*(3-2*e),Sn=(e,s,o)=>Ga(V((o-e)/(s-e))),Cn=e=>Ta(e)*Na(e)**.836,Xa=new H(16226567),Oa=new H(16764726),$a=new H(16772261);function Dn(e,s,o,t,n){const r=t===2&&n?15:t?8:5,a=r===15?Ya:r===8?Ha:Ea,l=[],u=[],m=[],c=[],h=ne(),p=new so,f=new no,i=new H,d=new H,g=[];for(const v of o){const{x:y,y:w,z:q,scale:k,phase:z,tone:C,yaw:S,pitch:D,spin:F}=v,j=k*(3.576+.184*M(z)),A=k*(4.162+.371*P(z)),R=k*(2.716+.24*M(z*2));p.setFromEuler(f.set(D,S,F,"YXZ"));const N=l.length/3;let B=1/0,U=0;const L=.217*P(z*.7);g.push([N,p.clone()]);for(let _=0;_<a.length;_++){const[T,$]=a[_],E=Sn(.22,1,T);for(let O=0;O<r;O++){const oe=O*I/r,te=Cn(P(oe)),fe=Cn(M(oe)),we=$*(1+.037*M(3*oe+z)+.061*fe*T),me=V(1-(1.13*fe-.241*T+.174*L)**2-(T+.391)**2)*Math.max(0,te),de=1-Sn(-.915,-.323,T),pe=we*fe,je=T+.089*pe+.047*we*te+.067*E*pe*pe+.033*de*we*M(oe*3+z);h.set((pe+L*T+.067*pe*pe)*j,je*A,(te*we*(1-.187*me)+.097*T*T+.059*pe*fe)*R),h.applyQuaternion(p),l.push(y+h.x,w+h.y,q+h.z),B=Math.min(B,w+h.y),U=Math.max(U,Math.hypot(y+h.x,q+h.z)-(30.51+.25*(w+h.y)));const He=V(.073+.704*C+.21*E+.055*pe);if(d.copy(Xa).lerp(Oa,He),i.copy(d).lerp($a,.603*de+.413*me),i.multiplyScalar(.962+.079*T+.079*pe),u.push(i.r,i.g,i.b),m.push(pe,T,te*we,-Math.max(de,me)),_===a.length-1)continue;const Ke=N+_*r+O,Re=N+_*r+(O+1)%r;c.push(Ke,Re,Ke+r,Re,Re+r,Ke+r)}}if(B<1.686||U>0){const _=U*1.026/Math.max(v.r,.01),T=Math.max(0,1.686-B);for(let $=N*3;$<l.length;$+=3)l[$]-=y*_,l[$+1]+=T,l[$+2]-=q*_}}if(!l.length)return;const x=Ge(l,c,null,u),b=x.attributes.normal;for(const[v,y]of g)for(const w of[0,1]){h.set(w?.07:-.04,w?1:-1,w?.06:.072).normalize().applyQuaternion(y);const q=v+w*(a.length-1)*r;for(let k=0;k<r;k++)b.setXYZ(q+k,h.x,h.y,h.z)}x.setAttribute("cob",new le(m,4)),Y(e,x,s).name=n?"sweetcorn":"cornHeart"}const Za=`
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
`,Ka=`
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
`,Ja=`
    float rolled=smoothstep(24.28,27.32,mm.y);
    vec3 crease=texture2D(pantry,vec2(.073*(mm.x+.81*mm.z),.012*mm.y)+.114*(a.rg-.5)).rgb;
    float bevel=.66*(crease.r-.5)+.384*(crease.g-.5);
    diffuseColor.rgb*=.966+.346*scatter+.597*bevel;
    width=.27-.068*rolled+.22*scatter+.179*bevel;
    relief=.073*bevel+.092*scatter+.037*grain;
    film=.593+.276*rolled;
`,Qa={kernel:Za,blanket:Ka,foil:Ja};function Xo(e,s){const o=e==="foil",t=X(o?14868186:16777215,o?.296:.415,o?.764:0,{vertexColors:e==="kernel",side:o?se:tn});return e==="blanket"&&(t.polygonOffset=!0,t.polygonOffsetUnits=4),t.customProgramCacheKey=()=>"isle38-gratin-"+e,t.onBeforeCompile=n=>{n.uniforms.pantry={value:rt()},n.uniforms.cobHeat=s;const r=`varying vec3 mm; varying vec4 maize;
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
       ${Qa[e]}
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
   `)},t}const{sqrt:vs,max:Po}=Math,Xt=I/3,xs=e=>e*e*(3-2*e),mt=(e,s,o)=>xs(V((o-e)/(s-e)));function e1(e,s,o,t){const n=[[0,.91],[27.94,.91],[30.73,.08],[31.61,.05],[32.17,.58],[32.91,3.79],[34.39,10.32],[36.37,18.33],[38.618,25.89],[39.03,26.33],[39.929,26.511],[40.487,26.99],[40.655,27.63],[40.046,28.149],[39.344,28.141],[38.658,27.478],[38.081,26.178],[35.824,18.29],[33.861,10.32],[32.28,3.82],[31.413,1.479],[28.731,1.651],[0,1.638]],r=[34,104,249][o],a=o?[36,44][o-1]:11,l=s.seed%71,u=ee(r,n.length-1,(p,f,i,d)=>{const[g,x]=n[d],b=i===r?0:p*I;if(!g)return[0,x,0];const v=mt(.639,4.17,x)*(1-mt(25.11,26.81,x)),y=mt(24.073,27.13,x),w=b+.038*M(b*3+l)+.019*M(9*b-.6)+.0037*P(b*14+.319*x),q=Me(.751*g*M(b),.419*x,.731*g*P(b)),k=P(a*w+.012*x+.18*M(3*b+.17*x)),z=g+v*(.713*k+.118*P(2*a*w)+.365*q)+.114*y*q,C=x+.022*P(4*b+l)+.071*v*q+y*(.119*P(b*6)+.244*q);return[z*M(b),C,z*P(b)]}),m=u.attributes.normal,c=new K,h=new K;for(let p=0;p<n.length;p++){const f=(r+1)*p;if(!p||p===n.length-1)for(let i=f;i<=f+r;i++)m.setXYZ(i,0,p?1:-1,0);else{c.fromBufferAttribute(m,f).add(h.fromBufferAttribute(m,f+r)).normalize();for(const i of[f,f+r])m.setXYZ(i,c.x,c.y,c.z)}}u.setAttribute("cob",new ot(new Float32Array(4*m.count),4)),Y(e,u,Xo("foil",t)).name="压褶铝箔盅"}function t1(e,s){const o=ce(e+1732),t=o()*99,n=[];for(const a of s)if(a.r<30.8&&o()<.381){const l=1.617+4.393*o(),u=.429+.864*o();n.push({x:a.x+o()*3-1.5,z:a.z+o()*3-1.5,spread:1/(l*l),burn:u})}function r(a,l){const u=vs(a*a+l*l),m=Me(a*.083,l*.083,t),c=Me(.193*a,.193*l,t+19),h=Me(.41*a,.41*l,t+11);let p=0,f=0,i=0;for(const x of n){const b=((a-x.x)**2+(l-x.z)**2)*x.spread;if(b>=1.67)continue;const v=(1-b/1.67)**1.518;p=Po(p,v),f=Po(f,v*x.burn)}for(const x of s){const b=(a-x.x)**2+(l-x.z)**2;b<29.1&&(i=Po(i,(1-b/29.1)**2*x.scale))}const d=mt(18.82,36.727,u+6.57*m+3.21*c);return[26.593+2.126*m+1.021*c+.424*h+i*1.358+2.019*p-d*(3.275+1.17*c),V(.941*f+.194*i+.153*c+.088*m),d]}return r}function o1(e,s,o,t,n,r){const a=[9,19,42][t],l=[6,12,28][t],u=[2,5,11][t],m=[],c=[],h=[],p=[],f=[];function i(y,w,q){const k=Xt*(o+y),z=(q-.5)*2.1,C=k+.061*M(w*8.83+1.71*M(k)+.536*z)+.054*M(6.47*q+2*k)+.024*P(k+.71*z+16.16*w),S=w*(28.731+7.54*q+.783*M(4.14*q)+.291*P(7*k+1.714*w+.718*q));let D=S*M(C),F=S*P(C);const[j,A,R]=n(D,F),N=1.718+.249*w;let B=N+(j-N)*q;if(r.length){const U=D,L=F;for(const _ of r){const T=(_+.5)*Xt,$=U*M(T)+L*P(T),E=Math.abs(U*P(T)-L*M(T)),O=mt(-10.15,-.171,$*.866-E*.5);if(O<=0)continue;const oe=Me(U*.211,L*.211,q*4.673),te=O*(1-mt(19,29,S)),fe=(1.62+2.321*oe-4.838*q)*te;D+=fe*M(T),F+=fe*P(T),B-=O*q*q*(3.027+1.711*oe+.91*P(2.1+.41*S))}}return[D,B,F,A,R]}function d(y,w,q,k,z){const C=m.length/3;f.push([y,w,k]);for(let S=0;S<=w;S++)for(let D=0;D<=y;D++){const[F,j,A,R,N]=q(D/y,S/w);if(m.push(F,j,A),p.push(R,z===1?1:z>=0?mt(.73,.985,S/w):0,N,z===1?0:z===2?-2-31*Xt*D/y:-1),h.push(F*.02,A*.02),D===y||S===w)continue;const B=C+S*(y+1)+D,U=B+1,L=B+y+1,_=L+1;k?c.push(B,L,U,U,L,_):c.push(B,U,L,U,_,L)}}d(a,l,(y,w)=>i(y,w,1),!0,1),d(a,u,(y,w)=>i(y,1,w),!1,2),d(a,l,(y,w)=>i(y,w,0),!1,-1);const g=c.length;d(l,u,(y,w)=>i(0,y,w),!1,0),d(l,u,(y,w)=>i(1,y,w),!0,0);const x=Ge(m,c,h);x.setAttribute("cob",new le(p,4)),t===2&&(x.userData.motionGrid=f),x.userData.count=g;const b=x.attributes.normal;for(let y=0;y<=l;y++)for(let w=0;w<=(y?1:a);w++){const q=y*(a+1)+(y?w*a:w),k=m[3*q],z=m[3*q+2],C=n(k-.471,z)[0]-n(k+.471,z)[0],S=n(k,z-.471)[0]-n(k,z+.471)[0],D=Math.hypot(C,.942,S);b.setXYZ(q,C/D,.942/D,S/D)}const v=Y(e,x,s);return v.name="奶油与焦化芝士",v}function n1(e,s,o,t){const n=[],r=ce(s.seed+1271*t+231),a=[9,19,31][o];for(let l=0;l<a;l++){const u=Xt*(t+.081+.838*r()),m=3+27.22*vs(r()),c=I*r(),h=m*M(u),p=m*P(u),f=4.147+r()*4.614,i=r()*2.91-1.47,d=.68+.717*r(),g=26.19+.76*(1-m/31)+.037*l+1.13*r();n.push(ee(o===2?5:4,o?6:4,(x,b)=>{const v=x===0||x===1?0:1-.158*x,y=f*(2*x-1),w=d*v*M(I*b)+i*M(W*x);return[h+y*P(c)-w*M(c),g+.625*v*P(I*b)-1.776*(2*x-1)**2,p+y*M(c)+w*P(c)]},!0))}return xe(e,X(16772530,.483),n)}function s1(e,s,o){const t={value:s.heat[0]};s.parentUid||e1(e,s,o,t);const{out:n,crowns:r}=Ua(s.seed),a=t1(s.seed,r),l=Xo("kernel",t),u=Xo("blanket",t),m=[],c=[],h=[];for(let p=0;p<3;p++){const f=Le(e,s,p);if(!f)continue;const{surface:i,inside:d}=n[p];Dn(f,l,i,o,!0),o&&Dn(f,l,d,o,!1);const g=o1(f,u,p,o,a,s.removed);h[p]=g,c.push(g.geometry),!s.parentUid&&!s.removed.length&&g.geometry.setDrawRange(0,g.geometry.userData.count);const x=s.heat[0]<.862&&n1(f,s,o,p);m.push(b=>{const v=xs(V((b-.115)*1.461));g.scale.y=.823+.177*v,g.position.y=2.08*(1-g.scale.y),x&&(x.visible=b<.857,x.scale.set(1,1-.149*v,1),x.position.y=-3.78*v)})}return{apply(p){t.value=p.heat[0];for(const f of m)f(t.value)},split(){for(const p of c)p.setDrawRange(0,1/0)},contacts(p){const f=[],[i,d]=h[p].geometry.userData.motionGrid?.[0]||[19,12];for(const g of[-1,1]){const x=(p+g+3)%3;if(!h[x])continue;const b=g>0?i-1:1,v=w=>Math.round(d*w)*(i+1),y=g>0?[.327,.704]:[.244,.491,.821];for(const w of y)f.push({lifted:h[p],index:v(w)+b,stuck:h[x],other:v(w+.038)+i-b})}return f}}}function bs(e,s=2){const o=G(e),t=[16,39,72][s];qe(o,ie("wall"),[[0,41.36],[3.13,41.2],[4.57,40.11],[4.87,38.01],[13.49,34.91],[14.92,33.05],[15.18,30.11],[14.12,27],[14.12,.02]],t,0,0,0,8),re(o,ie("rim"),41.08,.53,.41,t,0,0,9),s&&re(o,ie("heavy"),32.81,.7,14.75,t,0,0,9);const n=ye(o,ie("heavy"),16.44,.68,13.45,0,.59,42.9,.36,10);n.userData.handle="peel";for(let r=0;r<3;r++)ye(o,Q(11585994,.41),9.46,.46,.44,0,.98,43.7+r*1.43);return o}function r1(e,s=2){const{root:o,base:t}=st("芝士玉米盅"),n=s1(t,e,s),r=[n.apply];if(!e.parentUid&&e.removed.length){const a=ce(e.seed+206);ge(t,X(16767362,.319),s?32:8,()=>{const l=I*a(),u=26*a();return[M(l)*u,1.674,P(l)*u,.9+a()*2.9,.3,.6+a()*1.83,0,a()*W]},6)}if(!e.step){const a=G(t,0,24.89,-39),l=bs(a,s);l.position.z=39,r.push(u=>{const m=u.progress;a.rotation.x=-1.52*m,a.position.y=24.89+4.3*m,a.position.z=-39-8*m})}return o.userData.biteEffect=()=>n.split(),s&&!e.parentUid&&(o.userData.supportBite=(a,l)=>{const u=Ba(o,e,a,l,s),m=a1(e,a,l,n.contacts(l)),c=(h,p,f,i=.481)=>{u(h,p,f,i),m?.(h)};return c.lead=.136,c}),s===2&&(o.userData.reviewCut=a=>qt(o,l=>!!l.geometry.attributes.cob,a,()=>({cob:l},u)=>{l.buf[u*4+3]=1})),o.userData.update=(a,l=0)=>{if(+a.id==80)for(const u of r)u(a,l)},o.userData.setProgress=a=>o.userData.update({...e,progress:a}),o.userData.update(e),o}function a1(e,s,o,t){if(!t.length||(e.heat?.[0]||0)<.42)return;const n=ce(e.seed+3511*o),r=[],a=X(16771773,.302,0,{side:se,emissive:4930846}),l=6,u=10;for(const{lifted:x,index:b,stuck:v,other:y}of t){const w=v.localToWorld(v.getVertexPosition(y,ne()));w.y-=.0027;const q=.044+n()*.024,k=66e-5+n()*68e-5,z=[];for(let C=0;C<2;C++){const S=Y(s,ee(u,l,()=>[0,0,0]),a);S.frustumCulled=!1,S.raycast=()=>{},z.push(S)}r.push({lifted:x,point:b,free:ne(),plate:w,rest:q,width:k,lines:z,phase:n()*W})}const m=ne(),c=ne(),h=ne(),p=ne(),f=ne(),i=ne(),d=ne(1,0,0),g=ne(0,1,0);return x=>{s.updateWorldMatrix(!0,!0);for(const b of r){b.lifted.getVertexPosition(b.point,b.free),s.worldToLocal(b.free.applyMatrix4(b.lifted.matrixWorld));const v=s.worldToLocal(i.copy(b.plate)),y=v.distanceTo(b.free),w=V((y-b.rest)/.031);m.subVectors(v,b.free).normalize(),c.crossVectors(m,Math.abs(m.y)>.93?d:g).normalize(),h.crossVectors(m,c).normalize();for(let q=0;q<2;q++){const k=b.lines[q];if(k.visible=x>.061&&w<.993,!k.visible)continue;const z=k.geometry.attributes.position,C=.41+.16*M(b.phase);for(let S=0;S<=u;S++){const D=S/u,F=(q?1-C:C)*D*(1-w);p.lerpVectors(q?v:b.free,q?b.free:v,F),p.y-=(.0014+.031*y)*M(F*W)+.009*w*D*D,p.z+=.00134*M(b.phase+F*W)*M(F*W);const j=b.width*(.314+.731*(1-D)**2)*Math.sqrt(.017/(.017+y))*(1-w*.93);for(let A=0;A<=l;A++){const R=A*I/l;f.copy(p).addScaledVector(c,j*M(R)).addScaledVector(h,j*P(R)),z.setXYZ(A*(u+1)+S,f.x,f.y,f.z)}}z.needsUpdate=!0,k.geometry.computeVertexNormals()}}}}const{max:i1,abs:kt,sin:ft,cos:Yt}=Math,c1=uo([[-52.6,3.7,1.6],[-51.84,9.6,1.42],[-49.27,16.48,.98],[-45.56,20.18,.69],[-41.61,23.05,.74],[-38.71,23.644,.46],[-37.25,22.02,.27],[-36.31,18.89,-.056],[-33.15,15.74,-.46],[-28.13,12.87,-1.21],[-21.83,11.47,-2.416],[-13.77,11.726,-2.99],[-4.668,13.81,-2.804],[4.349,15.19,-2.987],[13.72,16.38,-2.289],[22.49,18.07,-1.269],[30.98,19.31,.18],[38.94,19.37,.937],[45.32,18.977,1.24],[50.84,17.64,1.422],[52.65,15.63,1.393]]),l1=`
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
`;function f1(e,s=2){const{body:o,finish:t,updates:n}=Ze(e,"照烧杏鲍菇",6.13),r=e.seed%461,a=r*.271,l={value:0},u=po("eringi",{grate:.616,grain:.117},l1,l),m=new H(15785402),c=new H(7819577),h=new H,p=s===2?54:s===1?18:8;for(let f=0;f<2;f++){let x=function(v,y,w,q){return d.push(v,y,w,kt(q)===3&&kt(.531-v)<.001?1:0),h.copy(m).lerp(c,i1(1-J(.039,.118,v),J(.792,1,kt(y))*(1-J(.269,.329,v)))).toArray()};const i=Le(o,e,f);if(!i)continue;const d=[],b=lo(i,u,f?.531:0,f?1:.531,(v,y,w)=>{const[q,k,z]=c1(v),C=kt(y),S=J(.789,1,C),D=J(.921,1,v),F=1-J(0,.116,v),j=.81*(1-w*w);let A=z+y*(k+S*j)+.597*ft(v*7.7+a)+.511*y*Yt(v*16.7+.514*a),R=q+(2.48*D-1.73*F)*y-.89*D*y*y+.813*y*ft(6.315*v+a);const N=Bt(r,R,A);R+=N*(.061+.25*D)+j*(D-F),A+=N*(.06+.245*S);const B=(1-J(.275,.322,v))*J(.091,.271,v),U=S*B*(.55+.38*ft(A*.278+R*.531+a)),L=.549*R+.739*A,_=.663*R-.671*A,T=fe=>kt(fe-Math.floor(fe)-.5),$=Math.min(T((L+.251*ft(.157*_+.21))*.0766+.23),T((_+.81*ft(.157*L+.751))*.08593+.697)),E=J(.114,.413,v)*(1-J(.84,1,C))*(1-J(.868,1,v))*(1-J(0,.211,$))*(1-J(-1,-.51,w)),O=1.13*(1-y*y)*(.83+.19*Yt(16.7*v+y)),oe=4.97+.344*Yt(v*7.5+1.9*y+a)+.093*N+O+.049*Yt(A*2.4+y+R*.066)-E*1.104,te=-1.81*U+.269*ft(v*12.4+a)+.84*S*ft(7.51*v+y)-.878*D-.79*F+w*(oe-1.616*S-1.13*D-1.781*F-.83*B*C**4);return[R,te,A]},x,p,[6,13,29][s],[2,5,8][s],!0);b.name=f?"象牙色菌柄":"褐色菌盖",Vt(b.geometry,d)}return n.push(f=>{l.value=f.step?1:V(f.progress);const i=V((f.heat[0]+f.heat[1])*.5);o.scale.set(1-.054*i,1-.044*i,1-.091*i),o.position.y*=o.scale.y}),fn(t(),s)}const{max:Ot,min:u1,abs:m1,sqrt:p1}=Math,d1=`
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
`;function ys(e,s=2,o=!1){const t=G(e),n=X(16244911,.61,0,{side:se}),r=o?I*.77:I,a=[16,32,48][s];function l(m,c,h=0){const p=m*r+.18,f=P(p),i=M(p);return[c,(7.41+h)*f,(7.41+h)*i+12.4*V(i*2.21,-1,1)]}Y(t,ee(a,4,(m,c)=>l(m,c*17.33-8.665)),n);for(const m of[-1,1])Y(t,ee(a,1,(c,h)=>l(c,m*6.93+h*.79,.082)),X(12621131,.36,.38,{side:se}));const u=ye(t,X(11582604,.51),12.33,.49,9.38,1.21,7.5,4.2,.2);return u.rotation.z=.03,u.userData.handle="peel",t}function Fn(e,s,o){const t=e.attributes.normal,n=new K,r=new K;for(let a=1;a<s;a++){const l=o*(s+1)+a;n.fromBufferAttribute(t,a).add(r.fromBufferAttribute(t,l)).normalize();for(const u of[a,l])t.setXYZ(u,n.x,n.y,n.z)}for(let a=0;a<=o;a++){const l=a*(s+1);t.setXYZ(l,-1,0,0),t.setXYZ(l+s,1,0,0)}}function h1(e,s,o,t,n){const r=ce(s.seed+131*o+6237),a=[117.33,124.77,114.14][o],l=o*2.038+r()*1.63,u=4.83+.34*P(l),m=r()*1.66;function c(F){const j=M(W*F);return[a*(F-.5),.47*j*M(4.63*F+l)+.319*j+.26*P(7.2*F+l),j*(1.03*M(6.23*F+l)+.566*P(F*7.6+m))+.49*F*M(l)]}function h(F){const j=1-.183*F+.037*P(F*7.24+l)+.014*M(F*17.6+m),A=V((F-.784)/.216);return u*j*p1(Ot(0,1-A**1.41))}const p=new H(6329912),f=new H(10929988),i=new H(4747299),d=new H(8405330),g=new H,x=new H,b=[],v=[],y=[14,26,49][t],w=[8,14,21][t],q=ee(y,w,(F,j,A)=>{const R=Ot(0,(A-3)/(y-3)),N=A===0||A===y?0:A===1?.72:A===2?.988:1,[B,U,L]=c(R),_=j*I+.046*M(R*5.41+l),T=N*P(_),$=N*M(_),E=h(R)*(1+.032*P(3*_+l)+.022*M(5*_+4.5*R+m));return b.push(R,T,$,A<3?1:0),g.copy(f).lerp(p,V(.143+.89*R+.15*P(3*_+R*5.67+l))),g.lerp(i,V((R-.377)*1.59)).multiplyScalar(.979+.069*M(2*_+m)),A<2&&g.lerp(f,.34),v.push(...g.toArray()),[B+(A<3?-.292+.22*T+.331*$-.062*N:0),U+T*E,L+$*E*.952]},!0);Fn(q,y,w),q.setAttribute("color",new le(v,3)),t===2&&(q.userData.motionGrid=[[y,w,!0]]),Y(e,Vt(q,b),n).name="芦笋茎与髓";const k=[];function z(F,j,A,R,N,B){const U=[],L=[],_=r(),T=r()*.3-.17,$=ee(t===2?7:4,t===2?8:5,(E,O,oe)=>{const te=F+A*E/a,[fe,we,me]=c(te),de=E===0||E===1?0:M(W*E)**.699*(1.124-.397*E),pe=M(I*O),je=P(I*O),He=h(te),Ke=Math.min(R,He*1.068)*pe*de,Re=j+T*E+Ke/Ot(.571,He),Je=P(Re),at=M(Re),it=He-.529*(1-E)**1.73-.087+.175*E+de*(.187+N*((B?.493:.198)+.586*je)),ht=V(.293+.427*je-.294*E+.127*_);x.copy(i).lerp(f,ht*.817);const ho=V((E-.347)*1.341+.251*pe+.484*(_-.44));return x.lerp(d,ho*(B?.98:.668)).multiplyScalar(.72+.41*_+.31*m1(pe)),B||x.lerp(p,V(1.36-1.736*E)),U.push(...x.toArray()),L.push(te,Je*1.58,at*1.58,0),[fe,we+Je*it,me+.954*at*it]},!0);Fn($,t===2?7:4,t===2?8:5),$.setAttribute("color",new le(U,3)),k.push(Vt($,L))}const C=[.112,.332,.534,.663,.737];for(let F=0;F<C.length;F++){const j=C[F]+.017*r();(t||F%2===0)&&z(j,l+2.377*F+.374*r(),8.182+2.69*r(),3.09+.823*r(),.592+.24*r(),!1)}const S=[9,14,19][t];for(let F=0;F<S;F++){const j=F/(S-1),A=.739+.216*j+.009*r(),R=u1((.998-A)*a,11.738-6.286*j+2.379*r());z(A,l+2.314*F+.33*r(),R,3.85-1.173*j+.428*r(),.926+.17*r(),!0)}if(xe(e,n,k).name="苞片与笋尖",t){const F=new Hn(1,0);ge(e,X(16774867,.397),t===2?21:9,j=>{const A=.092+.678*r(),R=j%2*W+1.889*(r()-.49),[N,B,U]=c(A),L=h(A)*(1+.032*P(3*R+l)+.022*M(5*R+4.5*A+m))-.061,_=.277+.266*r();return[N,B+P(R)*L,U+M(R)*L*.955,_*1.317,.887*_,_,R,.554*r(),r()]},4,0,F),F.dispose()}e.updateMatrixWorld(!0);const D=new pt().setFromObject(e,!0);return{p:e,i:o,low:-D.min.y,high:D.max.y}}function g1(e,s=2){const{body:o,finish:t,updates:n,rest:r}=Ze(e,"海盐芦笋",7.57),a=po("asparagus",{grate:1.049,grain:.115,wet:.173},d1),l=[];for(let h=0;h<3;h++){const p=Le(o,e,h,(h-1)*2.03);p&&l.push(h1(p,e,h,s,a))}const u=!e.step&&ys(o,s);function m(h){const p=h.step?1:h.progress,f=V((p-.72)/.28),i=h.face===1;let d=0;for(const{low:x,high:b}of l)d=Ot(d,i?b:x);const g=7.57+(d-7.57)*f;o.position.y=g;for(const{p:x,i:b,low:v,high:y}of l)x.position.y=f*(i?d-y:v-d),x.position.z=(b-1)*(11.549+3.227*f),x.rotation.y=[-.037,.018,.043][b]*f;u&&(u.position.set(-17-59*p,.152+8.13*f,0),u.rotation.z=.39*f,u.scale.z=1+.091*p)}m({step:1,face:0}),n.push(m);const c=t();return r[0]=Math.max(0,...l.map(h=>h.low)),r[1]=Math.max(0,...l.map(h=>h.high)),c.userData.update(e),fn(c,s)}function v1(e,s=2){const{body:o,updates:t,finish:n}=Ze(e,"蜂蜜菠萝圈",6.48),r=ae(16777215,{pine:!0,rough:.307,grain:.213,wet:.47,dots:.073,scale:.917,roasted:14247683,grate:1.72,pigment:.403,toast:.449,extra:{vertexColors:!0,side:se}}),a=Hs(e.seed,!0),l=(u,m,c)=>{const h=I*u-W*.75,p=V((m+1)*.5),{eye:f,glow:i,body:d,channel:g,fine:x,long:b,tissue:v}=a(u,p,c),y=40.12+.919*d+.229*v-2.084*f-.516*c*c,w=12.3+.31*d+.137*v+.264*c*c,q=w+(y-w)*p,k=M(h)*q-2.13*(1-p),z=P(h)*q+1.16*(1-p),C=c*(5.81+.27*d+.17*v+.077*b+.047*x+.184*i-.463*g-.776*f)*(1-.147*Math.abs(m)**12);return[k,C,z]};for(let u=0;u<4;u++){const m=Le(o,e,u);if(!m)continue;const c=.25*u,h=c+.25;lo(m,r,c,h,l,(g,x,b,v)=>{const y=V((x+1)*.5),{eye:w,glow:q,body:k,channel:z,long:C,tissue:S}=a(g,y,b),D=V((x-.76)*3.4),F=new H(16757781).lerp(new H(16774044),V(.692-.617*y+.279*q+.123*S+.163*C+.173*k));return F.lerp(new H(11883018),V(.584*w+.327*D+.201*z)),F.multiplyScalar(.991+.077*S-.171*z-.163*w),F.toArray()},[9,24,69][s],[5,9,24][s],s?8:3);const f=X(16229923,.179,0,{transparent:!0,opacity:.177,side:se,depthWrite:!1}),i=Y(m,ee(54,11,(g,x)=>{const b=Z(c,h,x),v=a(b,.411,1),y=l(b,-.62+g*(1.18+.231*v.body)+.173*v.tissue,1);return y[1]+=.052+.131*M(g*W)*(.813+.326*v.long),y}),f,0,0,0,2),d=i.geometry.index.count;t.push(g=>{const x=V((g.step?1:g.progress)*4-u);i.visible=x>.003,i.geometry.setDrawRange(0,Math.floor(x*d/6)*6)})}return n()}function x1(e,s=2){const{body:o,finish:t,updates:n}=Ze(e,"黄油香菇",14.3),r=ae(16777215,{rough:.48,grain:.61,wet:.24,scale:1.31,dots:.48,roasted:4858638,grate:.78,pigment:.75,extra:{vertexColors:!0,side:se}}),a=ae(14926218,{rough:.46,grain:.52,wet:.24,roasted:13076040,grate:.74,extra:{side:se}}),l=ae(16704431,{rough:.54,grain:.39,wet:.51,scale:1.64,roasted:12157006,grate:.28,pigment:.43,extra:{side:se}}),u=e.seed%41;for(let m=0;m<2;m++){let i=function(b,v){const y=h+b*W,w=30.4+.93*P(y*6+u)+1.13*M(y*3)+.49*M(y*19),q=-13.53+19.57*v**2.19+.73*M(y*7)*v,k=Math.abs(M(y*3))*v,z=V(1-k*10.6)*V((.77-v)*13),C=new H(6173471).lerp(new H(10775878),v*.62+.23*M(v*43+2*y));return C.lerp(new H(16768931),z),f.push(...C.toArray()),[M(y)*w*v,q+z*1.86,P(y)*w*v]};const c=Le(o,e,m);if(!c)continue;const h=(m-1)*W,p=[16,36,72][s],f=[],d=ee(p,[8,19,32][s],i);d.setAttribute("color",new le(f,3)),Y(c,d,r),Y(c,ee(p,9,(b,v)=>{const y=h+b*W,w=30.4+.93*P(y*6+u)+1.13*M(y*3)+.49*M(y*19);return[M(y)*w*v,-2.46+8.55*v**1.47+.73*M(y*7)*v,P(y)*w*v]},!0),a);const g=[],x=[12,34,56][s];for(let b=0;b<x;b++){const v=h+(b+.27)/x*W;g.push(ee(s?8:4,2,(y,w)=>{const q=Z(b%3===0?10.31:4.72,28.86+.37*P(v*19),y),k=v+.016*(w-.5)+.021*M(W*y);return[q*M(k),-2.13+8.46*(q/30)**1.41+2.91*M(w*W)*M(W*y)**.56+.47*M(v*7)*y,q*P(k)]},!0))}xe(c,l,g),Y(c,_e([[-2.6,7.57],[2.56,6.23],[13.43,5.44],[15.31,3.94],[15.61,0]],s?19:8,h,W),a);for(const b of[h,h+W]){const v=ee(s?24:9,3,(y,w)=>{const q=y*30.31,k=-12.6+18.67*y**2.16,z=-2.21+8.32*y**1.49;return[q*M(b),Z(k,z,w),q*P(b)]});Y(c,v,a)}if(m===0){const b=ye(c,ae(16768890,{grain:.19,rough:.29,wet:.54}),10.58,8.42,9.65,-13.04,7.77,7.21,1.05),v=Ue(c,ae(16101437,{grain:.58,scale:14,wet:1.08,extra:{transparent:!0,opacity:.83}}),-11.12,3.53,6.88,8,1.55,7,s?18:9,3);n.push(y=>{const w=y.step?1:y.progress,q=V(y.heat[0]*1.68);b.visible=w>.01&&q<.99,b.position.y=7.77+26*(1-w)-3.57*q,b.rotation.y=.23+(1-w)*.67,b.scale.set(1-.22*q,1-q,1-.21*q),v.visible=q>.03,v.scale.set(8.3*q,2.04*q,9.75*q)})}}return t()}const{min:un,max:to,abs:Pt}=Math,Ie=e=>new H(e),Fe=e=>V(e)**2*(3-2*V(e)),Vo=new Map;function b1(e){if(Vo.has(e))return Vo.get(e);const s=Ne(X(16777215,.668,0,{side:se,vertexColors:!0}));if(Vo.set(e,s),!e)return s;const o=rt();return s.envMapIntensity=.77,s.onBeforeCompile=t=>{t.uniforms.coir={value:o};const n=`varying vec3 nut; varying vec2 strip;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       nut=position;
       strip=uv;
    `),t.fragmentShader=n+`uniform sampler2D coir;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    `)},s.customProgramCacheKey=()=>"38f_coconut",s}function mn(e,s,o,t,n,r,a=0,l=I){const u=[],m=[],c=[],h=[],p=o+1;for(let i=0;i<t.length;i++)for(let d=0;d<=o;d++){const g=a+d/o*l,{r:x,y:b,c:v,dx:y=0,dz:w=0}=r(g,t[i],d,i);if(u.push(x*M(g)+y,b,x*P(g)+w),c.push(v.r,v.g,v.b),m.push(g/I,n),!i||!d)continue;const q=d+p*i;h.push(q-p-1,q-p,q-1,q-1,q-p,q)}const f=Ge(u,h,m,c);if(l===I){const i=f.attributes.normal,d=new K,g=new K;for(let x=0;x<t.length;x++){const b=p*x;d.fromBufferAttribute(i,b),g.fromBufferAttribute(i,b+o),d.add(g).normalize(),d.toArray(i.array,b*3),d.toArray(i.array,(b+o)*3)}}return Y(e,f,b1(s))}const y1=[[.047,0],[.047,29.82],[.56,33.18],[2.77,36.12],[7.3,40.34],[14.02,44.78],[19.34,47.41],[26.43,49.16],[37.78,49.87],[51.32,50.05],[64.81,49.91],[72.58,49.48],[78.19,49.17],[79.17,49.03],[80.04,48.63],[81.71,47.19],[88.37,42.21],[95.31,36.11],[102.71,29.87],[107.34,25.93],[109.64,23.71],[110.12,22.64],[110.18,21.54],[110.07,19.18],[109.81,18.31],[107.17,18.58,1],[99.92,26.01,1],[90,36.1,1],[74,43.08,1],[33,41.13,1],[17,28.1,1],[16.998,0,1]];function w1(e,s){let o=1;for(let t=0;t<6;t++){const n=t*W/3+.086*M(t*12.27+s)+s,a=(.891+.025*P(t*3.87+s))/to(.04,P(e-n));o=un(o,a)-.006*Fe(1-Pt(o-a)*39)}return o}function q1(e,s,o,t,n){const r=y1.filter(([h],p)=>s>0||p%2||[0,12,14,20,22,24,28,30,31].includes(p)),a=Ie(16775138),l=Ie(14269324),u=Ie(10927200),m=Array.from({length:o+1},(h,p)=>w1(p/o*I,t)),c=mn(e,s,o,r,0,(h,[p,f,i],d)=>{if(i)return{y:p,r:f,c:Ie(15057294).multiplyScalar(.657+.313*Fe((p-67)/41))};const g=M(h)*f,x=P(h)*f,b=Me(g*.054,x*.056,p*.048+t),v=Me(g*.179,x*.159,p*.216),y=Fe(p/10),w=Fe((p-73.9)/7.4)*(1-Fe((p-98.3)/11.73)*.951),q=1-m[d],k=1-Fe((p-4.6)/16.5),z=.158+.238*b+.117*v+.262*k+.261*w+1.107*q*w,C=Fe((.079-q+.031*b+.027*v)*18)*Fe((p-75.2)/3.01)*(1-Fe((p-78.3)/2.27)),S=a.clone().lerp(l,V(z)).lerp(u,.44*C);S.multiplyScalar(.848+.137*y+.03*b+.06*v);const D=Fe((p-70.18)/8.83)*(1-Fe((p-87)/19)),F=p+D*(1.671*M(2*h+t)+1.07*P(h+t)+2.26*q)+y*(v*.187+.119*b),j=f*(1-.982*w*q)+(1.11*b+.258*v+.41*P(h+t*2))*un(1,f/21)*(.86-.463*D),A=p>=70?be(n,F)+5.12:0,R=p>=70?to(j,A)+.176*Fe(1-Pt(j-A)*1.21):j;return{y:F,r:R,c:S}});c.name="椰青 · 六面削肩"}const Pn=[[17,25],[33,38],[74,40],[90,33],[100,22.5],[107.16,14.99],[109.36,12.671],[110.19,13.23],[110.51,15.14],[110.19,17.64],[109.74,18.41],[107.17,18.62],[99.92,26.19],[90,36.19],[74,43.18],[33,41.17],[17,28.16],[17,25]];function Vn(e,s,o,t,n,r){const a=Ie(16775913),l=Ie(16375732);function u(c,[h,p],f,i){const d=Me(.096*p*M(c),.096*p*P(c),t+h*.15),g=Fe((h-95)/13),x=p+.274*d*g,b=a.clone().lerp(l,.104+.137*d).multiplyScalar(.71+.274*Fe((h-27)/76));return{r:x,y:h+.26*d*g,c:b}}const m=mn(e,s,o,Pn,1,u,n,r);for(const c of[n,n+r]){const h=ee(1,8,(p,f,i,d)=>{const g=u(c,Pn[i?d:16-d]);return[g.r*M(c),g.y,g.r*P(c)]});Y(m,h,X(16774617,.389,0,{side:se}))}return m}const M1=[[0,21.61],[.51,21.88],[2.58,20.39],[5.23,16.88],[5.94,10.8],[6.18,6.26],[5.93,5.49],[5.28,5.14],[1,5.11],[-1.42,6.43],[-2.41,10.67],[-2.14,12.11],[-.42,14.4],[0,21.61]];function k1(e,s,o){const t=[18,38,69][o],n=s.seed%971*.097;q1(e,o,t,n,s);const r=Vn(e,o,Math.ceil(t*.394),n,-.19,2.47);r.name="可刮取的白椰肉",Vn(e,o,Math.ceil(t*.606),n,2.28,I-2.47).name="贴壳椰肉";const a=G(e,0,110.27,-20),l=mn(a,o,t,M1,2,(u,[m,c])=>{const h=Me(c*M(u)*.164,c*P(u)*.147,n),p=V(.077+.306*h+.381*Fe((c-18.26)/3.7)+.38*(1-Fe((c-5.8)/1.6))),f=Ie(16774105).lerp(Ie(11893816),p);return{y:m+.261*h,r:c+.36*h,c:f}});return l.position.z=20,l.name="环切椰盖",{crescent:r,lid:a}}function z1(e,s,o,t){let n;const r=({uv:i,color:d},g,x)=>{i.buf[g*2+1]=-1;const b=Me(x.x*.207,x.y*.124,t*.081),v=V((Pt(x.x)-33)*.086+.28*b),y=Ie(16576985).lerp(Ie(14265975),v);d.buf[3*g]=y.r,d.buf[3*g+1]=y.g,d.buf[3*g+2]=y.b};r.hollow=!0;const a=()=>{};a.hollow=!0;const u=qt(e,i=>{if(i.userData.fx)return!1;for(let d=i;d&&d!==e;d=d.parent)if(!d.visible)return!1;return!0},t,i=>i.parent.name==="液体"?!1:i.name==="椰青 · 六面削肩"||i.name==="环切椰盖"?r:(i.name==="纸吸管"&&(n=i.parent.parent.position.clone()),a)),m=Ye(o)*1e3;if(!o.ml||Pt(t)>=40)return{...u,level:m};const c=Ie(16775908),h=Ie(13883054),p=n&&Pt(t-n.z)<4.14,f=p?Math.sqrt(4.14**2-(t-n.z)**2):0;for(const i of[-1,1]){const d=[],g=ee(13,42,(x,b)=>{const v=Z(17,m,b),y=be(o,v),w=Math.sqrt(to(0,y*y-t*t)),q=p?un(w,to(0,f+n.x*i)):0,k=i*Z(q,w,x),z=V(.529-.268*b+.347*x+.079*M(.13*v+.73*x)),C=c.clone().lerp(h,z);return d.push(C.r,C.g,C.b),[k,v,t+.004]},i<0);g.setAttribute("color",new le(d,3)),Y(s,g,X(16777215,.419,0,{vertexColors:!0,side:se})).name="椰水切面"}return{...u,level:m}}const Ao=new Map;function jo(e,s,o,t){e.save(),e.translate(s,o),e.rotate(-.34),e.fillStyle="#ffd3b3",e.beginPath(),e.arc(0,0,t,0,I),e.fill(),e.fillStyle="#fff1d5",e.beginPath(),e.arc(0,0,t*.94,0,I),e.fill();for(let n=0;n<10;n++){const r=I*n/10;e.fillStyle=["#e85f56","#f47764","#ee674f","#ec746d"][n%4],e.beginPath(),e.moveTo(P(r)*t*.12,M(r)*t*.12),e.arc(0,0,t*.855,r+.04,r+I*.1-.04),e.closePath(),e.fill(),e.strokeStyle="#f7a17e",e.lineWidth=1.2;for(let a=0;a<7;a++){const l=r+.08+a*.062,u=a%3*.15;e.beginPath(),e.moveTo(P(l)*t*(.19+u),M(l)*t*(.19+u)),e.lineTo(P(l)*t*(.8-u*.4),M(l)*t*(.8-u*.4)),e.stroke()}}e.restore()}function Ro(e,s,o,t,n){const r=e.createRadialGradient(s-.3*t,o-.4*t,1,s,o,t);r.addColorStop(0,"#a59ec4"),r.addColorStop(.72,"#564270"),r.addColorStop(1,"#372543"),e.fillStyle=r,e.beginPath(),e.arc(s,o,t,0,I),e.fill(),e.fillStyle="#3f344f",e.beginPath();for(let a=0;a<10;a++){const l=a*I/10+n,u=(a%2?.18:.35)*t;e.lineTo(s+.1*t+u*P(l),o-.38*t+u*M(l))}e.closePath(),e.fill()}function S1(e){const s=document.createElement("canvas"),o=s.width=e===108?512:1536,t=s.height=768,n=s.getContext("2d"),r={100:["#f4debc","#683443","#aa3653","洛神莓果","HIBISCUS TEA","350"],101:["#ee897e","#fff6df","#aa3b41","西柚苏打","PINK GRAPEFRUIT","300"],107:["#f6f0ed","#4c325f","#a7869f","蓝莓酸奶","BLUEBERRY","235"],108:["#674133","#f9e8cc","#c6976c","巧克力燕麦","COCOA  /  OAT","230"]}[e],[a,l,u,m,c,h]=r,p=ce(537);n.fillStyle=a,n.fillRect(0,0,o,t);const f=o/2;if(e===101){n.fillStyle="#e66e64",n.beginPath(),n.moveTo(0,320),n.lineTo(o,510),n.lineTo(o,t),n.lineTo(0,t),n.closePath(),n.fill();for(let i=0;i<11;i++){const d=i*160-65;n.fillStyle=i%2?"#ee8c78":"#f39a81",n.beginPath(),n.moveTo(d,t),n.lineTo(d+64,428+i%3*50),n.lineTo(d+160,t),n.closePath(),n.fill()}jo(n,f,450,121),jo(n,f-318,297,74),jo(n,f+340,495,90),n.strokeStyle="#ffdbb0";for(let i=0;i<52;i++){const d=p()*o,g=90+p()*580;Math.abs(d-f)<126||(n.lineWidth=1.7,n.beginPath(),n.arc(d,g,2+p()**2*8,0,I),n.stroke())}}else if(e===107){n.fillStyle="#cba9cb",n.beginPath(),n.moveTo(0,430);for(let i=0;i<=o;i+=8)n.lineTo(i,432+38*M(i*.014));n.lineTo(o,t),n.lineTo(0,t),n.closePath(),n.fill(),Ro(n,f-62,459,79,.43),Ro(n,f+54,411,70,.91),Ro(n,f+40,501,74,1.17)}else if(e===100)for(let i=0;i<9;i++)n.save(),n.translate(f,454),n.rotate(i*I/9+.21),n.fillStyle=i%2?"#b93047":"#ce4f66",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-105,-57,-62,-138,-7,-127),n.bezierCurveTo(64,-120,76,-80,0,0),n.fill(),n.strokeStyle="#ffbb8f",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-106),n.stroke(),n.restore();else{n.lineWidth=2,n.strokeStyle="#dab181";for(let i=0;i<16;i++){n.beginPath();for(let d=0;d<=o;d+=4)n.lineTo(d,352+i*13+22*M(d*.011+i*.15));n.stroke()}}if(n.textAlign="center",n.fillStyle=l,n.font="600 24px serif",n.fillText("晴 屿    ·    3 8 F",f,85),n.font='600 59px "Noto Serif CJK SC",serif',n.fillText(m,f,200),n.font="bold 23px sans-serif",n.fillText(c,f,251),n.fillStyle=u,n.font="bold 20px serif",n.fillText("R I V E R   /   3 8",f,655),n.font="21px serif",n.fillText(h+" mL",f,703),e!==108){n.textAlign="left",n.fillStyle=l,n.font="24px serif",n.fillText("ISLE 38  /  晴 屿",60,105),n.fillStyle=l;for(let i=160;i<360;i+=17)n.fillRect(60,i,128+104*p(),2.6);for(let i=65;i<280;i+=5+5*p())n.fillRect(i,474,1.5+p()*3.6,92)}return s}function pn(e,s=.39,o=0){if(!Ao.has(e)){const t={100:14135431,101:15893877,107:15391727,108:6833202}[e];let n;typeof document<"u"&&(n=Ne(new Is(S1(e))),n.colorSpace=Yn,n.anisotropy=4),Ao.set(e,Ne(X(n?16777215:t,s,o,n?{map:n}:{})))}return Ao.get(e)}function ws(e,s,o,t,n,r,a=I){const l=_e([[o,n],[t,n]],r,-a*.5,a);return Y(e,l,pn(s,.48))}function qs(e,s,o,t=2){const n=[16,34,62][t],r=X(14867406,.26,.74,{side:se}),a=G(e,0,s,0),l=ye(a,r,12.2,.37,10.4,o+4,.2,0,.18);l.userData.handle="peel";const u=t===2?12:5,m=Y(a,ee(n,u,()=>[0,0,0],!0),r);m.userData.handle="peel";const c=m.geometry.getAttribute("position"),h=G(a);ge(h,Q(15785938,.27),t?11:5,f=>[P(f*2.12)*5,-.76,M(f*2.19)*3,1.2,.51,.97],6);let p=-1;return(f,i=!0)=>{if(l.visible=i,f===p)return;p=f;const d=o-f*o*2;for(let g=0;g<=n;g++){const x=(g/n-.5)*W,b=o*M(x),v=Math.max(0,b-d),y=Math.min(W*.91,v/4.1),w=Math.max(0,v-W*.91*4.1),q=Math.min(d,b)+4.1*M(y)-w*.79,k=4.1*(1-P(y))+w*.63;for(let z=0;z<=u;z++){const C=P(x)*o*(z/u*2-1);c.setXYZ(z*(n+1)+g,q,k+.12*P(1.91*C+.77*b),C)}g===n&&(l.position.set(q+5.12*P(y),k+5.12*M(y),0),l.rotation.z=y,h.position.set(q-o*.76,k*.62,0),h.rotation.z=.79*y,h.visible=f>.38)}c.needsUpdate=!0,m.geometry.computeVertexNormals(),m.geometry.computeBoundingSphere()}}function Ms(e,s=2){const o=G(e),t=[14,35,72][s],n=X(11641034,.35,0,{side:se});if(qe(o,n,[[0,20.84],[.86,21.85],[12.62,21.85],[14.5,21.48],[15.25,20.22],[15.37,0]],t),s){const r=[],a=s===2?62:32;for(let l=0;l<a;l++){const u=I*l/a;r.push(new $o(.78,10,.51).translate(0,7.11,21.95).rotateY(u))}xe(o,Q(12760538,.37),r),re(o,Q(13747935,.33),17.74,.28,15.47,t),re(o,Q(16776438,.4),7.04,.56,15.58,t),ye(o,16777198,7.92,.27,.78,0,15.61,0,.09)}return o.userData.handle="cap",o}function C1(e,s,o){ln(e,s,o);const t=[18,36,61][o],n=X(16315886,.41,0,{transparent:!0,opacity:.76,side:se});qe(e,n,[[109,20.74],[113,20.82],[121,20.19],[129.62,19.93],[130,18.02]],t,0,0,0,11),ws(e,107,22.45,80.16,31.06,t),re(e,Q(12629458,.39),21.16,1.59,113.51,t),re(e,Q(15921133,.4),20.54,1.06,111.18,t);const r=G(e);if(o>0){const f=[];for(let d=0;d<=54;d++){const g=I*d/18;f.push([20.15*M(g),117.76+d*.157,20.15*P(g)])}Ve(e,Q(15261144,.41),f,.64,54,5);const i=ce(s.seed+1537);ge(r,ae(5449831,{wet:.43,grain:.3,scale:2}),28,()=>{const d=i()*I,g=i()*20+6;return[M(d)*g,11.63+i()*6.57,P(d)*g,1+i()*2.45,1.61,1.9]},6,0)}const a=G(e),l=ae(14206428,{grain:.39,wet:.52,dots:.43,rough:.31,extra:{transparent:!0,opacity:.71,side:se}});function u(f,i){return Y(a,ee(o===2?48:18,8,(d,g)=>{const x=f+d*i,b=.72*M(17*x)+.69*P(25*x)+2.58*Math.max(0,M(8*x))**6,v=91.71+2.23*P(x*3.25)+1.64*V(b),y=Z(78.11-b,v,g),w=be(s,y)-.31-.19*M(23*x+g*7);return[w*M(x),y,w*P(x)]}),l,0,0,0,6)}u(.77,I-1.54);const m=u(-.77,1.54),c=It(e,s,o,()=>31,13.09,86,62);let h,p;return s.step===0&&(h=Ms(e,o)),s.step<2&&(p=qs(e,130.52,19.53,o)),f=>{if(h){const i=f.step>0?1:f.progress;h.position.y=115.87+11.78*i+24.71*V((i-.73)*3.71),h.rotation.y=i*I*2.76,h.rotation.z=.42*V((i-.78)*4.54),h.visible=i<.999}c&&(c.visible=f.ml>0),a.visible=f.ml<198||f.removed?.includes(0),m.visible=!f.finishStep,r.visible=(f.finishStep||0)<2,r.position.y=f.ml<=.005?-3.69:0,p&&p(f.step===1?f.progress:0,f.step===1||f.progress>.76)}}function D1(e,s,o=2){ln(e,s,o);const t=[15,34,61][o],n=Q(12040372,.18,.86);ws(e,100,22.17,101.71,31.59,t);const r=[];for(const p of[-1,1])r.push(We([[12.93*p,166.68,-.2],[14.43*p,170.3,-4.8],[13.4*p,178.36,-12.8],[11.7*p,185,-14.4]],.94,14,5));if(xe(e,n,r),re(e,n,13.49,.98,168.42,t),re(e,ie("rim"),13.82,1.76,183.87,t,0,0,12),re(e,ie("heavy"),13.96,1.39,158.7,t,0,0,12),o){const p=[];for(let f=0;f<31;f++){const i=f*I/31;p.push(We([[31.4*M(i),106.33,31.4*P(i)],[31.61*M(i),116.4,31.61*P(i)],[29.2*M(i),128.1,29.2*P(i)]],.92,9,4))}xe(e,ie("heavy"),p,12),It(e,s,o,f=>be(s,f)+1.88,9.42,148,98)}const a=G(e,0,168.51,0);a.name="金属锁扣",a.userData.handle="clasp",Ve(a,n,[[-13.1,0,.6],[-14.28,1.82,6.71],[-13.67,-6.13,10.74],[-10.13,-17.22,14.47],[-3.37,-20.1,18.33],[6.46,-19.32,17.15],[11.04,-16,14.31],[14.3,-2.66,9.84],[14.04,1.14,4.32],[13.1,0,.6]],.82,o?31:15,6);const u=G(e,0,184.4,-14.4),m=[];for(const p of[-1,1])m.push($e(e,n,.95,1,11.7*p,184.21,-14.4,8));const c=G(u,0,3.94,14.4);c.userData.handle="cork";for(const p of[-1,1])Ve(c,n,[[11.7*p,-3.4,-14.4],[13.56*p,7.61,-8.14],[13.37*p,7.69,1.11]],.96,7,5);const h=ae(14463352,{grain:.83,wet:.09,dots:.77,scale:1.94,rough:.78});return qe(c,h,[[-10.42,0],[-10.42,9.06],[-9.8,10.26],[.38,10.86],[1.33,14.11],[9.09,14.11],[10.31,13.53],[10.51,0]],t),re(c,Q(11874080,.42),12.82,1.82,2.81,t),$e(c,n,1.02,30,0,7.52,1.11,8).rotation.z=W/2,$e(c,Q(9254976,.36),8.3,.23,0,10.63,0,t),o&&re(c,Q(15582346,.32,.16),5.82,.37,10.9,t),p=>{const f=V(p.step+p.progress),i=V(p.step-1+p.progress);a.rotation.x=-f*1.27;const d=V(i/.25)*(1-V((i-.39)/.54));u.position.y=184.4+f*.96+10.26*d,u.rotation.x=-2.79*V((i-.23)*1.39);for(const g of m)g.position.y=(184.4+u.position.y)*.5,g.scale.y=u.position.y-184.4+1.18}}function ks(e,s,o){const t=s===108,n=G(e);n.userData.handle="straw";const r=Q(t?16182234:16773839,.51),a=t?o?14:8:[10,18,28][o],l=G(n),u=t?2.52:4.14,m=t?82.1:136.8,c=[[0,u],[m,u],[m+.26,u-.44],[m-.07,u-.56],[m-4.6,u-.56]];t||c.push([0,u-.56],[0,u]),qe(l,r,c,a).name="纸吸管";const h=G(n,0,t?11.4:m-1.25,0),p=t?77.5:26.75,f=t?1.99:4.19,i=[[0,f],[p,f],[p+.23,f-.46],[p,f-.57],[p-5.3,f-.57]];if(t||i.push([0,f-.57],[0,f]),qe(h,r,i,a),$e(h,Q(6634533,.71),f-.58,.21,0,p-4.7,0,10),o){const x=[];for(let b=0;b<8;b++)x.push(new Jo(f+.08,.22,4,t?a:Math.min(a,18)).rotateX(-W/2).translate(0,p-18+b*.91,0));xe(h,Q(14733494,.42),x)}const d=G(n),g=t?ie("heavy"):X(14998203,.56);ye(d,g,t?9.26:13.7,t?94.64:162.6,t?5.7:8.51,0,t?43.2:80.4,0,1.6,13);for(const x of[-1,t?88.45:159.12])ye(d,16378321,t?9.45:14.86,3.58,1.81,0,x,0,.42);return{origin:n,inner:h,sleeve:d}}function F1(e,s,o=2){const t=[12,24,48][o],{lid:n,crescent:r}=k1(e,s,o);let a;if(s.step===0){a=G(n,0,6.44,20),a.userData.handle="tab",$e(a,Q(14136945,.35),6.04,5.82,0,-2.42,0,t);const c=re(a,Q(7511878,.33),6.08,.99,1.02,t,4.77);c.rotation.z=.21}const l=ks(e,102,o),{origin:u,sleeve:m}=l;return c=>{const h=c.step+c.progress,p=c.lidLift??(c.finishStep?1:0);r.visible=(c.finishStep||0)<2,a&&(a.position.y=6.44+28*V(h),a.rotation.z=.93*V(h)),n.rotation.x=-1.87*V((p-.39)*1.68),m.visible=h<2;const f=V((h-1.71)/.29),i=Ns.smoothstep(h,1,1.71),d=V(h-2),g=V((p-.44)*3.4),x=111*V(p/.42)-127.537*V((p-.76)/.24),b=1-f*f*(3-2*f),v=56.65*b+69.49*g,y=Z(1.02061,.878,g),w=3.08+174.92*i-160.61*d+x;u.position.set(M(y)*v,w,P(y)*v),u.rotation.set(-.197*g,y,0,"YXZ"),m.position.set(0,3.08+2.4*(1-b)-w,56.65*(1-b)),m.rotation.x=.31*(1-b),m.scale.z=1-.74*(1-b)}}function P1(e,s,o=2){const t=G(e),n=ae(14730143,{rough:.58,grain:.29,dots:.1}),r=ae(6832945,{rough:.55,grain:.31,scale:1.32}),l=[Y(t,new $o(63.8,103.4,42.44,8,14,6),r,0,51.78,0)];for(const d of[-1,1]){const g=Y(t,new En(62.17,101.01,8,14),pn(108,.58),0,51.97,d*21.36);d<0&&(g.rotation.y=W),l.push(g);const x=Y(t,ee(1,1,(b,v)=>[(b-.5)*63.7,102.41+16.89*v,d*(1-v)*21.29]),d===1?n:r);x.material.side=se,Y(t,ee(3,2,(b,v)=>[d*(31.87-8.23*M(b*W)*M(v*W)),102.39+v*16.87,(b-.5)*42.59*(1-v)]),n),Ve(t,Q(12030313,.38),[[d*31.67,102.77,-20.71],[d*27.56,111.64,0],[d*31.67,102.77,20.71]],.52,8,4)}ye(t,r,64.18,9.34,1.72,0,123.17,0,.78);for(let d=0;d<4;d++)ye(t,10056012,61.48,.4,.42,0,123+d*1.08,1.03);const u=G(t,-11.88,111.13,10.56);u.rotation.x=.683,re(u,Q(8475443,.3),4.12,.63,.21,18);const m=$e(u,X(13025716,.22,.73),3.88,.33,0,.36,0,18),{origin:c,sleeve:h,inner:p}=ks(t,108,o),f=l.map(d=>d.geometry.attributes.position.clone());let i=-1;return d=>{const g=d.step+d.progress,x=V(g),b=V(g-1),v=V(g-2),y=d.crushed?V(+d.crushed):0;if(h.visible=g<1,h.position.set(8.6*x,-35*x,0),h.rotation.z=x*.23,p.position.y=11.02+64.76*b,c.position.set(Z(25.51,-11.88,x),5.71+119.27*x-118.96*v,Z(24.3,10.56,x)),c.rotation.z=.01+.41*M(W*x),m.rotation.x=.41*v,y!==i){i=y;for(let w=0;w<l.length;w++){const q=l[w].geometry.attributes.position,k=f[w];for(let z=0;z<k.count;z++){const C=k.getX(z),S=k.getY(z),D=k.getZ(z),F=V(1-Math.abs(S)*.0194),j=F*F*(3-2*F),A=1-.33*j*y,R=(1.12*M(S*.28)+.91*M(2.27*S+C*.13))*j*y;q.setXYZ(z,C*(1+.092*j*y),S+R,w?(A-1)*21.16+R:D*A+Math.sign(D)*R)}q.needsUpdate=!0,l[w].geometry.computeVertexNormals()}}t.scale.set(1+.06*y,1-.23*y,1-.86*y)}}function V1(e,s){const{root:o,base:t}=st("饮品拆封残件"),n=Q(12030032,.29,.48);if(e===100)re(t,n,13.73,.86,.88,21),ye(t,11686723,9.98,.61,8.37,0,.42,12.86,.28);else if(e===102&&s===0)$e(t,13874036,6.14,5.72,0,2.97,0,19),re(t,7511878,6.08,.95,6.51,18,4.77);else if(e===107&&s===0)Ms(t,2);else if(e===107)qs(t,1.81,18,2)(.71);else if(e===108||e===102){const r=e===108?91:151;ye(t,e===108?ie("heavy"):14998203,r,.68,9.56,0,.51,0,.33,10);for(const a of[-1,1])ye(t,16443850,4.68,.93,10.21,a*r*.5,.65,0,.18)}else return null;return o}const _o=new Map;function A1(e){return _o.has(e)||_o.set(e,Ne(X(16777215,e?.28:.39,e?.71:0,{side:se,vertexColors:!0}))),_o.get(e)}function j1(e,s,o,t){if(s.length<2)return;const n=new Se().copy(e.matrixWorld).invert(),r=new Se,a=new ro,l=[],u=[],m=[],c=[],h=new K,p=new H;for(const d of s){const g=d.geometry,x=g.attributes,b=l.length/3;r.multiplyMatrices(n,d.matrixWorld),a.getNormalMatrix(r);for(let v=0;v<x.position.count;v++)h.fromBufferAttribute(x.position,v).applyMatrix4(r),l.push(h.x,h.y,h.z),h.fromBufferAttribute(x.normal,v).applyNormalMatrix(a),u.push(h.x,h.y,h.z),o.vertexColors&&(x.color?p.fromBufferAttribute(x.color,v):p.set(16777215),p.multiply(d.material.color),m.push(p.r,p.g,p.b));if(g.index)for(const v of g.index.array)c.push(v+b);else for(let v=0;v<x.position.count;v++)c.push(b+v);d.removeFromParent()}const f=new At;f.setAttribute("position",new le(l,3)),f.setAttribute("normal",new le(u,3)),m.length&&f.setAttribute("color",new le(m,3)),f.setIndex(c);const i=Y(e,f,o);t!=null&&(i.userData.part=t)}function R1(e,s,o){if(!s.owner?.startsWith("stock:")||o>1||o===1&&+s.id!=79||+s.id==73||+s.id==104)return e;const t=e.children[0],n=new Map;e.updateWorldMatrix(!0,!0);function r(a,l){if(a.visible){if(l=a.userData.part??l,a.isMesh&&!a.isInstancedMesh&&!a.children.length&&a.material?.isMeshStandardMaterial&&!a.material.transparent&&!a.material.map&&a.geometry.attributes.normal){const u=A1(a.material.metalness>.52),m=u.id+":"+l;n.has(m)||n.set(m,{part:l,m:u,list:[]}),n.get(m).list.push(a)}for(const u of a.children)r(u,l)}}r(t);for(const{list:a,m:l,part:u}of n.values())j1(t,a,l,u);return delete e.userData.setProgress,delete e.userData.update,e}const Oo={73:[[-54,0],[0,54]],74:[[-40,0],[0,40]],75:[[-19,14],[-27,23]],76:[[-73,-34],[-36,-7],[-8,31],[30,58]],77:[[-45,2],[-2,45]],78:[[-8,28],[28,64],[-5,60]],79:[[-28,16],[4,27]],80:[[-1,35],[-31,31],[-35,1]],81:[[-55,-7],[-10,55]],82:[[-62,57],[-63,62],[-56,60]],83:[[-41,-11],[-28,28],[7,42],[-29,29]],84:[[-32,0],[0,30]]};function _1(e){const s=e.dipRemoved??e.removed,o=Oo[e.id].filter((l,u)=>!s.includes(u)),t=Math.min(...o.map(l=>l[0])),n=Math.max(...o.map(l=>l[1])),r=V((n-t)*.296,7.51,28.22),a=e.dipSide===1?1:-1;return{side:a,edge:(a===1?n:-t)-r}}function An(e,s,o=!1){const t=X(16777215,o?.28:.13,.018,{vertexColors:!0,side:se,envMapIntensity:1.42,transparent:!o,opacity:o?1:e===1?.46:.61});return o||(t.depthWrite=!0),t.customProgramCacheKey=()=>"isle38-glaze-"+(o?"piece":"coating"),t.onBeforeCompile=n=>{n.uniforms.uGlazeSag=s,n.vertexShader=`uniform float uGlazeSag;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y-=uGlazeSag*position.x*position.x;
    `),o||(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 R=reflect(-normalize(vViewPosition),normal);
      float broad=pow(max(0.,dot(R,normalize(vec3(.19,.83,-.44)))),16.);
      float pin=pow(max(0.,dot(R,normalize(vec3(-.74,.65,-.12)))),28.);
      outgoingLight+=(broad*.19+pin*.55)*vec3(.99,.84,.66);
      #include <opaque_fragment>
    `))},t}const zt=()=>({p:new K,n:new K,d:0});function Ht(e,s,o){const t=e.d/(e.d-s.d);return o.p.lerpVectors(e.p,s.p,t),o.n.lerpVectors(e.n,s.n,t).normalize(),o.d=0,o}function L1(e,s,o,t,n,r,a,l){const u=[],m=[],c=[],h=[],p=ce(t.seed+o*8843),f=t.sauce===1,i=new H(f?14387752:5379334),d=new H(f?16763990:11749910),g=new H,x=new Se().copy(e.matrixWorld).invert(),b=new Se,v=new ro,y=zt(),w=zt(),q=zt(),k=zt(),z=zt(),C=new K,S=new K,D=new K,F=t.seed%67*.24;function j(L){const{p:_,n:T,d:$}=L,E=V($*.162),O=.05+E*(.15+.043*P(.51*_.z+.29*_.y));u.push(_.x+T.x*O,_.y+T.y*O,_.z+T.z*O),m.push(T.x,T.y,T.z),g.copy(i).lerp(d,.56-.39*E+.12*M(.51*_.z+.33*_.x)).multiplyScalar(.79+p()*.35),c.push(g.r,g.g,g.b)}function A(L,_,T){if(L.n.y+_.n.y+T.n.y<-.93||(j(L),j(_),j(T),n===0||L.n.y+_.n.y+T.n.y<1.29))return;const $=.5*D.crossVectors(C.subVectors(_.p,L.p),S.subVectors(T.p,L.p)).length(),E=Math.floor($*(f?.066:.019)*(n===2?1:.44)+p());for(let O=0;O<E;O++){const oe=Math.sqrt(p()),te=p(),fe=(1-oe)*L.p.x+oe*(1-te)*_.p.x+oe*te*T.p.x,we=(1-oe)*L.p.y+oe*(1-te)*_.p.y+oe*te*T.p.y,me=(1-oe)*L.p.z+oe*(1-te)*_.p.z+oe*te*T.p.z;h.push([fe,we+.32,me])}}function R(L,_,T){A(L,Ht(L,_,k),Ht(L,T,z))}function N(L,_,T){const $=Ht(_,T,k),E=Ht(L,T,z);A(L,_,$),A(L,$,E)}if(s.traverseVisible(L=>{if(!L.isMesh||L.isInstancedMesh||L.material.transparent||L.material.metalness>.68)return;const _=L.geometry,T=_.attributes.position,$=_.attributes.normal,E=_.index?.array;if(!$)return;b.multiplyMatrices(x,L.matrixWorld),v.getNormalMatrix(b);function O(te,fe){const we=E?E[fe]:fe,me=te.p.fromBufferAttribute(T,we).applyMatrix4(b);te.d=l*me.x-a+.22*(me.y-10)+1.65*M(.49*me.z+F)+1.47*P(.144*me.y+.31*me.z)+.52*M(.81*me.z+.54*me.y),te.n.fromBufferAttribute($,we).applyNormalMatrix(v)}const oe=Math.min(E?.length||T.count,_.drawRange.count);for(let te=0;te<oe;te+=3)switch(O(y,te),O(w,te+1),O(q,te+2),(y.d>0?1:0)+(w.d>0?2:0)+(q.d>0?4:0)){case 1:R(y,w,q);break;case 2:R(w,q,y);break;case 4:R(q,y,w);break;case 3:N(y,w,q);break;case 5:N(q,y,w);break;case 6:N(w,q,y);break;case 7:A(y,w,q);break}}),!u.length)return;const B=G(e);B.name=f?"金蒜蓉 · 挂汁":"柚子醋 · 挂汁";const U=new At;if(U.setAttribute("position",new le(u,3)),U.setAttribute("normal",new le(m,3)),U.setAttribute("color",new le(c,3)),Y(B,U,An(t.sauce,r),0,0,0,3),h.length){const L=f?[16768903,14917933,16772529,7705639,16170051,15239446]:[13594923,16763476,12801058];ge(B,An(t.sauce,r,!0),h.length,_=>{const T=(f?.68:.46)*(.66+p());return[...h[_],T,T*.78,T*(1.12+p()),.36*p(),W*p(),.55*p(),L[_%L.length]]},n===2?6:5,4)}B.matrix.multiplyMatrices(new Se().copy(s.matrixWorld).invert(),e.matrixWorld),B.matrixAutoUpdate=!1,s.add(B)}function B1(e,s,o){if(!s.sauce||!Oo[s.id]||s.removed.length>=Oo[s.id].length)return e;const t=e.children[0],{edge:n,side:r}=_1(s),a={value:0};e.updateWorldMatrix(!0,!0);const l=[];t.traverseVisible(u=>{u.userData.part!=null&&l.push(u)});for(const u of l)L1(t,u,u.userData.part,s,o,a,n,r);if(+s.id==73){const u=e.userData.update,m=e.userData.lift;e.userData.lift=c=>{m?.(c),a.value=c*10.65*(.0177/.95)**2},e.userData.update=(c,h)=>{u(c,h),a.value=(+c.held||0)*10.65*(.0177/.95)**2},e.userData.update(s,0)}return e}const $t={x:-26,z:-6.2,r:2.73},zs=e=>11.33+124.34*e;function I1(e){const{x:s,z:o}=$t,t=G(e,s,0,o);t.name="伸缩吸管",t.userData.handle="sipper";const n=X(12796464,.318,.046),r=X(16770228,.351),a=X(7090209,.475),l=X(14076595,.254,.702),u=G(t),m=qe(u,l,[[0,1.62],[0,2.13],[1,2.13],[1,1.59],[0,1.62]],24);m.name="吸管内芯",qe(u,n,[[.01,1.69],[.04,2.1],[.24,2.42],[4.4,2.36],[4.6,2.19],[4.63,1.94]],22),re(u,r,2.37,.14,3.29,24),Ve(t,r,[[0,137,0],[0,146,0],[-1,150,.15],[-4,153,.84],[-9,156,1.41],[-18,161,3.33],[-28,166,5.7]],2.71,22,19);const h=G(t,-28,166,5.7);h.quaternion.setFromUnitVectors(ne(0,1,0),ne(-10,5,2.37).normalize()),qe(h,n,[[-12.9,2.52],[-12.7,2.78],[.21,2.78],[.43,2.58],[.45,2.1],[-5,2.1]],24),$e(h,a,2.19,.24,0,-.98,0,20),re(h,r,2.76,.17,-8.82,24),re(h,r,2.76,.15,-9.75,24),qe(t,n,[[133,2.18],[133.24,2.7],[134.33,2.78],[147,2.79],[148,2.3]],24),re(t,l,2.73,.27,136.74,24);const p=X(0,1);return p.visible=!1,Y(t,new Ts(7.6,36,3,8),p,-13,154,2.34).quaternion.copy(h.quaternion),{root:t,pose(i){u.position.y=i,m.scale.y=Math.max(1,137-i)}}}function N1(e){let s;return o=>{const t=o.sipper!=null;t&&!s&&(s=I1(e)),s&&(s.root.visible=t,t&&s.pose(zs(o.sipper)))}}function Lo(e,s,o,t,n,r,a,l,u=.19){const m=new Us(o,{depth:t,bevelEnabled:l>0,bevelThickness:u,bevelSize:u,bevelSegments:1,curveSegments:l===2?24:10});return m.rotateX(-W/2),Y(e,m,s,n,r,a)}function Bo(e,s,o,t){const n=new Ws;return n.absellipse(e,s,o,t,0,I,!0),n}function T1(e,s){const o=Q(13224905,.23,.81),t=Q(6842723,.29,.64),n=Q(9145480,.31,.74),r=[20,36,72][s];qe(e,o,[[116.9,26.86],[118.5,27.41],[119.3,27.8],[121.3,27.82],[122.14,27.16],[122.21,26.39],[121.7,25.72],[120.61,25.47],[118.8,24.94],[118.41,23.7],[119.38,23.25],[119.6,22.47]],r),re(e,t,24.68,.52,118.77,r);const a=new go;a.absarc(0,0,22.67,0,I,!1),a.holes.push(Bo(-13.2,0,7.77,9.68)),Lo(e,o,a,.43,0,119.05,0,s);const l=G(e,-5.66,119.52,0);l.name="压舌";const u=new go;u.absellipse(-7.6,0,7.13,9.07,0,I,!1),Lo(l,n,u,.33,0,-.47,0,s,.16),Ue(l,o,-7.5,-.28,0,5.6,.48,7.41,s?18:9);const m=Ue(e,X(5839899,.28,.17,{transparent:!0,opacity:.54}),-13.26,118.021,0,7.84,.16,9.61,20,10),c=ge(e,X(16767657,.15,.09,{transparent:!0,opacity:.68}),s?17:6,i=>{const d=I*i/17,g=i%2?6.17:5.8;return[-13.23+P(d)*g,118.94+.98*M(d),M(d)*g*1.16,.72,.68,.75]},5,11);re(e,t,8.33,.36,119.72,r,-13.2).scale.set(.92,1.14,1);const p=G(e,-.71,120.96,0);p.name="拉环",p.userData.handle="tab";const f=new go;if(f.moveTo(-7.25,-3.14),f.quadraticCurveTo(-8,-.04,-7.25,3.14),f.quadraticCurveTo(-4.3,6.2,.68,5.91),f.bezierCurveTo(4.73,5.44,5.28,7.01,11.51,7.13),f.bezierCurveTo(21.42,7.08,21.45,-7.1,11.42,-7.12),f.bezierCurveTo(6.63,-7.16,4.51,-5.13,.68,-5.85),f.quadraticCurveTo(-4.13,-6.11,-7.25,-3.14),f.holes.push(Bo(11.77,0,5.05,4.74)),f.holes.push(Bo(0,0,3.29,3.72)),Lo(p,o,f,.73,0,-.34,0,s,.27),$e(e,t,2.12,1.71,-.71,120.56,0,12),Ue(e,o,-.71,121.68,0,2.89,.63,2.89,s?16:8),s>0){re(p,n,5.77,.44,.49,r,11.77),re(p,o,5.33,.35,.68,r,11.77);for(const i of[1,-1])Ve(e,n,[[1.3,119.87,9.66*i],[8.8,119.88,12.21*i],[14.38,119.86,9.42*i]],.43,11,4)}return i=>{const d=i.step>0?1:V(i.progress||0);m.visible=d>.23,c.visible=d>.49&&i.ml>282,l.rotation.z=V((d-.18)/.58)*1.18,p.rotation.z=d<.78?d*1.61:1.26-(d-.78)*4.87}}function W1(e,s,o){const t=[19,36,72][o],n=Q(13224905,.24,.84),r=G(e);qe(r,n,[[4.71,0],[4.5,11.4],[3.27,16.83],[1.1,21.82],[.11,22.59],[.06,23.58],[.47,24.38],[2.8,25.41],[3.64,26.97],[5.35,28.75],[7.08,30.27],[8.34,30.85],[10.63,31.12]],t);const a=o===2?18:o?8:2,l=Array.from({length:a+1},(x,b)=>[13+90*b/a,31.19]),u=_e([[9.28,31.03],...l,[106,31.05],[108.6,30.46],[111.83,28.65],[114.24,27.11],[117.78,26.91]],t,-W),m=u.getAttribute("position"),c=u.getAttribute("uv");for(let x=0;x<m.count;x++)c.setY(x,(m.getY(x)-9.3)/108.48);Y(r,u,pn(101,.29,.32));const h=_e([[117.95,26.24],[111.5,27.87],[105,30.21],...l.map(([x])=>[x,30.21]).reverse(),[11,30.21],[6,25.6],[5,.08]],t,-W);Y(r,h,Q(6381145,.38,.69));const p=T1(r,o),f=[u,h],i=f.map(x=>x.attributes.position.clone());let d=0;const g=It(r,s,o,()=>31.2,16,102,104);return x=>{p(x),g&&(g.visible=!x.crushed);const b=x.crushed?V(+x.crushed):0;if(b!==d){for(let v=0;v<f.length;v++){const y=f[v],w=y.attributes.position,q=i[v];for(let k=0;k<q.count;k++){const z=q.getX(k),C=q.getY(k),S=q.getZ(k),D=Math.atan2(S,z),F=V((C-13)/90),j=Math.sqrt(Math.max(0,M(W*F)))*b,A=M(10*W*F+.86*M(3*D))*.15,R=1+j*(A-.12+.242*P(3*D+F*W)+.097*M(9*D+.42*F));w.setXYZ(k,z*R+3.5*j,C+j*(5.1*M(6*D+3*F)+2.9*P(2*D+6*F)),S*R-2.84*j)}w.needsUpdate=!0,y.computeVertexNormals(),y.computeBoundingSphere()}d=b}r.scale.set(1+.08*b,1-.74*b,1+.06*b)}}const jn=`
varying vec3 vBox;
varying vec3 vLocalN;
varying vec3 vBasisX;
varying vec3 vBasisY;
varying vec3 vBasisZ;
`,U1=`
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
`,Y1=`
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
`;function H1(e){const s=X(15072252,.089,.02,{transparent:!0}),o=new he,t=new he,n=new K(.501,.482,.486).multiplyScalar(e);return s.customProgramCacheKey=()=>"isle38-ice-optics",s.onBeforeCompile=r=>{r.uniforms.uWetLevel={value:o},r.uniforms.uBath={value:t},r.uniforms.uIceNoise={value:rt()},r.uniforms.uIceSize={value:n},r.vertexShader=jn+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vBox=position;
      vLocalN=normal;
      vBasisX=normalize(modelViewMatrix[0].xyz);
      vBasisY=normalize(modelViewMatrix[1].xyz);
      vBasisZ=normalize(modelViewMatrix[2].xyz);
    `),r.fragmentShader=jn+r.fragmentShader.replace("void main() {",U1+`
void main() {`).replace("#include <opaque_fragment>",Y1)},{material:s,plane:o,tint:t,side:e}}function E1(){const e=rr(!0),s=X(16777215,.273,0,{map:e,bumpMap:e,bumpScale:134e-6,envMapIntensity:1.026});return s.customProgramCacheKey=()=>"isle38-lime-cut",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},s}function G1(e,s,o=2){const t=G(e);t.name="青柠薄轮";const n=[21,32,54][o],r=ce(s.seed+491)()*I,a=(c,h,p)=>{const f=Math.atan2(c,p),i=1+.0046*M(3*f+r)+.0029*P(7*f);return[c*i,h+p*.003+.047*M(f*4+r),p*i]},l=_e([[-2.62,21.35],[-2.64,22.2],[-2.02,22.69],[.3,22.78],[1.91,22.63],[2.67,22.18],[2.62,21.35]],n);Y(t,io(l,a),ae(7446819,{grain:.43,wet:.43,dots:.34,rough:.347,scale:1.44}));const u=[],m=[[1.89,2.767],[4.12,2.847],[12,2.928],[18.08,2.771],[20.68,2.713],[21.35,2.62]];for(const c of[-1,1]){const h=[0,c*2.6,0],p=[],f=[.5,.5];for(const[i,[d,g]]of m.entries())for(let x=0;x<n;x++){const b=x*I/n;h.push(...a(d*M(b),g*c,d*P(b))),f.push(.5+M(b+r)*d/44,.5+P(b+r)*d/44);const v=i*n+1+x,y=i*n+1+(x+1)%n;i===0?p.push(0,v,y):p.push(v-n,v,y-n,y-n,v,y)}u.push(Ge(h,c<0?p.reverse():p,f))}return xe(t,E1(),u),s.id===98&&t.traverse(c=>{c.isMesh&&(c.material.userData.shared&&(c.material=c.material.clone(),delete c.material.userData.shared),c.material.transparent=!0,c.material.forceSinglePass=!0,c.material.depthWrite=!0,c.renderOrder=3.28)}),t}function X1(e,s,o){const t=G(e);t.name="冰块";const n=ce(s),r=23.2+1.3*n(),a=new Tn(r,r*.96,r*.97,o===2?2:1,2.24);io(a,(u,m,c)=>{const h=Math.max(0,(u+m+c-r*.94)/3);return[u-h+.19*M(.34*m+.53*c),m-h+.21*M(.42*u+.36*c),c-h+.18*P(.49*m+.27*u)]});const l=H1(r);if(t.contact=l,Y(t,a,l.material,0,0,0,8.24).userData.seatGlass=!0,Y(t,a,ie("back",!0),0,0,0,2),o){ge(t,ie("bubble"),o===2?17:7,m=>{const c=n()*16-8,h=.17+n()*.45;return[n()*7-3.5,c,n()*7-3.5,h,2*h+n()*.9,h,.17,1.4*n(),.24]},5,4);const u=ee(7,3,(m,c)=>[m*15.28-7.14,(c-.5)*(1-m)*9.31+3.72*m+n()*1.42,4.14*P(m*3+c*.74)]);Y(t,u,X(16777215,.27,.06,{transparent:!0,opacity:.14,side:se}),0,0,0,3),xe(t,ie("rim"),[We([[-8.4,10.8,-9.7],[-9.06,11.22,.4],[-8.36,10.8,9.47]],.38,6,4),We([[8.75,10.86,-8.66],[.08,11.22,-9.31],[-8.4,10.8,-9.7]],.37,6,4)],5)}if(o>0){const u=X(13099756,.167,.066,{transparent:!0,opacity:.183});xe(t,u,[We([[-9.52,9.81,10.14],[-.62,11.18,10.68],[7.54,10.07,9.56]],.42,8,5),We([[-10.09,9.73,9.52],[-11.16,.32,10.29],[-9.97,-9.64,9.61]],.45,8,5),We([[9.91,-9.71,9.44],[10.78,.81,9.39],[8.69,8.47,9.12]],.32,8,5)],9)}return t}function O1(e){const s=e.node.quaternion;e.axes[0].set(1,0,0).applyQuaternion(s),e.axes[1].set(0,1,0).applyQuaternion(s),e.axes[2].set(0,0,1).applyQuaternion(s)}function oo(e,s){const o=e.axes,t=e.half;return Math.abs(o[0].dot(s))*t[0]+Math.abs(o[1].dot(s))*t[1]+Math.abs(o[2].dot(s))*t[2]+2.21}function $1(e,s,o){const t=e.node.position,n=s.node.position;if(o.subVectors(n,t),o.lengthSq()>1640)return;let r=1/0,a,l;for(let m=0;m<6;m++){const c=m<3?e.axes[m]:s.axes[m-3],h=o.dot(c),p=oo(e,c)+oo(s,c)-Math.abs(h);if(p<=0)return;p<r&&(r=p,a=c,l=h>0?1:-1)}const u=.505*r*l;t.addScaledVector(a,-u),n.addScaledVector(a,u)}function Z1(e,s,o){const t=e.node.position,n=e.axes,r=t.x-$t.x,a=t.z-$t.z;if(t.y<s-21||r*r+a*a>576)return;const l=(137+s)/2,u=t.y-l,m=137-l;let c=1/0,h=0,p=0,f=0;for(let i=0;i<8;i++){if(i<3)o.copy(n[i]);else if(i<6){const v=n[i-3];o.set(-v.z,0,v.x)}else i===6?o.set(r,0,a):o.set(0,1,0);const d=o.lengthSq();if(d<1e-5)continue;o.multiplyScalar(1/Math.sqrt(d));const g=r*o.x+u*o.y+a*o.z,b=$t.r*Math.sqrt(Math.max(0,1-o.y*o.y))+m*Math.abs(o.y)+oo(e,o)-Math.abs(g);if(b<=0)return;if(b<c){const v=g<0?-1:1;c=b,h=o.x*v,p=o.y*v,f=o.z*v}}t.x+=h*c,t.y+=p*c,t.z+=f*c}function K1(e,s,o,t,n){const r=e.node.position,a=e.axes,l=e.half;for(let u=0;u<8;u++){n.copy(r);for(let h=0;h<3;h++)n.addScaledVector(a[h],(u>>h&1?1:-1)*l[h]);if(n.y>t+3&&e.falling)continue;const m=be(s,n.y)-2.48,c=Math.hypot(n.x,n.z);c>m&&(r.x-=n.x*(1-m/c),r.z-=n.z*(1-m/c)),n.y<o+2.35&&(r.y+=o+2.35-n.y),n.y>t-2.31&&!e.falling&&(r.y-=n.y-t+2.31)}}function J1(e,s,o,t,n,r){const a=e.node.position;if(n.subVectors(a,s.position),n.lengthSq()>1960)return;let l=1/0;const u=r||n.y>0?1:-1;for(let m=0;m<9;m++){if(m<3?t.copy(e.axes[m]):m===3?t.copy(o):m<7?t.crossVectors(o,e.axes[m-4]):m===7?t.copy(n).addScaledVector(o,-n.dot(o)):t.set(0,1,0),t.lengthSq()<1e-6)continue;t.normalize();const c=t.dot(o),h=n.dot(t),f=3.34*Math.abs(c)+22.91*Math.sqrt(Math.max(0,1-c*c))+oo(e,t);if(Math.abs(h)>=f)return;Math.abs(t.y)>.003&&(l=Math.min(l,(f-Math.sign(t.y)*u*h)/Math.abs(t.y)))}a.y+=Math.min(7.3,l+.041)*u}function Q1(e,s,o){const t=[];let n,r;const a=nt(s).min,l=nt(s).max,u=ce(s.seed+467),m=s.id===98?-.824+u()*.19:u()*I,c=ne(),h=ne(),p=ne(),f=new H;return(i,d=0)=>{const g=Math.min(3,i.ice||0);if(!t.length&&!n&&!i.lime&&!g)return;const x=r==null?0:Math.min(.09,Math.max(0,d-r)),b=r==null;r=d;const v=Ye(i)*1e3,y=M(i.tilt||0),w=P(i.tilt||0),q=i.pulse||0,k=i.swirl||0;if(i.lime&&!n&&(n=G1(e,i,o)),n){n.visible=!!i.lime;const D=!!i.limeSettled,F=V(v/Math.max(.27,w),a,l),j=V((F-a-(D?30:32))/(D?42:38)),A=j*j*(3-2*j),R=g&&!D?30.7:5.14,N=V(F-(g?38.74:7.2),a+5.32,l-13),B=1-V((i.dropLime||0)/.42),U=.049+(g?1.27:.43)*A;n.rotation.set(U+.017*M(d*1.5),.12+.036*M(d*.8),.05-.984*A+.11*k-.17*y),h.set(0,1,0).applyQuaternion(n.quaternion);const L=22.96*Math.sqrt(Math.max(0,1-h.y*h.y))+3.13*Math.abs(h.y),_=V(Z(a+R,N,A),a+L+.19,l-L-.35);n.position.set(16.37*A+.34*M(d*1.1),Z(l+28,_,B*B),.18+8.64*A);for(let T=0;T<32;T++){const $=(T>>1)*I/16;c.set(M($)*22.83,(T%2?1:-1)*2.92,P($)*22.83).applyQuaternion(n.quaternion).add(n.position);const E=Math.hypot(c.x,c.z),O=be(i,c.y)-.22;E>O&&(n.position.x-=c.x*(1-O/E),n.position.z-=c.z*(1-O/E))}}for(;t.length<g;){const D=t.length,F=X1(e,i.seed+3+D*113,o),j=F.contact.side*.5;t.push({node:F,axes:[ne(),ne(),ne()],half:[j-2.24,j*.96-2.24,j*.97-2.24],velocity:ne(),target:ne(),falling:!1})}const[z,C]=i.hit;f.set(dt(i));const S=i.ml>0?1-(i.liquid[98]||0)/i.ml:0;for(let D=0;D<t.length;D++){const F=t[D],j=F.node;if(j.visible=D<g,D>=g)continue;const A=(n?.visible?[1.065,-1.065,W][D]:m+D*I/Math.max(g,2))+k*(i.id===98?.226:.37)+.037*P(d*.98+D),R=g===1?7:Math.min(16.36,be(i,v)-14.47);let N=M(A)*R,B=P(A)*R;const U=(v-y*N-[8.34,8.67,9.49][D])/Math.max(.28,w),L=i.id===98?V((v-58)/40)*(D===0?-.36:D===1?3.72:-2.49):0,_=V(U+L+1.13*M(d*2.04+D*4)*q,a+12.3,l-12.4),T=V(1-Math.hypot(N-z*1e3,B-C*1e3)/31)*q;N+=(N-z*1e3)*T*.53,B+=(B-C*1e3)*T*.53;const $=1-V(((i.dropIce||0)-.056*(2-D))/.42);if(F.falling=$<1,F.target.set(N,Z(l+21+D*5,_,$*$),B),b||F.falling)j.position.copy(F.target);else if(x>0){const O=Math.ceil(x/.016);for(let oe=0;oe<O;oe++){const te=x/O;F.velocity.addScaledVector(c.subVectors(F.target,j.position),te*224),F.velocity.multiplyScalar(Math.exp(-te*14)),j.position.addScaledVector(F.velocity,te)}}const E=i.id===98?V((v-59)/43)*V(1-2*Math.abs(y)):0;j.rotation.set(.116*M(A)+.07*q+E*(D===0?.23:D===1?.144:-.188),.17*P(2.13*A)+1.57*D+.08*k+E*(D===0?.192:D===1?-.552:.392),.18*P(A)-.24*y+.073*M(2.16*A)+E*(D===0?.241:D===1?-.197:.148)),O1(F)}for(let D=0;D<8;D++){for(let F=0;F<g;F++){const j=t[F];for(let A=F+1;A<g;A++)$1(j,t[A],c);i.id===98&&i.sipper!=null&&Z1(j,zs(i.sipper),c),n?.visible&&J1(j,n,h,c,p,i.limeSettled&&!i.dropLime)}for(let F=0;F<g;F++)K1(t[F],i,a,l,c)}for(let D=0;D<g;D++){const F=t[D],j=F.node.position,A=F.node.contact,R=F.axes;c.set(y,w,0),A.plane.set(c.dot(R[0]),c.dot(R[1]),c.dot(R[2]),v-y*j.x-w*j.y),A.tint.set(f.r,f.g,f.b,.14+.46*V(S*1.48))}}}function ei(e,s,o){const t=new Tr().replay(e),n=new Rt(t.bytes,t.n,t.n);return n.magFilter=n.minFilter=_t,n.generateMipmaps=!1,n.needsUpdate=!0,s.foamMap=n,o.userData.drawn={film:t,update(){n.needsUpdate=!0}},n}const ti=`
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
`;let Te;function Ss(){if(Te)return Te;const e=128,s=new Uint8Array(e*e*4),o=ce(658134),t=l=>{const u=Float32Array.from({length:l*l},o),m=c=>c*c*(3-2*c);return(c,h)=>{const p=c*l/e,f=h*l/e,i=Math.floor(p),d=Math.floor(f),g=m(p-i),x=m(f-d),b=(i+1)%l,v=(d+1)%l;return(u[d*l+i]*(1-g)+u[d*l+b]*g)*(1-x)+(u[v*l+i]*(1-g)+u[v*l+b]*g)*x}},n=t(5),r=t(13),a=t(39);for(let l=0,u=0;l<e;l++)for(let m=0;m<e;m++)s[u++]=255*(.69*n(m,l)+.229*r(m,l)+.081*a(m,l)),s[u++]=255*(.58*r(l,m)+.31*a(l,m)+.11*o()),s[u++]=255*(.47*a(m,l)+.53*o()),s[u++]=o()<.056?124+131*o():0;return Te=new Rt(s,e,e),Te.wrapS=Te.wrapT=Un,Te.minFilter=en,Te.magFilter=_t,Te.generateMipmaps=!0,Te.userData.shared=!0,Te.needsUpdate=!0,Te}const oi=`
  uniform sampler2D cremaCells;
  float plume(vec2 p,float w,float depth,float cusp){
      float rise=sqrt(abs(p.x)+.0009)*cusp;
      return length(vec2(p.x,(p.y+rise)*depth))-w;
  }
  float stroke(float d,float border){
     return 1.-smoothstep(-border,border,d);
  }
`,ni=`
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
`,si=`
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
`;function ri(e){e.uniforms.cremaCells={value:Ss()},e.fragmentShader=oi+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)}function ai(e,s,o,t){const n=qt(e,v=>{if(v.userData.fx)return!1;for(let y=v;y&&y!==e;y=y.parent)if(!y.visible)return!1;return!0},t,v=>{if(v.parent.name==="液体"||v.parent.name==="奶沫")return!1}),r=Ye(o)*1e3,a=be(o,r);if(Math.abs(t)>=a||!o.ml)return n;const l=v=>Math.sqrt(Math.max(0,be(o,v)**2-t*t)),u=V(1-o.reserve/44),m=.681+4.08*u,c=nt(o).min,h=r-m,p=new H(5776398),f=new H(13077330),i=new H(16772566),d=p.clone().lerp(f,.413*u),g=[],x=ee(48,50,(v,y)=>{const w=c+(h-c)*Math.min(1,y*1.25),q=(2*v-1)*l(w),k=V((y-.8)*5),z=V(1-(q*q+t*t)/(a*a)),C=r+.247+1.46*z*(.32+.88*u),S=.111*Math.sin(q*.138)+.047*Math.sin(q*.41),D=d.clone().lerp(f,.25*y).lerp(i,V((k-.179+S)*1.56));return g.push(D.r,D.g,D.b),[q,w+(C-w)*k,t+.002]});x.setAttribute("color",new le(g,3));const b=Y(s,x,X(16777215,.487,0,{vertexColors:!0,side:se}));return b.name="卡布奇诺 · 液体截面",{...n,level:r}}function Rn(e,s,o,t,n){const r=P(t),a=M(t);if(a<1e-6)return W*e*e*V(n-s,0,o-s)*.001;const l=V((n-o*r)/a,-e,e),u=V((n-s*r)/a,-e,e),m=f=>e*e*Math.acos(-f/e)+f*Math.sqrt(Math.max(0,e*e-f*f)),c=f=>-2/3*Math.max(0,e*e-f*f)**1.5,h=m(l),p=(n/r-s)*(m(u)-h)-a/r*(c(u)-c(l));return .001*(h*(o-s)+p)}function ii(e,s,o,t,n,r){const a=s-1.88,l=4.19,u=W*a*a*(o-l)*.001,m=[],c=[];function h(k,z){const C=m.length/3;for(let S=0;S<=k;S++){const D=C+2*S;if(m.push(0,0,0,0,0,0),S===k)break;z?c.push(D,D+1,D+2,D+1,D+3,D+2):c.push(D,D+2,D+1,D+1,D+2,D+3)}return C}const p=h(r,!0),f=h(r/2,!0),i=h(r/2,!1),d=Ge(m,c);d.boundingSphere=new Gn(new K(0,o/2,0),s+o);const g=X(n,.223,0,{side:se,envMapIntensity:1.25}),x=Y(e,d,g,0,0,0,7);x.name="配方小壶液体",x.userData.top=i;const b=Y(e,ee(5,7,()=>[0,0,0]),g,0,0,0,8);b.name="配方小壶导流口",b.frustumCulled=!1;let v=-1,y=0;function w(k){if(v===k)return y;v=k;let z=0,C=W*.49991;for(let S=0;S<19;S++){const D=(z+C)/2,F=o*P(D)-a*M(D);Rn(a,l,o,D,F)>k?z=D:C=D}return y=(z+C)/2,y}function q(k,z,C=0){if(x.visible=z>1e-4,b.visible=x.visible&&C>.005,!x.visible)return;const S=M(k),D=P(k);let F=o*D-a*S;if(k<1e-6)F=l+V(z/u)*(o-l);else if(!b.visible){let B=l*D-a*S,U=F;for(let L=0;L<19;L++){const _=(B+U)/2;Rn(a,l,o,k,_)>z?U=_:B=_}F=(B+U)/2}const j=S<1e-6?1:V((F-l*D)/(S*a),-1,1),A=Math.acos(j),R=d.attributes.position;for(let B=0;B<=r;B++){const U=Z(A,I-A,B/r),L=a*P(U),_=a*M(U),T=V((F-S*L)/D,l,o);R.setXYZ(p+2*B,L,l,_),R.setXYZ(p+2*B+1,L,T,_),!(B>r/2)&&(R.setXYZ(f+2*B,L,l,-_),R.setXYZ(f+2*B+1,L,l,_),R.setXYZ(i+2*B,L,T,-_),R.setXYZ(i+2*B+1,L,T,_))}if(R.needsUpdate=!0,d.computeVertexNormals(),!b.visible)return;const N=b.geometry.attributes.position;for(let B=0;B<=5;B++){const U=B/5,L=Z(-a+.63,t-.46,U),_=o-.26+.48*M(U*W);for(let T=0;T<=7;T++){const $=I*T/7;N.setXYZ(T*6+B,L,_+C*P($),C*M($))}}N.needsUpdate=!0,b.geometry.computeVertexNormals()}return{angle:w,fill:q}}const Cs=Ne(X(16775925,.196));Cs.userData.finish="cup";function ci(e,s,o){const t=[18,42,88][o],n=Cs,r=Q(3234388,.225);r.userData.finish="porcelain";const a=Q(12355138,.24,.59),l=ue[s.id].profile;qe(e,n,[[3.02,0],[3.01,16.75],[1.16,18.54],[.14,18.67],[.04,23.46],[.47,24.62],[2.13,25.41],[4.78,25.97],[6.36,29.13],[9.4,34.32],[14.1,38.57],[20.13,42.54],[28.41,45.83],[39.72,47.83],[51.4,48.1],[60.84,47.83],[63.73,47.51],[64.76,46.82],[65.19,45.88],[64.94,44.75],...[...l].reverse(),[7,0]],t),re(e,r,47.83,.72,59.79,t),re(e,a,47.88,.31,58.06,t),o&&(re(e,r,25.02,.54,1.76,t),re(e,r,11.37,.61,2.98,t),Ve(e,r,[[-7.86,2.89,1.31],[-4.18,2.89,-1.45],[.91,2.89,.95],[6.11,2.89,-.85]],.81,12,6));const u=[[45.47,51.04,0],[55.83,53.27,0],[68.12,53.42,0],[75.37,47.28,0],[76.04,37.59,0],[70.83,28.77,0],[60.51,22.41,0],[49.92,19.08,0],[40.31,18.12,0]],m=new jt(u.map(x=>new K(...x))),c=[16,30,46][o],h=[8,12,20][o],p=ee(c,h,(x,b)=>{const v=m.getPoint(x),y=m.getTangent(x),w=1.36*Math.abs(x*2-1)**7,q=I*b,k=4.33+w+.28*P(9*x);return[v.x+k*M(q)*y.y,v.y-k*M(q)*y.x,6.48*P(q)*(1+.18*w)]},!0),f=p.attributes.normal,i=new K,d=new K;for(let x=0;x<=c;x++){const b=x+h*(c+1);i.fromBufferAttribute(f,x).add(d.fromBufferAttribute(f,b)).normalize(),f.setXYZ(x,i.x,i.y,i.z),f.setXYZ(b,i.x,i.y,i.z)}const g=Array.from(p.index.array);for(let x=1;x<h-1;x++){const b=x*(c+1),v=(x+1)*(c+1);g.push(0,v,b,c,c+b,c+v)}p.setIndex(g),Y(e,p,n)}function li(e,s,o){const t=[16,36,72][o],n=ue[s.id].profile;mo(e,+s.id,[[11.92,.001],[12.37,10.89],...n.map(([a,l])=>[a,l+1.88])],t,o);const r=_e([[3.41,.01],[3.1,18.53],[1.37,22.59],[.45,27.74],[.24,31.89],[1.09,34.04],[4.36,37.22],[9.08,40.19],[17.28,43.31],[27.44,44.92],[45.63,45.85],[72.78,45.05],[83.95,44.36],[86.46,43.03],[87,42.52]],t);Y(e,r,ie("wall"),0,0,0,12),o&&(Y(e,r,ie("back",!0),0,0,0,1),re(e,ie("heavy"),31.57,.96,1.38,t,0,0,3),It(e,s,o,a=>45.68-.0015*(a-51)**2,26,74,85))}function fi(e,s,o){const t=+s.id,n=[20,40,80][o],r=G(e);r.name="奶沫";const a=new he,l={value:0},u=ce(s.seed+13),m=X(16770755,.426,0),c=t===104&&s.craft?ei(s.craft,m,r):null;m.customProgramCacheKey=()=>c?"isle38-etched-2":"isle38-microfoam-7-"+t,m.onBeforeCompile=i=>{i.uniforms.uFroth={value:a},c&&(i.uniforms.film38={value:c},i.uniforms.sipWake=l,i.fragmentShader=`uniform sampler2D film38;uniform float sipWake;
`+i.fragmentShader),i.vertexShader=`varying vec2 vHead;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHead=position.xz;
    `),i.fragmentShader=`varying vec2 vHead;uniform vec4 uFroth;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
      ${c?ti:t===104?ni:si}
      diffuseColor.rgb=head*(1.-thin*.25);
    `),ri(i)};const h=ee(n,o===2?14:6,(i,d)=>[M(i*I)*d,1.46*(1-d*d)+.07*M(9*i)*d,P(i*I)*d],!0);if(Y(r,h,m).userData.preserved=!s.owner?.startsWith("stock:"),o){const i=X(16777215,.36,0,{vertexColors:!0});ge(r,i,o===2?188:61,d=>{const g=.78+u()*.21,x=u()*I,b=.00183+u()**3*(t===104?.0089:.0067);return[g*M(x),1.46*(1-g*g),g*P(x),b,.143+.21*u(),b,0,0,0,t===104?[13932115,10705961,14196837,8405794][d%4]:[5075241,9151288,11583081,5073434][d%4]]},6)}const p=G(e),f=Ye({...s,ml:ue[t].ml+ue[t].recipe.ml,tilt:0})*1e3;return Y(p,ee(n,3,(i,d)=>{const g=i*I,x=f+1.22*M(3*g)+.33*M(13*g)-(.76+.74*P(12*g))*d,b=be(s,x)-.148;return[b*M(g),x,b*P(g)]}),ae(t===104?13345395:11190906,{rough:.59,grain:.5,dots:.44,extra:{side:se}})),(i,d,g)=>{const x=1-i.reserve/ue[t].recipe.ml;a.set(x,i.sipCount,d,s.seed%32/32),l.value=i.pulse||0,r.visible=i.ml>2&&!i.removed?.includes(0)&&Math.abs(i.tilt)<.024&&(t===104||x>.06),p.visible=!!i.sipCount&&x>.5,r.position.y=g+.247;const b=t===104?be(i,g+.247)+.124:be(i,g)-.17;r.scale.set(b,t===104?.32+.88*x:.64,b)}}function ui(e,s,o,t){const n=G(e),r=s.seed*.0164+2.64*t,a=ae(16777215,{rough:.29,grain:.23,wet:.43,dots:.11,scale:1.3,extra:{vertexColors:!0}}),l=(p,f,i)=>{const d=(p-.5)*2.43,g=M(p*W)**.61,x=16.73+6.26*f*g+.41*P(17*p+r);return[x*M(d),(3.18+.33*P(7*p+r))*i*(.41+.59*g),x*P(d)-12.27]},u=new H(14303316),m=new H(16761483),c=new H(16773068),h=new H(15698324);return lo(n,a,0,1,l,(p,f,i,d)=>{const g=V((f-.73)*3.76),x=u.clone().lerp(m,V(.38+M(8*p+r)*.37+.039*M(57*p))),b=V((-f-.22)*.83);return c.clone().lerp(h,b*.59).lerp(x,d===2?1:g*.86).toArray()},[8,19,35][o],o===2?12:5,3),n}function mi(e,s,o){const t=[0,1,2].map(r=>ui(e,s,o,r)),n=nt(s).min;return(r,a,l)=>{const u=r.step+r.progress,m=V(u-1)*I*1.72;for(let c=0;c<t.length;c++){const h=t[c],p=V((u-c*.196)*1.91);h.visible=p>.01&&!r.removed?.includes(0)&&c>=(r.finishStep||0);const f=m+I*c/3+.19*M(2.12*a+c)*(r.swirl+.19),i=Math.max(n+4.27+Math.max(0,c-(r.finishStep||0))*3.8,l-6.02-8.56*c);h.position.set(10.4*M(f),Z(171+c*5,i,p*p),10.4*P(f));const d=V(r.ml/90);h.rotation.set((.27+.2*r.swirl+.24*M(c+4*u))*d+.06,f,.21*P(4*c+.5*a)*d)}}}function pi(e,s,o){const t=G(e),n=Q(12764869,.165,.88),r=ue[s.id].rim*1e3;Ve(t,n,[[0,6,0],[0,14,0],[0,26,0],[0,r-15,0],[0,r+6,0],[1.4,r+15,0]],1.21,14,8);const a=ye(t,n,6.6,34,2.9,1.5,r+26,0,1.36);a.rotation.z=-.044,re(t,Q(12818515,.19,.58),1.57,.41,r+7,14);const l=ee(o===2?24:12,5,(m,c)=>{const h=6.7*u(c)*M(m*I),p=9.7*u(c)*P(m*I);return[h*(1-p*.019),p,2.87*(1-c)]});function u(m){return Math.sqrt(m)}return Y(t,l,X(13026492,.19,.85,{side:se})),t}function di(e,s,o,t){const n=I*s*1.94,r=o.id===103?23.63:14.8,a=(1-V(s/.16))*V(1-s)+V((s-.83)/.17);e.position.set(r*M(n),Z(23.1,t+38,a),r*P(n)),e.rotation.set(.083*P(n),n,.062*M(n))}function hi(e,s,o){const t=+s.id,n=G(e),r=G(n),a=[14,28,48][o],l=t===104,u=t===105,m=u?29:l?25:22,c=u?24:l?57:38,h=-m-(u?4:8),p=G(r,-h,-c,0),f=u?ae(7245180,{rough:.34,grain:.46,dots:.63,scale:1.7}):l?Q(11974321,.23,.81):ie("heavy"),i=_e([[1.81,.01],[1.42,m*.6],[.42,m*.7],[.4,m*.89],[2.62,m],[.5*c,m+1.3],[c-3,m+.2],[c-.32,m+.6],[c+.56,m+.14],[c+.65,m-.91],[c,m-1.44],[.47*c,m-.9],[5,m-2],[3.54,.01]],a);if(io(i,(y,w,q)=>{const k=Math.atan2(q,-y),z=V((w-c*.63)/(.37*c))**1.66*Math.exp(-6.1*k*k);return[y+z*(h+m),w,q]}),Y(p,i,f,0,0,0,10),!u&&(Ve(p,l?f:ie("rim"),[[m-.13,c*.79,0],[m+14,c*.81,0],[m+15,c*.51,0],[m+10,c*.24,0],[m,c*.21,0]],2.22,15,6,!1,10),!l))for(let y=0;y<3;y++)Y(p,_e([[9+y*8,m+1.76],[9.8+y*8,m+1.76]],6,-.28,.56),Q(7882032,.41));const d=l?16773077:u?6520101:7418134,g=ii(p,m,c,h,d,a),x=Y(n,ee(15,7,()=>[0,0,0],!0),X(d,.17,0,{side:se}),0,0,0,9);x.frustumCulled=!1;const b=ue[s.id].rim*1e3;return{root:n,stage:(y,w,q,k)=>{const z=V((y-.13)/.8),C=V(y/.13)*(1-V((y-.93)/.07)),S=C*g.angle(k),D=V((y-.18)*2.31),F=l?Z(18,-6,z)+8*M(21*z)*M(W*z):u?24:4.78,j=l?Z(-16,19,z):-5.62,A=F+Z(22.13,5,C),R=j-2.33,N=b+Math.max(u?3:7,c*P(S))+Z(29,3,D)+14*V((z-.72)*4);r.position.set(A,N,R),r.rotation.z=S;const B=(l?Z(3.17,.86,V((z-.72)*4.1)):u?2.52:1.89)*V(z*11)*V(13*(1-z));if(g.fill(S,k,B),x.visible=y>.13&&y<.93&&k>1e-4,!x.visible)return;const U=x.geometry.attributes.position;for(let L=0;L<=15;L++){const _=L/15,T=Z(A,F,_)+.41*M(2.69*_+q*3)*M(W*_),$=Z(N,w-1.4,_**1.37),E=Z(R,j,_),O=B*(1-.39*_+.098*M(14.4*_-q*12.7));for(let oe=0;oe<=7;oe++)U.setXYZ(oe*16+L,T+O*M(I*oe/7),$,E+O*P(I*oe/7))}U.needsUpdate=!0,x.geometry.computeVertexNormals()},mug:p,body:r,pool:g,stream:x}}function gi(e,s,o){const t=G(e),n=Q(12105910,.24,.77);qe(t,n,[[.1,22.3],[.56,23.12],[14.1,23.49],[14.3,21.83],[1,21.83],[.23,22.3]],34);for(const c of[.63,14.1])re(t,n,22.75,.78,c,32);const r=[];for(let c=-10;c<=10;c++){const h=c*1.96,p=Math.sqrt(22.17**2-h*h);r.push(new Io(.124,.124,2*p,4).rotateX(W/2).translate(h,.18,0)),r.push(new Io(.136,.136,2*p,4).rotateZ(W/2).translate(0,.34,h))}xe(t,n,r),Ve(t,n,[[22.51,12,-4.77],[58.31,14.34,-4.16],[62.3,14.91,.1],[58.36,15.3,4.45],[22.47,13.25,4.73]],1.37,13,6);const a=ae(6390827,{rough:.78,dots:.73,grain:.86,scale:1.47}),l=qe(t,a,[[.8,.01],[.85,18.71],[2.6,15.11],[6.64,8.72],[7.29,.01]],26),u=ce(s.seed+537),m=G(e);for(let c=0;c<3;c++){const h=ge(m,a,o===2?98:35,()=>{const p=u()*I,f=Math.sqrt(u())*19.41;return[f*M(p),u()*11.9,f*P(p),.18+.49*u(),.23+.66*u(),.3+.24*u()]},5);h.position.y=c*12.38}return(c,h)=>{const p=M(c*I*6)*3.46;t.position.set(p,53.47+2.63*P(c*I*4.28),0),t.rotation.z=.052*p,l.scale.y=1-.996*c,m.position.set(p*.18,10.12,0);for(let f=0;f<3;f++){const i=m.children[f];i.position.y=36.13-(f*12.04+c*176.42+h*4)%36.13,i.visible=i.position.y<30.31}}}function vi(e,s,o){const t=G(e),n=ae(14596726,{grain:.35,rough:.54,dots:.2,scale:1.41}),r=o===2?44:22,a=[];for(let l=0;l<r;l++){const u=I*l/r,m=[[15.7,5.5],[16.23,1.52],[19.1,1.31],[21.53,5.96],[19.88,15.18],[12.76,26.71],[8.27,35.44]].map(([c,h])=>[c*M(u),h,c*P(u)]);a.push(We(m,.396,12,4)),l%2===0&&a.push(We([[8,31],[10,16.4],[6.31,6.91],[5.63,4.25],[3.3,4.7]].map(([c,h])=>[c*M(u),h,c*P(u)]),.352,8,4))}xe(t,n,a),qe(t,n,[[29.81,.04],[31.81,8.31],[38.91,8.69],[40,9.13],[71.73,9.88],[79.63,9.13],[80.21,7.53],[77.41,.04]],26);for(let l=0;l<3;l++)re(t,Q(5850927,.67),8.91,.59,34.73+l*1.11,24);return l=>{t.position.set(5.38*M(11*W*l),4.66+1.59*M(7*W*l),2.14*P(12*W*l)),t.rotation.set(.164*M(l*13),1.22*l,.094*P(l*32.14))}}function xi(e,s,o){const t=G(e),n=ae(16774876,{grain:.42,rough:.78,dots:.13,scale:2.8});if(ye(t,n,12.24,12.39,12.4,0,0,0,.96),o){const r=ce(s.seed+213);ge(t,Q(16774879,.58),156,a=>{const l=a%3,u=r()<.5?-1:1;return[l===0?u*5.99:r()*11.98-5.99,l===1?u*6:r()*11.91-5.96,l===2?u*6.1:r()*11.97-5.96,.327,.391,.313]},5)}return t}const bi={104:ci,105:li};function yi(e,s,o){const t=+s.id,n=1e3*ue[t].rim,r=(t===104||t===105)&&fi(e,s,o),a=t===99&&mi(e,s,o),l=G(e);l.name="调饮小件";const u=G(e);if(t===106&&o){re(u,Q(6892304,.29),36.82,.91,5.21,42),re(u,Q(10247212,.36),33.74,.46,5.15,42);const g=ce(s.seed+49);ge(u,Q(6825991,.28),13,()=>{const x=g()*I,b=31+g()*9;return[b*M(x),5.31,b*P(x),.75+g(),.29,.83+g()]},5)}let m,c,h,p,f,i,d;return(g,x=0)=>{const b=g.progress,v=g.step,y=Ye(g)*1e3;r&&r(g,x,y),a&&a(g,x,y),u.visible=g.ml<.5,l.visible=o>0&&b>0&&b<1&&v<ue[t].steps.length,l.visible&&(m&&(m.visible=!1),c&&(c.root.visible=!1),h&&(h.visible=!1),i&&(i.visible=!1),d&&(d.visible=!1),v===1&&[99,103,106].includes(t)&&(m??(m=pi(l,g,o)),m.visible=!0,di(m,b,g,n)),t===106&&v===0&&(h??(h=xi(l,g,o)),h.visible=!0,h.position.set(4.11*M(b*7.41),Z(n+28,13.23,V(b*1.24)**1.78),3.26*P(b*7.12)),h.rotation.set(.67*b,1.4*b,.23+.48*b),h.scale.setScalar(1-V((b-.61)*2.61))),!(!ue[t].recipe||v>ue[t].recipe.step)&&(c??(c=hi(l,g,o)),c.root.visible=!0,v===ue[t].recipe.step?c.stage(b,y,x,g.reserve):t===105&&(c.body.position.set(1.53,n+42.7,-3.1),c.body.rotation.z=0,c.pool.fill(0,g.reserve),c.stream.visible=!1,v===0?(i??(i=G(c.mug)),i.visible=!0,p??(p=gi(i,g,o)),p(b,x)):v===1&&(d??(d=G(c.mug)),d.visible=!0,f??(f=vi(d,g,o)),f(b)))))}}function wi(e,s,o){const t=G(e),n=X(16764242,.115,.036,{transparent:!0,opacity:.81,side:se,envMapIntensity:1.66}),r=o===2?44:26,a=5,l=Y(t,ee(r,a,()=>[0,0,0],!0),n,0,0,0,8.66);l.frustumCulled=!1;const u=ce(s.seed+1509),m=o===2?87:36,c=X(16772031,.179,.047,{transparent:!0,opacity:.71,envMapIntensity:1.94});c.customProgramCacheKey=()=>"isle38-foam-cells",c.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`
      float circle=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),.48);
      float glint=pow(max(0.,dot(normal,normalize(vec3(.25,.91,.28)))),5.);
      outgoingLight=mix(outgoingLight,vec3(.37,.19,.033),circle*.69)+glint*2.46;
      diffuseColor.a*=clamp(.29+circle*.62+glint,.2,1.);
      #include <opaque_fragment>
    `)};const h=new ao(Lt(5),c,m);h.frustumCulled=!1,h.renderOrder=8.72,h.raycast=()=>{},e.add(h);const p=Array.from({length:m},()=>[u()*I,u(),u()**2,u()]),f=new Se,i=new H;return(d,g,x)=>{const b=d.jet||0,v=d.foam||0,y=d.ml>4&&Math.abs(d.tilt)<.04;if(t.visible=y&&b>.016,h.visible=y&&(b>.061||v>.04),!h.visible&&!t.visible)return;const w=d.hit[0]*1e3,q=d.hit[1]*1e3,k=be(d,x)-.64;if(i.set(ue[d.lastPour]?.color||dt(d)),t.visible){const z=l.geometry.attributes.position,C=b*(1-.46*V(Math.hypot(w,q)/k));for(let S=0;S<=r;S++){const D=S*I/r,F=.48*M(D*9+g*14)+.37*P(D*3-g*7)+.21*M(D*5+g*11),j=1.12+.66*P(D*4+g*6)+1.77*Math.max(0,F)**2;for(let A=0;A<=a;A++){const R=A/a,N=2.67+4.13*R+1.93*R*R+1.33*C*F;let B=w+N*M(D),U=q+N*P(D);const L=Math.hypot(B,U);L>k&&(B*=k/L,U*=k/L);const _=[-.08,.27,.93,1.27,.22,-.36][A],T=x+C*j*_;z.setXYZ(A*(r+1)+S,B,T,U)}}z.needsUpdate=!0,l.geometry.computeVertexNormals(),n.color.copy(i),n.opacity=b*.79}if(h.visible){h.count=Math.min(m,Math.round(m*(b*.34+v*.85))),c.opacity=.32+.52*V(b+v);for(let z=0;z<h.count;z++){const[C,S,D,F]=p[z],j=(F+g*(.17+D*.23))%1,A=z%3===0,R=V(Math.min(j*7,(1-j)*11)),N=A?k-2.36*S:6.41+S*7.92+1.28*M(g*8+F*13);let B=N*M(C)+(A?0:w),U=N*P(C)+(A?0:q);const L=Math.hypot(B,U);L>k&&(B*=k/L,U*=k/L);const _=(.34+1.34*D)*R;f.makeScale(_,_*.57,_),f.setPosition(B,x+.36+.44*b*M(13.21*S+9*g),U),h.setMatrixAt(z,f)}h.instanceMatrix.needsUpdate=!0}}}function qi(e,s,o){const t=o===2?74:29,n=ce(s.seed+473),r=X(16777215,.235,0,{transparent:!0,opacity:.54}),a=new ao(Lt(5),r,t);a.name="橙肉纤维",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=7.37,e.add(a);const l=Array.from({length:t},(g,x)=>(a.setColorAt(x,new H([16764227,16417285,16099615,16768885][x%4])),[I*n(),.28+.67*n(),n(),n(),.19+.51*n()])),u=new so,m=new no,c=new K,h=c.clone(),p=new Se,{min:f,max:i,radius:d}=nt(s);return(g,x,b)=>{const v=(g.liquid[97]||0)/Math.max(1,g.ml),y=g.tilt||0,w=P(y),q=Math.abs(M(y)),k=y<0?-1:1,z=w<-.002?Math.max(f,(b+q*d)/w):f,C=w>.002?Math.min(i,(b+q*d)/w):i;if(a.visible=v>.02&&C>z+2.21,!a.visible)return;const S=Math.round(t*V(v*1.67));let D=0;for(let F=0;F<S;F++){const[j,A,R,N,B]=l[F],U=(R+.038*x*(1+N))%1,L=Z(z+1.03,C-1.18,1-U),_=j+.039*M(x*.96+N*5.91)+g.swirl*.67,T=be(g,L)-1.09,$=q<1e-4?T:Math.min(T,(b-w*L-B*2.13)/q);if($<=-T)continue;const E=M(_)*A,O=Z(-T,$,.5+.5*E),oe=Math.sqrt(Math.max(0,T*T-O*O)/(1-E*E));c.set(O*k,L,P(_)*A*oe),u.setFromEuler(m.set(.53*M(_),_*.87,N*I+.19*P(x+j))),h.set(B*.68,B*(1.74+N),B*.57),a.setMatrixAt(D++,p.compose(c,u,h))}a.count=D,a.instanceMatrix.needsUpdate=!0}}function Mi(e,s){const o=new H,t=new H(16771768),n={tint:{value:new H},fill:{value:0}},r=new Xn({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ys,vertexShader:`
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
      }`}),a=s.id===97?93.1:88.04,l=Y(e,new En(a,a),r,0,.37,0,1);return l.rotation.x=-Math.PI/2,l.raycast=()=>{},l.userData.fx=!0,u=>{l.visible=Math.abs(u.tilt||0)<.019&&!u.held,l.visible&&(n.fill.value=V((u.ml||0)/150),n.tint.value.copy(t).lerp(o.set(dt(u)),.49))}}function ki(e,s,o){const t=o===2?131:57,n=ce(s.seed+3191),r=[],a=[],l=[],u=[];for(let i=0;i<t;i++){const d=n()*6.283,g=n(),x=n(),b=n();for(let v=0;v<4;v++)r.push(d,g,x,b),u.push(0,0,0),a.push(v%2===0?-1:1,v<2?-1:1);l.push(4*i,4*i+1,4*i+2,4*i+1,4*i+3,4*i+2)}const m=new At;m.setAttribute("position",new le(u,3)),m.setAttribute("seed",new le(r,4)),m.setAttribute("corner",new le(a,2)),m.setIndex(l);const c=new he,h=new K,p=new Xn({uniforms:{flow:{value:c},hit:{value:h},uField:{value:rt()}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),f=Y(e,m,p,0,0,0,6);return f.name="果肉 · 扩散",f.frustumCulled=!1,f.raycast=()=>{},(i,d,g)=>{const x=nt(i).min;if(f.visible=i.lastPour===97&&!!i.liquid[98]&&i.mix<.89&&g>x+20&&!i.tilt,!f.visible)return;const b=(i.liquid[97]||0)/i.ml;h.set(i.hit[0]*1e3,i.hit[1]*1e3,x);const v=V(1-b*.8),y=(o===2?.914:.97)*V(.97-i.mix)*V(b*22)*v;c.set(d,g,y,(g-x-11)*V(.63+1.29*b+i.mix*.58))}}function zi(e,s,o,t){const n=e.profile;let r=1/0,a=-1/0;const l=(f,i)=>{if(!e.pitcher)return[-i,f];const d=V((f-e.rim*1e3+17)/17)**2;return[-i+d*(e.spout[0]+e.radius*1e3),f+d*(e.spout[1]-e.rim*1e3)]};function u(f,i,d,g){const x=s-o*f-t*i,b=s-o*d-t*g;if(x*b>0||Math.abs(x-b)<1e-9)return;const v=x/(x-b),y=t*Z(f,d,v)-o*Z(i,g,v);r=Math.min(r,y),a=Math.max(a,y)}for(let f=1;f<n.length;f++){const[i,d]=n[f-1],[g,x]=n[f];e.pitcher?u(...l(i,d),...l(g,x)):u(-d,i,-x,g),u(d,i,x,g)}const[m,c]=n[0],[h,p]=n.at(-1);return u(-c,m,c,m),u(...l(h,p),p,h),!Number.isFinite(r)||!Number.isFinite(a)?[0,0]:[r,a]}function Si(e,s,o){const t=ue[e.id],n=t.rim*1e3,r=-(t.spout[0]+t.radius*1e3);let a=0,l=W*.5,u=0,m=0;for(let c=0;c<11;c++){const h=(a+l)*.5,p=Math.exp(-4.8*h*h);let f=V((o-n+17)/17)**2*p;for(let d=0;d<2;d++)f=V((o-f*(t.spout[1]-n)-n+17)/17)**2*p;const i=be(e,o-f*(t.spout[1]-n));-i*P(h)-f*r<s?a=h:l=h,u=i*M(h),m=t.spout[2]*f}return[u,m]}const _n=`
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
`,Ln=`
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
`;function Bn(e,s=!1){const o=X(16777215,s?.12:.26,0,{side:s?se:tn,transparent:!0,depthWrite:!1,envMapIntensity:s?1.65:.86}),t=!!e.cremaCells,n=!!e.cordial;return o.customProgramCacheKey=()=>"isle38-fluid-7-"+(s?"surface":"side")+(t?"-milk":"")+(n?"-cordial2":""),o.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=(s?`attribute float rimFactor;
`:"")+_n+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vWetPos=position;
      vWetRim=`+(s?"rimFactor":"0.")+`;
    `),n&&(r.vertexShader=`varying vec3 lookThrough;
`+r.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      lookThrough=mvPosition.xyz*mat3(modelViewMatrix)*1000.;
    `)),r.fragmentShader=(s?`#define SURFACE 1
`:"")+(t?`#define CAFE_MILK 1
`:"")+_n+(n?Lr:"")+r.fragmentShader.replace("#include <color_fragment>",n?Ln.replace("diffuseColor=vec4(",Br+`
  diffuseColor=vec4(`):Ln).replace("#include <opaque_fragment>",`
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
        ${n?Ir:""}
        #include <opaque_fragment>
      `)},o}function Ci(e,s){let o=e.liquid[98]||0;const t={};for(const l in e.liquid)+l!==s&&(t[l]=e.liquid[l]);const n=e.liquid[s]||0,r=n/e.ml,a=e.ml-n;return{frac:V(r),prior:dt({id:e.id,liquid:t}),priorJuice:a<.001?0:V((1-(t[98]||0)/a)*2.15),juice:V((1-o/e.ml)*1.25)}}function Di(e,s,o){const t=[0,74,256][o];if(!t)return null;const n=ce(s.seed+611),r=new ao(Lt(5),ie("bubble"),t);r.name="碳酸 · 析出",r.frustumCulled=!1,r.raycast=()=>{},r.renderOrder=6,e.add(r);const a=Array.from({length:t},()=>({a:n()*I,r:.18+n()*.77,phase:n(),speed:.21+n()*.61,b:.25+n()**2*.99,anchored:n()<.41})),l=new Se,u=ne();let m,c;return(h,p,f)=>{const i=h.liquid,d=i[98]||i[101],g=nt(h).min+1,x=f-g-1;if(r.visible=x>1.25&&Math.abs(h.tilt)<.16&&!!d,!!r.visible){r.count=t,h.lime&&!c&&(c=e.parent.getObjectByName("青柠薄轮")),h.ice&&!m&&(m=e.parent.children.filter(b=>b.name==="冰块"));for(let b=0;b<r.count;b++){const v=a[b],y=!v.anchored,w=y?(v.phase+p*v.speed*.52)%1:v.phase;let q=g+x*w;const k=v.a+h.swirl*2.7,z=(be(h,q)-1)*(y?v.r:.984);let C=M(k)*z+.55*M(w*15+k),S=P(k)*z,D=v.b*(y?Math.min(1,w*6,(1-w)*21):.72);if(c?.visible&&b%4===1){const j=22.47*v.r;u.set(j*M(k),3.83,j*P(k)).applyQuaternion(c.quaternion).add(c.position);const A=y?w:0;C=u.x+.38*M(16*A),S=u.z,q=Z(u.y,f-.32,A),D*=1.11}else if(m?.length&&b%4===2){const j=m[b%m.length];u.set(9.28*M(k),-11.52,9.28*P(k)).applyQuaternion(j.quaternion).add(j.position),C=u.x,S=u.z,q=y?Z(u.y,f-.44,w):u.y}(q>f-.22||q<g)&&(D=0);const F=y?V((w-.937)*19):0;l.makeScale(D*(1+.51*F),D*(1-.61*F),D*(1+.51*F)),l.setPosition(C,q,S),r.setMatrixAt(b,l)}r.instanceMatrix.needsUpdate=!0}}}function Fi(e,s,o){const t=ue[s.id],n=t.profile,r=G(e);r.name="液体",r.userData.part=0;const a={uPlane:{value:new he},uFlow:{value:new he},uRatio:{value:new he},uRecipe:{value:new he},uDye:{value:new he},uHit:{value:new Zt},uWidth:{value:36},uOrigin:{value:1},uColour:{value:new H},uNew:{value:new H},uBefore:{value:new H}},l=s.id===98?_r(e):null;l&&Object.assign(a,l.uniforms);const u=[14,32,64][o];(s.id===103||s.id===105)&&(a.cremaCells={value:Ss()});const m=qe(r,Bn(a),[[n[0][0],.01],...n],u,0,0,0,7);l&&(m.material.cordial=l.lens),t.pitcher&&hs(m.geometry,+s.id);const c=[14,28,48][o],h=[2,6,20][o],p=Y(r,ee(c,h,()=>[0,0,0],!0),Bn(a,!0),0,0,0,8);m.userData.seatGlass=p.userData.seatGlass=!0;const f=new ot(new Float32Array((c+1)*(h+1)),1);p.geometry.setAttribute("rimFactor",f),p.geometry.boundingSphere=new Gn(ne(0,n.at(-1)[0]*.5,0),n.at(-1)[0]);const i=o?Di(r,s,o):null;let d,g,x,b,v,y;return(w,q=0)=>{if(r.visible=w.ml>.005&&!w.removed?.includes(0),!r.visible)return;const k=w.tilt||0,z=M(k),C=P(k),S=Ye(w,k)*1e3,D=+w.lastPour,F=Ci(w,D);l?.update(w);const j=nt(w).min,A=w.pulse||0,R=Math.abs(k)<.04&&w.jet||0,N=w.swirl||0,B=a;B.uPlane.value.set(z,C,S,Math.max(8,S-j)),B.uWidth.value=be(w,S),B.uFlow.value.set(q,w.mix,A,w.foam||0),B.uHit.value.set(w.hit[0]*1e3,w.hit[1]*1e3),B.uRatio.value.set(F.frac,D===98?0:1,F.priorJuice,F.juice);const U=t.recipe,L=w.step+w.progress,_=U?V(1-w.reserve/U.ml):0;B.uRecipe.value.set(+w.id,L,_,w.sipCount||0);const T=U?.base||w.id,$=(w.liquid[T]||0)+(U&&w.liquid[U.id]||0);B.uOrigin.value=V($/w.ml);const E=(w.id===103||w.id===104||w.id===105||w.id===106||w.id===107||w.id===97)&&B.uOrigin.value>.83;if(m.material.depthWrite=E,p.material.depthWrite=E,B.uDye.value.set((w.liquid[97]||0)/w.ml,(w.liquid[98]||0)/w.ml,(w.liquid[106]||0)/w.ml,N),B.uColour.value.set(dt(w)),B.uBefore.value.set(F.prior),B.uNew.value.set(ue[D]?.color||16759360),o>0&&w.lastPour===97&&w.liquid[98]&&!d&&(d=ki(r,w,o)),o>0&&w.jet>0&&!g&&(g=wi(r,w,o)),o>0&&w.liquid[97]&&!x&&(x=qi(r,w,o)),d?.(w,q,S),i?.(w,q,S),g?.(w,q,S),x?.(w,q,S),S===b&&k===v&&!A&&!y&&!N&&!R)return;b=S,v=k,y=A+N+R;const[O,oe]=zi(t,S,z,C),te=p.geometry.getAttribute("position");for(let fe=0;fe<=c;fe++){const we=W*(fe/c-.5),me=Z(O,oe,.5+.5*M(we)),de=C*me+z*S,pe=C*S-z*me,je=be(w,pe);let He=Math.sqrt(Math.max(0,je*je-de*de)),Ke=0;if(t.pitcher&&de<0&&pe>t.rim*1e3-17){const[Re,Je]=Si(w,de,pe);He=Re,Ke=Je}for(let Re=0;Re<=h;Re++){const Je=M(W*(Re/h-.5)),at=He*Je+Ke,it=V(Math.sqrt(Math.max(0,1-He*He*(1-Je*Je)/(je*je))));f.setX(Re*(c+1)+fe,it);const ht=Math.hypot(de-w.hit[0]*1e3,at-w.hit[1]*1e3),ho=1.48*M(.47*ht-q*18)*Math.exp(-.039*ht),Ds=.36*M(.37*de+.043*at-q*12.5)+.21*M(.39*at+.14*de-q*9.23),dn=.45*it**19+(ho*A+Ds*R)*(1-it**6)-1.41*N*(1-it)-1.77*R*Math.exp(-ht*ht/64);te.setXYZ(Re*(c+1)+fe,de+z*dn,pe+C*dn,at)}}te.needsUpdate=!0,f.needsUpdate=!0,p.geometry.computeVertexNormals()}}const Pi={...bi,97:zn,98:Fo,99:Fo,100:D1,101:W1,102:F1,103:Fo,106:zn,107:C1,108:P1};function Vi(e,s=2){const{root:o,base:t}=st("饮品 "+e.id),n=+e.id,r=G(t),a=s===2&&(n===97||n===98)?Mi(t,e):null,l=(Pi[n]||ln)(r,e,s),u=n===108?null:Fi(r,e,s),m=n===98?N1(r):null,c=Q1(r,e,s),h=[99,103,104,105,106].includes(n)?yi(r,e,s):null;return n===102&&s===2&&(o.userData.reviewCut=p=>z1(o,r,e,p)),n===104&&s===2&&(o.userData.reviewCut=p=>ai(o,r,e,p)),o.userData.update=(p,f=0)=>{+p.id===n&&(r.rotation.z=p.tilt||0,a?.(p),l?.(p,f),c(p,f),m?.(p),u?.(p,f),h?.(p,f))},o.userData.setProgress=p=>{e.progress=p,Zn(e),o.userData.update(e,0)},o.userData.update(e,0),o}const In={73:kr,74:ia,75:za,76:ba,77:fa,78:ga,79:_a,80:r1,81:f1,82:g1,83:v1,84:x1};function Ai(e,s=2){Kn(e);let o;if(In[e.id])o=B1(In[e.id](e,s),e,s);else if(e.id>=97&&e.id<=108)o=Vi(e,s);else throw new RangeError("未知的餐品编号 "+e.id);return e.tare&&Jr(o,e),e.parentUid?Fr(o,e):R1(o,e,s)}function ji(e,s=0){const o=+e.id;if(o===73&&s===0)return Mr();const{root:t,base:n}=st("用过的包装");if(o===78)ds(n,1).position.set(0,5.64,0);else if(o===80)bs(n,2);else if(o===82)ys(n,1,!0).position.y=7.31;else return V1(o,s);return t}const Gi=Object.freeze(Object.defineProperty({__proto__:null,capacity:Es,cook:Gs,cooked:On,drinkFinish:Xs,drinkTick:Os,finishHint:$s,flip:Zs,garnish:Ks,impactPoint:Js,kitchenInit:Kn,kitchenModel:Ai,kitchenSpecs:ue,kitchenWaste:ji,liquidColor:dt,pourInfo:$n,recipeWork:Zn,rollAngle:on,sip:Qs,surfaceHeight:Ye,transfer:er},Symbol.toStringTag,{value:"Module"}));export{G as A,Y as B,ye as C,X as D,qe as E,Tr as F,$e as G,re as H,Ue as I,_e as J,io as K,Ve as L,G1 as M,X1 as N,ee as O,W as P,zi as Q,ne as R,Pr as S,Vi as T,Gi as U,Hi as a,ce as b,Ni as c,jr as d,Ei as e,Ai as f,ss as g,rs as h,xr as i,Kr as j,ji as k,as as l,Er as m,vr as n,ut as o,ts as p,Ii as q,co as r,Vr as s,Ti as t,Ui as u,Dr as v,Uo as w,Cr as x,Wi as y,Yi as z};
