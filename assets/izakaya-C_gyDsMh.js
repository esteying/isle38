import{aM as N,cF as _a,aN as ce,cc as E,ai as K,ce as je,bT as Y1,cG as J1,cH as Z1,a7 as Lt,cf as ro,bO as Wo,cI as La,cJ as Da,aR as $a,a3 as Pa,aU as dt,aj as Xo,a4 as Dt,a5 as xe,cK as qa,az as $t,bk as Aa,aK as Vo,aw as Ua,ab as Io,aa as eo,aP as Ba,ah as ja,ad as p1,cd as Va}from"./section-BBoycg0s.js";import{n as k,f as Ee,b as q,r as Ge,m as Q1,d as ea,c as Ia,s as Ra,t as Oa,a as ta}from"./tail-xiEOQpVZ.js";const{min:Ha,max:Qt,cos:Ro,sin:Ue,abs:Ct,sqrt:Na,PI:Ka}=Math,zt=e=>Ha(1,Qt(0,e));function Xe(e){const t=zt(e);return t*t*(3-2*t)}const Ea=[.062,.262,.493,.695,.886],Ga=[.0121,.0161,.0147,.0119,.0088];function Wa(e,t,o){const a=.77+.154*o+.21*t,r=.012*Ue(o*2.44-t*2.73)+.0051*Ue(4.81*t+o*5.42),f=t-.513+.297*o,n=Na(f*f+.026)-.42;let l=0,s=10,c=0;for(let i=0;i<5;i++){const p=.097+.024*Ue(i*1.59),u=Ea[i]+r+(.11-.008*i)*o-n*p+.043*(t-.15)*(i-1.83)+.012*Ue(t*3.133+o*2.71+i*4.57),m=e-u,g=Ga[i]*(.744+.223*a+.296*Ue(o*3.13+t*2.776+i*2.39)+.308*t*t),d=Ct(m)/g,h=Xe((1.336-d)*.91);l=Qt(l,h+.19*Xe((1.94-d)*1.11));const v=t*.833-o*.314;for(let y=1;y<=3;y++){const w=Ct(m-g-.0213*y*(.87+.157*Ue(t*4.39+i)+.094*Ro(o*3.66+2*y))),C=(1-Xe((w-83e-5)*224))*(.177+.188*(.5+.5*Ue(v*8.77+o*6.49+i*3+y)));l=Qt(l,C)}const b=Ct(m+g+.085*(v-.063)),x=Xe((v+.03)*6)*Xe((1.01-v)*4);l=Qt(l,(1-Xe((b-.0014)*189))*x*.517),d<s&&(s=d,c=Xe((1.38-d)*1.68)-.408*(1-Xe(Ct(d-1.21)*1.38)))}return[l,c]}const mt=1280,to=1024;let ie,ht=!1;const m1=(e,t)=>Math.sign(e)*Ct(e)**t;function Oo(e=mt,t=to){const o=new Uint8Array(e*t*4);for(let a=0,r=0;a<t;a++){const f=(a/t-.25)*2*Ka,n=m1(Ro(f),.522),l=m1(Ue(f),.463),s=Ro(f)*148,c=Ue(f)*148,i=.161*Ue(5*n+l*1.47);for(let p=0;p<e;p++,r+=4){const u=p/e,m=k(u*216,s*.94,c*.94),g=k(u*86,s*.179,c*.179),d=k(u*15,s*.054,c*.054),[h,v]=Wa(u+m*71e-5+g*.00205,n,l),b=Ya*(u*137-4.116*n-14.171*l+i+d*.794+g*.145),x=Ue(b)+.573*Ue(1.767*b+d*9.26),y=Xe((x-.35)*.713)*(.69+.32*g),w=k(171*u+4.446*l,12*n,19*l);o[r]=255*zt(.494+.221*v+.071*x+.158*m+.09*g+.057*d),o[r+1]=255*zt(h*.866+.244*y*(1-h)+.053*m+.056*w),o[r+2]=255*zt(.53+.207*d+.169*g+.112*w+.039*m+.066*y),o[r+3]=255*zt(.51+.176*m+.21*g+.172*w)}}return o}function nc(){return ie||ht?!1:(ht=!0,!0)}function ic(){ht&&(ht=!1,ie&&Ho(Oo()))}function Ho(e,t=mt,o=to){return t===mt&&(ht=!1),ie?(ie.image.width!==mt&&(ie.dispose(),ie.image={data:e,width:t,height:o},ie.needsUpdate=!0),ie):(ie=new N(e,t,o),ie.wrapS=_a,ie.wrapT=ce,ie.minFilter=E,ie.magFilter=K,ie.generateMipmaps=!0,ie.anisotropy=4,ie.needsUpdate=!0,ie.userData.shared=!0,ie)}function Xa(){return ie||(ht?Ho(Oo(mt/8,to/8),mt/8,to/8):Ho(Oo()))}const Ya=2*Math.PI;function Ja(e,t,o){if(!["belly","sashiCut","daikon","shoyu","kiln"].includes(t))return;const a=t==="belly"&&o===2,r=t==="sashiCut";e.envMapIntensity=t==="kiln"?1.19:1.69,a&&(e.map=e.bumpMap=Xa(),e.bumpScale=52e-6),e.onBeforeCompile=f=>{(t==="belly"||r)&&(f.vertexShader=`attribute float marinade;varying float soy;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
soy=marinade;`),f.fragmentShader=`varying float soy;
`+f.fragmentShader,f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",a?`
          vec4 fibre=texture2D(map,vMapUv);
          float fat=pow(smoothstep(.061,1.055,fibre.g),.734);
          vec3 flesh=mix(vec3(.789,.066,.011),vec3(1.,.306,.084),fibre.b);
          flesh*=.951+.107*fibre.a;
          flesh=mix(flesh,vec3(1.,.862,.729),fat);
          diffuseColor.rgb=flesh*diffuseColor.r;
       `:`#include <map_fragment>
 float fat=0.;`),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`
           #include <color_fragment>
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.39,.24,.116)+vec3(.024,.005,.002),soy);
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=mix(.149+.243*fat,.097,soy);
        `));const n=t==="belly"?.314:r?.218:t==="shoyu"?.16:t==="daikon"?.049:.032;f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 c=normalize(vViewPosition);
      vec3 env=normalize((vec4(reflect(-c,normal),0.)*viewMatrix).xyz);
      float rim=pow(max(0.,1.-abs(dot(c,normal))),2.17);
      float sheen=pow(max(0.,dot(env,normalize(vec3(.691,.811,.218)))),43.);
      float stripe=exp2(-abs(env.x+.544)*44.)*smoothstep(.292,.77,env.y);
      float softbox=pow(max(0.,dot(env,normalize(vec3(-.562,.811,.493)))),65.);
      float line=pow(max(0.,dot(env,normalize(vec3(-.882,.216,.57)))),261.);
      float flake=.97*sheen+3.811*stripe+softbox*2.721+line*4.391;
      ${a?"float win=exp2(-abs(env.y-.682)*19.)*smoothstep(-.16,.37,env.z);flake+=win*.824;flake*=.47+.749*fibre.a;flake*=1.-fat*.731;outgoingLight+=diffuseColor.rgb*vec3(.336,.23,.18)*(.71+rim*.76);":""}
      ${t==="daikon"?"outgoingLight+=vec3(.257,.249,.239)*diffuseColor.rgb;":""}
      outgoingLight+=vec3(1.,.978,.927)*(flake+rim*.723)*${n.toFixed(3)};
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_sashimi_"+t+o}const co=new Map;function Za(e){if(co.has(e))return co.get(e);const t=e===0?"crisp":e===1?"fibre":"other",o=512,a=o*o,r=new Float32Array(a),f=new Float32Array(a),n=W(961325);if(e===0)for(let c=0;c<4134;c++){const i=n(0,o),p=n(0,o),u=1.33+n()**3*8.31,m=n(.514,1.37),g=n(.223,.891),d=n(-.41,.53),h=Math.ceil(2.31*u);for(let v=Math.floor(p)-h;v<=p+h;v++)for(let b=Math.floor(i)-h;b<=i+h;b++){const x=(b+o)%o+(v+o)%o*o,y=ot(b-i+d*(v-p),(v-p)*m)/u;y>1.422||(r[x]=B(r[x],se(B(0,1-y*y))*g),f[x]=B(f[x],g*ve(-((y-.97)**2)*26.1)))}}const l=new Uint8Array(a*4);for(let c=0,i=0;c<o;c++)for(let p=0;p<o;p++,i++){const u=p/o,m=c/o,g=k(u*5.714,m*4.582,7.33),d=k(u*13.42,m*14.91,12.31),h=m+.0246*g+.0082*d+.0187*M(u*10.386+m*4.213),v=k(u*31.44,m*41.481,16.31),b=k(u*92.34,m*106.928,18.11),x=k(u*243,m*246,13.61);let y=.507+.127*g+.171*d+.117*v+.114*b+.106*x,w=.478+.236*g+.187*d+.21*v+.126*b+.155*x,C=.473+.193*v+.238*b+.197*x;if(t==="crisp"){const S=k(14.212*u+1.119*g,36.634*m+.917*d,12.74),z=V(1-H(S+.238)*5.46);y+=.386*r[i]-.447*f[i]-.127*z,w+=.31*r[i]-.287*f[i]-.171*z,C+=.281*f[i]+.129*z}else if(t==="fibre"){const S=k(7.711*u+.931*g,17.365*h,.703),z=k(19.374*u+1.273*S,51.674*h,22.337),T=k(29.327*u,118.316*h+.726*S,37.847),L=H(F(93.711*h+.496*S+.236*d))**24;y+=.221*S+.226*z+.201*T-.162*L,w+=.138*S+.283*z+.201*T+.277*L,C+=.487*z+.192*T}l[4*i]=255*D(y),l[4*i+1]=255*D(w),l[4*i+2]=255*D(C),l[4*i+3]=255*D(.518+.361*x+.181*b+.166*v)}const s=new N(l,o,o);return s.generateMipmaps=s.needsUpdate=s.userData.shared=!0,s.minFilter=E,s.magFilter=K,s.wrapS=s.wrapT=ce,s.anisotropy=4,co.set(e,s),s}function Qa(e,t,o){const a=["siuBark","siuLean","siuFat","siuBone","siuPlum","siuJus"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile;e.map=e.bumpMap=Za(te(2,a)),e.envMapIntensity=[1.46,1.16,1.4,1.03,1.52,1.38][a],e.onBeforeCompile=f=>{r(f);const n=[1.163,.881,1.126,.321,1.53,1.427][a];f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
       outgoingLight+=(sheenS*(.893+.291*fleckS+.321*wetS)+.063*rimS)*${n.toFixed(3)};
       outgoingLight+=diffuseColor.rgb*vec3(.131,.057,.037)*(.639+.347*charS);
       ${a>=4?`
          float sideWindow=pow(max(0.,dot(F38,normalize(vec3(-.724,.216,.516)))),103.);
          float narrow=exp2(-abs(F38.x+.224*F38.y+.751)*87.)*smoothstep(-.217,.214,F38.z);
          float amberLight=pow(max(0.,dot(F38,normalize(vec3(.591,.197,.721)))),54.);
          outgoingLight+=vec3(1.,.957,.881)*(sideWindow*.832+narrow*.711+.391*amberLight);
          outgoingLight+=diffuseColor.rgb*vec3(.191,.133,.043)*(.683+rimS*3.541);
       `:""}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_siu"+a}const{min:g1,max:d1,exp:er}=Math;let Me;function tr(){if(Me)return Me;const e=512,t=new Uint8Array(4*e*e),o=a=>g1(1,d1(0,a))*255;for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++){const n=f*.0587,l=a*.0587,s=k(n*.217,l*.37,7.41),c=k(n*.71,l*.817,12.39),i=k(n*3.73,l*3.441,4.71),p=k(n*7.13,l*6.915,21.7),u=.716*i+.634*p+.14*c,m=d1(0,.611+u),g=er(-((u-.541)**2)*174),d=l+.67*s+.16*c,h=k(.51*n,1.36*d,41.31),v=k(.37*n,5.19*d,1.73),b=k(1.23*n,9.111*d,32.113);t[r++]=o(.51+.247*h+.316*v+.223*b+.08*p),t[r++]=o(.419+.261*s+.13*c+.177*i+.233*v),t[r++]=o(.542+.416*u-.311*g+.117*c),t[r++]=o(.716*g1(1,m)+.294*c+.241*s+.211*i)}return Me=new N(t,e,e),Me.wrapS=Me.wrapT=je,Me.generateMipmaps=Me.needsUpdate=Me.userData.shared=!0,Me.minFilter=E,Me.magFilter=K,Me.anisotropy=4,Me}function or(e,t,o){if(!["goldSand","thigh67","blackCap"].includes(t)||o<2)return;const a=t==="goldSand",r=t==="blackCap",f=e.onBeforeCompile;e.map=e.bumpMap=tr(),e.onBeforeCompile=n=>{f(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.customProgramCacheKey=()=>"67fill/"+t}const j=(e,t,o,a,r,f,n,l)=>Object.freeze({base:e,roughness:Object.freeze(t),relief:o,ior:a,scatter:r,length:f,transmission:n,tint:Object.freeze(l)}),gt=Object.freeze({pineapple:j(16766008,[.441,.236],.039,1.364,.221,1.286,.162,[1,.756,.222]),pear:j(16773825,[.447,.251],.029,1.357,.27,.97,.114,[1,.933,.649]),lettuce:j(9283883,[.526,.328],.071,1.395,.238,1.076,.233,[.772,1,.198]),caesarSauce:j(16771775,[.367,.261],.026,1.379,.161,.884,.062,[.97,.918,.734]),toastCrumb:j(16767649,[.761,.531],.144,1.382,.186,.39,.033,[1,.835,.477]),toastEdge:j(12940839,[.659,.437],.089,1.412,.091,.231,.021,[1,.614,.231]),grana:j(16770478,[.644,.413],.091,1.414,.168,.913,.051,[1,.852,.519]),granaRind:j(12348961,[.749,.564],.058,1.44,.062,.22,.019,[1,.683,.324]),granaChip:j(16773065,[.581,.411],.037,1.416,.179,.681,.157,[1,.898,.661]),pearSkin:j(12301105,[.536,.337],.041,1.416,.141,.337,.044,[.903,1,.471]),blueCurd:j(16772540,[.647,.418],.114,1.402,.261,.572,.037,[1,.884,.614]),mozzarella:j(16775399,[.441,.225],.021,1.39,.283,1.06,.083,[1,.921,.817]),stracciatella:j(16773841,[.358,.148],.018,1.37,.271,.913,.096,[1,.893,.733]),soybean:j(12110152,[.438,.262],.009,1.391,.283,1.04,.112,[.889,1,.556]),groundBean:j(14146187,[.649,.456],.035,1.408,.172,.651,.041,[.941,1,.721]),testa:j(14868669,[.476,.317],.007,1.363,.19,.472,.231,[.991,1,.89]),podSkin:j(9018407,[.589,.371],.027,1.391,.137,.437,.093,[.83,1,.246]),podLining:j(13025640,[.584,.393],.048,1.398,.231,.569,.126,[.906,1,.516]),pubescence:j(14996869,[.684,.569],.003,1.412,.226,.354,.246,[1,.946,.64]),salt:j(16382709,[.458,.266],.007,1.544,.151,.316,.368,[1,.993,.943]),peaLeaf:j(3169802,[.514,.253],.023,1.371,.173,.346,.202,[.639,1,.256]),peaStem:j(7580717,[.48,.282],.012,1.358,.262,1.221,.247,[.785,1,.376]),amberEgg:j(9192209,[.441,.201],.008,1.369,.164,2.411,.41,[1,.453,.129]),oliveYolk:j(6186313,[.636,.419],.028,1.418,.16,.379,.04,[.874,1,.657]),clearBroth:j(16768131,[.186,.122],.004,1.336,.058,8.711,.239,[1,.843,.537]),pork:j(14923924,[.634,.457],.116,1.405,.214,.613,0,[1,.752,.581]),cutPork:j(14201491,[.643,.504],.085,1.393,.167,.476,0,[1,.784,.618]),prawn:j(16770262,[.467,.326],.033,1.371,.315,1.176,.069,[1,.849,.777]),noodle:j(16372567,[.537,.367],.036,1.41,.293,.731,.263,[1,.79,.354]),fat:j(16376764,[.47,.316],.045,1.443,.311,1.02,.067,[1,.831,.637]),shiitake:j(6570542,[.587,.347],.079,1.422,.064,.276,0,[1,.515,.333]),roe:j(16742403,[.329,.218],.004,1.356,.152,1.64,.639,[1,.371,.018]),oil:j(16765039,[.246,.143],.004,1.46,.01,1.71,.826,[1,.731,.214]),avocado:j(11846465,[.632,.434],.057,1.428,.316,.659,.044,[.914,1,.512]),avocadoDice:j(12244555,[.573,.361],.035,1.417,.352,.947,.074,[.891,1,.541]),cucumber:j(13360248,[.479,.307],.026,1.364,.33,1.37,.249,[.79,1,.483]),peel:j(5077530,[.439,.281],.041,1.392,.154,.364,.073,[.631,1,.296]),crabFibre:j(16773853,[.508,.338],.029,1.382,.315,.869,.143,[1,.904,.814]),crabSkin:j(16746594,[.453,.279],.022,1.39,.269,.601,.092,[1,.689,.488]),cellophane:j(14127680,[.332,.204],.006,1.373,.113,2.348,.571,[1,.632,.331]),caramel:j(7943441,[.437,.313],.018,1.419,.067,.548,.17,[1,.41,.094]),brownPork:j(13206856,[.571,.391],.088,1.411,.186,.64,.017,[1,.743,.437]),chive:j(5346612,[.431,.294],.027,1.373,.261,.671,.137,[.71,1,.113]),garlicChip:j(15582577,[.479,.351],.036,1.413,.274,1.021,.109,[1,.814,.319]),redPork:j(8594439,[.486,.252],.088,1.414,.129,.448,0,[1,.354,.139]),braisedPork:j(12288096,[.572,.393],.092,1.399,.209,.798,.043,[1,.716,.517]),barleySugar:j(9053959,[.331,.193],.009,1.393,.11,.891,.21,[1,.355,.079]),floret:j(16436313,[.534,.347],.024,1.396,.25,.913,.223,[1,.841,.307]),seared:j(7351826,[.528,.303],.123,1.422,.116,.596,0,[1,.536,.261]),steakCut:j(10446160,[.598,.364],.081,1.407,.193,.937,.012,[1,.672,.444]),cortex:j(15119221,[.529,.327],.023,1.482,.073,.271,0,[1,.723,.389]),medulla:j(7290401,[.677,.463],.183,1.426,.112,.427,0,[1,.586,.191]),soyReduction:j(8007688,[.387,.198],.019,1.406,.057,.69,.149,[1,.357,.049]),leek:j(15120489,[.48,.253],.036,1.393,.302,1.394,.261,[1,.809,.502]),capsicum:j(4944666,[.423,.223],.023,1.425,.171,.882,.067,[.648,1,.257]),kiln:j(4925209,[.427,.195],.053,1.522,0,0,0,[1,1,1]),porcelain:j(16316148,[.27,.198],.002,1.514,0,0,0,[1,1,1])});function Yo(e){return((e-1)/(e+1))**2}const St=e=>Number(e).toFixed(6);function re(e){const{roughness:[t,o],relief:a,ior:r,scatter:f,length:n,transmission:l,tint:s}=gt[e];return"FoodMedium(vec4("+[t,o,a,Yo(r)].map(St).join(",")+"),vec3("+[f,n,l].map(St).join(",")+"),vec3("+s.map(St).join(",")+"))"}const ar=`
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
`,rr=`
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
`;function Ke(e,{id:t,base:o,vertDecl:a="",vert:r="",fragDecl:f="",evaluate:n,maps:l={},finish:s=""}){const c=gt[o];e.metalness=0,e.roughness=c.roughness[0],e.userData.foodSurface=t,e.envMapIntensity=1,e.map=e.bumpMap=null,e.customProgramCacheKey=()=>"isle-food-"+t,e.onBeforeCompile=i=>{i.uniforms.foodChannel=Y1;const p=["uniform int foodChannel;"];for(const[u,m]of Object.entries(l))p.push("uniform sampler2D "+u+";"),i.uniforms[u]={value:m};i.vertexShader=a+`
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+r),i.fragmentShader=[p.join(`
`),f,ar,i.fragmentShader].join(`
`),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
       vec3 baseSlope=vec3(0.),coatSlope=vec3(0.);
       FoodMedium food=${re(o)};
       float thicknessMM=2.,heightMM=0.,wetness=0.,film=0.,meniscusMM=0.,access=1.;
       ${n}
       wetness=clamp(wetness,0.,1.);
       film=clamp(film,0.,1.);
       float roughnessFactor=mix(food.surface.x,food.surface.y,wetness);
       roughnessFactor=mix(roughnessFactor,${St(gt.oil.roughness[1])},.51*film);
    `).replace("#include <normal_fragment_maps>",`
       normal=tiltBySlope(tissueBump(normal,heightMM,-vViewPosition*1000.),baseSlope);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(mix(food.surface.w,${St(Yo(gt.oil.ior))},film));
    `).replace("#include <opaque_fragment>",rr+s+J1+`
#include <opaque_fragment>`)}}const{min:sr,max:nr,sin:ir}=Math,Oe=e=>nr(0,sr(1,e)),Jo=e=>e==="pine21"||e==="mash90"||e==="cuke90"||e==="snow90";function cr(e,t){const o=Ge(2237675),a=q(o,361,61),r=q(o,13,7),f=q(o,137,11),n=q(o,61,15),l=q(o,233,171),s=q(o,56,67),c=q(o,19,8),i=q(o,29,25);for(let p=0,u=0;p<t;p++)for(let m=0;m<t;m++,u+=4){const g=m/t,d=p/t,h=r(g,d),v=g+.013*h+.0031*ir(d*12.56637+.731*h)+.005*i(g,d),b=a(v,d),x=n(v,d),y=f(v,d),w=s(v,d),C=l(v,d),S=Oe((.53*y+.29*x+.31*b+.064*C-.236)*2.73);e[u]=255*Oe(.551+.133*x+.115*y+.077*b+.049*C-.18*S),e[u+1]=255*Oe(.546+.163*x+.189*y+.211*b+.068*C-.119*S),e[u+2]=255*Oe(.395+.267*w+.208*x+.243*h+.112*C+.123*y),e[u+3]=255*Oe(.436+.37*c(v,d)+.227*i(v,d)+.196*x+.065*b)}}function lr(e,t){const o=Ge(816624),a=q(o,13,10),r=q(o,39,47),f=q(o,74,65),n=q(o,119,97),l=q(o,221,253),s=q(o,323,329),c=q(o,29,107);for(let i=0,p=0;i<t;i++)for(let u=0;u<t;u++,p+=4){const m=u/t,g=i/t,d=r(m,g),h=a(m,g),v=m+.009*d+.008*h,b=g+.013*h,x=l(m,g),y=s(m,g),w=n(v,b),C=c(v,b),S=f(v,b),z=Oe((x+.461*y+.493*C-.857)*2.23);e[p]=255*Oe(.485+.173*d+.152*h+.107*w+.093*x+.072*C+.059*y),e[p+1]=255*Oe(.523+.17*S+.136*w+.11*x+.092*y+.097*C-.075*z),e[p+2]=255*Oe(.479+.383*h+.245*d+.141*S-.077*w+.209*x+.058*y),e[p+3]=255*Oe(z+.075*d)}}const h1=()=>Ee("撕开的蟹肌",512,14.63,cr),oo=()=>Ee("果肉薄壁细胞",512,16.89,lr),It=`
 varying vec3 vCell;
 varying vec4 vFresh;
 varying vec2 vComb;
`;function fr(e,t,o){if(!Jo(t)||(e.envMapIntensity=.887,o!==2))return;if(t==="pine21"){Ke(e,{id:"cut-pineapple",base:"pineapple",maps:{cells21:oo(),pulp21:h1()},vertDecl:It+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:It,evaluate:`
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
       `});return}const a=t==="snow90",r=t==="mash90",f=a?"crabFibre":r?"avocado":"cucumber",l=`
    vec3 nLocal=normalize(cross(dFdx(vCell),dFdy(vCell)));
    food=combineFood(food,${re(a?"crabSkin":r?"avocadoDice":"peel")},vFresh.r);
    access=clamp(vFresh.b,.32,1.);
 `,s=`
    vec4 tissue=texture2D(cellTexture,vComb/14.63);
    float segment=vFresh.r*smoothstep(.031,.781,tissue.a);
    food=combineFood(food,${re("crabSkin")},segment);
    float pigment=1.+.846*(tissue.r-.513);
    diffuseColor.rgb*=pigment*mix(vec3(1.),vec3(1.036,1.-.511*tissue.a,1.-.659*tissue.a),segment);
    thicknessMM=max(.13,vFresh.a);
    wetness=.211+.648*vFresh.g+.787*(tissue.b-.233);
    heightMM=1.961*food.surface.z*(tissue.g-.48);
    film=smoothstep(.404,.813,tissue.b+.291*vFresh.g)*(.517+.319*segment);
    meniscusMM=film*.021;
 `;Ke(e,{id:"cold-pick-"+t,base:f,maps:{cellTexture:a?h1():oo()},vertDecl:It+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:It,evaluate:l+(a?s:`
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
 `))})}const{max:ur,min:oa,sqrt:v1,floor:Rt,exp:pr}=Math,Ye=e=>ur(0,oa(1,e)),mr=e=>(e=Ye(e),e*e*(3-2*e));function gr(e,t){const o=Ge(114288491),a=q(o,31,5),r=q(o,142,31),f=q(o,72,12),n=q(o,236,48),l=q(o,8,6),s=q(o,24,17),c=q(o,62,69),i=q(o,114,107),p=q(o,243,234),u=q(o,17,21),m=q(o,34,39);for(let g=0,d=0;g<t;g++)for(let h=0;h<t;h++,d+=4){const v=h/t,b=g/t,x=l(v,b),y=s(v,b),w=v+.014*x+.0021*y,C=b+.006*y,S=a(w,C),z=f(w,C),T=r(w,C),L=n(w,C),$=S*.357+z*.343+T*.261+L*.177,P=mr((-S-.22-.166*z)*2.04),U=c(v,b)*.561+.337*i(v,b)+.213*p(v,b),_=.48+.291*u(v,b)+.213*m(v,b);e[d]=255*Ye(.529+.416*$-.183*P+.116*U),e[d+1]=255*Ye(.51+.577*$-.131*P+.081*L),e[d+2]=255*Ye(_+.072*z-.113*U+.141*P),e[d+3]=255*Ye(.492+.588*U+.106*y)}}const dr=()=>Ee("横切肋束与收汁",512,21.84,gr);function hr(e,t){const o=Ge(883111137),a=29,r=22,f=q(o,7,8),n=q(o,16,17),l=q(o,11,13),s=q(o,114,148),c=q(o,57,68),i=Array.from({length:a*r},()=>[o()*.973,o()*.977,.526+.671*o()]);for(let p=0,u=0;p<t;p++)for(let m=0;m<t;m++,u+=4){const g=m/t,d=p/t,h=f(g,d),v=n(g,d),b=l(g,d),x=s(g,d),y=c(g,d),w=(g+.023*h+.0075*v+.0019*y)*a,C=(d-.019*b+.0076*v+.0017*y)*r;let S=9,z=9,T=0;for(let U=Rt(C)-1;U<=Rt(C)+1;U++)for(let _=Rt(w)-1;_<=Rt(w)+1;_++){const O=i[(_+a)%a+a*((U+r)%r)],R=(O[0]+_-w)**2+(O[1]+U-C)**2;R<S?(z=S,S=R,T=O[2]):z=oa(z,R)}const L=v1(z)-v1(S),P=pr(-L*L*(18.2-7*y-6.7*b))*(.747+.238*y+.222*b+.11*x)*T+.086*y+.064*x;e[u]=255*Ye(.125+.864*P+.071*T+.063*h),e[u+1]=255*Ye(.217+.843*P+.11*x),e[u+2]=255*Ye(.429+.216*b+.131*v-.217*P),e[u+3]=255*Ye(.514+.217*y+.171*x+.088*h)}}const vr=()=>Ee("松质骨横梁与骨髓",512,16.59,hr),b1=`
 varying vec3 vStrip;
 varying vec4 vLayer;
 varying vec2 vRind;
`,br=`
   // The fibres in successive intercostals do not meet at the same angle.
   float sinew=vLayer.x;
   float cut=vLayer.w;
   food=combineFood(food,${re("steakCut")},cut);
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
`,xr=`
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
   food=combineFood(food,${re("medulla")},soft);
   vec3 N=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 slice=tissueTile(ribTile,vStrip/16.59,N);
   diffuseColor.rgb*=mix(.91+.304*slice.a,.174+1.612*slice.r,soft);
   diffuseColor.rgb+=soft*smoothstep(.33,.896,slice.r)*vec3(.123,.088,.053);
   wetness=vLayer.y+.376*(slice.b-.344);
   heightMM=food.surface.z*mix(slice.a-.511,slice.g-.456,soft);
   thicknessMM=1.471;
   access=clamp(vLayer.z,.29,1.);
   film=.433*smoothstep(.61,.983,wetness);
`,yr=`
   vec4 streak=texture2D(ribTile,vRind/21.84);
   float wall=vLayer.x;
   float vein=streak.r-.491;
   diffuseColor.rgb*=.986+wall*.451*vein+.441*(streak.a-.479);
   thicknessMM=max(.179,1.327*wall+.083);
   heightMM=food.surface.z*(wall*(streak.g-.458)+.51*(streak.a-.53));
   wetness=vLayer.y+.45*(streak.b-.47);
   film=.581*smoothstep(.68,1.,wetness);
   access=clamp(vLayer.z,.21,1.);
`,wr=`
   vec4 s=texture2D(ribTile,vStrip.xz/21.84);
   diffuseColor.rgb*=1.177-.56*s.b+.54*(s.a-.49);
   heightMM=food.surface.z*(s.a-.491);
   thicknessMM=.098+vLayer.x*.636;
   wetness=.82+.18*s.b;
   film=(.22+.497*smoothstep(.362,.711,s.b))*(1.-.63*vLayer.w);
   access=vLayer.z;
`,Mr=`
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
   food=combineFood(food,${re("braisedPork")},blade);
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
   food=combineFood(food,${re("barleySugar")},molasses);
   thicknessMM=mix(3.291,.449,molasses);
   heightMM=(.092*(pulse+.651*wobble)+.032*(s.g-.518))*(1.-.612*gloss*coat);
   meniscusMM=molasses*.0194*(wobble+.316*pulse);
   wetness=.774*starch+.154*coat+.108*load;
   film=molasses*(.514+.43*starch)+.298*blade*smoothstep(.386,.934,starch);
   access=clamp(vLayer.z,.31,1.);
`,Cr=`
   vec3 n=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 s=tissueTile(ribTile,vStrip/16.613,n);
   float surface=vLayer.x;
   thicknessMM=.017+2.11*surface;
   wetness=.316+.487*(s.b-.357)+.246*(1.-surface);
   diffuseColor.rgb*=.849+.209*s.a+.18*(s.g-.489);
   heightMM=.009*(s.g-.468);
   film=.063+.249*smoothstep(.377,.683,s.b);
   access=vLayer.z;
`,Zo={syrup71:"barleySugar",pork71:"redPork",bloom71:"floret",joint71:"cortex",flanken70:"seared",saw70:"cortex",gravy70:"soyReduction",onion70:"leek",bell70:"capsicum"};function zr(e,t,o){const a=Zo[t];if(o<2){e.roughness=gt[a].roughness[1]+.056;return}const r=a==="cortex",f=t==="pork71"?Mr:t==="syrup71"?Cr:r?xr:a==="seared"?br:a==="soyReduction"?wr:yr;Ke(e,{id:"pepper-"+t,base:a,maps:{ribTile:r?vr():dr()},vertDecl:b1+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vStrip=foodOrigin*1000.;vRind=uv;vLayer=freshSurface;",fragDecl:b1,evaluate:f})}const{min:kr,max:Sr,abs:Tr}=Math,Ot=e=>kr(1,Sr(0,e));function Fr(e,t){const o=Ge(3794103),a=q(o,137,132),r=q(o,49,51),f=q(o,249,238),n=q(o,7,6),l=q(o,17,23),s=q(o,59,66),c=q(o,194,21),i=q(o,61,7),p=q(o,11,9),u=q(o,5,5);for(let m=0,g=0;m<t;m++)for(let d=0;d<t;d++,g+=4){const h=d/t,v=m/t,b=p(h,v),x=n(h,v),y=r(h,v),w=a(h,v),C=f(h,v),S=s(h,v),z=i(h+.011*b,v)*.523+c(h+.017*b,v)*.447+.171*C;e[g]=255*Ot(.53+.259*Tr(w)-.193+.311*y+.164*C),e[g+1]=255*Ot(.51+.347*x+.223*l(h,v)+.154*S),e[g+2]=255*Ot(.489+.541*z),e[g+3]=255*Ot(.493+.464*u(h,v)+.227*b+.166*y)}}const _r=()=>Ee("豆苗叶脉纤维与水膜",384,12.71,Fr),x1=`
 varying vec3 vPea;
 varying vec2 vPeaSt;
 varying vec4 vPeaT;
`,Lr=`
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
`,Dr=`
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
`,$r=`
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
   food=combineFood(food,${re("oliveYolk")},yolk);
   thicknessMM=mix(1.341+thick*5.296,1.141,yolk);
   heightMM=(.007+.081*yolk)*(tex.r-.411)+.028*(tex.a-.417)*yolk;
   wetness=mix(.816,.459+.471*s+.249*heart,yolk);
   film=mix(.431,.109,yolk)*(.77+.31*tex.g);
   access=vPeaT.z;
`,Pr=`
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
`,Qo={blade72:"peaLeaf",sprig72:"peaStem",century72:"amberEgg",consomme72:"clearBroth"};function qr(e,t,o){const a=Qo[t],r=t==="consomme72",f=t==="century72";if(o<2){e.roughness=r?.171:f?.34:.373;return}Ke(e,{id:"steam-"+t,base:a,maps:{peaTile:_r()},vertDecl:x1+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPea=foodOrigin*1000.; vPeaT=freshSurface; vPeaSt=uv;",fragDecl:x1,evaluate:r?Pr:f?$r:t==="blade72"?Lr:Dr,finish:r?`
     // Preserve narrow window reflections over a transparent body.
     diffuseColor.a=clamp(diffuseColor.a+.312*max(max(totalSpecular.r,totalSpecular.g),totalSpecular.b),.046,.819);
   `:""})}const{min:Ar,max:aa,cos:Ur,sin:Br,floor:y1,ceil:jr}=Math,Ht=e=>Ar(1,aa(0,e));function Vr(e,t){const o=Ge(880471),a=q(o,13,11),r=q(o,33,26),f=q(o,146,147),n=q(o,237,221),l=q(o,39,13),s=new Float32Array(t*t);for(let c=0;c<218;c++){const i=o()*t,p=o()*t,u=i/t,m=p/t,g=(.221+1.41*o()**3)*t/22.481,d=g*(.427+.587*o()),h=1.28+.467*a(u,m)+.851*o(),v=Ur(h),b=Br(h),x=.487+.51*o(),y=jr(g*1.274);for(let w=y1(p)-y;w<=p+y;w++)for(let C=y1(i)-y;C<=i+y;C++){const S=(C+t)%t,z=(w+t)%t,T=l(S/t,z/t),L=f(S/t,z/t),$=((C-i)*v+(w-p)*b)/g,P=((w-p)*v-(C-i)*b)/d,U=Ht(1.058-$*$-P*P-.353*T-.144*L),_=S+t*z;s[_]=aa(s[_],x*U**.518)}}for(let c=0,i=0;c<t;c++)for(let p=0;p<t;p++,i+=4){const u=p/t,m=c/t,g=a(u,m),d=r(u,m),h=f(u,m),v=n(u,m),b=l(u,m);e[i]=255*Ht(.5+.28*g+.211*d+.097*h),e[i+1]=255*Ht(.481+.163*h+.178*v+.187*b+.116*d),e[i+2]=255*Ht(.486+.231*d+.142*g+.122*v+.116*h),e[i+3]=255*s[p+t*c]}}const e1={romaine88:"lettuce",toast88:"toastCrumb",dressing88:"caesarSauce",shave94:"granaChip",grana94:"grana"},Ir=()=>Ee("罗马生菜与烤面包 · 叶面水分、面筋和气室",512,22.481,Vr),w1=`
   varying vec4 greenInfo;
   varying vec2 greenUV;
   varying vec3 greenMM;
`,Rr=`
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
`,Or=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   vec4 finer=texture2D(mealTile,greenUV.yx/11.137);
   float crust=greenInfo.x;
   float damp=greenInfo.y;
   float gas=clamp(max(grain.a,.91*finer.a)+.266*(grain.g-.511),0.,1.);
   float pits=smoothstep(.15,.861,gas)*(1.-crust*.783);
   float fibre=grain.g-.461;
   float brown=grain.r-.482+fibre*.4;
   food=combineFood(food,${re("toastEdge")},crust);
   diffuseColor.rgb*=1.+.427*brown+.239*fibre;
   diffuseColor.rgb*=1.-.457*pits-.17*damp;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.924,.861,.773),crust*grain.b);
   thicknessMM=2.29;
   wetness=.16+.154*grain.b+.593*damp;
   heightMM=.124*fibre+.058*brown-.164*pits+.046*(finer.g-.5);
   film=.114*damp*grain.b;
   meniscusMM=.006*film;
   access=greenInfo.z*(1.-pits*.183);
`,Hr=`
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
`,Nr=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   float crystal=smoothstep(.647,.812,grain.g+.107*(grain.b-.45));
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.149*(grain.r-.5)),vec3(1.,.974,.879),crystal*.877);
   wetness=.146+grain.b*.182;
   thicknessMM=max(greenInfo.x,.124);
   heightMM=.037*(grain.g-.5)+.027*crystal;
   film=.048*grain.r;
   meniscusMM=.003*film;
   access=.983;
`,Kr=`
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
   food=combineFood(food,${re("granaRind")},crust);
   food=combineFood(food,${re("granaChip")},cut);
   diffuseColor.rgb*=.989+shade*(.161+.104*broken)-.139*fault*broken;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.966,.804),.94*grain);
   heightMM=shade*(.032+.033*broken)*(.44+.56*detail)-.047*fault*broken+.025*grain;
   thicknessMM=mix(2.617,6.381,crust);
   wetness=.148+.317*pulp.b+.178*cut-.117*broken;
   film=.124*cut*smoothstep(.381,.694,fine.b);
   meniscusMM=.003*film;
   access=.987-.106*fault*broken;
`;function Er(e,t,o){const a=e1[t];if(o!==2){e.roughness=t==="toast88"?.721:t==="dressing88"?.336:.526;return}Ke(e,{id:"greens-"+t,base:a,maps:{mealTile:Ir()},vertDecl:w1+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"greenMM=foodOrigin*1000.;greenInfo=freshSurface;greenUV=uv;",fragDecl:w1,evaluate:{romaine88:Rr,toast88:Or,dressing88:Hr,shave94:Nr,grana94:Kr}[t]})}const{min:Gr,max:ra,abs:Wr,exp:Xr,round:M1}=Math,lo=e=>ra(0,Gr(1,e));function Yr(e,t){const o=Ge(837734),a=q(o,19,27),r=q(o,5,6),f=q(o,112,138),n=q(o,253,217),l=q(o,116,12);for(let s=0,c=0;s<t;s++)for(let i=0;i<t;i++,c+=4){const p=i/t,u=s/t,m=r(p,u),g=a(p,u),d=f(p,u),h=n(p,u),v=l(p,u);e[c]=255*lo(.491+.244*m+.171*g+.073*d),e[c+1]=255*lo(.43+.214*d+.184*h+.129*Wr(v)+.071*g),e[c+2]=255*lo(.441+.318*g+.187*m-.146*d+.127*h),e[c+3]=0}for(let s=0;s<413;s++){const c=o()*t,i=o()*t,p=(.71+1.862*o())*t/421,u=p*(.741+o()*.46),m=.246+.733*o();for(let g=M1(c-p*2);g<=c+p*2;g++)for(let d=M1(i-2*u);d<=i+u*2;d++){const h=4*((t+g)%t+t*((t+d)%t)),v=(g-c)**2/(p*p)+(d-i)**2/(u*u);e[h+3]=ra(e[h+3],255*Xr(-v*.936)*m)}}}const t1={pear87:"pear",blue87:"blueCurd"},Jr=()=>Ee("果肉砂点、浅水膜与皮孔",512,16.741,Yr),C1=`
   varying vec3 pieceUV;
   varying vec4 pomeData;
   varying vec2 flecks;
`,Zr=`
   vec4 p=texture2D(mealTile,flecks/16.741);
   float peel=pomeData.x;
   float inner=pomeData.y;
   float torn=pomeData.w;
   float grain=p.g-.502;
   float cell=smoothstep(.517,.81,p.g);
   food=combineFood(food,${re("pearSkin")},peel);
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
`,Qr=`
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
`;function es(e,t,o){const a=t1[t];if(o!==2){e.roughness=t==="pear87"?.334:.531;return}Ke(e,{id:"orchard-"+t,base:a,maps:{mealTile:Jr()},vertDecl:C1+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"pieceUV=foodOrigin*1000.;pomeData=freshSurface;flecks=uv;",fragDecl:C1,evaluate:t==="blue87"?Qr:Zr})}const{min:ts,max:os}=Math,Nt=e=>ts(1,os(0,e));function as(e,t){const o=Ge(126189),a=q(o,9,4),r=q(o,5,9),f=q(o,4,6),n=q(o,19,22),l=q(o,141),s=q(o,263),c=q(o,103,12),i=q(o,38,7),p=q(o,18,5);for(let u=0,m=0;u<t;u++)for(let g=0;g<t;g++,m+=4){const d=g/t,h=u/t,v=r(d,h),b=a(d,h),x=d+.026*v+.013*b,y=i(x,h),w=c(x,h),C=p(x,h),S=n(d,h),z=l(d,h),T=s(d,h),L=.24*y+.12*w+.25*C+.16*v+.21*b,$=Math.max(0,T*.83+z*.261+v*.143-.718);e[m]=255*Nt(.527+.27*f(d,h)+.14*b+.23*S+.061*z),e[m+1]=255*Nt(.491+.231*z+.163*T+.143*S+.036*b-.597*$),e[m+2]=255*Nt(.523+.714*L+.053*z+.059*T),e[m+3]=255*Nt(.373+.241*S+.287*v-.301*y-.147*C+.13*z)}}const rs=()=>Ee("拉伸凝乳、乳清与软干酪纤维",512,18.347,as),o1={mozza:"mozzarella",curd85:"stracciatella"},z1=`
 varying vec3 milkCoord;
 varying vec2 fibreUV;
 varying vec4 milkState;
`,ss=`
    vec4 t=texture2D(strands,fibreUV/vec2(19.41,14.15));
    vec4 crossTile=texture2D(strands,vec2(milkCoord.x*.625+milkCoord.z*.238,milkCoord.y*.774-milkCoord.z*.12)/16.71);
    float whey=smoothstep(.131,.737,t.a*.64+.36*crossTile.r);
    float shadow=milkState.z,inner=milkState.x;
    float fibres=t.b-.51,cells=crossTile.g-.481;
    food=combineFood(food,${re("stracciatella")},inner*.49);
    diffuseColor.rgb*=.992+.149*fibres+.092*cells+.041*(t.r-.49);
    thicknessMM=milkState.w;
    wetness=.341+.462*whey+.473*milkState.y;
    heightMM=.037*fibres+.014*cells+.019*(t.g-.483);
    film=.511*smoothstep(.271,.872,whey+.136*inner);
    meniscusMM=.002*film;
    access=shadow;
`,ns=`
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
`;function is(e,t,o){const a=o1[t];if(o!==2){e.roughness=t==="mozza"?.381:.313;return}Ke(e,{id:"dairy-"+t,base:a,maps:{strands:rs()},vertDecl:z1+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"milkCoord=foodOrigin*1000.;fibreUV=uv;milkState=freshSurface;",fragDecl:z1,evaluate:t==="mozza"?ss:ns})}const{min:cs,max:sa,abs:ls}=Math,Kt=e=>sa(0,cs(1,e));function fs(e,t){const o=Ge(2261943),a=q(o,79,87),r=q(o,232,219),f=q(o,22,31),n=q(o,8,11),l=q(o,4,5),s=q(o,11,59),c=q(o,32,179),i=q(o,9,26),p=q(o,137,128),u=q(o,39,22),m=q(o,13,11);for(let g=0,d=0;g<t;g++)for(let h=0;h<t;h++,d+=4){const v=h/t,b=g/t,x=n(v,b),y=v+.004*x,w=b+.015*l(v,b),C=u(y,w),S=m(v,b),z=r(y,w),T=a(y,w),L=p(v,b),$=.474*i(y,w)+.383*s(y,w)+.178*c(v,w),P=sa(0,$+.16*c(y,w)-.137)*(.41+.25*S);e[d]=255*Kt(.521+.391*l(v,b)+.23*x+.213*f(y,w)+.136*L),e[d+1]=255*Kt(.417+.319*T+.146*z+.093*L+.186*ls(T)+.061*$),e[d+2]=255*Kt(.474+.478*$+.118*P+.071*z),e[d+3]=255*Kt(.537+.397*S+.237*C+.087*T)}}const us=()=>Ee("毛豆表皮、豆荚内衬与水膜",512,15.41,fs),a1={soy96:"soybean",testa96:"testa",hilum96:"groundBean",husk96:"podSkin",suture96:"podSkin",hair96:"pubescence",salt96:"salt"},k1=`
 varying vec3 vSoya;
 varying vec2 vSoyaUv;
 varying vec4 vPod;
`,ps=`
   vec3 n=normalize(cross(dFdx(vSoya),dFdy(vSoya)));
   vec4 tile=tissueTile(seedTile,vSoya/12.413,n);
   float scar=vPod.x;
   float inside=smoothstep(.173,.73,vPod.w);
   float pore=tile.g-.501;
   float tone=tile.r-.494;
   float cut=step(1.16,vPod.w);
   food=combineFood(food,${re("groundBean")},inside);
   if(cut>.5)diffuseColor.rgb=mix(vec3(.542,.600,.125),vec3(.724,.721,.263),tile.r);
   diffuseColor.rgb*=1.+.196*tone+(.118+.227*inside)*pore-.096*scar;
   thicknessMM=mix(2.31,.877,inside);
   wetness=vPod.y+.337*(tile.a-.46)-.15*scar;
   heightMM=(.018+.044*inside)*pore+.009*tone;
   film=(1.-inside)*.563*smoothstep(.338,.717,tile.a-.483*scar);
   meniscusMM=.0042*film;
   access=vPod.z;
`,ms=`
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
   food=combineFood(food,${re("podLining")},inner);
   float dye=.22*(t.r-.483)+.149*(b.r-.474)+.143*cell+.092*membrane+.196*inner*membrane;
   diffuseColor.rgb*=1.+dye;
   diffuseColor.rgb+=vec3(.017,.009,.003)*(dry-.691);
   thicknessMM=.61+seam*.37;
   wetness=clamp(vPod.y+.54*(t.a-.51)+.129*inner,0.,1.);
   heightMM=.047*relief+.018*(b.r-.468);
   film=(.239+inner*.247)*smoothstep(.37,.854,t.a+.186*t.g-.077*seam);
   meniscusMM=.0093*film;
   access=vPod.z;
`,gs=`
   vec4 t=texture2D(seedTile,vec2(vSoya.x*.142,vSoya.z*.186));
   thicknessMM=.217;
   wetness=.16+.61*vPod.y;
   heightMM=.017*(t.g-.463);
   diffuseColor.rgb*=.893+.212*t.r;
   access=clamp(vPod.z,.61,1.);
`;function ds(e,t,o){const a=a1[t];if(o!==2){e.roughness=t==="soy96"?.367:.51;return}Ke(e,{id:"pulse-"+t,base:a,maps:{seedTile:us()},vertDecl:k1+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vSoya=foodOrigin*1000.;vPod=freshSurface;vSoyaUv=uv;",fragDecl:k1,evaluate:t==="soy96"?ps:t==="husk96"||t==="suture96"?ms:gs,finish:t==="hair96"?`
     outgoingLight*=.719+.276*abs(dot(normalize(vNormal),normalize(vViewPosition)));
   `:""})}const na={...e1,...t1,...o1,...a1,...Qo,...Zo,noodle69:"cellophane",mince69:"brownPork",scallion69:"chive",garlic69:"garlicChip",kiln69:"kiln"},r1=e=>Object.hasOwn(na,e),Et=e=>Math.min(1,Math.max(0,e));function hs(e,t){const o=Ge(936347),a=q(o,6,5),r=q(o,87,69),f=q(o,131,119),n=q(o,274,214),l=q(o,24,34),s=q(o,43,53);for(let c=0,i=0;c<t;c++)for(let p=0;p<t;p++,i+=4){const u=p/t,m=c/t,g=a(u,m),d=u+.021*g,h=m-.007*g,v=r(d,h),b=f(d,h),x=n(d,h),y=l(d,h),w=s(d,h);e[i]=255*Et(.426+.23*y+.177*g+.161*w+.139*v+.077*b),e[i+1]=255*Et(.521+.126*w+.127*y+.126*x+.218*v+.188*b),e[i+2]=255*Et(.633+.21*w+.147*v+.136*y-.151*g+.06*x),e[i+3]=255*Et((b+.317*x+.338*y-.774)*3.187)}}const vs=()=>Ee("铁釉析晶",384,19.83,hs),S1=`
 varying vec4 vStock;
 varying vec2 vCord;
 varying vec3 vPot;
`,bs=`
    // The fluid on a strand is a cylinder. Its optical path tapers
    // toward either edge, unlike that of a solid ribbon or sphere.
    float crust=vStock.x;
    food=combineFood(food,${re("caramel")},crust);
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
`,xs=`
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
`,T1=`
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
`,ys=`
    vec3 axes=normalize(cross(dFdx(vPot),dFdy(vPot)));
    vec4 grist=tissueTile(teaTile,vPot/16.37,axes);
    float bits=grist.a;
    food=combineFood(food,${re("fat")},bits*.563);
    float pigment=grist.r-.441;
    diffuseColor.rgb*=.884+1.284*pigment;
    diffuseColor.rgb+=bits*vec3(.123,.091,.049);
    access=clamp(vStock.z,.271,1.);
    heightMM=food.surface.z*1.691*(grist.g-.527);
    thicknessMM=1.773-.681*bits;
    wetness=(grist.b-.147)*.876+vStock.y*.667;
    film=smoothstep(.617,.924,grist.b+vStock.y*.287)*.456;
    meniscusMM=.016*film;
`,ws=`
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
`;function Ms(e,t,o){if(!r1(t))return;if(Object.hasOwn(e1,t))return Er(e,t,o);if(Object.hasOwn(t1,t))return es(e,t,o);if(Object.hasOwn(o1,t))return is(e,t,o);if(Object.hasOwn(a1,t))return ds(e,t,o);if(Object.hasOwn(Qo,t))return qr(e,t,o);if(Object.hasOwn(Zo,t))return zr(e,t,o);if(e.envMapIntensity=1.01,o!==2){e.roughness=t==="noodle69"?.279:t==="kiln69"?.321:.419;return}const[a,r]={noodle69:[bs,ea],mince69:[ys,Q1],scallion69:[T1,oo],garlic69:[T1,oo],kiln69:[ws,vs]}[t];Ke(e,{id:"simmer-"+t,base:na[t],maps:{teaTile:r()},vertDecl:S1+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPot=foodOrigin*1000.; vStock=freshSurface; vCord=uv;",fragDecl:S1,evaluate:a,finish:t==="noodle69"?xs:""})}const{max:Cs,min:zs,exp:ks}=Math,We=e=>zs(1,Cs(0,e)),Gt=e=>ks(-e*e);let fo;function Ss(){if(fo)return fo;const e=512,t=new Uint8Array(e*e*4);for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++,r+=4){const n=(f/e-.5)/.439,l=(a/e-.5)/.439,s=k(n*2.337,l*1.94,1.114),c=k(37*n,41*l,3.716),i=k(113*n,98*l,5.71),p=k(11.347*n,13.7*l,2.638),u=k(64*n,72*l,4.591),m=n+.217*l-.159*l*l+.013*c+.067*p+.079*s,g=l+.56*n-.296*n*n+.041*p+.119*s,d=k(6.917*m,23.41*(g+.63*m*m-.171*m*g),.961),h=k(13*m,51*(g+.21*m*m+.134*m*l),5.89),v=n+.224*l-.517+.277*(l+.16)**2+.043*s+.029*p+.009*c+.004*i,b=l-.706+.077*n+.27*n*n+.061*s+.068*p+.017*c,x=Gt(v/.012)*We(.383+1.16*l+.91*s+.441*p+.821*c),y=Gt(b/.008)*We(.631-.811*n+.491*p+.61*u),w=We(.331+.491*p+.813*c+.731*u+.577*i),C=n+.413*l+.171*n*n+.39+.167*p+.091*s+.024*c,S=Gt(C/.014)*We(.527+.711*n+.51*l+.821*s+.713*p+.971*c),z=x+y+.746*S+Gt(v/.059)*We(.249+.331*l+.246*s)*w,T=We((d+.79*h+.581*i-.543)*1.981);t[r]=255*We(.507+.167*s+.119*p+.136*d+.059*h+.071*i-.271*z),t[r+1]=255*We(.072*w+.971*z),t[r+2]=255*w,t[r+3]=255*We(.239+.117*d+.054*h+.163*u+.413*T+.227*p)}const o=new N(t,e,e);return o.anisotropy=4,o.minFilter=E,o.magFilter=K,o.generateMipmaps=o.needsUpdate=o.userData.shared=!0,fo=o}const{min:ia,max:No,round:F1,atan2:Ts,hypot:_1,exp:Fs,PI:_s}=Math,uo=e=>No(0,ia(1,e)),po=(e,t,o)=>e+(t-e)*o;function cc(e){const r=185/(2*_s),f=(s,c,i)=>(F1(Ts(i,s)*r)+185)%185+185*ia(78,No(0,F1(c*2))),n=new Float32Array(14615*4),l=n.slice();e.traverse(s=>{if(s.name!=="maiMince"||!s.geometry)return;const{position:c,color:i,steam65:p}=s.geometry.attributes;for(let u=0;u<c.count;u++){const m=1e3*c.getX(u),g=1e3*c.getY(u),d=1e3*c.getZ(u),h=_1(m,d);if(h<10)continue;const v=f(m,g,d)*4;h<=n[v]||(n[v]=h,n[v+1]=.27+.73*i.getX(u),n[v+2]=.019+i.getY(u)*.844,n[v+3]=i.getZ(u)*.873+.043*p.getX(u))}});for(let s=0;s<7;s++){const c=s%2?l:n,i=s%2?n:l;for(let p=0,u=0;p<79;p++)for(let m=0;m<185;m++,u+=4){const g=m>0?u-4:u+736,d=m<184?u+4:u-736,h=p>0?u-740:u,v=p<78?u+740:u,b=c[u]!==0?2:0,x=b+(c[g]?1:0)+(c[d]?1:0)+(c[h]?1:0)+(c[v]?1:0);if(x)for(let y=0;y<4;y++)i[u+y]=(b*c[u+y]+c[g+y]+c[d+y]+c[h+y]+c[v+y])/x}}e.traverse(s=>{if(s.name!=="wonton"||!s.geometry)return;const{position:c,color:i,steam65:p}=s.geometry.attributes;for(let u=0;u<c.count;u++){const m=1e3*c.getX(u),g=1e3*c.getY(u),d=1e3*c.getZ(u),h=f(m,g,d)*4,v=_1(m,d)-l[h],b=uo(.474+.367*k(.241*m,.294*g,.211*d)+.161*p.getZ(u)),x=1+.119*k(.374*m,.414*g,.38*d)+.048*k(.883*m,.815*g,.946*d),y=uo(.931-.14*p.getY(u)-.16*p.getX(u)+.111*b),w=l[h]>.1&&p.getW(u)>=0?uo(Fs(-No(0,v-.301)*.536)*y*(1-.671*p.getW(u))):0;i.setXYZ(u,po(i.getX(u),l[h+1]*.926*x,.78*w),po(i.getY(u),l[h+2]*.903*x,.791*w),po(i.getZ(u),l[h+3]*.634*x,.643*w)),p.setX(u,w)}})}function Ls(e,t,o){if(!["maiMince","wonton"].includes(t)||o<1)return;const a=t==="wonton",r=o===2,f=a?ea():Q1(),n=`varying vec4 coating; varying vec3 sampleMM; varying vec3 axisMM; varying vec3 axisU,axisV;
`+(a?"":`varying vec4 tissue; varying vec2 prawnUV; varying float pressHeight;
`),l=`
    vec4 fleck=tissueTile(structureMap,sampleMM/${f.userData.period.toFixed(4)},axisMM);
    vec3 bodyGrain=vec3(0.),dropGrain=vec3(0.);
    ${r?"slopeFields(reliefMap,sampleMM/"+f.userData.period.toFixed(4)+",axisMM,bodyGrain,dropGrain);":""}
    mat3 toView=mat3(axisU,axisV,cross(axisU,axisV));
    float damp=coating.z;
 `,s=l+`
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
 `,c=l+`
    float prawn=smoothstep(.089,.937,coating.x),rind=coating.y,brown=coating.w;
    float fat=tissue.x,blade=tissue.y,broken=tissue.z,openFace=clamp(blade+broken,0.,1.);
    float muscle=clamp(1.-prawn-fat-brown,0.,1.);
    food=combineFood(food,${re("cutPork")},openFace);
    food=combineFood(food,${re("fat")},fat);
    food=combineFood(food,${re("shiitake")},brown);
    food=combineFood(food,${re("prawn")},prawn);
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
 `;Ke(e,{id:t+o,base:a?"noodle":"pork",vertDecl:`attribute vec4 steam65;
`+(r?`attribute vec3 foodOrigin;
`:"")+(a?"":`attribute vec4 filling65;attribute float leanHeight;
`)+n,vert:"coating=steam65; sampleMM="+(r?"foodOrigin":"position")+"*1000.; axisMM=normal; axisU=normalize(normalMatrix[0]); axisV=normalize(normalMatrix[1]);"+(a?"":"tissue=filling65; prawnUV=uv; pressHeight=leanHeight;"),fragDecl:n,evaluate:a?s:c,maps:r?{structureMap:f,reliefMap:Ia(f),...a?{}:{cellMap:Ss()}}:{structureMap:f}})}const{min:Ds,max:mo,exp:L1}=Math;let Ce;function $s(){if(Ce)return Ce;const e=640,t=new Uint8Array(4*e*e),o=a=>Ds(1,mo(0,a))*255;for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++){const n=17.34*f/e,l=17.34*a/e,s=k(1.07*n,1.16*l,9.13),c=k(3.39*n,3.217*l,13.743),i=k(7.89*n,7.13*l,3.775),p=k(16.21*n,16.33*l,23.971),u=.41*s+.57*c+.181*i,m=.68*i+.641*p,g=mo(0,u-.081),d=L1(-((u-.382)**2)*61),h=mo(0,-m-.49),v=L1(-((u+.437)**2)*46),b=k(.717*n,.99*l,5.786),x=.373*b+.317*u+.241*m;t[r++]=o(.469+.11*s+.128*c+.149*i+.137*p-.417*h+.242*g-.031*d),t[r++]=o(.5+.121*s+.193*c+.296*i+.19*p-.133*h+.227*g-.184*d),t[r++]=o(.444+.367*b-.181*u-.339*g+.194*v+.263*p),t[r++]=o(.263+.514*x+.373*p+.317*g)}return Ce=new N(t,e,e),Ce.generateMipmaps=Ce.needsUpdate=Ce.userData.shared=!0,Ce.wrapS=Ce.wrapT=je,Ce.magFilter=K,Ce.minFilter=E,Ce.anisotropy=4,Ce}function Ps(e,t,o){const a=t==="puree91",r=t==="virgin91",f=t==="hull91",n=t==="pea91";if(o<2||!(a||r||n||f))return;r||(e.map=e.bumpMap=$s());const l=e.onBeforeCompile;e.onBeforeCompile=s=>{l(s),s.vertexShader=`attribute vec4 meal91; varying vec4 mealV91;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mealV91=meal91;`),s.fragmentShader=`varying vec4 mealV91;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",r?`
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
       `+(n||f?`
          diffuseColor.rgb*=.99+.086*seeds91.r-.039*seeds91.a;
       `:`
          diffuseColor.rgb*=vec3(1.016,.993,.966);
          diffuseColor.rgb+=vec3(.064,.038,.016)*pearl91*rough91;
       `))},e.customProgramCacheKey=()=>"91/"+t}let ze;const{max:D1,min:qs,exp:As}=Math;function Us(){if(ze)return ze;const e=512,t=new Uint8Array(e*e*4),o=a=>255*qs(1,D1(0,a));for(let a=0,r=0;r<e;r++)for(let f=0;f<e;f++){const n=f*.073,l=r*.073,s=k(n*.47,l*.44,9.8),c=k(n*1.471,l*1.711,6.13),i=k(3.4*n,3.8*l,13.91),p=k(6.3*n,6.51*l,8.61),u=k(n*5.54+l*.81,l*1.16,7.17),m=.861*c+.394*i,g=D1(0,m-.617)*4.61,d=As(-((m-.541)**2)*81.4);t[a++]=o(.527+.117*c+.21*i+.139*p+.136*u+.193*d-.831*g),t[a++]=o(.571+.421*s+.213*c+.138*p-.59*g),t[a++]=o(.537+.223*c+.29*u+.195*i+.143*p),t[a++]=o(.503+.36*i+.14*p+.23*c-.128*s)}return ze=new N(t,e,e),ze.wrapS=ze.wrapT=je,ze.generateMipmaps=ze.needsUpdate=ze.userData.shared=!0,ze.minFilter=E,ze.magFilter=K,ze.anisotropy=4,ze}function Bs(e,t,o){if(!["curd","silkTofu","goma"].includes(t)||o<2)return;const a=e.onBeforeCompile;e.map=e.bumpMap=Us(),e.bumpScale=t==="goma"?21e-6:t==="curd"?91e-6:43e-6,e.onBeforeCompile=r=>{a(r),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
       vec4 curd48=texture2D(map,vMapUv);
       float milk48=smoothstep(.079,.864,curd48.g);
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       diffuseColor.rgb*=${t==="goma"?"vec3(.942)+.137*curd48.g":t==="curd"?"vec3(.916,.907,.899)+.111*curd48.g+.061*curd48.b":"vec3(.966)+.057*curd48.g"};
   `)},e.customProgramCacheKey=()=>"kuzu01"+t}const{min:js,max:$1,exp:Vs}=Math;let go;function Is(){if(go)return go;const e=768,t=new Uint8Array(e*e*4),o=r=>255*$1(0,js(1,r));for(let r=0,f=0;r<e;r++)for(let n=0;n<e;n++){const l=n*.0721,s=r*.0721,c=k(l*.23,s*.41,17.532),i=k(l*.61,s*.554,3.117),p=k(.76*l+.921*s+.341*i,2.567*s-2.893*l,24.811),u=k(l*2.83+.72*i,s*3.161+c*.574,47.793),m=k(l*5.17,s*5.79,16.94),g=.773*u+.461*m+.171*p,d=Vs(-((g-.467)**2)*64),h=$1(0,g-.502)*2.243,v=.136*c+.221*i+.184*p+.127*u+.113*m;t[f++]=o(.475+.639*v+.157*d-.447*h+.141*u+.115*m),t[f++]=o(.486+v-.377*h+.151*m+.123*p),t[f++]=o(.503+.321*p+.186*u+.113*i+.24*c),t[f++]=o(.566+.247*c-.177*p+.416*u+.144*m-.57*h)}const a=go=new N(t,e,e);return a.wrapS=a.wrapT=je,a.magFilter=K,a.minFilter=E,a.anisotropy=4,a.generateMipmaps=a.needsUpdate=a.userData.shared=!0,a}function Rs(e,t,o){const a=t==="pan68",r=t==="pulp68"||t==="loBak",f=t==="malt68",n=t==="shred68"||t==="turnipSilk";if(o<2||!a&&!r&&!f&&!n)return;const l=t==="loBak",s=e.onBeforeCompile;e.map=e.bumpMap=Is(),e.envMapIntensity=f?1.66:1.152,e.onBeforeCompile=c=>{s(c),l&&(c.vertexShader=`varying vec3 localBak;attribute vec4 section68; varying vec4 fibre68;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localBak=position*1000.;fibre68=section68;`),c.fragmentShader=`varying vec3 localBak; varying vec4 fibre68;
`+c.fragmentShader),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
      vec4 skin68=texture2D(map,vMapUv);
      float fat68=smoothstep(.137,.844,skin68.a);
      ${l?`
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
      `:f?`
         diffuseColor.rgb*=.913+.147*skin68.b;
      `:`
         diffuseColor.rgb*=vec3(.86,.852,.85)+.113*skin68.g+.14*skin68.b;
         diffuseColor.rgb+=vec3(.061,.056,.057)*smoothstep(.692,.874,skin68.b);
         ${l?`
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
      `:f?`
         outgoingLight+=beam68*(1.267+.714*fat68)+.134*rim68;
      `:`
         outgoingLight=mix(outgoingLight,diffuseColor.rgb,.171+.176*rim68);
         outgoingLight+=beam68*(.446+1.373*fat68)+.092*rim68;
      `}
      #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"qy_pan68_v1"+t}const{min:Os,max:ca,abs:Hs,sin:Ns,cos:Ks,exp:Es}=Math;let ho;const Wt=e=>Os(1,ca(0,e));function Gs(){if(ho)return ho;const e=512,t=new Uint8Array(e*e*4);for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++){const n=f*26.71/e,l=a*28.47/e,s=k(n*.713,l*.597,6.713),c=k(n*1.61+.373*s,l*.411,4.913),i=k(n*3.438+c,l*4.329,27.531),p=k(n*6.371,l*6.231,2.814),u=k(.257*n,.336*l,2.451),m=Ns(26.76*n+.471*s)*Ks(25.287*l+.716*c),g=Es(-((.461-p*.181-i*.731)**2)*153)*ca(0,i),d=.28*c+.14*s+.23*i-.29*g+.167*p+.034*m,h=.087*m+.183*s+.114*c+.143*i+.137*p-.346*g,v=Hs(.6*c+.516*s+.317*i+.287*p);t[r++]=255*Wt(.49+h),t[r++]=255*Wt(.496+d),t[r++]=255*Wt(v*.832+.143+.147*u),t[r++]=255*Wt(.516+.309*s+.297*u-.376*g+.09*i+.207*c)}const o=ho=new N(t,e,e);return o.wrapS=o.wrapT=je,o.minFilter=E,o.magFilter=K,o.needsUpdate=o.generateMipmaps=o.userData.shared=!0,o.anisotropy=4,o}function Ws(e,t,o){const a=t==="shahe",r=t==="prawn66",f=t==="soy66";if(o<2||!a&&!r&&!f)return;const n=e.onBeforeCompile,l=Gs();e.map=e.bumpMap=l,e.envMapIntensity=a?1.414:r?1.171:1.687;const s=a?"vec2(1.646,5.17)":r?"vec2(1.416,1.583)":"vec2(1.)";e.onBeforeCompile=c=>{n(c),c.vertexShader=c.vertexShader.replace("#include <uv_vertex>",`
       #include <uv_vertex>
       vMapUv*=${s};
       vBumpMapUv*=${s};
    `),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 starch66=texture2D(map,vMapUv);
       float flash66=smoothstep(.161,.811,starch66.a);
    `).replace("#include <roughnessmap_fragment>",`
       float roughnessFactor=roughness*mix(.751,1.297,1.-flash66);
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${a?`
         diffuseColor.rgb*=vec3(.884,.877,.864)+.133*starch66.g+.091*starch66.a;
         diffuseColor.rgb+=vec3(.05,.059,.061)*smoothstep(.591,.884,starch66.a);
       `:r?`
         float pigment66=smoothstep(.366,.84,starch66.b);
         float red66=max(0.,diffuseColor.r-diffuseColor.b);
         diffuseColor.rgb*=vec3(.96,.931,.927)+.123*starch66.g;
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.947,.167,.016),pigment66*red66*.661);
         diffuseColor.rgb+=vec3(.041,.033,.021)*starch66.a;
       `:"diffuseColor.rgb*=.963+.087*starch66.a;"}
    `).replace("#include <opaque_fragment>",`
       vec3 e66=normalize(vViewPosition);
       vec3 wr66=normalize((vec4(reflect(-e66,normal),0.)*viewMatrix).xyz);
       float rim66=1.-clamp(abs(dot(normal,e66)),0.,1.);
       float edge66=pow(rim66,3.1);
       // Broad panes alternate with the narrow reflections of the chrome
       // strip over the counter. The highlight slips over each raised fold.
       float panel66=pow(max(0.,dot(wr66,normalize(vec3(.61,.413,-.843)))),51.);
       float soft66=pow(max(0.,dot(wr66,normalize(vec3(-.463,.593,-.557)))),28.);
       float slot66=pow(max(0.,dot(wr66,normalize(vec3(-.673,.294,.491)))),91.);
       float key66=pow(max(0.,dot(wr66,normalize(vec3(.261,.741,.221)))),191.);
       float point66=pow(max(0.,dot(wr66,normalize(vec3(.513,.174,.613)))),173.);
       float bar66=exp2(-abs(wr66.y-.573-.271*wr66.x)*123.)*smoothstep(-.713,.126,wr66.z);
       float rail66=exp2(-abs(wr66.x+.717-.071*wr66.y)*111.)*smoothstep(-.214,.139,wr66.y);
       float louvre66=.291+.709*smoothstep(.014,.32,abs(sin(26.71*wr66.x-11.71*wr66.z)));
       float lamp66=smoothstep(.331,.641,starch66.a)*.851+.463;
       vec3 oil66=vec3(.819,.924,1.)*(panel66*1.711+soft66*.714)*louvre66;
       oil66+=vec3(1.,.976,.87)*(1.243*bar66+.481*rail66+slot66+1.611*key66+point66*.761);
       ${a?`
          vec3 milk66=diffuseColor.rgb*vec3(1.,.993,.974);
          outgoingLight=mix(outgoingLight,.966*milk66,.227+.161*rim66);
          outgoingLight+=milk66*.039;
          outgoingLight+=oil66*lamp66*(.956+.481*rim66)+vec3(.123,.146,.17)*edge66;
       `:r?`
          outgoingLight=mix(outgoingLight,diffuseColor.rgb,.187+.11*edge66);
          outgoingLight+=oil66*lamp66*(.626+.217*rim66)+vec3(.114,.076,.058)*edge66;
       `:`
          outgoingLight+=oil66*lamp66*(1.541+edge66)+edge66*.171;
       `}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy_shahe_v1"+t}let ke;function Xs(){if(ke)return ke;const e=768,t=e*e,o=new Uint8Array(t*4),a=new Float32Array(t),r=W(77348);for(let f=0;f<887;f++){const n=r(0,e),l=r(0,e),s=2.03+r()**2.217*19.706,c=r(.553,1.382),i=r(-.57,.56),p=r(.233,.81),u=r(.481,1.314),m=Math.ceil(2.61*s);for(let g=(l|0)-m;g<=l+m;g++)for(let d=(n|0)-m;d<=n+m;d++){const h=(d-n+.27*(g-l))/s,v=(g-l)/s,b=ot(h+i*v,v*c);if(b>1.391)continue;const x=(g+e)%e*e+(d+e)%e,y=1.207-b+.119*F(4.11*h+2.3*v)+.087*M(-3.43*h+8.14*v);a[x]=B(a[x],u*V(y/p))}}for(let f=0,n=0;f<e;f++)for(let l=0;l<e;l++,n++){const s=l/e*43.171,c=f/e*37.24,i=k(.47*s,.459*c,8.417),p=k(3.74*s,3.31*c,5.17),u=k(s*7.877,c*7.297,.914),m=k(s*1.74,c*1.59,7.931),g=k(s*.186,c*.21,1.113),d=s+.173*m+.316*i+.111*F(c*.443),v=(c+.093*m+.329*g+.217*i+.107*M(s*.316))/1.293,b=v-Math.floor(v),x=d/1.813+Math.floor(v)*.5+.197*m+.391*se(B(0,1-(2*b-1)**2)),y=x-Math.floor(x),w=ve(-((y-.813)**2)*119)*M(A*b),C=D(a[n]+a[n]*(.24*u+.31*m+.113*p)-.127*m+.077*p+.217*i),S=.39+.233*w+.217*i+.219*m+.19*u+.194*p+.074*C,z=s+.712*M(c*.448)+.31*M(s*.576+c*.231)+.052*m+.157*i,T=k(4.83*z,c*.614,8.37),L=H(F(z*3.147+.726*i))**9,$=.527+.236*T+.221*k(1.18*z,c*.591,2.091)+.161*p+.177*u-.187*L;o[4*n]=255*D(S),o[4*n+1]=255*C,o[4*n+2]=255*D($),o[4*n+3]=255*D(.548+.236*p+.311*u+.187*i+.187*m-.114*L)}return ke=new N(o,e,e),ke.anisotropy=4,ke.needsUpdate=ke.generateMipmaps=ke.userData.shared=!0,ke.wrapS=ke.wrapT=je,ke.magFilter=K,ke.minFilter=E,ke}function Ys(e,t,o){const a=t==="garoupaWrap"?0:["garoupa","fishFlake","fishStock","chive64","fishRib"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile;e.map=e.bumpMap=Xs(),e.envMapIntensity=[1.241,1.176,1.397,1.19,1.043][a],e.onBeforeCompile=f=>{r(f);const n=[.963,1.93,1.217,.467,.631][a],l=a===0?`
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
   `:"diffuseColor.rgb*=.879+.245*scale64.a;";f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
      vec4 scale64=texture2D(map,vMapUv);
   `+l).replace("#include <roughnessmap_fragment>",`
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
      outgoingLight+=(spec64*(.617+.561*scale64.a+.111*scale64.b)+.137*grazing64)*${n.toFixed(3)};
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
   `)},e.customProgramCacheKey=()=>"qy_garoupa_v3_"+a}let vo;function Js(){if(vo)return vo;const e=512,t=e*e,o=W(625189),a=new Float32Array(t),r=new Float32Array(t),f=new Uint8Array(4*t);for(let l=0;l<1791;l++){const s=o(0,e),c=o(0,e),i=o(.476,1.233),p=.86+o()**4*6.31,u=o(.447,.943),m=Math.ceil(1.46*p);for(let g=Math.round(c)-m;g<=c+m;g++)for(let d=Math.round(s)-m;d<=s+m;d++){const h=(g+e)%e*e+(d+e)%e,v=ot(d-s,(g-c)*i)/p;a[h]=B(a[h],u*se(B(0,1-v*v))),r[h]=B(r[h],u*V(4.51*(1.24-v)))}}for(let l=0,s=0;l<e;l++)for(let c=0;c<e;c++,s++){const i=c/512,p=l/512,u=k(i*12,p*12,8.52),m=k(i*61,p*61,11.73),g=k(i*117+.23,p*117-.24,23.513),d=k(i*219,p*219,17.93),h=k(i*341,p*341,18.411);f[4*s]=255*D(.484+.137*u+.244*m+.139*g+.096*d+.109*h+.453*a[s]-.119*r[s]),f[4*s+1]=255*D(.487+.473*u+.294*m+.167*g+.171*d),f[4*s+2]=255*D(.123+.086*g+.096*m+.946*r[s]),f[4*s+3]=255*D(.47+.41*d+.18*g+.484*h+.13*m)}const n=vo=new N(f,e,e);return n.generateMipmaps=n.needsUpdate=n.userData.shared=!0,n.minFilter=E,n.magFilter=K,n.wrapS=n.wrapT=ce,n.anisotropy=4,n}function Zs(e,t,o){const a=["chengFen","haMeat","haMince","bambooShoot","riceButter","riceCheung"].indexOf(t);if(a<0||o<2)return;e.map=e.bumpMap=Js();const r=e.onBeforeCompile;e.envMapIntensity=.917;const f=a===0||a===5;e.onBeforeCompile=n=>{r(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
     vec4 dewH=texture2D(map,vMapUv);
     float humid=smoothstep(.17,.779,dewH.b);
     float cloudy=smoothstep(.102,.909,dewH.g);
     float crystals=smoothstep(.386,.768,dewH.a);
     diffuseColor.rgb*=.88+.137*dewH.r+.043*dewH.g+.073*dewH.a;
     `+(a===1?`
       float veins=smoothstep(.031,.421,diffuseColor.r-diffuseColor.g);
       float edgeH=veins*(.137+.73*crystals);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.992,.196,.018),.787*edgeH);
       diffuseColor.gb+=vec2(.17,.18)*veins*(1.-crystals);
     `:"")+`
   `).replace("#include <roughnessmap_fragment>",`
     float roughnessFactor=.142+.069*dewH.a+.032*cloudy-.081*humid;
   `).replace("#include <opaque_fragment>",`
     vec3 rayH=normalize(vViewPosition);
     vec3 specH=normalize((vec4(reflect(-rayH,normal),0.)*viewMatrix).xyz);
     float rimH=pow(1.-clamp(abs(dot(normal,rayH)),0.,1.),2.327);
     float aH=exp2(-abs(specH.y-.694+.18*specH.z)*82.)*smoothstep(-.024,.471,specH.x);
     float bH=exp2(-abs(specH.x+.52+.12*specH.z)*107.)*smoothstep(.067,.636,specH.y);
     float cH=pow(max(0.,dot(specH,normalize(vec3(-.67,.615,.414)))),211.);
     float downH=pow(max(0.,dot(specH,normalize(vec3(-.073,.881,-.526)))),75.);
     float softH=pow(max(0.,dot(specH,normalize(vec3(.511,.713,-.414)))),43.);
     float topH=pow(max(0.,dot(specH,normalize(vec3(.181,.59,.863)))),151.);
     float upperH=exp2(-abs(specH.z-.683+specH.x*.18)*106.)*smoothstep(.03,.71,specH.y);
     float lH=(.679*upperH+.839*aH+.836*bH+1.079*cH+.993*topH+.684*downH+.246*softH)*(.831+humid*.831+.26*crystals);
     vec3 specularH=vec3(1.,.939,.917)*lH;
     `+(f?`
        vec3 indirectH=diffuseColor.rgb*vec3(.941,.897,.867)*(.597+.069*cloudy);
        outgoingLight=mix(outgoingLight,indirectH,.487+.073*rimH);
        outgoingLight+=vec3(.87,.93,1.)*(.013+.119*rimH)*(.68+.32*dewH.r)+specularH*1.533;
     `:`
        outgoingLight+=.055*diffuseColor.rgb+vec3(.971,.71,.513)*rimH*.064+.96*specularH;
     `)+`
     #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"qy_steam_"+a}let Se;function Qs(){if(Se)return Se;const e=512,t=new Uint8Array(e*e*4);for(let o=0,a=0;o<e;o++)for(let r=0;r<e;r++,a+=4){const f=.0713*r,n=.0691*o,l=k(f*4.134,n*4.246,3.477),s=k(f*.233,n*.291,5.664),c=k(f*.856,n*.917,2.736),i=k(f*.343,n*.49,12.174),p=1-D(H(i-.167)*11.281),u=.463*l+.273*s+.259*c;t[a]=255*D(.577+u*.414-.221*p+.108*c),t[a+1]=255*D(.379+.354*s+.276*c+.241*l+.161*p),t[a+2]=255*D(.214+s*.477+l*.468+.114*p),t[a+3]=255*D(.517+i*.576+.328*l)}return Se=new N(t,e,e),Se.wrapT=Se.wrapS=ce,Se.generateMipmaps=Se.needsUpdate=Se.userData.shared=!0,Se.magFilter=K,Se.minFilter=E,Se.anisotropy=4,Se}function en(e,t,o){if(o<2||!["confitGarlic","potatoRind","potatoFlour","garlicCoat"].includes(t))return;const a=t==="potatoRind",r=t==="potatoFlour",f=t==="confitGarlic",n=e.onBeforeCompile;e.map=e.bumpMap=Qs(),e.bumpScale=a?277e-6:r?371e-6:f?61e-6:154e-6,e.onBeforeCompile=l=>{n(l),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
       vec4 skin38=texture2D(map,vMapUv);
       float toast38=smoothstep(.481,.887,skin38.g);
       float flame38=smoothstep(.291,.79,skin38.b);
       `+(a?`
          diffuseColor.rgb*=mix(vec3(1.23,1.09,.87),vec3(.281,.133,.094),.817*toast38+.341*flame38);
       `:r?`
          diffuseColor.rgb*=vec3(1.026,1.021,.947)*(.821+.248*skin38.r+.137*skin38.a);
       `:f?`
          float f38=sin(11.3*vFlow.z+.83*vFlow.x+2.643*sin(.332*vFlow.x)+cos(.31*vFlow.z-.18*vFlow.x));
          float stripe38=pow(max(0.,f38),6.)*smoothstep(.384,.779,skin38.a);
          diffuseColor.rgb*=vec3(1.062,1.042,.837)*(.953+.098*skin38.a+.164*stripe38);
       `:"diffuseColor.rgb*=.876+.176*skin38.g+.104*skin38.a;")).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".21+.096*skin38.a+.217*toast38":f?".143+.046*skin38.a":r?".437+.191*skin38.a":".246+.116*skin38.a")+";").replace("#include <opaque_fragment>",a?`
           outgoingLight-=milk.x*(.264+.61*edge)*spec*toast38;
           #include <opaque_fragment>
       `:f?`
           vec3 h38=normalize(vec3(-.291,.761,.584));
           float sparkle38=pow(max(0.,dot(rv,h38)),121.);
           float light38=exp2(-abs(rv.x-.511+rv.z*.145)*57.)*smoothstep(.236,.586,rv.y);
           float tube38=exp2(-abs(rv.y-.791+.136*rv.x)*71.);
           outgoingLight+=vec3(1.,.951,.84)*(.813*sparkle38+.777*light38+.918*tube38)*(.581+.522*skin38.a);
           #include <opaque_fragment>
       `:"#include <opaque_fragment>")},e.customProgramCacheKey=()=>"qy_38_rosemary_"+t}let Xt;function tn(){if(Xt)return Xt;const e=768,t=e*e,o=W(788),a=new Float32Array(t),r=new Float32Array(t),f=new Float32Array(t);for(let s=0;s<6387;s++){const c=o(0,e),i=o(0,e),p=1.31+24*o()**7,u=p*o(.49,1.11),m=o()>.369,g=o(.168,.967);for(let d=Math.floor(i-u*1.31);d<i+u*1.31;d++)for(let h=Math.floor(c-p*1.31);h<c+p*1.31;h++){const v=(h+e)%e+(d+e)%e*e,b=((h-c)/p)**2+((d-i)/u)**2;if(b>1.513)continue;const x=Math.pow(B(0,1-b),.613);a[v]+=g*x*(m?.66:-.5),r[v]=B(r[v],g*ve(-H(b-.925)*6.114)),f[v]=B(f[v],x*g)}}const n=new Uint8Array(4*t);for(let s=0,c=0;s<e;s++)for(let i=0;i<e;i++,c++){const p=i*.0692,u=s*.0692,m=k(.521*p,.617*u,3.711),g=k(1.176*p,1.046*u,4.411),d=k(4.587*p,5.014*u,2.711);n[4*c]=255*D(.53+.562*a[c]+.103*r[c]+.211*m+.116*g+.077*d),n[4*c+1]=255*D(.377+.552*f[c]+.296*m+.183*g+.137*d),n[4*c+2]=255*D(.523+.268*d+.186*g+.137*f[c]-.391*r[c]),n[4*c+3]=255*D(.483+.278*m+.244*g+.177*d+.28*r[c])}const l=Xt=new N(n,e,e);return l.wrapS=l.wrapT=ce,l.generateMipmaps=l.userData.shared=l.needsUpdate=!0,l.magFilter=K,l.minFilter=E,l.anisotropy=4,Xt}function on(e,t,o){if(!["gruyere","stringCheese","bechamel","floret","brassica"].includes(t)||o<2)return;const a=t==="gruyere",r=t==="floret",f=t==="brassica",n=e.onBeforeCompile;e.map=e.bumpMap=tn(),e.bumpScale=a?336e-6:r?312e-6:f?118e-6:45e-6,e.onBeforeCompile=l=>{n(l),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
       vec4 foam38=texture2D(map,vMapUv);
       float oil38=foam38.b;
       float roast38=smoothstep(.64,.946,foam38.g);
       `+(a?`
          diffuseColor.rgb*=mix(vec3(1.082,1.111,1.061),vec3(.307,.119,.083),roast38);
          diffuseColor.rgb*=.834+.318*foam38.r+.079*foam38.a;
       `:r?`
          diffuseColor.rgb*=vec3(1.041,.991,.937)*(.732+.387*foam38.r+.196*foam38.b);
       `:f?`
          float fibre38=.5+.5*cos(vFlow.z*16.171+.381*vFlow.y+.371*vFlow.x);
          diffuseColor.rgb*=vec3(.973,1.01,1.016)*(.914+.066*fibre38+.082*foam38.a);
       `:`
          diffuseColor.rgb*=vec3(1.046,1.054,1.056)*(.937+.072*foam38.r+.033*foam38.b);
       `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".135+.087*roast38+.09*foam38.b":r?".233+.147*foam38.g":f?".247+.054*foam38.a":".146+.052*foam38.a")+";").replace("#include <opaque_fragment>",`
          float edge38=exp2(-abs(rv.y-.614+rv.x*.181)*61.);
          float heat38=pow(max(0.,dot(rv,normalize(vec3(.427,.933,.325)))),118.);
          float line38=exp2(-abs(rv.x-.463+rv.z*.163)*44.)*smoothstep(.233,.739,rv.y);
          outgoingLight+=vec3(1.,.891,.781)*(.51*edge38+.83*heat38+.631*line38)*(.288+.788*oil38)*`+(a?".937":r||f?".293":".651")+`;
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"isle38-gratin-"+t}let bo,xo;function an(e){if(e&&bo)return bo;if(!e&&xo)return xo;const t=384,o=W(1935),a=new Uint8Array(t*t*4),r=new Float32Array(t*t),f=new Float32Array(t*t);for(let l=0;l<1676;l++){const s=o(0,t),c=o(0,t),i=.51+5.83*o()**4,p=i*1.41,u=o(.337,1.117);for(let m=Math.floor(c-p);m<=c+p;m++)for(let g=Math.floor(s-p);g<=s+p;g++){const d=(g+t)%t+t*((m+t)%t),h=se((g-s)**2+(m-c)**2)/i;r[d]=B(r[d],u*V((1-h)*3.441)),f[d]=B(f[d],ve(-(((h-.794)*6.12)**2)))}}for(let l=0,s=0;l<t;l++)for(let c=0;c<t;c++,s++){const i=c*.0961,p=l*.0961,u=k(i*.223,p*.214,9.48),m=k(i*.642,p*.529,17.121),g=k(2.437*i,2.776*p,1.312),d=D(.417+.33*m+.317*g+.31*u),h=p+.067*M(i*1.64+.431*p)+.521*u,v=k(i*.211,h*2.06,16.123),b=k(i*.437,h*7.714,2.483);a[s*4]=255*D(e?.457+.348*v+.323*b+.173*g:.498+.225*u+.122*m+.111*g+.33*r[s]-.121*f[s]),a[s*4+1]=255*D(e?.474+.352*b+.381*v+.172*m:.327+.347*m+.284*u+.157*g),a[s*4+2]=255*D(e?.417+.441*m+.183*v+r[s]*.226:r[s]),a[s*4+3]=255*d}const n=new N(a,t,t);return n.wrapS=n.wrapT=ce,n.minFilter=E,n.magFilter=K,n.userData.shared=n.generateMipmaps=n.needsUpdate=!0,n.anisotropy=4,e?bo=n:xo=n,n}function rn(e,t,o){if(!["couscous","lambJus","lamb","lambCore","apricot","onion","terracotta"].includes(t)||o<2)return;const a=e.onBeforeCompile,r=t==="lamb"||t==="lambCore",f=t==="terracotta",n=t==="apricot",l=t==="couscous";e.map=e.bumpMap=an(r),e.onBeforeCompile=s=>{a(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
       vec4 base38=texture2D(map,vMapUv);
       float jus38=base38.b;
       float saffron38=base38.g;
    `+(r?`
       diffuseColor.rgb*=vec3(1.022,.973,.976)*(.427+.684*saffron38+.413*base38.r+.187*base38.a);
       diffuseColor.rgb*=mix(vec3(.642,.547,.472),vec3(1.153,1.068,1.024),smoothstep(.053,.641,base38.r));
    `:l?`
       float moisture38=smoothstep(.096,.571,.647-vColor.g);
       diffuseColor.rgb*=vec3(1.034,1.071,1.054)*(.811+.239*saffron38+.319*base38.a+.136*base38.b);
    `:f?`
       float kiln38=smoothstep(.571,.944,saffron38);
       diffuseColor.rgb*=mix(vec3(1.063),vec3(.714,.615,.677),kiln38);
       diffuseColor.rgb*=.915+.142*base38.a+.116*base38.r;
    `:n?`
       diffuseColor.rgb*=vec3(1.091,1.042,1.)*(.687+.426*saffron38+.293*base38.a+.171*jus38);
    `:`
       diffuseColor.rgb*=vec3(1.121,1.021,.974)*(.682+.563*saffron38+.232*base38.a+.496*jus38);
    `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(r?".136+.132*base38.a+.062*(1.-jus38)":l?".349-.19*moisture38+.053*saffron38":f?".158+.121*base38.r":".113+.082*saffron38+.036*base38.a")+";").replace("#include <opaque_fragment>",`
       float window38=exp2(-abs(rv.x-.518+rv.y*.227)*84.)*smoothstep(.223,.661,rv.y);
       float low38=pow(max(0.,dot(rv,normalize(vec3(-.367,.512,.61)))),95.);
       float led38=exp2(-abs(rv.y-.462-rv.z*.281)*117.);
       outgoingLight+=vec3(1.,.891,.739)*(.618*window38+1.017*low38+.611*led38)*(.416+.783*jus38)*`+(l?"(.184+.607*moisture38)":f?".472":".798")+`;
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38F_Souss_"+t}let yo;function sn(){if(yo)return yo;const e=512,t=e*e,o=W(681),a=new Float32Array(t),r=new Float32Array(t),f=new Float32Array(t);for(let s=0;s<3721;s++){const c=o(0,e),i=o(0,e),p=.62+6.115*o()**4,u=o(.483,1.311),m=o(.317,.987),g=p*1.511;for(let d=Math.floor(i-g);d<=i+g;d++)for(let h=Math.floor(c-g);h<=c+g;h++){const v=h-c,b=d-i,x=se(v*v+b*b)/p;if(x>1.464)continue;const y=(h+e)%e+e*((d+e)%e),w=1/u,C=se(v*v+(b+.317*v)**2*w*w)/p;a[y]=B(a[y],m*V((1.17-x)*2.47)),r[y]=B(r[y],m*V((1-C)*2.966)),f[y]=B(f[y],ve(-(((C-.917)*5.641)**2)))}}const n=new Uint8Array(4*t);for(let s=0,c=0;s<e;s++)for(let i=0;i<e;i++,c++){const p=i*.0883,u=s*.0883,m=k(.183*p,.226*u,2.331),g=k(.711*p,.647*u,5.721),d=k(3.752*p,3.163*u,11.33),h=k(1.747*p,2.116*u,7.776);n[c*4]=255*D(.51+.163*m+.274*g+.117*h+.181*d+.164*f[c]-.471*r[c]),n[c*4+1]=255*D(.449+.31*m+.306*g+.184*h+.127*d+.117*r[c]),n[c*4+2]=255*D(a[c]+.116*f[c]),n[c*4+3]=255*D(.271+.341*d+.211*h+.711*r[c])}const l=yo=new N(n,e,e);return l.wrapS=l.wrapT=ce,l.generateMipmaps=l.userData.shared=l.needsUpdate=!0,l.magFilter=K,l.minFilter=E,l.anisotropy=4,l}const P1={poached:`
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
 `};function nn(e,t,o){if(!P1[t]||o<2)return;const a=t==="eggOil"||t==="yolkLip",r=["sourdough","toastEdge"].includes(t),f=t==="ironPan",n=e.onBeforeCompile;e.map=e.bumpMap=sn(),e.onBeforeCompile=l=>{n(l),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>","vec4 skin38=texture2D(map,vMapUv);"+P1[t]),r||(l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor="+(a?".096+.017*skin38.g":f?".396+.172*skin38.r":t==="poached"?".161+.096*skin38.r":t==="matbucha"?".133+.147*skin38.a-.069*skin38.b":".154+.117*skin38.a")+";").replace("#include <opaque_fragment>",`
        float h38=exp2(-abs(rv.y-.722-rv.x*.091)*131.)*smoothstep(.197,.611,rv.x);
        float panel38=pow(max(0.,dot(rv,normalize(vec3(-.61,.91,.31)))),163.);
        float strip38=exp2(-abs(rv.x+.66-rv.z*.078)*59.)*smoothstep(.091,.63,rv.y);
        float card38=pow(max(0.,dot(rv,normalize(vec3(.661,.47,.617)))),283.);
        outgoingLight+=vec3(1.,.923,.861)*(.871*h38+.271*strip38+.949*panel38+.856*card38)*`+(a?"1.771":f?".163":"(.367+.817*skin38.b)")+`;
        #include <opaque_fragment>
     `))},e.customProgramCacheKey=()=>"38F_sklt_"+t}let Te;function cn(){if(Te)return Te;const e=512,t=e*e,o=W(16509),a=new Float32Array(t),r=new Float32Array(t);for(let l=0;l<3376;l++){const s=o(0,e),c=o(0,e),i=o(.36,1),p=.63+5.7*o()**2.716,u=o(.76,1.29),m=o(-.317,.326),g=2.4*p;for(let d=Math.floor(c-g);d<=c+g;d++)for(let h=Math.floor(s-g);h<=s+g;h++){const v=(d+e)%e*e+(h+e)%e,b=se(((h-s)*u+m*(d-c))**2+(d-c)**2)/p;b>1.5||(a[v]=B(a[v],i*se(B(0,1-b*b))),r[v]=B(r[v],V((1.33-b)*3.8)*i))}}const f=new Uint8Array(4*t),n=(l,s)=>((l+e)%e+(s+e)%e*e)*4;for(let l=0;l<e;l++)for(let s=0;s<e;s++){const c=s+l*e,i=s*.0711,p=l*.0711,u=k(i*.276,p*.27,4.19),m=k(i*.693,p*.631,.81),g=k(i*1.715,p*1.812,16.17),d=k(i*3.97,p*4.141,13.73),h=k(.47*i+1.124*u,.61*p+1.321*u,8.11),v=.51+.134*u+.28*m+.186*g+.171*d+.43*a[c]-.058*r[c];f[n(s,l)]=255*D(v),f[c*4+1]=255*D(.418+.246*u+.193*m+.171*g+.173*d+.417*h),f[c*4+2]=255*D(r[c]+.116+.17*m+.147*g),f[c*4+3]=255*D(.316+.581*d+.311*g+.171*m)}return Te=new N(f,e,e),Te.generateMipmaps=Te.needsUpdate=Te.userData.shared=!0,Te.minFilter=Z1,Te.magFilter=K,Te.wrapS=Te.wrapT=ce,Te.anisotropy=4,Te}function ln(e,t,o){const a=["aubergine","plumTomato","courgette","charPeel","piperade"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile,f=a<4?.693:1;e.map=e.bumpMap=cn(),e.onBeforeCompile=n=>{r(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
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
      outgoingLight+=vec3(1.,.984,.861)*(.62*strip38+1.077*sun38+.549*window38)*(.296+.174*cell38+.891*blister38)*${f.toFixed(3)};
      `+(a>4?`
      float high38=pow(max(0.,dot(rv,normalize(vec3(.537,.863,-.483)))),92.);
      float panel38=pow(max(0.,dot(rv,normalize(vec3(.75,.47,.325)))),165.);
      float band38=exp(-abs(rv.y-.767+rv.x*.19)*57.)*smoothstep(.44,.94,abs(rv.z));
      outgoingLight+=vec3(1.,.923,.864)*(.713*band38+high38*.817+panel38)*(1.+.91*oil38.b);
      outgoingLight+=.087*diffuseColor.rgb;
      `:"")+`
      #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"38_tian_"+a}const fn={puree91:[.416,.127,.41,.193,[1,.827,.533]],pea91:[.267,.415,.487,.41,[1,.776,.417]],hull91:[.191,.619,.466,.579,[1,.797,.433]],virgin91:[.126,.981,0,.063,[1,.827,.183]],turnipSilk:[.169,.863,.732,.79,[1,.946,.867]],loBak:[.427,.094,.73,.54,[1,.827,.631]],shred68:[.181,.849,.69,.764,[1,.947,.864]],pan68:[.497,.074,.13,.071,[1,.753,.491]],malt68:[.142,.841,.08,.14,[1,.641,.263]],shari:[.221,.577,.697,.617,[.982,.977,.936]],goldSand:[.383,.221,.41,.28,[1,.521,.074]],thigh67:[.247,.529,.412,.341,[1,.72,.517]],blackCap:[.223,.619,.184,.264,[1,.494,.163]],lotusLeaf:[.287,.327,.062,.041,[1,.704,.43]],stickyRice:[.196,.758,.737,.763,[1,.864,.67]],riceJelly:[.236,.373,.51,.48,[1,.854,.63]],bomba:[.351,.217,.38,.34,[1,.739,.49]],mash:[.618,.032,.32,.037,[1,.818,.566]],avocado:[.49,.112,.37,.19,[.871,1,.576]],olive:[.118,.948,0,.03,[1,.691,.183]],ribeye:[.349,.215,.33,.23,[1,.314,.187]],primeBark:[.633,.066,.079,.019,[1,.474,.296]],lipid:[.249,.49,.49,.41,[1,.785,.547]],auJus:[.127,.942,.059,.121,[1,.537,.188]],siuBark:[.292,.334,.19,.121,[1,.494,.216]],siuLean:[.386,.168,.23,.187,[1,.513,.341]],siuFat:[.237,.464,.37,.329,[1,.721,.469]],siuPlum:[.131,.871,.061,.196,[1,.547,.177]],siuJus:[.112,.976,.03,.113,[1,.477,.217]],whey48:[.112,.916,.099,.14,[1,.844,.71]],silkTofu:[.267,.401,.714,.638,[1,.948,.83]],curd:[.254,.519,.598,.657,[1,.872,.727]],goma:[.156,.843,.182,.193,[1,.739,.397]],poached:[.316,.29,.74,.55,[1,.926,.812]],eggOil:[.124,.921,.137,.159,[1,.768,.337]],yolkLip:[.147,.826,.194,.271,[1,.512,.041]],matbucha:[.32,.242,.181,.139,[1,.327,.091]],tomatoSkin:[.238,.518,.193,.161,[1,.296,.081]]},kt=e=>Number(e).toFixed(5),un=e=>"vec3("+e.map(kt).join(",")+")";function pn(e,t){return t<2?"":e==="puree91"?`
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
 `:""}function mn(e,t,o){const a=fn[t];if(!a||!o)return;const[r,f,n,l,s]=a,c=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+"/window/7/"+t+"/"+o,e.envMapIntensity=.44+.45*f,e.roughness=r;const p=["virgin91","malt68","auJus","olive","siuPlum","siuJus","eggOil","yolkLip","goma","whey48"].includes(t),u=["puree91","mash","primeBark","avocado","pan68"].includes(t),m=t==="loBak"||t==="shred68"||t==="turnipSilk",g=["shari","riceJelly","bomba","stickyRice"].includes(t),d=t==="silkTofu"||t==="curd";e.onBeforeCompile=function(h,...v){c.call(this,h,...v),h.fragmentShader=h.fragmentShader.replace("#include <metalnessmap_fragment>",`
       float rT=${kt(r)},oilT=${kt(f)},wrapT=${kt(n)},throughT=${kt(l)};
       vec3 tissueT=${un(s)};
       ${pn(t,o)}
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
          ${d?`
             bodyT*=vec3(.981,1.006,1.08)*(1.-.114*satT);
             bodyT+=vec3(.023,.019,.013)*satT;
          `:g?`
             bodyT*=vec3(.946,.966,.988)*(1.-.1*edgeT);
             bodyT+=vec3(.071,.063,.054)*edgeT;
          `:m?`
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
          ${m||g||d||p?`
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
    `)}}let Fe;function gn(){if(Fe)return Fe;const e=384,t=W(989317),o=new Uint8Array(4*e*e);for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++,r+=4){const n=f*.084,l=a*.091,s=k(.216*n,.307*l,7.16),c=k(.473*n,2.337*l,3.06),i=k(2.141*n,1.971*l,1.131),p=k(3.91*n,3.87*l,13.1),u=V((i-.233)*2.6);o[r]=255*D(.54+.236*s+.164*c+.161*i+.179*p),o[r+1]=255*D(.45+.52*s+.19*c+.173*p),o[r+2]=255*D(.133+.287*c+.191*i+.497*u+.391*p),o[r+3]=255*D(.33+.43*c+.263*i+.218*s+t(-.111,.121))}return Fe=new N(o,e,e),Fe.wrapS=Fe.wrapT=ce,Fe.minFilter=E,Fe.magFilter=K,Fe.generateMipmaps=Fe.userData.shared=Fe.needsUpdate=!0,Fe.anisotropy=4,Fe}function dn(e,t,o){const a=["shari","stickyRice","bomba","riceJelly","starchThread","curedYolk"].indexOf(t);if(a<0||o<2)return;const r=e.onBeforeCompile,f=a===0,n=a===4,l=a===5,s=a===0?"vec3(.96,1.,1.071)":l?"vec3(1.163,.813,.613)":"vec3(1.086,.957,.823)";e.map=e.bumpMap=gn(),e.onBeforeCompile=c=>{r(c),a===1&&(c.vertexShader=`attribute vec4 grain67; varying vec4 starch67; varying vec4 slope67;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
       `),c.fragmentShader=`varying vec4 starch67; varying vec4 slope67;
`+c.fragmentShader),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 starch38=texture2D(map,vMapUv);
       float gel38=smoothstep(.217,.871,starch38.b);
       float pith38=smoothstep(-.07,1.181,starch38.g);
       `+(l?`
       diffuseColor.rgb*=.549+.413*starch38.r+.212*starch38.b+.398*starch38.g;
       `:`
       diffuseColor.rgb*=.841+.106*starch38.r+.131*starch38.g+.071*starch38.a;
       `)).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=`+(l?".327+.157*starch38.a-.229*gel38":n?".091+.026*gel38":".123+.079*starch38.a-.037*gel38")+`;
       `).replace("#include <opaque_fragment>",`
          float forward38=pow(max(0.,dot(wn,normalize(vec3(.51,-.8,.234)))),2.);
          float scattering38=.67+.35*dot(wn,normalize(vec3(-.41,.6,.18)));
          float fres38=pow(1.-clamp(dot(eye,normal),0.,1.),2.041);
          float inner38=.113*scattering38+(.113+.102*fres38)*(.246+pith38)+.247*forward38;
          vec3 dye38=diffuseColor.rgb*${s};
          outgoingLight=outgoingLight*(.883+.081*pith38)+dye38*inner38;
          float card38=pow(max(0.,dot(rv,normalize(vec3(-.673,.826,.44)))),83.);
          float tall38=exp2(-abs(rv.z-.682-rv.x*.194)*73.)*smoothstep(.321,.761,rv.y);
          float lamp38=pow(max(0.,dot(rv,normalize(vec3(.48,.691,.341)))),142.);
          float ceil38=exp2(-abs(rv.x+.22-rv.y*.131)*86.)*smoothstep(.514,.871,rv.y);
          float wet38=(card38+.557*tall38+lamp38+.393*ceil38)*(.339+.337*gel38+.216*starch38.a+.277*fres38);
          outgoingLight+=vec3(1.,.954,.847)*wet38*`+[2.167,1.236,.839,.711,1.971,.451][a]+`;
          `+(f?`
          // A cool clear band remains on the swollen shoulders of vinegar
          // rice. White starchy cores scatter across the contact shadow.
          float shoulder38=pow(max(0.,dot(eye,normal)),2.3);
          vec3 pearl38=vec3(.733,.749,.827)*(.413+.337*scattering38+.133*gel38);
          outgoingLight=outgoingLight*mix(vec3(.722,.763,.854),vec3(.951),shoulder38)*.815;
          outgoingLight+=pearl38*(.141+.214*fres38+.119*(1.-shoulder38));
          outgoingLight+=(.102*shoulder38+.016*pith38)*diffuseColor.rgb;
          outgoingLight*=1.-.087*smoothstep(.21,.85,wn.y);
          float long38=exp2(-abs(rv.z+.661-.187*rv.x)*63.)*smoothstep(.194,.587,rv.y);
          outgoingLight+=vec3(1.,.972,.947)*(.277*long38+.327*pane)*(.51+gel38);
          `:"")+`
          `+(n?"diffuseColor.a=clamp(.247+.213*pith38+.416*fres38+1.14*wet38,.23,.943);":"")+`
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"38F_amylose_"+t}function hn(e,t,o){const a=["quinoaHeart","quinoaGerm","kabocha","pepita","babySpinach","walnut","crystalCup","crystalRim","clarityLid"].indexOf(t);if(a<0)return;const r=a>=6;r&&(e.envMapIntensity=.472,e.forceSinglePass=!0,e.side=Lt);const f=a===0||a===1;e.onBeforeCompile=n=>{const l=`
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
    `;let s;r?s=`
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
    `:f?s=`
       float pearl89=.127+.271*bevel89+.114*roll89+.116*(1.-crest89);
       outgoingLight=outgoingLight*.798+diffuseColor.rgb*vec3(1.163,1.021,.939)*pearl89;
       outgoingLight+=vec3(1.,.914,.828)*((film89+.416*halo89)*`+(a===1?".57":".951")+`+.092*roll89);
       outgoingLight+=vec3(.039,.021,.009)*crest89;
    `:s=`
       float cup89=film89+halo89*.497;
       outgoingLight+=diffuseColor.rgb*(.121+.152*bevel89+.149*roll89);
       outgoingLight+=vec3(1.,.947,.849)*cup89*`+[.673,.194,.437,.11][a-2]+`;
    `,n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",l+s+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"QY_89_"+a+"_"+o}let wo;function vn(){if(wo)return wo;const e=768,t=e*e,o=W(5216),a=new Float32Array(t),r=new Float32Array(t),f=new Float32Array(t),n=new Uint8Array(t*4),l=(i,p,u,m,g,d)=>{const h=B(0,Math.floor(i-u)),v=te(e-1,i+u),b=B(0,Math.floor(p-m)),x=te(e-1,p+m);for(let y=b;y<=x;y++)for(let w=h;w<=v;w++){const C=((w-i)/u)**2+((y-p)/m)**2;C<1&&(g[y*e+w]=B(g[y*e+w],d*(1-C)**.676))}};function s(i,p,u,m,g,d){let h=0,v=u,b=o(0,3);const x=g/(d>1?6:4);let y=.11*g;for(let w=0;w<g;w++){const C=w/g;if(i<0||i>=e||p>e)break;const S=m*(1-.653*C);l(i,p,S+.68,S+.73,a,1.041-.131*(3-d)),d>=1&&l(i,p,.53*S+.37,.63*S+.441,r,.841+.151*d),d>0&&w>y&&(s(i,p,v+(y%2>1?-1:1)*o(.373,1.061),m*.462,g*o(.311,.561),d-1),y+=x*o(.61,1.474)),h=.87*h+o(-.113,.113)*(.43+.41/(d+1)),v=v*.887+u*.113+h*.147+.013*M(.261*w+b),i+=M(v),p+=F(v)}}for(let i=-6;i<=6;i++)s(.5*e+i*7.31,-17,i*.21+o(-.067,.063),o(1.17,3.17),e*o(.81,1.214),3);for(let i=0;i<1241;i++){const p=.41+3.871*o()**3;l(o(0,e),o(0,e),p,o(.86,1.27)*p,f,o(.417,1))}for(let i=0,p=0;i<e;i++)for(let u=0;u<e;u++,p++){const m=u*.087,g=i*.101,d=k(.164*m,.161*g,71.716),h=k(.554*m,.341*g,2.281),v=k(.951*m,1.076*g,14.631),b=k(2.311*m,1.117*g,8.474),x=M(3.41*m+1.241*g+.83*v+1.71*h+1.11*d);n[p*4]=255*D(.411+.133*d+.113*h+.086*v+.104*b+.108*x+.317*a[p]+.463*f[p]),n[p*4+1]=255*D(.411+.371*d+.23*h+.226*v+.113*b),n[p*4+2]=255*D(.491*a[p]+.467*r[p]),n[p*4+3]=255*D(.141+.131*v+.133*h+f[p])}const c=wo=new N(n,e,e);return c.wrapS=c.wrapT=je,c.magFilter=K,c.minFilter=E,c.anisotropy=4,c.generateMipmaps=c.needsUpdate=c.userData.shared=!0,c}function bn(e,t,o){if(t!=="lotusLeaf"||o<2)return;e.map=e.bumpMap=vn();const a=e.onBeforeCompile;e.onBeforeCompile=r=>{a(r),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.customProgramCacheKey=()=>"38F_lotus_leaf"}let _e;function xn(){if(_e)return _e;const e=768,t=W(31518),o=new Float32Array(e*e),a=o.slice(),r=o.slice(),f=o.slice();for(let l=0;l<9853;l++){const s=t(0,e),c=t(0,e),i=1.341+14.377*t()**3,p=i*t(.311,1.227),u=t(0,I),m=M(u),g=F(u),d=t(.7,1.133)*se(i)*.207,h=t(-.162,.321),v=B(i,p)*1.39,b=t(),x=Math.floor(t(3,8));for(let y=Math.floor(s-v);y<s+v;y++)for(let w=Math.floor(c-v);w<c+v;w++){const C=((y-s)*g+(w-c)*m)/i,S=((w-c)*g-(y-s)*m)/p,z=se(C*C+S*S)+.171*F(x*Math.atan2(C,S)+u);if(z>=1.49)continue;const T=(y+e)%e+e*((w+e)%e),L=V((1.4-z)*1.81),$=B(0,1-z*z)**.641*d;$>o[T]&&(o[T]=$,f[T]=b,a[T]=h),r[T]=B(r[T],L)}}const n=new Uint8Array(e*e*4);for(let l=0,s=0;l<e;l++)for(let c=0;c<e;c++,s++){const i=c/21,p=l/21,u=k(i*.712,p*.726,3.71),m=k(i*3.34,p*3.73,11.71),g=k(i*7.34,p*7.13,5.71),d=o[s];n[4*s]=255*D(.27+.653*d+.119*u+.186*m+.198*g+.086*t(-1,1)),n[4*s+1]=255*D(.418+a[s]+.326*u+.186*g+.152*m),n[4*s+2]=255*D(.744-.43*r[s]+.882*d+.177*u+.123*g),n[4*s+3]=255*D(f[s]*.773+.373*m)}return _e=new N(n,e,e),_e.wrapS=_e.wrapT=ce,_e.magFilter=K,_e.minFilter=E,_e.anisotropy=4,_e.generateMipmaps=_e.needsUpdate=_e.userData.shared=!0,_e}function yn(e,t,o){t==="breadFry"&&(e.envMapIntensity=1.186,!(o<2)&&(e.map=e.bumpMap=xn(),e.bumpScale=538e-6,e.customProgramCacheKey=()=>"38f_panade",e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","vec4 crumb=texture2D(map,vMapUv);").replace("#include <color_fragment>",`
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
     `)}))}const Mo=new Map;function q1(e,t){const o=e,a=W(t),r=Array.from({length:o*o},()=>[a(.03,.97),a(.03,.97)]);return(f,n)=>{const l=f*o,s=n*o,c=Math.floor(l),i=Math.floor(s);let p=1e6,u=1e6;for(let m=i-1;m<=i+1;m++)for(let g=c-1;g<=c+1;g++){const d=r[(m+o*9)%o*o+(g+o*9)%o],h=(d[0]+g-l)**2+(d[1]+m-s)**2;h<p?(u=p,p=h):h<u&&(u=h)}return se(u)-se(p)}}function wn(e){if(Mo.has(e))return Mo.get(e);const t=e==="tuber",o=e==="formaggio",a=t?768:512,r=t?768:512,f=new Uint8Array(a*r*4),n=q1(16,891),l=q1(39,3281);for(let c=0,i=0;c<r;c++)for(let p=0;p<a;p++,i+=4){const u=p/a,m=c/r,g=u*43,d=m*43,h=k(g*4.812,d*5.237,11.378),v=k(g*2.633,d*2.917,6.684),b=k(g*.971,d*.779,13.51),x=k(g*.211,d*.219,4.69);if(t){const y=u+.026*x+.0097*b+.0024*v,w=m+.012*k(g*.291,d*.313,9.511)+.016*F(u*37)+.004*b+.0011*h,C=V((.139+.052*x+.021*h-n(y,w))/.09),S=V((.112+.034*b-l(y,w))/.104),z=D(.831*C+.644*S*V((x+.283)*2.98));f[i]=255*D(.374+.263*z+.089*v+.114*h),f[i+1]=255*D(.311+.516*x+.139*v+.173*b),f[i+2]=255*z,f[i+3]=255*D(.411+.183*v+.218*b+.187*h)}else{const y=k(g*.462,5.229*d+1.679*x,3.697),w=k(g*.119,1.889*d+1.91*x,7.93),C=V((.637*h+.489*v+.297*b-.528)*6.742),S=V((.827*b+.419*v+.229*x+.214*h-.881)*11.148),z=.112*h+.224*v+.107*x+.142*b,T=.253*y+.212*w+.078*b;f[i]=255*D(.431+T*(o?.944:.263)+z*(o?.633:.481)+C*.204+S*.193),f[i+1]=255*D(.413+.229*v+.116*x+.108*b+.173*h+T),f[i+2]=255*S,f[i+3]=255*D(C+.211+.116*v+.131*h)}}const s=new N(f,a,r);return s.generateMipmaps=!0,s.minFilter=E,s.magFilter=K,s.wrapS=s.wrapT=ce,s.anisotropy=4,s.userData.shared=!0,s.needsUpdate=!0,Mo.set(e,s),s}function Mn(e,t,o){if(!["pappardelle","formaggio","tuber","panna"].includes(t))return;const a=t==="tuber",r=t==="formaggio",f=t==="panna",n=o>1&&!f;n&&(e.map=e.bumpMap=wn(t),e.bumpScale=r?424e-6:a?152e-6:104e-6),e.envMapIntensity=r?.842:1.47,e.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",n?"vec4 pasta38=texture2D(map,vMapUv);":"vec4 pasta38=vec4(.454,.391,.0,.26);").replace("#include <color_fragment>",`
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
    `)},e.customProgramCacheKey=()=>"38_pasta_"+t+o}const{min:Cn,max:zn,sin:kn,exp:Sn}=Math,He=e=>zn(0,Cn(1,e)),Re=e=>He(e)**2*(3-2*He(e)),pt=e=>Sn(-e*e);let A1,U1;function B1(e,t,o,a=!1){const r=new Uint8Array(e*t*4);for(let n=0,l=0;n<t;n++)for(let s=0;s<e;s++,l+=4)o(s/e,n/t,r,l);const f=new N(r,e,t);return f.generateMipmaps=f.needsUpdate=f.userData.shared=!0,f.minFilter=E,f.magFilter=K,f.anisotropy=4,a&&(f.wrapS=f.wrapT=je),f}function Tn(e,t,o,a){const r=(e-.5)*148,f=t*91,n=k(.099*r,.096*f,71.171),l=k(.283*r,.263*f,58.571),s=k(r*1.134,f*.951,61.973),c=k(3.51*r,3.713*f,12.37),i=k(r*6.36,5.31*f,21.617),p=f*.731-r*.639+.006*r*r+.0093*r*(f-31.361)+1.46*n+.798*l+.297*s,u=.771*r+.713*f,m=k(p*.431,u*.109,13.473),g=k(p*.941+.71*m,u*.397-.213*m,61.481),d=k(p*3.61+1.137*m,u*.446,53.166),h=k(p*6.873+.819*m,u*1.91,33.376),v=(r-9.37)/34.67,b=(f-31.7-4.37*v)/27.63,x=Re((1.22-v*v-b*b)*3.43),y=.341*r+.713*f+1.36*kn(.096*r)+.757*n+.293*l+.153*s,w=k(y*1.27,(.717*r-.613*f)*.197,9.716),C=g*x+w*(1-x),S=pt((C-.136*m+.136*s)*5.13)*Re((.733*l+.737*m+.41)*1.601),z=pt((C+.31-.217*d)*4.16)*Re((s+.947*n+.571)*1.341),T=pt((d+.11*h)*5.14)*Re((g-.114+.634*l)*2.041),L=Re((c+.43*s+.36*h+.23*l-.676)*2.241),$=pt((C-.171+.073*s)*5.79)*Re((l+.519)*1.13);o[a]=255*He(.531+.097*C+.142*d+.071*h+.041*i+.073*s+.043*c+.082*m-.233*S+.211*L+.208*z-.157*T),o[a+1]=255*He(.317+.134*g+.261*s+.527*$+.176*h+.859*L-.217*S),o[a+2]=255*He(.524+.139*C+.093*d+.113*m+.103*s-.411*S+.284*z-.173*T),o[a+3]=255*He(.391+.167*g+.166*c+.14*s+.197*n+.271*S-.361*L)}function Fn(e,t,o,a){const r=e*22.73,f=t*22.73,n=k(r*.914,f*.887,41.613),l=k(r*1.417,f*1.341,31.31),s=k(r*3.941,f*2.764,41.711),c=k(r*7.041,f*8.167,3.043),i=k(r*11.711,f*11.776,15.831),p=n+.361*l+.281*s,u=pt((p-.127)*6.174)*Re((l+.451)*2.398),m=Re((p+.461)*1.73),g=Re((.573*l-.343*i+.311*s-.376*n+.166)*1.833),d=pt((p+.261)*5.411)*Re((s+.347)*2.381);o[a]=255*He(.379+.31*m+.116*l+.157*s+.126*c+.094*i-.243*u+.183*d),o[a+1]=255*He(.116+.634*g+.183*s+.127*d+.163*c),o[a+2]=255*He(.51+.176*l+.198*s+.269*n+.097*c-.376*u-.213*d),o[a+3]=255*He(.517+.216*l-.479*g+.224*s+.116*i+.228*u)}function _n(e,t,o){const a=t==="ribeye";if(!(a||t==="primeBark")||!o)return;const f=o===2;f&&(e.map=e.bumpMap=a?A1??(A1=B1(1344,832,Tn)):U1??(U1=B1(512,512,Fn,!0)),e.bumpScale=a?159e-6:298e-6),e.onBeforeCompile=n=>{n.vertexShader=`attribute vec4 section49; varying vec4 muscle49;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
muscle49=section49;`),n.fragmentShader=`varying vec4 muscle49;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",f?"vec4 fibre38=texture2D(map,vMapUv);":"vec4 fibre38=vec4(.54,.347,.49,.453);").replace("#include <color_fragment>",`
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
       `))},e.customProgramCacheKey=()=>"49/rib/"+t+o}const{min:Ln,max:la,sin:ct,cos:Co,floor:zo,sqrt:Dn,exp:$n,PI:j1}=Math,lt=e=>Ln(1,la(e,0));let Le;function Pn(){if(Le)return Le;const e=1024,t=960,o=new Uint8Array(e*t*4);for(let a=0,r=0;a<t;a++)for(let f=0;f<e;f++,r+=4){const n=f/e*34,l=a/t*51,s=k(n*.478,l*.376,1.21),c=k(n*.971,l*1.429,2.376),i=k(n*2.771,l*4.269,12.48),p=k(n*8.321,l*7.11,1.14),u=k(n*2.318,l*6.86,3.718),m=n+.23*ct(.48*l+n*.094)+s*.214+.098*c,d=(l+.232*ct(.233*l+.428*n)+.116*c)/.584,h=m/.913+zo(d)*.5,v=d-zo(d),b=h+Dn(la(0,1-(2*v-1)**2))*.412,x=b-zo(b),y=$n(-134*(x-.836)**2)*(.4+.59*ct(j1*v)),w=.53+.18*Co(5.1*x+1.476)+.54*y-.064*ct(j1*v),C=n+1.487*ct(.328*l-.133*n)+.327*Co(.676*l+.288*n)+c*.269+s*.807+.147*i+.14*l,S=.5+.5*Co(C*.917+.862*ct(.312*n+.149*l)),z=lt(.967-(l-22)*.011-.00123*(l-22)**2+.202*s),T=lt((S-.316-.197*(1-z)+.092*i)*1.814)*z;o[r]=255*lt(.412+(w-.426)*.457+.151*i+.149*p+.211*u+.071*c),o[r+1]=255*lt(.062+.179*z+.832*T+.071*u+.059*s),o[r+2]=255*lt(.418+.349*w+.148*c+.191*i+.194*p+.146*u),o[r+3]=255*lt(.437+.377*s+.248*i+.236*u+.134*c+.172*p)}return Le=new N(o,e,t),Le.wrapS=Le.wrapT=je,Le.magFilter=K,Le.minFilter=E,Le.generateMipmaps=!0,Le.anisotropy=4,Le.needsUpdate=!0,Le.userData.shared=!0,Le}const ko=`
   vec3 gaze38=normalize(vViewPosition);
   vec3 rd38=normalize((vec4(reflect(-gaze38,normal),0.)*viewMatrix).xyz);
   float cos38=clamp(abs(dot(gaze38,normal)),0.,1.);
   float rim38=1.-cos38;
   float high38=exp2(-abs(rd38.x+.394)*32.)*smoothstep(.32,.688,rd38.y);
   float spot38=pow(clamp(dot(rd38,normalize(vec3(.638,.617,.247))),0.,1.),124.);
   spot38+=pow(clamp(dot(rd38,normalize(vec3(.195,.931,-.607))),0.,1.),53.);
   float mid38=pow(clamp(dot(rd38,normalize(vec3(-.491,.889,-.197))),0.,1.),16.);
`;function qn(e,t,o){if(["scaled","kombu","cedar","cured","kasanegi","flatCover"].includes(t)){if(t==="flatCover")e.envMapIntensity=1.392,e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",ko+`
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
       `)};else if(t==="scaled"){const a=o===2;a&&(e.map=e.bumpMap=Pn(),e.bumpScale=92e-6),e.envMapIntensity=1.07,e.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",a?"vec4 fish38=texture2D(map,vMapUv);":"vec4 fish38=vec4(.401,.287,.51,.416);").replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 tint38=mix(vec3(.821,.834,.843),vec3(.271,.469,.67),smoothstep(.031,.318,fish38.g));
          tint38=mix(tint38,vec3(.008,.026,.049),smoothstep(.255,.721,fish38.g));
          diffuseColor.rgb*=tint38*(.527+.794*fish38.b);
       `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=.139+.163*fish38.a+.065*fish38.g;
       `).replace("#include <opaque_fragment>",ko+`
          float wink38= .361+.794*fish38.b;
          vec3 prism38=vec3(.892,.943,1.)+.174*cos(12.631*cos38+3.11*fish38.a+rd38.x*3.138+vec3(.7,2.49,4.11));
          vec3 glitter38=prism38*wink38*(.031+.149*mid38+.816*high38+1.08*spot38+.158*rim38);
          outgoingLight=outgoingLight*.776+glitter38*mix(1.,.281,smoothstep(.3,.771,fish38.g));
          #include <opaque_fragment>`)}}else t==="kombu"&&(e.depthWrite=!0),e.envMapIntensity=t==="kombu"?1.58:1.25,e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",ko+(t==="kombu"?`
          float flash38= .666*high38+.274*mid38+1.197*spot38;
          diffuseColor.a=clamp(.321+.397*rim38*rim38+.422*flash38,.26,.92);
          outgoingLight=mix(outgoingLight*.753,vec3(.521,.301,.034),.26)+vec3(.984,.971,.927)*flash38;
       `:`
          outgoingLight+=.132*diffuseColor.rgb+.078*rim38+vec3(1.,.918,.825)*(.382*spot38+.229*high38+.137*mid38);
       `)+`
#include <opaque_fragment>`)};e.customProgramCacheKey=()=>"isle38_battera_"+t+o}}const{min:fa,max:ua,pow:An,sin:Un}=Math,Yt=e=>255*ua(0,fa(1,e));let De;function Bn(){if(De)return De;const e=1024,t=new Uint8Array(e*e*4);for(let o=0,a=0;o<e;o++)for(let r=0;r<e;r++,a+=4){const f=53*r/e,n=42*o/e,l=k(.211*f,.221*n,7.52),s=k(.569*f,.747*n,11.78),c=k(1.881*f,2.274*n,2.913),i=k(9.477*f,10.237*n,1.38),p=k(4.861*f+.216*c,4.271*n+.169*s,24.767),u=An(ua(0,fa(1,(p+.294*i-.269)*1.846)),2),m=.427*l+.342*s+.188*c+.14*p+.107*i+.048*Un(.463*f+.397*n);t[a]=Yt(.519+.141*s+.188*c+.136*p+.092*i-.421*u),t[a+1]=Yt((m+.338)*1.579),t[a+2]=Yt(.51+.281*s+.281*c+.221*p+.149*i),t[a+3]=Yt(.158+.814*u+.097*i+.084*p)}return De=new N(t,e,e),De.wrapS=De.wrapT=je,De.magFilter=K,De.minFilter=E,De.generateMipmaps=!0,De.anisotropy=4,De.needsUpdate=!0,De.userData.shared=!0,De}function jn(e,t,o){if(!["dashi","tetsu"].includes(t))return;const a=t==="tetsu";o===2&&(e.bumpMap=e.map=Bn(),e.bumpScale=a?129e-6:66e-6),e.envMapIntensity=a?1.437:1.131,e.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",o===2?"vec4 texture38=texture2D(map,vMapUv);":"vec4 texture38=vec4(.537,.48,.5,.11);").replace("#include <color_fragment>",`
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
     `)},e.customProgramCacheKey=()=>"isle38_egg_"+t+o}const{min:Vn,max:In}=Math;let $e;function Rn(){if($e)return $e;const e=1024,t=1024,o=new Uint8Array(e*t*4),a=r=>In(0,Vn(r,1));for(let r=0,f=0;r<t;r++)for(let n=0;n<e;n++,f+=4){const l=81*n/e,s=71*r/t,c=k(l*.164,s*.132,12.162),i=k(l*.381,s*.427,6.74),p=k(l*1.384,s*1.852,16.87),u=k(l*3.481,s*3.421,4.22),m=k(l*7.71,s*7.821,17.2),g=.183*c+.362*i+.147*p+.169*u+.101*m,d=a((u-.498)*2.367);o[f]=255*a(.511+.147*i+.193*p+.13*u+.167*m-.317*d),o[f+1]=255*a(.134+g*1.55),o[f+2]=255*a(.5+.223*u+.179*m+.149*p+.136*c+.179*i),o[f+3]=255*a(.246+.116*m+.334*d+.349*p+.094*u)}return $e=new N(o,e,t),$e.wrapS=$e.wrapT=je,$e.magFilter=K,$e.minFilter=E,$e.anisotropy=4,$e.generateMipmaps=!0,$e.needsUpdate=!0,$e.userData.shared=!0,$e}function On(e,t,o){if(!["masa","guac","cochinita"].includes(t))return;const a=t==="masa",r=t==="guac";o===2&&(e.map=e.bumpMap=Rn(),e.bumpScale=a?284e-6:r?132e-6:143e-6),e.envMapIntensity=a?.774:1.427,e.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",o===2?"vec4 mill38=texture2D(map,vMapUv);":"vec4 mill38=vec4(.52,.12,.53,.31);").replace("#include <color_fragment>",`
          #include <color_fragment>
          float crumb38=mill38.b;
          float dots38=mill38.a;
          `+(a?`
            float burn38=smoothstep(.562,.997,mill38.g+.252*dots38);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.104,.034,.007),burn38*burn38*.964);
            diffuseColor.rgb*=1.113-.361*dots38-.089*crumb38;
         `:r?`
            diffuseColor.rgb*=1.094+.176*crumb38-.384*dots38;
         `:`
            diffuseColor.rgb*=.849+.318*crumb38-.056*dots38;
         `)).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=`+(a?".568":r?".164":".237")+`+.186*dots38+.042*crumb38;
       `).replace("#include <opaque_fragment>",`
          vec3 eye38=normalize(vViewPosition);
          vec3 vr38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
          float rim38=1.-clamp(abs(dot(eye38,normal)),0.,1.);
          float catch38=pow(max(dot(vr38,normalize(vec3(-.381,.671,-.62))),0.),51.);
          float bright38=pow(max(dot(vr38,normalize(vec3(.821,.591,-.269))),0.),86.);
          float bounce38=pow(max(dot(vr38,normalize(vec3(.177,.983,.347))),0.),113.);
          float ceiling38=exp2(-abs(vr38.x+.489)*37.)*smoothstep(.264,.668,vr38.y);
          float card38=exp2(-abs(vr38.y-.531+vr38.x*.047)*55.)*smoothstep(.117,.479,-vr38.z);
          float wet38=catch38+bright38*.77+ceiling38*.721+card38*.411+bounce38;
          outgoingLight+=diffuseColor.rgb*(.121+.163*rim38)*vec3(1.,.939,.693);
          outgoingLight+=vec3(.947,.993,.98)*wet38*`+(a?".029":r?".712":".491")+`*(1.19-.42*dots38);
          #include <opaque_fragment>
       `)},e.customProgramCacheKey=()=>"isle38_maize_"+t+o}let So;function Hn(){if(So)return So;const e=1024,t=new Uint8Array(e*e*4),o=new Float32Array(e*e),a=W(182643);for(let f=0;f<1737;f++){const n=a(0,1024),l=a(0,1024),s=1.361+24.381*a()**6,c=s*a(.466,1.491),i=a(.193,.974);for(let p=Math.floor(n-s);p<=n+s;p++)for(let u=Math.floor(l-c);u<=l+c;u++){const m=(p&1023)+(u&1023)*e,g=((p-n)/s)**2+((u-l)/c)**2;o[m]=B(o[m],i*se(B(0,1-g)))}}for(let f=0,n=0;f<e;f++)for(let l=0;l<e;l++,n+=4){const s=l*81/e,c=f*81/e,i=k(s*8.311,c*8.453,17.61),p=k(s*4.776,c*4.21,2.186),u=k(s*1.478,c*1.731,11.92),m=k(s*.611,c*.518,4.762),g=k(s*.207,c*.212,13.917),d=o[n>>2],h=.35*u+.211*i+.278*p;t[n]=255*D(.422+.542*d+.238*h+.091*i+.136*m+.142*u),t[n+1]=255*D(.267+.173*g+.203*m+.117*i+.373*h+.639*d),t[n+2]=255*D(.512+.308*u+.271*p+.167*i+.226*m),t[n+3]=255*D(.311+.136*i+.211*m+.155*g+.327*p+.314*d)}const r=new N(t,e,e);return r.wrapS=r.wrapT=ce,r.magFilter=K,r.minFilter=E,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r.userData.shared=!0,So=r,r}function Nn(e,t,o){if(!["cornicione","pomodoro","filata","basilico"].includes(t))return;const a=t==="cornicione",r=t==="pomodoro",f=r||t==="filata";o>=1&&(e.map=e.bumpMap=Hn(),e.bumpScale=a?367e-6:r?128e-6:58e-6),e.envMapIntensity=a?.947:1.33,e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",o>=1?"vec4 flame38=texture2D(map,vMapUv);":"vec4 flame38=vec4(.43,.322,.55,.294);").replace("#include <color_fragment>",`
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
       outgoingLight+=vec3(1.,.931,.842)*glint38*`+(a?".069":f?"1.178":".837")+`*(.667+.615*fres38);
       outgoingLight+=diffuseColor.rgb*vec3(.104,.107,.075)*(.82+.674*fres38);
       #include <opaque_fragment>
     `)},e.customProgramCacheKey=()=>"isle38_pizza_"+t+o}const{min:Kn,max:En,sin:Gn,sqrt:Wn}=Math;let Ve;function Xn(){if(Ve)return Ve;const e=1024,t=512,o=new Uint8Array(e*t*4),a=r=>255*Kn(En(r,0),1);for(let r=0,f=0;r<t;r++)for(let n=0;n<e;n++,f+=4){const l=81*n/e,s=34*r/t,c=Wn((s-17.422)**2+1.16),i=l-.235*c+.649*Gn(.37*l+.4*s),p=k(l*1.728,s*1.831,12.61),u=k(l*4.317,s*5.147,19.732),m=k(l*8.593,s*8.733,1.542),g=k(i*2.711+u*.17,.417*s,2.91),d=k(i*6.193+g*.713+p*.321,s*1.107,7.513),h=k(l*.783,s*.722,3.31)+.555*k(l*.413,s*.26,6.91),v=h+.43*p+.337*u+.163*m;o[f]=a(.5+.092*m+.169*u+.153*p+.191*g+.086*d+.11*h),o[f+1]=a((v-.534)*1.27),o[f+2]=a(.49+.181*h+.27*g+.16*p+.15*d+.07*u),o[f+3]=a(.51+.23*p+.072*m+.148*d+.263*u)}return Ve=new N(o,e,t),Ve.minFilter=E,Ve.magFilter=K,Ve.generateMipmaps=!0,Ve.anisotropy=4,Ve.needsUpdate=!0,Ve.userData.shared=!0,Ve}function Yn(e,t,o){if(!["broil","unagiEdge","kabaskin"].includes(t))return;const a=t==="broil",r=a&&o===2;r&&(e.map=e.bumpMap=Xn(),e.bumpScale=217e-6),e.envMapIntensity=1.56,e.onBeforeCompile=f=>{a&&(f.vertexShader=`attribute float varnish;varying float vReduction;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vReduction=varnish;`),f.fragmentShader=`varying float vReduction;
`+f.fragmentShader,f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",r?"vec4 rind=texture2D(map,vMapUv);":"vec4 rind=vec4(.51,.11,.49,.51);").replace("#include <color_fragment>",`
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
       `));const n=a?`
       vec3 oil=vec3(1.,.971,.943)*(.838*glaze+.923*smallWindow);
       float coat=mix(1.-burnt*.906,1.,lacquer)*(.689+rind.a*.507);
       outgoingLight+=diffuseColor.rgb*vec3(.201,.084,.062);
       outgoingLight+=coat*(oil*(.568+lacquer*.883)+vec3(.086,.045,.022)*edge);
    `:`
       outgoingLight+=vec3(1.,.897,.767)*(.151*glaze+.171*smallWindow+.061*edge);
    `;f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 dir38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float edge=pow(1.-clamp(abs(dot(eye38,normal)),0.,1.),2.);
       float panel=exp(-abs(dir38.x+.488)*36.)*smoothstep(.198,.679,dir38.y);
       float ceiling=exp2(-abs(dir38.y-.739)*58.)*smoothstep(-.141,.298,dir38.x);
       float smallWindow=pow(max(0.,dot(dir38,normalize(vec3(-.652,.857,.327)))),73.);
       float pointSource=pow(max(0.,dot(dir38,normalize(vec3(.871,.289,.523)))),218.);
       float focus38=pow(max(0.,dot(dir38,normalize(vec3(.424,.731,-.238)))),49.);
       float glaze=panel*1.679+ceiling*.968+pointSource*1.639+focus38*.613;
       ${n}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"isle38_sushi_"+t+o}const{max:Jn,min:Zn,abs:Qn,exp:V1}=Math;let Pe;function ei(){if(Pe)return Pe;const e=896,t=new Uint8Array(e*e*4),o=a=>255*Jn(0,Zn(1,a));for(let a=0,r=0;a<e;a++)for(let f=0;f<e;f++,r+=4){const n=f/e,l=a/e,s=k(22*n,28*l,54.231),c=k(415*n,402*l,4.611),i=k(144*n,187*l,4.0321),p=k(64*n+s*.632,64*l+.216*i,3.455),u=k(201*n+1.37*p,54*l+.76*s,19.217),m=k(92*n+i*.48,48*l+p*.69,4.711)+.21*c,g=V1(-31*m*m),d=V1(-15*(Qn(m)-.337)**2);t[r]=o(.41+.118*c+.16*u+.134*i+.163*d-.263*g+.238*p+.168*s),t[r+1]=o(.317+.37*p+.267*i+.166*s+.137*c+.148*u),t[r+2]=o(.49+.26*c+.192*i+.201*u+.174*m),t[r+3]=o(.43+.326*c+.332*p+.341*u)}return Pe=new N(t,e,e),Pe.wrapS=Pe.wrapT=ce,Pe.generateMipmaps=!0,Pe.magFilter=K,Pe.minFilter=E,Pe.userData.shared=!0,Pe.anisotropy=4,Pe.needsUpdate=!0,Pe}function ti(e,t,o){if(!["porphyra","butterPear","crabflake","kyuri"].includes(t))return;const a=t==="porphyra",r=a&&o===2;r&&(e.map=e.bumpMap=ei(),e.bumpScale=398e-6),e.envMapIntensity=a?1.36:1.15,e.onBeforeCompile=f=>{a&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",r?"vec4 weed=texture2D(map,vMapUv);":"vec4 weed=vec4(.35,.49,.5,.33);").replace("#include <color_fragment>",`
           #include <color_fragment>
           float leaf38=smoothstep(.062,.948,weed.g);
           float soot38=smoothstep(.229,.672,weed.a);
           vec3 kelp=mix(vec3(.0045,.0051,.0038),vec3(.0558,.0784,.0133),leaf38*leaf38);
           kelp*=.447+.928*weed.b;
           diffuseColor.rgb=diffuseColor.rgb*kelp;
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=.259+.152*weed.a+.044*weed.b;
        `));const n=a?`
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
    `;f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 env38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float rim38=pow(clamp(1.-abs(dot(eye38,normal)),0.,1.),2.6);
       float w38=exp(-abs(env38.y-.626)*28.)*smoothstep(-.16,.36,env38.z);
       float k38=pow(max(0.,dot(env38,normalize(vec3(-.883,.768,.131)))),92.);
       float glow38=pow(max(0.,dot(env38,normalize(vec3(.568,.789,.569)))),46.);
       float side38=exp(-abs(env38.x+.726)*17.)*smoothstep(.143,.452,env38.y);
       float spec38=1.11*w38+2.48*k38+1.846*glow38+.874*side38;
       ${n}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"isle38_aonori_"+t+o}let qe;function oi(){if(qe)return qe;const e=768,t=new Uint8Array(e*e*4),o=W(18437);for(let a=0;a<4671;a++){const r=o(0,e),f=o(0,e),n=.639+3.626*o()**4,l=o(.23,.94),s=o(.58,1.143),c=Math.ceil(n+2),i=o(0,5.27);for(let p=-c;p<=c;p++)for(let u=-c;u<=c;u++){const m=Math.floor(r)+p,g=Math.floor(f)+u,d=m-r,h=g-f,v=Math.hypot(d,h/s)*(1+.141*Math.sin(5*Math.atan2(d,h)+i)),b=1-V((v-n*.35)/(n*.69+.41)),x=((m+e)%e+(g+e)%e*e)*4;t[x]=Math.max(t[x],Math.round(255*b*l)),t[x+1]=Math.max(t[x+1],Math.round(255*b*(n/4.51)))}}return qe=new N(t,e,e),qe.wrapS=qe.wrapT=ce,qe.generateMipmaps=!0,qe.magFilter=K,qe.minFilter=E,qe.anisotropy=4,qe.userData.shared=!0,qe.needsUpdate=!0,qe}function ai(e,t,o){if(!["squidSkin","squidCore","squidFin","citrusOil","yuzuJus","celadon"].includes(t))return;const a=t==="squidSkin"&&o>0;e.envMapIntensity=t==="celadon"?1.767:1.273,e.onBeforeCompile=r=>{a&&(r.uniforms.organelles={value:oi()},r.vertexShader=`varying vec2 sepiaUv;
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
    `)},e.customProgramCacheKey=()=>t+"38f"+a}function ri(e,t){const o=t==="tobikoMembrane",a=gt.roe,r=a.ior.toFixed(5),f=Yo(a.ior).toFixed(6);e.envMapIntensity=1,e.roughness=o?a.roughness[1]:a.roughness[0],e.metalness=0,o&&(e.side=ro),e.defaultAttributeValues={roeA:[0,0,0,0],roeB:[0,0,0,0],roeC:[0,0,0,0],roeD:[0,0,0,0]},e.onBeforeCompile=n=>{n.vertexShader=`varying vec2 roeSeeds;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roeSeeds=uv;`);{const l=`varying vec4 coneA, coneB, coneC, coneD;
`;n.vertexShader=`attribute vec4 roeA,roeB,roeC,roeD;
`+l+n.vertexShader.replace("roeSeeds=uv;",`
          roeSeeds=uv;
          coneA=vec4(mat3(modelViewMatrix)*roeA.xyz,roeA.w);
          coneB=vec4(mat3(modelViewMatrix)*roeB.xyz,roeB.w);
          coneC=vec4(mat3(modelViewMatrix)*roeC.xyz,roeC.w);
          coneD=vec4(mat3(modelViewMatrix)*roeD.xyz,roeD.w);`),n.fragmentShader=l+`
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
       `+n.fragmentShader}n.uniforms.foodChannel=Y1,n.fragmentShader=`uniform int foodChannel; varying vec2 roeSeeds;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       roughnessFactor=clamp(roughnessFactor+.105*(roeSeeds.x-.4)+.054*roeSeeds.y,.203,.35);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(${f});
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
          float F=${f}+(1.-${f})*pow(1.-mu,5.);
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
       ${J1}
       #include <opaque_fragment>
    `)},e.customProgramCacheKey=()=>"qy-small-roe-"+t}function I1(e,t){if(!["grapeSkin","pressedGlass","ponzu"].includes(t))return;e.side=t==="grapeSkin"?ro:Lt,e.envMapIntensity=1.161;const o=t==="grapeSkin";e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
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
     #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"isle38_algae_"+t}function si(e,t){if(t==="tobiko"||t==="tobikoMembrane")return ri(e,t);if(t!=="ikuraCentre"&&t!=="ikuraSkin")return;const a=t==="ikuraSkin"||t==="tobikoMembrane";e.envMapIntensity=a?.364:.162,a&&(e.side=ro),e.onBeforeCompile=r=>{r.vertexShader=`varying vec2 source38;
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
    `)},e.customProgramCacheKey=()=>"qy_ikura_"+t}function ni(e){if(!e.bumpMap||!e.bumpScale||e.bumpScale>.002)return;const t=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"+metric",e.onBeforeCompile=function(a,...r){t.call(this,a,...r),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`
     #ifdef USE_BUMPMAP
       vec2 pixel38=max(vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition))),vec2(.000054));
       vec2 slope38=dHdxy_fwd()/pixel38;
       slope38*=inversesqrt(1.+dot(slope38,slope38)*3.31);
       normal=perturbNormalArb(-vViewPosition,normal,slope38,faceDirection);
     #else
       #include <normal_fragment_maps>
     #endif
    `)}}const To=new Map;function ii(e){if(To.has(e))return To.get(e);let t=383504;const o=()=>(t=1664525*t+1013904223>>>0)/4294967296,a=512,r=a*a,f=new Uint8Array(r*4),n=new Float32Array(r),l=new Float32Array(r),s=e==="oilGland",c=s||e==="lenticel",i=e==="bundle",p=e==="russet";for(let g=0;g<r;g++){const d=g%a/a,h=(g>>9)/a,v=64*d,b=64*h,x=k(v,b,21),y=k(2*v,b*2,7),w=k(v*4,b*4,3),C=o()-.5;let S=.066*C+.074*x+.045*y+.042*w;i&&(S=.028*C+.046*w+.057*y+.047*x+.137*k(v*2+.67*x,.25*b,13)),l[g]=.517+S*(p?1.91:.83),n[g]=.96+S*(c?.67:.29)}if(c){const g=s?31:19;for(let d=0;d<g;d++)for(let h=0;h<g;h++){const v=(h+.55+.97*(o()-.5))*a/g,b=(d+.65+1.04*(o()-.5))*a/g,x=s?2.56+o()*3.42:1.08+o()*2.86,y=.31+.68*o(),w=Math.ceil(x*1.7),C=s?-.6:o()>.11?.21:-.54;for(let S=-w;S<=w;S++)for(let z=-w;z<=w;z++){const T=Math.floor(v)+z,L=Math.floor(b)+S,$=(L&511)*512+(T&511),P=((T-v)**2+(L-b)**2)/(x*x),U=Math.exp(-3.31*P),_=Math.exp(-3.91*(P-.8)**2);l[$]+=y*(_*.131-U*.48),n[$]+=y*(C*U+_*.088)}}}const u=g=>Math.min(255,Math.max(0,Math.round(g*255)));for(let g=0;g<r;g++){const d=c?.21:0;f[g*4]=u(l[g]),f[g*4+1]=u(n[g]),f[g*4+2]=u(1+(n[g]-1)*(1+d)),f[g*4+3]=255}const m=new N(f,a,a,Wo);return m.minFilter=E,m.magFilter=K,m.wrapS=m.wrapT=ce,m.generateMipmaps=!0,m.needsUpdate=!0,m.anisotropy=4,m.userData.shared=!0,To.set(e,m),m}const R1={oilGland:462e-6,lenticel:253e-6,russet:551e-6,bundle:284e-6,succulent:331e-6,ruby:114e-6,pitaya:184e-6};function ci(e,t,o){if(o<2||!R1[t])return;e.map=e.bumpMap=ii(t==="succulent"||t==="ruby"||t==="pitaya"?"juiceCells":t),e.bumpScale=R1[t];const a=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+"+cuticle",e.onBeforeCompile=function(f,...n){a.call(this,f,...n),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
      vec4 pigment38=texture2D(map,vMapUv);
      diffuseColor.rgb*=vec3(.29+.71*pigment38.g,pigment38.b,pigment38.g);
    `)}}const Fo=new Map;function li(e){if(Fo.has(e))return Fo.get(e);let t=388180;const o=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,{sin:a,cos:r,exp:f,max:n,min:l}=Math,s=512,c=new Float32Array(s*s),i=c.slice(),p=c.slice(),u=c.slice(),m=new Uint8Array(c.length*4);for(let h=0;h<c.length;h++){const v=(h&511)/s,b=(h>>9)/s,x=v*64,y=b*64,w=k(x,y,33),C=k(x*2,y*2,15),S=k(x*4,y*4,6),z=o()-.5;let T=.086*w+.043*C+.054*S+.063*z;if(e){const L=k(x*.29,2*y+w*.264+1.43*a(v*12.566+r(b*6.283)),19);T+=L*.245,i[h]=.958+.071*L+.05*w+.069*S,c[h]=.49+T}else i[h]=.814+.133*w+.29*k(x*.2+.37*C,y*.2+.37*w,41)+.12*C+.127*S,c[h]=.509+T+.034*k(x*.3,y*.3,18);u[h]=.4+.321*w+.25*S+.11*z}if(!e)for(let h=0;h<3;h++){const v=[531,1713,2660][h],b=[7.8,4.2,2.1][h];for(let x=0;x<v;x++){const y=o()*s,w=o()*s,C=b*(.34+.66*o()),S=Math.ceil(1.34*C),z=o(),T=.29+.695*o(),L=z<.46,$=z>.76;for(let P=-S;P<=S;P++)for(let U=-S;U<=S;U++){const _=(y|0)+U,O=(w|0)+P,R=(_&511)+(O&511)*s,Y=((_-y)**2+.837*(O-w)**2)/(C*C);if(Y>1.775)continue;const X=f(-4.6*Y),be=f(-7.8*(Y-.468)**2),he=f(-2.55*Y);c[R]+=T*($?-.39*X+.182*be:.462*he),i[R]+=T*($?-.61*X:.09*X-.286*be),p[R]+=T*(L?.82*X:.073*he),u[R]+=T*($?.89*X:-.23*he)}}}const g=h=>l(255,n(0,Math.round(h*255)));for(let h=0;h<c.length;h++)m[h*4]=g(c[h]),m[h*4+1]=g(i[h]),m[h*4+2]=g(p[h]),m[h*4+3]=g(u[h]);const d=new N(m,s,s,Wo);return d.wrapS=d.wrapT=ce,d.generateMipmaps=!0,d.anisotropy=4,d.minFilter=E,d.magFilter=K,d.needsUpdate=!0,d.userData.shared=!0,Fo.set(e,d),d}function fi(e,t,o){if(o<2||!["carapace","legShell","isleTail","isleSweet","pearl","fibres","lobes","opalescent"].includes(t))return;const a=!["carapace","legShell"].includes(t),r=t==="isleTail"||t==="isleSweet";e.map=e.bumpMap=li(a);const f=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+(r?"+tail-film":a?"+pearls":"+mineral"),e.onBeforeCompile=function(l,...s){f.call(this,l,...s),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
       vec4 grain38=texture2D(map,vMapUv);
       ${a?"diffuseColor.rgb*=vec3(.42+.58*grain38.g,.18+.82*grain38.g,grain38.g);":`
       float freckle=grain38.b;
       vec3 clr=diffuseColor.rgb*vec3(.261+.851*grain38.g,.079+1.022*grain38.g,.05+1.09*grain38.g);
       diffuseColor.rgb=mix(clr,vec3(1.,.694,.448),freckle*.81);`}
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${r?`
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
       roughnessFactor*=${r?"mix(.60,1.16,wet38)":a?"mix(.69,1.21,wet38)":"mix(.77,1.37,wet38)"};
   `).replace("#include <opaque_fragment>",`
       ${a?`
       float edge38=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
       outgoingLight+=diffuseColor.rgb*vec3(.119,.088,.073)*(.45+edge38*edge38)*(1.-.58*wet38);
       `:""}
       #include <opaque_fragment>
   `)}}function ui(e,t,o){if(t!=="granule"&&t!=="packedIce"&&t!=="rime"&&t!=="dew"&&t!=="tumbler")return;const a=t==="tumbler"||t==="dew"||t==="rime",r={granule:1,packedIce:2,rime:3,dew:4,tumbler:5}[t];e.envMapIntensity=a?1.36:.6,e.onBeforeCompile=f=>{f.uniforms.iceDose={value:r},f.vertexShader=`varying vec3 vCrush;
`+f.vertexShader.replace("#include <morphtarget_vertex>",`
       #include <morphtarget_vertex>
       vCrush=transformed*1000.;
    `),f.fragmentShader=`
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
    `+f.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)},e.customProgramCacheKey=()=>"38f_chipped_ice"}let ye;function pa(){if(ye)return ye;const e=512;let t=623125;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=new Uint8Array(e*e*4);function r(i){const p=Float32Array.from({length:i*i},o);return(u,m)=>{const g=u*i/e,d=m*i/e,h=Math.floor(g),v=Math.floor(d),b=v*i,x=(v+1)%i*i,y=(h+1)%i,w=(g-h)*(g-h)*(3-2*(g-h)),C=(d-v)*(d-v)*(3-2*(d-v));return(p[b+h]*(1-w)+p[b+y]*w)*(1-C)+(p[x+h]*(1-w)+p[x+y]*w)*C}}const f=r(7),n=r(19),l=r(38),s=r(97),c=r(237);for(let i=0,p=0;i<e;i++)for(let u=0;u<e;u++,p+=4){const m=s(u,i),g=c(u,i),d=l(u,i),h=o();a[p]=255*(f(u,i)*.27+n(u,i)*.32+.21*d+.126*m+.074*g),a[p+1]=255*pi((d*.39+.34*m+.15*g+.12*h-.126)*1.34),a[p+2]=255*(.37*g+.41*h+.22*m),a[p+3]=255*(.52*m+.34*g+.14*h)}for(let i=0;i<691;i++){const p=Math.floor(o()*e),u=Math.floor(o()*e),m=1.04+o()**2*8.61,g=m*(.34+.58*o()),d=o()-.5,h=o()*12;for(let v=-13;v<=13;v++)for(let b=-13;b<=13;b++){const x=v/m,y=(b+v*d*.69)/g,w=(x*x+y*y)*(1+.22*Math.cos(7*x+h)*Math.sin(9*y-h));if(w>1.38)continue;const C=((p+v+e)%e+e*((u+b+e)%e))*4,S=w<1?Math.sqrt(1-w):0,z=1-Math.min(1,3.5*Math.abs(w-1));a[C+1]=Math.min(255,Math.max(0,a[C+1]*(1-.98*S)+54*z))}}return ye=new N(a,e,e,Wo,Da),ye.name="可丽饼气孔与不规则焦点",ye.wrapS=ye.wrapT=ce,ye.minFilter=Z1,ye.magFilter=K,ye.generateMipmaps=!0,ye.anisotropy=4,ye.needsUpdate=!0,ye.userData.shared=!0,ye}function pi(e){return Math.min(1,Math.max(0,e))}const mi={crepeTop:1,crepeEdge:2,airy:3,fraise:4,berrySkin:5};function gi(e,t,o){if(t==="sesameMilk"||t==="cheeseHeart"||t==="silken"||t==="milkIce"||t==="matcha")return di(e,t,o);const a=mi[t];!a||o<1||(e.roughness=[0,.397,.547,.369,.243,.152][a],e.envMapIntensity=[0,1.26,.86,1.032,1.25,1.73][a],e.onBeforeCompile=r=>{r.uniforms.dessert={value:a},r.uniforms.flakes={value:pa()},r.vertexShader=`varying vec3 localMillimetres; varying vec2 fruitUV;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      localMillimetres=position*1000.;
      fruitUV=uv;
   `),r.fragmentShader=`varying vec3 localMillimetres; varying vec2 fruitUV; uniform float dessert; uniform sampler2D flakes;
`+r.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 at=localMillimetres;
     vec2 slice=vec2(at.x+.43*at.z,at.y-.51*at.z);
     vec2 grainUV=mix(at.xz,slice,step(1.5,dessert))*.025;
     vec4 crumb=texture2D(flakes,grainUV);
     float pits=1.-smoothstep(.038,.201,crumb.g);
     float fine0=crumb.b-.49;
     float damp=crumb.r-.5;
     if(dessert<1.5){
       // Bubbles that escaped on the hot pan leave a very thin lace of
       // connected dry patches and toasted spots near their rims.
       float brown=smoothstep(.53,.626,crumb.r+.079*fine0+.149*(crumb.a-.5));
       vec3 crust=mix(vec3(1.,.739,.374),vec3(.653,.246,.054),brown);
       float charring=smoothstep(.65,.77,crumb.r+.22*fine0);
       crust*=1.-.63*charring;
       diffuseColor.rgb*=crust*(1.+.26*fine0-.23*pits);
     }else if(dessert<2.5){
       diffuseColor.rgb*=vec3(1.,.956,.91)*(1.+.287*fine0-.27*pits+.16*damp);
     }else if(dessert<3.5){
       float air=smoothstep(.61,.84,crumb.g);
       diffuseColor.rgb*=vec3(1.,1.-.065*pits,1.-.079*pits)*clamp(1.043-.084*pits+.059*air+.066*fine0+.081*damp,.28,1.21);
     }else if(dessert<4.5){
       // The seed rays fan out from the pith rather than crossing in
       // parallel stripes. UVs refer to the uncut piece of fruit.
       vec2 uv=fruitUV+vec2(.03*crumb.b-.015,.011*(crumb.a-.5));
       float az=atan(uv.x,.14+uv.y);
       float f=cos(az*54.+sin(19.*az)*1.72+crumb.r*6.);
       float ray=smoothstep(.72,1.,f)*smoothstep(.01,.4,length(uv));
       float pith=1.-smoothstep(.03,.216,abs(uv.x)+.067*crumb.a);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.656,.457),.058*ray+.036*pith);
       diffuseColor.rgb*=vec3(1.,1.+damp*.71,1.+damp*.84)*(1.+fine0*.191+.153*damp-.089*pits);
     }else{
       diffuseColor.rgb*=vec3(1.,1.+damp*.65,1.+damp*.76)*(1.+fine0*.31+.23*damp);
     }
   `).replace("#include <opaque_fragment>",`
     vec3 vEye=normalize(vViewPosition);
     vec3 glossR=normalize((vec4(reflect(-vEye,normal),0.)*viewMatrix).xyz);
     float falloff=pow(1.-clamp(abs(dot(normal,vEye)),0.,1.),2.1);
     float panel=pow(max(0.,dot(glossR,normalize(vec3(-.41,.83,-.55)))),81.);
     float row=pow(max(0.,dot(glossR,normalize(vec3(.76,.68,.13)))),97.);
     float line=exp(-abs(glossR.y-.562)*72.)*smoothstep(-.17,.27,glossR.x);
     float dash=exp(-abs(glossR.z+.436)*67.)*smoothstep(-.51,.35,glossR.y);
     float arc=pow(max(0.,dot(glossR,normalize(vec3(.22,.957,.24)))),240.);
     float flash=panel*.93+row*.44+line*.62+dash*.47+arc*.64;
     if(dessert>2.5&&dessert<3.5)outgoingLight+=diffuseColor.rgb*vec3(.124,.109,.098)*(.64+falloff);
     float shine=dessert<1.5?.35:dessert<2.5?.078:dessert<3.5?.151:dessert<4.5?.41:1.23;
     outgoingLight+=shine*vec3(1.,.947,.883)*(flash*(.46+falloff)+.064*falloff);
     outgoingLight+=diffuseColor.rgb*vec3(1.,.73,.63)*(.019+.207*falloff);
     #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"38f_patisserie_cut")}let Be;function di(e,t,o){if(o<2)return;const a=pa();if(!Be){const f=a.image.data,n=f.length>>2,l=new Uint8Array(n);for(let s=0;s<n;s++)l[s]=Math.min(255,Math.max(0,.53*f[4*s]+.69*f[4*s+1]+.23*f[4*s+3]-61));Be=new N(l,512,512,La),Be.wrapS=Be.wrapT=ce,Be.generateMipmaps=!0,Be.magFilter=K,Be.minFilter=E,Be.anisotropy=4,Be.needsUpdate=!0,Be.userData.shared=!0}const r=e.onBeforeCompile;e.bumpMap=Be,e.bumpScale=t==="sesameMilk"?.001021:t==="matcha"?.00132:t==="silken"?668e-6:t==="milkIce"||t==="matcha"?78e-5:402e-6,e.map=null,e.onBeforeCompile=f=>{r(f),f.uniforms.wheyMap={value:a},f.uniforms.frozen={value:t==="matcha"||t==="sesameMilk"?2:t==="milkIce"?1:0},f.fragmentShader=`uniform sampler2D wheyMap; uniform float frozen;
`+f.fragmentShader.replace("#include <color_fragment>",`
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
      }else if(frozen>.5){
        float ridge=sin(7.7*(vFlow.y-.357*vFlow.x+.044*vFlow.z)+2.1*warmth+milk2.b);
        diffuseColor.rgb*=vec3(1.,.989,.955)*(1.+.042*ridge+.24*(milk2.a-.5)-.22*bubbles);
      }
      diffuseColor.rgb*=vec3(1.,1.-.136*bubbles,1.-.19*bubbles);
      diffuseColor.rgb*=clamp(1.015+.132*warmth+.097*(milk2.a-.45)-.322*bubbles-.142*smallBubbles,.38,1.211);
   `)},e.customProgramCacheKey=()=>"38f_baked_cheese"}const _o=new Map;function hi(e){if(_o.has(e))return _o.get(e);const t=e==="cocoa",o=e==="breadCrumb",a=e==="craquelin",r=e==="nougat",f=512;let n=428496;const l=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=new Float32Array(f*f),c=new Float32Array(f*f),i=a?[[640,2,5.92],[7812,.84,3.4],[17313,.59,2.5]]:r?[[57,6.5,13.9],[490,2.6,7.12],[5123,1,3.5]]:o?[[36,15,49],[155,5.2,23],[1940,1,8.21]]:t?[[87,6,18],[779,2,8.98],[4119,.81,5.15]]:[[54,7,21],[984,1.3,6.7],[2853,1,4.33]];for(const[m,g,d]of i)for(let h=0;h<m;h++){const v=l()*f,b=l()*f,x=g+(d-g)*l()**2,y=l()*6.28,w=Math.cos(y),C=Math.sin(y),S=x*(.93+.21*l()),z=x*(.52+.66*l()),T=Math.ceil(x*1.52),L=.44+.56*l();for(let $=-T;$<=T;$++)for(let P=-T;P<=T;P++){const U=(P*w+$*C)/S,_=($*w-P*C)/z;let O=U*U+_*_;if(O>2.2)continue;O*=1+.34*Math.sin(U*6+4.2*_+y)*Math.cos(_*4.6+y);const R=(Math.floor(v)+P+f)%f+(Math.floor(b)+$+f)%f*f,Y=Math.max(0,1-O)**.43,X=Math.max(0,1-Math.abs(1-O)*2.7);s[R]=Math.max(s[R],L*Y),c[R]=Math.max(c[R],X)}}const p=new Uint8Array(f*f*4);for(let m=0,g=0;m<f;m++)for(let d=0;d<f;d++,g++){const h=l()-.5+.33*Math.sin(d*.674+m*.29)*Math.abs(Math.cos(m*.673)),v=.884-s[g]*(a?.496:r?.607:o?.472:t?.871:.714)+.147*h+.19*c[g];p[4*g]=Math.min(255,Math.max(3,v*255)),p[4*g+1]=Math.min(255,Math.max(3,(v-.038*s[g])*255)),p[4*g+2]=Math.min(255,Math.max(3,(v-.081*s[g])*255)),p[4*g+3]=255}const u=new N(p,f,f);return u.wrapS=u.wrapT=ce,u.generateMipmaps=!0,u.magFilter=K,u.minFilter=E,u.needsUpdate=!0,u.userData.shared=!0,u.anisotropy=4,_o.set(e,u),u}function vi(e,t,o){["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(t)&&(e.roughness=t==="nougat"?.452:t==="cocoa"?.652:.724,e.envMapIntensity=.91,o>1&&(e.map=e.bumpMap=hi(t),e.bumpScale=t==="nougat"?57e-5:t==="craquelin"?69e-5:t==="cocoa"?59e-5:96e-5))}const bi={lotusLeaf:[.21,.796,.063,.411,.331],socarrat:[.293,.638,.091,.246,.441],shari:[.196,.513,.116,.347,.264],stickyRice:[.151,.823,.164,.331,.217],bomba:[.17,.617,.173,.374,.293],riceJelly:[.19,.519,.179,.331,.183],starchThread:[.116,1.182,.037,.462,.316],curedYolk:[.33,.618,.084,.336,.141],aubergine:[.183,.821,.19,.512,.231],plumTomato:[.151,.947,.266,.471,.226],courgette:[.213,.762,.198,.49,.27],charPeel:[.177,.921,.083,.47,.316],piperade:[.171,.839,.139,.361,.217],poached:[.237,.752,.184,.316,.336],eggOil:[.113,1.393,.047,.459,.237],yolkLip:[.155,1.016,.132,.339,.041],matbucha:[.214,.892,.091,.347,.246],tomatoSkin:[.193,.913,.131,.321,.367],parsley:[.323,.493,.071,.261,.522],paprikaOil:[.141,1.17,.037,.341,.344],ironPan:[.438,.539,0,.281,.268],couscous:[.347,.561,.219,.308,.72],lambJus:[.158,.631,.051,.471,.43],lamb:[.253,.932,.083,.417,.522],lambCore:[.213,.819,.144,.473,.273],apricot:[.167,1.036,.188,.315,.41],onion:[.194,.915,.147,.467,.531],terracotta:[.229,.772,.031,.519,.451],gruyere:[.19,1.064,.071,.371,.354],stringCheese:[.171,1.128,.144,.489,.143],bechamel:[.187,.873,.239,.384,.291],floret:[.284,.541,.178,.432,.443],brassica:[.221,.635,.217,.417,.346],confitGarlic:[.173,1.162,.217,.53,.27],garlicThread:[.154,.871,.311,.465,.314],garlicCoat:[.276,.686,.177,.416,.41],potatoRind:[.254,.877,.078,.371,.672],potatoFlour:[.443,.273,.222,.255,.812],allium:[.207,.977,.132,.231,.661],diced:[.178,1.51,.071,.544,.316],lombarda:[.234,.927,.087,.443,.51],periostracum:[.233,.751,.013,.326,.527],motherPearl:[.182,1.23,.058,.481,.336],abalone:[.188,1.14,.097,.428,.344],octopus:[.208,1.18,.029,.434,.569],byssus:[.243,.751,.008,.219,.43],whelk:[.316,.654,.026,.28,.18],buccal:[.215,.939,.114,.497,.32],prawnShell:[.193,1.024,.106,.449,.316],prism:[.158,1.129,.161,.386,.228],prawn:[.217,.784,.236,.435,.36],nacre:[.194,.861,.118,.311,.229],oyster:[.195,.94,.217,.338,.32],mantle:[.176,1.231,.193,.381,.376],gill:[.207,.86,.039,.423,.36],brine:[.123,1.691,.038,.39,.118],coral:[.179,.96,.161,.382,.287],adductor:[.189,1.12,.203,.338,.35],carapace:[.207,1.16,.011,.332,.613],legShell:[.229,1.09,.037,.386,.827],pearl:[.181,.88,.236,.491,.414],fibres:[.213,.972,.246,.454,.382],lobes:[.211,.943,.204,.46,.422],tomalley:[.231,.814,.039,.321,.85],opalescent:[.183,1.03,.151,.452,.247],puff:[.237,.827,.037,.281,.672],porcini:[.252,.714,.057,.342,.44],capSkin:[.21,.738,.023,.272,.385],veloute:[.218,.586,.164,.312,.471],basilOil:[.136,1.22,.018,.717,.172],xiaolong:[.186,1.096,.237,.526,.457],porkPaste:[.242,.69,.114,.411,.482],soupGold:[.171,.364,.023,.38,.18],soupFat:[.113,1.453,.061,.697,.139],wheat:[.44,.397,.041,.26,.762],sweetButter:[.253,.697,.146,.478,.36],butterOil:[.18,1.08,.135,.617,.34],honey:[.125,1.614,.074,.884,.149],burnish:[.218,.897,.013,.422,.63],silkBread:[.594,.092,.461,.23,.57],eggWash:[.295,.76,.083,.266,.637],lamella:[.479,.19,.104,.214,.72],bakedCustard:[.234,.744,.316,.388,.372],lemon:[.184,.961,.075,.466,.291],meringue:[.286,.476,.13,.331,.43],amande:[.495,.171,.094,.24,.839],sugarCrust:[.519,.217,.086,.23,.66],duckLean:[.357,.39,.126,.514,.34],cured:[.286,.711,.121,.49,.345],duckFat:[.236,.72,.18,.455,.485],honeySkin:[.193,.923,.054,.488,.41],figConserve:[.158,1.13,.136,.583,.271],raspberry:[.169,.934,.116,.526,.316],ume:[.228,.76,.193,.48,.376],cucumber:[.217,.864,.239,.391,.382],oilGland:[.371,.268,.037,.33,.34],lenticel:[.346,.317,.053,.29,.33],bundle:[.182,1.012,.139,.36,.49],succulent:[.218,.876,.136,.48,.46],ruby:[.167,.917,.123,.524,.32],pitaya:[.19,.97,.112,.69,.38],yellowRind:[.339,.287,.029,.12,.35],seedPip:[.264,.38,.017,.33,.41],confit:[.208,.62,.134,.369,.277],silkTofu:[.251,.693,.117,.417,.53],curd:[.341,.263,.079,.347,.26],goma:[.176,1.13,.079,.571,.23],seedOil:[.204,1.124,.077,.434,.264],snapChoco:[.447,.133,.014,.113,.881],sesameMilk:[.413,.328,.031,.179,.512],tahini:[.154,.852,.009,.52,.116],vesicle:[.164,1.127,.156,.576,.292],nectar:[.124,1.391,.086,.826,.158],adzuki:[.256,.81,.043,.38,.422],matcha:[.48,.367,.069,.37,.51],starch:[.565,.21,.131,.29,.73],milkIce:[.365,.47,.087,.41,.89],crystal:[.112,2.58,.05,1.6,.217],burnt:[.321,.434,.011,.32,.88],flan:[.254,.61,.118,.58,.24],caramel:[.133,1.43,.012,.92,.15],creme:[.257,.825,.101,.42,.34],mirror:[.128,1.28,.014,.61,.11],cheeseHeart:[.247,.69,.147,.425,.27],silken:[.32,.54,.076,.44,.41],avocado:[.294,.78,.049,.32,.81],crabSilk:[.267,.67,.087,.53,.42],mozza:[.223,1.65,.069,.66,.31],panna:[.185,1.86,.087,.71,.21],syrup:[.157,1.16,.014,.91,.17],ganache:[.162,.894,.008,.76,.11],mash:[.357,.51,.064,.43,.86],olive:[.197,.58,.032,.58,.17],yolk:[.17,1.12,.062,.64,.23],velvet:[.241,.7,.056,.47,.45],pulpJuice:[.186,.79,.072,.62,.42],lacquer:[.147,1.24,.043,.66,.2],vein:[.34,.41,.069,.51,.42]};function xi(e,t){const o=bi[t];if(!o)return;const[a,r,f,n,l]=o;e.roughness=a,e.envMapIntensity=.93,e.onBeforeCompile=s=>{s.uniforms.milk={value:[r,f,n,l]},s.vertexShader=`varying vec3 vFlow;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlow=position*1000.;`),s.fragmentShader=`uniform vec4 milk; varying vec3 vFlow;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float graz=1.-max(0.,dot(eye,normal));
      vec3 rv=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
      vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);
      // Columns and transoms break up the reflected edge of the window.
      float softness=clamp((roughnessFactor-.128)*.74,.017,.21);
      vec3 back=vec3(.89,.941,1.);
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
      // Forward scattering and a thin glint at grazing incidence. The
      // occlusion pass after lighting preserves contact at the foot.
      float softLit=.59+.38*dot(wn,normalize(vec3(-.76,.26,-.49)));
      float edge=pow(clamp(graz,0.,1.),3.83);
      outgoingLight+=diffuseColor.rgb*milk.y*vec3(1.,.84,.61)*(softLit+edge*.29);
      outgoingLight+=milk.x*(.42+edge*2.02)*spec+milk.z*edge*back*.187;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"isle38_scatter_coat_2"}const{sin:M,cos:F,sqrt:se,abs:H,exp:ve,min:te,max:B,pow:ma,atan2:lc,hypot:ot}=Math,A=Math.PI,I=2*A,D=(e,t=0,o=1)=>e<t?t:e>o?o:e,G=(e,t,o)=>e+(t-e)*o,V=e=>D(e)**2*(3-2*D(e)),Je=(e,t)=>Math.sign(e)*H(e)**t;function W(e=1){let t=e>>>0;return(o=0,a=1)=>{t=t+1831565813|0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),G(o,a,((r^r>>>14)>>>0)/4294967296)}}const Q=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],yi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ft=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ne=(e,t,o)=>[G(e[0],t[0],o),G(e[1],t[1],o),G(e[2],t[2],o)],Lo=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Do=e=>Ft(e,1/(ot(...e)||1)),O1=(e,t,o)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o],Ze=(e,t)=>[F(t)*e[0]+M(t)*e[2],e[1],-M(t)*e[0]+F(t)*e[2]],Pt=(e,t)=>[e[0],F(t)*e[1]-M(t)*e[2],F(t)*e[2]+M(t)*e[1]],ga=(e,t)=>[F(t)*e[0]-M(t)*e[1],M(t)*e[0]+F(t)*e[1],e[2]],tt=(e,[t=0,o=0,a=0])=>Ze(Pt(ga(e,a),t),o);function st(e,t,o){return a=>Ne(Ne(e,t,a),Ne(t,o,a),a)}function $o(e,t,o,a){const r=st(e,t,o),f=st(t,o,a);return n=>Ne(r(n),f(n),n)}const Po=new Map;function ao(e){return Array.isArray(e)?e:(Po.has(e)||Po.set(e,new Pa(e).toArray()),Po.get(e))}const so=(e,t)=>Ft(ao(e),B(0,t)),Z=(e,t,o)=>Ne(ao(e),ao(t),D(o)),no=(e,t,o,a)=>Ft(Z(e,t,o),B(0,a)),fe=(e,t,o=1)=>[e[0],e[1],e[2],o===1?t:so(t,o)],qo=new Map,Ao=new Map;function wi(e,t){if(qo.has(e))return qo.get(e);const o=256,a=new Uint8Array(o*o*4),r=W(18849),f=i=>{const p=Array.from({length:i*i},()=>r(-1,1));return(u,m)=>{let g=u*i/o,d=m*i/o,h=Math.floor(g),v=Math.floor(d),b=V(g-h),x=V(d-v);const y=(w,C)=>p[w%i+C%i*i];return G(G(y(h,v),y(h+1,v),b),G(y(h,v+1),y(h+1,v+1),b),x)}},n=f(96),l=f(33),s=f(11);for(let i=0,p=0;i<o;i++)for(let u=0;u<o;u++){const m=.42*r(-1,1)+.43*n(u,i)+.36*l(u,i)+.23*s(u,i),g=e==="bake"&&m<-.52?.2:0,d=D(1-t*(.48-m*.58)-g);a[p++]=Math.round(255*D(d+.04*g)),a[p++]=Math.round(255*d),a[p++]=Math.round(255*D(d-.62*g)),a[p++]=255}const c=new N(a,o,o);return c.wrapS=c.wrapT=ce,c.generateMipmaps=!0,c.minFilter=E,c.magFilter=K,c.needsUpdate=!0,c.userData.shared=!0,qo.set(e,c),c}const Uo={film96:[.168,0,18e-6,.017],puree91:[.33,0,47e-6,.143],virgin91:[.121,0,3e-6,.003],hull91:[.193,0,22e-6,.073],pea91:[.263,0,39e-6,.091],siuBark:[.158,0,114e-6,.194],siuLean:[.196,0,68e-6,.149],siuBone:[.297,0,173e-6,.139],siuFat:[.179,0,107e-6,.116],siuPlum:[.127,0,61e-6,.037],siuJus:[.122,0,7e-6,.021],turnipSilk:[.206,0,49e-6,.053],loBak:[.153,0,69e-6,.049],pan68:[.263,0,91e-6,.051],pulp68:[.226,0,57e-6,.051],shred68:[.185,0,51e-6,.051],malt68:[.112,0,19e-6,.058],shahe:[.124,0,42e-6,.043],prawn66:[.142,0,47e-6,.061],soy66:[.114,0,19e-6,.044],garoupa:[.183,0,103e-6,.072],fishFlake:[.118,0,41e-6,.057],fishRib:[.213,0,69e-6,.071],fishStock:[.124,0,4e-6,.039],chive64:[.186,0,39e-6,.071],garoupaWrap:[.179,0,93e-6,.068],chengFen:[.173,0,31e-6,.037],haMeat:[.164,0,31e-6,.073],haMince:[.194,0,137e-6,.119],bambooShoot:[.218,0,72e-6,.078],goldSand:[.371,0,22e-5,.141],thigh67:[.219,0,101e-6,.113],blackCap:[.164,0,47e-6,.097],stickyRice:[.164,0,68e-6,.039],bomba:[.181,0,67e-6,.049],riceJelly:[.161,0,31e-6,.031],starchThread:[.113,0,11e-6,.027],curedYolk:[.31,0,173e-6,.13],lotusLeaf:[.172,0,161e-6,.119],peaSkin:[.177,0,37e-6,.055],socarrat:[.224,0,103e-6,.101],mash90:[.549,0],snow90:[.439,0],cuke90:[.375,0],maiMince:[.56,0],wonton:[.44,0],tobiko:[.162,0],tobikoMembrane:[.092,0],beadLens:[.223,0],aubergine:[.178,0,53e-6,.13],plumTomato:[.139,0,32e-6,.091],courgette:[.193,0,34e-6,.09],charPeel:[.161,.036,73e-6,.136],piperade:[.174,0,77e-6,.162],oliveTrace:[.126,.014,11e-6,.022],poached:[.234,0,91e-6,.071],eggOil:[.107,.021,9e-6,.021],yolkLip:[.136,0,37e-6,.016],matbucha:[.172,0,236e-6,.172],tomatoSkin:[.183,.021,84e-6,.114],parsley:[.291,0,107e-6,.17],paprikaOil:[.137,.014,13e-6,.017],ironPan:[.451,.41,217e-6,.327],sourdough:[.671,0,361e-6,.274],toastEdge:[.523,0,328e-6,.166],couscous:[.342,0,79e-6,.12],lambJus:[.142,0,33e-6,.071],lamb:[.238,.023,231e-6,.131],lambCore:[.208,0,104e-6,.18],apricot:[.172,0,91e-6,.154],onion:[.171,0,87e-6,.15],terracotta:[.224,.051,144e-6,.134],belly:[.194,0],sashiCut:[.219,0,157e-6,.123],daikon:[.251,0,78e-6,.09],shoyu:[.131,.039,12e-6,.074],kiln:[.331,.061,416e-6,.23],shari:[.198,0,17e-6,.028],broil:[.194,.038,172e-6,.11],unagiEdge:[.352,.018,219e-6,.156],kabaskin:[.257,.179,293e-6,.221],ikuraSkin:[.123,.019],ikuraCentre:[.352,0],gomaDry:[.432,0,63e-6,.079],eggTurn:[.373,0,121e-6,.121],quinoaHeart:[.179,0,24e-6,.061],quinoaGerm:[.239,0,19e-6,.047],kabocha:[.248,0,161e-6,.213],babySpinach:[.264,0,74e-6,.156],pepita:[.367,0,132e-6,.176],walnut:[.421,0,29e-6,.059],crystalCup:[.136,0],crystalRim:[.107,0],clarityLid:[.173,0],dashi:[.298,0,83e-6,.086],tetsu:[.221,0,138e-6,.113],masa:[.643,0,241e-6,.16],guac:[.274,0,147e-6,.119],cochinita:[.312,0,121e-6,.144],pappardelle:[.181,0,99e-6,.011],formaggio:[.423,0,419e-6,.151],tuber:[.271,0,167e-6,.091],panna:[.133,0,0],ribeye:[.212,0,22e-5,.084],primeBark:[.472,0,421e-6,.091],auJus:[.123,0,0],lipid:[.209,0,0],cornicione:[.498,0,367e-6,.093],pomodoro:[.144,0,128e-6,.093],filata:[.182,0,58e-6,.061],basilico:[.214,0,58e-6,.132],allium:[.139,.031,23e-6,.077],diced:[.267,0,68e-6,.071],lombarda:[.278,0,59e-6,.102],scaled:[.233,.417,93e-6,.314],kombu:[.159,.057,34e-6,.093],cedar:[.651,0,84e-6,.096],cured:[.289,0,71e-6,.091],kasanegi:[.227,0,72e-6,.084],shiso:[.421,0,209e-6,.251],leafVein:[.398,0],wasabi:[.489,0,243e-6,.261],porphyra:[.338,.097,368e-6,.222],butterPear:[.329,0,92e-6,.086],crabflake:[.272,0,143e-6,.121],kyuri:[.174,0,43e-6,.061],squidSkin:[.19,0,131e-6,.072],squidCore:[.174,0,84e-6,.061],squidFin:[.204,0,11e-5,.064],yuzuJus:[.101,0],celadon:[.161,.023,6e-5,.042],citrusOil:[.226,0,275e-6,.107],grapeHeart:[.282,0,118e-6,.145],grapeSkin:[.089,0],pressedGlass:[.081,.214],ponzu:[.137,.032],periostracum:[.26,.113,271e-6,.318],motherPearl:[.137,.176,151e-6,.106],abalone:[.194,0,132e-6,.123],octopus:[.211,0,281e-6,.271],byssus:[.238,.131,219e-6,.24],whelk:[.323,0,523e-6,.267],buccal:[.22,0,216e-6,.183],prawnShell:[.178,0,121e-6,.116],prism:[.182,0,78e-6,.093],prawn:[.227,0,118e-6,.094],calcite:[.586,0,.001196,.48],nacre:[.194,0,102e-6,.095],oyster:[.193,0,102e-6,.083],mantle:[.172,0,103e-6,.103],gill:[.217,0,162e-6,.141],brine:[.139,0,25e-6,.054],coral:[.165,0,241e-6,.131],adductor:[.231,0,127e-6,.079],isleTail:[.352,0,106e-6,.08],isleSweet:[.323,0,73e-6,.073],carapace:[.335,0,142e-6,.14],legShell:[.241,0,462e-6,.197],pearl:[.22,0,144e-6,.12],fibres:[.24,0,167e-6,.13],lobes:[.303,0,74e-6,.09],tomalley:[.267,0,39e-5,.213],opalescent:[.178,0,118e-6,.12],walnut:[.394,0,519e-6,.226],puff:[.242,0,564e-6,.186],porcini:[.232,0,173e-6,.148],capSkin:[.247,0,21e-5,.16],veloute:[.227,0,113e-6,.073],herbChip:[.429,0,217e-6,.216],basilOil:[.137,0,17e-6,.083],xiaolong:[.224,0,107e-6,.047],porkPaste:[.248,0,216e-6,.123],scallion:[.279,0,97e-6,.112],soupGold:[.154,0,28e-6,.039],soupFat:[.121,0,13e-6,.018],wheat:[.462,0,592e-6,.252],sweetButter:[.253,0,152e-6,.063],butterOil:[.231,0,43e-6,.073],honey:[.127,0,14e-6,.043],burnish:[.231,0,417e-6,.246],eggWash:[.323,0,419e-6,.176],lamella:[.499,0,294e-6,.159],silkBread:[.672,0,262e-6,.161],bakedCustard:[.284,0,166e-6,.134],lemon:[.213,0,58e-6,.063],meringue:[.34,0,213e-6,.098],amande:[.497,0,443e-6,.159],sugarCrust:[.519,0,618e-6,.215],duckLean:[.367,0,177e-6,.193],cured:[.298,0,99e-6,.112],duckFat:[.235,0,93e-6,.103],honeySkin:[.219,0,342e-6,.217],figConserve:[.179,0,92e-6,.098],raspberry:[.204,0,124e-6,.097],slate:[.587,0,672e-6,.296],ume:[.213,0,159e-6,.098],cucumber:[.214,0,144e-6,.217],oilGland:[.358,0,46e-5,.17],lenticel:[.352,0,24e-5,.17],russet:[.621,0,53e-5,.189],bundle:[.231,0,182e-6,.17],succulent:[.224,0,17e-5,.081],ruby:[.175,0,16e-5,.073],pitaya:[.217,0,21e-5,.077],pith:[.638,0,719e-6,.256],yellowRind:[.331,0,551e-6,.186],seedPip:[.252,0,118e-6,.166],aril:[.138,0,26e-6,.089],confit:[.219,0,83e-6,.063],whey48:[.127,0,14e-6,.021],satinCup:[.239,.047,148e-6,.061],silkTofu:[.29,0,112e-6,.066],curd:[.341,0,187e-6,.114],goma:[.198,0,67e-6,.13],seedOil:[.253,0,34e-6,.06],snapChoco:[.513,0,467e-6,.24],sesameMilk:[.471,0,391e-6,.197],sesame:[.365,0,74e-6,.081],tahini:[.157,0,14e-6,.043],birch:[.531,0,129e-6,.084],stampedFoil:[.247,.663,854e-6,.27],granule:[.177,0],packedIce:[.263,0],rime:[.132,.031],dew:[.077,.011],tumbler:[.115,.021],vesicle:[.156,0,71e-6,.057],nectar:[.118,0,14e-6,.027],starch:[.618,0,325e-6,.124],matcha:[.502,0,499e-6,.164],adzuki:[.296,0,221e-6,.152],milkIce:[.363,0,38e-5,.162],crystal:[.113,.061,48e-6,.12],burnt:[.335,0,342e-6,.314],breadFry:[.456,0,381e-6,.142],gruyere:[.211,0,213e-6,.191],stringCheese:[.18,0,37e-6,.057],bechamel:[.176,0,91e-6,.116],floret:[.283,0,347e-6,.232],brassica:[.268,0,193e-6,.117],confitGarlic:[.191,0,22e-6,.032],garlicThread:[.173,0,38e-6,.061],potatoRind:[.271,0,251e-6,.173],potatoFlour:[.426,0,299e-6,.178],garlicCoat:[.324,0,134e-6,.082],flan:[.243,0,66e-6,.043],caramel:[.135,0,16e-6,.012],creme:[.252,0,145e-6,.104],cheeseHeart:[.24,0,127e-6,.071],silken:[.29,0,233e-6,.113],mirror:[.125,0,8e-6,.016],crepeTop:[.397,0,31e-5,.04],crepeEdge:[.55,0,25e-5,.108],airy:[.42,0,14e-5,.061],fraise:[.24,0,136e-6,.066],berrySkin:[.13,0,121e-6,.053],avocado:[.313,0,457e-6,.129],crabSilk:[.245,0,259e-6,.128],mozza:[.282,0,61e-6,.038],panna:[.218,0,33e-6,.028],syrup:[.147,0],ganache:[.17,0,2e-5,.063],mash:[.41,0,67e-5,.213],velvet:[.269,0,107e-6,.11],pulpJuice:[.228,0,104e-6,.128],lacquer:[.155,0,8e-5,.059],vein:[.284,0,119e-6,.144],sashimi:[.226,0,198e-6,.127],fat:[.394,0,174e-6,.085],tare:[.148,0,79e-6,.096],nori:[.358,0,665e-6,.426],rice:[.367,0,112e-6,.102],chitin:[.336,0,19e-5,.179],seaMeat:[.387,0,172e-6,.119],butter:[.164,0,122e-6,.089],wrap:[.217,.155,75e-6,.062],cream:[.431,0,47e-5,.205],wafer:[.536,0,68e-5,.29],berry:[.141,0,21e-5,.123],pulp:[.217,0,21e-5,.186],dry:[.65,0,39e-5,.24],bake:[.56,0,49e-5,.31],soft:[.46,0,24e-5,.162],wet:[.329,0,19e-5,.131],glaze:[.16,0,95e-6,.085],gloss:[.13,0],silk:[.4,0],shell:[.34,0,15e-5,.145],kraft:[.81,0,47e-5,.294],paper:[.71,0,8e-5,.055],gold:[.26,.68,23e-6,.048],steel:[.21,.84],plate:[.19,0],foil:[.36,.78],matte:[.57,0],pet:[.095,.21],glass:[.085,.12],juice:[.17,0],fog:[.33,0],roe:[.13,0]},J={hull91:.473,virgin91:.714,wrapCell:.078,squidFin:.627,yuzuJus:.452,soupGold:.894,soupFat:.718,honey:.581,butterOil:.619,aril:.324,satinCup:.176,tumbler:.092,rime:.167,dew:.161,tare:.63,butter:.78,pet:.122,glass:.16,juice:.67,fog:.35,roe:.29};J.consomme72=.317;J.film96=.067;J.testa96=.292;J.salt96=.737;J.ikuraSkin=.316;J.crystalCup=.071;J.crystalRim=.364;J.clarityLid=.138;J.whey48=.396;J.turnipSilk=.837;J.starchThread=.44;J.tobikoMembrane=.34;J.beadLens=.622;J.garlicCoat=.744;J.brine=.344;J.prism=.576;J.grapeSkin=.565;J.pressedGlass=.183;J.ponzu=.638;J.kombu=.364;J.flatCover=.074;J.oliveTrace=.487;const Mi=typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope,H1=Mi?new $a:null;function da(e,t=2){if(H1)return H1;const o=e==="maiMince"||e==="wonton"||Jo(e)||r1(e),a=t>1&&(Uo[e]?.[2]||o||["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(e)),r=e+":"+t;if(!Ao.has(r)){const[f,n,l=0,s=0]=Uo[e]||Uo.soft,c={vertexColors:!0,roughness:f,metalness:n,side:Lt};a&&l&&(c.map=c.bumpMap=wi(e,s),c.bumpScale=l),["glaze","gloss","plate","berry","wrap"].includes(e)&&(c.envMapIntensity=2.48),(e==="wet"||e==="shell")&&(c.envMapIntensity=1.56),(e==="gold"||e==="steel")&&(c.envMapIntensity=1.47),e in J&&(c.transparent=!0,c.depthWrite=!1,c.opacity=J[e],c.envMapIntensity=1.6);const i=new Xo(c);i.userData.shared=!0,i.name="食材 • "+e;const p={sashimi:1.22,tare:1.71,nori:.42,rice:.47,chitin:.72,seaMeat:.48,butter:1.7,wrap:1.63,pulp:1.5,berry:2.57,gloss:1.3,roe:2.3,glaze:1.42,wet:.7,gold:.72,steel:1.35,stampedFoil:1.586,plate:.7,shell:.87}[e];if(p&&(i.onBeforeCompile=u=>{u.uniforms.isleSheen={value:p},a&&l&&(u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+(.934-sampledDiffuseColor.g)*.67,.13,.69);`)),u.fragmentShader=`uniform float isleSheen;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 vr = normalize(vViewPosition);
          vec3 rw = normalize((vec4(reflect(-vr,normal),0.)*viewMatrix).xyz);
          float rim = pow(clamp(1.-abs(dot(normal,vr)),0.,1.),3.);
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
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_food_sheen"+(a&&l?"_wet":"")),e==="roe"&&(i.side=ro,i.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 V=normalize(vViewPosition);
          vec3 R=normalize((vec4(reflect(-V,normal),0.)*viewMatrix).xyz);
          float glint=pow(max(0.,dot(R,normalize(vec3(.79,.73,.27)))),89.);
          float key=pow(max(0.,dot(R,normalize(vec3(-.8,.72,.53)))),52.);
          float line=exp(-pow(abs(R.y-.63)*32.,2.))*smoothstep(-.26,.5,R.x);
          float rim=pow(1.-clamp(abs(dot(V,normal)),0.,1.),.84);
          float gleam=glint+line*.76+key*.98;
          outgoingLight+=vec3(1.,.87,.49)*(gleam*2.86+rim*.174);
          diffuseColor.a=clamp(.36+rim*.57+gleam*.46,.33,.96);
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_ikura"),(e==="cream"||e==="wafer")&&(i.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 lift=vec3(1.,.77,.62)*diffuseColor.rgb;
          float softness=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=lift*(.105+.085*softness);
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_whip"),(e==="glass"||e==="pet")&&(i.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 vClear = normalize(vViewPosition);
          vec3 rClear = normalize((vec4(reflect(-vClear,normal),0.)*viewMatrix).xyz);
          float rimClear = pow(clamp(1.-abs(dot(normal,vClear)),0.,1.),3.);
          float lightClear = exp(-pow(abs(rClear.y-.613)*41.,2.))*smoothstep(-.28,.41,rClear.x)
                          + exp(-pow(abs(rClear.x+.62)*26.,2.))*smoothstep(-.3,.48,rClear.y);
          outgoingLight = mix(outgoingLight*.82, vec3(.32,.61,.67), rimClear*.53)
                        + vec3(1.,.91,.78)*lightClear*1.9;
          diffuseColor.a = clamp(diffuseColor.a+.57*rimClear+.29*lightClear,.08,.91);
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_clear_food"),e==="aril"&&(i.side=Aa,i.envMapIntensity=.97,i.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_golden_aril"),e==="satinCup"&&(i.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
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
             #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_satin_glass"),e in J&&(i.forceSinglePass=!0),xi(i,e),I1(i,e),si(i,e),e==="motherPearl"){const u=i.onBeforeCompile;i.onBeforeCompile=m=>{u(m),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
            float x38=length(vFlow.xz*vec2(.793,1.163));
            float y38=sin(vFlow.z*.673+x38*.571)+cos(vFlow.x*.41);
            float band38=dot(eye,normal)*13.3+.472*x38+.844*y38;
            float silver38=.15+.084*sin(6.6*x38+.338*y38);
            vec3 tint38=vec3(.978,1.,.987)+silver38*cos(band38+vec3(1.28,3.346,5.436));
            outgoingLight=mix(outgoingLight,outgoingLight*tint38,.61+.264*edge);
            #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_ear_shell"}if(e==="nacre"||e==="brine"){const u=i.onBeforeCompile;i.onBeforeCompile=m=>{u(m),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",e==="nacre"?`
             float fringe = dot(eye,normal)*9.3+vFlow.y*.21;
             vec3 pearl = vec3(.95,.98,1.)+.116*cos(fringe+vec3(.7,2.37,3.86));
             outgoingLight=mix(outgoingLight,outgoingLight*pearl,.461+edge*.474);
             #include <opaque_fragment>
          `:`
             float gleam=dot(spec,vec3(.399,.288,.411));
             outgoingLight=mix(outgoingLight,outgoingLight*.672+vec3(.14,.105,.057),.46);
             diffuseColor.a=clamp(.257+.54*edge+.466*gleam,.23,.956);
             #include <opaque_fragment>
          `)},i.customProgramCacheKey=()=>"isle38_valve_"+e}if(e==="honey"){const u=i.onBeforeCompile;i.onBeforeCompile=m=>{u(m),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
              float sugarRim = pow(1.0-clamp(dot(eye,normal),0.,1.),2.);
              float transmission = clamp(1.0-diffuseColor.g*.74,0.6,1.0);
              float freshLight = clamp(dot(spec,vec3(.91,.96,.737)),0.,1.);
              diffuseColor.a = clamp((.516+sugarRim*.211)*transmission + .533*freshLight,.398,.984);
              outgoingLight *= vec3(.973,.927,.75);
              outgoingLight += vec3(.96,.621,.31)*sugarRim*.114;
              #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"isle38_honey_glaze"}vi(i,e,t),gi(i,e,t),ui(i,e),ci(i,e,t),fi(i,e,t),ai(i,e,t),Ja(i,e,t),Yn(i,e,t),qn(i,e,t),jn(i,e,t),On(i,e,t),Nn(i,e,t),yn(i,e,t),en(i,e,t),on(i,e,t),rn(i,e,t),nn(i,e,t),ln(i,e,t),Ls(i,e,t),fr(i,e,t),Ms(i,e,t),Zs(i,e,t),Qa(i,e,t),Ys(i,e,t),or(i,e,t),Ps(i,e,t),Bs(i,e,t),Rs(i,e,t),Ws(i,e,t),dn(i,e,t),bn(i,e,t),_n(i,e,t),Mn(i,e,t),ti(i,e,t),hn(i,e,t),e==="wrapCell"&&(I1(i,"pressedGlass"),i.customProgramCacheKey=()=>"qy_38_soft_cello"),mn(i,e,t),ni(i),Ao.set(r,i)}return Ao.get(r)}class Ci{constructor(t,o){this.kind=t,this.part=o,this.xyz=[],this.rgb=[],this.uv=[],this.ix=[]}push(t,o){let[a,r,f,n=o,l=1]=t;const s=ao(n);this.xyz.push(a*.001,r*.001,f*.001),this.rgb.push(s[0]*l,s[1]*l,s[2]*l),(Jo(this.kind)||r1(this.kind))&&(this.fresh??(this.fresh=[])).push(t[7]??s[3]??.25,t[8]??s[4]??.34,t[9]??s[5]??.91,t[10]??s[6]??0),this.kind==="maiMince"&&s.length>8?this.uv.push(s[7],s[8]):this.uv.push(t[5]??(a+.36*f-.127*r)*.026,t[6]??(r-.63*f+.22*a)*.026),(this.kind==="maiMince"||this.kind==="wonton")&&(this.steam??(this.steam=[])).push(t[7]??s[3]??.17,t[8]??s[4]??.213,t[9]??s[5]??.571,t[10]??s[6]??0),this.kind==="maiMince"&&((this.filling??(this.filling=[])).push(s[9]??0,s[10]??0,s[11]??0,s[12]??.41),(this.sliver??(this.sliver=[])).push(s[13]??0)),(this.kind==="ribeye"||this.kind==="primeBark")&&(this.sections??(this.sections=[])).push(t[7]??.047,t[8]??.146,t[9]??.57,t[10]??.41)}build(t){const o=new Dt;if(o.setAttribute("position",new xe(this.xyz,3)),o.setAttribute("color",new xe(this.rgb,3)),o.setAttribute("uv",new xe(this.uv,2)),o.setIndex(this.ix),o.computeVertexNormals(),t===2&&["puree91","pea91","hull91","virgin91"].includes(this.kind)){const r=this.kind==="virgin91"?[.273,.61,.29,1]:[.614,.213,.197,.893],f=this.meal||new Float32Array(this.xyz.length/3*4);if(!this.meal)for(let n=0;n<f.length;n++)f[n]=r[n%4];o.setAttribute("meal91",new xe(f,4))}if(this.fresh&&o.setAttribute("freshSurface",new xe(this.fresh,4)),(this.steam||this.fresh)&&t===2&&o.setAttribute("foodOrigin",o.attributes.position.clone()),this.filling&&o.setAttribute("filling65",new xe(this.filling,4)),this.sliver&&o.setAttribute("leanHeight",new xe(this.sliver,1)),this.steam&&o.setAttribute("steam65",new xe(this.steam,4)),this.sections&&o.setAttribute("section49",new xe(this.sections,4)),t===2&&this.kind==="stickyRice"){const r=this.grain??new Uint8Array(4*this.xyz.length/3).fill(161);o.setAttribute("grain67",new qa(r,4,!0))}const a=new $t(o,da(this.kind,t));return a.receiveShadow=!0,a.castShadow=!(this.kind in J)&&t>=1,a.name=this.kind,this.part>=0&&(a.userData.part=this.part),this.kind in J&&(a.renderOrder=this.kind==="juice"?2:this.kind==="pressedGlass"?5:this.kind==="grapeSkin"?4:3),a}}const vt={wrapCell:"glass",pressedGlass:"glass",ponzu:"juice",aril:"juice",satinCup:"glass",tumbler:"glass",rime:"glass",dew:"glass",gold:"gold",steel:"gold",foil:"gold",glass:"glass",pet:"pet",fog:"glass",juice:"juice"};vt.kombu="juice";vt.flatCover="glass";vt.consomme72="juice";vt.film96="glass";vt.testa96="dew";const zi={sashimi:"wet",fat:"silk",tare:"juice",nori:"wet",rice:"silk",chitin:"wet",seaMeat:"wet",butter:"juice",wrap:"wet",pulp:"wet",cream:"silk",wafer:"silk",berry:"wet",dry:"matte",bake:"matte",soft:"silk",shell:"silk",paper:"matte",wet:"wet",glaze:"wet",gloss:"wet",plate:"wet",steel:"gold",foil:"gold"};class bt{constructor(t={},o=2,{name:a=""}={}){this.item=t,this.detail=o,this.hi=o>=2,this.mid=o>=1,this.seed=(t.seed??91)>>>0,this.rand=W(this.seed),this.removed=t.removed??[],this.step=t.step||0,this.progress=t.progress||0,this.root=new dt,this.root.name=a||"isle38_food_"+String(t.id||0).padStart(3,"0"),this.buckets=new Map,this.partId=-1,this.pose=null}n(t,o,a){return this.hi?a:this.mid?o:t}at(t=0){return D(this.step+this.progress-t)}has(t){return!this.removed.includes(t)}part(t,o){if(!this.has(t))return;const a=this.partId;this.partId=t,o(t),this.partId=a}place(t,o){const a=this.pose;this.pose=a?r=>a(t(r)):t,o(),this.pose=a}offset(t,o){this.place(a=>Q(a,t),o)}bucket(t){this.mid?this.hi||(t=zi[t]||t):t=vt[t]||"silk";const o=this.partId,a=t+"_"+o;let r=this.buckets.get(a);return r||this.buckets.set(a,r=new Ci(t,o)),r}patch(t,o,a,r,f,n=!1,l=!1){const s=this.bucket(t),c=a+(n?0:1),i=r+(l?0:1),p=s.xyz.length/3;for(let u=0;u<i;u++)for(let m=0;m<c;m++){const g=f(m/a,u/r,m,u);if(this.pose){const d=this.pose(g);s.push(g.length>7?[d[0],d[1],d[2],...g.slice(3)]:[d[0],d[1],d[2],g[3],g[4],g[5],g[6]],o)}else s.push(g,o);if(m<a&&u<r){const d=p+u*c+m,h=m+1===c?d+1-c:d+1,v=u+1===i?(1-i)*c:c;s.ix.push(d,h,d+v,h,h+v,d+v)}}}lathe(t,o,a,r,f=this.n(10,18,40),n={}){const{a:l=0,span:s=I,scaleZ:c=1,mod:i=null,seal:p=!1}=n,u=H(s)>=I-1e-5,m=(g,d)=>{const[h,v,b=1,x=o]=r[d];let y=[h*F(g),v,h*M(g)*c,x,b];return i&&(y=i(y,g,d,h,v,b)),y[0]+=a[0],y[1]+=a[1],y[2]+=a[2],y};if(this.patch(t,o,f,r.length-1,(g,d,h,v)=>m(l+g*s,v),u),!u&&p)for(const g of[l,l+s]){const d=r.length-1;this.patch(t,o,1,Math.ceil(d/2),(h,v,b,x)=>m(g,b?d-x:x))}}egg(t,o,a,r,f=null,n=this.n(6,10,16),l=this.n(4,6,10),s=null){const[c,i,p]=a,[u,m,g]=r;this.patch(t,o,n,l,(d,h)=>{const v=d*I,b=(h-.5)*A;let x=[u*F(v)*F(b),m*M(b),g*M(v)*F(b)];return f&&(x=tt(x,f)),x[0]+=c,x[1]+=i,x[2]+=p,s?s(x,d,h):(x.push(o,.82+.18*V(h*1.8)),x)},!0)}tube(t,o,a,r,f=this.n(4,8,16),n=this.n(4,5,7),l={}){const{up:s=[0,1,0],mod:c=null,arc:i=I,start:p=0,cap:u=!1,loop:m=!1}=l,g=Array.from({length:f+1},(b,x)=>a(x/f)),d=[];let h;for(let b=0;b<=f;b++){const x=b/f,y=Do(yi(g[b===f?m?1:f:b+1],g[b===0?m?f-1:0:b-1]));let w=Lo(y,h||s);ot(...w)<1e-4&&(w=Lo(y,H(y[2])<.95?[0,0,1]:[1,0,0])),w=Do(w);const C=Do(Lo(w,y));h=C;const S=typeof r=="function"?r(x,b):r,[z,T]=Array.isArray(S)?S:[S,S];d.push([Ft(w,z),Ft(C,T)])}const v=(b,x,y,w)=>{const C=p+b*i,[S,z]=d[w],T=O1(O1(g[w],S,F(C)),z,M(C));return c?c(T,x,C,w,y,g[w],S,z):T};if(this.patch(t,o,n,f,v,H(i)>=I-1e-5,m),u&&!m)for(const b of[0,f])this.patch(t,o,n,1,(x,y,w,C)=>C?v(x,b/f,w,b):g[b],H(i)>=I-1e-5)}line(t,o,a,r,f,n=this.n(4,6,10),l=!0){this.tube(t,o,s=>Ne(a,r,s),f,1,n,{cap:l})}box(t,o,a,r,f=2,n=null,l=this.n(1,2,4),s=null){const[c,i,p]=r,u=te(f,i*.49,s??1.5),m=u>0&&this.mid?[[-i*.5,u,.74],[-i*.5+u,0,.9],[i*.5-u,0,1],[i*.5,u,1]]:[[-i*.5,0,.83],[i*.5,0,1]];this.patch(t,o,4*(l+1),m.length+1,(g,d,h,v)=>{let[b,x,y]=m[D(v-1,0,m.length-1)],[w,C]=ha(c-2*x,p-2*x,B(.001,f-x),h,l);(!v||v===m.length+1)&&(w=C=0);const S=n?tt([w,b,C],n):[w,b,C];return fe(Q(a,S),o,y)},!0)}finish(){const t=new Map;for(const o of this.buckets.values()){if(!o.ix.length)continue;const a=o.build(this.detail);if(this.polishedDome&&o.kind==="gloss"||o.kind==="mirror"){const r=a.geometry.attributes.position,f=a.geometry.attributes.normal;for(let n=0;n<r.count;n++){const l=r.getX(n),s=(r.getY(n)-.00546)*1.068,c=r.getZ(n),i=ot(l,s,c)||1,p=f.getX(n)*l+f.getY(n)*s+f.getZ(n)*c>0?1:-1;f.setXYZ(n,p*l/i,p*s/i,p*c/i)}}if(o.part<0)this.root.add(a);else{let r=t.get(o.part);r||(r=new dt,r.name="可食部分 "+o.part,r.userData.part=o.part,this.root.add(r),t.set(o.part,r)),r.add(a)}}return this.buckets.clear(),this.root}}function ha(e,t,o,a,r){const f=Math.floor(a/(r+1)),n=(f+a%(r+1)/r)*A*.5;return o=te(o,e*.499,t*.499),[(f===0||f===3?1:-1)*(e*.5-o)+o*F(n),(f<2?1:-1)*(t*.5-o)+o*M(n)]}function fc(e,t,o,a=0,r=1.65,f=5,n=15644259){e.box("gold",n,[0,a+r*.5,0],[t,r,o],f,null,e.n(1,3,6),.43),e.hi&&e.patch("gold",16770730,32,2,(s,c,i,p)=>{const u=[.3,.55,.9][p],[m,g]=ha(t-u*2,o-u*2,f-u,i,7);return[m,a+r+(p===1?.135:0),g]},!0)}function uc(e,t,o=0,a=7,r=16774888,f=1,n=14199922,l=0,s=e.n(12,24,48)){const c=[[0,.7,.8],[t*.48,.7],[t*.49,0,.6],[t*.56,0,.74],[t*.565,1.15,.88],[t*.74,1.8,.8],[t*.97,a-2,.97],[t,a-.6,1],[t*.985,a,1],[t*.95,a,1],[t*.84,a*.6,1],[t*.71,3,.96],[t*.65,2.9,.87],[0,2.9,.9]];l&&e.mid&&c.splice(13,1,[t*.54,2.9,.811],[t*.44,2.9,.629],[t*.33,2.9,.441],[t*.17,2.9,.31],[0,2.9,.277]),e.lathe("plate",r,[0,o,0],e.mid?c:[c[0],c[3],c[7],c[9],c[12],c[13]],s,{scaleZ:f}),n&&e.mid&&e.lathe("gold",n,[0,o,0],[[t*.952,a+.02],[t*.968,a+.02]],e.n(12,24,48),{scaleZ:f})}function pc(e,t,o,a=1,r=1){e.egg("glaze",t,o,[a,.45*a*r,a*.84],null,e.n(4,5,8),e.n(2,3,4))}function mc(e,t,o,a=1,r=null){e.egg("dry",t,o,[a,.75*a,a*.87],r,4,3)}const ki=(e,t,o)=>te(e,t)-B(0,o-H(e-t))**2*(.25/o);class Si{constructor(t,o){const[a,r,f,n,l,s]=t,c=Math.ceil((n-a)/o)+1,i=Math.ceil((l-r)/o)+1,p=Math.ceil((s-f)/o)+1;Object.assign(this,{x0:a,y0:r,z0:f,nx:c,ny:i,nz:p,pitch:o,plane:c*i}),this.w=c*i*p,this.a=new Float32Array(this.w).fill(1e3),this.hue=new Float32Array(this.w)}lump(t,o,a,r,f,n,l,s,c,i=1,p=0){const{x0:u,y0:m,z0:g,nx:d,ny:h,nz:v,pitch:b,plane:x,a:y,hue:w}=this,C=B(r,f,n)*1.4+i,S=B(0,Math.floor((t-u-C)/b)),z=te(d-1,Math.ceil((t-u+C)/b)),T=B(0,Math.floor((o-m-C)/b)),L=te(h-1,Math.ceil((o-m+C)/b)),$=B(0,Math.floor((a-g-C)/b)),P=te(v-1,Math.ceil((a-g+C)/b)),U=F(l),_=M(l),O=F(s),R=M(s),Y=te(r,f,n);for(let X=$;X<=P;X++){const be=g+X*b-a;for(let he=T;he<=L;he++){const ee=m+he*b-o;for(let ae=S,oe=X*x+he*d+ae;ae<=z;ae++,oe++){const ne=u+ae*b-t,ue=ne*U-be*_,pe=H(ue*O+ee*R)/r,le=H(ee*O-ue*R)/f,me=H(be*U+ne*_)/n,we=(G(se(pe*pe+le*le+me*me),B(pe,le,me),p)-1)*Y,at=D(.5+.5*(y[oe]-we)/i);w[oe]=G(w[oe],c,at),y[oe]=ki(y[oe],we,i)}}}}field(t){const{x0:o,y0:a,z0:r,nx:f,ny:n,nz:l,pitch:s}=this;for(let c=0,i=0;c<l;c++)for(let p=0;p<n;p++)for(let u=0;u<f;u++,i++)t(i,o+s*u,a+s*p,r+s*c)}connected(t=0,o=0,a=0,r=!1){const{nx:f,ny:n,nz:l,x0:s,y0:c,z0:i,pitch:p,plane:u,w:m,a:g}=this,d=Math.round((t-s)/p)+Math.round((o-c)/p)*f+Math.round((a-i)/p)*u;if(!r&&!(g[d]<0))return;const h=new Uint8Array(m),v=new Uint32Array(m),b=(x,y)=>{let w=0,C=1;v[0]=x,h[x]=1;const S=z=>{!h[z]&&g[z]<0===y&&(v[C++]=z,h[z]=1)};for(;w<C;){const z=v[w++],T=z%f,L=z%u/f|0;T&&S(z-1),T<f-1&&S(z+1),L&&S(z-f),L<n-1&&S(z+f),z>=u&&S(z-u),z<m-u&&S(z+u)}};if(!r){b(d,!0);for(let x=0;x<m;x++)!h[x]&&g[x]<0&&(g[x]=p)}b(0,!1);for(let x=0;x<m;x++)!h[x]&&g[x]>=0&&(g[x]=-p)}emit(t,o,a,r=this.a,f=null){const{nx:n,ny:l,nz:s,x0:c,y0:i,z0:p,pitch:u,plane:m,hue:g}=this,d=t.bucket(o),h=d.ix,v=d.xyz.length/3,b=new Int32Array(this.w).fill(-1),x=[0,1,n,1+n,m,m+1,m+n,m+n+1],y=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],w=new Float32Array(8),C=(z,T,L,$)=>{const P=b[z],U=b[z-T],_=b[z-T-L],O=b[z-L];te(U,_,O)<0||($?h.push(P,O,_,_,U,P):h.push(P,U,_,_,O,P))};let S=v;for(let z=0;z<s-1;z++)for(let T=0;T<l-1;T++)for(let L=0,$=T*n+z*m;L<n-1;L++,$++){const P=r[$]<0;let U=!1;for(let ee=1;ee<8;ee++)if(r[$+x[ee]]<0!==P){U=!0;break}if(!U)continue;for(let ee=0;ee<8;ee++)w[ee]=r[$+x[ee]];let _=0,O=0,R=0,Y=0,X=0;for(let ee=0;ee<y.length;ee+=2){const ae=y[ee],oe=y[ee+1],ne=w[ae],ue=w[oe];if(ne<0==ue<0)continue;const pe=ne/(ne-ue);_+=G(ae&1,oe&1,pe),O+=G(ae>>1&1,oe>>1&1,pe),R+=G(ae>>2,oe>>2,pe),Y+=G(g[$+x[ae]],g[$+x[oe]],pe),X++}_=c+(L+_/X)*u,O=i+(T+O/X)*u,R=p+(z+R/X)*u;const be=t.pose?t.pose([_,O,R]):[_,O,R],he=f?f(_,O,R,Y/X):a;d.push([be[0],be[1],be[2],he],a),b[$]=S++,T&&z&&r[$+1]<0!==P&&C($,n,m,!P),z&&L&&r[$+n]<0!==P&&C($,m,1,!P),L&&T&&r[$+m]<0!==P&&C($,1,n,!P)}}}const Ie=new Map;let Jt=0;const Ti=96*1024*1024;function va(e,t){for(Ie.has(e)&&(Jt-=Ie.get(e).cost),Ie.delete(e),Ie.set(e,t),Jt+=t.cost;Jt>Ti;){const o=Ie.keys().next().value;Jt-=Ie.get(o).cost,Ie.delete(o)}}function Fi(e,t,o){const a=[e.item.id,e.detail,t].join("/");let r=Ie.get(a);if(!r){const f=new bt({...e.item,removed:[]},e.detail);o(f);const n=f.finish();let l=0;n.traverse(s=>{if(s.geometry){l+=s.geometry.index?.array.byteLength||0;for(const c of Object.values(s.geometry.attributes))l+=c.array.byteLength}}),r={g:n,cost:l}}return r.g||(r.g=ba(r.packet,e.detail),delete r.packet),va(a,r),r.g}function gc(e,t,o,a){const r=Fi(e,t,o).clone();r.name=a,r.traverse(f=>{f.geometry&&(f.geometry=f.geometry.clone())});for(const f of[...r.children])Number.isInteger(f.userData.part)&&!e.has(f.userData.part)&&r.remove(f);return e.root.add(r),r}function ba(e,t){let o;if(e.attributes){const a=new Dt;for(const[r,f]of Object.entries(e.attributes))a.setAttribute(r,new Vo(...f));e.index&&a.setIndex(new Vo(e.index,1)),o=new $t(a,da(e.name,t))}else o=new dt;o.name=e.name,o.userData=e.data,o.visible=e.visible,o.castShadow=e.cast,o.receiveShadow=e.receive,o.renderOrder=e.order,o.position.fromArray(e.p),o.quaternion.fromArray(e.q),o.scale.fromArray(e.s);for(const a of e.children||[])o.add(ba(a,t));return o}function dc(e){for(const{key:t,cost:o,packet:a}of e)Ie.has(t)||va(t,{cost:o,packet:a})}const hc=()=>Array.from(Ie.keys());function et(e,t,o="附属件",a){const r=new bt(e.item,e.detail);t(r);const f=r.finish();return f.name=o,a&&(f.userData.handle=a),e.root.add(f),f}function qt(e,t){const o=e.root.userData.setProgress;e.root.userData.setProgress=a=>{o&&o(D(a)),t(D(a))},t(e.progress)}function Zt(e,t,o=[0,0,0]){return e.position.set(t[0]*.001,t[1]*.001,t[2]*.001),e.rotation.set(...o,"YXZ"),e}function At(e){const t=[];return e.traverse(o=>{if(!o.geometry)return;const a=o.geometry,r=a.getAttribute("position");r.setUsage(Ua),t.push([a,r,r.array.slice()])}),o=>{for(const[a,r,f]of t){for(let n=0,l=0;n<r.count;n++,l+=3){const s=o(f[l]*1e3,f[l+1]*1e3,f[l+2]*1e3,n);r.setXYZ(n,s[0]*.001,s[1]*.001,s[2]*.001)}r.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere(),a.computeBoundingBox()}}}function vc(e,t,o,a=1){const r=At(e);return f=>{const n=G(-t-.8,t+1,f);r((l,s,c)=>{const i=n-a*l;if(i<=0||f===0)return[l,s,c];const p=D(f*5),u=10.2-.038*i,m=i/u,g=.54*M(c*.49+i*.31)*V(i*.083),d=n-u*M(m)+(s-o)*M(m),h=o+u*(1-F(m))+(s-o)*F(m)+g;return[G(l,a*d,p),G(s,h,p),c+.61*M(i*.22)*p]})}}function bc(e,t,o,a=1,r=16239474,f=5272414){const n=()=>{const l=(s,c,i)=>[s*a,c*a,i*a];e.egg("silk",r,l(-.75,2.06,.05),l(3.21,3.21,.16),null,e.n(5,9,15),e.n(3,4,5));for(let s=0;s<3;s++)e.tube("silk",f,c=>l((c-.5)*(s?12:15),-1.04-s*1.74+1.09*M(c*I+.6*s),.33),.45*a,e.n(5,9,14),4)};e.place(l=>Q(t,Pt(l,-A/2)),n)}function xc(e,t,o,a){e.patch("foil",a,e.n(2,6,12),e.n(2,5,9),(r,f)=>{const n=M(A*r);return[-t+3.93-(10.43+3*n)*f,o+.14+f*f*2.1,(r-.5)*15.21,a,.91+.08*M(r*23)]}),e.mid&&e.tube("soft",16774860,r=>[-t-5.6,1.23+o,5.1*(r-.5)],.32,4,4)}const yc=e=>e*e,wc=16770491,_i=5340693,Mc=(e,t,o=0)=>M(e*1.53+t*2.03+o)*.36+M(2.06*e-.45*t-2*o)*.24+.33*F(.58*e+.27*t+o)+.18*F(4.3*e-2*t+o);function Li(e,t,o,a,r,f=[.84,.56,.49],n){const l=e.rand;for(let s=0;s<a;s++){const c=r(s);if(!c)continue;const i=l(.55,1.5),p=typeof o=="function"?o(s):so(o,l(.69,1.09)),u=(typeof f=="function"?f(s):f).map(m=>m*i);e.egg(t,p,c,u,[l(-.36,.38),l(-A,A),l(-.38,.36)],e.n(4,4,5),e.n(2,3,3),n)}}function Di(e,t,o,a,r,f,n,l=0,s=[0,I]){const[c,i,p]=r,[u,m]=f;Li(e,t,o,a,()=>{const g=se(e.rand()),d=e.rand(...s);return[c+g*u*F(d),i+l*(1-g*g),p+g*m*M(d)]},n)}function Cc(e,t,o,a,r,f=e.n(6,9,15)){e.egg(t,o,a,Array.isArray(r)?r:[r,r,r],null,f,B(3,Math.round(f*.67)))}function zc(e,t,o,a,r,f,n=1){e.tube(t,o,l=>Q(a,[r*F(I*l),0,r*n*M(I*l)]),f,e.n(12,24,50),e.n(3,4,6),{loop:!0})}function kc(e,t,o,a,r={}){const{x:f=0,z:n=0,level:l=0,depth:s=3,rz:c=1,k:i="glaze",angle:p=0,span:u=I,bubbles:m=0,inner:g=0}=r;e.lathe(i,t,[f,o,n],[[g,-s,.71],[a-.65,-s,.74],[a,.45,.91],[a-.63,.14,.98],[a-1.44,.003,1],[g,l,.99]],e.n(10,22,44),{scaleZ:c,a:p,span:u,seal:u<I}),e.mid&&m&&Di(e,"gloss",so(t,1.2),e.n(0,m/4,m),[f,o+.19,n],[a*.94,c*a*.94],[.66,.28,.55],l,[p,p+u])}function Sc(e,t,o,a=16775665,r=1,f=!1,n="plate"){const l=[[0,2,.58],[t*.56,1.7,.59],[t*.59,.12,.68],[t*.64,0,.9],[t*.65,1.1,.91],[t*.66,2.3,.91],[t*.77,o*.16,.93],[t*.91,o*.39,.97],[t*.99,o*.77,.98],[t,o-2,1],[t-.39,o-.5,1.1],[t-1.56,o,1.08],[t-2.8,o-.45],[t-3.2,o-2],[t*.91,o*.62,.81],[t*.81,o*.37,.78],[t*.66,o*.22,.79],[t*.38,4.3,.84],[0,4.1,.81]];if(e.lathe(n,a,[0,0,0],l,e.n(13,28,58),{scaleZ:r}),f)for(const s of[-1,1])e.tube(n,a,c=>[s*(t-3+M(A*c)*16),o*.71+M(A*c)*2,r*t*.28*F(A*c)],3,e.n(6,14,22),e.n(4,6,9))}function Tc(e,t,o,a,r,f=_i,n=2,l=3,s=0){const c=Z(f,16773042,.369),i=(p,u)=>{const m=a*Math.pow(B(0,M(A*p)),.68)*(.94+.05*M(p*I*l)-.04*Math.cos(p*13)),g=u*m*(1+H(u)*.12*M(22*p+r)),d=n*(p*p+.37*M(A*p))+.27*a*H(u)*M(A*p)+u*u*.082*a*M(p*18+r)+s*p;return Q(t,Ze([o*p,d,g],r))};if(e.patch("wet",f,e.n(5,11,22),e.n(2,4,10),(p,u)=>{const m=2*u-1;return fe(i(p,m),Z(f,c,.07+B(0,1-H(m)*12)*.68),.78+.23*(1-p)+.07*M(p*25))}),e.mid&&(e.tube("silk",c,p=>Q(i(p,0),[0,.12,0]),p=>.29*(1-p*.88),10,4),e.hi))for(let p=1;p<6;p++)for(const u of[-1,1])e.tube("soft",Z(c,f,.36),m=>Q(i(.126*p+.16*m,u*m*.8),[0,.074,0]),m=>.145-.087*m,6,3)}function Fc(e,t,o,a,r,f={}){const{a:n=0,span:l=I,amount:s=.019,freq:c=7,n:i=e.n(10,32,72),rz:p=1,seal:u=!0}=f;e.lathe(t,o,a,r,i,{a:n,span:l,scaleZ:p,seal:u,mod:(m,g,d,h,v)=>{const b=1+s*(M(c*g+v*.05)+.67*F(g*11)+.37*M(21*g-.1*v));return m[0]*=b,m[2]*=b,m[1]+=h*.008*M(g*6+.06*v),m[4]=(m[4]??1)*(.97+.027*M(g*42+.3*h)+.022*M(g*76+m[1])),m}})}function _c(e,t){const o=new dt;o.name=e.name+" · 分切",e.updateWorldMatrix(!0,!0);const a=[];e.traverse(l=>{l.userData.part===t&&l.parent?.userData.part!==t&&a.push(l)});for(const l of a)l.parent&&o.attach(l);const r=new Io().setFromObject(o,!0),f=r.getCenter(new eo);o.position.set(-f.x,-r.min.y,-f.z);const n=new dt;return r.isEmpty()||n.add(o),n}function Lc(e,t,o){qt(e,a=>o(e.step<t?0:e.step>t?1:a))}function $i(e,t){const o=e.root.userData.update;e.root.userData.update=(a,r)=>{o?.(a,r),t(a,r)},t(e.item,0)}function Dc(e,t,o,a,r=[1]){if(t>=0&&!e.has(t))return;function f(i){const p=new bt(e.item,e.detail);return p.pose=e.pose,p.part(t,()=>a(p,i)),p.finish()}const n=e.item.relax?.[o]??1,l=n<1&&!e.item.parentUid,s=f(l?0:1);if(e.root.add(s),!l)return s;const c=[];s.traverse(i=>{i.isMesh&&c.push(i)});for(const i of r){const p=[];if(f(i).traverse(u=>{u.isMesh&&p.push(u)}),p.length!==c.length)throw Error("形变部件数量不符");c.forEach((u,m)=>{var h;const g=u.geometry,d=p[m].geometry;if(u.name!==p[m].name||d.attributes.position.count!==g.attributes.position.count)throw Error("形变拓扑不符 "+u.name);for(const v of["position","normal","color"])((h=g.morphAttributes)[v]??(h[v]=[])).push(d.attributes[v])})}for(const i of c)i.updateMorphTargets(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere();return $i(e,i=>{const p=D(i.relax?.[o]??1);let u=0;for(;p>r[u]&&u<r.length-1;)u++;const m=u>0?r[u-1]:0,g=(p-m)/(r[u]-m);for(const d of c){const h=d.morphTargetInfluences;h.fill(0),u>0&&(h[u-1]=1-g),h[u]=g}}),s}function $c(e,t,o){const a=new bt(e.item,e.detail);t(a),a.finish().traverse(f=>{if(!f.geometry)return;const{index:n,attributes:l}=f.geometry,s=l.position,c=new Map;for(let i=0;i<n.count;i+=3){const p=n.getX(i),u=n.getX(i+1),m=n.getX(i+2),g=o((s.getX(p)+s.getX(u)+s.getX(m))*(1e3/3),(s.getY(p)+s.getY(u)+s.getY(m))*(1e3/3),(s.getZ(p)+s.getZ(u)+s.getZ(m))*(1e3/3));if(!e.has(g))continue;let d=c.get(g);d||(d={ix:[],order:[],lookup:new Int32Array(s.count).fill(-1)},c.set(g,d));for(const h of[p,u,m]){let v=d.lookup[h];v<0&&(v=d.order.length,d.order.push(h),d.lookup[h]=v),d.ix.push(v)}}for(const[i,{ix:p,order:u}]of c){const m=new $t(new Dt,f.material);for(const[g,d]of Object.entries(l)){const h=d.itemSize,v=new Float32Array(u.length*h);for(let b=0;b<u.length;b++)for(let x=0;x<h;x++)v[b*h+x]=d.array[u[b]*h+x];m.geometry.setAttribute(g,new Vo(v,h))}m.geometry.setIndex(p),m.name=f.name,m.castShadow=f.castShadow,m.receiveShadow=f.receiveShadow,m.userData.part=i,m.renderOrder=f.renderOrder,e.root.add(m)}f.geometry.dispose()})}function Pc(e,t,o,a,r,f,n,l,s,c,i=t){if(e.lathe(t,o,a,r,f,{a:n,span:l,mod:s}),!(Math.abs(l)>I-1e-4))for(const p of[n,n+l])e.patch(i,o,e.n(1,2,7),r.length-1,(u,m,g,d)=>{const[h,v,b=1,x=o]=r[d],y=[h*F(p),v,h*M(p),x,b],w=s?s(y,p,d,h,v,b):y,C=[w[0]*u,w[1],w[2]*u];return[C[0]+a[0],C[1]+a[1],C[2]+a[2],w[3],w[4]]})}function qc(e,t,o,a,r,f=16772045,n=33){const l=e.n(1,2,4),s=t+.3;e.lathe("paper",f,[0,o,0],[[0,0,.83],[s,0,.9],[s,.3,.9],[0,.3,.9]],e.n(12,22,38)),e.patch("paper",f,e.n(20,n*2,n*4),l,(c,i)=>{const p=c*I,u=M(p*n),m=i*B(.3,.91-.07*F(p*3))*r,g=t+i*(2.2+u*1.8)+m*a*.84,d=o+.16+a*i*(1-.9*r)+i*r*(.9*M(p*5)+1.42);return[g*F(p),d,g*M(p),f,.79+.13*u+.088*i]},!0)}function Ac(e,t,o,a=0,r=16773082,f="plate",n=!0){const l=[[0,1,.6],[t*.45,1,.67],[t*.46,0,.66],[t*.52,0,.72],[t*.54,1.8,.79],[t*.59,o*.1,.79],[t*.74,o*.23,.89],[t*.92,o*.57,.95],[t,o*.96],[t-.8,o],[t-2.3,o-.15],[t-3.6,o*.925],[t*.84,o*.6],[t*.65,o*.32],[t*.51,o*.21,.92],[0,o*.18,.81]],s=e.n(12,20,44);e.lathe(f,r,[0,a,0],e.mid?l:[l[0],l[3],l[6],l[8],l[10],l[14],l[15]],s),n&&e.mid&&e.lathe("gold",15122304,[0,a,0],[[t-.6,o-.26],[t-.83,o+.14],[t-1.8,o+.14]],s)}function Pi(e,t,o,a,r,f=16773082,n="dry"){for(let l=0;l<a;l++){const s=o(l),c=r*t(.35,1.15);s&&e.egg(n,Array.isArray(f)?f[l%f.length]:f,s,[c*1.22,c*t(.43,1.25),c*t(.45,1.23)],[t(0,1.57),t(0,6.28),0],e.n(3,4,5),e.n(2,3,3))}}function Uc(e,t,o,a=0,r=[16499303,12675884,14979917]){const f=W(e.seed+23);Pi(e,f,n=>{const l=f(0,I),s=o*f(.32,.91);return[s*F(l),a+.716,s*M(l)]},e.n(2,Math.ceil(t/3),t),.938,r)}function qi(e,t,o,a,r,f,n=e.n(10,18,36),l=e.n(3,4,6),s=1){e.tube(t,o,c=>[a[0]+r*F(c*I),a[1],a[2]+r*s*M(c*I)],f,n,l,{loop:!0})}function Bc(e,t,o,a,r=0,f=.7,n="wet"){e.patch(n,a,e.n(7,18,36),e.n(1,2,4),(l,s)=>{const c=r+l*I*f,i=o+(s-.5)*(2.1+.91*M(c*8))*(.075+.925*M(l*A));return[i*F(c),t+.13+.23*M(s*A),i*M(c),a,.86+.09*M(c*17)]})}function jc(e,t,o,a,r=14070650){const[f,n]=t,l=a*1.51;e.offset([f,0,n],()=>{e.lathe("steel",11119773,[0,0,0],[[l-.9,0,.73],[l+.74,0,.79],[l+.85,.91],[l,1.97],[l-3.12,1.95],[l-5.33,1.26],[l-5.31,.07]],e.n(10,22,38)),qi(e,"gold",r,[0,o,0],a,1.19,e.n(10,22,38),e.n(3,5,8));for(const s of[-A/2,.17*A,.83*A])e.tube("steel",14867658,c=>{const i=G(l-2.2,a,c)-1.23*M(A*c);return[i*F(s),G(1.62,o,c),i*M(s)]},.92,e.n(2,5,8),e.n(4,5,7))})}function xa(e,t=0){const o=e.strokes?.[t];if(!o||!(o.d>0))return{x:0,y:0,d:0,turn:0};const a=Math.max(1,o.d);return{x:Math.min(1,Math.max(-1,o.x/a)),y:Math.min(1,Math.max(-1,o.y/a)),d:a,turn:1-Math.min(1,Math.hypot(o.x,o.y)/a)}}function Ai(e,t){const{pitch:o,nx:a,ny:r,nz:f,plane:n,a:l,hue:s,x0:c,y0:i,z0:p,near:u}=e,{p:[m,g,d],rot:h,length:v,width:b,moisture:x,rng:y,tint:w}=t,C=e.glutinous,S=v*(C?1.081:1.054),z=b*(C?.981+.103*x:.897+.078*x),T=S+1.91,L=B(0,Math.floor((m-c-T)/o)),$=te(a-1,Math.ceil((m-c+T)/o)),P=B(0,Math.floor((g-i-T)/o)),U=te(r-1,Math.ceil((g-i+T)/o)),_=B(0,Math.floor((d-p-T)/o)),O=te(f-1,Math.ceil((d-p+T)/o)),R=t.axis,Y=tt([0,1,0],h),X=tt([0,0,1],h),be=(C?.151:.173)*M(y*.611)+.089,he=.103*F(y*1.471),ee=M(y*1.057),ae=F(y*1.057),oe=F(y*1.77),ne=.911+.081*M(y*1.13),ue=(t.binding??1)*(C?.203+.373*x:.219+.287*x),pe=D(.234+.691*w+.116*x);for(let le=_;le<=O;le++){const me=p+le*o-d;for(let we=P;we<=U;we++){const at=i+we*o-g,Ut=at*R[1]+me*R[2],Bt=at*Y[1]+me*Y[2],jt=at*X[1]+me*X[2];for(let yt=L,ge=L+a*we+n*le;yt<=$;yt++,ge++){const rt=c+yt*o-m,de=(Ut+rt*R[0])/S;if(H(de)>1.531)continue;const wt=de*de,it=(Bt+rt*Y[0])/(z*ne)-be*(wt-.311),Vt=(jt+rt*X[0])/z-he*de*(1.73*wt-.811),i1=it*it+Vt*Vt;if(i1>3.61)continue;const c1=it*ae+Vt*ee+.236*de,Mt=Vt*ae-it*ee,l1=B(0,1-(de+.69)**2*7.631-Mt*Mt*2.711),Sa=B(0,1-.771*wt-(Mt-.19*de)**2*12.41),f1=l1*l1*.211*B(0,-c1)+Sa*B(0,c1)*.081,Ta=1+.141*de+.097*de*oe+.071*it*de-.04*Mt*de*de,Qe=(se(B(0,wt*((C?.676:.86)+(C?.324:.14)*wt)+i1*Ta))-1+f1)*z;if(u&&Qe<1.28&&(u[ge]=te(u[ge],B(l[ge],Qe))),Qe>l[ge]+ue||Qe>1.46)continue;e.grain&&Qe<l[ge]&&(e.grain[ge]=t.index+1);const u1=D(.5+.5*(l[ge]-Qe)/ue),Fa=pe+.124*de+.087*it+.057*Mt-.361*f1-.419*(1-u1);s[ge]=G(s[ge],Fa,u1),l[ge]=te(Qe,l[ge])-.25*ue*B(0,1-H(l[ge]-Qe)/ue)**2}}}}function Ui(e,t,o,a=[0,0,0],r={}){const{k:f=1,tint:n=Z(16509129,16776693,t(.41,1)),size:l=t(.935,1.064),l:s=2.84*l,d:c=1.466*l,h:i=1.392*l,shape:p=L=>L,contacts:u=[]}=r,m=t(0,I),g=t(-.171,.26),d=r.material||"shari",h=d==="stickyRice",v=d==="bomba",b=d==="shari",x=h?.14:v?.109:.081,y=F(m*7.241+o[1]*.17),w=M(m*3.117+o[0]*.311),C=r.steps??[e.n(4,6,13),e.n(3,4,10)],S=tt([1,0,0],a),z=tt([0,1,0],a),T=tt([0,0,1],a);e.patch(d,n,...C,(L,$)=>{const P=L*I,U=A*($-.5),_=Je(M(U),.916),O=_*s*(b?1.041:1),R=F(P-m+.59*_+.173*w*M(4*_)),Y=ve(-((_+.67)**2)*38-4.2*(1-R)),X=ve(-8*(1+R))*V((1-H(_))*2),be=ma(B(0,F(U)),(h?.846:v?.982:.923)+.073*y),he=.351*M(P*3+m+2*_)+.189*M(P*4-3*_)+.291*F(6.817*_+M(P)*.77+m),ee=be*(1-(.093+.088*w)*_-(.237+.091*y)*Y-.089*X+x*he),ae=i*((b?.916:.968)*ee*Je(M(P),.961)+g*(_*_-.213)+x*.24*y*M(5.971*_)),oe=c*((b?.977:1)*ee*Je(F(P),.983)+.083*M(3*_+m)+.091*w*_*_);let ne=O*S[0]+ae*z[0]+oe*T[0],ue=O*S[1]+ae*z[1]+oe*T[1],pe=O*S[2]+ae*z[2]+oe*T[2],le=1;for(const[Ut,Bt,jt,yt]of u){const ge=Ut*ne+Bt*ue+jt*pe-yt;if(ge<-.491)continue;const rt=ge+.11,de=.5*(rt+se(rt*rt+.071))*(r.slip??.384);ne-=de*Ut,ue-=de*Bt,pe-=de*jt,le=te(le,1-.099*V((ge+.491)*1.51))}const me=p([o[0]+ne,o[1]+ue,o[2]+pe]),we=.938+.037*w-.104*_*_-.113*X-.128*Y+.024*R,at=b?Z(n,12899557,D(.249+.179*_*_+.059*y-.081*R)):n;return[...me,at,(typeof f=="function"?f(me):f)*le*we,m/I+.158*_,.673*y+.054*M(P)+.011*_]},!0)}const Bi=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],N1=(e,t)=>se(e.d*e.d+(e.l*e.l-e.d*e.d)*Bi(e.dir,t)**2);function ji(e,t,{part:o,shape:a,filter:r,brightness:f,season:n},l){const s=e.item.id===42,c=e.item.id===43,i=new Map;for(const p of t){const u=p.p;if(!r(u,p))continue;const m=o(u,p);i.has(m)||i.set(m,[]);const g=f(u,p),d=l(.37,.843);i.get(m).push({...p,brightness:g,moisture:d,rng:l(0,1691033)|0,axis:p.dir,length:p.l*l(.956,1.063),width:p.d*(c?1.178:s?1.209:1.136),binding:c?1.099:s?.737:.878,tint:D((g-.677)*1.687+l(-.169,.261))})}for(const[p,u]of i)e.part(p,()=>{const m=[99,99,99],g=[-99,-99,-99];for(const z of u)for(let T=0;T<3;T++)m[T]=te(m[T],z.p[T]-4.91),g[T]=B(g[T],z.p[T]+4.91);const d=new Si([...m,...g],c?.466:s?.413:.393);d.near=new Float32Array(d.a.length).fill(2.34);for(const z of u)Ai(d,z);const{x0:h,y0:v,z0:b,nx:x,plane:y,pitch:w,a:C,hue:S}=d;for(let z=0;z<C.length;z++){if(C[z]>.826||C[z]<-.803)continue;const T=h+z%x*w,L=v+Math.floor(z%y/x)*w,$=b+Math.floor(z/y)*w,P=V(1.146-(d.near[z]-C[z])*1.57);C[z]+=(c?.129:.157)*P+.063*k(.686*T,.519*L,.86*$)+.019*M(2.31*T+.463*L)*F(1.87*$);const U=(C[z-3]<.2)+(C[z+3]<.2)+(C[z+3*x]<.2)+(C[z-3*x]<.2)+(C[z+3*y]<.2)+(C[z-3*y]<.2);S[z]-=.071*B(0,U-1.927)+.437*P}e.place(z=>a(z,null,p),()=>d.emit(e,"shari",16775656,C,(z,T,L,$)=>{const P=k(.377*z,.343*T,.416*L),U=V(.071+.996*$+.077*P),_=Z(15001572,16776434,.194+.626*U),O=D(.797+.243*$+.027*P,.573,.997);return so(n?n(z,T,L,_,$,P):_,O)}))})}function Vc(e,t,{pressure:o=.943,inside:a=c=>c,part:r=c=>0,shape:f=c=>c,filter:n=()=>!0,brightness:l=c=>1,season:s}={}){const c=W(e.seed+147);for(const i of t)i.dir=tt([1,0,0],i.rot),i.contacts=[],i.d??(i.d=c(1.325,1.631)),i.l??(i.l=c(2.494,3.045));for(let i=0;i<(e.hi?5:2);i++){const p=i===(e.hi?4:1);for(let u=0;u<t.length;u++){const m=t[u],g=m.p;for(let d=0;d<u;d++){const h=t[d],v=h.p,b=v[0]-g[0],x=v[1]-g[1],y=v[2]-g[2],w=b*b+x*x+y*y;if(w>36||w<1e-4)continue;const C=se(w),S=[b/C,x/C,y/C],z=N1(m,S),T=N1(h,S),L=(z+T)*o-C;if(p){if(L<-.337)continue;m.contacts.push([...S,C*z/(z+T)+.097]),h.contacts.push([-S[0],-S[1],-S[2],C*T/(z+T)+.097])}else if(L>0){const $=L*.256;for(let P=0;P<3;P++)g[P]-=$*S[P],v[P]+=$*S[P]}}}if(!p)for(const u of t)u.p=a(u.p,u)}if(e.hi){ji(e,t,{part:r,shape:f,filter:n,brightness:l,season:s},c);return}for(const i of t){if(!n(i.p,i))continue;const p=c()*2147483647|0,u=r(i.p);e.part(u,()=>Ui(e,W(p),i.p,i.rot,{l:i.l,d:i.d,h:i.d*.974,k:l(i.p,i),shape:m=>f(m,i,u),contacts:i.contacts}))}}function Ic(e,t,o,a=2.457,r=.067){const f=(l,s)=>{const c=t*(l-.5),i=o*(s-.5)*(.944+.056*M(A*l)-.033*F(7*l)),p=H(s-.5)*.41+.34*M(5*l+s*3),u=.035*F(s*110+l*1.4)+.163*ve(-((s-.52)**2)*1457)+V((H(c)-t*.34)*.139)*(.78+p);return Ze([c,a+u,i],r)};if(e.patch("nori",3691289,e.n(9,22,54),e.n(4,11,74),(l,s)=>{const c=.46+.28*F(s*93+l*1.47)+.067*F(s*185+.8*l)+.132*M(4*l);return fe(f(l,s),Z(1782031,7373101,c),.71+.25*H(2*s-1))}),!e.mid)return;const n=W(e.seed);for(let l=0;l<(e.hi?31:7);l++){const s=l===0?.52:n(.016,.986);e.tube("nori",l?6584884:8885828,c=>f(c,s-.0134*(c-.5)),l?.033:.102,e.n(6,14,39),4)}}const Bo=new Map;function Vi(e,t,o){if(Bo.has(e))return Bo.get(e);const a=document.createElement("canvas");a.width=t,a.height=o;const r=a.getContext("2d"),f="#fff6db",n="#455b39",l="#b5873e",s="#603525";function c(g,d,h,v,b=n,x=!0){r.fillStyle=b,r.font="600 "+v+"px "+(x?'"Noto Serif CJK SC","Songti SC",serif':'"Noto Sans CJK SC",sans-serif'),r.textBaseline="middle",r.textAlign="center",r.fillText(g,d,h)}function i(g,d,h,v,b=l,x=2){r.strokeStyle=b,r.lineWidth=x,r.beginPath(),r.moveTo(g,d),r.lineTo(h,v),r.stroke()}function p(g,d,h,v=l,b=n){r.save(),r.translate(g,d),r.scale(h,h),r.fillStyle=v,r.beginPath(),r.arc(0,-8,19,0,Math.PI*2),r.fill(),r.strokeStyle=b,r.lineWidth=4;for(let x=0;x<3;x++)r.beginPath(),r.moveTo(-41+6*x,x*9+7),r.bezierCurveTo(-11,x*9-2,4,x*9+15,41-6*x,x*9+4),r.stroke();r.restore()}if(e==="beans")p(91,85,1.34,"#fbcb72","#2a462b"),c("晴 屿",91,162,37,"#293f23"),i(190,41,190,166,"#5b4123"),c("香  盐  毛  豆",480,72,74,"#2e411e"),c("S E A   S A L T    ·    E D A M A M E",480,153,29,"#50361a");else if(e==="vanilla"){p(350,45,1.1),c("晴  屿",350,101,37,n),c("香 草 籽 冰 淇 淋",350,166,60,n),i(72,226,167,226),i(533,226,628,226),c("VANILLA   ·   BEAN",350,228,30,l),c("3 8 F     /     I C E    C R E A M",350,269,22,n,!1);for(let g of[-1,1]){r.save(),r.translate(350+g*230,79),r.scale(g,1);for(let d=0;d<4;d++)r.save(),r.rotate((d-1)*.65),r.fillStyle=d%2?l:"#849168",r.beginPath(),r.ellipse(30,0,22,7,0,0,Math.PI*2),r.fill(),r.restore();r.restore()}}else e==="sesame"?(p(99,111,1.41,"#eab86d",f),c("ISLE  38",99,198,27,f,!0),i(181,52,181,220,"#d6af76",2),c("黑 芝 麻 脆 皮 雪 糕",513,106,64,f),c("B L A C K    S E S A M E",513,188,32,"#eac68c"),i(253,229,775,229,"#e6c694")):e==="nori"&&(p(257,57,1.18,"#c8a254",n),c("晴 屿 手 卷",257,139,52,n),i(67,188,447,188,n,2),c("蟹  肉    ·    牛  油  果",257,237,36,s),c("H A N D   R O L L",257,299,24,n));const u=new Ba(a);u.colorSpace=ja,u.anisotropy=4,u.userData.shared=!0;const m=new Xo({map:u,transparent:!0,alphaTest:.061,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-.21,roughness:.58,side:Lt});return m.userData.shared=!0,Bo.set(e,m),m}function Rc(e,t,o,a=700,r=300,f=36,n=11){if(!e.mid||typeof document>"u")return;const l=[],s=[],c=[];for(let u=0;u<=n;u++)for(let m=0;m<=f;m++){const g=m/f,d=u/n,[h,v,b]=o(g,d);if(l.push(h*.001,v*.001,b*.001),s.push(g,1-d),u<n&&m<f){const x=u*(f+1)+m;c.push(x,x+1,x+f+1,x+1,x+f+2,x+f+1)}}const i=new Dt;i.setAttribute("position",new xe(l,3)),i.setAttribute("uv",new xe(s,2)),i.setIndex(c),i.computeVertexNormals();const p=new $t(i,Vi(t,a,r));p.name="烫印 • "+t,p.renderOrder=1,p.receiveShadow=!0,e.root.add(p)}const Ii=e=>e*e,K1=e=>ve(-e*e),Oc=(e,t,o)=>B(e,t)+.25*o*Ii(B(0,1-H(e-t)/o));function Hc(e,t){const o=D(t)*(e.length-1),a=te(Math.floor(o),e.length-2),r=o-a,f=e[B(a-1,0)],n=e[a],l=e[a+1],s=e[te(a+2,e.length-1)],c=r*r,i=c*r,p=[];for(let u=0;u<n.length;u++)p[u]=n[u]+(l[u]-n[u])*(3*c-2*i)+.5*(r-2*c+i)*(l[u]-f[u])+.5*(i-c)*(s[u]-n[u]);return p}function Ri(e,t=66,o=8.67){const a=e/t;return a<.65?2.9:a<.71?2.9+(a-.65)*1.66667:a<.84?3+(o*.6-3)*(a-.71)/.13:te(o,o*.6+o*.4*(a-.84)/.11)}function Nc(e,{coat:t="panna",color:o=16774102,n:a=e.n(10,34,126),m:r=e.n(17,48,151),contour:f,surface:n,blendTo:l,colorMod:s,lip:c,displace:i,plate:p=Ri,support:u}){const m=(v,b)=>u?u(v,b):p(ot(v,b)),g=(v,b)=>{const x=b/r,y=v/a,w=M((y-.5)*A),C=d[b],S=1e-4+B(0,F((y-.5)*A)),z=C[0]+w*C[1],T=C[2],[L,$]=i?i(z,T,w,x,C):[z,T],P=n(L,$,w,x,C,S),U=m(L,$)+.021+B(1e-4,P);return s?s(L,U,$,w,x,P):[L,U,$]},d=Array.from({length:r+1},(v,b)=>f(b/r));e.patch(t,o,a,r,(v,b,x,y)=>g(x,y));const h=(v,b,x)=>{const y=g(v,b);return y[1]=G(y[1],m(y[0],y[2])+.002,x),y};for(const v of[0,a])e.patch(t,o,r,2,(b,x,y)=>h(v,y,x));for(const v of[0,r])e.patch(t,o,a,2,(b,x,y)=>h(y,v,x));e.patch(t,o,e.n(4,11,31),r,(v,b,x,y)=>h(Math.round(v*a),y,1))}function Kc(e,t,o,a,r,f,n,l,s){const c=D((t-o)/(a-o));if(c===0||c===1)return 0;const i=M(A*c),p=r+f*M(c*5.73+n)+.41*f*M(c*10.4+.74*n),u=l*(.84+.25*F(5.21*c+n)+.37*i),m=(e-p)/u;return i*s*(K1(m)-.192*K1((m+1.41)*.64))}function Ec(e,t,o){if(!e.has(t))return;const a=e.item.spread??1,r=a<1&&e.step===2&&!e.item.parentUid?e.item.id===11?.756:.808:a;if(e.part(t,()=>o(e,r)),e.step!==2||r>=1||e.item.parentUid)return;const f=new bt(e.item,e.detail);f.pose=e.pose,f.part(t,()=>o(f,1));const n=f.finish(),l=new Map;n.traverse(i=>{i.isMesh&&l.set(i.name,i.geometry)});let s=null,c=e.root.userData.update;e.root.userData.update=(i,p)=>{c?.(i,p),s||(s=[],e.root.traverse(m=>{if(!m.isMesh||m.userData.part!==t)return;const g=m.geometry,d=l.get(m.name);!d||g.attributes.position.count!==d.attributes.position.count||(g.morphAttributes.position=[d.attributes.position],g.morphAttributes.normal=[d.attributes.normal],m.updateMorphTargets(),g.computeBoundingBox(),g.computeBoundingSphere(),s.push(m))}),l.clear());const u=D(((i.spread??1)-r)/(1-r));for(const m of s)m.morphTargetInfluences[0]=u}}const ft=new Map,jo=new Map;function Oi(e){if(jo.has(e))return jo.get(e);const t=new Xo({color:e?16356118:7412489,side:Lt,transparent:!0,opacity:e?.51:.66,roughness:e?.157:.119,envMapIntensity:2.07,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.36,polygonOffsetUnits:-2});return t.name=e?"蒜蓉油 • 挂汁":"柚子醋 • 挂汁",t.forceSinglePass=!0,t.userData.shared=!0,t.onBeforeCompile=o=>{o.vertexShader=`attribute float submerged;
varying float depthMM;
`+o.vertexShader.replace("#include <begin_vertex>",`
      depthMM=submerged;
      #include <begin_vertex>`),o.fragmentShader=`varying float depthMM;
`+o.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(depthMM < 0.) discard;`).replace("#include <opaque_fragment>",`
        vec3 eyeDir=normalize(vViewPosition);
        vec3 direction=normalize((vec4(reflect(-eyeDir,normal),0.)*viewMatrix).xyz);
        float key=pow(max(0.,dot(direction,normalize(vec3(-.42,.84,.48)))),109.);
        float strip=exp(-pow(abs(direction.y-.61)*32.,2.))*smoothstep(-.32,.41,direction.x);
        float glint=pow(max(0.,dot(direction,normalize(vec3(.74,.61,.35)))),86.);
        float lip=exp(-pow(abs(depthMM-.34)*2.21,2.));
        float thickness=smoothstep(.1,4.8,depthMM);
        outgoingLight *= 1.38-.45*thickness;
        outgoingLight += vec3(1.,.83,.57)*(key*1.42+strip*.43+glint*.96+lip*.14);
        diffuseColor.a *= smoothstep(.0,.39,depthMM)*(.75+.25*thickness+.29*lip);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"isle38_surface_dip_v1",jo.set(e,t),t}function ya(e){const t=new Map,o=[];e.updateWorldMatrix(!0,!0);const a=new p1().copy(e.matrixWorld).invert(),r=new p1,f=new eo,n=new Va,l=new Io;return e.traverseVisible(s=>{if(!s.isMesh||s.isInstancedMesh||!s.geometry?.attributes?.normal||s.material?.metalness>.55||["pet","glass","fog","plate","steel","paper","gold","foil"].includes(s.name))return;let c=s,i=null;for(;c&&c!==e.parent;)Number.isInteger(c.userData.part)&&c.userData.part>=0&&(i=c),c=c.parent;if(!i)return;const p=i.userData.part;t.has(p)||t.set(p,new Io);const u=t.get(p);r.multiplyMatrices(a,s.matrixWorld),n.getNormalMatrix(r);const{position:m,normal:g}=s.geometry.attributes,d=new Float32Array(m.count*3),h=new Float32Array(d.length);for(let v=0;v<m.count;v++)f.fromBufferAttribute(m,v).applyMatrix4(r).multiplyScalar(1e3),u.expandByPoint(f),f.toArray(d,3*v),f.fromBufferAttribute(g,v).applyNormalMatrix(n).toArray(h,3*v);o.push({anchor:i,id:p,xyz:d,normals:h,ix:s.geometry.index?.array}),l.union(u)}),{nodes:o,parts:t,total:l}}function Hi(e,t,o,a){const r=e.dipRemoved??e.removed??[],f=[e.id,e.seed,e.step,t,r.join(","),JSON.stringify(e.strokes)].join("|");if(ft.has(f))return ft.get(f);let{parts:n,total:l}=a;if(o&&r.length!==(e.removed?.length||0)){const s=o({...e,removed:r,sauce:0,parentUid:null,empty:!1},t);({parts:n,total:l}=ya(s)),s.traverse(c=>{c.geometry&&!c.geometry.userData.shared&&c.geometry.dispose(),c.material&&!c.material.userData.shared&&c.material.dispose()})}return ft.size>=160&&ft.delete(ft.keys().next().value),ft.set(f,{parts:n,total:l}),{parts:n,total:l}}function Ni(e,t,o,a,r){const f=e.max.z-e.min.z,n=o+5,l=n*f,s=D(Math.sqrt(l/134),2.46,7.1)*(a===2?1:1.63),c=Math.ceil(n/s),i=Math.ceil(f/s),p=t>0?e.max.x-n:e.min.x,u=e.min.z,m=W(r+2137),g=Array.from({length:c*i},(h,v)=>({x:p+(v%c+m(.1,.91))*s,z:u+(Math.floor(v/c)+m(.1,.91))*s,y:-1/0,roll:m(),seed:Math.floor(m(1,1e8))}));function d(h,v,b,x,y,w,C){v*=3,b*=3,x*=3;const S=h[v],z=h[v+2],T=h[b],L=h[b+2],$=h[x],P=h[x+2],U=T-S,_=L-z,O=$-S,R=P-z,Y=U*R-_*O;if(Math.abs(Y)<12e-5)return;const X=Math.max(0,Math.floor((Math.min(S,T,$)+C.x-p)/s)),be=Math.max(0,Math.floor((Math.min(z,L,P)+C.z-u)/s)),he=Math.min(c-1,Math.floor((Math.max(S,T,$)+C.x-p)/s)),ee=Math.min(i-1,Math.floor((Math.max(z,L,P)+C.z-u)/s));for(let ae=X;ae<=he;ae++)for(let oe=be;oe<=ee;oe++){const ne=g[ae+c*oe],ue=ne.x-C.x-S,pe=ne.z-C.z-z,le=(ue*R-pe*O)/Y,me=(pe*U-ue*_)/Y;if(le<0||me<0||le+me>1)continue;const we=h[v+1]*(1-le-me)+h[b+1]*le+h[x+1]*me;we<=ne.y||(ne.y=we,ne.wet=y[v/3]*(1-le-me)+y[b/3]*le+y[x/3]*me,ne.layer=w,ne.offset=C)}}return{triangle:d,samples:g}}function Ki(e,t,o){for(const a of e.samples){if(!a.layer||a.wet<.67||a.roll>(o?.84:.41))continue;const r=W(a.seed),f=r(.66,1.18)*(o?1:.71),n=a.x-a.offset.x,l=a.z-a.offset.z,s=[r(-.36,.36),r(0,I),r(-.34,.34)],c=r(),i=a.layer.garnish;if(o&&c<.65){const p=c<.22?16770206:c<.39?14915369:16762200;i.box("glaze",p,[n,a.y+.19*f,l],[2.16*f,1.32*f,1.55*f],.48*f,s,1,.42*f)}else{const p=c>.87?7442997:o?11941905:c>.36?16164380:16573864;i.egg("glaze",p,[n,a.y+.16*f,l],[f*1.58,.46*f,.59*f],s,t>=2?7:5,3)}}}function Gc(e,t,o=2,a){if(!t.sauce||t.empty||e.userData.hasDipping)return e;const r=ya(e);if(r.total.isEmpty())return e;const f=Hi(t,o,a,r),n=f.total.isEmpty()?r.total:f.total,l=t.dipSide===1?1:-1,s=t.sauce===1,c=D(.315*(n.max.x-n.min.x),5,32),i=(l>0?n.max.x:-n.min.x)-c,p=(n.max.y+n.min.y)*.5,u=t.seed%157*.13||0,m=o?Ni(n,l,c,o,t.seed):null,g=new Map;for(const{anchor:d,id:h,xyz:v,normals:b,ix:x}of r.nodes){let $=function(U){if(!L[U]){const _=U*3;S.xyz.push(v[_]*.001,v[_+1]*.001,v[_+2]*.001),S.normals.push(b[_],b[_+1],b[_+2]),L[U]=S.distance.push(T[U])}S.indices.push(L[U]-1)};const y=r.parts.get(h),w=f.parts.get(h)||y,C=w.getCenter(new eo).sub(y.getCenter(new eo));if((l>0?w.max.x:-w.min.x)<i-6)continue;g.has(d)||g.set(d,{xyz:[],normals:[],distance:[],indices:[],garnish:new bt({},o)});const S=g.get(d),z=v.length/3,T=new Float32Array(z),L=new Uint32Array(z);for(let U=0,_=0;U<z;U++,_+=3){const O=v[_]+C.x,R=v[_+1]+C.y,Y=v[_+2]+C.z,X=1.32*M(.29*Y+u)+.73*F(.51*Y+.31*R)+.45*M(.77*Y-.45*R);T[U]=l*O-i+D((p-R)*.146,-3.8,3.8)+X}const P=x?.length||z;for(let U=0;U<P;U+=3){const _=x?x[U]:U,O=x?x[U+1]:U+1,R=x?x[U+2]:U+2;T[_]<0&&T[O]<0&&T[R]<0||($(_),$(O),$(R),m&&m.triangle(v,_,O,R,T,S,C))}}m&&Ki(m,o,s);for(const[d,h]of g){if(!h.indices.length)continue;const v=new dt;v.name=s?"金蒜蓉酱":"柚子醋",v.userData.dipping=!0,v.userData.part=d.userData.part,v.matrixAutoUpdate=!1,v.matrix.copy(d.matrixWorld).invert().multiply(e.matrixWorld);const b=new Dt;b.setAttribute("position",new xe(h.xyz,3)),b.setAttribute("normal",new xe(h.normals,3)),b.setAttribute("submerged",new xe(h.distance,1)),b.setIndex(h.indices);const x=new $t(b,Oi(s));x.name="挂汁",x.receiveShadow=!0,x.renderOrder=2,x.raycast=()=>{},v.add(x,h.garnish.finish()),d.add(v)}return e.userData.hasDipping=!0,e}const ut=[-37.83,12.663,.17],_t=e=>(.408+1.162*e)*B(0,4*e*(1-e))**.503,Ko=e=>19.339*_t(e),wa=e=>12.213*(1.113-.33*e)*_t(e),Eo=e=>-1.236+4.119*M(A*e)+2.419*F(e*5.22),Ma=e=>.654*M(A*e*1.72)+.171*M(10*e),Go=75.48,Ae=(e,t,o,a)=>{const r=_t(e),f=t*A,n=Go*e+(.121+.655*H(2*e-1))*F(A*e)*o,l=(Ko(e)-1.663*o*r)*F(f)+Eo(e),s=(wa(e)-1.558*o*r)*M(f),c=.143*M(6*f+17*e)+.089*M(9*f-38*e)+.035*M(e*92+11*f);return[n,Ma(e)+a*(.046*o+s+(.34-1.32*o)*r*c),l+.233*M(4*f-7*e)*r]};function E1(e,t){const o=W(e.seed+6457),a=e.n(11,28,94),r=e.n(6,12,39),f=n=>.5-.5*F(A*n);e.patch("byssus",728107,a,r,(n,l)=>{const s=f(n),c=Ae(s,l,0,t),i=s*163+.71*M(16*l+12*s)+2.01*M(l*A)+l*5,p=k(c[0]*.339,c[1]*.315,c[2]*.379),u=.376+.276*M(l*9+s*3)+.26*p+.053*F(s*268),m=.166*M(i)+.067*F(i*3.6)+.24*M(l*87),g=no(789014,1652554,u,.871+m+.21*M(l*16)),d=V((s-.597)*2.881)*V(.694+.56*p+.146*M(i*1.3));return fe(c,Z(g,3499074,d*.687))}),e.patch("nacre",8432827,a,r,(n,l)=>{const s=f(n),c=Ae(s,l,1,t),i=M(A*l)*M(A*s),p=.479+.32*F(17.4*s+14*l)+k(.45*c[0],.671*c[1],.442*c[2])*.41,u=Z(2695984,3433839,p),m=Z(10200492,15919575,.179+.484*p+.465*ve(-12*(l-.55)**2));return fe(c,Z(u,m,V(2.23*i)),.718+.391*i+.157*p)});for(const n of[0,1])e.patch("nacre",9597252,a,1,(l,s)=>Ne(Ae(f(l),n,0,t),Ae(f(l),n,1,t),s)),e.mid&&(e.tube("nacre",12303797,l=>Ae(f(l),n,1,t),l=>.26*M(A*l)**.38,a,5),e.tube("byssus",t===1?6639900:9988905,l=>Ae(f(l),n,.438,t),l=>.22*M(A*l)**.38,a,4));if(e.hi){for(let n=0;n<32;n++){const l=o(.048,.92),s=1-(1-l)**1.17,c=o(.032,.124);e.tube("byssus",n%4?1450282:4667432,i=>{const p=s+.064*M(A*i)*M(A*s)+.023*F(6*i+s*7)*M(A*s);return Ae(p,i,0,t)},i=>c*(.56+.48*M(A*i)),28,3)}for(let n=0;n<82;n++){const l=o(.124,.994),s=o(.14,.98),c=Ae(l,s,0,t),i=o(.15,.64);e.egg("brine",8026472,c,[i*1.15,i*.81,i],null,5,4)}}}function Ei(e){const t=W(e.seed+982),o=(n,l)=>{const s=.564+(.324+.019*F(3*n)+.023*M(2*n))*l*F(n),c=.03+.821*l*M(n)+.043*M(n*7-.3)*l**3,i=.784*M(5*n-.93)+.411*F(n*7)+.522*F(n*3.37)*M(.5*n),p=Eo(s)+c*(Ko(s)-1.889*_t(s)),u=-(wa(s)-1.67*_t(s))*se(B(0,1-c*c))+Ma(s);return[Go*s,u+1.081+(4.21+i)*l**2.691,p]},a=e.n(18,37,96),r=e.n(3,8,22);for(let n=0;n<(e.mid?2:1);n++){const l=(s,c)=>{const i=o(s,c*(n?.896:1));return Q(i,[.36*M(s*9),c*(n?2.162:0)+c**5*(.466*M(14*s+n)+.414*F(20*s)),0])};if(e.patch("mantle",14974251,a,r,(s,c)=>{const i=I*s,p=l(i,c),u=V((c-.733)*4.871),m=Z(16356146,n?15630614:3544333,u);return fe(p,m,.561+c*.38+.128*F(i*32))},!0),e.tube("mantle",n?14977328:4070420,s=>l(s*I,1),s=>.451+(n?.413:.177)*M(A*s)**2,a,e.n(3,5,8),{loop:!0}),!!e.hi)for(let s=0;s<72;s++){const c=(s+.31*t())/72*I;e.tube("gill",n?14840356:s%3?7485206:10636316,i=>l(c+.06*i,.692+.286*i),i=>.178*M(A*i)**.54,5,3)}}const f=(n,l,s=0)=>{const c=.518+.295*l*F(n)+.027*M(3*n)*l,i=.828-.157*F(n+.71)+.063*M(5*n-1.477),p=-.132+(.613+.029*F(5*n))*l*M(n),u=Eo(c)+(Ko(c)-1.59)*p,m=[Go*c,1.543+4.785*(1-l**2.68)+1.462*F(n+1.716)*l+2.016*M(4*n-2.71)*l**3.888,u],g=3.165*ve(-3*((c-.667)**2*113+(p-.099)**2*2.63));return m[1]-=g,m[1]+=.478*M(m[0]*.4+u*.38)+.334*F(.462*m[0]-u*.261),m[1]-=i*l**2.423,m[1]+=s,m};if(e.patch("coral",15960348,a,r,(n,l)=>{const s=f(n*I,l),c=k(s[0]*.7,s[1]*.461,s[2]*.792);return fe(s,no(13255437,16749348,.779+.222*c+.126*M(n*I*7),1.1-.17*l+.091*c))},!0),e.patch("coral",15624213,a,r,(n,l)=>{const s=n*I,c=f(s,l),i=o(s,l*.69);return[c[0],G(i[1]+.217,c[1],l**6),c[2]]},!0),e.tube("coral",16752944,n=>f(n*I,1),n=>.56+.437*M(n*A),a,e.n(3,6,10),{loop:!0}),e.egg("adductor",16766882,[54.951,.138,6.678],[6.21,5.85,5.39],[-.21,.34,-.38],e.n(8,14,38),e.n(4,8,21),(n,l,s)=>{const c=.044*M(l*61+s*3);return n[0]+=c,fe(n,16040841,.772+.297*s+c)}),e.hi)for(let n=0;n<38;n++){const l=t(0,I),s=t(.292,.969),c=t(.073,.374);e.egg("brine",16760164,f(l,s,.038),[c*1.16,c*.932,c],null,6,4)}}const G1=(e,t,o)=>{const a=xa(e,0);return(.134+(.831+.187*H(a.x)-.134)*t-.057*M(A*t))*(1-o)+.153*o};function Wc(e){const t=et(e,n=>E1(n,1),"背壳 · 韧带开合"),o=et(e,n=>E1(n,-1),"腹壳 · 珠母层");Zt(o,ut),e.egg("byssus",3549978,ut,[1.873,.864,.913],null,8,5);const a=e.has(0)?et(e,n=>n.part(0,()=>Ei(n)),"外套膜 · 鳃 · 闭壳肌"):null,r=e.mid&&e.step>=1?et(e,n=>{n.tube("basilOil",10641700,s=>Ae(.476+.394*s,.873-.125*M(A*s),1,-1),s=>.104+.362*M(A*s)**.417,18,6),n.tube("basilOil",8544571,s=>Ae(.466+.31*s,.761-.066*M(A*s),1,-1),s=>.072+.316*M(A*s),16,6);const l=W(n.seed+914);for(let s=0;s<27;s++){const c=l(.577,.784),i=l(.623,.882),p=l(.131,.58);n.egg("brine",16756066,Ae(c,i,1,-1),[1.334*p,p*.673,p],null,6,4)}},"蘸汁留下的细痕"):null;r&&Zt(r,ut);const f=(n,l,s=0,c=1)=>{const i=G1(e.item,n,l)+(a?0:.465*V(c));if(Zt(t,ut,[0,0,G(i,.011,s)]),a){const p=V((l-.556)/.444);Zt(a,Q(ut,[1.141*p,5.231*p,.561*p]),[0,0,p*.058]),a.scale.y=1-.091*p}r&&(r.visible=l>.851)};e.step<2?qt(e,n=>f(e.step?1:n,e.step?n:0)):(f(1,1,e.item.valve||0,e.item.release),e.root.userData.update=n=>f(1,1,n.valve||0,n.release)),e.root.userData.actionContact=(n,l)=>{const s=G1(n,n.step?1:l,n.step?l:0),c=Ae(.83,.897,.26,1);return{tool:"chop",tip:Q(ut,ga(c,s)),pitch:-.471,yaw:.584,roll:.164+s*.227}}}const Tt=[[.001,4.31],[.42,4.45],[.641,4.56],[.807,5.372],[.886,7.161],[.955,10.531],[.982,11.72],[.995,11.64],[1,10.13],[.986,8.97],[.918,5.063],[.82,2.54],[.647,1.14],[.568,1.091],[.557,.112],[.509,.091],[.502,1.34],[.002,1.471]];function s1(e,t){const o=H(e)/80.12,a=H(t)/45.61,r=2/.84;if(o+a<.612)return 4.761;const f=(o**r+a**r)**(1/r)+.006,n=te(1,(o/f)**(1/.84));let l=1;for(;l<6&&Tt[l][0]<f;)l++;const[s,c]=Tt[l-1],[i,p]=Tt[l],u=m=>4.172*n**3*V((m-.712)/.27);return G(c+u(s),p+u(i),D((f-s)/(i-s)))+.302}function Gi(e){const t=e.mid?Tt:[0,2,4,6,8,11,14,17].map(o=>Tt[o]);if(e.patch("plate",14476767,e.n(16,32,72),t.length-1,(o,a,r,f)=>{const[n,l]=t[f],s=I*o,c=F(s),i=M(s),p=80.12*Je(c,.84)*n,u=45.61*Je(i,.84)*n,m=l+4.172*H(c)**3*V((n-.712)/.27),g=Z(11258055,15726317,.48+.27*M(n*3.47)+.121*F(n*7.93));return[p,m,u,g,.917+.126*F(2*s)*n+.186*V((m-9)*.37)]},!0),e.mid)for(let o=0;o<2;o++){const a=.948+.025*o;e.tube("nacre",o?7643041:15660779,r=>{const f=I*r,n=F(f),l=M(f);return[80.12*Je(n,.84)*a,10.287+1.11*o+4.173*H(n)**3,45.61*Je(l,.84)*a]},.214,e.n(0,32,96),5,{loop:!0})}}const Ca=4.76,xt=e=>4.19+6.32*e+2.46*M(e*A),Wi=e=>-5.66-11.881*M(A*e*.982),za=e=>Math.atan(.652*F(A*e*.982)),Xi=-44.52,nt=56.173,io=e=>[Xi+e*nt,Ca+xt(e)+1.896*M(A*e)+.718,Wi(e)],ka=(e,t)=>Q(io(e),Ze(t,za(e))),n1=(e,t,o=1)=>{const a=k(e[0]*.185,e[1]*.196,e[2]*.139),r=k(e[0]*.451,e[1]*.416,e[2]*.527);return no(16764847,14900777,t+.194*a+.137*r,o*(.963+.077*a+.084*r))};function Yi(e){const t=W(e.seed+401),o=io(.056);e.place(a=>Q(o,Ze(a,.734)),()=>{for(let a=-2;a<=2;a++){const r=a===0?22.17:H(a)===1?21.76:17.38,f=.364*a,n=3.942,l=(i,p,u=0)=>{const m=2*i-1,g=r*p*(1-.147*m*m+.007*M(49*i)),d=n*m*(.247+.788*M(A*p*.775)**.667),h=u+B(-3.275,-4.662*p-.342*F(11*i)*p)+.812*m*m+.584*H(a);return Ze([-g,h,d],f)},s=e.n(4,8,17),c=e.n(3,6,11);if(e.patch("prawnShell",15163693,s,c,(i,p)=>{const u=l(i,p);return fe(u,Z(n1(u,.52+.26*M(14*i)),9384222,V((p-.873)/.114)),.81+.17*M(i*A))}),!!e.mid){e.patch("prism",16683846,s,5,(i,p)=>l(i,p,-.481));for(let i=0;i<4;i++)e.tube("prism",i===1?15165753:16762018,p=>l(i/3,p),p=>.57-.45*p,c,4);if(e.hi)for(let i=0;i<13;i++){const p=t(.007,.996),u=l(p,.964);e.line("prism",16432519,u,Q(u,Ze([-t(1,2),.193,.641*(p-.5)],f)),m=>.084*(1-m)+.007,3,!1)}}}})}function Ji(e,t,o){const a=e.n(4,9,23),r=e.n(3,7,14),f=W(e.seed+4017+o*971+t*67),n=(s,c,i=0)=>{const p=s*A+.011*(1-s),u=ve(-((s-.61)**2)*23),m=.107*u-.12*M(p*.85),g=(t+c-.147*(1-c)+m)/6,d=g*nt,h=xt(g)*(1.028-.069*c+.021*M(3*p+t)+.02*F(8*p+6*c))+.359*u-i,v=u*(c-.58)*2.387;return[d+v,.974*h*F(p),o*h*M(p)]};if(e.patch("prawnShell",16025420,a,r,(s,c)=>{const i=s*A,p=n(s,c),u=V((s-.112)*1.762+.134*F(11*c+4*i)),m=1-.663*V((c-.693)*3.27),g=n1(p,.839+.119*F(i)-.65*u),d=.135*ve(-((c-.81-.07*F(i*2))**2)*212),h=Z(16766902,16774894,.21+.42*M(i)),v=Z(h,g,m-.081*u+.09*F(c*11)+.079*M(s*19)+d);return fe(p,v,.818+.203*M(c*A)+.146*F(i))}),!e.mid)return;e.patch("prism",16622968,a,e.n(2,4,9),(s,c)=>{const i=n(s,c,.496);return fe(i,Z(16767426,15698008,.43+.381*F(6*s-2*c)))});for(const s of[0,1])e.patch("prawnShell",16636343,a,1,(c,i)=>n(c,s,.496*i)),e.tube("prism",s?16771287:16095340,c=>n(c,s),c=>s?.103+.048*F(c*15):.149,a,4);for(const s of[0,1])e.patch("prism",16766633,r,1,(c,i)=>n(s,c,.496*i));const l=(s,c)=>{const i=n(.526+.162*s,.067+.763*c),p=M(A*s)*M(A*c);return i[0]-=1.891*p,i[1]-=1.336*p,i[2]+=o*p*1.416,i};if(e.patch("prism",16757380,e.n(0,4,11),e.n(0,3,9),(s,c)=>fe(l(s,c),Z(16547906,16768188,s+.13*F(8*c)))),t)for(let s=0;s<2;s++){const c=n(.651,.163+s*.27),i=Q(c,[-3.273+s,-1.425,o*(3.727+s*.1)]),p=Q(i,[-4.313+2*s,-.22,o*4.117]);e.tube("prism",15438421,st(c,i,p),u=>.624-.599*u,e.n(0,4,9),5)}if(e.hi)for(let s=0;s<19;s++){const c=n(f(.034,.93),f(.044,.983),-.04),i=f(.046,.32);e.egg("prism",s%4?16174506:11291441,c,[i,i*.771,i*.69],null,5,3)}}function Zi(e){Yi(e);for(let t=0;t<6;t++)for(const o of[-1,1]){const a=et(e,n=>Ji(n,t,o),"第"+(6-t)+"节薄甲"),r=At(a),f=n=>r((l,s,c)=>{const i=l/nt,p=xt(i),u=V((n-.09*(5-t))/.55),m=Pt([0,s+.96*p,c],o*u*(.816+.164*M(i*A))),g=ka(i,[0,m[1]-.96*p-.356*u,m[2]]);return g[1]=B(s1(g[0],g[2]),g[1]),g});e.step===1?qt(e,f):f(e.at(1))}}function Qi(e){const t=e.n(8,17,44),o=e.n(5,9,27),a=W(e.seed+3286),r=(n,l,s=0)=>{const c=F(n),i=M(n),p=.237*M(7*n+2*l)+.13*M(13*n+4*l)+.31*F(29*l-c*4),u=10.811+1.046*M(l*A)-4.112*l-4.063*l**5+s+.395*p,m=ve(-((l-.575+.121*F(n))**2)*73);return[30.514*l-.776*c+1.43*i*(1-l),.977*i*u+1.92*l-.424*m,u*c+.245*M(9*l+n)]};if(e.patch("prawnShell",14907969,t,o,(n,l)=>{const s=I*n,c=r(s,l),i=M(s),p=.494*ve(-((l-.289)**2)*19-(i-.23)**2*4.37),u=Z(n1(c,.477+.366*i+.127*F(8*s-.6)),8404261,p),m=V((-.383-i)*2.9);return fe(c,Z(u,16762789,m*.814),.783+.243*M(l*A)+.139*i)},!0),e.patch("pearl",15107931,t,e.n(3,6,13),(n,l)=>{const s=r(n*I,l,-.814);return fe(s,Z(16760210,8401941,V(l*9.2)),1-.446*V(l*5))},!0),e.patch("prawnShell",16500637,t,1,(n,l)=>r(n*I,0,-.814*l),!0),e.patch("prawnShell",15103293,t,3,(n,l)=>Ne([30.4,1.89,0],r(n*I,1),l),!0),e.egg("tomalley",7946784,[8.173,.741,-.74],[5.651,7.13,6.15],null,e.n(6,10,19),e.n(4,6,11)),e.mid)for(let n=0;n<e.n(0,6,28);n++){const l=a(0,I),s=r(l,0,-1.483),c=[a(1.066,4.8),a(-3,4),a(-3,3)];e.tube("lobes",n%4?14785398:16767932,st(s,Q(s,[a(-2,.7),a(-.77,.71),a(-.93,.93)]),c),i=>.141+.713*i,e.n(0,4,8),5)}const f=st([2.397,9.648,0],[23.86,9.527,.36],[46.218,11.148,0]);e.tube("prawnShell",13846807,f,n=>[1.119*(1-n)+.04,1.672*(1-n**3)],e.n(4,11,18),e.n(4,7,11));for(let n=0;n<e.n(3,7,12);n++){const l=(n+.437)/e.n(3,7,12),s=f(l),c=(.62+1.425*M(l*A))*a(.81,1.36);e.tube("prawnShell",n%2?15427876:14110228,i=>Q(s,[3.26*i,c*i+.96,0]),i=>[.52*(1-i)+.012,1.316*(1-i)],e.n(1,2,4),5)}for(const n of[-1,1]){const l=[20.84,3.977,n*5.23],s=[23.46,6.4,n*8.26];if(e.line("prawnShell",11684892,l,s,u=>2.346+.445*u,e.n(4,7,12)),e.egg("gloss",3218195,s,[2.942,2.983,2.82],null,e.n(5,8,17),e.n(4,6,11)),e.hi&&e.egg("gloss",12162159,Q(s,[.212,1.234,n*2.38]),[.671,.692,.286],null,7,5),e.mid){for(let u=0;u<3;u++){const m=n===1?0:A,g=u===0?d=>r(m+n*(.139*M(4*d)+.451),.772*d,.028):u===1?d=>r(m-n*(.482*M(3*d)+.392),.911*d,.07):d=>r(m+n*(.212*F(4*d)-.314),.69*d,.028);e.tube("prism",u===2?16756086:16768684,g,d=>.227+.151*F(d*7),16,5)}for(let u=0;u<23;u++){const m=n===1?a(-.51,1.17):a(2.162,3.89),g=r(m,a(.055,.766),.021),d=a(.11,.372);e.egg("prism",u%5?16759957:11944474,g,[d,.655*d,.745*d],null,5,3)}}const c=[29.338,.37,n*3.488],i=[38.782,2.937,n*4.298];e.tube("prawnShell",14505243,st([23.3,-.7,n*4.3],c,i),u=>1.667-1.116*u,e.n(2,4,8),6);const p=$o(i,[62.42,9.283,n*11.82],[53.92,30.92,n*19.25],[4.626,28.162,n*21.3]);e.tube("prawnShell",14110232,p,u=>.061+.353*(1-u)**1.28,e.n(7,14,37),e.n(3,4,6)),e.mid&&(e.tube("prism",15172664,$o(c,[44.119,3.926,n*8.98],[48.71,9,n*17.37],[51,15.771,n*19.621]),u=>.082+.368*(1-u)**1.24,e.n(5,12,29),4),e.tube("prawnShell",14243100,$o(c,[39.832,-2,n*5.473],[40.1,-2,n*19.611],[18.11,-5.17,n*24.444]),u=>.077+.326*(1-u),e.n(4,8,22),4));for(let u=0;u<5;u++){const m=[u*3.616+5.817,-6.861,n*(6.267-u*.436)],g=Q(m,[1.341*u-3.135,1.447+M(.86*u),n*3.849]),d=Q(g,[.761*u-2.11,-3.879-.263*u,n*(5.421-.327*u)]),h=Q(d,[1.698*u+2.193,-1.188,n*(4.217-.427*u)]),v=Q(h,[2.894+.716*u,-.793,n*(2.857-u*.449)]);for(const[b,x,y,w]of[[m,g,1.196,.743],[g,d,.69,.517],[d,h,.51,.326],[h,v,.361,.046]])e.tube("prawnShell",15304523,st(b,Q(Ne(b,x,.53),[-.163,.416,n*.538]),x),C=>G(y,w,C),e.n(1,3,6),e.n(3,4,6),{mod:(C,S,z)=>fe(C,no(15972223,13521179,.49+.36*F(S*I)+.17*M(z),.93+.146*M(z)))});if(e.mid)for(const b of[g,d,h]){const x=b===g?.887:b===d?.603:.416;e.egg("prism",15972233,b,[x*1.19,x,x],null,6,4)}}}}function ec(e){const t=et(e,Qi,"额角、眼、长须与胸足"),o=At(t),a=io(1),r=f=>{const n=xa(e.item).x<-.29?-1:1,l=G(-.546,.321*n,V(f)),s=M(A*f),c=V(f),i=Q(a,[c*9.52,1.15+s*15.45+c*.912,-8.813*c]);o((p,u,m)=>{const g=Q(i,Ze(Pt([p,u,m],(.592*s+.134*c)*n),l));return g[1]=B(g[1],s1(g[0],g[2])),g})};e.step?r(1):qt(e,r)}const W1=(e,t)=>{const o=F(t),a=M(t),r=xt(e),f=ta(e,a,o,!0),n=(.373+.627*V((e+.05)/.28))*(1-.15*V((e-.817)/.177)-.226*V((e-.946)/.065)),l=r*(.758-.046*f+.031*M(3*t+e*4.7)+.028*F(2*t-3*e)+.025*k(e*6,2*o,a*2.7))*n,s=ve(-16*(o-.143*M(5*e))**2)*B(0,a)**4,c=l*a-.043*r*s+.021*l*F(t+e*7),i=l*(.97*o+.046*M(t*2+e*4.1));return[nt*e+(1.61*o-1.48*a+.614*F(3*t+.4))*V((e-.884)/.116)+.51*o*V((.15-e)/.15),c,i]},X1=(e,t,o,a)=>{const r=e/nt,f=D(r),n=V((a-.16*f)/(.853-.013*f)),l=V((n-.175)/.656),s=io(r),c=za(r),i=Ze(Pt([0,t,o],M(A*n)*.316),G(c,.409*F(A*f),l)),p=G(s[0],-39.168+55.19*r,l),u=G(s[1],Ca+.755*xt(r)+.21,l)+M(A*n)*(15.12+8.64*(1-f)),m=G(s[2],25.318-8.127*M(A*f)-2.173*f,l);return[p+i[0],B(s1(p+i[0],m+i[2]),u+i[1]),m+i[2]]};function tc(e,t){const o=e.n(8,19,52),a=e.n(7,14,57),r=t?0:.442,f=t?.442:1;e.patch("isleSweet",16774884,o,a,(n,l)=>{const s=n*I,c=G(r,f,l),i=W1(c,s),p=M(s),u=F(s);return[...i,Oa(c,p,u,ta(c,p,u,!0),!0),1,c*1.64+.06*u,.34+.32*p+.083*u+.082*c]},!0);for(const n of[r,f])e.patch("isleSweet",16773599,o,e.n(2,5,13),(l,s)=>{const c=l*I,i=Ne([n*nt,0,0],W1(n,c),s),p=k(i[2]*.52,i[1]*.56,n*27);return(n===0||n===1)&&(i[0]+=(n?1:-1)*(1-s*s)*(1.075+.39*p)),[...i,Z(16773081,15111789,s**9*.29),.938+.062*p,i[2]*.029,i[1]*.033]},!0)}function Xc(e){e.hi&&Ra(e.root),Gi(e),Zi(e),ec(e);for(let t=0;t<2;t++)if(e.has(t)){const o=et(e,f=>f.part(t,()=>tc(f,t)),"剥净虾肉 "+t),a=At(o),r=f=>a((n,l,s)=>X1(n,l,s,f));e.step===2?qt(e,r):r(e.at(2))}e.root.userData.actionContact=(t,o)=>{if(!t.step)return{tool:"",tip:[0,0,0]};if(t.step===1){const a=1-o;return{tool:"fork",tip:ka(a,[0,xt(a)*.846,.96]),pitch:-1.17,roll:.32*M(A*o)}}return{tool:"chop",tip:X1(.121*nt,1.789,0,o),pitch:-.636,yaw:-.811,roll:-.37*M(A*o)}}}const oc=(e,t,o,a,r)=>[e*a*Je(F(o),r),0,t*a*Je(M(o),r)];function Yc(e,t,o,{foot:a=9797735,body:r=14669251,base:f=15919307,h:n=6.33,depth:l=2.737,shape:s=.593}={}){const c=e.n(14,38,102),i=(m,g,d)=>{const h=oc(t,o,m,g,s);return h[1]=d+.127*ma(g,5)*F(4*m),h},p=[[0,.81,r],[.554,.81,r],[.568,.14,a],[.613,.048,a],[.633,.176,r],[.672,1.288,r],[.874,n*.44,r],[.974,n-.866,r],[1,n-.29,a],[.998,n,a],[.969,n+.119,r],[.931,n-.372,f],[.824,l+.212,f],[.748,l,f],[0,l,f]];if(e.patch("kiln",r,c,p.length-1,(m,g,d,h)=>{const[v,b,x]=p[h],y=m*I;return fe(i(y,v,b),x,.917+.054*M(3*y)+.051*M(7*y+.31*h))},!0),!e.mid)return;e.tube("kiln",a,m=>i(m*I,.981,n+.145),.183,c,6,{loop:!0});const u=W(e.seed+1737);for(let m=0;m<(e.hi?109:18);m++){const g=.862*se(u()),d=I*u(),h=i(d,g,l+.014),v=u(.053,.277);e.egg("kiln",Z(r,a,u(.448,.842)),h,[v,.054,v*.834],null,5,3)}}function Jc(e,t,o,a,r,f=10.52){const n=e.n(14,41,90),l=W(e.seed+834),s=(i,p,u)=>[t+a*p*F(i),u,o+r*p*M(i)],c=[[0,3.011],[.886,3.035],[.934,4.097],[.969,6.322],[1,f+.972],[.996,f+1.887],[.942,f+2.092],[.908,f+1.536],[.877,f],[.847,f-1.535],[.81,5.59],[.722,4.443],[0,4.437]];if(e.patch("kiln",13617080,n,c.length-1,(i,p,u,m)=>{const[g,d]=c[m];return fe(s(i*I,g,d),m===6?9662804:m>6?14866114:14536883,m>7?.736:.951)},!0),e.patch("shoyu",4399117,n,e.n(3,8,20),(i,p)=>{const u=s(i*I,.895*p,f+.383*p**18);return fe(u,Z(3019785,11358734,.953*p**4+.074*M(i*12)*p))},!0),!!e.mid){e.tube("shoyu",6828054,i=>s(i*I,.894,f+.364),.124,n,5,{loop:!0});for(let i=0;i<14;i++){const p=l(.143,.548);e.egg("brine",i%3?10111769:15837766,s(l(0,I),l(.741,.861),f+.096),[p,p*.631,p],null,6,4)}}}function Zc(e,{x:t=-10,z:o=0,w:a=24,d:r=17,h:f=13,y:n=3,dose:l=1,packed:s=()=>100}={}){const c=W(14679+e.seed),i=et(e,m=>{for(let g=0;g<e.n(13,41,116)*l;g++){const d=c(0,I),h=c(3.771,8.129),v=c(-.37,.37),b=c(-.33,.33),x=c(.27,.799),y=c(.28,.818),w=.281+.816*(g/((e.hi?116:e.mid?41:13)*l))**.77,C=c(.433,.864)*(.81+.19*l),S=c(0,.78),z=T=>{const L=d+T*h,$=M(T*A);let P=v+x*F(L)+.097*M(2*L+g),U=b+y*M(L)+.058*F(9*T+g*2);const _=ot(P,U);_>1&&(P/=_,U/=_);const O=n+.847+S+w*f*$**.86*(1-.527*_*_),R=t+P*a,Y=o+U*r;return[R,O,Y]};m.tube("daikon",g%3?16775657:15331036,z,T=>[C*(.81+.16*M(A*T)),.282],e.n(6,13,32),e.n(3,4,6),{cap:!0,mod:(T,L,$)=>fe(T,Z(13290172,16776950,.717+.25*M(L*7+g*1.49)),.647+.33*V((T[1]-3)*.217)+.094*F($))})}},"白萝卜丝"),p=At(i);let u="";return(m=0,g=0)=>{const d=m+":"+g;if(d===u)return;u=d;const h=m*14;p((v,b,x)=>{const y=m*V((b-n)*.135),w=(1.46+.95*M(v*.214)+.664*M(x*.621))*y,C=v+.153*w,S=x+.168*y*F(x*.61),z=s(C,S)+h;return[C,B(2.802+.38*V((H(S)-20.4)/3.44),te(b+w-1.127*V((7-b)*.352),z)),S]})}}export{Oc as $,ot as A,G as B,Rc as C,bt as D,D as E,te as F,Vc as G,Si as H,so as I,Lo as J,O1 as K,ve as L,Je as M,ma as N,xa as O,A as P,Zt as Q,yi as R,bc as S,I as T,se as U,Do as V,ga as W,$i as X,K1 as Y,st as Z,Ii as _,W as a,fc as a0,pc as a1,Uc as a2,Dc as a3,mc as a4,qc as a5,Pc as a6,uc as a7,Ri as a8,Ec as a9,Fi as aA,zc as aB,Cc as aC,Di as aD,Lc as aE,wc as aF,Li as aG,Fc as aH,Sc as aI,kc as aJ,Ai as aK,ni as aL,E1 as aM,Ei as aN,Qi as aO,_c as aP,Nc as aa,Hc as ab,Kc as ac,$o as ad,lc as ae,ao as af,Bc as ag,xc as ah,Ac as ai,Tc as aj,vc as ak,jc as al,ha as am,Yc as an,Jc as ao,Zc as ap,Wa as aq,Ic as ar,$c as as,Wc as at,Xc as au,Gc as av,tt as aw,Mc as ax,cc as ay,yc as az,Z as b,ic as c,F as d,M as e,da as f,Ze as g,Pt as h,Ho as i,no as j,Q as k,dc as l,B as m,Ft as n,V as o,et as p,At as q,nc as r,hc as s,qi as t,Ui as u,fe as v,gc as w,qt as x,Ne as y,H as z};
