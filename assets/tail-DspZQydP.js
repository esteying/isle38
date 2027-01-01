import{b as q,cr as B,L as U,bt as G,cV as $e,R as $t,dl as Va,cG as fa,cv as Ra,f as ho,dm as vo,b_ as ua,D as bo,dn as Na,cX as qt,G as Fo,aS as Ga,aT as Me,b5 as Oa,dp as Ka,e as Ea,C as Wa,t as Ha,M as Ya,F as Xa,b8 as Ja,v as Za}from"./menu-DJooTfpr.js";const lo=new Float32Array(64**3);let Bt=55238;for(let e=0;e<lo.length;e++)Bt=Math.imul(1664525,Bt)+1013904223>>>0,lo[e]=Bt/2147483648-1;const It=e=>e*e*e*(e*(e*6-15)+10);function w(e,t,o){const a=Math.floor(e),r=Math.floor(t),s=Math.floor(o),i=It(e-a),f=It(t-r),c=It(o-s),l=a&63,n=a+1&63,p=(r&63)*64,u=(r+1&63)*64,g=(s&63)*4096,d=(s+1&63)*4096,m=lo,h=1-i,v=1-f;return((m[g+p+l]*h+m[g+p+n]*i)*v+(m[g+u+l]*h+m[g+u+n]*i)*f)*(1-c)+((m[d+p+l]*h+m[d+p+n]*i)*v+(m[d+u+l]*h+m[d+u+n]*i)*f)*c}const{min:Qa,max:er,sin:tr,sqrt:or}=Math;let ze;function ar(e){if(ze)return ze;const t=1024,o=512,a=e??new Uint8Array(t*o*4),r=s=>255*Qa(er(s,0),1);if(!e)for(let s=0,i=0;s<o;s++)for(let f=0;f<t;f++,i+=4){const c=81*f/t,l=34*s/o,n=or((l-17.422)**2+1.16),p=c-.235*n+.649*tr(.37*c+.4*l),u=w(c*1.728,l*1.831,12.61),g=w(c*4.317,l*5.147,19.732),d=w(c*8.593,l*8.733,1.542),m=w(p*2.711+g*.17,.417*l,2.91),h=w(p*6.193+m*.713+u*.321,l*1.107,7.513),v=w(c*.783,l*.722,3.31)+.555*w(c*.413,l*.26,6.91),b=v+.43*u+.337*g+.163*d;a[i]=r(.5+.092*d+.169*g+.153*u+.191*m+.086*h+.11*v),a[i+1]=r((b-.534)*1.27),a[i+2]=r(.49+.181*v+.27*m+.16*u+.15*h+.07*g),a[i+3]=r(.51+.23*u+.072*d+.148*h+.263*g)}return ze=new q(a,t,o),ze.minFilter=B,ze.magFilter=U,ze.generateMipmaps=!0,ze.anisotropy=4,ze.needsUpdate=!0,ze.userData.shared=!0,ze}function rr(e,t,o){if(!["broil","unagiEdge","kabaskin"].includes(t))return;const a=t==="broil",r=a&&o===2;r&&(e.map=e.bumpMap=ar(),e.bumpScale=217e-6),e.envMapIntensity=1.56,e.onBeforeCompile=s=>{a&&(s.vertexShader=`attribute float varnish;varying float vReduction;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vReduction=varnish;`),s.fragmentShader=`varying float vReduction;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",r?"vec4 rind=texture2D(map,vMapUv);":"vec4 rind=vec4(.51,.11,.49,.51);").replace("#include <color_fragment>",`
          #include <color_fragment>
          float roasted=smoothstep(.12,.68,rind.g)*.853;
          float lacquer=clamp(vReduction*(1.+.231*(rind.a-.54)),0.,1.);
          float burnt=1.-smoothstep(.008,.122,diffuseColor.r);
          burnt=max(burnt,roasted);
          diffuseColor.rgb*=.592+.799*rind.b+.107*rind.a;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.032,.007,.0014),roasted);
          diffuseColor.rgb=diffuseColor.rgb*mix(vec3(1.),vec3(.638,.388,.266),lacquer)+vec3(.031,.0031,0.)*lacquer;
       `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=mix(.201+.162*burnt+.058*rind.b,.091+.041*rind.a,lacquer);
       `));const i=a?`
       vec3 oil=vec3(1.,.971,.943)*(.838*glaze+.923*smallWindow);
       float coat=mix(1.-burnt*.906,1.,lacquer)*(.689+rind.a*.507);
       outgoingLight+=diffuseColor.rgb*vec3(.201,.084,.062);
       outgoingLight+=coat*(oil*(.568+lacquer*.883)+vec3(.086,.045,.022)*edge);
    `:`
       outgoingLight+=vec3(1.,.897,.767)*(.151*glaze+.171*smallWindow+.061*edge);
    `;s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 dir38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float edge=pow(1.-clamp(abs(dot(eye38,normal)),0.,1.),2.);
       float panel=exp(-abs(dir38.x+.488)*36.)*smoothstep(.198,.679,dir38.y);
       float ceiling=exp2(-abs(dir38.y-.739)*58.)*smoothstep(-.141,.298,dir38.x);
       float smallWindow=pow(max(0.,dot(dir38,normalize(vec3(-.652,.857,.327)))),73.);
       float pointSource=pow(max(0.,dot(dir38,normalize(vec3(.871,.289,.523)))),218.);
       float focus38=pow(max(0.,dot(dir38,normalize(vec3(.424,.731,-.238)))),49.);
       float glaze=panel*1.679+ceiling*.968+pointSource*1.639+focus38*.613;
       ${i}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"isle38_sushi_"+t+o}const{max:sr,min:ir,abs:nr,exp:Lo}=Math;let se;function lr(e){if(se)return se;const t=896,o=e??new Uint8Array(t*t*4),a=r=>255*sr(0,ir(1,r));if(!e)for(let r=0,s=0;r<t;r++)for(let i=0;i<t;i++,s+=4){const f=i/t,c=r/t,l=w(22*f,28*c,54.231),n=w(415*f,402*c,4.611),p=w(144*f,187*c,4.0321),u=w(64*f+l*.632,64*c+.216*p,3.455),g=w(201*f+1.37*u,54*c+.76*l,19.217),d=w(92*f+p*.48,48*c+u*.69,4.711)+.21*n,m=Lo(-31*d*d),h=Lo(-15*(nr(d)-.337)**2);o[s]=a(.41+.118*n+.16*g+.134*p+.163*h-.263*m+.238*u+.168*l),o[s+1]=a(.317+.37*u+.267*p+.166*l+.137*n+.148*g),o[s+2]=a(.49+.26*n+.192*p+.201*g+.174*d),o[s+3]=a(.43+.326*n+.332*u+.341*g)}return se=new q(o,t,t),se.wrapS=se.wrapT=G,se.generateMipmaps=!0,se.magFilter=U,se.minFilter=B,se.userData.shared=!0,se.anisotropy=4,se.needsUpdate=!0,se}function cr(e,t,o){if(!["porphyra","butterPear","crabflake","kyuri"].includes(t))return;const a=t==="porphyra",r=a&&o===2;r&&(e.map=e.bumpMap=lr(),e.bumpScale=398e-6),e.envMapIntensity=a?1.36:1.15,e.onBeforeCompile=s=>{a&&(s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",r?"vec4 weed=texture2D(map,vMapUv);":"vec4 weed=vec4(.35,.49,.5,.33);").replace("#include <color_fragment>",`
           #include <color_fragment>
           float leaf38=smoothstep(.062,.948,weed.g);
           float soot38=smoothstep(.229,.672,weed.a);
           vec3 kelp=mix(vec3(.0045,.0051,.0038),vec3(.0558,.0784,.0133),leaf38*leaf38);
           kelp*=.447+.928*weed.b;
           diffuseColor.rgb=diffuseColor.rgb*kelp;
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=.259+.152*weed.a+.044*weed.b;
        `));const i=a?`
       float transparency=pow(clamp(1.-dot(eye38,normal),0.,1.),4.);
       outgoingLight+=vec3(.043,.057,.021)*transparency*weed.g;
       outgoingLight+=vec3(.281,.263,.188)*spec38*(.27+.862*weed.a);
    `:t==="butterPear"?`
       outgoingLight+=diffuseColor.rgb*vec3(.158,.176,.051)*(.96+.57*rim38);
       outgoingLight+=vec3(1.,.944,.697)*(.174*spec38+.084*rim38);
    `:t==="kyuri"?`
       float patch38=pow(max(0.,dot(env38,normalize(vec3(.362,.271,.94)))),93.);
       float slash38=exp2(-abs(env38.y+.134-env38.x*.433)*83.)*smoothstep(.29,.77,env38.z);
       float ring38=pow(max(0.,dot(env38,normalize(vec3(-.258,.592,.81)))),173.);
       outgoingLight+=diffuseColor.rgb*vec3(.031,.139,.114);
       outgoingLight+=vec3(.983,1.,.971)*(.413*spec38+.119*rim38+.603*patch38+.638*slash38+.844*ring38);
    `:`
       outgoingLight+=diffuseColor.rgb*vec3(.119,.083,.058);
       outgoingLight+=vec3(.97,.956,.868)*(.348*spec38+.119*rim38);
    `;s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 env38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float rim38=pow(clamp(1.-abs(dot(eye38,normal)),0.,1.),2.6);
       float w38=exp(-abs(env38.y-.626)*28.)*smoothstep(-.16,.36,env38.z);
       float k38=pow(max(0.,dot(env38,normalize(vec3(-.883,.768,.131)))),92.);
       float glow38=pow(max(0.,dot(env38,normalize(vec3(.568,.789,.569)))),46.);
       float side38=exp(-abs(env38.x+.726)*17.)*smoothstep(.143,.452,env38.y);
       float spec38=1.11*w38+2.48*k38+1.846*glow38+.874*side38;
       ${i}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"isle38_aonori_"+t+o}const{min:pa,max:ma,pow:fr,sin:ur}=Math,pt=e=>255*ma(0,pa(1,e));let ie;function pr(e){if(ie)return ie;const t=1024,o=e??new Uint8Array(t*t*4);if(!e)for(let a=0,r=0;a<t;a++)for(let s=0;s<t;s++,r+=4){const i=53*s/t,f=42*a/t,c=w(.211*i,.221*f,7.52),l=w(.569*i,.747*f,11.78),n=w(1.881*i,2.274*f,2.913),p=w(9.477*i,10.237*f,1.38),u=w(4.861*i+.216*n,4.271*f+.169*l,24.767),g=fr(ma(0,pa(1,(u+.294*p-.269)*1.846)),2),d=.427*c+.342*l+.188*n+.14*u+.107*p+.048*ur(.463*i+.397*f);o[r]=pt(.519+.141*l+.188*n+.136*u+.092*p-.421*g),o[r+1]=pt((d+.338)*1.579),o[r+2]=pt(.51+.281*l+.281*n+.221*u+.149*p),o[r+3]=pt(.158+.814*g+.097*p+.084*u)}return ie=new q(o,t,t),ie.wrapS=ie.wrapT=$e,ie.magFilter=U,ie.minFilter=B,ie.generateMipmaps=!0,ie.anisotropy=4,ie.needsUpdate=!0,ie.userData.shared=!0,ie}function mr(e,t,o){if(!["dashi","tetsu"].includes(t))return;const a=t==="tetsu";o===2&&(e.bumpMap=e.map=pr(),e.bumpScale=a?129e-6:66e-6),e.envMapIntensity=a?1.437:1.131,e.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",o===2?"vec4 texture38=texture2D(map,vMapUv);":"vec4 texture38=vec4(.537,.48,.5,.11);").replace("#include <color_fragment>",`
        #include <color_fragment>
        float blister38=texture38.a;
        float fleck38=texture38.b;
        `+(a?`
           float burn38=smoothstep(.508,1.22,texture38.g*.804+.378*fleck38+.127*blister38);
           vec3 toast38=mix(vec3(.937,.367,.027),vec3(.181,.029,.006),burn38);
           diffuseColor.rgb=mix(diffuseColor.rgb,toast38,burn38*.957);
           diffuseColor.rgb*=.814+.321*fleck38-.16*blister38;
        `:`
           diffuseColor.rgb*=.941+.181*fleck38-.118*blister38;
        `)).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=`+(a?".157":".254")+`+.089*fleck38+.097*blister38;
     `).replace("#include <opaque_fragment>",`
        vec3 eye38=normalize(vViewPosition);
        vec3 ray38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
        float strip38=exp2(-abs(ray38.x+.577)*46.)*smoothstep(.371,.729,ray38.y);
        float panel38=pow(max(dot(ray38,normalize(vec3(.356,.886,.373))),0.),63.);
        float spark38=pow(max(dot(ray38,normalize(vec3(.866,.515,-.547))),0.),112.);
        float wet38=strip38*1.371+panel38*.851+spark38;
        outgoingLight+=vec3(1.,.952,.793)*wet38*`+(a?".844":".293")+`*(1.-.457*blister38);
        float soft38=pow(max(dot(ray38,normalize(vec3(-.176,.471,-.866))),0.),96.);
        outgoingLight+=vec3(.123,.137,.046)*diffuseColor.rgb+vec3(1.,.924,.837)*.671*soft38;
        #include <opaque_fragment>
     `)},e.customProgramCacheKey=()=>"isle38_egg_"+t+o}const{min:gr,max:ga,sin:Oe,cos:At,floor:jt,sqrt:dr,exp:hr,PI:Po}=Math,Ke=e=>gr(1,ga(e,0));let ne;function vr(e){if(ne)return ne;const t=1024,o=960,a=e??new Uint8Array(t*o*4);if(!e)for(let r=0,s=0;r<o;r++)for(let i=0;i<t;i++,s+=4){const f=i/t*34,c=r/o*51,l=w(f*.478,c*.376,1.21),n=w(f*.971,c*1.429,2.376),p=w(f*2.771,c*4.269,12.48),u=w(f*8.321,c*7.11,1.14),g=w(f*2.318,c*6.86,3.718),d=f+.23*Oe(.48*c+f*.094)+l*.214+.098*n,h=(c+.232*Oe(.233*c+.428*f)+.116*n)/.584,v=d/.913+jt(h)*.5,b=h-jt(h),x=v+dr(ga(0,1-(2*b-1)**2))*.412,y=x-jt(x),C=hr(-134*(y-.836)**2)*(.4+.59*Oe(Po*b)),M=.53+.18*At(5.1*y+1.476)+.54*C-.064*Oe(Po*b),k=f+1.487*Oe(.328*c-.133*f)+.327*At(.676*c+.288*f)+n*.269+l*.807+.147*p+.14*c,S=.5+.5*At(k*.917+.862*Oe(.312*f+.149*c)),T=Ke(.967-(c-22)*.011-.00123*(c-22)**2+.202*l),L=Ke((S-.316-.197*(1-T)+.092*p)*1.814)*T;a[s]=255*Ke(.412+(M-.426)*.457+.151*p+.149*u+.211*g+.071*n),a[s+1]=255*Ke(.062+.179*T+.832*L+.071*g+.059*l),a[s+2]=255*Ke(.418+.349*M+.148*n+.191*p+.194*u+.146*g),a[s+3]=255*Ke(.437+.377*l+.248*p+.236*g+.134*n+.172*u)}return ne=new q(a,t,o),ne.wrapS=ne.wrapT=$e,ne.magFilter=U,ne.minFilter=B,ne.generateMipmaps=!0,ne.anisotropy=4,ne.needsUpdate=!0,ne.userData.shared=!0,ne}const Vt=`
   vec3 gaze38=normalize(vViewPosition);
   vec3 rd38=normalize((vec4(reflect(-gaze38,normal),0.)*viewMatrix).xyz);
   float cos38=clamp(abs(dot(gaze38,normal)),0.,1.);
   float rim38=1.-cos38;
   float high38=exp2(-abs(rd38.x+.394)*32.)*smoothstep(.32,.688,rd38.y);
   float spot38=pow(clamp(dot(rd38,normalize(vec3(.638,.617,.247))),0.,1.),124.);
   spot38+=pow(clamp(dot(rd38,normalize(vec3(.195,.931,-.607))),0.,1.),53.);
   float mid38=pow(clamp(dot(rd38,normalize(vec3(-.491,.889,-.197))),0.,1.),16.);
`;function br(e,t,o){if(["scaled","kombu","cedar","cured","kasanegi","flatCover"].includes(t)){if(t==="flatCover")e.envMapIntensity=1.392,e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",Vt+`
          float spread38= .11*high38+.021*mid38+.18*spot38;
          float shine38= exp(-abs(rd38.y-.587)*54.)*smoothstep(.121,.683,-rd38.x);
          diffuseColor.a=clamp(.039+.17*rim38*rim38+spread38+.153*shine38,.03,.43);
          outgoingLight=mix(vec3(.232,.287,.291),outgoingLight*.572,rim38)+vec3(.941,.986,1.)*(spread38+shine38*.31);
          #include <opaque_fragment>`)};else if(t==="cedar")e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vCedar;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCedar=position*1000.;`),a.fragmentShader=`varying vec3 vCedar;
`+a.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float y38=vCedar.y+.274*vCedar.z;
          float l38=vCedar.x+vCedar.z*.713;
          float cy38=y38+.364*sin(l38*.071+cos(.213*y38))+.033*sin(.381*l38+y38*.447)+.137*sin(y38*.657+.073*l38);
          float wood38=1.-.187*pow(.5+.5*sin(cy38*4.277),6.)+.032*sin(cy38*22.167)+.037*sin(cy38*8.147+cos(.461*l38));
          diffuseColor.rgb*=vec3(wood38,1.27*wood38-.27,1.519*wood38-.519);
       `)};else if(t==="scaled"){const a=o===2;a&&(e.map=e.bumpMap=vr(),e.bumpScale=92e-6),e.envMapIntensity=1.07,e.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",a?"vec4 fish38=texture2D(map,vMapUv);":"vec4 fish38=vec4(.401,.287,.51,.416);").replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 tint38=mix(vec3(.821,.834,.843),vec3(.271,.469,.67),smoothstep(.031,.318,fish38.g));
          tint38=mix(tint38,vec3(.008,.026,.049),smoothstep(.255,.721,fish38.g));
          diffuseColor.rgb*=tint38*(.527+.794*fish38.b);
       `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=.139+.163*fish38.a+.065*fish38.g;
       `).replace("#include <opaque_fragment>",Vt+`
          float wink38= .361+.794*fish38.b;
          vec3 prism38=vec3(.892,.943,1.)+.174*cos(12.631*cos38+3.11*fish38.a+rd38.x*3.138+vec3(.7,2.49,4.11));
          vec3 glitter38=prism38*wink38*(.031+.149*mid38+.816*high38+1.08*spot38+.158*rim38);
          outgoingLight=outgoingLight*.776+glitter38*mix(1.,.281,smoothstep(.3,.771,fish38.g));
          #include <opaque_fragment>`)}}else t==="kombu"&&(e.depthWrite=!0),e.envMapIntensity=t==="kombu"?1.58:1.25,e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",Vt+(t==="kombu"?`
          float flash38= .666*high38+.274*mid38+1.197*spot38;
          diffuseColor.a=clamp(.321+.397*rim38*rim38+.422*flash38,.26,.92);
          outgoingLight=mix(outgoingLight*.753,vec3(.521,.301,.034),.26)+vec3(.984,.971,.927)*flash38;
       `:`
          outgoingLight+=.132*diffuseColor.rgb+.078*rim38+vec3(1.,.918,.825)*(.382*spot38+.229*high38+.137*mid38);
       `)+`
#include <opaque_fragment>`)};e.customProgramCacheKey=()=>"isle38_battera_"+t+o}}let Q;const J=512,mn=()=>!Q;function xr(){let e=623125;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Uint8Array(J*J*4);function a(l){const n=Float32Array.from({length:l*l},t);return(p,u)=>{const g=p*l/J,d=u*l/J,m=Math.floor(g),h=Math.floor(d),v=h*l,b=(h+1)%l*l,x=(m+1)%l,y=(g-m)*(g-m)*(3-2*(g-m)),C=(d-h)*(d-h)*(3-2*(d-h));return(n[v+m]*(1-y)+n[v+x]*y)*(1-C)+(n[b+m]*(1-y)+n[b+x]*y)*C}}const r=a(7),s=a(19),i=a(38),f=a(97),c=a(237);for(let l=0,n=0;l<J;l++)for(let p=0;p<J;p++,n+=4){const u=f(p,l),g=c(p,l),d=i(p,l),m=t();o[n]=255*(r(p,l)*.27+s(p,l)*.32+.21*d+.126*u+.074*g),o[n+1]=255*yr((d*.39+.34*u+.15*g+.12*m-.126)*1.34),o[n+2]=255*(.37*g+.41*m+.22*u),o[n+3]=255*(.52*u+.34*g+.14*m)}for(let l=0;l<691;l++){const n=Math.floor(t()*J),p=Math.floor(t()*J),u=1.04+t()**2*8.61,g=u*(.34+.58*t()),d=t()-.5,m=t()*12;for(let h=-13;h<=13;h++)for(let v=-13;v<=13;v++){const b=h/u,x=(v+h*d*.69)/g,y=(b*b+x*x)*(1+.22*Math.cos(7*b+m)*Math.sin(9*x-m));if(y>1.38)continue;const C=((n+h+J)%J+J*((p+v+J)%J))*4,M=y<1?Math.sqrt(1-y):0,k=1-Math.min(1,3.5*Math.abs(y-1));o[C+1]=Math.min(255,Math.max(0,o[C+1]*(1-.98*M)+54*k))}}return o}function Ne(e){return Q||(Q=new q(e||xr(),J,J,$t,Va),Q.name="可丽饼气孔与不规则焦点",Q.wrapS=Q.wrapT=G,Q.minFilter=fa,Q.magFilter=U,Q.generateMipmaps=!0,Q.anisotropy=4,Q.needsUpdate=!0,Q.userData.shared=!0,Q)}function yr(e){return Math.min(1,Math.max(0,e))}const wr={crepeTop:1,crepeEdge:2,airy:3,fraise:4,whip:3,rose1:5,crepeBed:6,puffShell:7,biscuit:8,pistachio:9,nutPaste:10};function Cr(e,t,o){if(t==="marron10"||t==="vermicelli10"||t==="meringue10")return Sr(e,t,o);if(t==="burnish"||t==="bakedCustard")return kr(e,t,o);if(t==="sesameMilk"||t==="cheeseHeart"||t==="silken"||t==="milkIce"||t==="matcha")return Mr(e,t,o);const a=wr[t];!a||o<1||(e.onBeforeRender=(r,s,i,f)=>{f.attributes.pastryRest||f.setAttribute("pastryRest",f.attributes.position)},e.roughness=[0,.527,.56,.477,.332,.442,.462,.632,.67,.439,.376][a],e.map=e.bumpMap=null,e.metalness=0,e.onBeforeCompile=r=>{r.uniforms.dessert={value:a},a===6?(r.vertexShader=`attribute vec4 cutFlesh;varying vec4 fleshCell;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fleshCell=cutFlesh;`),r.fragmentShader=`varying vec4 fleshCell;
`+r.fragmentShader):r.fragmentShader=`const vec4 fleshCell=vec4(.0,.0,.5,.0);
`+r.fragmentShader,r.uniforms.flakes={value:Ne()},r.vertexShader=`attribute vec3 pastryRest; varying vec3 localMillimetres; varying vec3 pastryN; varying vec2 fruitUV;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      localMillimetres=pastryRest*1000.;
      pastryN=normal;
      fruitUV=uv;
   `),r.fragmentShader=`varying vec3 localMillimetres; varying vec3 pastryN; varying vec2 fruitUV; uniform float dessert; uniform sampler2D flakes;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`
     vec3 at=localMillimetres;
     vec2 slice=vec2(at.x+.46*at.z,at.y-.61*at.z);
     vec2 grainUV=mix(at.xz,slice,step(1.5,dessert))*.0286;
     vec4 crumb=texture2D(flakes,grainUV);
     vec4 milk=texture2D(flakes,mat2(1.36,-1.04,1.13,1.29)*grainUV+vec2(.477,.311));
     if(dessert>6.5){
       // The moulded undersides turn through nearly 180 degrees. Blend
       // projections in object space to keep crumb size constant along a
       // shoulder or inside the puff, including as the lid is turned.
       vec3 w=pastryN*pastryN;
       w*=w;
       w/=max(dot(w,vec3(1.)),.0001);
       vec3 p=at*(dessert<8.5?.0429:.0372);
       crumb=texture2D(flakes,p.yz)*w.x+texture2D(flakes,p.zx)*w.y+texture2D(flakes,p.xy)*w.z;
       p=p*1.583+vec3(.327,.533,.291);
       milk=texture2D(flakes,p.zy)*w.x+texture2D(flakes,p.xz)*w.y+texture2D(flakes,p.yx)*w.z;
     }
     float pores=1.-smoothstep(.033,.232,crumb.g);
     float fine0=crumb.b-.5;
     float damp=crumb.r-.5;
     float tiny=milk.a-.5;
     float freckle=milk.g-.5;
     float heightMM=.0;
     float roughnessFactor=roughness;
     float pulp=0.,dairy=0.,pith=0.;
     // A knife skims a little Chantilly over the less exposed borders.
     // This field crosses the change of material and ends in short flecks.
     float clot=smoothstep(.103,.238,damp-.204*tiny+.253*freckle);
     float swipe=clot*clamp(.78+.187*freckle+.191*tiny,.0,.978);
     if(dessert<1.5){
       // Crepe lace where the pan touched the batter. A light dusting
       // of icing sugar sticks to cool patches and breaks the highlights.
       float heat=damp+.072*fine0+.192*(crumb.a-.5);
       float toast=smoothstep(-.013,.199,heat);
       vec3 crust=mix(vec3(1.,.957,.841),vec3(.773,.412,.138),toast);
       float charring=smoothstep(.157,.316,heat+.44*freckle);
       float flour=smoothstep(.06,.224,freckle+.374*fine0-.47*heat);
       crust=mix(crust*(1.-.49*charring),vec3(1.,.978,.878),flour*.667);
       diffuseColor.rgb*=crust*(1.+.123*fine0-.237*pores);
       heightMM=.071*damp-.058*pores+.037*freckle+.038*flour;
       roughnessFactor+=.076*flour+.143*tiny-.088*toast;
     }else if(dessert<2.5){
       diffuseColor.rgb*=vec3(1.,.997,.984)*(1.+.187*freckle-.159*pores+.15*damp);
       float torn=step(.5,fruitUV.y);
       float rolled=smoothstep(.12,.48,abs(fruitUV.x-.5)+.33*damp);
       diffuseColor.rgb*=vec3(1.,1.-.053*rolled,1.-.14*rolled)*(1.-.069*torn*pores);
       float vein=1.-smoothstep(.01,.121,crumb.g+.072*(milk.b-.5));
       float grip=smoothstep(.327,.497,abs(fruitUV.x-.5)+.36*freckle+.209*damp);
       float lint=clamp(swipe+.806*grip*smoothstep(-.12,.188,milk.r-.438),0.,1.);
       diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.,1.,.977)*(1.-.26*vein),
          vec3(.885,.85,.77)*(1.+.19*damp),lint);
       heightMM+=.052*lint-.012*vein;
       heightMM+=(.123*damp+.044*freckle-.038*pores+.014*fine0)*(1.+.33*torn);
       roughnessFactor+=.181*tiny-.061*pores-.043*lint;
     }else if(dessert<3.5){
       dairy=1.;
       float bed=step(1.9,fruitUV.y);
       float edge=bed*smoothstep(.265,.5,abs(fruitUV.x-.5)+.24*freckle);
       float tea=smoothstep(.05,.43,damp-.065*fine0);
       diffuseColor.rgb*=vec3(.921,.928,.938)*(1.-.105*edge+.044*tea);
       heightMM+=.097*swipe-.061*edge+.03*freckle;
     }else if(dessert<4.5){
       pulp=1.;
       // The small pale veins fan from the pith. Variation has no fixed
       // radial period, even when the fruit is turned towards the light.
       float section=step(3.5,fruitUV.y);
       float flesh=1.-step(1.5,fruitUV.y)+section;
       vec2 ray=vec2(fruitUV.x,fruitUV.y-(1.-flesh)*2.-4.*section);
       float white=1.-smoothstep(.137,.649,abs(ray.x)+.62*ray.y+.07*damp+.061*freckle);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.998,.604,.412),white*.81*section);
       vec2 longitudinal=vec2(ray.x/(ray.y+1.26),ray.y+.174*abs(ray.x));
       vec4 capillary=texture2D(flakes,longitudinal*vec2(.32,1.28)+crumb.ra*.021);
       float tissue=.34*(capillary.r-.5)+.43*(capillary.g-.5);
       pith=1.-smoothstep(.066,.381,abs(ray.x)+.237*ray.y+.081*damp);
       float vascular=flesh*(.473+.513*pith)*smoothstep(.012,.191,tissue);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.511,.336),.508*vascular);
       diffuseColor.rgb*=vec3(1.,1.+damp*.56,1.+damp*.55)*(1.+.122*fine0+.211*damp+.133*tissue*flesh);
       heightMM=.06*damp+.086*tissue*flesh+.026*freckle+.023*tiny;
       roughnessFactor+=.119*damp+.068*tiny-.046*vascular-.089*(1.-flesh)+.015*flesh;
     }else if(dessert<5.5){
       // A wiped patch of juice is part of the imprint in the Chantilly.
       // It catches a little more light than the airier ridges outside it.
       dairy=1.;
       float stain=smoothstep(.043,.751,fruitUV.x+.074*damp+.121*freckle);
       float foldNoise=smoothstep(.086,.236,damp-.34*freckle);
       roughnessFactor+=.041*foldNoise-stain*(.135+.149*freckle);
       heightMM=.043*damp+.069*foldNoise-.044*stain;
       diffuseColor.rgb*=vec3(1.,.998-.081*stain,.981-.047*stain);
     }else if(dessert<6.5){
       // Interpolate distance and the original cutting coordinates, not
       // a red outline painted on neighbouring vertices. The case where
       // a knife exits a thin sliver is the most revealing.
       vec2 fibre=fleshCell.xy;
       float hue=fleshCell.z;
       float skin=fleshCell.w;
       float s=fruitUV.x+.126*damp+.036*tiny+.041*freckle;
       float width=clamp(fwidth(fruitUV.x)*.634+.013,.019,.218);
       pulp=smoothstep(-width,width,s);
       pith=fruitUV.y;
       float stain=smoothstep(-.251,.115,s+.273*damp+.121*freckle);
       float joint=1.-smoothstep(.0,.167,abs(s)+.032*tiny);
       vec3 pearl=mix(vec3(.934,.869,.732),vec3(.878,.501,.34),.738*stain);
       pearl*=.909+.067*freckle+.134*damp;
       // A tapered fan of broken capillaries, denser on the outside.
       // Two adjacent slices have different axes and pith widths.
       vec2 veinUV=vec2(.096*fibre.x/max(.54,.89+.34*fibre.y),
                         .024*fibre.y+.013*abs(fibre.x)+.31*hue);
       vec4 veins=texture2D(flakes,veinUV+.009*milk.rb+.006*crumb.gr);
       float ray=smoothstep(.071,.233,veins.r-.484+.78*(veins.a-.5));
       float white=clamp(pith+.138*freckle+.382*(veins.r-.5)+.2*ray,.0,1.);
       vec3 ripe=mix(vec3(.329,.009,.007),vec3(.72,.022,.009),hue);
       ripe=mix(ripe,vec3(.191,.003,.007),skin*.71);
       vec3 flesh=mix(ripe,vec3(1.,.503,.348),.573*white+.136*ray);
       flesh*=vec3(1.+.172*damp,1.+.136*freckle,1.+.097*fine0);
       float cream=clamp(.645*swipe+.465*joint+.159*pores+.073*ray,0.,.731);
       cream*=smoothstep(-.146,.279,milk.r-.46+.733*joint+.48*swipe);
       flesh=mix(flesh,vec3(.832,.656,.534),cream);
       dairy=(1.-pulp)+pulp*cream;
       diffuseColor.rgb=mix(pearl,flesh,pulp)*(.978+.097*tiny+.093*freckle-.13*joint);
       heightMM=.137*clamp(s,-.228,.23)+pulp*(.025*freckle+.023*ray)+.116*cream-.044*joint;
       roughnessFactor=mix(.493,.353-.091*damp+.083*tiny+.116*cream,pulp);
     }
     else if(dessert<8.5){
       float cracked=step(7.5,dessert);
       float cutCell=step(2.9,fruitUV.y);
       float air=1.-smoothstep(.064,.246,milk.g-.247*damp);
       float warmth=clamp(.527+1.176*damp+.686*freckle-.33*pores,0.,1.);
       float bubble=1.-smoothstep(.044,.094,crumb.g+.312*damp);
       float openCell=(air*.719+bubble)*cutCell;
       // The inside of an airy choux colours less than the dry, toasted
       // craquelin. Crushed butter and sugar retain a few bright facets.
       vec3 toast=mix(vec3(.844,.533,.35),vec3(1.1,1.28,1.51),warmth);
       vec3 colour=mix(toast,vec3(1.,.984,.982),.51*cutCell);
       float pearl=smoothstep(.151,.282,fine0+.47*tiny+.119*damp)*cracked;
       diffuseColor.rgb*=colour*(1.+.277*tiny+.237*fine0-.232*pores-.083*air-.338*openCell);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.992,.917,.763),pearl*.432);
       heightMM=.395*damp+.192*freckle+.081*tiny-.093*pores-.27*openCell+.071*pearl;
       roughnessFactor+=.106*freckle+.04*pores-.233*pearl;
     }else{
       dairy=1.-step(9.5,dessert);
       float nut=1.-smoothstep(.004,.069,crumb.g+.212*freckle+.147*fine0);
       diffuseColor.rgb*=vec3(1.+.117*damp,1.+.11*damp,1.+.223*damp);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.257,.19,.033),.289*nut);
       heightMM=.17*damp+.059*tiny-.022*nut;
       roughnessFactor+=.144*damp+.05*nut+.036*step(2.9,fruitUV.y);
     }
     if(dairy>.0){
       float air=1.-smoothstep(.078,.18,milk.g);
       if(dessert>8.5){pores*=.34;air*=.594;}
       if(dessert<6.5){pores*=.64;air*=.81;}
       float fold=smoothstep(.497,.687,crumb.a-.123*pores);
       diffuseColor.rgb*=1.+dairy*(.093*damp-.158*air-.073*pores+.079*tiny);
       roughnessFactor+=dairy*(.084*air-.068*fold+.121*tiny);
       heightMM+=dairy*((dessert<6.5?.132:.206)*damp+.034*fold-.041*air-.063*pores+.034*freckle);
     }
     roughnessFactor=clamp(roughnessFactor,.207,.719);
    `).replace("#include <normal_fragment_maps>",`
     vec3 cutX=dFdx(-vViewPosition)*1000.,cutY=dFdy(-vViewPosition)*1000.;
     vec3 b0=cross(cutY,normal),b1=cross(normal,cutX);
     float detCut=dot(cutX,b0);
     vec3 grad=(dFdx(heightMM)*b0+dFdy(heightMM)*b1)*sign(detCut)/max(.000001,abs(detCut));
     normal=normalize(normal-grad*inversesqrt(1.+6.7*dot(grad,grad)));
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(.026-.009*dairy-.003*pulp); 
       if(dessert>3.5&&dessert<6.5)material.specularColor=vec3(.018+.011*pulp);
       if(dessert>8.5)material.specularColor=vec3(.024-.003*dairy);
    `).replace("#include <opaque_fragment>",`
     // Broad, shallow return from the milk fat and the cut flesh. Keep
     // the cream white in side light. Do not paint the source into RGB.
     #if NUM_DIR_LIGHTS > 0
       float muCut=dot(nonPerturbedNormal,directionalLights[0].direction);
       float wrapCut=smoothstep(-1.,.13,muCut)*(1.-smoothstep(.0,.89,muCut));
       vec3 bounced=reflectedLight.indirectDiffuse+diffuseColor.rgb*.193;
       float shear=.337+.314*dairy+.1*pulp;
       if(dessert<6.5)shear=.261+.274*dairy+.129*pulp;
       if(dessert>3.5&&dessert<4.5){
          float glisten=step(1.5,fruitUV.y)*(1.-step(3.5,fruitUV.y));
          vec3 shine=reflectedLight.indirectSpecular+reflectedLight.directSpecular;
          outgoingLight-=shine*(.591-.375*glisten);
          outgoingLight*=vec3(1.,.937,.929);
       }
       #ifdef ISLE_DINING
         // The slim window is behind the slice. Cool fill returns
         // through the warmer cream on the side facing the guest.
         if(dessert<6.5){
           float sky=tableHours.w*(1.-.54*tableHours.z);
           vec3 rim=vec3(.136,.114,.077)*dairy+vec3(.137,.013,.003)*pulp;
           outgoingLight+=sky*rim*diffuseColor.rgb*wrapCut;
         }
       #endif
       outgoingLight+=wrapCut*bounced*shear;
       outgoingLight+=pulp*vec3(.223,.038,.019)*sqrt(max(diffuseColor.rgb,vec3(.0)))*smoothstep(.16,1.,-muCut);
     #endif
     #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>a===6?"38f_patisserie_cradle":"38f_patisserie_slices")}let ke;function Mr(e,t,o){if(o<2)return;const a=Ne();if(t==="milkIce"){const s=e.onBeforeCompile;e.map=e.bumpMap=null,e.roughness=.371,e.onBeforeCompile=i=>{s(i);const f=`varying vec3 scoopN; varying float innerIce;
`;i.vertexShader=f+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 scoopN=normal; innerIce=uv.x;`),i.uniforms.wheyMap={value:a},i.fragmentShader=f+`uniform sampler2D wheyMap;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
        vec3 axes=scoopN*scoopN;
        axes*=axes;
        axes/=max(dot(axes,vec3(1.)),.001);
        vec3 atIce=vFlow*.031;
        vec4 butter=axes.z*texture2D(wheyMap,atIce.xy)
                   +axes.y*texture2D(wheyMap,atIce.zx)
                   +axes.x*texture2D(wheyMap,atIce.yz);
        float air=1.-smoothstep(.047,.234,butter.g);
        float crystal=butter.a-.492;
        float wet=smoothstep(.397,.679,butter.r+.084*crystal);
        float reliefIce=.059*crystal+.061*(butter.r-.537)-.026*air;
        diffuseColor.rgb*=vec3(1.,.992,.964)*(.992+.194*crystal+.041*wet-.16*air);
        float roughnessFactor=clamp(roughness+.082*air-.14*wet+.154*crystal,.218,.508);
        // Folded caramel has depth. Exposed spoon cuts and a vertical
        // cut sample this field in the same coordinates inside the ball.
        if(innerIce>8.){
           vec3 P=vFlow;
           float trail=.397*P.x+.115*P.z-.073*P.y;
           float bend=.25*P.x-.82*P.y+.41*P.z-.011*P.x*P.x;
           float duct=bend+8.64*sin(.37+.135*P.z+.059*P.y)
                    +2.69*cos(.094*P.x-.167*P.y)+.72*sin(trail)+.34*crystal;
           float width=clamp(1.73+.946*cos(trail*.59)+.418*sin(.31*P.z)+1.23*crystal,.48,3.54);
           float fold=1.-smoothstep(.021,width,abs(duct+.43*sin(.184*P.x)));
           float fine=(1.-smoothstep(.071,.68,abs(duct-1.67-2.27*sin(.15*P.z)+1.69*cos(.142*P.x))))
                    *smoothstep(.071,.812,.41*sin(.127*P.x)+.526*cos(.183*P.z));
           float roll=1.-smoothstep(.051,2.54,abs(.54*P.y+.193*P.x-1.81*cos(.142*P.x)-4.67*sin(.15*P.z)-5.73));
           float depth=1.-smoothstep(22.,28.,length(P));
           float amber=clamp(.74*fold+.38*fine+.31*roll,0.,.81)*depth*(.91+.356*crystal);
           vec3 syrup=mix(vec3(.353,.112,.031),vec3(.654,.271,.057),wet);
           diffuseColor.rgb=mix(diffuseColor.rgb,syrup,amber);
           roughnessFactor-=amber*.12;
        }
     `).replace("#include <normal_fragment_maps>",`
        vec3 aIce=dFdx(-vViewPosition)*1000.,bIce=dFdy(-vViewPosition)*1000.;
        vec3 lIce=cross(bIce,normal),rIce=cross(normal,aIce);
        float detIce=dot(aIce,lIce);
        vec3 gIce=(lIce*dFdx(reliefIce)+rIce*dFdy(reliefIce))*sign(detIce)/max(.000001,abs(detIce));
        normal=normalize(normal-gIce*inversesqrt(1.+18.*dot(gIce,gIce)));
     `)},e.customProgramCacheKey=()=>"38f_cream_scoop";return}if(!ke){const s=a.image.data,i=s.length>>2,f=new Uint8Array(i);for(let c=0;c<i;c++)f[c]=Math.min(255,Math.max(0,.53*s[4*c]+.69*s[4*c+1]+.23*s[4*c+3]-61));ke=new q(f,512,512,Ra),ke.wrapS=ke.wrapT=G,ke.generateMipmaps=!0,ke.magFilter=U,ke.minFilter=B,ke.anisotropy=4,ke.needsUpdate=!0,ke.userData.shared=!0}const r=e.onBeforeCompile;e.bumpMap=ke,e.bumpScale=t==="sesameMilk"?.001021:t==="matcha"?.00132:t==="silken"?668e-6:402e-6,e.map=null,e.onBeforeCompile=s=>{r(s),s.uniforms.wheyMap={value:a},s.uniforms.frozen={value:t==="matcha"||t==="sesameMilk"?2:0},s.fragmentShader=`uniform sampler2D wheyMap; uniform float frozen;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 surfaceUV=vec2(vFlow.x*.94-.46*vFlow.z,vFlow.y+.13*vFlow.z)*.023;
      surfaceUV+=frozen*.019*vec2(sin(vFlow.z*.717),cos(vFlow.x*.467));
      vec4 pores=texture2D(wheyMap,surfaceUV);
      vec4 milk2=texture2D(wheyMap,mat2(.78,.52,-.52,.78)*surfaceUV*1.83);
      float bubbles=1.-smoothstep(.016,.186,pores.g);
      float smallBubbles=1.-smoothstep(.048,.154,milk2.g);
      float warmth=pores.r-.461;
      if(frozen>1.5){
         vec4 small=texture2D(wheyMap,vec2(vFlow.z*.0186,vFlow.y*.024));
         vec4 rough=texture2D(wheyMap,vec2(vFlow.z*.0321+vFlow.y*.019,vFlow.y*.0374));
         float pore=1.-smoothstep(.032,.289,small.g*.77+rough.g*.23);
         diffuseColor.rgb*=mix(vec3(1.),vec3(.37,.373,.235),pore);
         diffuseColor.rgb*=clamp(.68+.613*small.a+.292*(rough.a-.48),.431,1.33);

      }
      diffuseColor.rgb*=vec3(1.,1.-.136*bubbles,1.-.19*bubbles);
      diffuseColor.rgb*=clamp(1.015+.132*warmth+.097*(milk2.a-.45)-.322*bubbles-.142*smallBubbles,.38,1.211);
   `)},e.customProgramCacheKey=()=>"38f_baked_cheese"}function kr(e,t,o){const a=t==="burnish";if(e.roughness=a?.362:.439,e.metalness=0,e.envMapIntensity=a?.9:.7,o<1)return;const r=Ne();e.onBeforeCompile=s=>{s.uniforms.copperChart={value:r},s.uniforms.sugarCoat={value:+a};const i=`varying vec3 fluted,fluteN; varying vec2 wall;
`;s.vertexShader=i+s.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     fluted=position*1000.;fluteN=normal;
     wall=uv;
   `),s.fragmentShader=i+`uniform float sugarCoat; uniform sampler2D copperChart;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
     float caramel=mix(clamp(wall.y,0.,1.),1.,sugarCoat);
     float cell=wall.x*(1.-sugarCoat);
     vec2 loc=vec2(fluted.z+.79*fluted.x,fluted.y-.49*fluted.x+.19*fluted.z);
     vec4 flour=texture2D(copperChart,loc*.0287);
     vec4 eggs=texture2D(copperChart,mat2(1.43,.71,-.71,1.43)*loc*.0331+vec2(.43,.78));
     if(sugarCoat>.5){
        vec3 w=fluteN*fluteN;w*=w;w/=max(dot(w,vec3(1.)),.0001);
        vec3 p=fluted*.0417;
        flour=w.x*texture2D(copperChart,p.zy)+w.y*texture2D(copperChart,p.xz)+w.z*texture2D(copperChart,p.yx);
        eggs=texture2D(copperChart,mat2(.46,.81,-.82,.43)*vec2(fluted.x-.49*fluted.z,fluted.y+.37*fluted.z)*.0303);
     }
     float starch=flour.r-.5, fleck=eggs.g-.5;
     float bubble=1.-smoothstep(.017,.173,flour.g+.24*starch);
     float bead=1.-smoothstep(.031,.113,eggs.g+.16*starch);
     float sugar=smoothstep(.47,.689,.76*eggs.r+.24*flour.a+.047*fleck);
     float thin=1.-caramel;
     float roughnessFactor=roughness+starch*.231+fleck*.09+.059*bubble-.102*sugar-.058*cell;
     diffuseColor.rgb*=1.+starch*(.227+.67*caramel)+.154*fleck+.092*(eggs.b-.5)-.212*bubble-.138*bead;
     diffuseColor.rgb*=vec3(1.,1.-.138*bubble*thin,1.-.28*(bubble+.7*bead)*thin);
     float heightMM=.126*starch+.078*fleck-.096*bubble-.052*bead
                   +caramel*(.329*starch-.034*fleck+.034*sugar-.044*bubble);
   `).replace("#include <normal_fragment_maps>",`
     vec3 tx=dFdx(-vViewPosition)*1000.,ty=dFdy(-vViewPosition)*1000.;
     vec3 e0=cross(ty,normal),e1=cross(normal,tx);
     float jac=dot(tx,e0);
     vec3 grad=(dFdx(heightMM)*e0+dFdy(heightMM)*e1)*sign(jac)/max(.000001,abs(jac));
     normal=normalize(normal-grad*inversesqrt(1.+6.4*dot(grad,grad)));
   `).replace("#include <lights_physical_fragment>",`
      #include <lights_physical_fragment>
      material.specularColor=vec3(.016+.009*caramel+.01*sugar);
   `).replace("#include <opaque_fragment>",`
     #if NUM_DIR_LIGHTS > 0
       float mu=dot(nonPerturbedNormal,directionalLights[0].direction);
       float spill=smoothstep(-1.,-.11,mu)*(1.-smoothstep(.0,.77,mu));
       outgoingLight+=thin*(.106+.388*spill+.38*cell)*(reflectedLight.indirectDiffuse+.156*diffuseColor.rgb)*vec3(1.,.919,.753);
     #endif
     #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"38f_copper_custard"}function Sr(e,t,o){if(o<1)return;const a=Ne();e.onBeforeCompile=r=>{r.uniforms.icingChart={value:a},r.uniforms.nutCourse={value:t==="meringue10"?0:t==="vermicelli10"?1:2};const s=`varying vec3 nutPoint; varying vec2 pressed;
`;r.vertexShader=s+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      nutPoint=position*1000.;pressed=uv;
   `),r.fragmentShader=s+`uniform sampler2D icingChart; uniform float nutCourse;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`
     float piped=1.-step(.5,abs(nutCourse-1.));
     vec2 p=mix(vec2(nutPoint.x-.48*nutPoint.z,nutPoint.y+.52*nutPoint.z),pressed,piped);
     vec4 meal=texture2D(icingChart,p*.047);
     vec4 bead=texture2D(icingChart,mat2(1.24,.71,-.71,1.24)*p*.0573+vec2(.42,.68));
     float ar=1.-smoothstep(.062,.239,meal.g);
     float mote=bead.b-.5;
     float broad=meal.r-.5;
     float dust=smoothstep(.172,.347,mote+.448*broad+.551*(meal.a-.5));
     float body=bead.g-.5;
     float dark=1.-smoothstep(.058,.154,bead.g);
     float coarse=1.-step(.5,nutCourse);
     float glaze=step(1.5,nutCourse)*(1.-pressed.x);
     float roughnessFactor=roughness+body*.095+broad*.131-.08*glaze*mote;
     float heightMM=.213*broad+.149*body-.136*ar+.061*dust-.059*dark;
     if(nutCourse<.5){
        diffuseColor.rgb*=1.+.33*body-.306*ar+.299*broad-.239*dark;
        heightMM*=1.57;
     }else if(nutCourse<1.5){
        diffuseColor.rgb*=1.+(.132*mote+.196*broad-.141*ar-.087*dark+.193*body);
        float powder=dust*(.193+.304*smoothstep(23.,45.,nutPoint.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.944,.87),powder);
        heightMM*=.74;
     }else{
        diffuseColor.rgb*=vec3(1.+.38*body,1.+.62*broad,1.+.31*body)*(1.-.22*ar+.21*mote);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.897,.786),.38*glaze*dust);
        roughnessFactor+=.24*(1.-glaze)-.1*smoothstep(.46,.746,meal.r);
        heightMM*=.894-.575*glaze;
     }
   `).replace("#include <normal_fragment_maps>",`
     vec3 tx=dFdx(-vViewPosition)*1000.,ty=dFdy(-vViewPosition)*1000.;
     vec3 e0=cross(ty,normal),e1=cross(normal,tx);
     float jac=dot(tx,e0);
     vec3 grad=(dFdx(heightMM)*e0+dFdy(heightMM)*e1)*sign(jac)/max(.000001,abs(jac));
     normal=normalize(normal-grad*inversesqrt(1.+7.1*dot(grad,grad)));
   `).replace("#include <lights_physical_fragment>",`
     #include <lights_physical_fragment>
     material.specularColor=vec3(.016+.011*glaze);
   `).replace("#include <opaque_fragment>",`
     #if NUM_DIR_LIGHTS > 0
       float mu=dot(nonPerturbedNormal,directionalLights[0].direction);
       float spill=smoothstep(-1.,-.14,mu)*(1.-smoothstep(.0,.82,mu));
       outgoingLight+=spill*(.227+.192*piped)*(.71*reflectedLight.indirectDiffuse+.201*diffuseColor.rgb)*vec3(1.,.952,.863);
     #endif
     #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"38f_pomme_marron"}const da={malt:[.594,0],brokenCrumb:[.69,0],chantilly:[.456,0],freshCut:[.345,0],bloom:[.492,0],bathButter:[.346,0],sorrel:[.48,0],cacao:[.228,0],nectar:[.165,0],confectioner:[.72,0],rawBatter:[.314,0]},zr=Object.keys(da);function Tr(e,t,o){const a=zr.indexOf(t);a<0||o<1||(e.envMapIntensity=[.62,.52,1.07,1.55,1.06,1.1,.74,1.84,2.38,.5,1.32][a],t==="nectar"&&(e.transparent=!0,e.forceSinglePass=!0,e.depthWrite=!1),e.map=null,e.bumpMap=Ne(),e.bumpScale=[142e-6,341e-6,138e-6,126e-6,177e-6,123e-6,26e-5,16e-6,11e-6,18e-5,37e-6][a],o===1&&(e.bumpScale*=.81),e.onBeforeCompile=r=>{r.uniforms.brunch={value:a},a<2&&(r.vertexShader=`varying vec3 mill; varying vec3 biscuitN;
`+r.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          mill=position*1000.;
          biscuitN=normal;
       `),r.fragmentShader=`varying vec3 mill; varying vec3 biscuitN;
`+r.fragmentShader),r.uniforms.foodChannel=ho,r.fragmentShader=`uniform float brunch; uniform int foodChannel;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",(a<2?`
       vec3 walls=biscuitN*biscuitN;
       walls*=walls;
       walls/=max(.001,dot(walls,vec3(1.)));
       vec3 pB=mill*.0313;
       vec4 barley=texture2D(bumpMap,pB.yz)*walls.x+texture2D(bumpMap,pB.xz)*walls.y+texture2D(bumpMap,pB.xy)*walls.z;
       pB=pB*1.69+vec3(.242,.547,.196);
       vec4 flour=texture2D(bumpMap,pB.zy)*walls.x+texture2D(bumpMap,pB.zx)*walls.y+texture2D(bumpMap,pB.yx)*walls.z;
       float broken=step(32.,vBumpMapUv.x);
      `:`
       float broken=0.;
       vec4 barley=texture2D(bumpMap,vBumpMapUv);
       vec4 flour=texture2D(bumpMap,vBumpMapUv*mat2(1.79,.394,-.524,1.636)+vec2(.331,.821));
      `)+`
       float speck=barley.b-.5;
       float toast=barley.r-.5;
       float roughnessFactor=roughness;
       float wetness=0.,film=0.;
       float crumb=1.-smoothstep(.051,.215,flour.g);
       float pore=1.-smoothstep(.035,.266,barley.g);
       if(brunch<1.5){
         float thin=barley.a-.5;

         float crust=1.-step(.5,brunch);
         float dust=pow(max(.0,flour.a-.327)*1.61,4.);
         float spots=smoothstep(.69,.858,barley.r-.25*speck+.33*thin);
         float dry=(1.-(.157+.32*broken)*pore-.112*crumb+speck*.31+thin*.174);
         vec3 browned=mix(vec3(1.),vec3(.752,.514,.24),spots*crust);
         diffuseColor.rgb*=browned*dry*(1.+toast*vec3(.15,.424,.667));
         diffuseColor.rgb+=vec3(.119,.081,.038)*dust;
         roughnessFactor=clamp(roughness+.16*pore-.241*toast+.152*thin,.38,.78);
       }else if(brunch<2.5){
         float foam=1.-smoothstep(.029,.214,barley.g);
         diffuseColor.rgb*=.984+speck*.174+toast*.056-.084*foam;
         roughnessFactor+=.18*speck+.058*foam-.072*toast;
         wetness=.15;
       }else if(brunch<3.5){
         float flesh=barley.a-.5;
         float slit=step(8.,vBumpMapUv.x);
         // A cut runs through the softer pith and the veins which
         // carry juice out towards the achenes. The berry skin has a
         // tighter, discontinuous reflection than the torn interior.
         float fibre=0.;
         if(slit>.5){
            vec2 tissue=vBumpMapUv-vec2(10.5,.23);
            tissue.x*=.689;
            tissue+=.034*(barley.rb-.48)+.009*(flour.rb-.52);
            float a=atan(tissue.y,tissue.x);
            float radial=length(tissue);
            vec2 path=vec2(a*.267+radial*.053,radial*.303);
            float vessel=texture2D(bumpMap,path).r;
            float fans=texture2D(bumpMap,path*vec2(.69,1.34)+.42).a;
            fibre=smoothstep(.51,.746,vessel+.22*(fans-.572))
               *smoothstep(.084,.239,radial)*(1.-smoothstep(.306,.403,abs(tissue.x)));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.985,.427,.297),fibre*.39);
         }
         diffuseColor.rgb*=1.+speck*.191+flesh*.263+toast*.255;
         wetness=smoothstep(.291,.721,barley.r+.161*flesh+.127*slit+.176*fibre);
         roughnessFactor=clamp(.351+slit*.022-wetness*.154+speck*.136,.187,.497);
         film=.25+.47*wetness;
       }else if(brunch<4.5){
         float powder=smoothstep(.21,.69,barley.r+.396*speck);
         diffuseColor.rgb*=.83+speck*.432+powder*.38;
         roughnessFactor=.362+powder*.241;
       }else if(brunch<6.5){
         diffuseColor.rgb*=.977+speck*.119+toast*.135;
         roughnessFactor+=toast*.173;
         if(brunch<5.5){
            float warm=1.-smoothstep(.116,.522,barley.r+.227*speck);
            diffuseColor.rgb*=1.-vec3(.026,.069,.133)*warm;
            roughnessFactor-=.091*warm;
         }
         wetness=.38;
       }else if(brunch<8.5){
         wetness=.94;film=.87;
         roughnessFactor+=.056*toast;
       }else if(brunch>9.5){
         diffuseColor.rgb*=1.+speck*.12-.051*pore;
         wetness=.43;
       }
      `).replace("#include <opaque_fragment>",`
        float contour=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
        float lightwrap=contour*contour;
        vec3 glow=diffuseColor.rgb*lightwrap;
        if(brunch>1.5&&brunch<6.5){
          // A little diffuse light reappears across thin, moist edges.
          outgoingLight+=glow*(brunch<2.5?.111:.216);
        }else if(brunch>7.5&&brunch<8.5){
          float depth38=smoothstep(.14,4.1,vBumpMapUv.y);
          float catchLight=smoothstep(.07,.72,length(reflectedLight.directSpecular+reflectedLight.indirectSpecular));
          outgoingLight+=glow*vec3(.23,.108,.011);
          diffuseColor.a=clamp(.33+.548*depth38+.46*catchLight+.23*lightwrap,.26,.984);
        }else if(brunch<1.5){
          outgoingLight+=diffuseColor.rgb*(.029+.042*lightwrap);
        }
        ${vo}
        #include <opaque_fragment>
      `),a<2&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
       float porosity=barley.r*.42+speck*.283+flour.a*.19-pore*.24-crumb*.116;
       vec2 delta=vec2(dFdx(porosity),dFdy(porosity))*bumpScale*(1.+broken*.89);
       delta/=max(vec2(.000042),vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition))));
       delta*=inversesqrt(1.+dot(delta,delta)*5.);
       normal=perturbNormalArb(-vViewPosition,normal,delta,faceDirection);
    `))},e.customProgramCacheKey=()=>a<2?"isle38_malt_golden":"isle38_piped_2")}const Ct={12:"wheat silkBread",14:"milkIce wafer caramel",16:"vesicle packedIce",39:"porphyra butterPear",44:"dashi tetsu",49:"ribeye primeBark",51:"cornicione pomodoro",54:"toastCut",56:"bechamel gruyere",57:"lamb lambCore",58:"matbucha tomatoSkin",59:"cochinita masa diced lombarda",65:"tobiko tobikoMembrane",67:"lotusLeaf thigh67",90:"cuke90",91:"cedar puree91 breadCrumb toastCut",96:"soy96 husk96"};for(const e in Ct)Ct[e]=new Set(Ct[e].split(" "));const _r=e=>Ct[e];function Fr(e,t,o,a,r,s){if(t*o<41||t<7&&o<7||!Number.isInteger(t)||!Number.isInteger(o))return;(e.grids??(e.grids=[])).push(e.ix.length,s,t,o,(a?1:0)|(r?2:0))}const Rt=new Map;function Lr(e){if(Rt.has(e))return Rt.get(e);const t=e===0?"crisp":e===1?"fibre":"other",o=512,a=o*o,r=new Float32Array(a),s=new Float32Array(a),i=ee(961325);if(e===0)for(let l=0;l<4134;l++){const n=i(0,o),p=i(0,o),u=1.33+i()**3*8.31,g=i(.514,1.37),d=i(.223,.891),m=i(-.41,.53),h=Math.ceil(2.31*u);for(let v=Math.floor(p)-h;v<=p+h;v++)for(let b=Math.floor(n)-h;b<=n+h;b++){const x=(b+o)%o+(v+o)%o*o,y=lt(b-n+m*(v-p),(v-p)*g)/u;y>1.422||(r[x]=j(r[x],xe(j(0,1-y*y))*d),s[x]=j(s[x],d*ft(-((y-.97)**2)*26.1)))}}const f=new Uint8Array(a*4);for(let l=0,n=0;l<o;l++)for(let p=0;p<o;p++,n++){const u=p/o,g=l/o,d=w(u*5.714,g*4.582,7.33),m=w(u*13.42,g*14.91,12.31),h=g+.0246*d+.0082*m+.0187*A(u*10.386+g*4.213),v=w(u*31.44,g*41.481,16.31),b=w(u*92.34,g*106.928,18.11),x=w(u*243,g*246,13.61);let y=.507+.127*d+.171*m+.117*v+.114*b+.106*x,C=.478+.236*d+.187*m+.21*v+.126*b+.155*x,M=.473+.193*v+.238*b+.197*x;if(t==="crisp"){const k=w(14.212*u+1.119*d,36.634*g+.917*m,12.74),S=X(1-Le(k+.238)*5.46);y+=.386*r[n]-.447*s[n]-.127*S,C+=.31*r[n]-.287*s[n]-.171*S,M+=.281*s[n]+.129*S}else if(t==="fibre"){const k=w(7.711*u+.931*d,17.365*h,.703),S=w(19.374*u+1.273*k,51.674*h,22.337),T=w(29.327*u,118.316*h+.726*k,37.847),L=Le(N(93.711*h+.496*k+.236*m))**24;y+=.221*k+.226*S+.201*T-.162*L,C+=.138*k+.283*S+.201*T+.277*L,M+=.487*S+.192*T}f[4*n]=255*_(y),f[4*n+1]=255*_(C),f[4*n+2]=255*_(M),f[4*n+3]=255*_(.518+.361*x+.181*b+.166*v)}const c=new q(f,o,o);return c.generateMipmaps=c.needsUpdate=c.userData.shared=!0,c.minFilter=B,c.magFilter=U,c.wrapS=c.wrapT=G,c.anisotropy=4,Rt.set(e,c),c}function Pr(e,t,o){const a=["siuBark","siuLean","siuFat","siuBone","siuPlum","siuJus"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile;e.map=e.bumpMap=Lr(nt(2,a)),e.envMapIntensity=[1.46,1.16,1.4,1.03,1.52,1.38][a],e.onBeforeCompile=s=>{r(s);const i=[1.163,.881,1.126,.321,1.53,1.427][a];s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
       vec4 roast38=texture2D(map,vMapUv);
       float charS=roast38.g;
       float wetS=roast38.b;
       float fleckS=roast38.a;
       diffuseColor.rgb*=.847+.191*charS+.126*fleckS;
    `+(a===0?`
       vec3 brown38=mix(vec3(.23,.18,.173),vec3(1.492,1.397,.973),smoothstep(.072,.947,charS));
       diffuseColor.rgb*=brown38;
       diffuseColor.rgb+=vec3(.066,.017,.001)*pow(charS,3.);
    `:a===1?`
       diffuseColor.rgb*=.894+.259*charS;
       diffuseColor.rgb+=vec3(.051,.031,.022)*smoothstep(.672,.983,wetS)*charS;
    `:"")).replace("#include <roughnessmap_fragment>",`
       float roughnessFactor=roughness+.131*(wetS-.53)+.073*(fleckS-.58);
    `).replace("#include <opaque_fragment>",`
       vec3 A38=normalize(vViewPosition);
       vec3 F38=normalize((vec4(reflect(-A38,normal),0.)*viewMatrix).xyz);
       float rimS=pow(1.-clamp(abs(dot(A38,normal)),0.,1.),3.28);
       float lineS=exp2(-abs(F38.y-.657-.16*F38.z)*111.)*smoothstep(-.34,.471,F38.x);
       float topS=exp2(-abs(F38.z+.747-F38.x*.127)*133.)*smoothstep(.217,.653,F38.y);
       float sourceS=pow(max(0.,dot(F38,normalize(vec3(-.716,.68,.385)))),161.);
       float sideS=pow(max(0.,dot(F38,normalize(vec3(.748,.838,-.493)))),203.);
       float keyS=pow(max(0.,dot(F38,normalize(vec3(.154,.711,.594)))),249.);
       float skyS=pow(max(0.,dot(F38,normalize(vec3(-.47,.591,-.791)))),52.);
       float verticalS=exp2(-abs(.644-F38.x+F38.z*.34)*78.)*smoothstep(.14,.45,F38.y);
       vec3 sheenS=vec3(.939,.949,1.)*(sourceS+skyS*.39+verticalS*.461+sideS*.733)
               +vec3(1.,.881,.751)*(lineS*.477+topS*.662+keyS*.804);
       outgoingLight+=(sheenS*(.893+.291*fleckS+.321*wetS)+.063*rimS)*${i.toFixed(3)};
       outgoingLight+=diffuseColor.rgb*vec3(.131,.057,.037)*(.639+.347*charS);
       ${a>=4?`
          float sideWindow=pow(max(0.,dot(F38,normalize(vec3(-.724,.216,.516)))),103.);
          float narrow=exp2(-abs(F38.x+.224*F38.y+.751)*87.)*smoothstep(-.217,.214,F38.z);
          float amberLight=pow(max(0.,dot(F38,normalize(vec3(.591,.197,.721)))),54.);
          outgoingLight+=vec3(1.,.957,.881)*(sideWindow*.832+narrow*.711+.391*amberLight);
          outgoingLight+=diffuseColor.rgb*vec3(.191,.133,.043)*(.683+rimS*3.541);
       `:""}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_siu"+a}const{min:Do,max:$o,exp:Dr}=Math;let le;function $r(){if(le)return le;const e=512,t=new Uint8Array(4*e*e),o=a=>Do(1,$o(0,a))*255;for(let a=0,r=0;a<e;a++)for(let s=0;s<e;s++){const i=s*.0587,f=a*.0587,c=w(i*.217,f*.37,7.41),l=w(i*.71,f*.817,12.39),n=w(i*3.73,f*3.441,4.71),p=w(i*7.13,f*6.915,21.7),u=.716*n+.634*p+.14*l,g=$o(0,.611+u),d=Dr(-((u-.541)**2)*174),m=f+.67*c+.16*l,h=w(.51*i,1.36*m,41.31),v=w(.37*i,5.19*m,1.73),b=w(1.23*i,9.111*m,32.113);t[r++]=o(.51+.247*h+.316*v+.223*b+.08*p),t[r++]=o(.419+.261*c+.13*l+.177*n+.233*v),t[r++]=o(.542+.416*u-.311*d+.117*l),t[r++]=o(.716*Do(1,g)+.294*l+.241*c+.211*n)}return le=new q(t,e,e),le.wrapS=le.wrapT=$e,le.generateMipmaps=le.needsUpdate=le.userData.shared=!0,le.minFilter=B,le.magFilter=U,le.anisotropy=4,le}function qr(e,t,o){if(!["goldSand","thigh67","blackCap"].includes(t)||o<2)return;const a=t==="goldSand",r=t==="blackCap",s=e.onBeforeCompile;e.map=e.bumpMap=$r(),e.onBeforeCompile=i=>{s(i),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
       vec4 cut67=texture2D(map,vMapUv);
       float clear67=smoothstep(.274,.813,cut67.a);
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${a?`
          diffuseColor.rgb*=vec3(.73,.61,.523)+cut67.b*vec3(.527,.797,.933);
          diffuseColor.rgb*=.883+.243*cut67.a;
       `:r?`
          diffuseColor.rgb*=.812+.217*cut67.r+.143*cut67.g;
       `:`
          diffuseColor.rgb*=.691+.347*cut67.r+.317*cut67.g;
          diffuseColor.rgb+=vec3(.081,.076,.059)*smoothstep(.681,.994,cut67.r);
       `}
    `)},e.customProgramCacheKey=()=>"67fill/"+t}const{sin:ha,cos:Ur,floor:Ee,ceil:Br,max:Mt,min:Ir,sqrt:Ar,abs:Nt}=Math,Se=e=>Mt(0,Ir(1,e)),co=e=>e*e*(3-2*e);function ye(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function z(e,t,o=t){const a=Float32Array.from({length:t*o},()=>e()*2-1);return(r,s)=>{const i=r*t,f=s*o,c=Ee(i),l=Ee(f),n=co(i-c),p=co(f-l),u=(c+t)%t,g=(l+o)%o,d=(u+1)%t,m=(g+1)%o;return(1-p)*((1-n)*a[g*t+u]+n*a[g*t+d])+p*((1-n)*a[m*t+u]+n*a[m*t+d])}}const Gt=new Map;function re(e,t,o,a){if(Gt.has(e))return Gt.get(e);const r=new Uint8Array(t*t*4);a(r,t,o);const s=new q(r,t,t);return s.colorSpace=ua,s.wrapS=s.wrapT=G,s.generateMipmaps=s.userData.shared=s.needsUpdate=!0,s.minFilter=B,s.magFilter=U,s.anisotropy=4,s.name=e,s.userData.period=o,Gt.set(e,s),s}function jr(e,t,o){const a=ye(145723),r=t/o,s=new Float32Array(t*t*4),i=z(a,17,23),f=z(a,27,19),c=z(a,62,71),l=z(a,69,58),n=z(a,45,39),p=z(a,86,91),u=z(a,167,119),g=z(a,316,351),d=z(a,484,538),m=z(a,99,143);for(let h=0;h<1647;h++){const v=a()*t,b=a()*t,x=a()*6.283,C=(h<487?.39+a()*.677:.128+a()*.384)*r,M=C*(.41+a()*.574),k=Br(C*1.41),S=Ur(x),T=ha(x),L=a()*.47-.27,P=a()*.6-.32,D=a(),$=.26+.68*a(),I=a(),E=a()<.164?.53+a()*.461:0;for(let W=Ee(b)-k;W<=b+k;W++)for(let Z=Ee(v)-k;Z<=v+k;Z++){const we=Z-v,Re=W-b,Ce=(S*we+T*Re)/C,tt=(-T*we+S*Re)/M+L*Ce*Ce,ut=Mt(.67*Ar(Ce*Ce+tt*tt)+.33*Mt(Nt(Ce),Nt(tt)),Nt(tt*.91+Ce*P));if(ut>1)continue;const Be=((W+t)%t*t+(Z+t)%t)*4,Ut=co(Se((1-ut)*3.4)),_o=Ut*(.68+.316*$);s[Be]+=_o*((D-.47)*1.48+.24*Ce-s[Be]),s[Be+1]+=_o*((1-ut*ut)*$-.24+.16*tt-s[Be+1]),s[Be+2]+=Ut*(I-.5-s[Be+2]),s[Be+3]+=Ut*(E-s[Be+3])}}for(let h=0,v=0;h<t;h++)for(let b=0;b<t;b++,v+=4){const x=b/t,y=h/t,C=g(x,y),M=d(x,y),k=x+.0083*i(x,y)+.0034*c(x,y)+.0012*C,S=y+.0073*f(x,y)+.0031*l(x,y)+.0012*M,T=((Ee(S*t)+t)%t*t+(Ee(k*t)+t)%t)*4,L=n(k,S),P=p(k,S),D=u(k,S),$=m(k,S),I=s[T+3]*.78+Mt(0,($+.56*D+.49*M+.381*C-.763)*.961),E=s[T+2]*.49+.146*P+.14*$+.134*C+.129*L;e[v]=255*Se(.492+.41*s[T]+.107*L+.106*P+.085*D+.081*C+.06*M),e[v+1]=255*Se(.441+.419*s[T+1]+.107*L+.098*P+.074*D+.058*C+.039*M),e[v+2]=255*Se(.479+E),e[v+3]=255*Se(I)}}function Vr(e,t){const o=ye(38153),a=z(o,373,387),r=z(o,173,161),s=z(o,114,26),i=z(o,13,9),f=z(o,32,29),c=z(o,227,61);for(let l=0,n=0;l<t;l++)for(let p=0;p<t;p++,n+=4){const u=p/t,g=l/t,d=f(u,g),m=r(u,g),h=i(u,g),v=a(u,g),b=u+.013*h+.002*d+.001*ha(g*25.13274123),x=s(b,g),y=c(b,g),C=Se((m+.64*v+.437*d-.801)*1.51);e[n]=255*Se(.51+.143*d+.137*m+.073*v+.087*x+.074*y),e[n+1]=255*Se(.513+.138*x+.127*y+.111*m+.086*v+.071*d),e[n+2]=255*Se(.491+.265*h+.175*d+.143*x+.213*m+.11*y-.118*v),e[n+3]=255*C}}const va=()=>re("minced protein",768,24.71,jr),ba=()=>re("steamed flour",512,16.63,Vr);function Rr(e){const{width:t,data:o}=e.image,a=e.userData.period;return re(e.name+" · slopes",t,a,(r,s,i)=>{const f=s/(i*255),c=(l,n)=>4*((l+s)%s+(n+s)%s*s);for(let l=0,n=0;l<s;l++)for(let p=0;p<s;p++,n+=4)for(let u=0;u<2;u++){const g=1-u,d=u,m=c(p-g,l-d),h=c(p+g,l+d),v=c(p-2*g,l-2*d),b=c(p+2*g,l+2*d),x=(o[h+1]-o[m+1])*f*.5,y=(o[b+1]-o[v+1])*f*.25,C=(o[h+2]-o[m+2])*f*.5,M=(o[b+2]-o[v+2])*f*.25;r[n+u]=255*Se(.5+(.78*y+.22*x)/12),r[n+2+u]=255*Se(.5+(.53*x+.24*C+.23*M)/12)}})}const F=(e,t,o,a,r,s,i,f)=>Object.freeze({base:e,roughness:Object.freeze(t),relief:o,ior:a,scatter:r,length:s,transmission:i,tint:Object.freeze(f)}),Ye=Object.freeze({pineapple:F(16766008,[.441,.236],.039,1.364,.221,1.286,.162,[1,.756,.222]),pear:F(16773825,[.447,.251],.029,1.357,.27,.97,.114,[1,.933,.649]),lettuce:F(9283883,[.526,.328],.071,1.395,.238,1.076,.233,[.772,1,.198]),caesarSauce:F(16771775,[.367,.261],.026,1.379,.161,.884,.062,[.97,.918,.734]),toastCrumb:F(16767649,[.761,.531],.144,1.382,.186,.39,.033,[1,.835,.477]),toastEdge:F(12940839,[.659,.437],.089,1.412,.091,.231,.021,[1,.614,.231]),grana:F(16770478,[.644,.413],.091,1.414,.168,.913,.051,[1,.852,.519]),granaRind:F(12348961,[.749,.564],.058,1.44,.062,.22,.019,[1,.683,.324]),granaChip:F(16773065,[.581,.411],.037,1.416,.179,.681,.157,[1,.898,.661]),pearSkin:F(12301105,[.536,.337],.041,1.416,.141,.337,.044,[.903,1,.471]),blueCurd:F(16772540,[.647,.418],.114,1.402,.261,.572,.037,[1,.884,.614]),mozzarella:F(16775399,[.441,.225],.021,1.39,.283,1.06,.083,[1,.921,.817]),stracciatella:F(16773841,[.358,.148],.018,1.37,.271,.913,.096,[1,.893,.733]),soybean:F(12110152,[.438,.262],.009,1.391,.283,1.04,.112,[.889,1,.556]),groundBean:F(14146187,[.649,.456],.035,1.408,.172,.651,.041,[.941,1,.721]),testa:F(14868669,[.476,.317],.007,1.363,.19,.472,.231,[.991,1,.89]),podSkin:F(9018407,[.589,.371],.027,1.391,.137,.437,.093,[.83,1,.246]),podLining:F(13025640,[.584,.393],.048,1.398,.231,.569,.126,[.906,1,.516]),pubescence:F(14996869,[.684,.569],.003,1.412,.226,.354,.246,[1,.946,.64]),salt:F(16382709,[.458,.266],.007,1.544,.151,.316,.368,[1,.993,.943]),peaLeaf:F(3169802,[.514,.253],.023,1.371,.173,.346,.202,[.639,1,.256]),peaStem:F(7580717,[.48,.282],.012,1.358,.262,1.221,.247,[.785,1,.376]),amberEgg:F(9192209,[.441,.201],.008,1.369,.164,2.411,.41,[1,.453,.129]),oliveYolk:F(6186313,[.636,.419],.028,1.418,.16,.379,.04,[.874,1,.657]),clearBroth:F(16768131,[.186,.122],.004,1.336,.058,8.711,.239,[1,.843,.537]),pork:F(14923924,[.634,.457],.116,1.405,.214,.613,0,[1,.752,.581]),cutPork:F(14201491,[.643,.504],.085,1.393,.167,.476,0,[1,.784,.618]),prawn:F(16770262,[.467,.326],.033,1.371,.315,1.176,.069,[1,.849,.777]),noodle:F(16372567,[.537,.367],.036,1.41,.293,.731,.263,[1,.79,.354]),fat:F(16376764,[.47,.316],.045,1.443,.311,1.02,.067,[1,.831,.637]),shiitake:F(6570542,[.587,.347],.079,1.422,.064,.276,0,[1,.515,.333]),roe:F(16742403,[.329,.218],.004,1.356,.152,1.64,.639,[1,.371,.018]),oil:F(16765039,[.246,.143],.004,1.46,.01,1.71,.826,[1,.731,.214]),avocado:F(11846465,[.632,.434],.057,1.428,.316,.659,.044,[.914,1,.512]),avocadoDice:F(12244555,[.573,.361],.035,1.417,.352,.947,.074,[.891,1,.541]),cucumber:F(13360248,[.479,.307],.026,1.364,.33,1.37,.249,[.79,1,.483]),peel:F(5077530,[.439,.281],.041,1.392,.154,.364,.073,[.631,1,.296]),crabFibre:F(16773853,[.508,.338],.029,1.382,.315,.869,.143,[1,.904,.814]),crabSkin:F(16746594,[.453,.279],.022,1.39,.269,.601,.092,[1,.689,.488]),cellophane:F(14127680,[.332,.204],.006,1.373,.113,2.348,.571,[1,.632,.331]),caramel:F(7943441,[.437,.313],.018,1.419,.067,.548,.17,[1,.41,.094]),brownPork:F(13206856,[.571,.391],.088,1.411,.186,.64,.017,[1,.743,.437]),chive:F(5346612,[.431,.294],.027,1.373,.261,.671,.137,[.71,1,.113]),garlicChip:F(15582577,[.479,.351],.036,1.413,.274,1.021,.109,[1,.814,.319]),redPork:F(8594439,[.486,.252],.088,1.414,.129,.448,0,[1,.354,.139]),braisedPork:F(12288096,[.572,.393],.092,1.399,.209,.798,.043,[1,.716,.517]),barleySugar:F(9053959,[.331,.193],.009,1.393,.11,.891,.21,[1,.355,.079]),floret:F(16436313,[.534,.347],.024,1.396,.25,.913,.223,[1,.841,.307]),seared:F(7351826,[.528,.303],.123,1.422,.116,.596,0,[1,.536,.261]),steakCut:F(10446160,[.598,.364],.081,1.407,.193,.937,.012,[1,.672,.444]),cortex:F(15119221,[.529,.327],.023,1.482,.073,.271,0,[1,.723,.389]),medulla:F(7290401,[.677,.463],.183,1.426,.112,.427,0,[1,.586,.191]),soyReduction:F(8007688,[.387,.198],.019,1.406,.057,.69,.149,[1,.357,.049]),leek:F(15120489,[.48,.253],.036,1.393,.302,1.394,.261,[1,.809,.502]),capsicum:F(4944666,[.423,.223],.023,1.425,.171,.882,.067,[.648,1,.257]),kiln:F(4925209,[.427,.195],.053,1.522,0,0,0,[1,1,1]),porcelain:F(16316148,[.27,.198],.002,1.514,0,0,0,[1,1,1])});function xo(e){return((e-1)/(e+1))**2}const rt=e=>Number(e).toFixed(6);function O(e){const{roughness:[t,o],relief:a,ior:r,scatter:s,length:i,transmission:f,tint:c}=Ye[e];return"FoodMedium(vec4("+[t,o,a,xo(r)].map(rt).join(",")+"),vec3("+[s,i,f].map(rt).join(",")+"),vec3("+c.map(rt).join(",")+"))"}const Nr=`
 struct FoodMedium {
    vec4 surface;
    vec3 scattering;
    vec3 tint;
 };
 FoodMedium combineFood(FoodMedium a, FoodMedium b, float amount){
    return FoodMedium(mix(a.surface,b.surface,amount),mix(a.scattering,b.scattering,amount),mix(a.tint,b.tint,amount));
 }
 // Evaluate in a local frame fixed to the food before any tongs or
 // utensils deform it. The texture is isotropic in physical units.
 vec4 tissueTile(sampler2D dataMap, vec3 point, vec3 axis){
    vec3 q=axis*axis;
    q=q*q;
    q/=max(1e-6,q.x+q.y+q.z);
    return texture2D(dataMap,point.zy+vec2(.469,.251))*q.x
         + texture2D(dataMap,point.xz+vec2(.213,.793))*q.y
         + texture2D(dataMap,point.xy)*q.z;
 }
 void slopeFields(sampler2D slope,vec3 point,vec3 axis,out vec3 coarse,out vec3 fine){
    vec3 w=axis*axis;
    w*=w;
    w/=max(1.e-6,w.x+w.y+w.z);
    vec4 z=(texture2D(slope,point.xy)-.5)*(12.*w.z);
    vec4 y=(texture2D(slope,point.xz+vec2(.213,.793))-.5)*(12.*w.y);
    vec4 x=(texture2D(slope,point.zy+vec2(.469,.251))-.5)*(12.*w.x);
    coarse=vec3(y.r+z.r,x.g+z.g,x.r+y.g);
    fine=vec3(y.b+z.b,x.a+z.a,x.b+y.a);
 }
 vec3 tiltBySlope(vec3 n,vec3 g){
    vec3 tangent=g-dot(g,n)*n;
    return normalize(n-tangent*inversesqrt(1.+1.19*dot(tangent,tangent)));
 }
 vec3 tissueBump(vec3 n, float heightMM, vec3 posMM){
    vec3 u=dFdx(posMM),v=dFdy(posMM);
    vec3 a=cross(v,n),b=cross(n,u);
    float det=dot(u,a);
    vec3 g=(a*dFdx(heightMM)+b*dFdy(heightMM))*sign(det)/max(abs(det),.000051);
    g*=inversesqrt(1.+dot(g,g)*3.21);
    return normalize(n-g);
 }
`,Gr=`
 {
    vec3 orth=normalize(nonPerturbedNormal);
    vec3 eye=normalize(vViewPosition);
    vec3 lamp=vec3(0.,1.,0.),irradiance=vec3(0.);
    #if NUM_DIR_LIGHTS > 0
       lamp=directionalLights[0].direction;
       irradiance=directionalLights[0].color*RECIPROCAL_PI;
    #endif
    float mu=dot(orth,lamp);
    float facing=abs(dot(eye,orth));
    float grazing=pow2(1.-facing);
    float wrap=food.scattering.x;
    float path=exp(-max(.01,thicknessMM)/max(.001,food.scattering.y));
    // Thin-layer, single-direction diffusion approximation, not a
    // volume path tracer. Retain shadows and the diffuse base colour.
    vec3 albedo=material.diffuseColor;
    float halo=clamp((mu+.49)/1.49,0.,1.);
    vec3 diffuseFood=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse*(1.-wrap);
    diffuseFood+=albedo*irradiance*wrap*halo*(.78+.22*food.tint);
    float leak=path*food.scattering.z*(.28+grazing*.66+max(-mu,0.));
    diffuseFood+=irradiance*food.tint*sqrt(max(albedo,vec3(0.)))*leak;
    // A partial secondary wet interface has its own curved normal.
    // Reflection tracks the actual source directions and environment.
    vec3 coatN=tiltBySlope(tissueBump(orth,heightMM*1.34+meniscusMM,-vViewPosition*1000.),coatSlope);
    float coverage=smoothstep(.04,.91,film);
    float cosV=clamp(dot(eye,coatN),0.,1.);
    float fresnel=.031+.62*pow(1.-cosV,5.);
    float width=mix(.234,.149,coverage);
    vec3 coat=vec3(0.);
    #ifdef USE_ENVMAP
       coat=getIBLRadiance(eye,coatN,width)*fresnel;
    #endif
    #if NUM_DIR_LIGHTS > 0
      #pragma unroll_loop_start
      for(int i=0;i<NUM_DIR_LIGHTS;i++){
         {
            vec3 l=directionalLights[i].direction;
            float nL=max(0.,dot(l,coatN));
            vec3 h=normalize(l+eye);
            float nH=max(0.,dot(h,coatN));
            float alpha2=pow2(width*width);
            float D=RECIPROCAL_PI*alpha2/pow2(1.-(1.-alpha2)*nH*nH);
            float attenuation=min(1.,nL*7.81);
            coat+=directionalLights[i].color*(.031*.25*D*attenuation/max(.176,cosV));
         }
      }
      #pragma unroll_loop_end
    #endif
    coat=coat/(1.+coat*.619);
    outgoingLight=(diffuseFood*(1.-.034*coverage)+totalSpecular+coverage*coat)*access+totalEmissiveRadiance;
 }
`;function De(e,{id:t,base:o,vertDecl:a="",vert:r="",fragDecl:s="",evaluate:i,maps:f={},finish:c=""}){const l=Ye[o];e.metalness=0,e.roughness=l.roughness[0],e.userData.foodSurface=t,e.envMapIntensity=1,e.map=e.bumpMap=null,e.customProgramCacheKey=()=>"isle-food-"+t,e.onBeforeCompile=n=>{n.uniforms.foodChannel=ho;const p=["uniform int foodChannel;"];for(const[u,g]of Object.entries(f))p.push("uniform sampler2D "+u+";"),n.uniforms[u]={value:g};n.vertexShader=a+`
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+r),n.fragmentShader=[p.join(`
`),s,Nr,n.fragmentShader].join(`
`),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
       vec3 baseSlope=vec3(0.),coatSlope=vec3(0.);
       FoodMedium food=${O(o)};
       float thicknessMM=2.,heightMM=0.,wetness=0.,film=0.,meniscusMM=0.,access=1.;
       ${i}
       wetness=clamp(wetness,0.,1.);
       film=clamp(film,0.,1.);
       float roughnessFactor=mix(food.surface.x,food.surface.y,wetness);
       roughnessFactor=mix(roughnessFactor,${rt(Ye.oil.roughness[1])},.51*film);
    `).replace("#include <normal_fragment_maps>",`
       normal=tiltBySlope(tissueBump(normal,heightMM,-vViewPosition*1000.),baseSlope);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(mix(food.surface.w,${rt(xo(Ye.oil.ior))},film));
    `).replace("#include <opaque_fragment>",Gr+c+vo+`
#include <opaque_fragment>`)}}const{min:Or,max:Kr,sin:Er}=Math,_e=e=>Kr(0,Or(1,e)),yo=e=>e==="pine21"||e==="mash90"||e==="cuke90"||e==="snow90";function Wr(e,t){const o=ye(2237675),a=z(o,361,61),r=z(o,13,7),s=z(o,137,11),i=z(o,61,15),f=z(o,233,171),c=z(o,56,67),l=z(o,19,8),n=z(o,29,25);for(let p=0,u=0;p<t;p++)for(let g=0;g<t;g++,u+=4){const d=g/t,m=p/t,h=r(d,m),v=d+.013*h+.0031*Er(m*12.56637+.731*h)+.005*n(d,m),b=a(v,m),x=i(v,m),y=s(v,m),C=c(v,m),M=f(v,m),k=_e((.53*y+.29*x+.31*b+.064*M-.236)*2.73);e[u]=255*_e(.551+.133*x+.115*y+.077*b+.049*M-.18*k),e[u+1]=255*_e(.546+.163*x+.189*y+.211*b+.068*M-.119*k),e[u+2]=255*_e(.395+.267*C+.208*x+.243*h+.112*M+.123*y),e[u+3]=255*_e(.436+.37*l(v,m)+.227*n(v,m)+.196*x+.065*b)}}function Hr(e,t){const o=ye(816624),a=z(o,13,10),r=z(o,39,47),s=z(o,74,65),i=z(o,119,97),f=z(o,221,253),c=z(o,323,329),l=z(o,29,107);for(let n=0,p=0;n<t;n++)for(let u=0;u<t;u++,p+=4){const g=u/t,d=n/t,m=r(g,d),h=a(g,d),v=g+.009*m+.008*h,b=d+.013*h,x=f(g,d),y=c(g,d),C=i(v,b),M=l(v,b),k=s(v,b),S=_e((x+.461*y+.493*M-.857)*2.23);e[p]=255*_e(.485+.173*m+.152*h+.107*C+.093*x+.072*M+.059*y),e[p+1]=255*_e(.523+.17*k+.136*C+.11*x+.092*y+.097*M-.075*S),e[p+2]=255*_e(.479+.383*h+.245*m+.141*k-.077*C+.209*x+.058*y),e[p+3]=255*_e(S+.075*m)}}const qo=()=>re("撕开的蟹肌",512,14.63,Wr),Lt=()=>re("果肉薄壁细胞",512,16.89,Hr),mt=`
 varying vec3 vCell;
 varying vec4 vFresh;
 varying vec2 vComb;
`;function Yr(e,t,o){if(!yo(t)||(e.envMapIntensity=.887,o!==2))return;if(t==="pine21"){De(e,{id:"cut-pineapple",base:"pineapple",maps:{cells21:Lt(),pulp21:qo()},vertDecl:mt+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:mt,evaluate:`
          vec3 ax=normalize(cross(dFdx(vCell),dFdy(vCell)));
          vec4 juice=tissueTile(cells21,vCell/17.628,ax);
          vec4 fibre=texture2D(pulp21,(vComb.yx+.166*juice.rb)/vec2(13.91,29.774));
          vec4 sac=tissueTile(cells21,(vCell+.71*juice.rgb)/27.321,ax);
          float cell=juice.g-.52, threads=fibre.g-.49;
          float dew=smoothstep(.361,.831,juice.b+.24*fibre.b);
          diffuseColor.rgb*=.981+.207*cell+.158*threads+.164*(juice.r-.481)+.274*(sac.r-.47);
          wetness=.377+.316*dew+.163*vFresh.y;
          heightMM=.057*cell+.047*threads+.036*(juice.r-.471)+.043*(sac.r-.47);
          thicknessMM=mix(3.86,.571,vFresh.x);
          film=.187+.461*dew;
          meniscusMM=.007*film;
          access=.981-.143*vFresh.w;
       `});return}const a=t==="snow90",r=t==="mash90",s=a?"crabFibre":r?"avocado":"cucumber",f=`
    vec3 nLocal=normalize(cross(dFdx(vCell),dFdy(vCell)));
    food=combineFood(food,${O(a?"crabSkin":r?"avocadoDice":"peel")},vFresh.r);
    access=clamp(vFresh.b,.32,1.);
 `,c=`
    vec4 tissue=texture2D(cellTexture,vComb/14.63);
    float segment=vFresh.r*smoothstep(.031,.781,tissue.a);
    food=combineFood(food,${O("crabSkin")},segment);
    float pigment=1.+.846*(tissue.r-.513);
    diffuseColor.rgb*=pigment*mix(vec3(1.),vec3(1.036,1.-.511*tissue.a,1.-.659*tissue.a),segment);
    thicknessMM=max(.13,vFresh.a);
    wetness=.211+.648*vFresh.g+.787*(tissue.b-.233);
    heightMM=1.961*food.surface.z*(tissue.g-.48);
    film=smoothstep(.404,.813,tissue.b+.291*vFresh.g)*(.517+.319*segment);
    meniscusMM=film*.021;
 `;De(e,{id:"cold-pick-"+t,base:s,maps:{cellTexture:a?qo():Lt()},vertDecl:mt+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:mt,evaluate:f+(a?c:`
    vec4 tissue=tissueTile(cellTexture,vCell/16.89,nLocal);
    float sap=vFresh.g*.52+tissue.b*.71;
    float grain=(tissue.r-.5);
 `+(r?`
    float smoothCut=vFresh.a;
    float pulp=1.-.67*smoothCut;
    diffuseColor.rgb*=1.+(.58*grain+.163*tissue.a)*pulp;
    diffuseColor.rgb+=vec3(.057,.054,.006)*tissue.a*(.63+.213*vFresh.r);
    wetness=sap*(.71+.19*vFresh.r)+.136*smoothCut;
    heightMM=1.313*food.surface.z*(tissue.g-.5)*pulp;
    thicknessMM=2.646-1.319*vFresh.r;
    film=smoothstep(.623,.926,sap)*(.241+.151*smoothCut+.211*vFresh.r);
    meniscusMM=.017*film;
 `:`
    float skin=vFresh.r,interior=vFresh.a;
    wetness=clamp(sap+.123+interior*.151,.08,.956);
    diffuseColor.rgb*=1.+.327*grain+.091*tissue.a*skin;
    thicknessMM=mix(mix(1.946,.74,interior),.458,skin);
    heightMM=food.surface.z*(tissue.g-.49)*(.79+.19*skin);
    film=smoothstep(.416,.941,sap)*(.411+.28*interior);
    meniscusMM=.019*film;
 `))})}const{max:Xr,min:xa,sqrt:Uo,floor:gt,exp:Jr}=Math,Ue=e=>Xr(0,xa(1,e)),Zr=e=>(e=Ue(e),e*e*(3-2*e));function Qr(e,t){const o=ye(114288491),a=z(o,31,5),r=z(o,142,31),s=z(o,72,12),i=z(o,236,48),f=z(o,8,6),c=z(o,24,17),l=z(o,62,69),n=z(o,114,107),p=z(o,243,234),u=z(o,17,21),g=z(o,34,39);for(let d=0,m=0;d<t;d++)for(let h=0;h<t;h++,m+=4){const v=h/t,b=d/t,x=f(v,b),y=c(v,b),C=v+.014*x+.0021*y,M=b+.006*y,k=a(C,M),S=s(C,M),T=r(C,M),L=i(C,M),P=k*.357+S*.343+T*.261+L*.177,D=Zr((-k-.22-.166*S)*2.04),$=l(v,b)*.561+.337*n(v,b)+.213*p(v,b),I=.48+.291*u(v,b)+.213*g(v,b);e[m]=255*Ue(.529+.416*P-.183*D+.116*$),e[m+1]=255*Ue(.51+.577*P-.131*D+.081*L),e[m+2]=255*Ue(I+.072*S-.113*$+.141*D),e[m+3]=255*Ue(.492+.588*$+.106*y)}}const e1=()=>re("横切肋束与收汁",512,21.84,Qr);function t1(e,t){const o=ye(883111137),a=29,r=22,s=z(o,7,8),i=z(o,16,17),f=z(o,11,13),c=z(o,114,148),l=z(o,57,68),n=Array.from({length:a*r},()=>[o()*.973,o()*.977,.526+.671*o()]);for(let p=0,u=0;p<t;p++)for(let g=0;g<t;g++,u+=4){const d=g/t,m=p/t,h=s(d,m),v=i(d,m),b=f(d,m),x=c(d,m),y=l(d,m),C=(d+.023*h+.0075*v+.0019*y)*a,M=(m-.019*b+.0076*v+.0017*y)*r;let k=9,S=9,T=0;for(let $=gt(M)-1;$<=gt(M)+1;$++)for(let I=gt(C)-1;I<=gt(C)+1;I++){const E=n[(I+a)%a+a*(($+r)%r)],W=(E[0]+I-C)**2+(E[1]+$-M)**2;W<k?(S=k,k=W,T=E[2]):S=xa(S,W)}const L=Uo(S)-Uo(k),D=Jr(-L*L*(18.2-7*y-6.7*b))*(.747+.238*y+.222*b+.11*x)*T+.086*y+.064*x;e[u]=255*Ue(.125+.864*D+.071*T+.063*h),e[u+1]=255*Ue(.217+.843*D+.11*x),e[u+2]=255*Ue(.429+.216*b+.131*v-.217*D),e[u+3]=255*Ue(.514+.217*y+.171*x+.088*h)}}const o1=()=>re("松质骨横梁与骨髓",512,16.59,t1),Bo=`
 varying vec3 vStrip;
 varying vec4 vLayer;
 varying vec2 vRind;
`,a1=`
   // The fibres in successive intercostals do not meet at the same angle.
   float sinew=vLayer.x;
   float cut=vLayer.w;
   food=combineFood(food,${O("steakCut")},cut);
   float a=.416*sin(.063*vStrip.x+.219)+.089*sin(.216*vStrip.x+.107*vStrip.z);
   vec3 p=vStrip;
   p.x+=a*(p.z*.64-p.y*.27)+.381*sin(.357*p.z+.391*p.y)+(.261+.51*a)*p.y;
   p.z+=.41*p.y+.892*sin(.103*vStrip.x);
   vec4 fibre=texture2D(ribTile,vec2(p.x+.239*p.y,.817*p.z-.83*p.y)/21.84);
   vec3 n=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 juice=tissueTile(ribTile,vStrip/21.84,n);
   vec4 bark=tissueTile(ribTile,vStrip*.097+vec3(.217,.723,.361),n);
   float dry=juice.a-.513+.672*(bark.a-.512);
   float strand=fibre.g-.508;
   float oven=1.-cut;
   float fat=sinew*smoothstep(.181,.832,fibre.r);
   float soak=clamp(vLayer.y+.47*(juice.b-.483)-.194*dry,0.,1.);
   diffuseColor.rgb*=max(.28,1.+(fibre.r-.513)*(.851+cut*.107)+(.849*oven+.243)*dry);
   diffuseColor.rgb+=fat*mix(vec3(.144,.072,.035),vec3(.204,.146,.106),cut);
   float speck=smoothstep(.65,.888,bark.a-.349*(fibre.b-.484));
   diffuseColor.rgb*=1.-speck*.53*oven;
   thicknessMM=mix(3.761,1.999,sinew);
   wetness=soak;
   film=smoothstep(.616,.961,soak+.239*dry+.157*strand)*(.349+.455*oven);
   heightMM=food.surface.z*((.87+.291*cut)*strand+dry*(1.07-.752*cut))*(1.-.49*film);
   meniscusMM=.013*film;
   access=clamp(vLayer.z,.27,1.);
`,r1=`
   float soft=vLayer.x;
   if(vLayer.w>.5){
      float l=max(.0001,length(vRind));
      vec2 h=vRind/l;
      float c=h.x,s=h.y,u=c*c-s*s,v=2.*s*c;
      float outline=1.+.153*s*c+.084*(c*u-s*v)*cos(vLayer.x)+.031*(u*u-v*v)+.126*c*sin(vLayer.x)+.019*(u*u-v*v)*(c*u-s*v);
      float d=(outline-l)/max(.00001,length(h/vec2(10.481,5.27)));
      soft=smoothstep(.74,1.186,d);
      if(vLayer.w>1.51)soft=1.-smoothstep(.482,.819,l);
      diffuseColor.rgb=mix(vec3(.658,.384,.161),vec3(.169,.062,.022),soft);
   }
   food=combineFood(food,${O("medulla")},soft);
   vec3 N=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 slice=tissueTile(ribTile,vStrip/16.59,N);
   diffuseColor.rgb*=mix(.91+.304*slice.a,.174+1.612*slice.r,soft);
   diffuseColor.rgb+=soft*smoothstep(.33,.896,slice.r)*vec3(.123,.088,.053);
   wetness=vLayer.y+.376*(slice.b-.344);
   heightMM=food.surface.z*mix(slice.a-.511,slice.g-.456,soft);
   thicknessMM=1.471;
   access=clamp(vLayer.z,.29,1.);
   film=.433*smoothstep(.61,.983,wetness);
`,s1=`
   vec4 streak=texture2D(ribTile,vRind/21.84);
   float wall=vLayer.x;
   float vein=streak.r-.491;
   diffuseColor.rgb*=.986+wall*.451*vein+.441*(streak.a-.479);
   thicknessMM=max(.179,1.327*wall+.083);
   heightMM=food.surface.z*(wall*(streak.g-.458)+.51*(streak.a-.53));
   wetness=vLayer.y+.45*(streak.b-.47);
   film=.581*smoothstep(.68,1.,wetness);
   access=clamp(vLayer.z,.21,1.);
`,i1=`
   vec4 s=texture2D(ribTile,vStrip.xz/21.84);
   diffuseColor.rgb*=1.177-.56*s.b+.54*(s.a-.49);
   heightMM=food.surface.z*(s.a-.491);
   thicknessMM=.098+vLayer.x*.636;
   wetness=.82+.18*s.b;
   film=(.22+.497*smoothstep(.362,.711,s.b))*(1.-.63*vLayer.w);
   access=vLayer.z;
`,n1=`
   float exposed=clamp(vLayer.w,0.,1.);
   float cap=step(1.21,vLayer.w);
   float load=clamp(vLayer.x,0.,1.);
   vec3 p=vStrip;
   vec3 n=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 s=tissueTile(ribTile,p/17.741,n);
   float line=vRind.y+.492*sin(.22*p.x+.083*vRind.y)+.264*sin(.477*p.x+vRind.y*.153);
   vec4 silk=texture2D(ribTile,vec2(line*.053,p.x*.049));
   float bias=.39*sin(.16*p.x+.137*p.z)+.114;
   float tissue=p.y+.271*p.z+.93*sin(.29*p.x+.117*p.y)+.71*sin(.47*p.z+.51*p.y+.29*p.x);
   vec2 X=vec2(tissue+4.78*bias+.241*(s.b-.441),p.x+.19*p.z);
   vec4 meat=texture2D(ribTile,X/vec2(16.3,27.61));
   float membrane=clamp(-vLayer.x,0.,1.);
   float edgeWeight=abs(n.x);
   vec4 weave=tissueTile(ribTile,vec3(p.y,p.x,p.z)/vec3(13.817,22.516,15.3),n.yxz);
   vec4 tear=tissueTile(ribTile,vec3(p.z-.34*p.y,p.y+.55*p.x,p.x+.22*p.z)/vec3(7.4,10.481,13.39),n.zyx);
   silk=mix(silk,mix(mix(meat,weave,.171+.38*edgeWeight),tear,.37+.22*s.r),exposed);
   silk=mix(silk,s,.87*membrane);
   float wobble=s.a-.491;
   float pulse=silk.g-.502;
   float blade=smoothstep(.19,.65,exposed);
   float coat=1.-blade;
   food=combineFood(food,${O("braisedPork")},blade);
   float starch=clamp(vLayer.y+.446*(s.b-.48)+.093*pulse+.211*wobble,0.,1.);
   float gloss=smoothstep(.33,.992,starch+.146*pulse);
   float fibre=(silk.r-.497)*(.828-.082*blade)+(.686-.14*blade)*wobble;
   float streak=load*smoothstep(.325,.734,silk.r+.16*wobble);
   vec3 glow=vec3(.132,.064,.035)*streak;
   vec3 muscle=diffuseColor.rgb*max(.293,1.+fibre);
   if(cap>.5){
      // Section through long fibres, cross-grain and pale fascia. The two
      // opposing muscles meet obliquely either side of the bone.
      float lean=.59+.43*sin(.298*p.x+.37*p.z-.172*p.y);
      float bias=sign(p.y)*(.573+.19*sin(.533*p.y));
      vec4 crossGrain=texture2D(ribTile,vec2(p.y+bias*p.x+.61*s.g,p.x-.51*p.y)/vec2(9.81,16.36));
      vec4 lobe=texture2D(ribTile,vec2(p.x+.363*p.y,p.y-.49*p.z)/56.47);
      float path=abs(p.y)-8.261-.224*p.x-2.76*(lobe.g-.51);
      float seam=(1.-smoothstep(.16,.741,abs(path)))*smoothstep(.22,.71,meat.b+.319*crossGrain.a);
      float face=mix(meat.r,crossGrain.r,clamp(lean*.57+.193*crossGrain.g,0.,1.));
      muscle=mix(vec3(.343,.127,.059),vec3(.571,.274,.139),lobe.b+.37*(s.a-.493));
      muscle*=.213+.662*face+.422*tear.a+.486*weave.a;
      muscle+=(seam+smoothstep(.46,.811,lobe.g*crossGrain.r))*vec3(.226,.183,.136);
   }
   diffuseColor.rgb=muscle+glow*(.147+1.221*blade);
   diffuseColor.rgb+=blade*vec3(.071,.042,.039)*(.67+streak)-membrane*vec3(.037,.026,.019);
   float molasses=coat*(.087+gloss*.796);
   food=combineFood(food,${O("barleySugar")},molasses);
   thicknessMM=mix(3.291,.449,molasses);
   heightMM=(.092*(pulse+.651*wobble)+.032*(s.g-.518))*(1.-.612*gloss*coat);
   meniscusMM=molasses*.0194*(wobble+.316*pulse);
   wetness=.774*starch+.154*coat+.108*load;
   film=molasses*(.514+.43*starch)+.298*blade*smoothstep(.386,.934,starch);
   access=clamp(vLayer.z,.31,1.);
`,l1=`
   vec3 n=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 s=tissueTile(ribTile,vStrip/16.613,n);
   float surface=vLayer.x;
   thicknessMM=.017+2.11*surface;
   wetness=.316+.487*(s.b-.357)+.246*(1.-surface);
   diffuseColor.rgb*=.849+.209*s.a+.18*(s.g-.489);
   heightMM=.009*(s.g-.468);
   film=.063+.249*smoothstep(.377,.683,s.b);
   access=vLayer.z;
`,wo={syrup71:"barleySugar",pork71:"redPork",bloom71:"floret",joint71:"cortex",flanken70:"seared",saw70:"cortex",gravy70:"soyReduction",onion70:"leek",bell70:"capsicum"};function c1(e,t,o){const a=wo[t];if(o<2){e.roughness=Ye[a].roughness[1]+.056;return}const r=a==="cortex",s=t==="pork71"?n1:t==="syrup71"?l1:r?r1:a==="seared"?a1:a==="soyReduction"?i1:s1;De(e,{id:"pepper-"+t,base:a,maps:{ribTile:r?o1():e1()},vertDecl:Bo+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vStrip=foodOrigin*1000.;vRind=uv;vLayer=freshSurface;",fragDecl:Bo,evaluate:s})}const{min:f1,max:u1,abs:p1}=Math,dt=e=>f1(1,u1(0,e));function m1(e,t){const o=ye(3794103),a=z(o,137,132),r=z(o,49,51),s=z(o,249,238),i=z(o,7,6),f=z(o,17,23),c=z(o,59,66),l=z(o,194,21),n=z(o,61,7),p=z(o,11,9),u=z(o,5,5);for(let g=0,d=0;g<t;g++)for(let m=0;m<t;m++,d+=4){const h=m/t,v=g/t,b=p(h,v),x=i(h,v),y=r(h,v),C=a(h,v),M=s(h,v),k=c(h,v),S=n(h+.011*b,v)*.523+l(h+.017*b,v)*.447+.171*M;e[d]=255*dt(.53+.259*p1(C)-.193+.311*y+.164*M),e[d+1]=255*dt(.51+.347*x+.223*f(h,v)+.154*k),e[d+2]=255*dt(.489+.541*S),e[d+3]=255*dt(.493+.464*u(h,v)+.227*b+.166*y)}}const g1=()=>re("豆苗叶脉纤维与水膜",384,12.71,m1),Io=`
 varying vec3 vPea;
 varying vec2 vPeaSt;
 varying vec4 vPeaT;
`,d1=`
   float l=vPeaSt.y;
   float w=vPeaSt.x;
   float k=abs(w),phase=vPeaT.w;
   vec2 st=vec2(w*.396,l*1.76)+.424*vec2(sin(phase),cos(phase));
   vec4 tex=texture2D(peaTile,st);
   float u=st.x+.031*tex.a;
   float mainVein=1.-smoothstep(.001,.029+.048*(1.-l),k);
   float path=(l-.241*k*(.437+.463*l)+.072*k*k)*6.817;
   path+=.127*sin(6.29*l+phase)+.054*sin(16.4*l+.263*phase)+.091*tex.g+.071*tex.a+.329*sign(w);
   float vein=1.-smoothstep(.002,.033+.61*fwidth(path),abs(fract(path)-.5));
   vein*=smoothstep(.063,.239,l)*(1.-smoothstep(.76,.994,l))*(1.-smoothstep(.46,.99,k));
   float tertiary=abs(fract((w+.218*(l-.5)+.272*tex.a)*7.47)-.5);
   float thin=1.-smoothstep(.003,.18,tertiary);
   vec3 colour=diffuseColor.rgb*(.911+.214*(tex.g-.45)+.283*(tex.a-.39)+.213*(tex.r-.492));
   float spine=(1.-l)*mainVein;
   diffuseColor.rgb=colour+vec3(.067,.102,.012)*(.462*vein+.861*spine+.041*thin);
   heightMM=.014*(tex.r-.496)+.046*spine+.016*vein-.007*thin+.019*(tex.g-.516);
   thicknessMM=.213+.249*spine+.057*vein;
   wetness=vPeaT.y+.377*(tex.g-.411)-.133*vein;
   film=.131+.671*smoothstep(.386,.729,tex.g+.121*k);
   meniscusMM=.014*tex.g;
   access=vPeaT.z;
`,h1=`
   float phase=vPeaSt.x,T=vPeaSt.y;
   vec4 tex=texture2D(peaTile,vec2(phase*.131+.0031*sin(T*.39),T*.041));
   float edge=clamp(vPeaT.w-1.,0.,1.);
   float fibre=tex.b-.486;
   float inner=sin(5.*phase+.118*T)*.079+.14*(tex.a-.51);
   thicknessMM=.151+vPeaT.x*1.427;
   diffuseColor.rgb*=1.+.367*fibre+inner+.094*(tex.g-.512);
   wetness=vPeaT.y+.216*fibre;
   film=.471*smoothstep(.257,.722,tex.g+.196*fibre);
   heightMM=.018*fibre+.036*inner+.011*tex.r;
   access=vPeaT.z;
`,v1=`
   vec3 n=normalize(cross(dFdx(vPea),dFdy(vPea)));
   vec4 tex=tissueTile(peaTile,vPea/8.227,n);
   vec4 crumb=tissueTile(peaTile,(vPea.yzx*.73+vPea.zxy*.49)/3.93,n.yzx);
   float q=vPeaT.x+.33*(tex.g-.489)+.371*(tex.r-.471)+.206*(crumb.r-.47);
   float yolk=1.-smoothstep(10.793,11.036,q);
   float olive=1.-smoothstep(9.547,10.634,q);
   float heart=1.-smoothstep(6.687,8.531,q);
   float s=tex.a-.471;
   vec3 curd=mix(vec3(.414,.368,.146),vec3(.106,.124,.081),olive);
   curd=mix(curd,vec3(.033,.052,.032),heart)*(.519+.493*tex.r+.261*s+.497*crumb.a);
   float angle=abs(dot(normalize(vNormal),normalize(vViewPosition)));
   float glow=pow(clamp(1.-angle,0.,1.),2.);
   float thick=.37+.524*smoothstep(10.891,13.67,q)-.462*smoothstep(14.16,18.976,q);
   vec3 amber=mix(vec3(.286,.087,.007),vec3(.013,.006,.003),thick);
   amber*=.71+.346*tex.a+.616*glow;
   diffuseColor.rgb=mix(amber,curd,yolk);
   food=combineFood(food,${O("oliveYolk")},yolk);
   thicknessMM=mix(1.341+thick*5.296,1.141,yolk);
   heightMM=(.007+.081*yolk)*(tex.r-.411)+.028*(tex.a-.417)*yolk;
   wetness=mix(.816,.459+.471*s+.249*heart,yolk);
   film=mix(.431,.109,yolk)*(.77+.31*tex.g);
   access=vPeaT.z;
`,b1=`
   vec4 s=texture2D(peaTile,vPea.xz/18.417);
   float surface=vPeaT.x;
   float filmAt=clamp(vPeaT.y-.117,0.,1.);
   vec3 p=vPea;
   float shine=abs(dot(normalize(vViewPosition),normalize(vNormal)));
   float edge=pow(max(0.,1.-shine),3.);
   float ripple=(s.a-.414)*.071+(s.g-.449)*.034;
   ripple+=.027*sin(.429*length(p.xz)+.16*p.x-.342*p.z)*s.g;
   diffuseColor.rgb*=.913+.151*s.a;
   thicknessMM=.136+1.121*surface;
   heightMM=ripple*surface;
   wetness=.46+.317*s.g;
   film=filmAt;
   access=.926+.074*surface;
   diffuseColor.a*=.361+.887*surface+1.091*edge;
`,Co={blade72:"peaLeaf",sprig72:"peaStem",century72:"amberEgg",consomme72:"clearBroth"};function x1(e,t,o){const a=Co[t],r=t==="consomme72",s=t==="century72";if(o<2){e.roughness=r?.171:s?.34:.373;return}De(e,{id:"steam-"+t,base:a,maps:{peaTile:g1()},vertDecl:Io+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPea=foodOrigin*1000.; vPeaT=freshSurface; vPeaSt=uv;",fragDecl:Io,evaluate:r?b1:s?v1:t==="blade72"?d1:h1,finish:r?`
     // Preserve narrow window reflections over a transparent body.
     diffuseColor.a=clamp(diffuseColor.a+.312*max(max(totalSpecular.r,totalSpecular.g),totalSpecular.b),.046,.819);
   `:""})}const{min:y1,max:ya,cos:w1,sin:C1,floor:Ao,ceil:M1}=Math,ht=e=>y1(1,ya(0,e));function k1(e,t){const o=ye(880471),a=z(o,13,11),r=z(o,33,26),s=z(o,146,147),i=z(o,237,221),f=z(o,39,13),c=new Float32Array(t*t);for(let l=0;l<218;l++){const n=o()*t,p=o()*t,u=n/t,g=p/t,d=(.221+1.41*o()**3)*t/22.481,m=d*(.427+.587*o()),h=1.28+.467*a(u,g)+.851*o(),v=w1(h),b=C1(h),x=.487+.51*o(),y=M1(d*1.274);for(let C=Ao(p)-y;C<=p+y;C++)for(let M=Ao(n)-y;M<=n+y;M++){const k=(M+t)%t,S=(C+t)%t,T=f(k/t,S/t),L=s(k/t,S/t),P=((M-n)*v+(C-p)*b)/d,D=((C-p)*v-(M-n)*b)/m,$=ht(1.058-P*P-D*D-.353*T-.144*L),I=k+t*S;c[I]=ya(c[I],x*$**.518)}}for(let l=0,n=0;l<t;l++)for(let p=0;p<t;p++,n+=4){const u=p/t,g=l/t,d=a(u,g),m=r(u,g),h=s(u,g),v=i(u,g),b=f(u,g);e[n]=255*ht(.5+.28*d+.211*m+.097*h),e[n+1]=255*ht(.481+.163*h+.178*v+.187*b+.116*m),e[n+2]=255*ht(.486+.231*m+.142*d+.122*v+.116*h),e[n+3]=255*c[p+t*l]}}const Mo={romaine88:"lettuce",toast88:"toastCrumb",dressing88:"caesarSauce",shave94:"granaChip",grana94:"grana"},S1=()=>re("罗马生菜与烤面包 · 叶面水分、面筋和气室",512,22.481,k1),jo=`
   varying vec4 greenInfo;
   varying vec2 greenUV;
   varying vec3 greenMM;
`,z1=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   float bulge=greenInfo.x;
   float coat=greenInfo.y;
   float pore=grain.g-.5;
   float pulp=grain.r-.5;
   float damp=smoothstep(.406,.753,grain.b+.13*bulge);
   diffuseColor.rgb*=1.+.154*pulp+.068*pore;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.896,.944,.361),.164*bulge);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.904,.846,.602),.374*coat*damp);
   thicknessMM=max(.241,greenInfo.z);
   wetness=.257+.387*damp+.387*coat+.061*bulge;
   heightMM=.047*pulp+.016*pore+.011*damp;
   film=(.129+.318*coat)*damp;
   meniscusMM=.011*film;
   access=greenInfo.w;
`,T1=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   vec4 finer=texture2D(mealTile,greenUV.yx/11.137);
   float crust=greenInfo.x;
   float damp=greenInfo.y;
   float gas=clamp(max(grain.a,.91*finer.a)+.266*(grain.g-.511),0.,1.);
   float pits=smoothstep(.15,.861,gas)*(1.-crust*.783);
   float fibre=grain.g-.461;
   float brown=grain.r-.482+fibre*.4;
   food=combineFood(food,${O("toastEdge")},crust);
   diffuseColor.rgb*=1.+.427*brown+.239*fibre;
   diffuseColor.rgb*=1.-.457*pits-.17*damp;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.924,.861,.773),crust*grain.b);
   thicknessMM=2.29;
   wetness=.16+.154*grain.b+.593*damp;
   heightMM=.124*fibre+.058*brown-.164*pits+.046*(finer.g-.5);
   film=.114*damp*grain.b;
   meniscusMM=.006*film;
   access=greenInfo.z*(1.-pits*.183);
`,_1=`
   vec4 grain=tissueTile(mealTile,greenMM/13.574,normalize(cross(dFdx(greenMM),dFdy(greenMM))));
   float pepper=smoothstep(.737,.889,grain.g+.113*(grain.r-.43));
   diffuseColor.rgb*=1.+.114*(grain.r-.468);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.113,.058,.016),pepper);
   wetness=.623+.316*(grain.b-.5);
   thicknessMM=.61;
   heightMM=.024*(grain.g-.497)+.041*pepper;
   film=.171+.241*grain.b;
   meniscusMM=.016*film;
   access=.992;
`,F1=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   float crystal=smoothstep(.647,.812,grain.g+.107*(grain.b-.45));
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.149*(grain.r-.5)),vec3(1.,.974,.879),crystal*.877);
   wetness=.146+grain.b*.182;
   thicknessMM=max(greenInfo.x,.124);
   heightMM=.037*(grain.g-.5)+.027*crystal;
   film=.048*grain.r;
   meniscusMM=.003*film;
   access=.983;
`,L1=`
   vec3 c=greenMM;
   vec3 n=cross(dFdx(c),dFdy(c));
   n=length(n)>.0000001?normalize(n):vec3(0.,1.,0.);
   float crust=greenInfo.x,shaved=greenInfo.y;
   float broken=greenInfo.z*(1.-crust);
   vec4 wide=tissueTile(mealTile,c/53.23,n);
   vec3 offset=vec3(.913,.61,.72)*(wide.rbg-.5);
   vec4 pulp=tissueTile(mealTile,(c+offset)/21.171,n);
   vec4 fine=tissueTile(mealTile,(c+offset*.36)/9.341,n);
   float detail=1.-smoothstep(.096,.394,length(fwidth(c)));
   float shade=.617*(pulp.r-.5)+.41*(pulp.g-.5)+.281*(fine.g-.5);
   float pocket=smoothstep(.562,.824,wide.b+.27*(pulp.r-.481));
   float fault=pocket*(1.-smoothstep(.193,.376,pulp.b+.29*(fine.g-.51)));
   float mineral=smoothstep(.664,.839,pulp.g+.218*(fine.g-.431)+.139*(wide.r-.451));
   float flecks=smoothstep(.587,.854,fine.g+.072*(pulp.g-.52));
   float cut=shaved*(1.-crust);
   float grain=(.576*mineral+.096*flecks)*(.39+.61*detail)*(1.-crust);
   food=combineFood(food,${O("granaRind")},crust);
   food=combineFood(food,${O("granaChip")},cut);
   diffuseColor.rgb*=.989+shade*(.161+.104*broken)-.139*fault*broken;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.966,.804),.94*grain);
   heightMM=shade*(.032+.033*broken)*(.44+.56*detail)-.047*fault*broken+.025*grain;
   thicknessMM=mix(2.617,6.381,crust);
   wetness=.148+.317*pulp.b+.178*cut-.117*broken;
   film=.124*cut*smoothstep(.381,.694,fine.b);
   meniscusMM=.003*film;
   access=.987-.106*fault*broken;
`;function P1(e,t,o){const a=Mo[t];if(o!==2){e.roughness=t==="toast88"?.721:t==="dressing88"?.336:.526;return}De(e,{id:"greens-"+t,base:a,maps:{mealTile:S1()},vertDecl:jo+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"greenMM=foodOrigin*1000.;greenInfo=freshSurface;greenUV=uv;",fragDecl:jo,evaluate:{romaine88:z1,toast88:T1,dressing88:_1,shave94:F1,grana94:L1}[t]})}const{min:D1,max:wa,abs:$1,exp:q1,round:Vo}=Math,Ot=e=>wa(0,D1(1,e));function U1(e,t){const o=ye(837734),a=z(o,19,27),r=z(o,5,6),s=z(o,112,138),i=z(o,253,217),f=z(o,116,12);for(let c=0,l=0;c<t;c++)for(let n=0;n<t;n++,l+=4){const p=n/t,u=c/t,g=r(p,u),d=a(p,u),m=s(p,u),h=i(p,u),v=f(p,u);e[l]=255*Ot(.491+.244*g+.171*d+.073*m),e[l+1]=255*Ot(.43+.214*m+.184*h+.129*$1(v)+.071*d),e[l+2]=255*Ot(.441+.318*d+.187*g-.146*m+.127*h),e[l+3]=0}for(let c=0;c<413;c++){const l=o()*t,n=o()*t,p=(.71+1.862*o())*t/421,u=p*(.741+o()*.46),g=.246+.733*o();for(let d=Vo(l-p*2);d<=l+p*2;d++)for(let m=Vo(n-2*u);m<=n+u*2;m++){const h=4*((t+d)%t+t*((t+m)%t)),v=(d-l)**2/(p*p)+(m-n)**2/(u*u);e[h+3]=wa(e[h+3],255*q1(-v*.936)*g)}}}const ko={pear87:"pear",blue87:"blueCurd"},B1=()=>re("果肉砂点、浅水膜与皮孔",512,16.741,U1),Ro=`
   varying vec3 pieceUV;
   varying vec4 pomeData;
   varying vec2 flecks;
`,I1=`
   vec4 p=texture2D(mealTile,flecks/16.741);
   float peel=pomeData.x;
   float inner=pomeData.y;
   float torn=pomeData.w;
   float grain=p.g-.502;
   float cell=smoothstep(.517,.81,p.g);
   food=combineFood(food,${O("pearSkin")},peel);
   diffuseColor.rgb*=.981+.193*grain+.224*(p.r-.487)+.094*cell;
   float pit=smoothstep(.043,.43,p.a);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.061,.003),.879*peel*pit);
   diffuseColor.rgb*=1.+peel*.244*(p.b-.382);
   thicknessMM=mix(3.991,.48,peel);
   wetness=(pomeData.z+.573*(p.b-.416)+.12*inner)*(1.-peel*.643);
   heightMM=.043*grain+.014*cell+peel*(.036*grain-.027*pit)+.091*grain*torn;
   film=(1.-peel)*(.227+.347*smoothstep(.46,.799,p.b-cell*.237));
   meniscusMM=.007*film;
   access=.984-.087*inner;
`,A1=`
   // pomeData.xyz is the point in the intact block, before it broke.
   // Dark veins follow connected fissures and share the same volume on
   // every broken piece. Avoid drawing lines on a cheese fragment.
   vec3 C=pomeData.xyz;
   vec3 faceN=normalize(cross(dFdx(C),dFdy(C)));
   vec4 a=tissueTile(mealTile,C/12.61,faceN);
   vec4 b=tissueTile(mealTile,C/6.428,faceN);
   vec4 vein=tissueTile(mealTile,C/29.614,faceN);
   float warp=1.631*(a.r-.491)+.739*(b.r-.491)+.294*(b.g-.5);
   // A connected crack ends in small damp pockets. Its centre follows
   // one irregular surface through the curd, without a repeating phase.
   vec4 rift=texture2D(mealTile,vec2(C.x+.613*C.y,C.z-.497*C.y)/34.182);
   float h=3.46*(rift.r-.494)+.143*C.y+.094*C.x+.411*warp;
   float pocket=smoothstep(.381,.629,vein.r-.099*(a.r-.491)+.08*(b.g-.44));
   float paths=abs(h)+.204*(a.g-.431);
   float filaments=abs(h+.351*warp+.627*(rift.g-.5));
   float blue=(1.-smoothstep(.092,.427,paths))*.923+.417*(1.-smoothstep(.031,.127,filaments));
   blue=clamp(blue*pocket,0.,1.);
   float speck=smoothstep(.416,.901,a.b+.219*(b.g-.5));
   float curd=.573*(a.r-.501)+.303*(a.g-.51)+.164*(b.g-.42);
   diffuseColor.rgb*=.954+.474*curd+.058*speck;
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.031,.057,.043),vec3(.177,.263,.248),.2+.81*b.b),blue);
   thicknessMM=2.14;
   wetness=.267+.327*speck-.231*blue;
   heightMM= .105*curd+.046*(b.g-.437)-.083*blue+.023*(vein.r-.473);
   film=.142*smoothstep(.617,.91,a.b)*(1.-blue);
   meniscusMM=.004*film;
   access=clamp(pomeData.w-.14*blue,.537,1.);
`;function j1(e,t,o){const a=ko[t];if(o!==2){e.roughness=t==="pear87"?.334:.531;return}De(e,{id:"orchard-"+t,base:a,maps:{mealTile:B1()},vertDecl:Ro+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"pieceUV=foodOrigin*1000.;pomeData=freshSurface;flecks=uv;",fragDecl:Ro,evaluate:t==="blue87"?A1:I1})}const{min:V1,max:R1}=Math,vt=e=>V1(1,R1(0,e));function N1(e,t){const o=ye(126189),a=z(o,9,4),r=z(o,5,9),s=z(o,4,6),i=z(o,19,22),f=z(o,141),c=z(o,263),l=z(o,103,12),n=z(o,38,7),p=z(o,18,5);for(let u=0,g=0;u<t;u++)for(let d=0;d<t;d++,g+=4){const m=d/t,h=u/t,v=r(m,h),b=a(m,h),x=m+.026*v+.013*b,y=n(x,h),C=l(x,h),M=p(x,h),k=i(m,h),S=f(m,h),T=c(m,h),L=.24*y+.12*C+.25*M+.16*v+.21*b,P=Math.max(0,T*.83+S*.261+v*.143-.718);e[g]=255*vt(.527+.27*s(m,h)+.14*b+.23*k+.061*S),e[g+1]=255*vt(.491+.231*S+.163*T+.143*k+.036*b-.597*P),e[g+2]=255*vt(.523+.714*L+.053*S+.059*T),e[g+3]=255*vt(.373+.241*k+.287*v-.301*y-.147*M+.13*S)}}const G1=()=>re("拉伸凝乳、乳清与软干酪纤维",512,18.347,N1),So={mozza:"mozzarella",curd85:"stracciatella"},No=`
 varying vec3 milkCoord;
 varying vec2 fibreUV;
 varying vec4 milkState;
`,O1=`
    vec4 t=texture2D(strands,fibreUV/vec2(19.41,14.15));
    vec4 crossTile=texture2D(strands,vec2(milkCoord.x*.625+milkCoord.z*.238,milkCoord.y*.774-milkCoord.z*.12)/16.71);
    float whey=smoothstep(.131,.737,t.a*.64+.36*crossTile.r);
    float shadow=milkState.z,inner=milkState.x;
    float fibres=t.b-.51,cells=crossTile.g-.481;
    food=combineFood(food,${O("stracciatella")},inner*.49);
    diffuseColor.rgb*=.992+.149*fibres+.092*cells+.041*(t.r-.49);
    thicknessMM=milkState.w;
    wetness=.341+.462*whey+.473*milkState.y;
    heightMM=.037*fibres+.014*cells+.019*(t.g-.483);
    film=.511*smoothstep(.271,.872,whey+.136*inner);
    meniscusMM=.002*film;
    access=shadow;
`,K1=`
    vec2 uv=vec2(fibreUV.x+.572*sin(.39*fibreUV.y),fibreUV.y);
    vec4 m=texture2D(strands,uv*vec2(.066,.037));
    vec4 a=texture2D(strands,vec2(uv.x+.796*uv.y,uv.y-uv.x*.142)/12.91);
    float fibre=clamp(milkState.x+.271*(m.r-.5),0.,1.);
    float curd=m.b-.523,grain=m.g-.482;
    float wet=smoothstep(.331,.817,m.a*.551+a.r*.237+.29*(1.-fibre)+.041);
    diffuseColor.rgb*=.996+.137*curd+.107*grain+.078*(a.r-.49);
    thicknessMM=clamp(milkState.w,.21,5.63);
    wetness=.634+.331*wet-.167*fibre;
    heightMM=.026*curd+(.011+.016*fibre)*grain+.016*(a.b-.431);
    film=(.391+.497*wet)*(1.-fibre*.597);
    meniscusMM=.006*wet;
    access=milkState.z;
`;function E1(e,t,o){const a=So[t];if(o!==2){e.roughness=t==="mozza"?.381:.313;return}De(e,{id:"dairy-"+t,base:a,maps:{strands:G1()},vertDecl:No+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"milkCoord=foodOrigin*1000.;fibreUV=uv;milkState=freshSurface;",fragDecl:No,evaluate:t==="mozza"?O1:K1})}const{min:W1,max:Ca,abs:H1}=Math,bt=e=>Ca(0,W1(1,e));function Y1(e,t){const o=ye(2261943),a=z(o,79,87),r=z(o,232,219),s=z(o,22,31),i=z(o,8,11),f=z(o,4,5),c=z(o,11,59),l=z(o,32,179),n=z(o,9,26),p=z(o,137,128),u=z(o,39,22),g=z(o,13,11);for(let d=0,m=0;d<t;d++)for(let h=0;h<t;h++,m+=4){const v=h/t,b=d/t,x=i(v,b),y=v+.004*x,C=b+.015*f(v,b),M=u(y,C),k=g(v,b),S=r(y,C),T=a(y,C),L=p(v,b),P=.474*n(y,C)+.383*c(y,C)+.178*l(v,C),D=Ca(0,P+.16*l(y,C)-.137)*(.41+.25*k);e[m]=255*bt(.521+.391*f(v,b)+.23*x+.213*s(y,C)+.136*L),e[m+1]=255*bt(.417+.319*T+.146*S+.093*L+.186*H1(T)+.061*P),e[m+2]=255*bt(.474+.478*P+.118*D+.071*S),e[m+3]=255*bt(.537+.397*k+.237*M+.087*T)}}const X1=()=>re("毛豆表皮、豆荚内衬与水膜",512,15.41,Y1),zo={soy96:"soybean",testa96:"testa",hilum96:"groundBean",husk96:"podSkin",suture96:"podSkin",hair96:"pubescence",salt96:"salt"},Go=`
 varying vec3 vSoya;
 varying vec2 vSoyaUv;
 varying vec4 vPod;
`,J1=`
   vec3 n=normalize(cross(dFdx(vSoya),dFdy(vSoya)));
   vec4 tile=tissueTile(seedTile,vSoya/12.413,n);
   float scar=vPod.x;
   float inside=smoothstep(.173,.73,vPod.w);
   float pore=tile.g-.501;
   float tone=tile.r-.494;
   float cut=step(1.16,vPod.w);
   food=combineFood(food,${O("groundBean")},inside);
   if(cut>.5)diffuseColor.rgb=mix(vec3(.542,.600,.125),vec3(.724,.721,.263),tile.r);
   diffuseColor.rgb*=1.+.196*tone+(.118+.227*inside)*pore-.096*scar;
   thicknessMM=mix(2.31,.877,inside);
   wetness=vPod.y+.337*(tile.a-.46)-.15*scar;
   heightMM=(.018+.044*inside)*pore+.009*tone;
   film=(1.-inside)*.563*smoothstep(.338,.717,tile.a-.483*scar);
   meniscusMM=.0042*film;
   access=vPod.z;
`,Z1=`
   vec2 u=vSoyaUv/15.41;
   vec4 t=texture2D(seedTile,u);
   vec4 b=texture2D(seedTile,vec2(.841*u.x+.41*u.y,-u.x+.862*u.y)+.516);
   float inner=clamp(vPod.x,0.,1.);
   float seam=vPod.w;
   float membrane=t.b-.477;
   float cell=.73*(t.g-.431)+.27*(b.g-.47);
   float cross=.37*(b.b-.429)+.63*membrane;
   float dry=smoothstep(.041,.573,t.a+.114*cell);
   float relief=mix(.847*cell+.671*membrane,.331*cell+cross+.316*(t.r-.52),inner);
   food=combineFood(food,${O("podLining")},inner);
   float dye=.22*(t.r-.483)+.149*(b.r-.474)+.143*cell+.092*membrane+.196*inner*membrane;
   diffuseColor.rgb*=1.+dye;
   diffuseColor.rgb+=vec3(.017,.009,.003)*(dry-.691);
   thicknessMM=.61+seam*.37;
   wetness=clamp(vPod.y+.54*(t.a-.51)+.129*inner,0.,1.);
   heightMM=.047*relief+.018*(b.r-.468);
   film=(.239+inner*.247)*smoothstep(.37,.854,t.a+.186*t.g-.077*seam);
   meniscusMM=.0093*film;
   access=vPod.z;
`,Q1=`
   vec4 t=texture2D(seedTile,vec2(vSoya.x*.142,vSoya.z*.186));
   thicknessMM=.217;
   wetness=.16+.61*vPod.y;
   heightMM=.017*(t.g-.463);
   diffuseColor.rgb*=.893+.212*t.r;
   access=clamp(vPod.z,.61,1.);
`;function es(e,t,o){const a=zo[t];if(o!==2){e.roughness=t==="soy96"?.367:.51;return}De(e,{id:"pulse-"+t,base:a,maps:{seedTile:X1()},vertDecl:Go+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vSoya=foodOrigin*1000.;vPod=freshSurface;vSoyaUv=uv;",fragDecl:Go,evaluate:t==="soy96"?J1:t==="husk96"||t==="suture96"?Z1:Q1,finish:t==="hair96"?`
     outgoingLight*=.719+.276*abs(dot(normalize(vNormal),normalize(vViewPosition)));
   `:""})}const Ma={...Mo,...ko,...So,...zo,...Co,...wo,noodle69:"cellophane",mince69:"brownPork",scallion69:"chive",garlic69:"garlicChip",kiln69:"kiln"},To=e=>Object.hasOwn(Ma,e),xt=e=>Math.min(1,Math.max(0,e));function ts(e,t){const o=ye(936347),a=z(o,6,5),r=z(o,87,69),s=z(o,131,119),i=z(o,274,214),f=z(o,24,34),c=z(o,43,53);for(let l=0,n=0;l<t;l++)for(let p=0;p<t;p++,n+=4){const u=p/t,g=l/t,d=a(u,g),m=u+.021*d,h=g-.007*d,v=r(m,h),b=s(m,h),x=i(m,h),y=f(m,h),C=c(m,h);e[n]=255*xt(.426+.23*y+.177*d+.161*C+.139*v+.077*b),e[n+1]=255*xt(.521+.126*C+.127*y+.126*x+.218*v+.188*b),e[n+2]=255*xt(.633+.21*C+.147*v+.136*y-.151*d+.06*x),e[n+3]=255*xt((b+.317*x+.338*y-.774)*3.187)}}const os=()=>re("铁釉析晶",384,19.83,ts),Oo=`
 varying vec4 vStock;
 varying vec2 vCord;
 varying vec3 vPot;
`,as=`
    // The fluid on a strand is a cylinder. Its optical path tapers
    // toward either edge, unlike that of a solid ribbon or sphere.
    float crust=vStock.x;
    food=combineFood(food,${O("caramel")},crust);
    vec4 gel=texture2D(teaTile,vCord.yx/vec2(14.39,31.78));
    float flow=gel.g-.49;
    float remnant=smoothstep(.37,.89,gel.b+.141*vStock.y);
    float chi=abs(dot(normalize(vNormal),normalize(vViewPosition)));
    float beam=max(.144,sqrt(max(0.,1.-(1.-chi*chi)/1.891)));
    thicknessMM=(1.416+.264*gel.r)*beam;
    wetness=vStock.y+.386*(gel.b-.516)+.179*flow;
    float sugar=1.-crust;
    vec3 absorb=exp(-vec3(.236,.689,1.797)*thicknessMM);
    diffuseColor.rgb*=mix(vec3(1.),absorb+.231,.353*sugar);
    diffuseColor.rgb*=.941+.318*flow+.229*(gel.r-.478);
    heightMM=food.surface.z*flow;
    film=remnant*.626*vStock.y;
    meniscusMM=.006*film;
    access=clamp(vStock.z,.26,1.);
`,rs=`
    // Paired moving glints are formed near the tangent to the strand.
    // Anti-alias the strip to pixel footprint, then modulate by the
    // real environment. Ends exposed by the knife stay paler and matte.
    {
       vec3 e=normalize(vViewPosition),n=normalize(nonPerturbedNormal);
       float f=abs(dot(e,n));
       float w=.048+min(.49,.376*fwidth(f));
       float focus=exp2(-pow2((f-.538)/w))*.089/w;
       vec3 strip=vec3(.067);
       #ifdef USE_ENVMAP
         strip+=getIBLRadiance(e,n,.191)*.377;
       #endif
       float exposed=vStock.a;
       vec3 t=outgoingLight;
       float layer=(1.-.89*crust)*(1.-exposed);
       vec3 secondary=vec3(1.,.917,.814)*focus*(.229+strip)*(.486+.537*vStock.y);
       float mid=smoothstep(.55,.931,f);
       float leak=layer*(.173+.31*mid);
       vec3 pathTint=vec3(1.,.723,.429);
       t*=1.-.389*layer;
       t+=.344*leak*pathTint*sqrt(max(diffuseColor.rgb,vec3(0.)));
       float interference=.841+.326*(gel.b-.53)+.131*(gel.r-.5);
       outgoingLight=t+secondary*layer*access*interference;
    }
`,Ko=`
    vec3 axes=normalize(cross(dFdx(vPot),dFdy(vPot)));
    vec4 tissue=tissueTile(teaTile,vPot/16.89,axes);
    access=clamp(vStock.z,.297,1.);
    float variation=tissue.r-.51;
    diffuseColor.rgb*=1.+.671*variation;
    thicknessMM=max(.21,vStock.a);
    wetness=.316+.387*tissue.b+.357*vStock.y;
    film=smoothstep(.624,.874,tissue.b+.293*vStock.y)*.56;
    heightMM=1.837*food.surface.z*(tissue.g-.501);
    meniscusMM=.014*film;
`,ss=`
    vec3 axes=normalize(cross(dFdx(vPot),dFdy(vPot)));
    vec4 grist=tissueTile(teaTile,vPot/16.37,axes);
    float bits=grist.a;
    food=combineFood(food,${O("fat")},bits*.563);
    float pigment=grist.r-.441;
    diffuseColor.rgb*=.884+1.284*pigment;
    diffuseColor.rgb+=bits*vec3(.123,.091,.049);
    access=clamp(vStock.z,.271,1.);
    heightMM=food.surface.z*1.691*(grist.g-.527);
    thicknessMM=1.773-.681*bits;
    wetness=(grist.b-.147)*.876+vStock.y*.667;
    film=smoothstep(.617,.924,grist.b+vStock.y*.287)*.456;
    meniscusMM=.016*film;
`,is=`
    vec3 n=normalize(cross(dFdx(vPot),dFdy(vPot)));
    vec4 texel=tissueTile(teaTile,vPot/19.83,n);
    float spin=sin(vPot.y*4.617+.489*texel.r);
    float speck=texel.a;
    diffuseColor.rgb*=.574+.963*texel.r+.076*spin;
    diffuseColor.rgb+=speck*vec3(.165,.081,.026);
    wetness=clamp(texel.b*.849+vStock.y*.264,.12,.943);
    heightMM=food.surface.z*((texel.g-.511)+.099*spin);
    thicknessMM=5.;
    access=clamp(vStock.z,.43,1.);
`;function ns(e,t,o){if(!To(t))return;if(Object.hasOwn(Mo,t))return P1(e,t,o);if(Object.hasOwn(ko,t))return j1(e,t,o);if(Object.hasOwn(So,t))return E1(e,t,o);if(Object.hasOwn(zo,t))return es(e,t,o);if(Object.hasOwn(Co,t))return x1(e,t,o);if(Object.hasOwn(wo,t))return c1(e,t,o);if(e.envMapIntensity=1.01,o!==2){e.roughness=t==="noodle69"?.279:t==="kiln69"?.321:.419;return}const[a,r]={noodle69:[as,ba],mince69:[ss,va],scallion69:[Ko,Lt],garlic69:[Ko,Lt],kiln69:[is,os]}[t];De(e,{id:"simmer-"+t,base:Ma[t],maps:{teaTile:r()},vertDecl:Oo+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPot=foodOrigin*1000.; vStock=freshSurface; vCord=uv;",fragDecl:Oo,evaluate:a,finish:t==="noodle69"?rs:""})}const{max:ls,min:cs,exp:fs}=Math,qe=e=>cs(1,ls(0,e)),yt=e=>fs(-e*e);let Kt;function us(){if(Kt)return Kt;const e=512,t=new Uint8Array(e*e*4);for(let a=0,r=0;a<e;a++)for(let s=0;s<e;s++,r+=4){const i=(s/e-.5)/.439,f=(a/e-.5)/.439,c=w(i*2.337,f*1.94,1.114),l=w(37*i,41*f,3.716),n=w(113*i,98*f,5.71),p=w(11.347*i,13.7*f,2.638),u=w(64*i,72*f,4.591),g=i+.217*f-.159*f*f+.013*l+.067*p+.079*c,d=f+.56*i-.296*i*i+.041*p+.119*c,m=w(6.917*g,23.41*(d+.63*g*g-.171*g*d),.961),h=w(13*g,51*(d+.21*g*g+.134*g*f),5.89),v=i+.224*f-.517+.277*(f+.16)**2+.043*c+.029*p+.009*l+.004*n,b=f-.706+.077*i+.27*i*i+.061*c+.068*p+.017*l,x=yt(v/.012)*qe(.383+1.16*f+.91*c+.441*p+.821*l),y=yt(b/.008)*qe(.631-.811*i+.491*p+.61*u),C=qe(.331+.491*p+.813*l+.731*u+.577*n),M=i+.413*f+.171*i*i+.39+.167*p+.091*c+.024*l,k=yt(M/.014)*qe(.527+.711*i+.51*f+.821*c+.713*p+.971*l),S=x+y+.746*k+yt(v/.059)*qe(.249+.331*f+.246*c)*C,T=qe((m+.79*h+.581*n-.543)*1.981);t[r]=255*qe(.507+.167*c+.119*p+.136*m+.059*h+.071*n-.271*S),t[r+1]=255*qe(.072*C+.971*S),t[r+2]=255*C,t[r+3]=255*qe(.239+.117*m+.054*h+.163*u+.413*T+.227*p)}const o=new q(t,e,e);return o.anisotropy=1,o.minFilter=B,o.magFilter=U,o.generateMipmaps=o.needsUpdate=o.userData.shared=!0,Kt=o}const{min:ka,max:fo,round:Eo,atan2:ps,hypot:Wo,exp:ms,PI:gs}=Math,Et=e=>fo(0,ka(1,e)),Wt=(e,t,o)=>e+(t-e)*o;function gn(e){const r=185/(2*gs),s=(c,l,n)=>(Eo(ps(n,c)*r)+185)%185+185*ka(78,fo(0,Eo(l*2))),i=new Float32Array(14615*4),f=i.slice();e.traverse(c=>{if(c.name!=="maiMince"||!c.geometry)return;const{position:l,color:n,steam65:p}=c.geometry.attributes;for(let u=0;u<l.count;u++){const g=1e3*l.getX(u),d=1e3*l.getY(u),m=1e3*l.getZ(u),h=Wo(g,m);if(h<10)continue;const v=s(g,d,m)*4;h<=i[v]||(i[v]=h,i[v+1]=.27+.73*n.getX(u),i[v+2]=.019+n.getY(u)*.844,i[v+3]=n.getZ(u)*.873+.043*p.getX(u))}});for(let c=0;c<7;c++){const l=c%2?f:i,n=c%2?i:f;for(let p=0,u=0;p<79;p++)for(let g=0;g<185;g++,u+=4){const d=g>0?u-4:u+736,m=g<184?u+4:u-736,h=p>0?u-740:u,v=p<78?u+740:u,b=l[u]!==0?2:0,x=b+(l[d]?1:0)+(l[m]?1:0)+(l[h]?1:0)+(l[v]?1:0);if(x)for(let y=0;y<4;y++)n[u+y]=(b*l[u+y]+l[d+y]+l[m+y]+l[h+y]+l[v+y])/x}}e.traverse(c=>{if(c.name!=="wonton"||!c.geometry)return;const{position:l,color:n,steam65:p}=c.geometry.attributes;for(let u=0;u<l.count;u++){const g=1e3*l.getX(u),d=1e3*l.getY(u),m=1e3*l.getZ(u),h=s(g,d,m)*4,v=Wo(g,m)-f[h],b=Et(.474+.367*w(.241*g,.294*d,.211*m)+.161*p.getZ(u)),x=1+.119*w(.374*g,.414*d,.38*m)+.048*w(.883*g,.815*d,.946*m),y=Et(.931-.14*p.getY(u)-.16*p.getX(u)+.111*b),C=f[h]>.1&&p.getW(u)>=0?Et(ms(-fo(0,v-.301)*.536)*y*(1-.671*p.getW(u))):0;n.setXYZ(u,Wt(n.getX(u),f[h+1]*.926*x,.78*C),Wt(n.getY(u),f[h+2]*.903*x,.791*C),Wt(n.getZ(u),f[h+3]*.634*x,.643*C)),p.setX(u,C)}})}function ds(e,t,o){if(!["maiMince","wonton"].includes(t)||o<1)return;const a=t==="wonton",r=o===2,s=a?ba():va(),i=`varying vec4 coating; varying vec3 sampleMM; varying vec3 axisMM; varying vec3 axisU,axisV;
`+(a?"":`varying vec4 tissue; varying vec2 prawnUV; varying float pressHeight;
`),f=`
    vec4 fleck=tissueTile(structureMap,sampleMM/${s.userData.period.toFixed(4)},axisMM);
    vec3 bodyGrain=vec3(0.),dropGrain=vec3(0.);
    ${r?"slopeFields(reliefMap,sampleMM/"+s.userData.period.toFixed(4)+",axisMM,bodyGrain,dropGrain);":""}
    mat3 toView=mat3(axisU,axisV,cross(axisU,axisV));
    float damp=coating.z;
 `,c=f+`
    float contact=coating.x,crest=coating.y,rim=max(0.,coating.w),cut=max(0.,-coating.w);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.941,.633,.126),.517*cut);
    diffuseColor.rgb*=1.+.248*(fleck.r-.48)+.071*fleck.a;
    diffuseColor.rgb*=mix(vec3(.976,.951,1.09),vec3(1.078,1.099,1.241),rim);
    wetness=clamp(.56*damp+.571*fleck.b+.091*contact-.145,0.,1.);
    film=.917*smoothstep(.479,.812,fleck.b)*smoothstep(.313,.664,damp+.194*crest);
    film=clamp(film+.734*smoothstep(.389,.774,fleck.b)*smoothstep(.317,.693,damp+.32*crest)+.21*rim,0.,1.);
    coatSlope=toView*(.037*dropGrain+.021*bodyGrain);
    access=(1.017-.197*contact+.029*crest+.108*cut)*(.93+.07*smoothstep(0.,3.73,sampleMM.y));
    thicknessMM=.61-.28*rim-.119*crest+.127*contact;
    baseSlope=toView*bodyGrain*food.surface.z*(.941+.319*crest);
 `,l=f+`
    float prawn=smoothstep(.089,.937,coating.x),rind=coating.y,brown=coating.w;
    float fat=tissue.x,blade=tissue.y,broken=tissue.z,openFace=clamp(blade+broken,0.,1.);
    float muscle=clamp(1.-prawn-fat-brown,0.,1.);
    food=combineFood(food,${O("cutPork")},openFace);
    food=combineFood(food,${O("fat")},fat);
    food=combineFood(food,${O("shiitake")},brown);
    food=combineFood(food,${O("prawn")},prawn);
    vec4 strand=vec4(.5,0.,.3,.3);
    ${r?`
    // Carry all three coordinates of the dice. A second curving
    // fascicle takes over where the primary fibre plane turns away.
    vec2 side=vec2(tissue.w-.19*prawnUV.y,prawnUV.y+.23*prawnUV.x);
    vec4 fan=texture2D(cellMap,prawnUV*.409+.5);
    vec4 transverse=texture2D(cellMap,side*.39+.51);
    strand=mix(fan,transverse,.519*smoothstep(.221,.943,abs(prawnUV.x)));
    `:""}
    float value=fleck.r-.501;
    float pale=fleck.a*muscle;
    float density=value*((.581+.082*openFace)*muscle+.396*fat+.642*brown);
    float pearl=.317*(strand.r-.49)-.181*strand.g+.217*(fleck.r-.49);
    diffuseColor.rgb*=1.+density+pearl*prawn;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.974,.816,.635),pale*.362);
    float flame=prawn*clamp(rind*(.137+.826*fleck.a+.43*strand.b+1.091*strand.g+.819*value)+.389*strand.g,0.,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.297,.083),flame*.704);
    wetness=.498*damp+.629*fleck.b+.091*pale;
    wetness=mix(wetness,.21+.423*strand.a+.13*fleck.b,prawn);
    film=.95*smoothstep(.528,.819,fleck.b)*smoothstep(.317,.551,damp+.11*pale)*(.973-.311*blade);
    film+=.21*flame+.431*smoothstep(.334,.732,strand.a)*prawn;
    thicknessMM=mix(2.36,1.61,prawn);
    film=max(film,(.93*smoothstep(.371,.734,fleck.b)+.23*pale)*smoothstep(.294,.659,damp+.26)*(.987-.711*blade));
    film+=.357*prawn*smoothstep(.169,.713,strand.a);
    coatSlope=toView*(.082*dropGrain+.053*bodyGrain)*(1.-.43*prawn);
    access=1.-.11*smoothstep(12.,15.,length(sampleMM.xz))*(1.-smoothstep(21.,26.,sampleMM.y));
    float planeRelief=mix(1.133,1.573,blade);
    baseSlope=toView*bodyGrain*food.surface.z*planeRelief;
    heightMM=.054*(prawn+fat)-.077*brown+.035*prawn*(strand.r-.59*strand.g-.377)
        +pressHeight*mix(.206,.128,blade);
    film=clamp(film+.346*openFace*smoothstep(.226,.641,pressHeight)*damp,0.,1.);
    access*=1.-.079*openFace*muscle*(1.-smoothstep(.0,.34,pressHeight));
 `;De(e,{id:t+o,base:a?"noodle":"pork",vertDecl:`attribute vec4 steam65;
`+(r?`attribute vec3 foodOrigin;
`:"")+(a?"":`attribute vec4 filling65;attribute float leanHeight;
`)+i,vert:"coating=steam65; sampleMM="+(r?"foodOrigin":"position")+"*1000.; axisMM=normal; axisU=normalize(normalMatrix[0]); axisV=normalize(normalMatrix[1]);"+(a?"":"tissue=filling65; prawnUV=uv; pressHeight=leanHeight;"),fragDecl:i,evaluate:a?c:l,maps:r?{structureMap:s,reliefMap:Rr(s),...a?{}:{cellMap:us()}}:{structureMap:s}})}const{min:hs,max:Ht,exp:Ho}=Math;let te;const Ae=640,dn=()=>!te;function vs(){const e=new Uint8Array(4*Ae*Ae),t=o=>hs(1,Ht(0,o))*255;for(let o=0,a=0;o<Ae;o++)for(let r=0;r<Ae;r++){const s=17.34*r/Ae,i=17.34*o/Ae,f=w(1.07*s,1.16*i,9.13),c=w(3.39*s,3.217*i,13.743),l=w(7.89*s,7.13*i,3.775),n=w(16.21*s,16.33*i,23.971),p=.41*f+.57*c+.181*l,u=.68*l+.641*n,g=Ht(0,p-.081),d=Ho(-((p-.382)**2)*61),m=Ht(0,-u-.49),h=Ho(-((p+.437)**2)*46),v=w(.717*s,.99*i,5.786),b=.373*v+.317*p+.241*u;e[a++]=t(.469+.11*f+.128*c+.149*l+.137*n-.417*m+.242*g-.031*d),e[a++]=t(.5+.121*f+.193*c+.296*l+.19*n-.133*m+.227*g-.184*d),e[a++]=t(.444+.367*v-.181*p-.339*g+.194*h+.263*n),e[a++]=t(.263+.514*b+.373*n+.317*g)}return e}function bs(e){return te||(te=new q(e||vs(),Ae,Ae),te.generateMipmaps=te.needsUpdate=te.userData.shared=!0,te.wrapS=te.wrapT=$e,te.magFilter=U,te.minFilter=B,te.anisotropy=4,te)}const Sa=e=>e==="puree91"||e==="hull91"||e==="pea91";function xs(e,t,o){const a=t==="virgin91",r=t==="hull91",s=t==="pea91";if(o<2||!(a||Sa(t)))return;a||(e.map=e.bumpMap=bs());const i=e.onBeforeCompile;e.onBeforeCompile=f=>{i(f),f.vertexShader=`attribute vec4 meal91; varying vec4 mealV91;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mealV91=meal91;`),f.fragmentShader=`varying vec4 mealV91;
`+f.fragmentShader,f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",a?`
       float depth91=mealV91.r;
       if(depth91<.009)discard;
       // Olive oil remains pale at the meniscus and amber-green through
       // the deeper centre. The nearby chickpeas cast a tinted shadow.
       float contact91=clamp(mealV91.a,0.,1.);
       vec3 clear91=exp(-vec3(.056,.182,1.291)*depth91);
       diffuseColor.rgb*=mix(vec3(1.,.911,.283),clear91,.864);
       diffuseColor.rgb*=.471+.539*contact91;
    `:`
       vec4 seeds91=texture2D(map,vMapUv);
       float pearl91=smoothstep(.41,.836,seeds91.a);
       float film91=smoothstep(.181,.781,seeds91.b);
       float rough91=clamp(mealV91.r,0.,1.);
       float grease91=clamp(mealV91.g,0.,1.);
       float wiped91=clamp(mealV91.b,0.,1.);
       float shade91=clamp(mealV91.a,0.,1.);
       float pop91=(seeds91.g-.48)*(.251+.441*rough91)*(1.-.59*wiped91);
       diffuseColor.rgb*=1.+pop91+.077*pearl91;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.274,.044),.193*grease91);
       diffuseColor.rgb*=.633+.367*shade91;
       `+(s||r?`
          diffuseColor.rgb*=.99+.086*seeds91.r-.039*seeds91.a;
       `:`
          diffuseColor.rgb*=vec3(1.016,.993,.966);
          diffuseColor.rgb+=vec3(.064,.038,.016)*pearl91*rough91;
       `))},e.customProgramCacheKey=()=>"91/"+t}let ce;const{max:Yo,min:ys,exp:ws}=Math;function Cs(){if(ce)return ce;const e=512,t=new Uint8Array(e*e*4),o=a=>255*ys(1,Yo(0,a));for(let a=0,r=0;r<e;r++)for(let s=0;s<e;s++){const i=s*.073,f=r*.073,c=w(i*.47,f*.44,9.8),l=w(i*1.471,f*1.711,6.13),n=w(3.4*i,3.8*f,13.91),p=w(6.3*i,6.51*f,8.61),u=w(i*5.54+f*.81,f*1.16,7.17),g=.861*l+.394*n,d=Yo(0,g-.617)*4.61,m=ws(-((g-.541)**2)*81.4);t[a++]=o(.527+.117*l+.21*n+.139*p+.136*u+.193*m-.831*d),t[a++]=o(.571+.421*c+.213*l+.138*p-.59*d),t[a++]=o(.537+.223*l+.29*u+.195*n+.143*p),t[a++]=o(.503+.36*n+.14*p+.23*l-.128*c)}return ce=new q(t,e,e),ce.wrapS=ce.wrapT=$e,ce.generateMipmaps=ce.needsUpdate=ce.userData.shared=!0,ce.minFilter=B,ce.magFilter=U,ce.anisotropy=4,ce}function Ms(e,t,o){if(!["curd","silkTofu","goma"].includes(t)||o<2)return;const a=e.onBeforeCompile;e.map=e.bumpMap=Cs(),e.bumpScale=t==="goma"?21e-6:t==="curd"?91e-6:43e-6,e.onBeforeCompile=r=>{a(r),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
       vec4 curd48=texture2D(map,vMapUv);
       float milk48=smoothstep(.079,.864,curd48.g);
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       diffuseColor.rgb*=${t==="goma"?"vec3(.942)+.137*curd48.g":t==="curd"?"vec3(.916,.907,.899)+.111*curd48.g+.061*curd48.b":"vec3(.966)+.057*curd48.g"};
   `)},e.customProgramCacheKey=()=>"kuzu01"+t}const{min:ks,max:Xo,exp:Ss}=Math;let Yt;function zs(){if(Yt)return Yt;const e=768,t=new Uint8Array(e*e*4),o=r=>255*Xo(0,ks(1,r));for(let r=0,s=0;r<e;r++)for(let i=0;i<e;i++){const f=i*.0721,c=r*.0721,l=w(f*.23,c*.41,17.532),n=w(f*.61,c*.554,3.117),p=w(.76*f+.921*c+.341*n,2.567*c-2.893*f,24.811),u=w(f*2.83+.72*n,c*3.161+l*.574,47.793),g=w(f*5.17,c*5.79,16.94),d=.773*u+.461*g+.171*p,m=Ss(-((d-.467)**2)*64),h=Xo(0,d-.502)*2.243,v=.136*l+.221*n+.184*p+.127*u+.113*g;t[s++]=o(.475+.639*v+.157*m-.447*h+.141*u+.115*g),t[s++]=o(.486+v-.377*h+.151*g+.123*p),t[s++]=o(.503+.321*p+.186*u+.113*n+.24*l),t[s++]=o(.566+.247*l-.177*p+.416*u+.144*g-.57*h)}const a=Yt=new q(t,e,e);return a.wrapS=a.wrapT=$e,a.magFilter=U,a.minFilter=B,a.anisotropy=4,a.generateMipmaps=a.needsUpdate=a.userData.shared=!0,a}function Ts(e,t,o){const a=t==="pan68",r=t==="pulp68"||t==="loBak",s=t==="malt68",i=t==="shred68"||t==="turnipSilk";if(o<2||!a&&!r&&!s&&!i)return;const f=t==="loBak",c=e.onBeforeCompile;e.map=e.bumpMap=zs(),e.envMapIntensity=s?1.66:1.152,e.onBeforeCompile=l=>{c(l),f&&(l.vertexShader=`varying vec3 localBak;attribute vec4 section68; varying vec4 fibre68;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localBak=position*1000.;fibre68=section68;`),l.fragmentShader=`varying vec3 localBak; varying vec4 fibre68;
`+l.fragmentShader),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
      vec4 skin68=texture2D(map,vMapUv);
      float fat68=smoothstep(.137,.844,skin68.a);
      ${f?`
         float mark68=smoothstep(5.71,7.73,abs(localBak.y));
         vec4 contact68=texture2D(map,localBak.xz*.02278+vec2(.417,.113));
         skin68=mix(skin68,contact68,mark68*.93);
         fat68=mix(fat68,smoothstep(.17,.82,contact68.a),mark68);
      `:""}
   `).replace("#include <color_fragment>",`
      #include <color_fragment>
      ${a?`
         float burn68=(skin68.g-.531)*.92 + (skin68.b-.451)*.41;
         float heat68=clamp(1.04-diffuseColor.g,0.,1.);
         float tint68=clamp((.761-heat68)*.476+.67,.706,1.);
         diffuseColor.rgb *= exp2(vec3(1.043,2.43,2.833)*burn68*tint68);
         diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.883,.73,.489),
            smoothstep(.64,.999,skin68.b)*(.957-heat68*.88));
         diffuseColor.rgb=min(diffuseColor.rgb,vec3(.996,.849,.689));
      `:s?`
         diffuseColor.rgb*=.913+.147*skin68.b;
      `:`
         diffuseColor.rgb*=vec3(.86,.852,.85)+.113*skin68.g+.14*skin68.b;
         diffuseColor.rgb+=vec3(.061,.056,.057)*smoothstep(.692,.874,skin68.b);
         ${f?`
            float cooked68=smoothstep(.067,.514,diffuseColor.r-diffuseColor.b)*mark68;
            diffuseColor.rgb*=exp2(vec3(.957,2.63,3.016)*(skin68.g-.523)*cooked68);
            diffuseColor.rgb*=vec3(1.,.986,.972);
            diffuseColor.rgb+=vec3(.034,.026,.013)*skin68.b*(1.-mark68);
            diffuseColor.rgb=min(diffuseColor.rgb,vec3(.957,.867,.775));
         `:""}
      `}
   `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=roughness*mix(${a?1.29:1.15},${a?.516:.747},fat68);
   `).replace("#include <opaque_fragment>",`
      vec3 eye68=normalize(vViewPosition);
      vec3 wr68=normalize((vec4(reflect(-eye68,normal),0.)*viewMatrix).xyz);
      float rim68=pow(1.-abs(clamp(dot(normal,eye68),-1.,1.)),2.137);
      float a68=pow(max(0.,dot(wr68,normalize(vec3(-.51,.613,-.632)))),159.);
      float b68=pow(max(0.,dot(wr68,normalize(vec3(.421,.532,-.534)))),58.);
      float c68=pow(max(0.,dot(wr68,normalize(vec3(-.816,.52,.071)))),75.);
      float d68=pow(max(0.,dot(wr68,normalize(vec3(.163,.251,.563)))),117.);
      float grille68=exp2(-abs(wr68.y+.23*wr68.z-.486)*132.)*smoothstep(-.021,.43,wr68.x);
      vec3 beam68=vec3(.96,.972,1.)*(1.283*a68+b68*(.841+.531*sin(wr68.z*35.)));
      beam68+=vec3(1.,.939,.837)*(grille68+.861*c68+1.673*d68);
      ${a?`
         outgoingLight+=beam68*(.243+.885*fat68+.286*rim68)*fat68+.024*rim68;
      `:s?`
         outgoingLight+=beam68*(1.267+.714*fat68)+.134*rim68;
      `:`
         outgoingLight=mix(outgoingLight,diffuseColor.rgb,.171+.176*rim68);
         outgoingLight+=beam68*(.446+1.373*fat68)+.092*rim68;
      `}
      #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"qy_pan68_v1"+t}let fe;function _s(){if(fe)return fe;const e=768,t=e*e,o=new Uint8Array(t*4),a=new Float32Array(t),r=ee(77348);for(let s=0;s<887;s++){const i=r(0,e),f=r(0,e),c=2.03+r()**2.217*19.706,l=r(.553,1.382),n=r(-.57,.56),p=r(.233,.81),u=r(.481,1.314),g=Math.ceil(2.61*c);for(let d=(f|0)-g;d<=f+g;d++)for(let m=(i|0)-g;m<=i+g;m++){const h=(m-i+.27*(d-f))/c,v=(d-f)/c,b=lt(h+n*v,v*l);if(b>1.391)continue;const x=(d+e)%e*e+(m+e)%e,y=1.207-b+.119*N(4.11*h+2.3*v)+.087*A(-3.43*h+8.14*v);a[x]=j(a[x],u*X(y/p))}}for(let s=0,i=0;s<e;s++)for(let f=0;f<e;f++,i++){const c=f/e*43.171,l=s/e*37.24,n=w(.47*c,.459*l,8.417),p=w(3.74*c,3.31*l,5.17),u=w(c*7.877,l*7.297,.914),g=w(c*1.74,l*1.59,7.931),d=w(c*.186,l*.21,1.113),m=c+.173*g+.316*n+.111*N(l*.443),v=(l+.093*g+.329*d+.217*n+.107*A(c*.316))/1.293,b=v-Math.floor(v),x=m/1.813+Math.floor(v)*.5+.197*g+.391*xe(j(0,1-(2*b-1)**2)),y=x-Math.floor(x),C=ft(-((y-.813)**2)*119)*A(et*b),M=_(a[i]+a[i]*(.24*u+.31*g+.113*p)-.127*g+.077*p+.217*n),k=.39+.233*C+.217*n+.219*g+.19*u+.194*p+.074*M,S=c+.712*A(l*.448)+.31*A(c*.576+l*.231)+.052*g+.157*n,T=w(4.83*S,l*.614,8.37),L=Le(N(S*3.147+.726*n))**9,P=.527+.236*T+.221*w(1.18*S,l*.591,2.091)+.161*p+.177*u-.187*L;o[4*i]=255*_(k),o[4*i+1]=255*M,o[4*i+2]=255*_(P),o[4*i+3]=255*_(.548+.236*p+.311*u+.187*n+.187*g-.114*L)}return fe=new q(o,e,e),fe.anisotropy=4,fe.needsUpdate=fe.generateMipmaps=fe.userData.shared=!0,fe.wrapS=fe.wrapT=$e,fe.magFilter=U,fe.minFilter=B,fe}function Fs(e,t,o){const a=t==="garoupaWrap"?0:["garoupa","fishFlake","fishStock","chive64","fishRib"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile;e.map=e.bumpMap=_s(),e.envMapIntensity=[1.241,1.176,1.397,1.19,1.043][a],e.onBeforeCompile=s=>{r(s);const i=[.963,1.93,1.217,.467,.631][a],f=a===0?`
       float det=1.-smoothstep(.392,.836,diffuseColor.r);
       vec3 patches=mix(vec3(.33,.297,.311),vec3(.023,.012,.007),det*.951);
       float contrast=smoothstep(.066,.846,scale64.g);
       diffuseColor.rgb*=vec3(.987,.971,.993);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*patches,contrast);
       diffuseColor.rgb+=vec3(.179,.163,.141)*smoothstep(.553,.986,scale64.r)*smoothstep(.163,.761,scale64.a);
       diffuseColor.rgb*=.763+.124*scale64.a+.387*scale64.r;
   `:a===1?`
       diffuseColor.rgb*=vec3(.691,.643,.621)+vec3(.341,.371,.391)*scale64.b;
       diffuseColor.rgb+=vec3(.129,.117,.104)*smoothstep(.516,.834,scale64.b);
   `:"diffuseColor.rgb*=.879+.245*scale64.a;";s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec4 scale64=texture2D(map,vMapUv);
   `+f).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=roughness+.061*(scale64.a-.546)+.046*(scale64.b-.471);
   `).replace("#include <opaque_fragment>",`
      vec3 E64=normalize(vViewPosition);
      vec3 F64=normalize((vec4(reflect(-E64,normal),0.)*viewMatrix).xyz);
      float grazing64=pow(1.-clamp(abs(dot(normal,E64)),0.,1.),3.28);
      float slit64=exp2(-abs(F64.z+.776-F64.y*.139)*91.)*smoothstep(.037,.391,F64.y);
      float led64=exp2(-abs(F64.x+.611+.124*F64.z)*111.)*smoothstep(.016,.476,F64.y);
      float A64=pow(max(0.,dot(F64,normalize(vec3(.567,.897,.091)))),191.);
      float B64=pow(max(0.,dot(F64,normalize(vec3(-.651,.59,.511)))),116.);
      float C64=pow(max(0.,dot(F64,normalize(vec3(.134,.818,-.723)))),117.);
      float sun64=pow(max(0.,dot(F64,normalize(vec3(-.551,.413,-.719)))),46.);
      vec3 spec64=vec3(.923,.981,1.)*(.31*sun64+.719*led64+B64*.75)+vec3(1.,.918,.813)*(A64+.686*C64+.791*slit64);
      outgoingLight+=(spec64*(.617+.561*scale64.a+.111*scale64.b)+.137*grazing64)*${i.toFixed(3)};
      ${a===1?`
       float vein64=texture2D(map,vMapUv*vec2(1.713,.864)).b;
       vec3 panel64=normalize(vec3(-.293,.619,.684));
       vec3 side64=normalize(vec3(.773,.124,.561));
       vec3 warm64=normalize(vec3(.394,.774,-.513));
       float lift64=smoothstep(.417,.721,scale64.a*.46+vein64*.54);
       float boxes64=pow(max(0.,dot(F64,panel64)),49.)*.391+pow(max(0.,dot(F64,side64)),64.)*.351+pow(max(0.,dot(F64,warm64)),44.)*.547;
       float specEdge64=exp2(-abs(F64.y-.384+F64.z*.039)*133.)*smoothstep(-.2,.28,F64.x);
       vec3 oil64=vec3(.911,.957,1.)*(boxes64+specEdge64*.83)*(.346+lift64*2.71);
       vec3 bounce64=vec3(.341,.173,.053)*diffuseColor.rgb*(1.-max(0.,normal.y))*.38;
       outgoingLight+=oil64+bounce64+diffuseColor.rgb*vec3(.073,.089,.076)*(.23+grazing64+scale64.b*.61);
       outgoingLight=mix(outgoingLight,outgoingLight*.906+vec3(.051,.044,.027),.778);
       `:""}
      #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"qy_garoupa_v3_"+a}const Ie=256;let ue;function Ls(){if(ue)return ue;let e=862419;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=Ie*Ie,a=new Uint8Array(4*o);function r(l){const n=Float32Array.from({length:l*l},t),p=new Float32Array(o);for(let u=0,g=0;u<Ie;u++){const d=u*l/Ie,m=d|0,h=d-m,v=h*h*(3-2*h),b=m*l,x=(m+1)%l*l;for(let y=0;y<Ie;y++,g++){const C=y*l/Ie,M=C|0,k=C-M,S=k*k*(3-2*k),T=(M+1)%l;p[g]=(n[b+M]*(1-S)+S*n[b+T])*(1-v)+(n[x+M]*(1-S)+S*n[x+T])*v}}return p}const s=r(7),i=r(18),f=r(47),c=r(106);for(let l=0,n=0;l<o;l++,n+=4){const p=s[l],u=i[l],g=f[l],d=c[l],m=t();a[n]=255*(.19*p+.34*u+.188*g+.213*d+.069*m),a[n+1]=255*(.32*p+.434*u+.176*g+.07*d),a[n+2]=255*(.31*p+.171*u+.357*g+.162*d),a[n+3]=255*(.17*u+.216*g+.22*d+.394*m)}return ue=new q(a,Ie,Ie),ue.name="蒸气凝结与淀粉薄膜",ue.generateMipmaps=ue.needsUpdate=ue.userData.shared=!0,ue.minFilter=B,ue.magFilter=U,ue.wrapS=ue.wrapT=G,ue}const Jo={chengFen:34e-6,haMeat:49e-6,haMince:87e-6,bambooShoot:51e-6,shahe:39e-6,prawn66:53e-6,soy66:11e-6};function Ps(e,t,o){if(o<2||!Object.hasOwn(Jo,t))return;const a=t==="shahe",r=a||t==="chengFen",s=t==="haMeat"||t==="prawn66",i=t==="soy66",f=a?"vec2(1.53,4.71)":t==="prawn66"?"vec2(1.69,1.84)":"vec2(1.)";e.bumpScale=Jo[t],e.map=e.bumpMap=Ls(),e.envMapIntensity=i?1.08:r?.756:s?.813:.613;const c=e.onBeforeCompile;e.onBeforeCompile=l=>{if(c(l),l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`
       #include <uv_vertex>
       vMapUv*=${f};
       vBumpMapUv*=${f};
    `),r){const n=a?"vec3(.00157,.010,.0)":"vec3(.0,.012,-.00176)",p=a?"vec3(.52,1.,.09)":"vec3(.42,1.,1.)";l.vertexShader=`varying vec3 diffuseGel;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          diffuseGel=normalMatrix*((position-${n})*${p}+vec3(0.,.001,0.));
       `),l.fragmentShader=`varying vec3 diffuseGel;
`+l.fragmentShader.replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          #if NUM_DIR_LIGHTS > 0
             vec3 gelN=diffuseGel*inversesqrt(max(dot(diffuseGel,diffuseGel),.0000001));
             float incidence=dot(gelN,directionalLights[0].direction);
             float softFalloff=(.452+incidence*.622+.115*incidence*incidence);
             vec3 glow=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI*softFalloff;
             glow*=vec3(1.,.946,.882);
             float weight=${a?".313":".472"}-.119*chalk;
             reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,glow,weight);
          #endif
       `)}l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
       vec4 mist=texture2D(map,vMapUv);
       float steamWet=smoothstep(.417,.724,mist.b);
       float chalk=mist.g-.50;
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${r?`
         diffuseColor.rgb*=1.+.142*chalk+.068*(mist.a-.51);
         float filmDye=smoothstep(.183,.56,diffuseColor.r-diffuseColor.b);
         steamWet=max(steamWet,filmDye*.62);
       `:s?`
         float blush=smoothstep(.24,.618,diffuseColor.r-diffuseColor.g);
         diffuseColor.gb*=1.+blush*(.31*chalk+.204*(mist.a-.51));
         diffuseColor.rgb*=1.+.084*chalk+.106*(mist.a-.5);
         if(vMapUv.y>15.){
            float flake=smoothstep(.404,.71,mist.r);
            diffuseColor.rgb*=vec3(.898,.862,.845)+.117*mist.g+.139*flake+.163*chalk;
         }
       `:i?"diffuseColor.rgb*=.964+.068*mist.g;":t==="haMince"?`
         float curd=smoothstep(.377,.651,mist.g+.241*(mist.r-.491));
         vec3 meal=mix(vec3(.917,.824,.742),vec3(1.023,1.026,.994),curd);
         diffuseColor.rgb*=meal*(.805+.186*mist.a+.221*mist.b);
       `:"diffuseColor.rgb*=.837+.168*mist.a+.163*mist.g;"} 
    `).replace("#include <roughnessmap_fragment>",`
       float roughnessFactor=roughness+.083*chalk-${i?".051":r?".135":".103"}*steamWet;
    `).replace("#include <opaque_fragment>",`
       vec3 towards=normalize(vViewPosition);
       float graze=1.-clamp(abs(dot(towards,normal)),0.,1.);
       graze*=graze;
       ${r||s?`
         // Preserve the light level and cast shadows. The thin side
         // facing away from the key accepts a little warm through-light.
         #if NUM_DIR_LIGHTS > 0
            float transmitted=smoothstep(-.12,.923,-dot(directionalLights[0].direction,normal));
            vec3 gelWarm=vec3(1.,.794,.595)*directionalLights[0].color;
            // Only a few areas of the skin hold enough condensate to
            // reflect the key as a tighter lobe. Respect the key colour.
            ${r?`
               vec3 hWet=normalize(towards+directionalLights[0].direction);
               float specWet=max(dot(normal,hWet),0.);
               float catchWet=exp2(197.*(specWet-1.));
               outgoingLight+=directionalLights[0].color*catchWet*(.042+.191*steamWet);
            `:""}
            outgoingLight+=gelWarm*diffuseColor.rgb*transmitted*
              (${r?".036":".019"}+.043*graze)*(.97-.55*chalk);
         #endif
         outgoingLight+=graze*diffuseColor.rgb*vec3(.061,.054,.042);
       `:""}
       #ifdef ISLE_DINING
          vec3 reflected=(vec4(reflect(-towards,normal),0.)*viewMatrix).xyz;
          outgoingLight+=buffetFilm(reflected,roughnessFactor)*
             ${i?"(.417+.57*graze)":r?"(.233+.517*steamWet+.487*graze)":s?"(.102+.146*steamWet+.155*graze)":"(.106+.11*graze)"};
       #endif
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"steam_window_v2_"+t}let pe;function Ds(){if(pe)return pe;const e=512,t=new Uint8Array(e*e*4);for(let o=0,a=0;o<e;o++)for(let r=0;r<e;r++,a+=4){const s=.0713*r,i=.0691*o,f=w(s*4.134,i*4.246,3.477),c=w(s*.233,i*.291,5.664),l=w(s*.856,i*.917,2.736),n=w(s*.343,i*.49,12.174),p=1-_(Le(n-.167)*11.281),u=.463*f+.273*c+.259*l;t[a]=255*_(.577+u*.414-.221*p+.108*l),t[a+1]=255*_(.379+.354*c+.276*l+.241*f+.161*p),t[a+2]=255*_(.214+c*.477+f*.468+.114*p),t[a+3]=255*_(.517+n*.576+.328*f)}return pe=new q(t,e,e),pe.wrapT=pe.wrapS=G,pe.generateMipmaps=pe.needsUpdate=pe.userData.shared=!0,pe.magFilter=U,pe.minFilter=B,pe.anisotropy=4,pe}function $s(e,t,o){if(o<2||!["confitGarlic","potatoRind","potatoFlour","garlicCoat"].includes(t))return;const a=t==="potatoRind",r=t==="potatoFlour",s=t==="confitGarlic",i=e.onBeforeCompile;e.map=e.bumpMap=Ds(),e.bumpScale=a?277e-6:r?371e-6:s?61e-6:154e-6,e.onBeforeCompile=f=>{i(f),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
       vec4 skin38=texture2D(map,vMapUv);
       float toast38=smoothstep(.481,.887,skin38.g);
       float flame38=smoothstep(.291,.79,skin38.b);
       `+(a?`
          diffuseColor.rgb*=mix(vec3(1.23,1.09,.87),vec3(.281,.133,.094),.817*toast38+.341*flame38);
       `:r?`
          diffuseColor.rgb*=vec3(1.026,1.021,.947)*(.821+.248*skin38.r+.137*skin38.a);
       `:s?`
          float f38=sin(11.3*vFlow.z+.83*vFlow.x+2.643*sin(.332*vFlow.x)+cos(.31*vFlow.z-.18*vFlow.x));
          float stripe38=pow(max(0.,f38),6.)*smoothstep(.384,.779,skin38.a);
          diffuseColor.rgb*=vec3(1.062,1.042,.837)*(.953+.098*skin38.a+.164*stripe38);
       `:"diffuseColor.rgb*=.876+.176*skin38.g+.104*skin38.a;")).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".21+.096*skin38.a+.217*toast38":s?".143+.046*skin38.a":r?".437+.191*skin38.a":".246+.116*skin38.a")+";").replace("#include <opaque_fragment>",a?`
           outgoingLight-=milk.x*(.264+.61*edge)*spec*toast38;
           #include <opaque_fragment>
       `:s?`
           vec3 h38=normalize(vec3(-.291,.761,.584));
           float sparkle38=pow(max(0.,dot(rv,h38)),121.);
           float light38=exp2(-abs(rv.x-.511+rv.z*.145)*57.)*smoothstep(.236,.586,rv.y);
           float tube38=exp2(-abs(rv.y-.791+.136*rv.x)*71.);
           outgoingLight+=vec3(1.,.951,.84)*(.813*sparkle38+.777*light38+.918*tube38)*(.581+.522*skin38.a);
           #include <opaque_fragment>
       `:"#include <opaque_fragment>")},e.customProgramCacheKey=()=>"qy_38_rosemary_"+t}let wt;function qs(){if(wt)return wt;const e=768,t=e*e,o=ee(788),a=new Float32Array(t),r=new Float32Array(t),s=new Float32Array(t);for(let c=0;c<6387;c++){const l=o(0,e),n=o(0,e),p=1.31+24*o()**7,u=p*o(.49,1.11),g=o()>.369,d=o(.168,.967);for(let m=Math.floor(n-u*1.31);m<n+u*1.31;m++)for(let h=Math.floor(l-p*1.31);h<l+p*1.31;h++){const v=(h+e)%e+(m+e)%e*e,b=((h-l)/p)**2+((m-n)/u)**2;if(b>1.513)continue;const x=Math.pow(j(0,1-b),.613);a[v]+=d*x*(g?.66:-.5),r[v]=j(r[v],d*ft(-Le(b-.925)*6.114)),s[v]=j(s[v],x*d)}}const i=new Uint8Array(4*t);for(let c=0,l=0;c<e;c++)for(let n=0;n<e;n++,l++){const p=n*.0692,u=c*.0692,g=w(.521*p,.617*u,3.711),d=w(1.176*p,1.046*u,4.411),m=w(4.587*p,5.014*u,2.711);i[4*l]=255*_(.53+.562*a[l]+.103*r[l]+.211*g+.116*d+.077*m),i[4*l+1]=255*_(.377+.552*s[l]+.296*g+.183*d+.137*m),i[4*l+2]=255*_(.523+.268*m+.186*d+.137*s[l]-.391*r[l]),i[4*l+3]=255*_(.483+.278*g+.244*d+.177*m+.28*r[l])}const f=wt=new q(i,e,e);return f.wrapS=f.wrapT=G,f.generateMipmaps=f.userData.shared=f.needsUpdate=!0,f.magFilter=U,f.minFilter=B,f.anisotropy=4,wt}function Us(e,t,o){if(!["gruyere","stringCheese","bechamel","floret","brassica"].includes(t)||o<2)return;const a=t==="gruyere",r=t==="floret",s=t==="brassica",i=e.onBeforeCompile;e.map=e.bumpMap=qs(),e.bumpScale=a?336e-6:r?312e-6:s?118e-6:45e-6,e.onBeforeCompile=f=>{i(f),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
       vec4 foam38=texture2D(map,vMapUv);
       float oil38=foam38.b;
       float roast38=smoothstep(.64,.946,foam38.g);
       `+(a?`
          diffuseColor.rgb*=mix(vec3(1.082,1.111,1.061),vec3(.307,.119,.083),roast38);
          diffuseColor.rgb*=.834+.318*foam38.r+.079*foam38.a;
       `:r?`
          diffuseColor.rgb*=vec3(1.041,.991,.937)*(.732+.387*foam38.r+.196*foam38.b);
       `:s?`
          float fibre38=.5+.5*cos(vFlow.z*16.171+.381*vFlow.y+.371*vFlow.x);
          diffuseColor.rgb*=vec3(.973,1.01,1.016)*(.914+.066*fibre38+.082*foam38.a);
       `:`
          diffuseColor.rgb*=vec3(1.046,1.054,1.056)*(.937+.072*foam38.r+.033*foam38.b);
       `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".135+.087*roast38+.09*foam38.b":r?".233+.147*foam38.g":s?".247+.054*foam38.a":".146+.052*foam38.a")+";").replace("#include <opaque_fragment>",`
          float edge38=exp2(-abs(rv.y-.614+rv.x*.181)*61.);
          float heat38=pow(max(0.,dot(rv,normalize(vec3(.427,.933,.325)))),118.);
          float line38=exp2(-abs(rv.x-.463+rv.z*.163)*44.)*smoothstep(.233,.739,rv.y);
          outgoingLight+=vec3(1.,.891,.781)*(.51*edge38+.83*heat38+.631*line38)*(.288+.788*oil38)*`+(a?".937":r||s?".293":".651")+`;
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"isle38-gratin-"+t}let Xt,Jt;function Bs(e){if(e&&Xt)return Xt;if(!e&&Jt)return Jt;const t=384,o=ee(1935),a=new Uint8Array(t*t*4),r=new Float32Array(t*t),s=new Float32Array(t*t);for(let f=0;f<1676;f++){const c=o(0,t),l=o(0,t),n=.51+5.83*o()**4,p=n*1.41,u=o(.337,1.117);for(let g=Math.floor(l-p);g<=l+p;g++)for(let d=Math.floor(c-p);d<=c+p;d++){const m=(d+t)%t+t*((g+t)%t),h=xe((d-c)**2+(g-l)**2)/n;r[m]=j(r[m],u*X((1-h)*3.441)),s[m]=j(s[m],ft(-(((h-.794)*6.12)**2)))}}for(let f=0,c=0;f<t;f++)for(let l=0;l<t;l++,c++){const n=l*.0961,p=f*.0961,u=w(n*.223,p*.214,9.48),g=w(n*.642,p*.529,17.121),d=w(2.437*n,2.776*p,1.312),m=_(.417+.33*g+.317*d+.31*u),h=p+.067*A(n*1.64+.431*p)+.521*u,v=w(n*.211,h*2.06,16.123),b=w(n*.437,h*7.714,2.483);a[c*4]=255*_(e?.457+.348*v+.323*b+.173*d:.498+.225*u+.122*g+.111*d+.33*r[c]-.121*s[c]),a[c*4+1]=255*_(e?.474+.352*b+.381*v+.172*g:.327+.347*g+.284*u+.157*d),a[c*4+2]=255*_(e?.417+.441*g+.183*v+r[c]*.226:r[c]),a[c*4+3]=255*m}const i=new q(a,t,t);return i.wrapS=i.wrapT=G,i.minFilter=B,i.magFilter=U,i.userData.shared=i.generateMipmaps=i.needsUpdate=!0,i.anisotropy=4,e?Xt=i:Jt=i,i}function Is(e,t,o){if(!["couscous","lambJus","lamb","lambCore","apricot","onion","terracotta"].includes(t)||o<2)return;const a=e.onBeforeCompile,r=t==="lamb"||t==="lambCore",s=t==="terracotta",i=t==="apricot",f=t==="couscous";e.map=e.bumpMap=Bs(r),e.onBeforeCompile=c=>{a(c),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 base38=texture2D(map,vMapUv);
       float jus38=base38.b;
       float saffron38=base38.g;
    `+(r?`
       diffuseColor.rgb*=vec3(1.022,.973,.976)*(.427+.684*saffron38+.413*base38.r+.187*base38.a);
       diffuseColor.rgb*=mix(vec3(.642,.547,.472),vec3(1.153,1.068,1.024),smoothstep(.053,.641,base38.r));
    `:f?`
       float moisture38=smoothstep(.096,.571,.647-vColor.g);
       diffuseColor.rgb*=vec3(1.034,1.071,1.054)*(.811+.239*saffron38+.319*base38.a+.136*base38.b);
    `:s?`
       float kiln38=smoothstep(.571,.944,saffron38);
       diffuseColor.rgb*=mix(vec3(1.063),vec3(.714,.615,.677),kiln38);
       diffuseColor.rgb*=.915+.142*base38.a+.116*base38.r;
    `:i?`
       diffuseColor.rgb*=vec3(1.091,1.042,1.)*(.687+.426*saffron38+.293*base38.a+.171*jus38);
    `:`
       diffuseColor.rgb*=vec3(1.121,1.021,.974)*(.682+.563*saffron38+.232*base38.a+.496*jus38);
    `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(r?".136+.132*base38.a+.062*(1.-jus38)":f?".349-.19*moisture38+.053*saffron38":s?".158+.121*base38.r":".113+.082*saffron38+.036*base38.a")+";").replace("#include <opaque_fragment>",`
       float window38=exp2(-abs(rv.x-.518+rv.y*.227)*84.)*smoothstep(.223,.661,rv.y);
       float low38=pow(max(0.,dot(rv,normalize(vec3(-.367,.512,.61)))),95.);
       float led38=exp2(-abs(rv.y-.462-rv.z*.281)*117.);
       outgoingLight+=vec3(1.,.891,.739)*(.618*window38+1.017*low38+.611*led38)*(.416+.783*jus38)*`+(f?"(.184+.607*moisture38)":s?".472":".798")+`;
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38F_Souss_"+t}let kt;const ae=512,hn=()=>!kt;function As(){const e=ae*ae,t=ee(681),o=new Float32Array(e),a=new Float32Array(e),r=new Float32Array(e);for(let i=0;i<3721;i++){const f=t(0,ae),c=t(0,ae),l=.62+6.115*t()**4,n=t(.483,1.311),p=t(.317,.987),u=l*1.511;for(let g=Math.floor(c-u);g<=c+u;g++)for(let d=Math.floor(f-u);d<=f+u;d++){const m=d-f,h=g-c,v=xe(m*m+h*h)/l;if(v>1.464)continue;const b=(d+ae)%ae+ae*((g+ae)%ae),x=1/n,y=xe(m*m+(h+.317*m)**2*x*x)/l;o[b]=j(o[b],p*X((1.17-v)*2.47)),a[b]=j(a[b],p*X((1-y)*2.966)),r[b]=j(r[b],ft(-(((y-.917)*5.641)**2)))}}const s=new Uint8Array(4*e);for(let i=0,f=0;i<ae;i++)for(let c=0;c<ae;c++,f++){const l=c*.0883,n=i*.0883,p=w(.183*l,.226*n,2.331),u=w(.711*l,.647*n,5.721),g=w(3.752*l,3.163*n,11.33),d=w(1.747*l,2.116*n,7.776);s[f*4]=255*_(.51+.163*p+.274*u+.117*d+.181*g+.164*r[f]-.471*a[f]),s[f*4+1]=255*_(.449+.31*p+.306*u+.184*d+.127*g+.117*a[f]),s[f*4+2]=255*_(o[f]+.116*r[f]),s[f*4+3]=255*_(.271+.341*g+.211*d+.711*a[f])}return s}function js(e){if(kt)return kt;const t=kt=new q(e||As(),ae,ae);return t.wrapS=t.wrapT=G,t.generateMipmaps=t.userData.shared=t.needsUpdate=!0,t.magFilter=U,t.minFilter=B,t.anisotropy=4,t}const za={poached:`
  float paprika38=smoothstep(.713,.986,skin38.g)*smoothstep(.241,.921,skin38.b);
  diffuseColor.rgb*=mix(vec3(1.021,.989,1.055),vec3(.818,.411,.092),paprika38);
  diffuseColor.rgb*=.929+.091*skin38.r+.051*skin38.g;
 `,eggOil:`
   diffuseColor.rgb*=vec3(1.09,1.077,1.01)*(.981+.038*skin38.g);
 `,yolkLip:`
   diffuseColor.rgb*=vec3(1.11,1.04,1.)*(.966+.034*skin38.g);
 `,ironPan:`
   diffuseColor.rgb*=vec3(.987,.974,.997)*(.411+.713*skin38.r+.427*skin38.a+.22*skin38.g);
 `,matbucha:`
   float char38=smoothstep(.491,.938,skin38.g);
   diffuseColor.rgb*=mix(vec3(1.126,1.164,1.03),vec3(.387,.314,.216),char38);
   diffuseColor.rgb*=.729+.291*skin38.r+.161*skin38.a+.437*skin38.b;
 `,tomatoSkin:`
   diffuseColor.rgb*=vec3(1.116,1.,.94)*(.741+.271*skin38.g+.328*skin38.r);
 `,sourdough:`
   diffuseColor.rgb*=mix(vec3(1.043,1.067,1.11),vec3(.491,.346,.209),smoothstep(.49,.931,skin38.a));
   diffuseColor.rgb*=.721+.386*skin38.r+.167*skin38.g;
 `,toastEdge:`
   float caramel38=smoothstep(.383,.874,skin38.g);
   diffuseColor.rgb*=mix(vec3(1.151,1.291,1.441),vec3(.316,.191,.116),caramel38);
   diffuseColor.rgb*=.682+.473*skin38.r+.181*skin38.a;
 `,parsley:`
   diffuseColor.rgb*=.711+.531*skin38.r+.166*skin38.g;
 `,paprikaOil:`
   diffuseColor.rgb*=.941+.141*skin38.r;
 `},Ta=e=>Object.hasOwn(za,e);function Vs(e,t,o){if(!Ta(t)||o<2)return;const a=t==="eggOil"||t==="yolkLip",r=["sourdough","toastEdge"].includes(t),s=t==="ironPan",i=e.onBeforeCompile;e.map=e.bumpMap=js(),e.onBeforeCompile=f=>{i(f),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","vec4 skin38=texture2D(map,vMapUv);"+za[t]),r||(f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".096+.017*skin38.g":s?".396+.172*skin38.r":t==="poached"?".161+.096*skin38.r":t==="matbucha"?".133+.147*skin38.a-.069*skin38.b":".154+.117*skin38.a")+";").replace("#include <opaque_fragment>",`
        float h38=exp2(-abs(rv.y-.722-rv.x*.091)*131.)*smoothstep(.197,.611,rv.x);
        float panel38=pow(max(0.,dot(rv,normalize(vec3(-.61,.91,.31)))),163.);
        float strip38=exp2(-abs(rv.x+.66-rv.z*.078)*59.)*smoothstep(.091,.63,rv.y);
        float card38=pow(max(0.,dot(rv,normalize(vec3(.661,.47,.617)))),283.);
        outgoingLight+=vec3(1.,.923,.861)*(.871*h38+.271*strip38+.949*panel38+.856*card38)*`+(a?"1.771":s?".163":"(.367+.817*skin38.b)")+`;
        #include <opaque_fragment>
     `))},e.customProgramCacheKey=()=>"38F_sklt_"+t}let me;function Rs(){if(me)return me;const e=512,t=e*e,o=ee(16509),a=new Float32Array(t),r=new Float32Array(t);for(let f=0;f<3376;f++){const c=o(0,e),l=o(0,e),n=o(.36,1),p=.63+5.7*o()**2.716,u=o(.76,1.29),g=o(-.317,.326),d=2.4*p;for(let m=Math.floor(l-d);m<=l+d;m++)for(let h=Math.floor(c-d);h<=c+d;h++){const v=(m+e)%e*e+(h+e)%e,b=xe(((h-c)*u+g*(m-l))**2+(m-l)**2)/p;b>1.5||(a[v]=j(a[v],n*xe(j(0,1-b*b))),r[v]=j(r[v],X((1.33-b)*3.8)*n))}}const s=new Uint8Array(4*t),i=(f,c)=>((f+e)%e+(c+e)%e*e)*4;for(let f=0;f<e;f++)for(let c=0;c<e;c++){const l=c+f*e,n=c*.0711,p=f*.0711,u=w(n*.276,p*.27,4.19),g=w(n*.693,p*.631,.81),d=w(n*1.715,p*1.812,16.17),m=w(n*3.97,p*4.141,13.73),h=w(.47*n+1.124*u,.61*p+1.321*u,8.11),v=.51+.134*u+.28*g+.186*d+.171*m+.43*a[l]-.058*r[l];s[i(c,f)]=255*_(v),s[l*4+1]=255*_(.418+.246*u+.193*g+.171*d+.173*m+.417*h),s[l*4+2]=255*_(r[l]+.116+.17*g+.147*d),s[l*4+3]=255*_(.316+.581*m+.311*d+.171*g)}return me=new q(s,e,e),me.generateMipmaps=me.needsUpdate=me.userData.shared=!0,me.minFilter=fa,me.magFilter=U,me.wrapS=me.wrapT=G,me.anisotropy=4,me}function Ns(e,t,o){const a=["aubergine","plumTomato","courgette","charPeel","piperade"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile,s=a<4?.693:1;e.map=e.bumpMap=Rs(),e.onBeforeCompile=i=>{r(i),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
      vec4 oil38=texture2D(map,vMapUv);
      float char38=smoothstep(.647,.957,oil38.g);
      float blister38=smoothstep(.062,1.,oil38.b);
      float cell38=oil38.r*oil38.a;
      diffuseColor.rgb*=mix(vec3(1.069,1.071,1.043),vec3(.346,.179,.104),char38*`+[.81,.46,.62,.97,.61,.261,.114][a]+`);
      diffuseColor.rgb*=.768+.227*oil38.r+.204*oil38.g+.233*cell38;
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=.109+.111*oil38.a+.073*char38-.051*blister38;
    `).replace("#include <opaque_fragment>",`
      float strip38=exp2(-abs(rv.y-.691+rv.z*.206)*92.)*smoothstep(-.231,.671,rv.x);
      float sun38=pow(max(0.,dot(rv,normalize(vec3(-.417,.853,.59)))),186.);
      float window38=exp2(-abs(rv.z+.714-rv.x*.167)*103.)*smoothstep(.197,.741,rv.y);
      outgoingLight+=vec3(1.,.984,.861)*(.62*strip38+1.077*sun38+.549*window38)*(.296+.174*cell38+.891*blister38)*${s.toFixed(3)};
      `+(a>4?`
      float high38=pow(max(0.,dot(rv,normalize(vec3(.537,.863,-.483)))),92.);
      float panel38=pow(max(0.,dot(rv,normalize(vec3(.75,.47,.325)))),165.);
      float band38=exp(-abs(rv.y-.767+rv.x*.19)*57.)*smoothstep(.44,.94,abs(rv.z));
      outgoingLight+=vec3(1.,.923,.864)*(.713*band38+high38*.817+panel38)*(1.+.91*oil38.b);
      outgoingLight+=.087*diffuseColor.rgb;
      `:"")+`
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38_tian_"+a}const Gs={puree91:[.416,.127,.41,.193,[1,.827,.533]],pea91:[.267,.415,.487,.41,[1,.776,.417]],hull91:[.191,.619,.466,.579,[1,.797,.433]],virgin91:[.126,.981,0,.063,[1,.827,.183]],turnipSilk:[.169,.863,.732,.79,[1,.946,.867]],loBak:[.427,.094,.73,.54,[1,.827,.631]],shred68:[.181,.849,.69,.764,[1,.947,.864]],pan68:[.497,.074,.13,.071,[1,.753,.491]],malt68:[.142,.841,.08,.14,[1,.641,.263]],shari:[.221,.577,.697,.617,[.982,.977,.936]],goldSand:[.383,.221,.41,.28,[1,.521,.074]],thigh67:[.247,.529,.412,.341,[1,.72,.517]],blackCap:[.223,.619,.184,.264,[1,.494,.163]],lotusLeaf:[.287,.327,.062,.041,[1,.704,.43]],stickyRice:[.196,.758,.737,.763,[1,.864,.67]],riceJelly:[.236,.373,.51,.48,[1,.854,.63]],bomba:[.351,.217,.38,.34,[1,.739,.49]],mash:[.618,.032,.32,.037,[1,.818,.566]],avocado:[.49,.112,.37,.19,[.871,1,.576]],olive:[.118,.948,0,.03,[1,.691,.183]],ribeye:[.349,.215,.33,.23,[1,.314,.187]],primeBark:[.633,.066,.079,.019,[1,.474,.296]],lipid:[.249,.49,.49,.41,[1,.785,.547]],auJus:[.127,.942,.059,.121,[1,.537,.188]],siuBark:[.292,.334,.19,.121,[1,.494,.216]],siuLean:[.386,.168,.23,.187,[1,.513,.341]],siuFat:[.237,.464,.37,.329,[1,.721,.469]],siuPlum:[.131,.871,.061,.196,[1,.547,.177]],siuJus:[.112,.976,.03,.113,[1,.477,.217]],whey48:[.112,.916,.099,.14,[1,.844,.71]],silkTofu:[.267,.401,.714,.638,[1,.948,.83]],curd:[.254,.519,.598,.657,[1,.872,.727]],goma:[.156,.843,.182,.193,[1,.739,.397]],poached:[.316,.29,.74,.55,[1,.926,.812]],eggOil:[.124,.921,.137,.159,[1,.768,.337]],yolkLip:[.147,.826,.194,.271,[1,.512,.041]],matbucha:[.32,.242,.181,.139,[1,.327,.091]],tomatoSkin:[.238,.518,.193,.161,[1,.296,.081]]},ot=e=>Number(e).toFixed(5),Os=e=>"vec3("+e.map(ot).join(",")+")";function Ks(e,t){return t<2?"":e==="puree91"?`
     float crushed91=rough91*(1.-.741*wiped91);
     float liquid91=clamp(.121+.261*film91+.349*grease91+.211*wiped91-.137*crushed91,0.,1.);
     rT=.369+.046*crushed91-.256*liquid91+.051*(seeds91.g-.494);
     oilT=.193+.697*liquid91+.297*pearl91*(.816+.1*wiped91);
     throughT=.134+.139*liquid91+.091*pearl91;
     wrapT=.463-.112*crushed91;
 `:e==="pea91"||e==="hull91"?`
     rT+=.054*(seeds91.g-.726)-.043*grease91;
     oilT*=.78+.413*film91+.351*grease91;
     throughT*=.841+.311*seeds91.b;
 `:e==="virgin91"?`
     rT=.124+.048*exp(-depth91*1.681)+.061*mealV91.b;
     oilT=.979-.013*mealV91.b;
 `:e==="loBak"?`
     float skinT=smoothstep(.18,.84,fibre68.x);
     float toastedT=skinT*smoothstep(.137,.78,diffuseColor.r-diffuseColor.b);
     float syrupT=smoothstep(.039,.92,fibre68.w);
     float daikonT=fibre68.y*(1.-skinT);
     float wetT=.38+.477*skin68.a+.084*fibre68.z+.217*daikonT;
     rT=mix(.256-.097*daikonT-.031*fibre68.z,.273+.188*skin68.r-.137*skin68.a,toastedT);
     rT=mix(rT,.132,syrupT);
     oilT=mix(mix(wetT,.262+.805*skin68.a,toastedT),.91,syrupT);
     throughT=(.611+.211*daikonT+.22*fibre68.z)*(1.-.77*toastedT)*(1.-.967*syrupT);
     wrapT*=1.-.66*toastedT;
     tissueT=mix(vec3(1.,.704,.381),vec3(.976,.964,.926),daikonT);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.759,.671,.541),
           daikonT*.278*smoothstep(.16,.58,diffuseColor.g));
     diffuseColor.rgb*=mix(vec3(.969,.902,.813),vec3(1.,1.016,1.058),daikonT);
     diffuseColor.rgb*=1.+toastedT*(skin68.a-.57)*.426;
 `:e==="goldSand"?`
     rT=mix(.511,.197,clear67);
     oilT=.117+.414*clear67;
     throughT=.216+.11*cut67.b;
 `:e==="thigh67"||e==="blackCap"?`
     oilT*=.613+.693*clear67;
     rT+=.057*(.36-clear67)+.041*cut67.g;
     throughT*=.836+.29*cut67.b;
 `:e==="lotusLeaf"?`
     oilT*=.531+.831*wax38.a;
     rT+=.083*(wax38.g-.59);
     diffuseColor.rgb*=vec3(.861,.819,.723);
 `:e==="stickyRice"?`
     float germ67=starch67.r, cavity67=starch67.g, glue67=starch67.b, distinct67=starch67.a;
     rT=.146+.057*starch38.a-.027*glue67+.023*(1.-cavity67);
     oilT=(.674+.279*starch38.g+.172*gel38)*(.811+.217*cavity67);
     throughT=(.757+.208*glue67-.229*germ67)*(.546+.433*cavity67);
     tissueT=mix(vec3(1.,.638,.277),vec3(1.,.937,.861),distinct67);
     diffuseColor.rgb*=vec3(.973,.997,.878)*(.941+.057*starch38.g+.041*starch38.a);
 `:["bomba","shari","riceJelly"].includes(e)?`
     float kernelT=smoothstep(.123,.873,starch38.g);
     float mistT=starch38.a;
     oilT*=.637+.477*gel38+.416*kernelT;
     rT+=.044*(mistT-.471)-.056*gel38;
     throughT*=1.219-.394*kernelT;
     diffuseColor.rgb*=.891+.236*kernelT+.127*mistT;
 `:e==="silkTofu"||e==="curd"||e==="goma"?`
     rT+=.073*(curd48.b-.516)-.041*milk48;
     oilT*=.516+.757*milk48+.191*curd48.a;
     throughT*=.821+.34*milk48;
 `:e==="ribeye"?`
     float bleed49=clamp(.14+.68*fibre38.g+.373*juice49-.157*doneness49,0.,1.);
     rT=.317+.157*fibre38.a-.186*bleed49-.036*seam49;
     oilT=mix(.149+.548*bleed49,.617,seam49);
     throughT=.213+.297*seam49-.117*doneness49;
     tissueT=mix(tissueT,vec3(1.,.713,.414),seam49);
     diffuseColor.rgb*=mix(vec3(.949,.844,.913),vec3(.986,.837,.897),seam49);
 `:e==="primeBark"?`
     float blister49=clamp(.177*muscle49.z+.513*glaze49+.457*seam49+.14*juice49-.067*fibre38.a,0.,1.);
     rT=.534+.097*fibre38.a-.407*blister49;
     oilT=.091+.613*blister49;
     throughT=.011+.146*seam49;
     diffuseColor.rgb*=mix(vec3(.963,.94,.851),vec3(1.173,1.113,.719),seam49);
 `:e==="mash"||e==="avocado"?`
     float mealT=texture2D(map,vMapUv).r;
     rT+=.14*(mealT-.469);
     oilT*=.461+.893*mealT;
 `:""}function Es(e,t,o){const a=Gs[t];if(!a||!o)return;const[r,s,i,f,c]=a,l=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+"/window/7/"+t+"/"+o,e.envMapIntensity=.44+.45*s,e.roughness=r;const p=["virgin91","malt68","auJus","olive","siuPlum","siuJus","eggOil","yolkLip","goma","whey48"].includes(t),u=["puree91","mash","primeBark","avocado","pan68"].includes(t),g=t==="loBak"||t==="shred68"||t==="turnipSilk",d=["shari","riceJelly","bomba","stickyRice"].includes(t),m=t==="silkTofu"||t==="curd";e.onBeforeCompile=function(h,...v){l.call(this,h,...v),h.fragmentShader=h.fragmentShader.replace("#include <metalnessmap_fragment>",`
       float rT=${ot(r)},oilT=${ot(s)},wrapT=${ot(i)},throughT=${ot(f)};
       vec3 tissueT=${Os(c)};
       ${Ks(t,o)}
       roughnessFactor=clamp(rT,.101,.946);
       #include <metalnessmap_fragment>
    `).replace("#include <opaque_fragment>",`
       {
          // Diffusion is driven by the geometry normal; the much finer
          // cuticle normal controls the reflected film independently.
          vec3 eyeT=normalize(vViewPosition);
          vec3 nT=normalize(nonPerturbedNormal);
          vec3 colT=diffuseColor.rgb;
          vec3 lT=vec3(.741,.573,-.344);
          vec3 lightT=vec3(1.,.961,.893);
          #if NUM_DIR_LIGHTS > 0
             lT=directionalLights[0].direction;
             lightT=directionalLights[0].color*.491;
          #endif
          float facingT=clamp(dot(nT,eyeT),0.,1.);
          float backT=1.-facingT;
          float nDotT=dot(nT,lT);
          float edgeT=backT*backT;
          float grazingT=edgeT*edgeT*backT;
          float litT=clamp((nDotT+wrapT)/(1.+wrapT),0.,1.);
          float satT=clamp(.47-.691*nDotT,.0,1.);
          float transmissionT=throughT*(.157+.363*satT+.316*edgeT);
          vec3 keyT=reflectedLight.directDiffuse;
          vec3 fillT=reflectedLight.indirectDiffuse;
          vec3 bodyT=keyT*1.137+fillT*${u?".743":p?".724":".827"};
          vec3 spreadT=colT*(.352+.683*litT)*lightT;
          bodyT=mix(bodyT,spreadT,transmissionT);
          // Multiple scattering is tinted by the interior, strongest at
          // shallow edges of the curd and in thin cooked root fragments.
          bodyT+=sqrt(max(colT,vec3(0.)))*tissueT*lightT*
             (throughT*(.137+.112*backT+.173*satT)*(.551+.449*litT));
          ${m?`
             bodyT*=vec3(.981,1.006,1.08)*(1.-.114*satT);
             bodyT+=vec3(.023,.019,.013)*satT;
          `:d?`
             bodyT*=vec3(.946,.966,.988)*(1.-.1*edgeT);
             bodyT+=vec3(.071,.063,.054)*edgeT;
          `:g?`
             bodyT*=vec3(.942,.934,.94);
             bodyT+=vec3(.019,.017,.014)*throughT;
          `:""}


          ${t==="stickyRice"&&o===2?`
             // The diffuse return comes predominantly from *within* the
             // pressed heap. Keep most of the rapid changes in the film.
             vec3 broad67=normalize(slope67.xyz);
             float hull67=smoothstep(-.714,.828,dot(broad67,lT));
             float frost67=smoothstep(.136,.853,starch38.g);
             float riceCentre67=germ67*distinct67*(.269+.731*facingT);
             float breadth67=.311+.571*hull67+.236*slope67.w;
             vec3 mist67a=mix(vec3(.789,.361,.058),vec3(.927,.692,.369),slope67.w);
             vec3 soft67=colT*vec3(1.096,1.017,.889);
             vec3 sap67=mix(soft67,mist67a,.317-.241*riceCentre67);
             vec3 cloud67=sap67*(.789+.157*litT+.081*frost67)*breadth67*lightT;
             vec3 centre67=vec3(.219,.213,.204)*riceCentre67*(.41+.611*hull67);
             vec3 edge67=vec3(.079,.061,.036)*edgeT*(.433+.566*glue67);
             bodyT=mix(bodyT*.936,cloud67,.823-.083*riceCentre67);
             bodyT+=centre67+edge67;
             bodyT*=.896+.113*cavity67;
             bodyT*=vec3(1.012,.971,.991);
          `:""}
          // A single window in the same direction as the shadow-casting
          // key. Divide its panes only where the wet film can resolve them.
          vec3 rayT=reflect(-eyeT,normal);
          vec3 upT=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
          vec3 lateralT=normalize(cross(upT,lT));
          vec3 verticalT=cross(lT,lateralT);
          vec2 uvT=vec2(dot(rayT,lateralT),dot(rayT,verticalT));
          float blurT=.017+.973*rT*rT;
          vec2 wallT=smoothstep(vec2(-blurT),vec2(blurT),vec2(.341,.253)-abs(uvT));
          float profileT=wallT.x*wallT.y*smoothstep(.479,.792,dot(rayT,lT));
          float frameT=min(abs(fract((uvT.x+.031)*5.817)-.5)*.1719,abs(uvT.y+.047));
          profileT*=mix(.187+.813*smoothstep(-.007,.012+blurT*.414,frameT),1.,smoothstep(.091,.236,blurT));
          float angleT=clamp(dot(normal,eyeT),.0,1.);
          float waterT=.024+.54*pow(1.-angleT,4.17);
          float clarityT=1./(1.+27.*rT*rT);
          vec3 envT=reflectedLight.indirectSpecular;
          vec3 directT=reflectedLight.directSpecular;
          float compressionT=${p?"1.16":".263"}+.546*oilT;
          vec3 highlightT=directT/(1.+directT/compressionT);
          vec3 coatT2=(highlightT*.583+envT*.537)*(.341+.71*oilT);
          coatT2+=profileT*mix(vec3(.903,.943,1.),lightT,.32)*min(3.76,oilT*clarityT*waterT*64.);
          // Low fill from the opposite window. Its broad reflection is
          // broken up by the smaller-scale water film on individual grains.
          vec3 oppositeT=normalize(lT-2.*lateralT*.81+upT*.293);
          float smearT=pow(max(0.,dot(rayT,oppositeT)),42.+197.*clarityT);
          float upperT=pow(max(0.,dot(rayT,normalize(upT-.377*lateralT))),65.+119.*clarityT);
          coatT2+=vec3(.991,.974,.953)*(smearT+.511*upperT)*(.317+1.81*waterT)*oilT*clarityT*3.17;
          ${g||d||m||p?`
             vec3 panelT=normalize(upT*.633-lT*.214+.786*lateralT);
             vec3 whiteT=normalize(-.84*lateralT+.446*upT+.127*lT);
             vec2 relT=vec2(dot(rayT,normalize(cross(panelT,upT))),dot(rayT,cross(panelT,normalize(cross(panelT,upT)))));
             vec2 rollT=smoothstep(vec2(-blurT),vec2(blurT),vec2(.261,.117)-abs(relT));
             float catchT=rollT.x*rollT.y*smoothstep(.67,.813,dot(rayT,panelT));
             float lipT=pow(max(0.,dot(whiteT,rayT)),137.+61.*clarityT);
             float keyClipT=pow(max(0.,dot(normal,normalize(lT+eyeT))),93.+186.*clarityT);
             float glintT=(catchT*1.19+1.611*lipT+1.073*keyClipT)*(.631+5.764*waterT);
             coatT2+=vec3(.956,.971,1.)*glintT*oilT*clarityT;
          `:""}
          ${t==="stickyRice"&&o===2?`
             float steam67=(.116+.593*cavity67)*(.313+.857*frost67);
             float ridge67=pow(max(0.,dot(rayT,normalize(.911*upT-.237*lateralT-.28*lT))),93.);
             float angled67=smoothstep(.777,.952,dot(rayT,lT));
             float mist67=exp2(-abs(uvT.y-.437*uvT.x+.124)*76.)*angled67;
             coatT2=(coatT2*(.571+.611*starch38.b)+vec3(.947,.977,1.)*(1.189*ridge67+1.539*mist67)*(.336+gel38*.47))*steam67;
          `:""}
          ${(t==="ribeye"||t==="primeBark")&&o===2?`
             vec3 strip49=normalize(lT+.563*upT-.579*lateralT);
             float grease49=pow(max(0.,dot(strip49,rayT)),114.);
             float point49=pow(max(0.,dot(rayT,lT)),277.);
             float ring49=exp2(-abs(uvT.y-.189+.193*uvT.x)*61.)*smoothstep(.866,.949,dot(rayT,lT));
             float glint49=(.71*grease49+.673*point49+1.113*ring49)*(.06+fibre38.g*1.23);
             coatT2+=vec3(.997,.949,.876)*glint49*(.193+waterT*2.741)*oilT*2.74;
             float fleck49=pow(max(0.,dot(rayT,normalize(upT*.513-lateralT*.457+lT*.691))),73.);
             float bead49=smoothstep(.443,.857,fibre38.g)*(.67+.96*juice49);
             coatT2+=vec3(.989,.916,.793)*bead49*.741*fleck49*(.61+.53*oilT);
             coatT2*=.741+.817*fibre38.g;
          `:""}
          outgoingLight=bodyT+coatT2+totalEmissiveRadiance;
          ${t==="puree91"&&o===2?`
             vec3 pearlTint91=vec3(.893,.811,.646);
             float sheen91=pow(max(0.,dot(rayT,lT)),61.);
             float side91=pow(max(0.,dot(rayT,oppositeT)),81.);
             float catch91=(sheen91+.54*side91)*(.231+.961*pearl91)*liquid91;
             outgoingLight=bodyT*vec3(.953,1.022,1.153)*(.991+.141*litT)+coatT2*1.141+pearlTint91*catch91*1.917;
          `:""}
          ${t==="virgin91"&&o===2?`
             outgoingLight=bodyT*vec3(.947,1.143,.853)+coatT2*.961/(1.+coatT2*.793);
             diffuseColor.a=clamp((1.-exp(-depth91*1.13))*.601+.196+.44*length(coatT2)+.161*edgeT,.18,1.);
          `:""}
          ${t==="hull91"&&o===2?"diffuseColor.a=clamp(.267+.161*film91+.216*edgeT+.193*seeds91.a,.22,.73);":""}
          ${t==="whey48"?"outgoingLight=bodyT*.47+coatT2/(1.+coatT2*1.11);diffuseColor.a=clamp(.093+.117*edgeT+.151*min(1.,dot(coatT2,vec3(.277,.386,.237))),.087,.287);":""}
          ${t==="turnipSilk"?"diffuseColor.a=.538+.204*angleT+.151*skin68.b+.161*edgeT;":""}
       }
       #include <opaque_fragment>
    `)}}let ge;function Ws(){if(ge)return ge;const e=384,t=ee(989317),o=new Uint8Array(4*e*e);for(let a=0,r=0;a<e;a++)for(let s=0;s<e;s++,r+=4){const i=s*.084,f=a*.091,c=w(.216*i,.307*f,7.16),l=w(.473*i,2.337*f,3.06),n=w(2.141*i,1.971*f,1.131),p=w(3.91*i,3.87*f,13.1),u=X((n-.233)*2.6);o[r]=255*_(.54+.236*c+.164*l+.161*n+.179*p),o[r+1]=255*_(.45+.52*c+.19*l+.173*p),o[r+2]=255*_(.133+.287*l+.191*n+.497*u+.391*p),o[r+3]=255*_(.33+.43*l+.263*n+.218*c+t(-.111,.121))}return ge=new q(o,e,e),ge.wrapS=ge.wrapT=G,ge.minFilter=B,ge.magFilter=U,ge.generateMipmaps=ge.userData.shared=ge.needsUpdate=!0,ge.anisotropy=4,ge}function Hs(e,t,o){const a=["shari","stickyRice","bomba","riceJelly","starchThread","curedYolk"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile,s=a===0,i=a===4,f=a===5,c=a===0?"vec3(.96,1.,1.071)":f?"vec3(1.163,.813,.613)":"vec3(1.086,.957,.823)";e.map=e.bumpMap=Ws(),e.onBeforeCompile=l=>{r(l),a===1&&(l.vertexShader=`attribute vec4 grain67; varying vec4 starch67; varying vec4 slope67;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 starch67=grain67;

          // Estimate the prevailing surface gradient over several grains.
          // When the spoon is out, the clump has its own local centre.
          vec3 local67=position*1000.;
          float away67=smoothstep(27.,43.,local67.z);
          vec3 bulk67=local67-mix(vec3(0.,20.,0.),vec3(6.,45.,58.),away67);
          bulk67/=mix(vec3(31.,16.5,24.),vec3(15.,12.,16.),away67);
          vec3 lift67=bulk67*(bulk67*bulk67+.164);
          lift67.y+=.106;
          slope67.xyz=normalize(normalMatrix*lift67);
          slope67.w=clamp(.068+.817*dot(bulk67*bulk67,bulk67*bulk67),.0,1.);
       `),l.fragmentShader=`varying vec4 starch67; varying vec4 slope67;
`+l.fragmentShader),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
       vec4 starch38=texture2D(map,vMapUv);
       float gel38=smoothstep(.217,.871,starch38.b);
       float pith38=smoothstep(-.07,1.181,starch38.g);
       `+(f?`
       diffuseColor.rgb*=.549+.413*starch38.r+.212*starch38.b+.398*starch38.g;
       `:`
       diffuseColor.rgb*=.841+.106*starch38.r+.131*starch38.g+.071*starch38.a;
       `)).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=`+(f?".327+.157*starch38.a-.229*gel38":i?".091+.026*gel38":".123+.079*starch38.a-.037*gel38")+`;
       `).replace("#include <opaque_fragment>",`
          float forward38=pow(max(0.,dot(wn,normalize(vec3(.51,-.8,.234)))),2.);
          float scattering38=.67+.35*dot(wn,normalize(vec3(-.41,.6,.18)));
          float fres38=pow(1.-clamp(dot(eye,normal),0.,1.),2.041);
          float inner38=.113*scattering38+(.113+.102*fres38)*(.246+pith38)+.247*forward38;
          vec3 dye38=diffuseColor.rgb*${c};
          outgoingLight=outgoingLight*(.883+.081*pith38)+dye38*inner38;
         #ifdef ISLE_DINING
          float wet38=dot(spec,vec3(.256,.638,.106))*(.229+.224*gel38+.247*starch38.a+.223*fres38);
         #else
          float card38=pow(max(0.,dot(rv,normalize(vec3(-.673,.826,.44)))),83.);
          float tall38=exp2(-abs(rv.z-.682-rv.x*.194)*73.)*smoothstep(.321,.761,rv.y);
          float lamp38=pow(max(0.,dot(rv,normalize(vec3(.48,.691,.341)))),142.);
          float ceil38=exp2(-abs(rv.x+.22-rv.y*.131)*86.)*smoothstep(.514,.871,rv.y);
          float wet38=(card38+.557*tall38+lamp38+.393*ceil38)*(.339+.337*gel38+.216*starch38.a+.277*fres38);
         #endif
          outgoingLight+=vec3(1.,.954,.847)*wet38*`+[2.167,1.236,.839,.711,1.971,.451][a]+`;
          `+(s?`
          // A cool clear band remains on the swollen shoulders of vinegar
          // rice. White starchy cores scatter across the contact shadow.
          float shoulder38=pow(max(0.,dot(eye,normal)),2.3);
          vec3 pearl38=vec3(.733,.749,.827)*(.413+.337*scattering38+.133*gel38);
          outgoingLight=outgoingLight*mix(vec3(.722,.763,.854),vec3(.951),shoulder38)*.815;
          outgoingLight+=pearl38*(.141+.214*fres38+.119*(1.-shoulder38));
          outgoingLight+=(.102*shoulder38+.016*pith38)*diffuseColor.rgb;
          outgoingLight*=1.-.087*smoothstep(.21,.85,wn.y);
         #ifdef ISLE_DINING
          outgoingLight+=spec*(.088+.152*gel38)*(.69+.31*fres38);
         #else
          float long38=exp2(-abs(rv.z+.661-.187*rv.x)*63.)*smoothstep(.194,.587,rv.y);
          outgoingLight+=vec3(1.,.972,.947)*(.277*long38+.327*pane)*(.51+gel38);
         #endif
          `:"")+`
          `+(i?"diffuseColor.a=clamp(.247+.213*pith38+.416*fres38+1.14*wet38,.23,.943);":"")+`
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"38F_amylose_"+t}function Ys(e,t,o){const a=["quinoaHeart","quinoaGerm","kabocha","pepita","babySpinach","walnut","crystalCup","crystalRim","clarityLid"].indexOf(t);if(a<0)return;const r=a>=6;r&&(e.envMapIntensity=.472,e.forceSinglePass=!0,e.side=bo);const s=a===0||a===1;e.onBeforeCompile=i=>{const f=`
       vec3 look89=normalize(vViewPosition);
       vec3 N89=normalize((vec4(normal,0.)*viewMatrix).xyz);
       vec3 sky89=normalize((vec4(reflect(-look89,normal),0.)*viewMatrix).xyz);
       float roll89=pow(clamp(1.-abs(dot(look89,normal)),0.,1.),2.143);
       float window89=exp2(-abs(sky89.x+.538+.143*sky89.z)*136.)*smoothstep(-.1,.36,sky89.y);
       float desk89=pow(max(dot(sky89,normalize(vec3(.514,.411,.593))),0.),123.);
       float strip89=exp2(-abs(sky89.y-.726)*101.)*smoothstep(.393,.84,sky89.z+.386);
       float spark89=pow(max(dot(sky89,normalize(vec3(-.717,.861,.194))),0.),226.);
       float film89=window89*1.461+desk89*1.188+strip89*.928+spark89*1.893;
       float bevel89=pow(max(0.,dot(N89,normalize(vec3(.863,-.884,.318)))),2.);
       float crest89=smoothstep(-.193,.813,N89.y+N89.x*.378);
       float halo89=pow(max(dot(sky89,normalize(vec3(-.867,.49,-.418))),0.),64.);
    `;let c;r?c=`
       // A thin, low-iron wall. The side panes, mullions and warm
       // counter reflection get stronger at the Brewster angle.
       vec2 face89=abs(vec2(sky89.x+.57-.183*sky89.z,sky89.y-.258));
       float pane89=(1.-smoothstep(.109,.133,face89.x))*(1.-smoothstep(.457,.524,face89.y));
       pane89*=.113+.887*smoothstep(.008,.018,abs(face89.x-.069));
       pane89*=.191+.809*smoothstep(.008,.021,abs(face89.y-.214));
       float white89=exp2(-abs(sky89.x-.778+.228*sky89.z)*37.);
       float top89=exp2(-abs(sky89.x-.148+.133*sky89.y)*99.)*smoothstep(.307,.791,sky89.y);
       float thumb89=exp2(-abs(sky89.y+.061-.181*sky89.z)*151.);
       float radiance89=pane89*.497+white89*.638+film89+1.93*top89+thumb89*.38+halo89;
       outgoingLight=mix(vec3(.162,.201,.184),vec3(.317,.338,.354),.514+.486*sky89.y);
       outgoingLight+=vec3(1.,.961,.914)*radiance89*1.63+outgoingLight*.23;
       diffuseColor.a=clamp(`+[.033,.188,.062][a-6]+`+.491*roll89+.796*radiance89,.033,.921);
    `:s?c=`
       float pearl89=.127+.271*bevel89+.114*roll89+.116*(1.-crest89);
       outgoingLight=outgoingLight*.798+diffuseColor.rgb*vec3(1.163,1.021,.939)*pearl89;
       outgoingLight+=vec3(1.,.914,.828)*((film89+.416*halo89)*`+(a===1?".57":".951")+`+.092*roll89);
       outgoingLight+=vec3(.039,.021,.009)*crest89;
    `:c=`
       float cup89=film89+halo89*.497;
       outgoingLight+=diffuseColor.rgb*(.121+.152*bevel89+.149*roll89);
       outgoingLight+=vec3(1.,.947,.849)*cup89*`+[.673,.194,.437,.11][a-2]+`;
    `,i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",f+c+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"QY_89_"+a+"_"+o}let Zt;function Xs(){if(Zt)return Zt;const e=768,t=e*e,o=ee(5216),a=new Float32Array(t),r=new Float32Array(t),s=new Float32Array(t),i=new Uint8Array(t*4),f=(n,p,u,g,d,m)=>{const h=j(0,Math.floor(n-u)),v=nt(e-1,n+u),b=j(0,Math.floor(p-g)),x=nt(e-1,p+g);for(let y=b;y<=x;y++)for(let C=h;C<=v;C++){const M=((C-n)/u)**2+((y-p)/g)**2;M<1&&(d[y*e+C]=j(d[y*e+C],m*(1-M)**.676))}};function c(n,p,u,g,d,m){let h=0,v=u,b=o(0,3);const x=d/(m>1?6:4);let y=.11*d;for(let C=0;C<d;C++){const M=C/d;if(n<0||n>=e||p>e)break;const k=g*(1-.653*M);f(n,p,k+.68,k+.73,a,1.041-.131*(3-m)),m>=1&&f(n,p,.53*k+.37,.63*k+.441,r,.841+.151*m),m>0&&C>y&&(c(n,p,v+(y%2>1?-1:1)*o(.373,1.061),g*.462,d*o(.311,.561),m-1),y+=x*o(.61,1.474)),h=.87*h+o(-.113,.113)*(.43+.41/(m+1)),v=v*.887+u*.113+h*.147+.013*A(.261*C+b),n+=A(v),p+=N(v)}}for(let n=-6;n<=6;n++)c(.5*e+n*7.31,-17,n*.21+o(-.067,.063),o(1.17,3.17),e*o(.81,1.214),3);for(let n=0;n<1241;n++){const p=.41+3.871*o()**3;f(o(0,e),o(0,e),p,o(.86,1.27)*p,s,o(.417,1))}for(let n=0,p=0;n<e;n++)for(let u=0;u<e;u++,p++){const g=u*.087,d=n*.101,m=w(.164*g,.161*d,71.716),h=w(.554*g,.341*d,2.281),v=w(.951*g,1.076*d,14.631),b=w(2.311*g,1.117*d,8.474),x=A(3.41*g+1.241*d+.83*v+1.71*h+1.11*m);i[p*4]=255*_(.411+.133*m+.113*h+.086*v+.104*b+.108*x+.317*a[p]+.463*s[p]),i[p*4+1]=255*_(.411+.371*m+.23*h+.226*v+.113*b),i[p*4+2]=255*_(.491*a[p]+.467*r[p]),i[p*4+3]=255*_(.141+.131*v+.133*h+s[p])}const l=Zt=new q(i,e,e);return l.wrapS=l.wrapT=$e,l.magFilter=U,l.minFilter=B,l.anisotropy=4,l.generateMipmaps=l.needsUpdate=l.userData.shared=!0,l}function Js(e,t,o){if(t!=="lotusLeaf"||o<2)return;e.map=e.bumpMap=Xs();const a=e.onBeforeCompile;e.onBeforeCompile=r=>{a(r),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
       vec4 wax38=texture2D(map,vMapUv);
       vec3 vein38=mix(diffuseColor.rgb,vec3(.316,.171,.041),.716*wax38.b);
       diffuseColor.rgb=vein38*(.416+.727*wax38.g+.561*wax38.r);
    `).replace("#include <roughnessmap_fragment>",`
       float roughnessFactor=.146+.137*wax38.g+.027*wax38.r-.081*wax38.a;
    `).replace("#include <opaque_fragment>",`
       float eye38=pow(max(0.,dot(rv,normalize(vec3(.891,.614,.413)))),103.);
       float sill38=exp2(-abs(rv.z-.611+.113*rv.y)*54.)*smoothstep(.316,.812,rv.y);
       float blade38=exp2(-abs(rv.x+.631+.314*rv.z)*77.)*smoothstep(.137,.661,rv.y);
       outgoingLight+=vec3(1.,.971,.837)*(eye38+.493*sill38+.633*blade38)*(.276+.846*wax38.a);
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38F_lotus_leaf"}let de;function Zs(){if(de)return de;const e=768,t=ee(31518),o=new Float32Array(e*e),a=o.slice(),r=o.slice(),s=o.slice();for(let f=0;f<9853;f++){const c=t(0,e),l=t(0,e),n=1.341+14.377*t()**3,p=n*t(.311,1.227),u=t(0,Ve),g=A(u),d=N(u),m=t(.7,1.133)*xe(n)*.207,h=t(-.162,.321),v=j(n,p)*1.39,b=t(),x=Math.floor(t(3,8));for(let y=Math.floor(c-v);y<c+v;y++)for(let C=Math.floor(l-v);C<l+v;C++){const M=((y-c)*d+(C-l)*g)/n,k=((C-l)*d-(y-c)*g)/p,S=xe(M*M+k*k)+.171*N(x*Math.atan2(M,k)+u);if(S>=1.49)continue;const T=(y+e)%e+e*((C+e)%e),L=X((1.4-S)*1.81),P=j(0,1-S*S)**.641*m;P>o[T]&&(o[T]=P,s[T]=b,a[T]=h),r[T]=j(r[T],L)}}const i=new Uint8Array(e*e*4);for(let f=0,c=0;f<e;f++)for(let l=0;l<e;l++,c++){const n=l/21,p=f/21,u=w(n*.712,p*.726,3.71),g=w(n*3.34,p*3.73,11.71),d=w(n*7.34,p*7.13,5.71),m=o[c];i[4*c]=255*_(.27+.653*m+.119*u+.186*g+.198*d+.086*t(-1,1)),i[4*c+1]=255*_(.418+a[c]+.326*u+.186*d+.152*g),i[4*c+2]=255*_(.744-.43*r[c]+.882*m+.177*u+.123*d),i[4*c+3]=255*_(s[c]*.773+.373*g)}return de=new q(i,e,e),de.wrapS=de.wrapT=G,de.magFilter=U,de.minFilter=B,de.anisotropy=4,de.generateMipmaps=de.needsUpdate=de.userData.shared=!0,de}function Qs(e,t,o){t==="breadFry"&&(e.envMapIntensity=1.186,!(o<2)&&(e.map=e.bumpMap=Zs(),e.bumpScale=538e-6,e.customProgramCacheKey=()=>"38f_panade",e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","vec4 crumb=texture2D(map,vMapUv);").replace("#include <color_fragment>",`
         #include <color_fragment>
         float cap38=smoothstep(.18,.94,crumb.g);
         vec3 smoked38=mix(vec3(1.14,1.27,1.92),vec3(.734,.497,.299),cap38);
         diffuseColor.rgb*=smoked38*(.466+.726*crumb.b+.298*crumb.r);
     `).replace("#include <roughnessmap_fragment>","float roughnessFactor=.363+.241*(1.-crumb.a)-.108*crumb.r;").replace("#include <opaque_fragment>",`
          vec3 eye38=normalize(vViewPosition);
          vec3 sky38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
          float foil38=exp2(-abs(sky38.y-.81)*29.)*smoothstep(.17,.79,sky38.x);
          float lamp38=pow(max(dot(sky38,normalize(vec3(-.87,.654,-.361))),0.),57.);
          float halo38=1.-clamp(abs(dot(eye38,normal)),0.,1.);
          outgoingLight+=vec3(1.,.892,.695)*(.37*foil38+.51*lamp38)*(.11+crumb.a)*(.373+.577*halo38);
          outgoingLight+=diffuseColor.rgb*(.051+.073*halo38);
          #include <opaque_fragment>
     `)}))}const Qt=new Map;function Zo(e,t){const o=e,a=ee(t),r=Array.from({length:o*o},()=>[a(.03,.97),a(.03,.97)]);return(s,i)=>{const f=s*o,c=i*o,l=Math.floor(f),n=Math.floor(c);let p=1e6,u=1e6;for(let g=n-1;g<=n+1;g++)for(let d=l-1;d<=l+1;d++){const m=r[(g+o*9)%o*o+(d+o*9)%o],h=(m[0]+d-f)**2+(m[1]+g-c)**2;h<p?(u=p,p=h):h<u&&(u=h)}return xe(u)-xe(p)}}function ei(e){if(Qt.has(e))return Qt.get(e);const t=e==="tuber",o=e==="formaggio",a=t?768:512,r=t?768:512,s=new Uint8Array(a*r*4),i=Zo(16,891),f=Zo(39,3281);for(let l=0,n=0;l<r;l++)for(let p=0;p<a;p++,n+=4){const u=p/a,g=l/r,d=u*43,m=g*43,h=w(d*4.812,m*5.237,11.378),v=w(d*2.633,m*2.917,6.684),b=w(d*.971,m*.779,13.51),x=w(d*.211,m*.219,4.69);if(t){const y=u+.026*x+.0097*b+.0024*v,C=g+.012*w(d*.291,m*.313,9.511)+.016*N(u*37)+.004*b+.0011*h,M=X((.139+.052*x+.021*h-i(y,C))/.09),k=X((.112+.034*b-f(y,C))/.104),S=_(.831*M+.644*k*X((x+.283)*2.98));s[n]=255*_(.374+.263*S+.089*v+.114*h),s[n+1]=255*_(.311+.516*x+.139*v+.173*b),s[n+2]=255*S,s[n+3]=255*_(.411+.183*v+.218*b+.187*h)}else{const y=w(d*.462,5.229*m+1.679*x,3.697),C=w(d*.119,1.889*m+1.91*x,7.93),M=X((.637*h+.489*v+.297*b-.528)*6.742),k=X((.827*b+.419*v+.229*x+.214*h-.881)*11.148),S=.112*h+.224*v+.107*x+.142*b,T=.253*y+.212*C+.078*b;s[n]=255*_(.431+T*(o?.944:.263)+S*(o?.633:.481)+M*.204+k*.193),s[n+1]=255*_(.413+.229*v+.116*x+.108*b+.173*h+T),s[n+2]=255*k,s[n+3]=255*_(M+.211+.116*v+.131*h)}}const c=new q(s,a,r);return c.generateMipmaps=!0,c.minFilter=B,c.magFilter=U,c.wrapS=c.wrapT=G,c.anisotropy=4,c.userData.shared=!0,c.needsUpdate=!0,Qt.set(e,c),c}function ti(e,t,o){if(!["pappardelle","formaggio","tuber","panna"].includes(t))return;const a=t==="tuber",r=t==="formaggio",s=t==="panna",i=o>1&&!s;i&&(e.map=e.bumpMap=ei(t),e.bumpScale=r?424e-6:a?152e-6:104e-6),e.envMapIntensity=r?.842:1.47,e.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",i?"vec4 pasta38=texture2D(map,vMapUv);":"vec4 pasta38=vec4(.454,.391,.0,.26);").replace("#include <color_fragment>",`
     #include <color_fragment>
     float spice38=pasta38.b;
     float flake38=pasta38.a;
     `+(a?`
       float print38=smoothstep(.017,.098,diffuseColor.r);
       diffuseColor.rgb*=.523+.681*pasta38.g+.433*flake38;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.932,.611,.308),print38*spice38);
     `:r?`
       diffuseColor.rgb*=.691+.556*pasta38.g+.293*flake38;
       diffuseColor.rgb+=.147*pow(flake38,3.);
     `:`
       diffuseColor.rgb*=.838+.285*pasta38.g+.131*flake38;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.093,.047,.009),spice38);
     `)).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=`+(r?".351+.279*pasta38.g":a?".284+.231*pasta38.g":".119+.093*pasta38.g+.052*flake38")+`;
    `).replace("#include <opaque_fragment>",`
       vec3 f38=normalize(vViewPosition);
       vec3 spec38=normalize((vec4(reflect(-f38,normal),0.)*viewMatrix).xyz);
       float r38=1.-clamp(abs(dot(normal,f38)),0.,1.);
       float edge38=exp2(-58.*abs(spec38.x-.512))*smoothstep(-.617,.611,spec38.y);
       float pane38=exp2(-91.*abs(spec38.y-.661))*smoothstep(-.43,.712,-spec38.x);
       float sun38=pow(max(dot(spec38,normalize(vec3(.627,.543,-.611))),0.),78.);
       float west38=pow(max(dot(spec38,normalize(vec3(-.591,.839,.416))),0.),63.);
       float east38=pow(max(dot(spec38,normalize(vec3(-.461,.61,-.661))),0.),91.);
       float glint38=(.73*edge38+.831*pane38+1.11*sun38+1.729*west38+1.307*east38)*(1.289-pasta38.a*.713);
       outgoingLight+=vec3(1.,.926,.791)*glint38*`+(r?".13":a?".514":"1.417")+`*(.391+.823*r38);
       outgoingLight+=diffuseColor.rgb*vec3(.197,.147,.073)*(.711+1.514*r38*r38);
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38_pasta_"+t+o}const{min:oi,max:ai,sin:ri,exp:si}=Math,Fe=e=>ai(0,oi(1,e)),Te=e=>Fe(e)**2*(3-2*Fe(e)),We=e=>si(-e*e);let Qo,ea;function ta(e,t,o,a=!1){const r=new Uint8Array(e*t*4);for(let i=0,f=0;i<t;i++)for(let c=0;c<e;c++,f+=4)o(c/e,i/t,r,f);const s=new q(r,e,t);return s.generateMipmaps=s.needsUpdate=s.userData.shared=!0,s.minFilter=B,s.magFilter=U,s.anisotropy=4,a&&(s.wrapS=s.wrapT=$e),s}function ii(e,t,o,a){const r=(e-.5)*148,s=t*91,i=w(.099*r,.096*s,71.171),f=w(.283*r,.263*s,58.571),c=w(r*1.134,s*.951,61.973),l=w(3.51*r,3.713*s,12.37),n=w(r*6.36,5.31*s,21.617),p=s*.731-r*.639+.006*r*r+.0093*r*(s-31.361)+1.46*i+.798*f+.297*c,u=.771*r+.713*s,g=w(p*.431,u*.109,13.473),d=w(p*.941+.71*g,u*.397-.213*g,61.481),m=w(p*3.61+1.137*g,u*.446,53.166),h=w(p*6.873+.819*g,u*1.91,33.376),v=(r-9.37)/34.67,b=(s-31.7-4.37*v)/27.63,x=Te((1.22-v*v-b*b)*3.43),y=.341*r+.713*s+1.36*ri(.096*r)+.757*i+.293*f+.153*c,C=w(y*1.27,(.717*r-.613*s)*.197,9.716),M=d*x+C*(1-x),k=We((M-.136*g+.136*c)*5.13)*Te((.733*f+.737*g+.41)*1.601),S=We((M+.31-.217*m)*4.16)*Te((c+.947*i+.571)*1.341),T=We((m+.11*h)*5.14)*Te((d-.114+.634*f)*2.041),L=Te((l+.43*c+.36*h+.23*f-.676)*2.241),P=We((M-.171+.073*c)*5.79)*Te((f+.519)*1.13);o[a]=255*Fe(.531+.097*M+.142*m+.071*h+.041*n+.073*c+.043*l+.082*g-.233*k+.211*L+.208*S-.157*T),o[a+1]=255*Fe(.317+.134*d+.261*c+.527*P+.176*h+.859*L-.217*k),o[a+2]=255*Fe(.524+.139*M+.093*m+.113*g+.103*c-.411*k+.284*S-.173*T),o[a+3]=255*Fe(.391+.167*d+.166*l+.14*c+.197*i+.271*k-.361*L)}function ni(e,t,o,a){const r=e*22.73,s=t*22.73,i=w(r*.914,s*.887,41.613),f=w(r*1.417,s*1.341,31.31),c=w(r*3.941,s*2.764,41.711),l=w(r*7.041,s*8.167,3.043),n=w(r*11.711,s*11.776,15.831),p=i+.361*f+.281*c,u=We((p-.127)*6.174)*Te((f+.451)*2.398),g=Te((p+.461)*1.73),d=Te((.573*f-.343*n+.311*c-.376*i+.166)*1.833),m=We((p+.261)*5.411)*Te((c+.347)*2.381);o[a]=255*Fe(.379+.31*g+.116*f+.157*c+.126*l+.094*n-.243*u+.183*m),o[a+1]=255*Fe(.116+.634*d+.183*c+.127*m+.163*l),o[a+2]=255*Fe(.51+.176*f+.198*c+.269*i+.097*l-.376*u-.213*m),o[a+3]=255*Fe(.517+.216*f-.479*d+.224*c+.116*n+.228*u)}function li(e,t,o){const a=t==="ribeye";if(!(a||t==="primeBark")||!o)return;const s=o===2;s&&(e.map=e.bumpMap=a?Qo??(Qo=ta(1344,832,ii)):ea??(ea=ta(512,512,ni,!0)),e.bumpScale=a?159e-6:298e-6),e.onBeforeCompile=i=>{i.vertexShader=`attribute vec4 section49; varying vec4 muscle49;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
muscle49=section49;`),i.fragmentShader=`varying vec4 muscle49;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",s?"vec4 fibre38=texture2D(map,vMapUv);":"vec4 fibre38=vec4(.54,.347,.49,.453);").replace("#include <color_fragment>",`
       #include <color_fragment>
       float seam49=clamp(muscle49.x,0.,1.);
       float doneness49=clamp(muscle49.y,0.,1.);
       float juice49=clamp(muscle49.w,0.,1.);
       `+(a?`
       float strand49=fibre38.z-.527;
       float red49=1.-seam49;
       float lighter49=clamp((fibre38.b-.612)*2.371,0.,1.)*red49;
       diffuseColor.rgb*=1.+strand49*mix(.949,.473,seam49)+.121*(fibre38.x-.527);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.761,.407,.343),lighter49*.224);
       diffuseColor.rgb*=1.-.114*smoothstep(.514,.936,fibre38.a)*red49;
       `:`
       float glaze49=smoothstep(.234,.913,fibre38.g);
       diffuseColor.rgb*=.537+1.112*fibre38.b-.158*fibre38.a;
       diffuseColor.rgb+=vec3(.029,.007,.002)*glaze49*muscle49.z;
       `))},e.customProgramCacheKey=()=>"49/rib/"+t+o}const{min:ci,max:St,cos:uo,sin:je,abs:st,sqrt:fi,PI:ui}=Math,He=e=>ci(1,St(0,e));function at(e){const t=He(e);return t*t*(3-2*t)}const _a=[.024,.217,.396,.584,.747,.906],Fa=[.0132,.0101,.0086,.0131,.0068,.0063];function La(e,t){const o=e-.376+.23*t,a=fi(o*o+.027)-.399,r=.0143*je(2.23*t-2.782*e)+.0037*je(4.32*e+3.675*t);return _a.map((s,i)=>{const f=s+r+t*(.109-.0077*i)+(.109-.006*i)*e-a*(.159-.011*i)+.021*(i-1.84)*e+.009*je(3.315*e+2.783*t+i*4.011),c=Fa[i]*(.853+.261*je(3.41*t+1.77*e+i*2.53)+.277*t*e+.141*e*e+.141*je(i*3.43+e*5.53-t*3.14)),l=at((.65+.41*je(i*2.1)-st(e*.558-t*.291-.32*uo(i*2.35)))*3.36);return[f,c,l]})}function Pa(e,t,o,a){let r=0,s=0;for(let i=0;i<a.length;i++){const[f,c,l]=a[i],n=e-f;if(st(n)>.075)continue;const p=st(n)/c,u=at((1.185-p)*1.25)+.171*at((2.29-p)*.794);if(r=St(r,u),s=St(s,at((1.54-p)*.87)),l>0){const g=st(n+.026*t-.018*o-.0286+.0041*i);r=St(r,.428*l*(1-at((g-.0014)*162)))}}return[He(r),s]}function vn(e,t,o){return Pa(e,t,o,La(t,o))}const Xe=1024,Pt=768;let K,Qe=!1;const oa=(e,t)=>Math.sign(e)*st(e)**t;function po(e=Xe,t=Pt){const o=new Uint8Array(e*t*4);for(let a=0,r=0;a<t;a++){const s=(a/t-.25)*2*ui,i=oa(uo(s),.522),f=oa(je(s),.463),c=La(i,f),l=uo(s),n=je(s);for(let p=0;p<e;p++,r+=4){const u=p/e,g=w(u*183,l*91,n*116),d=w(u*57,l*23,n*25),m=w(u*8.6,l*3.1,n*3.1),h=u+.035*f+.052*i,v=w(93*h+m*1.317+d*.44,i*7.36,f*8.16),[b,x]=Pa(u+g*.00117+d*.00233,i,f,c);o[r]=255*He(.501+.178*x+.151*g+.19*d+.154*m+.087*v),o[r+1]=255*He(b*(.823+.183*d+.113*v+.071*g)+.037*g+.063*v),o[r+2]=255*He(.483+.181*m+.078*d+.093*v+.05*g+.094*f-.047*i+.086*u),o[r+3]=255*He(.492+.184*g+.271*d+.171*v+.175*m)}}return o}const pi=`
 float septum(vec3 p,float j,float wall,float width,float roll,float fold){
    float z=p.y,h=p.z;
    float center=wall+roll+h*(.109-.0077*j)+(.109-.006*j)*z-fold*(.159-.011*j)
       +.021*(j-1.84)*z+.009*sin(3.315*z+2.783*h+j*4.011);
    float w=width*(.853+.261*sin(3.41*h+1.77*z+j*2.53)+.277*h*z+.141*z*z+.141*sin(j*3.43+z*5.53-h*3.14));
    float d=abs(p.x-center)/w;
    return 1.-smoothstep(.39,1.38,d)+.141*(1.-smoothstep(.98,2.23,d));
 }
 float salmonCore(vec3 p){
    float z=p.y,h=p.z,a=z-.376+.23*h;
    float fold=sqrt(a*a+.027)-.399;
    float roll=.0143*sin(2.23*h-2.782*z)+.0037*sin(4.32*z+3.675*h);
    float f=0.;
    ${_a.map((e,t)=>"f=max(f,septum(p,"+t+".0,"+e+","+Fa[t]+",roll,fold));").join(`
    `)}
    return clamp(f,.0,1.);
 }
`;function bn(){return K||Qe?!1:(Qe=!0,!0)}function xn(){Qe&&(Qe=!1,K&&mo(po()))}function mo(e,t=Xe,o=Pt){return t===Xe&&(Qe=!1),K?(K.image.width!==Xe&&(K.dispose(),K.image={data:e,width:t,height:o},K.needsUpdate=!0),K):(K=new q(e,t,o),K.wrapS=Na,K.wrapT=G,K.minFilter=B,K.magFilter=U,K.generateMipmaps=!0,K.anisotropy=1,K.needsUpdate=!0,K.userData.shared=!0,K)}function mi(){return K||(Qe?mo(po(Xe/8,Pt/8),Xe/8,Pt/8):mo(po()))}function gi(e,t,o){if(!["belly","sashiCut","daikon","shoyu","kiln","celadon37","shiso37"].includes(t))return;const a=t==="belly"||t==="sashiCut",r=t==="belly"&&o===2,s=t==="shoyu",i=t==="shiso37",f=t==="daikon",c=r?.226:s?.247:f?.085:i?.056:.133;e.envMapIntensity=f||i?.557:a?.851:s?.977:1.092,r&&(e.map=e.bumpMap=mi(),e.bumpScale=43e-6),e.onBeforeCompile=l=>{if(a){const n=`varying float soy;
`+(r?`varying vec4 salmonMuscle;
`:"");l.vertexShader=n+`attribute float marinade;
`+(r?`attribute vec4 myotome;
`:"")+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
soy=marinade;`+(r?"salmonMuscle=myotome;":"")),l.fragmentShader=n+(r?pi:"")+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",r?`
          vec4 fibre=texture2D(map,vMapUv);
          float inside=salmonMuscle.w;
          float fat=smoothstep(.033,.963,fibre.g);
          if(inside>.5)fat=salmonCore(salmonMuscle.xyz);
          float fleshTone=clamp(fibre.b+.128*(fibre.a-.499)+.023*inside,.0,1.);
          vec3 flesh=mix(vec3(.634,.057,.026),vec3(1.,.283,.139),fleshTone);
          float softBand=.612+.264*fibre.a-.091*inside;
          vec3 silk=mix(vec3(.912,.541,.343),vec3(1.,.895,.763),fat);
          flesh=mix(flesh,silk,fat*softBand);
          diffuseColor.rgb=flesh*diffuseColor.r;
          float water=smoothstep(.32,.736,fibre.a)*(1.-.872*fat);
       `:`
          #include <map_fragment>
          float inside=0.,fat=0.,water=.56;
       `),l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`
           #include <color_fragment>
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.407,.274,.15)+vec3(.026,.005,.002),soy);
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=mix(.341+.067*inside+.123*fat-.154*water,.168,soy);
        `)}l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sushiV=normalize(vViewPosition);
      vec3 sushiRay=(vec4(reflect(-sushiV,normal),0.)*viewMatrix).xyz;
      float sushiRim=pow(max(0.,1.-abs(dot(sushiV,normal))),2.37);
      float sushiGloss=${c.toFixed(3)}*(.4+1.3*sushiRim);
      ${a?`
        sushiGloss*=(.397+2.218*water+.731*soy)*(1.-.731*fat);
        outgoingLight+=diffuseColor.rgb*vec3(.263,.193,.089)*(.279+.937*sushiRim)*(1.-.452*soy);
      `:""}
      ${f?"outgoingLight+=diffuseColor.rgb*vec3(.172,.208,.174)*(.677+.287*sushiRim);diffuseColor.a=clamp(.369+.297*sushiRim,.31,.782);":""}
      ${i?"outgoingLight+=diffuseColor.rgb*vec3(.23,.361,.194)*sushiRim;":""}
      #ifdef ISLE_DINING
        outgoingLight+=buffetFilm(sushiRay,roughnessFactor)*sushiGloss;
        ${r?`
          float gliding=smoothstep(.692,.976,dot(sushiRay,vec3(-.118,.94,.32)));
          outgoingLight+=vec3(1.,.953,.846)*gliding*(.029+.258*water*water)*(1.-fat);
        `:""}
      #endif
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_sashimi_7_"+t+o}const{min:di,max:hi}=Math;let oe;const zt=1024,Tt=1024,yn=()=>!oe;function vi(){const e=new Uint8Array(zt*Tt*4),t=o=>hi(0,di(o,1));for(let o=0,a=0;o<Tt;o++)for(let r=0;r<zt;r++,a+=4){const s=81*r/zt,i=71*o/Tt,f=w(s*.164,i*.132,12.162),c=w(s*.381,i*.427,6.74),l=w(s*1.384,i*1.852,16.87),n=w(s*3.481,i*3.421,4.22),p=w(s*7.71,i*7.821,17.2),u=.183*f+.362*c+.147*l+.169*n+.101*p,g=t((n-.498)*2.367);e[a]=255*t(.511+.147*c+.193*l+.13*n+.167*p-.317*g),e[a+1]=255*t(.134+u*1.55),e[a+2]=255*t(.5+.223*n+.179*p+.149*l+.136*f+.179*c),e[a+3]=255*t(.246+.116*p+.334*g+.349*l+.094*n)}return e}function bi(e){return oe||(oe=new q(e||vi(),zt,Tt),oe.wrapS=oe.wrapT=$e,oe.magFilter=U,oe.minFilter=B,oe.anisotropy=4,oe.generateMipmaps=!0,oe.needsUpdate=!0,oe.userData.shared=!0,oe)}const Da=e=>e==="masa"||e==="guac"||e==="cochinita";function xi(e,t,o){if(!Da(t))return;const a=t==="masa",r=t==="guac";o===2&&(e.map=e.bumpMap=bi(),e.bumpScale=a?176e-6:r?69e-6:103e-6),e.envMapIntensity=a?.71:r?.817:.942,e.onBeforeCompile=s=>{const i=r&&o===2;i&&(s.vertexShader=`attribute float pressed59; varying float spoon59;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spoon59=pressed59;`),s.fragmentShader=`varying float spoon59;
`+s.fragmentShader),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",o===2?"vec4 mill38=texture2D(map,vMapUv);":"vec4 mill38=vec4(.52,.12,.53,.31);").replace("#include <color_fragment>",`
          #include <color_fragment>
          float crumb38=mill38.b;
          float dots38=mill38.a;
          float moisten38=${i?"spoon59":"0."};
          ${a?`
            float burn38=smoothstep(.578,.977,mill38.g+.201*dots38);
            diffuseColor.rgb*=1.135-.229*dots38-.064*crumb38;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.106,.035,.012),burn38*burn38*.873);
          `:r?`
            diffuseColor.rgb*=1.034+.077*crumb38-.166*dots38;
          `:`
            diffuseColor.rgb*=.964+.213*crumb38-.128*dots38;
          `}`).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=${a?".602":r?".408":".365"}+.119*dots38+.042*crumb38-.151*moisten38;
       `).replace("#include <opaque_fragment>",`
          vec3 eye38=normalize(vViewPosition);
          vec3 vr38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
          float rim38=1.-clamp(abs(dot(eye38,normal)),0.,1.);
          outgoingLight+=diffuseColor.rgb*(.063+.097*rim38)*vec3(1.,.944,.81);
          #ifdef ISLE_DINING
             vec3 catch38=buffetFilm(vr38,roughnessFactor);
          #else
             vec3 catch38=vec3(1.,.966,.932)*.36*pow(max(0.,dot(vr38,normalize(vec3(.764,.467,-.59)))),29.);
          #endif
          outgoingLight+=catch38*${a?".013":r?"(.049+.148*moisten38)":".092"}*(1.12-.42*dots38);
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"isle38_maize_"+t+o}let eo;function yi(){if(eo)return eo;const e=1024,t=new Uint8Array(e*e*4),o=new Float32Array(e*e),a=ee(182643);for(let s=0;s<1737;s++){const i=a(0,1024),f=a(0,1024),c=1.361+24.381*a()**6,l=c*a(.466,1.491),n=a(.193,.974);for(let p=Math.floor(i-c);p<=i+c;p++)for(let u=Math.floor(f-l);u<=f+l;u++){const g=(p&1023)+(u&1023)*e,d=((p-i)/c)**2+((u-f)/l)**2;o[g]=j(o[g],n*xe(j(0,1-d)))}}for(let s=0,i=0;s<e;s++)for(let f=0;f<e;f++,i+=4){const c=f*81/e,l=s*81/e,n=w(c*8.311,l*8.453,17.61),p=w(c*4.776,l*4.21,2.186),u=w(c*1.478,l*1.731,11.92),g=w(c*.611,l*.518,4.762),d=w(c*.207,l*.212,13.917),m=o[i>>2],h=.35*u+.211*n+.278*p;t[i]=255*_(.422+.542*m+.238*h+.091*n+.136*g+.142*u),t[i+1]=255*_(.267+.173*d+.203*g+.117*n+.373*h+.639*m),t[i+2]=255*_(.512+.308*u+.271*p+.167*n+.226*g),t[i+3]=255*_(.311+.136*n+.211*g+.155*d+.327*p+.314*m)}const r=new q(t,e,e);return r.wrapS=r.wrapT=G,r.magFilter=U,r.minFilter=B,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r.userData.shared=!0,eo=r,r}function wi(e,t,o){if(!["cornicione","pomodoro","filata","basilico"].includes(t))return;const a=t==="cornicione",r=t==="pomodoro",s=r||t==="filata";o>=1&&(e.map=e.bumpMap=yi(),e.bumpScale=a?367e-6:r?128e-6:58e-6),e.envMapIntensity=a?.947:1.33,e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",o>=1?"vec4 flame38=texture2D(map,vMapUv);":"vec4 flame38=vec4(.43,.322,.55,.294);").replace("#include <color_fragment>",`
        #include <color_fragment>
        float speck38=flame38.b;
        float ash38=flame38.g;
        float blister38=flame38.a;
        `+(a?`
          float burnt38=smoothstep(.619,.974,ash38+.173*blister38);
          vec3 fleck38=mix(vec3(.369,.091,.011),vec3(.028,.008,.007),burnt38);
          diffuseColor.rgb=mix(diffuseColor.rgb,fleck38,burnt38*(.82+.161*speck38));
          diffuseColor.rgb*=1.12+.343*speck38-.733*ash38;
          diffuseColor.rgb+=vec3(.16,.104,.067)*pow(max(0.,.464-blister38),2.);
        `:r?`
          float white38=smoothstep(.131,.451,diffuseColor.g);
          float brown38=smoothstep(.721,1.09,ash38+blister38*.289);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.114,.02),brown38*white38*.96);
          diffuseColor.rgb*=.873+.272*speck38-.159*blister38;
        `:`
          diffuseColor.rgb*=1.039+.188*speck38-.231*blister38;
        `)).replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       roughnessFactor=`+(a?".414+.174*ash38":r?".111+.038*white38":".187")+`+.124*blister38;
     `).replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 ray38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float fres38=1.-clamp(abs(dot(eye38,normal)),0.,1.);
       float strip38=exp2(-abs(ray38.x+.54)*38.)*smoothstep(.263,.732,ray38.y);
       float arc38=exp2(-abs(ray38.y-.656)*39.)*smoothstep(.181,.68,-ray38.z);
       float spot38=pow(max(dot(ray38,normalize(vec3(.697,.868,.327))),0.),61.);
       float header38=pow(max(dot(ray38,normalize(vec3(.427,.927,-.682))),0.),77.);
       float bounce38=pow(max(dot(ray38,normalize(vec3(-.763,.714,-.359))),0.),129.);
       float glint38=(.883*strip38+.642*arc38+.819*spot38+1.373*header38+.941*bounce38)*(1.191-.544*blister38);
       outgoingLight+=vec3(1.,.931,.842)*glint38*`+(a?".069":s?"1.178":".837")+`*(.667+.615*fres38);
       outgoingLight+=diffuseColor.rgb*vec3(.104,.107,.075)*(.82+.674*fres38);
       #include <opaque_fragment>
     `)},e.customProgramCacheKey=()=>"isle38_pizza_"+t+o}let he;function Ci(){if(he)return he;const e=768,t=new Uint8Array(e*e*4),o=ee(18437);for(let a=0;a<4671;a++){const r=o(0,e),s=o(0,e),i=.639+3.626*o()**4,f=o(.23,.94),c=o(.58,1.143),l=Math.ceil(i+2),n=o(0,5.27);for(let p=-l;p<=l;p++)for(let u=-l;u<=l;u++){const g=Math.floor(r)+p,d=Math.floor(s)+u,m=g-r,h=d-s,v=Math.hypot(m,h/c)*(1+.141*Math.sin(5*Math.atan2(m,h)+n)),b=1-X((v-i*.35)/(i*.69+.41)),x=((g+e)%e+(d+e)%e*e)*4;t[x]=Math.max(t[x],Math.round(255*b*f)),t[x+1]=Math.max(t[x+1],Math.round(255*b*(i/4.51)))}}return he=new q(t,e,e),he.wrapS=he.wrapT=G,he.generateMipmaps=!0,he.magFilter=U,he.minFilter=B,he.anisotropy=4,he.userData.shared=!0,he.needsUpdate=!0,he}function Mi(e,t,o){if(!["squidSkin","squidCore","squidFin","citrusOil","yuzuJus","celadon"].includes(t))return;const a=t==="squidSkin"&&o>0;e.envMapIntensity=t==="celadon"?1.767:1.273,e.onBeforeCompile=r=>{a&&(r.uniforms.organelles={value:Ci()},r.vertexShader=`varying vec2 sepiaUv;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
sepiaUv=uv;`),r.fragmentShader=`varying vec2 sepiaUv;uniform sampler2D organelles;
`+r.fragmentShader.replace("#include <color_fragment>",`
         #include <color_fragment>
         vec2 cell=texture2D(organelles,sepiaUv).rg;
         float mottling=.55+.45*sin(sepiaUv.x*7.+sepiaUv.y*15.)*sin(sepiaUv.y*11.-sepiaUv.x*4.);
         float cover=clamp((cell.r*.866+cell.g*.547)*mottling,0.,.923);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.341,.071,.106),cover);
       `)),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye=normalize(vViewPosition);
       float edge=1.-clamp(abs(dot(eye,normal)),0.,1.);
       vec3 sheet=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
       float glint=pow(max(dot(sheet,normalize(vec3(.79,.48,.48))),0.),144.);
       float bar=exp2(-abs(sheet.x+.493)*69.)*smoothstep(.33,.63,sheet.y);
       float high=pow(max(dot(sheet,normalize(vec3(-.7,.578,.41))),0.),126.);
       float rim=pow(edge,2.16);
       outgoingLight+=vec3(1.,.971,.954)*(1.697*glint+1.21*high+.586*bar+.073*rim);
       ${t.startsWith("squid")?"outgoingLight+=diffuseColor.rgb*vec3(.178,.149,.132)*(.481+rim);":""}
       ${t==="squidFin"?"diffuseColor.a=clamp(.473+.39*edge+bar+high+glint,.33,.986);":""}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>t+"38f"+a}function ki(e,t){const o=t==="tobikoMembrane",a=Ye.roe,r=a.ior.toFixed(5),s=xo(a.ior).toFixed(6);e.envMapIntensity=1,e.roughness=o?a.roughness[1]:a.roughness[0],e.metalness=0,o&&(e.side=qt),e.defaultAttributeValues={roeA:[0,0,0,0],roeB:[0,0,0,0],roeC:[0,0,0,0],roeD:[0,0,0,0]},e.onBeforeCompile=i=>{i.vertexShader=`varying vec2 roeSeeds;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roeSeeds=uv;`);{const f=`varying vec4 coneA, coneB, coneC, coneD;
`;i.vertexShader=`attribute vec4 roeA,roeB,roeC,roeD;
`+f+i.vertexShader.replace("roeSeeds=uv;",`
          roeSeeds=uv;
          coneA=vec4(mat3(modelViewMatrix)*roeA.xyz,roeA.w);
          coneB=vec4(mat3(modelViewMatrix)*roeB.xyz,roeB.w);
          coneC=vec4(mat3(modelViewMatrix)*roeC.xyz,roeC.w);
          coneD=vec4(mat3(modelViewMatrix)*roeD.xyz,roeD.w);`),i.fragmentShader=f+`
          float otherRoe(vec3 f,vec3 ray,vec4 sphere){
             vec3 delta=sphere.xyz-f;
             float along=dot(ray,delta);
             float gap=dot(delta,delta)-along*along;
             return step(.1,sphere.w)*smoothstep(-.119,.174,sphere.w*sphere.w-gap)*smoothstep(.0,.27,along);
          }
          float pile(vec3 f,vec3 ray){
             return otherRoe(f,ray,coneA)+otherRoe(f,ray,coneB)+otherRoe(f,ray,coneC)+otherRoe(f,ray,coneD);
          }
          // Sphere seen through the back of this egg. At an oblique
          // angle only a short rim of the second drop is visible.
          void nextInterface(vec3 f,vec3 ray,vec4 sphere,inout float hit,inout vec3 n,inout float path){
             vec3 delta=sphere.xyz-f;
             float along=dot(ray,delta);
             float t=sphere.w*sphere.w-dot(delta,delta)+along*along;
             if(along<0.||t<=0.||sphere.w<=.001)return;
             float a=sqrt(t);
             float d=along-a;
             if(d>hit)return;
             hit=d;
             n=(d*ray-delta)/sphere.w;
             path=a/sphere.w;
          }
       `+i.fragmentShader}i.uniforms.foodChannel=ho,i.fragmentShader=`uniform int foodChannel; varying vec2 roeSeeds;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       roughnessFactor=clamp(roughnessFactor+.105*(roeSeeds.x-.4)+.054*roeSeeds.y,.203,.35);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(${s});
    `).replace("#include <opaque_fragment>",`
       vec3 toward=normalize(vViewPosition);
       float mu=clamp(dot(normal,toward),0.,1.);
       float salt=roeSeeds.x;
       float nearRoe=clamp(roeSeeds.y,0.,1.);
       vec3 incident=vec3(.1,.72,-.3);
       vec3 flux=vec3(1.);
       #if NUM_DIR_LIGHTS > 0
          incident=directionalLights[0].direction;
          flux=directionalLights[0].color;
       #endif
       float lens=sqrt(1.-(1.-mu*mu)/(${r}*${r}));
       float grazing=pow(1.-mu,4.);
       float blockage=min(1.,pile(normal,incident));
       float density=(.673+.477*salt+.146*nearRoe+.115*blockage)*lens;
       vec3 trans=exp(-density*vec3(.078,2.116,6.981));
       vec3 inset=refract(-toward,normal,1./${r});
       vec3 farNormal=normalize(normal+inset*(2.*lens));
       float concavity=pow(clamp(dot(farNormal,-incident),0.,1.),8.);
       float depth=dot(normal,incident);
       float catchLight=pow(clamp(dot(normal,normalize(-incident+toward*1.66)),0.,1.),17.);
       float cavity=1.-.149*nearRoe-.107*blockage;
       vec3 core=trans*vec3(1.01,.93,.512)*(.691+.096*depth+.164*salt);
       core+=vec3(1.,.421,.017)*(.233*concavity+.37*catchLight+.126*grazing);
       core*=cavity;
       vec3 glint=totalSpecular;
       ${o?`
          // Smooth local coating closes over the compressed contact rims.
          float F=${s}+(1.-${s})*pow(1.-mu,5.);
          // A subpixel source still contributes energy to small roe.
          vec3 mirror=reflect(-toward,normal);
          float hot=pow(max(0.,dot(mirror,incident)),239.);
          float openSky=1.-.966*min(1.,pile(normal,mirror));
          vec3 lobe=(glint*.189+flux*hot*.431)*(1.-.882*blockage);
          #ifdef USE_ENVMAP
             vec3 env=getIBLRadiance(toward,normal,.131+.089*salt);
             lobe+=max(vec3(0.),env-.619)*(.076+.413*F)*openSky;
          #endif
          lobe*=clamp(.916-1.121*nearRoe+.836*cos(16.73*salt),.221,1.19);
          float energy=dot(lobe,vec3(.29,.64,.07));
          diffuseColor.a=clamp(.056+.414*F+.937*smoothstep(.141,.632,energy)+.137*nearRoe,.08,.963);
          outgoingLight=core*vec3(1.113,.801,.31)+lobe/(1.+.173*lobe);
       `:`
          vec3 exitRay=refract(inset,-farNormal,${r});
          float hit=16.,path=0.;
          vec3 nextN=vec3(0.);
          nextInterface(farNormal,exitRay,coneA,hit,nextN,path);
          nextInterface(farNormal,exitRay,coneB,hit,nextN,path);
          nextInterface(farNormal,exitRay,coneC,hit,nextN,path);
          nextInterface(farNormal,exitRay,coneD,hit,nextN,path);
          float liquid=smoothstep(.09,.912,-dot(exitRay,viewMatrix[1].xyz));
          vec3 behind=mix(vec3(1.04,.932,.831),vec3(.884,.517,.232),liquid);
          #ifdef USE_ENVMAP
             vec3 refracted=getIBLRadiance(-exitRay,exitRay,.143);
             behind=mix(behind,min(vec3(2.4),refracted*1.21+.36),.331*(1.-liquid));
          #endif
          if(hit<15.){
             float nextLight=clamp(dot(nextN,incident)*.5+.5,.0,1.);
             float caustic=pow(max(0.,dot(reflect(exitRay,nextN),incident)),37.);
             float lip=exp(-abs(path-.41)*13.);
             behind=mix(behind,vec3(.821,.377,.047)*exp(-path*vec3(.261,2.11,2.84)),smoothstep(.01,.21,path));
             behind*=.723+.477*nextLight;
             behind+=vec3(.511,.317,.019)*lip+vec3(2.1,1.57,.571)*caustic;
          }
          vec3 bounce=reflect(inset,farNormal);
          float chord=pow(max(0.,dot(-farNormal,incident)),7.);
          float caustic=pow(max(0.,dot(bounce,incident)),19.);
          float focusLine=exp(-abs(mu-.438-.073*salt)*27.);
          float sunshine=smoothstep(-.531,.477,dot(farNormal,incident));
          vec3 body=core*.424+trans*behind*cavity*.748+totalDiffuse*.039;
          body+=vec3(.593,.211,.002)*(.287*chord+.094*grazing);
          body+=vec3(.346,.188,.002)*focusLine*(.347+.681*sunshine);
          body.r=min(.987,body.r*1.059+.067);
          body.g*=.816;
          outgoingLight=body+vec3(.841,.533,.059)*caustic*(1.-.733*blockage)+glint*.048*(1.-blockage);
       `}
       float wetness=1.,film=${o?"1.":"0."};
       ${vo}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy-small-roe-"+t}function aa(e,t){if(!["grapeSkin","pressedGlass","ponzu"].includes(t))return;e.side=t==="grapeSkin"?qt:bo,e.envMapIntensity=1.161;const o=t==="grapeSkin";e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 sight=normalize(vViewPosition);
     vec3 dir=normalize((vec4(reflect(-sight,normal),0.)*viewMatrix).xyz);
     float impulse=1.-clamp(abs(dot(sight,normal)),0.,1.);
     float rim=pow(impulse,1.216);
     float lamp=pow(max(0.,dot(dir,normalize(vec3(.84,.48,.42)))),101.);
     float card=pow(max(0.,dot(dir,normalize(vec3(-.77,.64,.69)))),218.);
     float led=exp2(-abs(dir.y-.615)*51.)*smoothstep(.18,.66,-dir.z);
     float ceiling=pow(max(0.,dot(dir,normalize(vec3(.27,.966,-.178)))),92.);
     float strip=exp2(-abs(dir.x+.568)*44.)*smoothstep(.33,.66,dir.y);
     float light=lamp*1.81+card*2.42+strip*.81+led+ceiling*.733;
     ${o?`
      vec3 worldN=normalize((vec4(normal,0.)*viewMatrix).xyz);
      float inner=pow(max(dot(worldN,normalize(vec3(-.47,-.842,.383))),0.),6.2);
      float amber=pow(max(dot(worldN,normalize(vec3(.414,-.853,-.38))),0.),4.);
      vec3 dye=diffuseColor.rgb;
      outgoingLight=outgoingLight*.434+dye*(.351+inner*1.67+amber*.851);
      outgoingLight+=vec3(.997,.928,.241)*inner*.662;
      outgoingLight=mix(outgoingLight,vec3(.085,.126,.013),.741*rim);
      outgoingLight+=vec3(1.,.958,.868)*light*1.97;
      diffuseColor.a=clamp(.444+.781*rim+.313*inner+.73*light,.351,.99);
     `:t==="ponzu"?`
      diffuseColor.a=clamp(.749+.17*rim+.49*light,.582,.991);
      outgoingLight=outgoingLight*.791+vec3(1.,.82,.471)*light*1.27;
     `:`
      float dark=smoothstep(.216,.686,-dir.y);
      outgoingLight=mix(outgoingLight*.47,vec3(.128,.181,.171),dark+.316*rim);
      outgoingLight+=vec3(.99,.978,1.)*light*1.034;
      diffuseColor.a=clamp(.079+.66*rim*rim+.82*light+.095*dark,.071,.94);
     `}
     #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"isle38_algae_"+t}function Si(e,t){if(t==="tobiko"||t==="tobikoMembrane")return ki(e,t);if(t!=="ikuraCentre"&&t!=="ikuraSkin")return;const a=t==="ikuraSkin"||t==="tobikoMembrane";e.envMapIntensity=a?.364:.162,a&&(e.side=qt),e.onBeforeCompile=r=>{r.vertexShader=`varying vec2 source38;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 source38=uv;`),r.fragmentShader=`varying vec2 source38;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 toEye=normalize(vViewPosition);
      vec3 ray38=normalize((vec4(reflect(-toEye,normal),0.)*viewMatrix).xyz);
      vec3 n38=normalize((vec4(normal,0.)*viewMatrix).xyz);
      float cosine38=clamp(abs(dot(normal,toEye)),0.,1.);
      float falloff=pow(1.-cosine38,1.27);
      float refract38=pow(max(0.,dot(n38,normalize(vec3(-.333,-.821,.581)))),6.47);
      vec2 drift38=source38*.228;
      ray38=normalize(ray38+vec3(drift38.x,drift38.y,-drift38.x*.47));
      float sky38=smoothstep(.41,.88,ray38.y);
      float k38=pow(max(0.,dot(ray38,normalize(vec3(-.783,.832,.312)))),91.);
      float r38=pow(max(0.,dot(ray38,normalize(vec3(.616,1.,.521)))),283.);
      float s38=exp(-abs(ray38.x+.588)*46.)*smoothstep(.48,.723,ray38.y);
      float w38=exp2(-abs(ray38.y-.681)*42.)*smoothstep(-.31,.577,ray38.z);
      float light38=k38*1.962+r38*.684+s38*.173+w38*.079;
      ${a?`
      float eyeYolk=exp2(-8.77*dot(n38.xy-vec2(.143,.117)-drift38,n38.xy-vec2(.143,.117)-drift38));
      float key38=exp2(-4.39*abs(n38.y+.163))*smoothstep(-.631,.472,n38.x);
      float halo38=exp2(-17.*abs(cosine38-.414));
      float low38=clamp(dot(n38,vec3(-.519,-.853,.064)),0.,1.);
      vec3 glow38=mix(vec3(.792,.044,.001),vec3(1.,.394,.003),.813*refract38+falloff*.117);
      glow38=mix(glow38,vec3(.594,.018,.001),eyeYolk*.831);
      glow38*=.657+.632*low38+.14*key38+.319*halo38;
      float card38=pow(max(0.,dot(ray38,normalize(vec3(-.47,.86,-.328)))),42.2);
      outgoingLight=outgoingLight*.288+glow38*.74+vec3(.107,.063,.001)*falloff;
      outgoingLight+=vec3(1.,.973,.812)*light38*1.96+vec3(.925,.246,.027)*sky38*.087+vec3(1.,.83,.752)*card38*.741;
      diffuseColor.a=clamp(.186+.766*falloff+.944*light38+.14*refract38+.27*halo38,.212,.988);
      `:`
      vec3 axial=normalize(vec3(-.381+drift38.x,-.83,.416+drift38.y));
      float lower=pow(max(0.,dot(n38,axial)),3.961);
      float darkBead=pow(max(0.,dot(n38,normalize(vec3(.219+drift38.x,.561,.762+drift38.y)))),5.);
      float line38=exp2(-19.*abs(cosine38-.556));
      float curl38=pow(max(0.,dot(n38,normalize(vec3(.13,-.47,.812)))),22.);
      outgoingLight=outgoingLight*.357+diffuseColor.rgb*.441;
      outgoingLight=mix(outgoingLight,vec3(.489,.014,.001),.613*darkBead);
      outgoingLight+=vec3(1.,.331,.007)*(lower+.173*line38+.531*curl38);
      outgoingLight*=.91+.139*source38.x;
      outgoingLight+=vec3(.427,.17,.001)*refract38+vec3(.214,.047,.003)*falloff;
      outgoingLight+=vec3(1.,.431,.053)*light38*.047;
      `}
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_ikura_"+t}function zi(e){if(!e.bumpMap||!e.bumpScale||e.bumpScale>.002)return;const t=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"+metric",e.onBeforeCompile=function(a,...r){t.call(this,a,...r),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`
     #ifdef USE_BUMPMAP
       vec2 pixel38=max(vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition))),vec2(.000054));
       vec2 slope38=dHdxy_fwd()/pixel38;
       slope38*=inversesqrt(1.+dot(slope38,slope38)*3.31);
       normal=perturbNormalArb(-vViewPosition,normal,slope38,faceDirection);
     #else
       #include <normal_fragment_maps>
     #endif
    `)}}const to=new Map;function Ti(e){if(to.has(e))return to.get(e);let t=383504;const o=()=>(t=1664525*t+1013904223>>>0)/4294967296,a=512,r=a*a,s=new Uint8Array(r*4),i=new Float32Array(r),f=new Float32Array(r),c=new Float32Array(4096);for(let m=0;m<64;m++)for(let h=0;h<64;h++){const v=h/64,b=m/64;c[h+m*64]=w(9*v,9*b,17)*.71+w(19*v,19*b,23)*.29}const l=e==="oilGland",n=l||e==="lenticel",p=e==="bundle",u=e==="russet";for(let m=0;m<r;m++){const h=m%a/a,v=(m>>9)/a,b=64*h,x=64*v,y=w(b,x,21),C=w(2*b,x*2,7),M=w(b*4,x*4,3),k=o()-.5;let S=.066*k+.074*y+.045*C+.042*M;p&&(S=.031*k+.046*M+.057*C+.047*y+.067*w(b*1.61+.49*y+.087*x,.427*x+.27*C,13));const T=m%a/8,L=(m>>9)/8,P=T|0,D=L|0,$=P,I=P+1&63,E=64*D,W=(D+1&63)*64,Z=T-P,we=L-D,Re=(c[E+$]*(1-Z)+c[E+I]*Z)*(1-we)+(c[W+$]*(1-Z)+c[W+I]*Z)*we;s[m*4+3]=Math.min(255,Math.max(0,Math.round(255*(.469+.59*Re+.179*C)))),f[m]=.517+S*(u?1.91:.83),i[m]=.96+S*(n?.67:.29)}if(n){const m=l?31:19;for(let h=0;h<m;h++)for(let v=0;v<m;v++){const b=(v+.55+.97*(o()-.5))*a/m,x=(h+.65+1.04*(o()-.5))*a/m,y=l?2.56+o()*3.42:1.08+o()*2.86,C=.31+.68*o(),M=Math.ceil(y*1.7),k=l?-.6:o()>.11?.21:-.54;for(let S=-M;S<=M;S++)for(let T=-M;T<=M;T++){const L=Math.floor(b)+T,P=Math.floor(x)+S,D=(P&511)*512+(L&511),$=((L-b)**2+(P-x)**2)/(y*y),I=Math.exp(-3.31*$),E=Math.exp(-3.91*($-.8)**2);f[D]+=C*(E*.131-I*.48),i[D]+=C*(k*I+E*.088)}}}const g=m=>Math.min(255,Math.max(0,Math.round(m*255)));for(let m=0;m<r;m++){const h=n?.21:0;s[m*4]=g(f[m]),s[m*4+1]=g(i[m]),s[m*4+2]=g(1+(i[m]-1)*(1+h))}const d=new q(s,a,a,$t);return d.minFilter=B,d.magFilter=U,d.wrapS=d.wrapT=G,d.generateMipmaps=!0,d.needsUpdate=!0,d.anisotropy=4,d.userData.shared=!0,to.set(e,d),d}const ra={oilGland:382e-6,lenticel:197e-6,russet:387e-6,bundle:149e-6,succulent:142e-6,ruby:93e-6,pitaya:147e-6},_i={succulent:[.394,.195],bundle:[.395,.187],ruby:[.373,.186],pitaya:[.407,.233]};function Fi(e,t,o){if(o<2||!ra[t])return;e.map=e.bumpMap=Ti(t==="succulent"||t==="ruby"||t==="pitaya"?"juiceCells":t),e.bumpScale=ra[t];const a=e.onBeforeCompile,r=e.customProgramCacheKey(),s=_i[t];e.customProgramCacheKey=()=>r+"+cuticle/"+t,e.onBeforeCompile=function(i,...f){a.call(this,i,...f),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
      vec4 pigment38=texture2D(map,vMapUv);
      diffuseColor.rgb*=vec3(.29+.71*pigment38.g,pigment38.b,pigment38.g);
    `),s&&(i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float juice38=smoothstep(.226,.823,pigment38.a);
      float roughnessFactor=mix(${s[0]},${s[1]},juice38);
      diffuseColor.rgb*=1.037-.072*juice38;
    `).replace("#include <lights_physical_fragment>",`
      #include <lights_physical_fragment>
      material.specularColor=vec3(.019+.009*juice38);
    `).replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
       // Water-rich flesh carries light a little way past the terminator.
       // Use the unperturbed cut normal so pores do not flicker in motion.
       float side38=dot(nonPerturbedNormal,directionalLights[0].direction);
       float glow38=smoothstep(-1.,-.027,side38)*(1.-smoothstep(.0,.797,side38));
       vec3 fill38=.397*reflectedLight.indirectDiffuse+.064*diffuseColor.rgb;
       outgoingLight+=fill38*glow38*(.74+.45*juice38);
      #endif
      #include <opaque_fragment>
    `))}}let ve;function Li(){if(ve)return ve;const e=256,t=new Uint8Array(e*e*4),o=a=>Math.min(255,Math.max(0,Math.round(a*255)));for(let a=0;a<e*e;a++){const r=a%e/e,s=(a>>8)/e,i=w(r*64,s*64,4),f=w(r*128,s*128,11),c=w(r*64+.95*f,s*64+.34*i,7),l=w(r*256,s*256,26);t[a*4]=o(.492+i*.145+f*.089+l*.119+.079*c),t[a*4+1]=o(.5+.29*c+.28*l+.21*f),t[a*4+2]=o(.5+.33*w(r*64,s*64,25)+.241*f+.123*i),t[a*4+3]=o(.51+.378*w(r*64+.28*i,s*64+.31*f,43)+.118*i)}return ve=new q(t,e,e),ve.wrapS=ve.wrapT=G,ve.magFilter=U,ve.minFilter=B,ve.generateMipmaps=!0,ve.needsUpdate=!0,ve.anisotropy=4,ve.userData.shared=!0,ve}const $a={valve27:[.45,0],meat27:[.282,0],mantle27:[.292,0],tab27:[.322,0],water27:[.092,0]};function Pi(e,t,o){if(!$a[t])return;const a=t==="valve27",r=t==="water27",s=t==="mantle27",i=t==="tab27";o>=2&&!r&&(e.bumpMap=e.map=Li(),e.bumpScale=a?166e-6:s?37e-6:i?21e-6:16e-6),e.envMapIntensity=r?1.64:a?.852:1.054,r&&(e.transparent=e.forceSinglePass=!0,e.depthWrite=!1,e.opacity=.238);const c=e.onBeforeCompile;e.customProgramCacheKey=()=>t+"-lowWater-"+o,e.onBeforeCompile=(l,...n)=>{c.call(e,l,...n),l.vertexShader=`varying vec2 bay27; varying vec3 sample27;
`+l.vertexShader.replace("#include <uv_vertex>",`
     #include <uv_vertex>
     bay27=uv;
     sample27=position*1000.;
     #if defined(USE_MAP) && defined(USE_BUMPMAP)
       vMapUv=(sample27.xz+sample27.y*vec2(.143,-.578))*.02857;
       vBumpMapUv=vMapUv;
     #endif
    `),l.fragmentShader=`varying vec2 bay27; varying vec3 sample27;
`+l.fragmentShader.replace("#include <map_fragment>",`
       vec4 fleck=vec4(.5);
       vec4 tide=vec4(.5);
       #ifdef USE_MAP
          fleck=texture2D(map,vMapUv);
          tide=texture2D(map,vMapUv*.207+vec2(.182,.441));
       #endif
    `).replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       float scatter27=fleck.g-.5;
       float patch27=tide.a-.5;
       ${a?`
         float chalk=clamp(bay27.x,0.,1.);
         float wrack=smoothstep(.34,.77,tide.b*.87+fleck.b*.31);
         float wet=clamp(bay27.y+.255*patch27+.113*scatter27,0.,1.);
         float grain=(tide.r-.483)*.386+scatter27*.286+patch27*.44;
         diffuseColor.rgb*=1.+mix(.138,1.,chalk)*grain;
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3( .63,.558,.523),chalk*wrack*wrack*.124);
         roughnessFactor=clamp(mix(.302,.636,chalk)-wet*.169+.093*scatter27+.113*patch27,.137,.84);
       `:r?`
         roughnessFactor=.081+.058*smoothstep(.026,.11,abs(vNormal.z));
       `:`
         float wet=clamp(.3+(.43*patch27+.28*scatter27)+smoothstep(9.,20.,sample27.y)*.376,0.,1.);
         diffuseColor.rgb*=1.+(.072*scatter27+.176*patch27+.082*(fleck.r-.493))*${s?"1.94":i?".859":".669"};
         roughnessFactor=clamp(roughnessFactor+.133-.292*wet+.113*(fleck.a-.49),.115,.47);
       `}
    `).replace("#include <normal_fragment_maps>",a?`
       vec3 under27=normal;
       #include <normal_fragment_maps>
       normal=normalize(mix(under27,normal,.099+.901*chalk));
    `:"#include <normal_fragment_maps>").replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor*=${r?".61":a?"mix(.968,.673,chalk)":".729"};
    `).replace("#include <opaque_fragment>",`
       outgoingLight-=milk.x*(.42+edge*2.02)*spec*${a?"(.85*chalk+.07)":r?"0.":".85*(1.-wet)"};
       float cos27=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
       float edge27=1.-cos27;
       ${r?`
        vec3 glint=reflectedLight.indirectSpecular+reflectedLight.directSpecular;
        outgoingLight=outgoingLight*.68+glint*1.12;
        diffuseColor.a=clamp(.173+.69*edge27*edge27+.41*dot(spec+glint,vec3(.28,.62,.1)),.129,.944);
       `:a?`
         // Angle-dependent violet, shell-pink and blue in the nacre.
         float film27=cos27*8.9+sample27.x*.037+sample27.z*.05+patch27*.74;
         vec3 pearl27=vec3(.978,.985,1.)+vec3(.153,.112,.142)*cos(film27+vec3(.65,2.33,3.515));
         outgoingLight*=mix(vec3(1.),pearl27,(1.-chalk)*(.374+.56*edge27));
       `:`
         vec3 transmitted=diffuseColor.rgb*vec3(.115,.092,.062);
         outgoingLight+=transmitted*(.27+edge27*edge27*.851)*(.695+.485*wet);
       `}
       #include <opaque_fragment>
    `)}}function Di(e){const t=e?224:288,o=e?224:120,a=new Float32Array(t*o),r=a.slice(),s=new Uint8Array(4*a.length);let i=38047;const f=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296,{sin:c,cos:l,min:n,max:p,sqrt:u,floor:g}=Math;for(let d=0;d<1448;d++){const m=f()*t,h=f()*o,b=(e?Math.atan2(h-110,m-115):Math.atan2(h+21,m*.694-104))+.093*w(m*.014,h*.028,5.68)+.19*f()-.11,x=l(b),y=c(b),C=1.22+f()*1.46,M=3.21+f()**2*8.46,k=.5+.5*f(),S=.36*f()-.18;for(let T=p(0,g(h-M-2));T<n(o,h+M+1);T++)for(let L=p(0,g(m-M-2));L<n(t,m+M+1);L++){const P=((T-h)*y+(L-m)*x)/M;if(P*P>=1)continue;const D=((T-h)*x-(L-m)*y)/C+S*P*P,$=P*P+D*D*(1+.47*P);if($>1)continue;const I=T*t+L;r[I]=p(r[I],k*$),a[I]=p(a[I],u(1-$)*k)}}for(let d=0,m=0;d<o;d++)for(let h=0;h<t;h++,m++){const v=a[m],b=r[m],x=.55*w(h*.22,d*.25,2.39)+.45*w(h*.61,d*.7,7.31),y=.153+.53*v+.18*b+.125*x;s[4*m]=91+91*v+19*b+23*x,s[4*m+1]=46+97*b+53*x+47*v,s[4*m+2]=255*y,s[4*m+3]=e?qi(h-115,d-110,x):255}return{data:s,sx:t,sy:o,wheel:e}}const $i=[-2.96,-2.38,-1.73,-1.07,-.247,.372,1.127,1.731,2.246,2.84];function qi(e,t,o){const a=Math.sqrt(e*e+t*t),r=Math.atan2(t,e),{min:s,max:i,abs:f,sin:c,cos:l}=Math,n=.61*c(r*3.2+.061*a)+.98*c(r*6.8-.02*a)+.83*o,p=Math.sqrt((e+3)**2+(t-2)**2)+2.66*c(3*r+1)+.94*l(r*11)+2*o,u=i(0,s(1,(11.3+1.7*c(r*4)+n-a)/4)),g=i(0,s(1,(p-95.7+n)/5));if(u>.99||g>.99)return 255;let d=6.29;for(const h of $i)d=s(d,f(r-h));d=s(d,r+3.4432,3.3232-r);const m=i(0,s(1,(2.13+n*.87-d*a)*.59));return Math.round(255*i(u,g,m*(.76+.23*o)))}const Je=new Map,wn=()=>!Je.has(!1)||!Je.has(!0);function Ui(e=!1){return Je.get(e)??Bi(Di(e))}function Bi({wheel:e,data:t,sx:o,sy:a}){if(Je.has(e))return Je.get(e);const r=new q(t,o,a,$t);return r.magFilter=U,r.minFilter=B,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r.userData.shared=!0,Je.set(e,r),r}function Ii(e,t,o){if(t!=="cutLemon"||o<2)return;const a=e.onBeforeCompile,r=e.customProgramCacheKey();e.map=e.bumpMap=Ui(),e.bumpScale=173e-6,e.customProgramCacheKey=()=>r+"+lemon-cells",e.onBeforeCompile=function(s,...i){a.call(this,s,...i),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec3 sac38=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=vec3(.943+.111*sac38.g,.754+.403*sac38.g,.63+.71*sac38.g);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.331,.143,smoothstep(.24,.82,sac38.b));
    `).replace("#include <opaque_fragment>",`
      float fresnel38=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=vec3(1.,.723,.121)*(.064+.13*fresnel38*fresnel38)*(.51+.65*sac38.b);
      #include <opaque_fragment>
    `)}}const oo=new Map;function Ai(e){if(oo.has(e))return oo.get(e);let t=388180;const o=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,{sin:a,cos:r,exp:s,max:i,min:f}=Math,c=512,l=new Float32Array(c*c),n=l.slice(),p=l.slice(),u=l.slice(),g=new Uint8Array(l.length*4);for(let h=0;h<l.length;h++){const v=(h&511)/c,b=(h>>9)/c,x=v*64,y=b*64,C=w(x,y,33),M=w(x*2,y*2,15),k=w(x*4,y*4,6),S=o()-.5;let T=.086*C+.043*M+.054*k+.063*S;if(e){const L=w(x*.29,2*y+C*.264+1.43*a(v*12.566+r(b*6.283)),19);T+=L*.245,n[h]=.958+.071*L+.05*C+.069*k,l[h]=.49+T}else n[h]=.814+.133*C+.29*w(x*.2+.37*M,y*.2+.37*C,41)+.12*M+.127*k,l[h]=.509+T+.034*w(x*.3,y*.3,18);u[h]=.4+.321*C+.25*k+.11*S}if(!e)for(let h=0;h<3;h++){const v=[531,1713,2660][h],b=[7.8,4.2,2.1][h];for(let x=0;x<v;x++){const y=o()*c,C=o()*c,M=b*(.34+.66*o()),k=Math.ceil(1.34*M),S=o(),T=.29+.695*o(),L=S<.46,P=S>.76;for(let D=-k;D<=k;D++)for(let $=-k;$<=k;$++){const I=(y|0)+$,E=(C|0)+D,W=(I&511)+(E&511)*c,Z=((I-y)**2+.837*(E-C)**2)/(M*M);if(Z>1.775)continue;const we=s(-4.6*Z),Re=s(-7.8*(Z-.468)**2),Ce=s(-2.55*Z);l[W]+=T*(P?-.39*we+.182*Re:.462*Ce),n[W]+=T*(P?-.61*we:.09*we-.286*Re),p[W]+=T*(L?.82*we:.073*Ce),u[W]+=T*(P?.89*we:-.23*Ce)}}}const d=h=>f(255,i(0,Math.round(h*255)));for(let h=0;h<l.length;h++)g[h*4]=d(l[h]),g[h*4+1]=d(n[h]),g[h*4+2]=d(p[h]),g[h*4+3]=d(u[h]);const m=new q(g,c,c,$t);return m.wrapS=m.wrapT=G,m.generateMipmaps=!0,m.anisotropy=4,m.minFilter=B,m.magFilter=U,m.needsUpdate=!0,m.userData.shared=!0,oo.set(e,m),m}function ji(e,t,o){if(o<2||!["carapace","legShell","toastTail","isleTail","isleSweet","pearl","fibres","lobes","opalescent"].includes(t))return;const a=!["carapace","legShell"].includes(t),r=t==="toastTail",s=t==="isleTail"||t==="isleSweet";e.map=e.bumpMap=Ai(a);const i=e.onBeforeCompile,f=e.customProgramCacheKey();e.customProgramCacheKey=()=>f+(r?"+gratin-film":s?"+tail-film":a?"+pearls":"+mineral"),e.onBeforeCompile=function(c,...l){i.call(this,c,...l),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 grain38=texture2D(map,vMapUv);
       ${a?"diffuseColor.rgb*=vec3(.42+.58*grain38.g,.18+.82*grain38.g,grain38.g);":`
       float freckle=grain38.b;
       vec3 clr=diffuseColor.rgb*vec3(.261+.851*grain38.g,.079+1.022*grain38.g,.05+1.09*grain38.g);
       diffuseColor.rgb=mix(clr,vec3(1.,.694,.448),freckle*.81);`}
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${r?`
       // Golden butter and roast colour gather on the dry rim. No coral
       // membrane over the steamed, split face, even in strong side light.
       float roast38=smoothstep(.11,.54,(vColor.r-vColor.b));
       float heat38=smoothstep(.49,.82,grain38.a+.53*(grain38.r-.48))*roast38;
       diffuseColor.rgb*=vec3(1.-.156*heat38,1.-.437*heat38,1.-.511*heat38);
       `:s?`
       // The red/orange membrane frays at its edges. Derive the coverage
       // from the local tissue pigment, leaving the pale interior alone.
       float mantle38=clamp((.815-vColor.g/max(.08,vColor.r))*1.42,0.,1.);
       float broken38=(grain38.r-.48)*.74+(grain38.a-.44)*.46;
       float skin38=smoothstep(.36,.69,mantle38+broken38);
       vec3 coral38=vec3(.87,.194,.063)*(.91+.23*grain38.a);
       vec3 cream38=vec3(.95,.814,.703)*(.88+.11*grain38.g);
       float rim38=smoothstep(.071,.49,mantle38);
       diffuseColor.rgb=mix(diffuseColor.rgb,mix(cream38,coral38,skin38),rim38*.53);
       `:""}
   `).replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       float wet38=smoothstep(.24,.69,grain38.a);
       roughnessFactor*=${s?"mix(.60,1.16,wet38)":a?"mix(.69,1.21,wet38)":"mix(.77,1.37,wet38)"};
   `).replace("#include <opaque_fragment>",`
       ${a?`
       float edge38=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
       outgoingLight+=diffuseColor.rgb*vec3(.119,.088,.073)*(.45+edge38*edge38)*(1.-.58*wet38);
       `:""}
       #include <opaque_fragment>
   `)}}function Vi(e,t,o){if(t!=="granule"&&t!=="packedIce"&&t!=="rime"&&t!=="dew"&&t!=="tumbler")return;const a=t==="tumbler"||t==="dew"||t==="rime",r={granule:1,packedIce:2,rime:3,dew:4,tumbler:5}[t];e.envMapIntensity=a?1.36:.6,e.onBeforeCompile=s=>{s.uniforms.iceDose={value:r},s.vertexShader=`varying vec3 vCrush;
`+s.vertexShader.replace("#include <morphtarget_vertex>",`
       #include <morphtarget_vertex>
       vCrush=transformed*1000.;
    `),s.fragmentShader=`
       uniform float iceDose;
       varying vec3 vCrush;
       vec2 crushHash(vec2 a){
          vec3 p=fract(a.xyx*vec3(.11369,.1234,.11318));
          p+=dot(p,p.yzx+23.41);
          return fract((p.xx+p.yz)*p.zy);
       }
       vec3 iceSeams(vec2 v){
          vec2 g=floor(v),f=v-g,w=vec2(0.);
          float close=4.;
          for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
              vec2 k=vec2(float(x),float(y));
              vec2 d=k+crushHash(g+k)-f;
              float r=dot(d,d);
              if(r<close){close=r;w=d;}
          }
          return vec3(w,close);
       }
    `+s.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye=normalize(vViewPosition);
       vec3 rw=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
       float fres=1.-clamp(abs(dot(normal,eye)),0.,1.);
       float rim=fres*fres*fres;
       vec2 uv=vec2(vCrush.x*.8-vCrush.z*.31,vCrush.y*.681+vCrush.z*.79);
       float panel=pow(max(0.,dot(rw,normalize(vec3(-.513,.601,-.624)))),178.);
       float rim2=exp2(-abs(rw.y-.711)*41.)*smoothstep(-.1,.27,rw.x);
       float edge=exp2(-abs(rw.x+.613)*45.)*smoothstep(-.06,.29,rw.y);
       float panel2=pow(max(0.,dot(rw,normalize(vec3(.691,.703,.263)))),63.);
       float strip2=exp2(-abs(rw.z+.43)*72.)*smoothstep(.19,.37,rw.y);
       float sun=pow(max(0.,dot(rw,normalize(vec3(-.781,.521,.327)))),275.);
       float light=panel*1.76+rim2*.92+edge*.71+strip2*.82+panel2*.56+sun*3.7;
       vec3 cool=vec3(.913,.979,1.);
       vec3 warm=vec3(1.,.951,.868);
       if(iceDose<2.5){
          // Coarse facets hide the more finely fractured slush in the valley.
          vec3 c=iceSeams(uv*.937+vec2(.14,-.23));
          float crease=smoothstep(.16,.56,c.z);
          float scatter=iceDose>1.5?.071:.151;
          float point=smoothstep(.18,.38,c.z)*smoothstep(.44,.54,c.x);
          float micro=smoothstep(.32,.42,c.y)*smoothstep(.008,.072,c.x);
          float v=.945-.132*crease+.147*c.x-.065*c.y;
          outgoingLight=(outgoingLight*.518+diffuseColor.rgb*.713)*v;
          outgoingLight+=warm*(light*(.839+rim*2.37)+point*.889+micro*.526)*(.77+.4*c.y);
          outgoingLight+=cool*(.68+1.84*rim+.843*crease)*scatter;
       }else if(iceDose<3.5){
          outgoingLight+=vec3(.97,.98,1.)*(.091+light*.92);
          diffuseColor.a=.23+.526*rim+.26*light;
       }else{
          float magnify=pow(1.-fres,1.7);
          float flank=exp2(-abs(rw.x-.227)*45.)*smoothstep(.275,.33,rw.y);
          float band=exp2(-abs(rw.z-.63)*43.)*smoothstep(.02,.28,-rw.x);
          float ray=exp2(-abs(rw.y-.044)*39.);
          float waist=pow(abs(sin(6.1*rw.x+.317*rw.z)),15.);
          float sweep=clamp(abs(rw.y-.23)*.43,.012,.16);
          float pane=(1.-smoothstep(.219,.23,abs(rw.x+.313)))*(1.-smoothstep(.25,.28,abs(rw.y-.44)))*smoothstep(.15,.27,-rw.z);
          light+=flank*1.17+band*.63+ray*.57+pane*(.56+.37*waist);
          float foot=1.-smoothstep(9.6,11.2,vCrush.y);
          float ridge=exp(-abs(vCrush.y-58.66)*1.361);
          float rib=foot*(.29*waist+.14*pow(abs(sin(33.8*rw.x+.718*rw.z)),19.));
          float depth=pow(fres,1.66);
          outgoingLight=mix(outgoingLight*.482,vec3(.11,.092,.078),depth*.763);
          outgoingLight+=warm*(rib+1.57*light+.628*ridge)+cool*.059*rim;
          diffuseColor.a=clamp(.037+.615*rim+.654*light+rib+.038*foot+.13*ridge,.035,.975);
          if(iceDose<4.5){
             // high curvature and a dark refractive lower lip on a bead of water
             float arc=pow(clamp(dot(normal,normalize(vec3(-.33,.62,.531))),0.,1.),33.);
             float crescent=pow(clamp(dot(normal,normalize(vec3(.16,-.652,.661))),0.,1.),23.);
             outgoingLight=outgoingLight*.42+(arc*1.179+crescent*.56+light*2.65)*warm;
             diffuseColor.a=clamp(.028+rim*.431+.79*light+arc*.92+crescent*.716,.02,.91);
          }
       }
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38f_chipped_ice"}function Ri(e,t,o){if(o<1||t!=="melon45"&&t!=="ham45")return;const a=t==="melon45",r=Ne();e.envMapIntensity=a?.82:.709,e.onBeforeCompile=s=>{const i=`varying vec2 sheet; varying vec3 melonP;
`;s.uniforms.isMelon={value:+a},s.uniforms.parma={value:r},s.vertexShader=i+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sheet=uv;melonP=position*1000.;
    `),s.fragmentShader=i+`uniform float isMelon; uniform sampler2D parma;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 p=vec2(melonP.x+.59*melonP.z,melonP.y-.74*melonP.z);
      vec2 cheek=mix(sheet*vec2(64.,77.),p,isMelon);
      vec4 muscle=texture2D(parma,cheek*.027);
      vec4 pulse=texture2D(parma,mat2(1.16,-.56,.49,1.073)*cheek*.044);
      float wide=muscle.r-.5;
      float flake=pulse.a-.5;
      float pore=1.-smoothstep(.045,.221,muscle.g-.172*wide);
      float speck=pulse.g-.5;
      float fat=.0;
      float wet=.0;
      float heightMM=.0;
      float roughnessFactor=roughness;
      if(isMelon>.5){
        float edge=clamp(sheet.x,.0,1.);
        float sap=smoothstep(.021,.219,flake-.61*speck+.21*wide);
        float cellular=texture2D(parma,cheek*vec2(.031,.096)).g-.5;
        wet=(.814+.186*sap)*(1.-.317*edge);
        diffuseColor.rgb*=vec3(1.+.134*wide,1.+.317*wide,1.+.227*speck)*
                         (1.+.135*cellular+.07*flake-.084*pore);
        heightMM=.132*wide+.087*cellular+.038*speck-.044*pore;
        roughnessFactor+=.047*wide+.051*flake+.067*edge-.063*sap;
      }else{
        vec2 a=sheet;
        vec4 strands=texture2D(parma,vec2(.71*a.x+1.02*a.y,3.7*a.x-.47*a.y)+.024*wide);
        float grain=strands.r-.5;
        float w=.726*wide+.227*grain+.162*speck;
        // Broad fascia at one end of the slice. A small bifurcation
        // fades into lean, and only an occasional spot of fat catches light.
        float u=a.x+.05*w+.017*flake;
        float rim=min(u-.064+.039*sin(6.47*a.y+.11)+.022*sin(18.53*a.y),
                      .894-u+.086*sin(4.13*a.y+1.5)-.019*sin(15.6*a.y));
        float fin=smoothstep(-.023,.048,rim);
        float waist=u-.203-.139*a.y-.044*sin(7.61*a.y);
        float vein=1.-smoothstep(.001,.017+.023*smoothstep(.21,.54,a.y),abs(waist+.072*grain));
        float merging=smoothstep(-.023,.22,wide+.47*speck-.21*flake);
        float stem=1.-smoothstep(.0,.026,abs(u-.68+.161*a.y+.094*grain+.043*cos(9.84*a.y)));
        float dotFat=(1.-smoothstep(.02,.16,strands.g))*(1.-smoothstep(.022,.12,pulse.g));
        fat=clamp(1.-fin+(.386+.522*merging)*vein+(.264+.594*merging)*stem+.727*dotFat,.0,1.);
        float light=smoothstep(-.309,.397,.64*wide+.592*grain+.122*speck+.093*sin(15.87*a.x+3.6*a.y));
        vec3 lean=mix(vec3(.371,.053,.044),vec3(.849,.201,.103),light);
        vec3 web=mix(vec3(.97,.571,.375),vec3(.991,.961,.797),.54+.675*w);
        vec3 pink=mix(lean,web,fat);
        diffuseColor.rgb=mix(diffuseColor.rgb,pink,.795)*(1.+.18*grain+.12*flake-.103*pore);
        float overlap=smoothstep(.888,1.,abs(a.y*2.-1.));
        diffuseColor.rgb*=(1.-.18*overlap)*(.781+.219*smoothstep(.63,6.97,melonP.y));
        wet=smoothstep(-.211,.27,wide-.23*speck+.38*flake)*.66+.134;
        roughnessFactor+=.069*speck-.125*wet-.066*fat;
        heightMM=.154*wide+.053*grain+.034*speck+.071*fat-.033*pore;
      }
    `).replace("#include <normal_fragment_maps>",`
      vec3 ey=dFdy(-vViewPosition)*1000.,ex=dFdx(-vViewPosition)*1000.;
      vec3 aa=cross(ey,normal),bb=cross(normal,ex);
      float jac=dot(ex,aa);
      vec3 change=(dFdx(heightMM)*aa+dFdy(heightMM)*bb)*sign(jac)/max(abs(jac),.000001);
      normal=normalize(normal-change*inversesqrt(1.+7.74*dot(change,change)));
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(.016+.012*wet);
    `).replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        float axis=dot(nonPerturbedNormal,directionalLights[0].direction);
        float scatter=smoothstep(-1.,-.086,axis)*(1.-smoothstep(.0,.92,axis));
        vec3 peach=vec3(.201,.077,.014);
        vec3 muscleLight=mix(vec3(.238,.048,.027),vec3(.162,.109,.067),fat);
        outgoingLight+=scatter*(reflectedLight.indirectDiffuse+.163*diffuseColor.rgb)*(.492-.162*fat);
        outgoingLight+=mix(muscleLight,peach,isMelon)*smoothstep(.09,.96,-axis);
      #endif
      #ifdef ISLE_DINING
        vec3 guest=normalize(vViewPosition);
        vec3 ray=normalize((vec4(reflect(-guest,normal),0.)*viewMatrix).xyz);
        outgoingLight+=buffetFilm(ray,roughnessFactor)*(.473*wet+.073*fat);
      #endif
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38f_cured_melon"}function Ni(e,t,o){const a=t==="mango18";if(o<1||!a&&t!=="milkSnow18"&&t!=="flake18")return;e.envMapIntensity=a?.916:.703;const r=Ne();e.onBeforeCompile=s=>{const i=`varying vec3 shave; varying vec2 ripe;
`;s.uniforms.iceChart={value:r},s.uniforms.isDiced={value:+a},s.vertexShader=i+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      shave=position*1000.;ripe=uv;
    `),s.fragmentShader=i+`uniform sampler2D iceChart; uniform float isDiced;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 loc=vec2(shave.x+.596*shave.z,shave.y-.743*shave.z);
      vec4 flake=texture2D(iceChart,loc*.032);
      vec4 ice=texture2D(iceChart,vec2(shave.x-.554*shave.z+.273*shave.y,shave.y+.58*shave.z)*.051+vec2(.27,.46));
      float pulp=flake.r-.5;
      float granular=ice.g-.5;
      float dust=flake.a-.5;
      float pit=1.-smoothstep(.034,.236,flake.g+.217*granular);
      float cream=1.-isDiced;
      float coast=ripe.x+.142*pulp+.086*dust+.028*granular;
      float juice=smoothstep(-.031,.114,coast)*cream;
      float tint=smoothstep(-.118,.114,coast)*cream;
      float thin=clamp(ripe.y,.0,1.)*cream;
      float roughnessFactor=roughness;
      float heightMM=.0;
      if(isDiced>.5){
         float light=smoothstep(.032,.217,pulp-.261*granular);
         float damp=smoothstep(-.114,.14,.437*dust+granular);
         float skin=.048*dust+.031*granular;
         diffuseColor.rgb*=vec3(1.+.163*pulp,1.+.451*pulp,1.+.36*dust)*(1.+.084*granular-.069*pit);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.716,.145),.197*light);
         heightMM=.083*pulp+.577*skin-.021*pit;
         roughnessFactor+=.063*pulp-.084*damp+.071*dust-.061;
      }else{
         vec3 milk=diffuseColor.rgb*vec3(.99,.997,1.)*(1.+.199*granular+.136*dust-.112*pit+.184*pulp);
         vec3 gold=mix(vec3(1.,.692,.177),vec3(1.,.399,.007),.366+.611*juice);
         vec3 puree=gold*(1.+.162*granular+.146*pulp)*(.68+.32*diffuseColor.r);
         diffuseColor.rgb=mix(milk,puree,tint*.927);
         roughnessFactor=mix(roughness+.147*granular-.051*thin,.219+.112*dust,juice);
         heightMM=(.206*pulp+.178*granular+.078*dust-.093*pit)*(1.-.68*juice)+.063*tint;
      }
    `).replace("#include <normal_fragment_maps>",`
      vec3 ey=dFdy(-vViewPosition)*1000.,ex=dFdx(-vViewPosition)*1000.;
      vec3 aa=cross(ey,normal),bb=cross(normal,ex);
      float jac=dot(ex,aa);
      vec3 change=(dFdx(heightMM)*aa+dFdy(heightMM)*bb)*sign(jac)/max(abs(jac),.000001);
      normal=normalize(normal-change*inversesqrt(1.+6.4*dot(change,change)));
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(.014+.018*juice+.019*isDiced);
    `).replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        float halfLight=dot(nonPerturbedNormal,directionalLights[0].direction);
        float spill=smoothstep(-1.,-.193,halfLight)*(1.-smoothstep(.04,.81,halfLight));
        vec3 returnLight=reflectedLight.indirectDiffuse+.16*diffuseColor.rgb;
        outgoingLight+=returnLight*((.431+.31*thin)*spill+.099*thin);
        outgoingLight+=vec3(.217,.076,.011)*(isDiced+.471*tint)*smoothstep(.03,.9,-halfLight);
      #endif
      // Let the fresh cut and small pools of puree see the window.
      // The powder between them only receives diffuse bounce.
      vec3 guest=normalize(vViewPosition);
      vec3 ray=normalize((vec4(reflect(-guest,normal),0.)*viewMatrix).xyz);
      float graz=1.-abs(dot(normal,guest));
      float shine=(.386+.16*pulp+.204*granular+.21*graz)*(isDiced+.881*juice);
      #ifdef ISLE_DINING
        outgoingLight+=shine*buffetFilm(ray,roughnessFactor);
      #else
        float panel=pow(max(0.,dot(ray,normalize(vec3(-.62,.72,.32)))),46.);
        outgoingLight+=vec3(.946,.969,1.)*panel*shine*.47;
      #endif
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38f_shaved_milk"}const _t=new Map,H=512;function Gi(e){const t=e==="cocoa",o=e==="breadCrumb",a=e==="craquelin",r=e==="nougat";let s=428496;const i=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),f=new Float32Array(H*H),c=new Float32Array(H*H),l=a?[[640,2,5.92],[7812,.84,3.4],[17313,.59,2.5]]:r?[[57,6.5,13.9],[490,2.6,7.12],[5123,1,3.5]]:o?[[36,15,49],[155,5.2,23],[1940,1,8.21]]:t?[[87,6,18],[779,2,8.98],[4119,.81,5.15]]:[[54,7,21],[984,1.3,6.7],[2853,1,4.33]];for(const[p,u,g]of l)for(let d=0;d<p;d++){const m=i()*H,h=i()*H,v=u+(g-u)*i()**2,b=i()*6.28,x=Math.cos(b),y=Math.sin(b),C=v*(.93+.21*i()),M=v*(.52+.66*i()),k=Math.ceil(v*1.52),S=.44+.56*i();for(let T=-k;T<=k;T++)for(let L=-k;L<=k;L++){const P=(L*x+T*y)/C,D=(T*x-L*y)/M;let $=P*P+D*D;if($>2.2)continue;$*=1+.34*Math.sin(P*6+4.2*D+b)*Math.cos(D*4.6+b);const I=(Math.floor(m)+L+H)%H+(Math.floor(h)+T+H)%H*H,E=Math.max(0,1-$)**.43,W=Math.max(0,1-Math.abs(1-$)*2.7);f[I]=Math.max(f[I],S*E),c[I]=Math.max(c[I],W)}}const n=new Uint8Array(H*H*4);for(let p=0,u=0;p<H;p++)for(let g=0;g<H;g++,u++){const d=i()-.5+.33*Math.sin(g*.674+p*.29)*Math.abs(Math.cos(p*.673)),m=.884-f[u]*(a?.496:r?.607:o?.472:t?.871:.714)+.147*d+.19*c[u];n[4*u]=Math.min(255,Math.max(3,m*255)),n[4*u+1]=Math.min(255,Math.max(3,(m-.038*f[u])*255)),n[4*u+2]=Math.min(255,Math.max(3,(m-.081*f[u])*255)),n[4*u+3]=255}return n}function qa(e,t){if(_t.has(e))return _t.get(e);const o=new q(t||Gi(e),H,H);return o.wrapS=o.wrapT=G,o.generateMipmaps=!0,o.magFilter=U,o.minFilter=B,o.needsUpdate=!0,o.userData.shared=!0,o.anisotropy=4,_t.set(e,o),o}const Cn=()=>["breadCrumb","toastCut"].filter(e=>!_t.has(e));function Mn(e){for(const[t,o]of e)qa(t,o)}function Oi(e,t,o){["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(t)&&(e.roughness=t==="nougat"?.452:t==="cocoa"?.652:.724,e.envMapIntensity=.91,o>1&&(e.map=e.bumpMap=qa(t),e.bumpScale=t==="nougat"?57e-5:t==="craquelin"?69e-5:t==="cocoa"?59e-5:96e-5))}const Ki={lotusLeaf:[.21,.796,.063,.411,.331],socarrat:[.293,.638,.091,.246,.441],shari:[.196,.513,.116,.347,.264],stickyRice:[.151,.823,.164,.331,.217],bomba:[.17,.617,.173,.374,.293],riceJelly:[.19,.519,.179,.331,.183],starchThread:[.116,1.182,.037,.462,.316],curedYolk:[.33,.618,.084,.336,.141],aubergine:[.183,.821,.19,.512,.231],plumTomato:[.151,.947,.266,.471,.226],courgette:[.213,.762,.198,.49,.27],charPeel:[.177,.921,.083,.47,.316],piperade:[.171,.839,.139,.361,.217],poached:[.237,.752,.184,.316,.336],eggOil:[.113,1.393,.047,.459,.237],yolkLip:[.155,1.016,.132,.339,.041],matbucha:[.214,.892,.091,.347,.246],tomatoSkin:[.193,.913,.131,.321,.367],parsley:[.323,.493,.071,.261,.522],paprikaOil:[.141,1.17,.037,.341,.344],ironPan:[.438,.539,0,.281,.268],couscous:[.347,.561,.219,.308,.72],lambJus:[.158,.631,.051,.471,.43],lamb:[.253,.932,.083,.417,.522],lambCore:[.213,.819,.144,.473,.273],apricot:[.167,1.036,.188,.315,.41],onion:[.194,.915,.147,.467,.531],terracotta:[.229,.772,.031,.519,.451],gruyere:[.19,1.064,.071,.371,.354],stringCheese:[.171,1.128,.144,.489,.143],bechamel:[.187,.873,.239,.384,.291],floret:[.284,.541,.178,.432,.443],brassica:[.221,.635,.217,.417,.346],confitGarlic:[.173,1.162,.217,.53,.27],garlicThread:[.154,.871,.311,.465,.314],garlicCoat:[.276,.686,.177,.416,.41],potatoRind:[.254,.877,.078,.371,.672],potatoFlour:[.443,.273,.222,.255,.812],allium:[.207,.977,.132,.231,.661],diced:[.178,1.51,.071,.544,.316],lombarda:[.234,.927,.087,.443,.51],periostracum:[.233,.751,.013,.326,.527],motherPearl:[.182,1.23,.058,.481,.336],abalone:[.188,1.14,.097,.428,.344],octopus:[.208,1.18,.029,.434,.569],byssus:[.243,.751,.008,.219,.43],whelk:[.316,.654,.026,.28,.18],buccal:[.215,.939,.114,.497,.32],prawnShell:[.193,1.024,.106,.449,.316],prism:[.158,1.129,.161,.386,.228],prawn:[.217,.784,.236,.435,.36],valve27:[.35,.64,.011,.116,.12],meat27:[.266,1.19,.101,.272,.088],mantle27:[.251,1.117,.029,.197,.082],tab27:[.312,.968,.078,.196,.139],water27:[.085,1.61,.011,.196,.106],nacre:[.194,.861,.118,.311,.229],oyster:[.195,.94,.217,.338,.32],mantle:[.176,1.231,.193,.381,.376],gill:[.207,.86,.039,.423,.36],brine:[.123,1.691,.038,.39,.118],coral:[.179,.96,.161,.382,.287],adductor:[.189,1.12,.203,.338,.35],carapace:[.207,1.16,.011,.332,.613],legShell:[.229,1.09,.037,.386,.827],pearl:[.181,.88,.236,.491,.414],fibres:[.213,.972,.246,.454,.382],lobes:[.211,.943,.204,.46,.422],tomalley:[.231,.814,.039,.321,.85],opalescent:[.183,1.03,.151,.452,.247],puff:[.237,.827,.037,.281,.672],porcini:[.252,.714,.057,.342,.44],capSkin:[.21,.738,.023,.272,.385],veloute:[.218,.586,.164,.312,.471],basilOil:[.136,1.22,.018,.717,.172],xiaolong:[.186,1.096,.237,.526,.457],porkPaste:[.242,.69,.114,.411,.482],soupGold:[.171,.364,.023,.38,.18],soupFat:[.113,1.453,.061,.697,.139],wheat:[.44,.397,.041,.26,.762],sweetButter:[.253,.697,.146,.478,.36],butterOil:[.18,1.08,.135,.617,.34],honey:[.125,1.614,.074,.884,.149],burnish:[.218,.897,.013,.422,.63],silkBread:[.594,.092,.461,.23,.57],eggWash:[.295,.76,.083,.266,.637],lamella:[.479,.19,.104,.214,.72],bakedCustard:[.234,.744,.316,.388,.372],lemon:[.184,.961,.075,.466,.291],meringue:[.286,.476,.13,.331,.43],amande:[.495,.171,.094,.24,.839],sugarCrust:[.519,.217,.086,.23,.66],duckLean:[.357,.39,.126,.514,.34],cured:[.286,.711,.121,.49,.345],duckFat:[.236,.72,.18,.455,.485],honeySkin:[.193,.923,.054,.488,.41],figConserve:[.158,1.13,.136,.583,.271],raspberry:[.169,.934,.116,.526,.316],ume:[.228,.76,.193,.48,.376],cucumber:[.217,.864,.239,.391,.382],oilGland:[.371,.268,.037,.33,.34],lenticel:[.346,.317,.053,.29,.33],bundle:[.182,1.012,.139,.36,.49],succulent:[.218,.876,.136,.48,.46],ruby:[.167,.917,.123,.524,.32],pitaya:[.19,.97,.112,.69,.38],yellowRind:[.339,.287,.029,.12,.35],seedPip:[.264,.38,.017,.33,.41],confit:[.208,.62,.134,.369,.277],silkTofu:[.251,.693,.117,.417,.53],curd:[.341,.263,.079,.347,.26],goma:[.176,1.13,.079,.571,.23],seedOil:[.204,1.124,.077,.434,.264],snapChoco:[.447,.133,.014,.113,.881],sesameMilk:[.413,.328,.031,.179,.512],tahini:[.154,.852,.009,.52,.116],vesicle:[.164,1.127,.156,.576,.292],nectar:[.124,1.391,.086,.826,.158],adzuki:[.256,.81,.043,.38,.422],matcha:[.48,.367,.069,.37,.51],starch:[.565,.21,.131,.29,.73],milkIce:[.365,.47,.087,.41,.89],crystal:[.112,2.58,.05,1.6,.217],burnt:[.321,.434,.011,.32,.88],flan:[.254,.61,.118,.58,.24],caramel:[.133,1.43,.012,.92,.15],creme:[.257,.825,.101,.42,.34],mirror:[.128,1.28,.014,.61,.11],cheeseHeart:[.247,.69,.147,.425,.27],silken:[.32,.54,.076,.44,.41],avocado:[.294,.78,.049,.32,.81],crabSilk:[.267,.67,.087,.53,.42],mozza:[.223,1.65,.069,.66,.31],panna:[.185,1.86,.087,.71,.21],syrup:[.157,1.16,.014,.91,.17],ganache:[.162,.894,.008,.76,.11],mash:[.357,.51,.064,.43,.86],olive:[.197,.58,.032,.58,.17],yolk:[.17,1.12,.062,.64,.23],velvet:[.241,.7,.056,.47,.45],pulpJuice:[.186,.79,.072,.62,.42],lacquer:[.147,1.24,.043,.66,.2],vein:[.34,.41,.069,.51,.42]};function Ei(e,t){const o=Ki[t];if(!o)return;const[a,r,s,i,f]=o;e.roughness=a,e.envMapIntensity=.93,e.onBeforeCompile=c=>{c.uniforms.milk={value:[r,s,i,f]},c.vertexShader=`varying vec3 vFlow;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlow=position*1000.;`),c.fragmentShader=`uniform vec4 milk; varying vec3 vFlow;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float graz=1.-max(0.,dot(eye,normal));
      vec3 rv=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
      vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);
      // Columns and transoms break up the reflected edge of the window.
      float softness=clamp((roughnessFactor-.128)*.74,.017,.21);
      vec3 back=vec3(.89,.941,1.);
     #ifdef ISLE_DINING
      vec3 spec=buffetFilm(rv,roughnessFactor);
     #else
      vec2 w=vec2(rv.x,rv.y);
      vec2 uv=w+vec2(-.19,-.59);
      uv=mat2(.981,-.198,.198,.981)*uv;
      vec2 a=abs(uv);
      float pane=1.-smoothstep(.305-softness,.309+softness,a.x);
      pane*=1.-smoothstep(.18-softness,.186+softness,a.y);
      pane*=smoothstep(.19,.42,-rv.z);
      vec2 bar=vec2(abs(fract((uv.x+.16)*5.2)-.5)*.2,abs(uv.y-.053));
      pane*=.12+.88*smoothstep(-.012,.024+.32*softness,min(bar.x,bar.y));
      float high=pow(max(0.,dot(rv,normalize(vec3(-.47,.72,-.39)))),153.);
      float bounce=pow(max(0.,dot(rv,normalize(vec3(.84,.32,-.38)))),88.);
      float lamps=pow(max(0.,dot(rv,normalize(vec3(.16,.972,.18)))),348.);
      float arch=exp2(-abs(rv.y-.574-.026*sin(rv.x*21.21))/(.013+softness*.38))*smoothstep(-.17,.33,rv.x);
      float dotA=pow(max(0.,dot(rv,normalize(vec3(.61,.69,-.37)))),241.);
      float beam=exp2(-abs(rv.x+.745)/(softness*.32+.009))*smoothstep(.26,.53,rv.y);
      vec3 spec=back*(pane*.98+high*.94+bounce*.79)+vec3(1.,.921,.79)*(beam*.8+lamps*.86+arch*.59+dotA*.61);
     #endif
      // Forward scattering and a thin glint at grazing incidence. The
      // occlusion pass after lighting preserves contact at the foot.
      float softLit=.59+.38*dot(wn,normalize(vec3(-.76,.26,-.49)));
      float edge=pow(clamp(graz,0.,1.),3.83);
      outgoingLight+=diffuseColor.rgb*milk.y*vec3(1.,.84,.61)*(softLit+edge*.29);
      outgoingLight+=milk.x*(.42+edge*2.02)*spec+milk.z*edge*back*.187;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"isle38_scatter_coat_2"}const{sin:A,cos:N,sqrt:xe,abs:Le,exp:ft,min:nt,max:j,pow:kn,atan2:Sn,hypot:lt}=Math,et=Math.PI,Ve=2*et,_=(e,t=0,o=1)=>e<t?t:e>o?o:e,Pe=(e,t,o)=>e+(t-e)*o,X=e=>_(e)**2*(3-2*_(e)),zn=(e,t)=>Math.sign(e)*Le(e)**t;function ee(e=1){let t=e>>>0;return(o=0,a=1)=>{t=t+1831565813|0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),Pe(o,a,((r^r>>>14)>>>0)/4294967296)}}const go=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Wi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ct=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ze=(e,t,o)=>[Pe(e[0],t[0],o),Pe(e[1],t[1],o),Pe(e[2],t[2],o)],ao=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ro=e=>ct(e,1/(lt(...e)||1)),sa=(e,t,o)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o],Hi=(e,t)=>[N(t)*e[0]+A(t)*e[2],e[1],-A(t)*e[0]+N(t)*e[2]],Ua=(e,t)=>[e[0],N(t)*e[1]-A(t)*e[2],N(t)*e[2]+A(t)*e[1]],Yi=(e,t)=>[N(t)*e[0]-A(t)*e[1],A(t)*e[0]+N(t)*e[1],e[2]],ia=(e,[t=0,o=0,a=0])=>Hi(Ua(Yi(e,a),t),o);function na(e,t,o){return a=>Ze(Ze(e,t,a),Ze(t,o,a),a)}function Tn(e,t,o,a){const r=na(e,t,o),s=na(t,o,a);return i=>Ze(r(i),s(i),i)}const so=new Map;function Dt(e){return Array.isArray(e)?e:(so.has(e)||so.set(e,new Wa(e).toArray()),so.get(e))}const Xi=(e,t)=>ct(Dt(e),j(0,t)),Ji=(e,t,o)=>Ze(Dt(e),Dt(t),_(o)),_n=(e,t,o,a)=>ct(Ji(e,t,o),j(0,a)),Zi=(e,t,o=1)=>[e[0],e[1],e[2],o===1?t:Xi(t,o)],Ft=new Map,io=new Map;let no;const be=256;function Qi(){if(no)return no;const e=new Float64Array(be*be),t=ee(18849),o=i=>{const f=Float64Array.from({length:i*i},()=>t(-1,1)),c=new Int16Array(be),l=new Float64Array(be);for(let n=0;n<be;n++){const p=n*i/be;c[n]=Math.floor(p),l[n]=X(p-c[n])}return(n,p)=>{const u=c[n],g=(u+1)%i,d=c[p]*i,m=(c[p]+1)%i*i,h=l[n];return Pe(Pe(f[d+u],f[d+g],h),Pe(f[m+u],f[m+g],h),l[p])}},a=o(96),r=o(33),s=o(11);for(let i=0,f=0;i<be;i++)for(let c=0;c<be;c++)e[f++]=.42*t(-1,1)+.43*a(c,i)+.36*r(c,i)+.23*s(c,i);return no=e}function en(e,t){const o=Qi(),a=new Uint8Array(be*be*4);for(let r=0,s=0;r<o.length;r++){const i=o[r],f=e==="bake"&&i<-.52?.2:0,c=_(1-t*(.48-i*.58)-f);a[s++]=Math.round(255*_(c+.04*f)),a[s++]=Math.round(255*c),a[s++]=Math.round(255*_(c-.62*f)),a[s++]=255}return a}const Ba=(e,t)=>e==="bake"?e:t;function Ia(e,t,o){const a=Ba(e,t);if(Ft.has(a))return Ft.get(a);const r=new q(o||en(e,t),be,be);return r.wrapS=r.wrapT=G,r.generateMipmaps=!0,r.minFilter=B,r.magFilter=U,r.needsUpdate=!0,r.userData.shared=!0,Ft.set(a,r),r}function Fn(){return["gold","cream","wet","soft","bake","wafer","paper"].filter(e=>!Ft.has(Ba(e,it[e][3])))}function Ln(e){for(const[t,o]of e)Ia(t,it[t][3],o)}const it={...$a,...da,film96:[.168,0,18e-6,.017],puree91:[.33,0,47e-6,.143],virgin91:[.121,0,3e-6,.003],hull91:[.193,0,22e-6,.073],pea91:[.263,0,39e-6,.091],siuBark:[.158,0,114e-6,.194],siuLean:[.196,0,68e-6,.149],siuBone:[.297,0,173e-6,.139],siuFat:[.179,0,107e-6,.116],siuPlum:[.127,0,61e-6,.037],siuJus:[.122,0,7e-6,.021],turnipSilk:[.206,0,49e-6,.053],loBak:[.153,0,69e-6,.049],pan68:[.263,0,91e-6,.051],pulp68:[.226,0,57e-6,.051],shred68:[.185,0,51e-6,.051],malt68:[.112,0,19e-6,.058],shahe:[.412,0],prawn66:[.414,0],soy66:[.217,0],garoupa:[.183,0,103e-6,.072],fishFlake:[.118,0,41e-6,.057],fishRib:[.213,0,69e-6,.071],fishStock:[.124,0,4e-6,.039],chive64:[.186,0,39e-6,.071],garoupaWrap:[.179,0,93e-6,.068],chengFen:[.353,0],haMeat:[.396,0],haMince:[.549,0],bambooShoot:[.496,0],goldSand:[.371,0,22e-5,.141],thigh67:[.219,0,101e-6,.113],blackCap:[.164,0,47e-6,.097],stickyRice:[.164,0,68e-6,.039],bomba:[.181,0,67e-6,.049],riceJelly:[.161,0,31e-6,.031],starchThread:[.113,0,11e-6,.027],curedYolk:[.31,0,173e-6,.13],lotusLeaf:[.172,0,161e-6,.119],peaSkin:[.177,0,37e-6,.055],socarrat:[.224,0,103e-6,.101],mash90:[.549,0],snow90:[.439,0],cuke90:[.375,0],maiMince:[.56,0],wonton:[.44,0],tobiko:[.162,0],tobikoMembrane:[.092,0],beadLens:[.223,0],aubergine:[.178,0,53e-6,.13],plumTomato:[.139,0,32e-6,.091],courgette:[.193,0,34e-6,.09],charPeel:[.161,.036,73e-6,.136],piperade:[.174,0,77e-6,.162],oliveTrace:[.126,.014,11e-6,.022],poached:[.234,0,91e-6,.071],eggOil:[.107,.021,9e-6,.021],yolkLip:[.136,0,37e-6,.016],matbucha:[.172,0,236e-6,.172],tomatoSkin:[.183,.021,84e-6,.114],parsley:[.291,0,107e-6,.17],paprikaOil:[.137,.014,13e-6,.017],ironPan:[.451,.41,217e-6,.327],sourdough:[.671,0,361e-6,.274],toastEdge:[.523,0,328e-6,.166],couscous:[.342,0,79e-6,.12],lambJus:[.142,0,33e-6,.071],lamb:[.238,.023,231e-6,.131],lambCore:[.208,0,104e-6,.18],apricot:[.172,0,91e-6,.154],onion:[.171,0,87e-6,.15],terracotta:[.224,.051,144e-6,.134],belly:[.308,0],sashiCut:[.357,0,22e-6,.037],daikon:[.356,0,18e-6,.029],shoyu:[.159,0,9e-6,.036],kiln:[.277,.016,91e-6,.119],celadon37:[.251,0,67e-6,.147],shiso37:[.49,0,47e-6,.107],shari:[.198,0,17e-6,.028],broil:[.194,.038,172e-6,.11],unagiEdge:[.352,.018,219e-6,.156],kabaskin:[.257,.179,293e-6,.221],ikuraSkin:[.123,.019],ikuraCentre:[.352,0],gomaDry:[.432,0,63e-6,.079],eggTurn:[.373,0,121e-6,.121],quinoaHeart:[.179,0,24e-6,.061],quinoaGerm:[.239,0,19e-6,.047],kabocha:[.248,0,161e-6,.213],babySpinach:[.264,0,74e-6,.156],pepita:[.367,0,132e-6,.176],walnut:[.421,0,29e-6,.059],crystalCup:[.136,0],crystalRim:[.107,0],clarityLid:[.173,0],dashi:[.298,0,83e-6,.086],tetsu:[.221,0,138e-6,.113],masa:[.643,0,241e-6,.16],guac:[.274,0,147e-6,.119],cochinita:[.312,0,121e-6,.144],pappardelle:[.181,0,99e-6,.011],formaggio:[.423,0,419e-6,.151],tuber:[.271,0,167e-6,.091],panna:[.133,0,0],ribeye:[.212,0,22e-5,.084],primeBark:[.472,0,421e-6,.091],auJus:[.123,0,0],lipid:[.209,0,0],cornicione:[.498,0,367e-6,.093],pomodoro:[.144,0,128e-6,.093],filata:[.182,0,58e-6,.061],basilico:[.214,0,58e-6,.132],allium:[.139,.031,23e-6,.077],diced:[.267,0,68e-6,.071],lombarda:[.278,0,59e-6,.102],scaled:[.233,.417,93e-6,.314],kombu:[.159,.057,34e-6,.093],cedar:[.651,0,84e-6,.096],cured:[.289,0,71e-6,.091],kasanegi:[.227,0,72e-6,.084],shiso:[.421,0,209e-6,.251],leafVein:[.398,0],wasabi:[.489,0,243e-6,.261],porphyra:[.338,.097,368e-6,.222],butterPear:[.329,0,92e-6,.086],crabflake:[.272,0,143e-6,.121],kyuri:[.174,0,43e-6,.061],squidSkin:[.19,0,131e-6,.072],squidCore:[.174,0,84e-6,.061],squidFin:[.204,0,11e-5,.064],yuzuJus:[.101,0],celadon:[.161,.023,6e-5,.042],citrusOil:[.226,0,275e-6,.107],grapeHeart:[.282,0,118e-6,.145],grapeSkin:[.089,0],pressedGlass:[.081,.214],ponzu:[.137,.032],periostracum:[.26,.113,271e-6,.318],motherPearl:[.137,.176,151e-6,.106],abalone:[.194,0,132e-6,.123],octopus:[.211,0,281e-6,.271],byssus:[.238,.131,219e-6,.24],whelk:[.323,0,523e-6,.267],buccal:[.22,0,216e-6,.183],prawnShell:[.178,0,121e-6,.116],prism:[.182,0,78e-6,.093],prawn:[.227,0,118e-6,.094],calcite:[.586,0,.001196,.48],nacre:[.194,0,102e-6,.095],oyster:[.193,0,102e-6,.083],mantle:[.172,0,103e-6,.103],gill:[.217,0,162e-6,.141],brine:[.139,0,25e-6,.054],coral:[.165,0,241e-6,.131],adductor:[.231,0,127e-6,.079],isleTail:[.352,0,106e-6,.08],toastTail:[.364,0,68e-6,.069],isleSweet:[.323,0,73e-6,.073],carapace:[.335,0,142e-6,.14],legShell:[.241,0,462e-6,.197],pearl:[.22,0,144e-6,.12],fibres:[.24,0,167e-6,.13],lobes:[.303,0,74e-6,.09],tomalley:[.267,0,39e-5,.213],opalescent:[.178,0,118e-6,.12],walnut:[.394,0,519e-6,.226],puff:[.242,0,564e-6,.186],porcini:[.232,0,173e-6,.148],capSkin:[.247,0,21e-5,.16],veloute:[.227,0,113e-6,.073],herbChip:[.429,0,217e-6,.216],basilOil:[.137,0,17e-6,.083],xiaolong:[.224,0,107e-6,.047],porkPaste:[.248,0,216e-6,.123],scallion:[.279,0,97e-6,.112],soupGold:[.154,0,28e-6,.039],soupFat:[.121,0,13e-6,.018],wheat:[.462,0,592e-6,.252],sweetButter:[.253,0,152e-6,.063],butterOil:[.231,0,43e-6,.073],honey:[.127,0,14e-6,.043],burnish:[.364,0],meringue10:[.649,0],vermicelli10:[.527,0],marron10:[.336,0],eggWash:[.323,0,419e-6,.176],lamella:[.499,0,294e-6,.159],silkBread:[.672,0,262e-6,.161],bakedCustard:[.435,0],cutLemon:[.232,0],lemon:[.213,0,58e-6,.063],meringue:[.34,0,213e-6,.098],amande:[.497,0,443e-6,.159],sugarCrust:[.519,0,618e-6,.215],duckLean:[.367,0,177e-6,.193],cured:[.298,0,99e-6,.112],duckFat:[.235,0,93e-6,.103],honeySkin:[.219,0,342e-6,.217],figConserve:[.179,0,92e-6,.098],raspberry:[.204,0,124e-6,.097],slate:[.587,0,672e-6,.296],ume:[.213,0,159e-6,.098],cucumber:[.214,0,144e-6,.217],oilGland:[.358,0,46e-5,.17],lenticel:[.352,0,24e-5,.17],russet:[.621,0,53e-5,.189],bundle:[.231,0,182e-6,.17],succulent:[.224,0,17e-5,.081],ruby:[.175,0,16e-5,.073],pitaya:[.217,0,21e-5,.077],pith:[.638,0,719e-6,.256],yellowRind:[.331,0,551e-6,.186],seedPip:[.252,0,118e-6,.166],aril:[.138,0,26e-6,.089],confit:[.219,0,83e-6,.063],whey48:[.127,0,14e-6,.021],satinCup:[.239,.047,148e-6,.061],silkTofu:[.29,0,112e-6,.066],curd:[.341,0,187e-6,.114],goma:[.198,0,67e-6,.13],seedOil:[.253,0,34e-6,.06],snapChoco:[.513,0,467e-6,.24],sesameMilk:[.471,0,391e-6,.197],sesame:[.365,0,74e-6,.081],tahini:[.157,0,14e-6,.043],birch:[.531,0,129e-6,.084],stampedFoil:[.247,.663,854e-6,.27],granule:[.177,0],packedIce:[.263,0],rime:[.132,.031],dew:[.077,.011],tumbler:[.115,.021],vesicle:[.156,0,71e-6,.057],nectar:[.118,0,14e-6,.027],starch:[.618,0,325e-6,.124],matcha:[.502,0,499e-6,.164],adzuki:[.296,0,221e-6,.152],ham45:[.441,0],melon45:[.317,0],milkSnow18:[.528,0],flake18:[.519,0],mango18:[.339,0],milkIce:[.363,0,38e-5,.162],crystal:[.113,.061,48e-6,.12],burnt:[.335,0,342e-6,.314],breadFry:[.456,0,381e-6,.142],gruyere:[.211,0,213e-6,.191],stringCheese:[.18,0,37e-6,.057],bechamel:[.176,0,91e-6,.116],floret:[.283,0,347e-6,.232],brassica:[.268,0,193e-6,.117],confitGarlic:[.191,0,22e-6,.032],garlicThread:[.173,0,38e-6,.061],potatoRind:[.271,0,251e-6,.173],potatoFlour:[.426,0,299e-6,.178],garlicCoat:[.324,0,134e-6,.082],flan:[.243,0,66e-6,.043],caramel:[.135,0,16e-6,.012],creme:[.252,0,145e-6,.104],cheeseHeart:[.24,0,127e-6,.071],silken:[.29,0,233e-6,.113],mirror:[.125,0,8e-6,.016],crepeTop:[.506,0],crepeEdge:[.564,0],airy:[.482,0],fraise:[.341,0],rose1:[.43,0],whip:[.493,0],crepeBed:[.482,0],puffShell:[.632,0],biscuit:[.67,0],pistachio:[.487,0],nutPaste:[.365,0],avocado:[.313,0,457e-6,.129],crabSilk:[.245,0,259e-6,.128],mozza:[.282,0,61e-6,.038],panna:[.218,0,33e-6,.028],syrup:[.147,0],ganache:[.17,0,2e-5,.063],mash:[.41,0,67e-5,.213],velvet:[.269,0,107e-6,.11],pulpJuice:[.228,0,104e-6,.128],lacquer:[.155,0,8e-5,.059],vein:[.284,0,119e-6,.144],sashimi:[.226,0,198e-6,.127],fat:[.394,0,174e-6,.085],tare:[.148,0,79e-6,.096],nori:[.358,0,665e-6,.426],rice:[.367,0,112e-6,.102],chitin:[.336,0,19e-5,.179],seaMeat:[.387,0,172e-6,.119],butter:[.164,0,122e-6,.089],wrap:[.217,.155,75e-6,.062],cream:[.431,0,47e-5,.205],wafer:[.536,0,68e-5,.29],berry:[.141,0,21e-5,.123],pulp:[.217,0,21e-5,.186],dry:[.65,0,39e-5,.24],bake:[.56,0,49e-5,.31],soft:[.46,0,24e-5,.162],wet:[.329,0,19e-5,.131],glaze:[.16,0,95e-6,.085],gloss:[.13,0],silk:[.4,0],shell:[.34,0,15e-5,.145],kraft:[.81,0,47e-5,.294],paper:[.71,0,8e-5,.055],gold:[.26,.68,23e-6,.048],steel:[.21,.84],plate:[.19,0],foil:[.36,.78],matte:[.57,0],pet:[.095,.21],glass:[.085,.12],juice:[.17,0],fog:[.33,0],roe:[.13,0]},V={daikon:.49,hull91:.473,virgin91:.714,wrapCell:.078,squidFin:.627,yuzuJus:.452,soupGold:.894,soupFat:.718,honey:.581,butterOil:.619,aril:.324,satinCup:.176,tumbler:.092,rime:.167,dew:.161,tare:.63,butter:.78,pet:.122,glass:.16,juice:.67,fog:.35,roe:.29};V.consomme72=.317;V.film96=.067;V.testa96=.292;V.salt96=.737;V.ikuraSkin=.316;V.crystalCup=.071;V.crystalRim=.364;V.clarityLid=.138;V.whey48=.396;V.turnipSilk=.837;V.starchThread=.44;V.tobikoMembrane=.34;V.beadLens=.622;V.garlicCoat=.744;V.brine=.344;V.prism=.576;V.grapeSkin=.565;V.pressedGlass=.183;V.ponzu=.638;V.kombu=.364;V.flatCover=.074;V.oliveTrace=.487;const tn=typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope,la=tn?new Ha:null;function on(e,t=2){if(la)return la;const o=e==="maiMince"||e==="wonton"||yo(e)||To(e),a=t>1&&(it[e]?.[2]||o||["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(e)),r=e+":"+t;if(!io.has(r)){const[s,i,f=0,c=0]=it[e]||it.soft,l={vertexColors:!0,roughness:s,metalness:i,side:bo};a&&f&&(!Da(e)&&!Ta(e)&&!Sa(e)&&(l.map=l.bumpMap=Ia(e,c)),l.bumpScale=f),["glaze","gloss","plate","berry","wrap"].includes(e)&&(l.envMapIntensity=2.48),(e==="wet"||e==="shell")&&(l.envMapIntensity=1.56),(e==="gold"||e==="steel")&&(l.envMapIntensity=1.47),e in V&&(l.transparent=!0,l.depthWrite=!1,l.opacity=V[e],l.envMapIntensity=1.6);const n=new Ya(l);n.userData.shared=!0,n.name="食材 • "+e;const p={sashimi:1.22,tare:1.71,nori:.42,rice:.47,chitin:.72,seaMeat:.48,butter:1.7,wrap:1.63,pulp:1.5,berry:2.57,gloss:1.3,roe:2.3,glaze:1.42,wet:.7,gold:.72,steel:1.35,stampedFoil:1.586,plate:.7,shell:.87}[e];if(p&&(n.onBeforeCompile=u=>{u.uniforms.isleSheen={value:p},a&&f&&(u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+(.934-sampledDiffuseColor.g)*.67,.13,.69);`)),u.fragmentShader=`uniform float isleSheen;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 vr = normalize(vViewPosition);
          vec3 rw = normalize((vec4(reflect(-vr,normal),0.)*viewMatrix).xyz);
          float rim = pow(clamp(1.-abs(dot(normal,vr)),0.,1.),3.);
         #ifdef ISLE_DINING
          outgoingLight+=isleSheen*(.312+.77*rim)*buffetFilm(rw,roughnessFactor);
         #else
          float strip = exp(-pow(abs(rw.y-.638)*68.,2.))*smoothstep(-.27,.33,rw.x);
          float light0 = pow(max(0.,dot(rw,normalize(vec3(-.91,.7,.34)))),226.);
          float light1 = pow(max(0.,dot(rw,normalize(vec3(.85,.65,.35)))),107.);
          float light2 = pow(max(0.,dot(rw,normalize(vec3(-.4,.88,-.24)))),196.);
          vec3 windowFill = vec3(1.,.91,.78)*(strip*.17+light0*.89+light2*.38)+vec3(.8,.92,1.)*light1*.77;
          float polish=1.-smoothstep(.21,.64,roughnessFactor);
          outgoingLight += isleSheen*polish*((.54+rim)*windowFill+rim*.056);
          if(isleSheen>2.4){
            vec3 card=vec3(.36,.73,.57);
            float soft=pow(max(0.,dot(rw,normalize(card))),21.);
            float ridge=exp(-pow(abs(rw.y-.52)*43.,2.))*smoothstep(-.29,.48,rw.z);
            outgoingLight += vec3(1.,.85,.64)*(soft*.62+ridge*.81);
          }
         #endif
          #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_food_sheen"+(a&&f?"_wet":"")),e==="roe"&&(n.side=qt,n.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 V=normalize(vViewPosition);
          vec3 R=normalize((vec4(reflect(-V,normal),0.)*viewMatrix).xyz);
          float glint=pow(max(0.,dot(R,normalize(vec3(.79,.73,.27)))),89.);
          float key=pow(max(0.,dot(R,normalize(vec3(-.8,.72,.53)))),52.);
          float line=exp(-pow(abs(R.y-.63)*32.,2.))*smoothstep(-.26,.5,R.x);
          float rim=pow(1.-clamp(abs(dot(V,normal)),0.,1.),.84);
          float gleam=glint+line*.76+key*.98;
          outgoingLight+=vec3(1.,.87,.49)*(gleam*2.86+rim*.174);
          diffuseColor.a=clamp(.36+rim*.57+gleam*.46,.33,.96);
          #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_ikura"),(e==="cream"||e==="wafer")&&(n.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 lift=vec3(1.,.77,.62)*diffuseColor.rgb;
          float softness=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=lift*(.105+.085*softness);
          #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_whip"),(e==="glass"||e==="pet")&&(n.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 vClear = normalize(vViewPosition);
          vec3 rClear = normalize((vec4(reflect(-vClear,normal),0.)*viewMatrix).xyz);
          float rimClear = pow(clamp(1.-abs(dot(normal,vClear)),0.,1.),3.);
          float lightClear = exp(-pow(abs(rClear.y-.613)*41.,2.))*smoothstep(-.28,.41,rClear.x)
                          + exp(-pow(abs(rClear.x+.62)*26.,2.))*smoothstep(-.3,.48,rClear.y);
          outgoingLight = mix(outgoingLight*.82, vec3(.32,.61,.67), rimClear*.53)
                        + vec3(1.,.91,.78)*lightClear*1.9;
          diffuseColor.a = clamp(diffuseColor.a+.57*rimClear+.29*lightClear,.08,.91);
          #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_clear_food"),e==="aril"&&(n.side=Xa,n.envMapIntensity=.97,n.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 eye=normalize(vViewPosition);
          vec3 rw=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
          float rim=pow(1.-clamp(abs(dot(eye,normal)),0.,1.),1.943);
          float jewel=exp2(-abs(rw.x+.57)*35.)*smoothstep(.271,.49,rw.y);
          float dot0=pow(max(0.,dot(normal,normalize(vec3(-.41,.866,.29)))),93.);
          float left=pow(max(0.,dot(rw,normalize(vec3(-.72,.61,.31)))),127.);
          float right=pow(max(0.,dot(rw,normalize(vec3(.413,.78,-.523)))),103.);
          float rim2=exp2(-abs(rw.y-.653)*42.)*smoothstep(-.57,.49,rw.x);
          float spark=left*1.91+right*1.66+rim2*.911+jewel+dot0*.87;
          outgoingLight=outgoingLight*.673+diffuseColor.rgb*.257+vec3(1.,.719,.101)*rim*.361+vec3(1.,.966,.856)*spark*1.864;
          diffuseColor.a=clamp(.239+rim*.451+spark*.631,.198,.974);
          #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_golden_aril"),e==="satinCup"&&(n.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
             vec3 sight=normalize(vViewPosition);
             vec3 dir=normalize((vec4(reflect(-sight,normal),0.)*viewMatrix).xyz);
             float r=1.-clamp(abs(dot(sight,normal)),0.,1.);
             float edge=pow(r,1.87);
             float ray=pow(max(0.,dot(dir,normalize(vec3(.83,.5,.47)))),88.);
             float strip=exp(-abs(dir.x-.65)*29.)*smoothstep(.04,.31,dir.y);
             float window=pow(max(0.,dot(dir,normalize(vec3(-.43,.73,-.49)))),43.);
             float glint=window+strip*.72+ray*1.32;
             outgoingLight=mix(outgoingLight*.39,vec3(.17,.125,.094),edge*.73)+vec3(.91,.962,1.)*glint*.893;
             diffuseColor.a=clamp(.226+edge*.714+glint*.731,.195,.91);
             #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_satin_glass"),e in V&&(n.forceSinglePass=!0),Ei(n,e),aa(n,e),Si(n,e),e==="motherPearl"){const u=n.onBeforeCompile;n.onBeforeCompile=g=>{u(g),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
            float x38=length(vFlow.xz*vec2(.793,1.163));
            float y38=sin(vFlow.z*.673+x38*.571)+cos(vFlow.x*.41);
            float band38=dot(eye,normal)*13.3+.472*x38+.844*y38;
            float silver38=.15+.084*sin(6.6*x38+.338*y38);
            vec3 tint38=vec3(.978,1.,.987)+silver38*cos(band38+vec3(1.28,3.346,5.436));
            outgoingLight=mix(outgoingLight,outgoingLight*tint38,.61+.264*edge);
            #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_ear_shell"}if(e==="nacre"||e==="brine"){const u=n.onBeforeCompile;n.onBeforeCompile=g=>{u(g),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",e==="nacre"?`
             float fringe = dot(eye,normal)*9.3+vFlow.y*.21;
             vec3 pearl = vec3(.95,.98,1.)+.116*cos(fringe+vec3(.7,2.37,3.86));
             outgoingLight=mix(outgoingLight,outgoingLight*pearl,.461+edge*.474);
             #include <opaque_fragment>
          `:`
             float gleam=dot(spec,vec3(.399,.288,.411));
             outgoingLight=mix(outgoingLight,outgoingLight*.672+vec3(.14,.105,.057),.46);
             diffuseColor.a=clamp(.257+.54*edge+.466*gleam,.23,.956);
             #include <opaque_fragment>
          `)},n.customProgramCacheKey=()=>"isle38_valve_"+e}if(e==="honey"){const u=n.onBeforeCompile;n.onBeforeCompile=g=>{u(g),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
              float sugarRim = pow(1.0-clamp(dot(eye,normal),0.,1.),2.);
              float transmission = clamp(1.0-diffuseColor.g*.74,0.6,1.0);
              float freshLight = clamp(dot(spec,vec3(.91,.96,.737)),0.,1.);
              diffuseColor.a = clamp((.516+sugarRim*.211)*transmission + .533*freshLight,.398,.984);
              outgoingLight *= vec3(.973,.927,.75);
              outgoingLight += vec3(.96,.621,.31)*sugarRim*.114;
              #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"isle38_honey_glaze"}Oi(n,e,t),Cr(n,e,t),Vi(n,e),Ni(n,e,t),Ri(n,e,t),Fi(n,e,t),ji(n,e,t),Ii(n,e,t),Pi(n,e,t),Mi(n,e,t),gi(n,e,t),rr(n,e,t),br(n,e,t),mr(n,e,t),xi(n,e,t),wi(n,e,t),Qs(n,e,t),$s(n,e,t),Us(n,e,t),Is(n,e,t),Vs(n,e,t),Ns(n,e,t),ds(n,e,t),Yr(n,e,t),ns(n,e,t),Ps(n,e,t),Pr(n,e,t),Fs(n,e,t),qr(n,e,t),xs(n,e,t),Ms(n,e,t),Ts(n,e,t),Hs(n,e,t),Js(n,e,t),li(n,e,t),ti(n,e,t),cr(n,e,t),Ys(n,e,t),e==="wrapCell"&&(aa(n,"pressedGlass"),n.customProgramCacheKey=()=>"qy_38_soft_cello"),Es(n,e,t),zi(n),Tr(n,e,t),n.map&&n.map!==l.map&&n.map===n.bumpMap&&n.map.colorSpace===ua&&(n.userData.reliefField=!0),io.set(r,n)}return io.get(r)}class an{constructor(t,o){this.kind=t,this.part=o,this.xyz=[],this.rgb=[],this.uv=[],this.ix=[]}push(t,o){let[a,r,s,i=o,f=1]=t;const c=Dt(i);this.xyz.push(a*.001,r*.001,s*.001),this.rgb.push(c[0]*f,c[1]*f,c[2]*f),(yo(this.kind)||To(this.kind))&&(this.fresh??(this.fresh=[])).push(t[7]??c[3]??.25,t[8]??c[4]??.34,t[9]??c[5]??.91,t[10]??c[6]??0),this.kind==="crepeBed"&&(this.fruit??(this.fruit=[])).push(t[7]??0,t[8]??0,t[9]??1,t[10]??0),this.kind==="maiMince"&&c.length>8?this.uv.push(c[7],c[8]):this.kind==="haMince"?this.uv.push((s+.37*a)*.061,(r-.217*a)*.068):this.uv.push(t[5]??(a+.36*s-.127*r)*.026,t[6]??(r-.63*s+.22*a)*.026),(this.kind==="maiMince"||this.kind==="wonton")&&(this.steam??(this.steam=[])).push(t[7]??c[3]??.17,t[8]??c[4]??.213,t[9]??c[5]??.571,t[10]??c[6]??0),this.kind==="maiMince"&&((this.filling??(this.filling=[])).push(c[9]??0,c[10]??0,c[11]??0,c[12]??.41),(this.sliver??(this.sliver=[])).push(c[13]??0)),this.kind==="belly"&&(this.belly??(this.belly=[])).push(t[7],t[8],t[9],t[10]),(this.kind==="ribeye"||this.kind==="primeBark")&&(this.sections??(this.sections=[])).push(t[7]??.047,t[8]??.146,t[9]??.57,t[10]??.41)}build(t){const o=new Ga;if(o.setAttribute("position",new Me(this.xyz,3)),o.setAttribute("color",new Me(this.rgb,3)),o.setAttribute("uv",new Me(this.uv,2)),o.setIndex(this.ix),o.computeVertexNormals(),this.fruit&&o.setAttribute("cutFlesh",new Me(this.fruit,4)),this.fold&&(o.userData.fold=this.fold),this.drape&&(o.userData.drape=this.drape),this.kind==="guac"&&t===2&&o.setAttribute("pressed59",new Oa(new Uint8Array(this.xyz.length/3),1,!0)),this.yolk&&(o.userData.yolk=this.yolk),this.grids&&this.ix.length>=12540&&(o.userData.patchLayout=new Uint32Array(this.grids)),t===2&&["puree91","pea91","hull91","virgin91"].includes(this.kind)){const r=this.kind==="virgin91"?[.273,.61,.29,1]:[.614,.213,.197,.893],s=this.meal||new Float32Array(this.xyz.length/3*4);if(!this.meal)for(let i=0;i<s.length;i++)s[i]=r[i%4];o.setAttribute("meal91",new Me(s,4))}if(this.fresh&&o.setAttribute("freshSurface",new Me(this.fresh,4)),(this.steam||this.fresh)&&t===2&&o.setAttribute("foodOrigin",o.attributes.position.clone()),this.filling&&o.setAttribute("filling65",new Me(this.filling,4)),this.sliver&&o.setAttribute("leanHeight",new Me(this.sliver,1)),this.steam&&o.setAttribute("steam65",new Me(this.steam,4)),this.belly&&o.setAttribute("myotome",new Me(this.belly,4)),this.sections&&o.setAttribute("section49",new Me(this.sections,4)),t===2&&this.kind==="stickyRice"){const r=this.grain??new Uint8Array(4*this.xyz.length/3).fill(161);o.setAttribute("grain67",new Ka(r,4,!0))}const a=new Ea(o,on(this.kind,t));return a.receiveShadow=!0,a.castShadow=!(this.kind in V)&&t>=1,a.name=this.kind,this.part>=0&&(a.userData.part=this.part),this.kind in V&&(a.renderOrder=this.kind==="juice"?2:this.kind==="pressedGlass"?5:this.kind==="grapeSkin"?4:3),a}}const Ge={wrapCell:"glass",pressedGlass:"glass",ponzu:"juice",aril:"juice",satinCup:"glass",tumbler:"glass",rime:"glass",dew:"glass",gold:"gold",steel:"gold",foil:"gold",glass:"glass",pet:"pet",fog:"glass",juice:"juice"};for(const e of["crystalCup","crystalRim","clarityLid"])Ge[e]=e;Ge.kombu="juice";Ge.flatCover="glass";Ge.consomme72="juice";Ge.film96="glass";Ge.testa96="dew";const rn={sashimi:"wet",fat:"silk",tare:"juice",nori:"wet",rice:"silk",chitin:"wet",seaMeat:"wet",butter:"juice",wrap:"wet",pulp:"wet",cream:"silk",wafer:"silk",berry:"wet",dry:"matte",bake:"matte",soft:"silk",shell:"silk",paper:"matte",wet:"wet",glaze:"wet",gloss:"wet",plate:"wet",steel:"gold",foil:"gold"};class sn{constructor(t={},o=2,{name:a=""}={}){this.item=t,this.detail=o,this.hi=o>=2,this.mid=o>=1,this.seed=(t.seed??91)>>>0,this.rand=ee(this.seed),this.removed=t.removed??[],this.step=t.step||0,this.progress=t.progress||0,this.root=new Fo,this.root.name=a||"isle38_food_"+String(t.id||0).padStart(3,"0"),this.motionSurfaces=this.hi&&_r(t.id),this.buckets=new Map,this.partId=-1,this.pose=null}n(t,o,a){return this.hi?a:this.mid?o:t}at(t=0){return _(this.step+this.progress-t)}has(t){return!this.removed.includes(t)}part(t,o){if(!this.has(t))return;const a=this.partId;this.partId=t,o(t),this.partId=a}place(t,o){const a=this.pose;this.pose=a?r=>a(t(r)):t,o(),this.pose=a}offset(t,o){this.place(a=>go(a,t),o)}bucket(t){this.mid?this.hi||(t=rn[t]||t):t=Ge[t]||"silk";const o=this.partId,a=t+"_"+o;let r=this.buckets.get(a);return r||this.buckets.set(a,r=new an(t,o)),r}patch(t,o,a,r,s,i=!1,f=!1){const c=this.bucket(t),l=a+(i?0:1),n=r+(f?0:1),p=c.xyz.length/3;this.motionSurfaces&&this.motionSurfaces.has(t)&&Fr(c,a,r,i,f,p);for(let u=0;u<n;u++)for(let g=0;g<l;g++){const d=s(g/a,u/r,g,u);if(this.pose){const m=this.pose(d);c.push(d.length>7?[m[0],m[1],m[2],...d.slice(3)]:[m[0],m[1],m[2],d[3],d[4],d[5],d[6]],o)}else c.push(d,o);if(g<a&&u<r){const m=p+u*l+g,h=g+1===l?m+1-l:m+1,v=u+1===n?(1-n)*l:l;c.ix.push(m,h,m+v,h,h+v,m+v)}}}lathe(t,o,a,r,s=this.n(10,18,40),i={}){const{a:f=0,span:c=Ve,scaleZ:l=1,mod:n=null,seal:p=!1}=i,u=Le(c)>=Ve-1e-5,g=(d,m)=>{const[h,v,b=1,x=o]=r[m];let y=[h*N(d),v,h*A(d)*l,x,b];return n&&(y=n(y,d,m,h,v,b)),y[0]+=a[0],y[1]+=a[1],y[2]+=a[2],y};if(this.patch(t,o,s,r.length-1,(d,m,h,v)=>g(f+d*c,v),u),!u&&p)for(const d of[f,f+c]){const m=r.length-1;this.patch(t,o,1,Math.ceil(m/2),(h,v,b,x)=>g(d,b?m-x:x))}}egg(t,o,a,r,s=null,i=this.n(6,10,16),f=this.n(4,6,10),c=null){const[l,n,p]=a,[u,g,d]=r;this.patch(t,o,i,f,(m,h)=>{const v=m*Ve,b=(h-.5)*et;let x=[u*N(v)*N(b),g*A(b),d*A(v)*N(b)];return s&&(x=ia(x,s)),x[0]+=l,x[1]+=n,x[2]+=p,c?c(x,m,h):(x.push(o,.82+.18*X(h*1.8)),x)},!0)}tube(t,o,a,r,s=this.n(4,8,16),i=this.n(4,5,7),f={}){const{up:c=[0,1,0],mod:l=null,arc:n=Ve,start:p=0,cap:u=!1,loop:g=!1}=f,d=Array.from({length:s+1},(b,x)=>a(x/s)),m=[];let h;for(let b=0;b<=s;b++){const x=b/s,y=ro(Wi(d[b===s?g?1:s:b+1],d[b===0?g?s-1:0:b-1]));let C=ao(y,h||c);lt(...C)<1e-4&&(C=ao(y,Le(y[2])<.95?[0,0,1]:[1,0,0])),C=ro(C);const M=ro(ao(C,y));h=M;const k=typeof r=="function"?r(x,b):r,[S,T]=Array.isArray(k)?k:[k,k];m.push([ct(C,S),ct(M,T)])}const v=(b,x,y,C)=>{const M=p+b*n,[k,S]=m[C],T=sa(sa(d[C],k,N(M)),S,A(M));return l?l(T,x,M,C,y,d[C],k,S):T};if(this.patch(t,o,i,s,v,Le(n)>=Ve-1e-5,g),u&&!g)for(const b of[0,s])this.patch(t,o,i,1,(x,y,C,M)=>M?v(x,b/s,C,b):d[b],Le(n)>=Ve-1e-5)}line(t,o,a,r,s,i=this.n(4,6,10),f=!0){this.tube(t,o,c=>Ze(a,r,c),s,1,i,{cap:f})}box(t,o,a,r,s=2,i=null,f=this.n(1,2,4),c=null){const[l,n,p]=r,u=nt(s,n*.49,c??1.5),g=u>0&&this.mid?[[-n*.5,u,.74],[-n*.5+u,0,.9],[n*.5-u,0,1],[n*.5,u,1]]:[[-n*.5,0,.83],[n*.5,0,1]];this.patch(t,o,4*(f+1),g.length+1,(d,m,h,v)=>{let[b,x,y]=g[_(v-1,0,g.length-1)],[C,M]=Aa(l-2*x,p-2*x,j(.001,s-x),h,f);(!v||v===g.length+1)&&(C=M=0);const k=i?ia([C,b,M],i):[C,b,M];return Zi(go(a,k),o,y)},!0)}finish(){const t=new Map;for(const o of this.buckets.values()){if(!o.ix.length)continue;const a=o.build(this.detail);if(this.polishedDome&&o.kind==="gloss"||o.kind==="mirror"){const r=a.geometry.attributes.position,s=a.geometry.attributes.normal;for(let i=0;i<r.count;i++){const f=r.getX(i),c=(r.getY(i)-.00546)*1.068,l=r.getZ(i),n=lt(f,c,l)||1,p=s.getX(i)*f+s.getY(i)*c+s.getZ(i)*l>0?1:-1;s.setXYZ(i,p*f/n,p*c/n,p*l/n)}}if(o.part<0)this.root.add(a);else{let r=t.get(o.part);r||(r=new Fo,r.name="可食部分 "+o.part,r.userData.part=o.part,this.root.add(r),t.set(o.part,r)),r.add(a)}}return this.buckets.clear(),this.root}}function Aa(e,t,o,a,r){const s=Math.floor(a/(r+1)),i=(s+a%(r+1)/r)*et*.5;return o=nt(o,e*.499,t*.499),[(s===0||s===3?1:-1)*(e*.5-o)+o*N(i),(s<2?1:-1)*(t*.5-o)+o*A(i)]}function Pn(e,t,o,a=0,r=1.65,s=5,i=15644259){e.box("gold",i,[0,a+r*.5,0],[t,r,o],s,null,e.n(1,3,6),.43),e.hi&&e.patch("gold",16770730,32,2,(c,l,n,p)=>{const u=[.3,.55,.9][p],[g,d]=Aa(t-u*2,o-u*2,s-u,n,7);return[g,a+r+(p===1?.135:0),d]},!0)}function Dn(e,t,o=0,a=7,r=16774888,s=1,i=14199922,f=0,c=e.n(12,24,48)){const l=[[0,.7,.8],[t*.48,.7],[t*.49,0,.6],[t*.56,0,.74],[t*.565,1.15,.88],[t*.74,1.8,.8],[t*.97,a-2,.97],[t,a-.6,1],[t*.985,a,1],[t*.95,a,1],[t*.84,a*.6,1],[t*.71,3,.96],[t*.65,2.9,.87],[0,2.9,.9]];f&&e.mid&&l.splice(13,1,[t*.54,2.9,.811],[t*.44,2.9,.629],[t*.33,2.9,.441],[t*.17,2.9,.31],[0,2.9,.277]),e.lathe("plate",r,[0,o,0],e.mid?l:[l[0],l[3],l[7],l[9],l[12],l[13]],c,{scaleZ:s}),i&&e.mid&&e.lathe("gold",i,[0,o,0],[[t*.952,a+.02],[t*.968,a+.02]],e.n(12,24,48),{scaleZ:s})}function $n(e,t,o,a=1,r=1){e.egg("glaze",t,o,[a,.45*a*r,a*.84],null,e.n(4,5,8),e.n(2,3,4))}function qn(e,t,o,a=1,r=null){e.egg("dry",t,o,[a,.75*a,a*.87],r,4,3)}function Un(e,t,o="附属件",a){const r=new sn(e.item,e.detail);t(r);const s=r.finish();return s.name=o,a&&(s.userData.handle=a),e.root.add(s),s}function Bn(e,t){const o=e.root.userData.setProgress;e.root.userData.setProgress=a=>{o&&o(_(a)),t(_(a))},t(e.progress)}function In(e,t,o=[0,0,0]){return e.position.set(t[0]*.001,t[1]*.001,t[2]*.001),e.rotation.set(...o,"YXZ"),e}function nn(e){const t=[];return e.traverse(o=>{if(!o.geometry)return;const a=o.geometry,r=a.getAttribute("position");r.setUsage(Ja),t.push([a,r,r.array.slice()])}),o=>{for(const[a,r,s]of t){for(let i=0,f=0;i<r.count;i++,f+=3){const c=o(s[f]*1e3,s[f+1]*1e3,s[f+2]*1e3,i);r.setXYZ(i,c[0]*.001,c[1]*.001,c[2]*.001)}r.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere(),a.computeBoundingBox()}}}function An(e,t,o,a=1){const r=nn(e);return s=>{const i=Pe(-t-.8,t+1,s);r((f,c,l)=>{const n=i-a*f;if(n<=0||s===0)return[f,c,l];const p=_(s*5),u=10.2-.038*n,g=n/u,d=.54*A(l*.49+n*.31)*X(n*.083),m=i-u*A(g)+(c-o)*A(g),h=o+u*(1-N(g))+(c-o)*N(g)+d;return[Pe(f,a*m,p),Pe(c,h,p),l+.61*A(n*.22)*p]})}}function jn(e,t,o,a=1,r=16239474,s=5272414){const i=()=>{const f=(c,l,n)=>[c*a,l*a,n*a];e.egg("silk",r,f(-.75,2.06,.05),f(3.21,3.21,.16),null,e.n(5,9,15),e.n(3,4,5));for(let c=0;c<3;c++)e.tube("silk",s,l=>f((l-.5)*(c?12:15),-1.04-c*1.74+1.09*A(l*Ve+.6*c),.33),.45*a,e.n(5,9,14),4)};e.place(f=>go(t,Ua(f,-et/2)),i)}function Vn(e,t,o,a){e.patch("foil",a,e.n(2,6,12),e.n(2,5,9),(r,s)=>{const i=A(et*r);return[-t+3.93-(10.43+3*i)*s,o+.14+s*s*2.1,(r-.5)*15.21,a,.91+.08*A(r*23)]}),e.mid&&e.tube("soft",16774860,r=>[-t-5.6,1.23+o,5.1*(r-.5)],.32,4,4)}const{exp:ln,abs:cn,cos:ca,max:fn,min:un}=Math,Y=e=>ln(-e*e),ja=e=>fn(0,un(1,e)),R=e=>(e=ja(e),e*e*(3-2*e));function Rn(e,t,o,a=!1){const r=R(.64+1.07*o),s=1-r,i=e+.021*t*o;if(a)return .613*R((t-.184)*1.5)*Y((e-.61+.088*o+.057*o*o)/.019)+r*(.82*Y((i-.289-.091*t)/.028)*R(.56+.78*t)+Y((i-.57-.104*t+.045*t*t)/.018)*R(1.22-1.06*t)+.77*Y((i-.825-.081*t)/.023)*R(.79+.69*t))+s*(.93*Y((i-.412+.084*t)/.027)+Y((i-.704-.14*t)/.022)*R(.93-t));const f=R((t-.06)*1.31),c=.94*Y((e-.604-.148*o-.074*o*o)/.027)*R(.92-.65*o)+.81*Y((e-.319-.086*o-.067*o*o)/.022)*R(.74+o)+.67*Y((e-.87+.066*o+.055*o*o)/.018)*R(.81-.89*o);return f*c+r*(.64*Y((i-.241+.092*t)/.023)*R(1.14-1.2*t)+Y((i-.466+.123*t-.052*t*t)/.026)*R(.65+.91*t)+.91*Y((i-.779+.118*t-.066*t*t)/.019)*R(1.22-.97*t))+s*(.76*Y((i-.326+.103*t)/.031)*R(1-.71*t)+.96*Y((i-.635+.082*t)/.024)*R(.46+.88*t))}function Nn(e,t,o,a,r){const s=w(e*8.4,t*2.55,o*3.75),i=w(e*19.8+.92*s,t*8.8,o*5.57),f=w(e*59.2,t*18.9,o*16.3),c=e+.026*s+.014*i,l=r?.48+.22*ca(5.7*c):.32-.26*ca(7.5*c),n=R((l-t+.33*s+.155*i)*3+.44),p=Y((t-.714-.15*i)/.137)*R(.27+.64*o)*R(1.1-cn(c-.688)*5),u=R(.15+(.815-c)*3)*R((c-.12)*4)*R(.88-t+.41*i+.28*s),g=Y(r?(c-.672)/.21:(c-.373)/.198),d=n*(.43+.34*s+.27*i+.11*f+.26*g)+.32*u+.56*p,m=R((.95-e)*17)*R((e+.01)*8),h=ja((d+.63*a*R(1.22-t+.44*i))*m),v=.907+.103*s+.079*i+.031*f-.178*a,b=h*h;return[(.995-(r?.054:.147)*b)*v,(.816-(r?.582:.644)*h-.057*b)*v,(.688-(r?.548:.584)*h-.044*b)*v]}function Gn(e){const t=a=>a.name==="isleTail"||a.name==="isleSweet"||a.name==="toastTail",o=a=>a.userData.part<3&&["butterOil","herbChip","bake"].includes(a.name)||a.parent?.name==="一滴柠檬";e.userData.reviewCut=a=>Za(e,r=>t(r)||o(r),a,r=>t(r)?({color:s,uv:i},f,[c,l])=>{const n=w(c*.33,l*.51,24),u=.941+.078*w(c*.16,l*.12,4)+.052*n;s.buf.splice(f*3,3,u,.846*u,.738*u),i&&i.buf.splice(f*2,2,c*.026,l*.032)}:!1)}export{In as $,j as A,on as B,Zi as C,sn as D,_n as E,go as F,Hi as G,Ua as H,ct as I,X as J,Ze as K,_ as L,Le as M,Pe as N,lt as O,et as P,ft as Q,Un as R,nn as S,Ve as T,Bn as U,nt as V,Xi as W,ao as X,sa as Y,zn as Z,kn as _,mo as a,Wi as a0,jn as a1,xe as a2,Yi as a3,ro as a4,na as a5,Pn as a6,qn as a7,Dn as a8,Tn as a9,Sn as aa,Aa as ab,Dt as ac,Gn as ad,Nn as ae,Rn as af,Vn as ag,An as ah,$n as ai,vn as aj,Ui as ak,ye as al,ia as am,gn as an,zi as ao,Ne as b,ar as c,lr as d,Ln as e,Mn as f,vr as g,js as h,Bi as i,bs as j,mn as k,Fn as l,bi as m,wn as n,hn as o,yn as p,Cn as q,bn as r,pr as s,dn as t,xn as u,w as v,ee as w,Ji as x,N as y,A as z};
