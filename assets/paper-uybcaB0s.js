import{bc as S,aY as z,ap as j,ar as G,b4 as N,as as P,cp as R,aj as b,ak as C,al as k,am as L}from"./serviceware-CGdxTenq.js";const{cos:w,sin:y,abs:T,PI:D}=Math,g=2*D,Y=2107483,E=2182574,H=3632082,J=15944233,K=16760613,O=16773844,Q=16776173,X=12020802,Z=11482148;function V(d=742){let t=d>>>0;return(a=0,n=1)=>(t=1664525*t+1013904223>>>0,a+(n-a)*t/4294967296)}function $(d,t=0,a=0,n=0,e=0){const s=new S;return d?.add(s),s.position.set(t,a,n),s.rotation.y=e,s}const I=d=>[(d>>16)/255,(d>>8&255)/255,(d&255)/255];function U(){const t=V(4287),a=new Uint8Array(256*256*4),n=new Float32Array(256*256).map(()=>t());for(let s=0;s<256;s++)for(let i=0;i<256;i++){const r=(s*256+i)*4,o=(c,m)=>n[(s+m&255)*256+(i+c&255)];a[r]=t(1,255),a[r+1]=255*(.43*o(0,0)+.22*o(1,0)+.18*o(-1,0)+.17*o(0,1)),a[r+2]=255*(.28*o(0,0)+.17*o(-1,0)+.15*o(-2,0)+.22*o(1,0)+.18*o(2,0)),a[r+3]=255}const e=new G(a,256,256);return e.wrapS=e.wrapT=N,e.magFilter=P,e.minFilter=R,e.generateMipmaps=!0,e.needsUpdate=!0,e}const W=`
  varying vec3 pigment;
  varying vec3 place;
  varying vec3 space;
  varying vec2 light;
  uniform float rise;
  uniform float fold;
  attribute vec3 pigmentRGB;
  void main(){
    pigment=pigmentRGB;
    light=uv;
    vec3 p=position;
    place=p;
    vec4 w=modelMatrix*vec4(p,1.);
    // A parallel pop-up. The lower cuts are glued to the map, each
    // vertical edge has constant length and lies flat at zero opening.
    float h=max(0.,w.y);
    w.z-=h*fold;
    w.y+=h*(rise-1.);
    space=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`,_=`
 uniform sampler2D tooth;
 uniform float moon;
 varying vec3 pigment;
 varying vec2 light;
 varying vec3 place;
 varying vec3 space;
 void main(){
    vec3 a=cross(dFdx(space),dFdy(space));
    vec3 N=a*inversesqrt(max(dot(a,a),.0000000000001));
    vec3 planes=N*N;
    vec2 grain=place.xy+vec2(.41,-.63)*place.z;
    vec4 fleck=texture2D(tooth,grain*.313);
    vec4 rub=texture2D(tooth,grain*.063+fleck.bg*.003);
    float dye=(fleck.g-.5)*.21+(rub.b-.5)*.18+(rub.r-.5)*.052;
    float sun=dot(N,vec3(-.421,.819,.387));
    vec3 shade=vec3(.764,.774,.937)+sun*vec3(.299,.279,.125);
    float e=light.x;
    float occlude=mix(.745,1.,smoothstep(.0,.27,space.y));
    float clear=smoothstep(.39,.82,moon);
    vec3 source=pigment;
    vec3 lit=source*shade*occlude+vec3(.052,.028,.005)*max(0.,sun);
    vec3 dusk=source*vec3(.413,.463,.739)*(.736+.41*sun)*occlude+vec3(.021,.044,.138);
    vec3 paint=mix(lit,dusk,moon);
    paint+=vec3(.111,.009,-.14)*sun*(4.*moon*(1.-moon));
    paint+=vec3(.042,.068,.121)*(1.-sun)*(.31+.45*moon);
    // Bulbs and the tiny lit windows of the wheelhouse.
    if(e>0.)paint=mix(paint,mix(source,vec3(1.,.771,.345),.51*moon),e);
    if(e<0.)paint=mix(paint,source,-e);
    paint+=dye*(.709+.391*source)*(.97-.217*moon)+light.y;
    gl_FragColor=vec4(paint,1.);
 }
`;function ee(){const d={tooth:{value:U()},moon:{value:0},rise:{value:1},reveal:{value:0},fold:{value:0},clock:{value:0}},t=new z({uniforms:d,vertexShader:W,fragmentShader:_,side:j});return t.name="小碟号 · 硬卡水粉",{uniforms:d,card:t}}class te{constructor(){this.pos=[],this.colors=[],this.level=[],this.index=[],this.tint=0}vertex(t,a,n=0){this.pos.push(...t),this.colors.push(...I(a)),this.level.push(n,this.tint)}tri(t,a,n,e,s=0){const i=this.pos.length/3;this.vertex(a,t,s),this.vertex(n,t,s),this.vertex(e,t,s),this.index.push(i,i+1,i+2)}face(t,a,n,e,s,i=0){const r=this.pos.length/3;this.vertex(a,t,i),this.vertex(n,t,i),this.vertex(e,t,i),this.vertex(s,t,i),this.index.push(r,r+1,r+2,r+2,r+3,r)}box(t,a,n,e,s,i,r,o=0,c=t,m=t){const v=a-s/2,f=a+s/2,l=n-i/2,h=n+i/2,u=e-r/2,p=e+r/2;if(i>0&&(this.face(t,[v,l,p],[v,h,p],[f,h,p],[f,l,p],o),r>0)){this.face(c,[v,l,u],[v,h,u],[f,h,u],[f,l,u],o);for(const x of[v,f])this.face(c,[x,l,u],[x,h,u],[x,h,p],[x,l,p],o)}r>0&&(this.face(m,[v,h,u],[v,h,p],[f,h,p],[f,h,u],o),i>0&&l>.001&&this.face(c,[v,l,u],[v,l,p],[f,l,p],[f,l,u],o))}turn(t,a,n,e,s,i,r=s,o=14,c=0,m=1,v=0){const f=(u,p,x)=>[a+x*w(u),p,e+m*x*y(u)],l=n-i*.5,h=n+i*.5;for(let u=0;u<o;u++){const p=g*u/o+v,x=g*(u+1)/o+v,F=f(p,l,s),A=f(x,l,s),M=f(p,h,r),B=f(x,h,r);i>0&&this.face(t,F,A,B,M,c),s&&i>0&&l>.001&&this.tri(t,F,A,[a,l,e],c),r&&this.tri(t,M,B,[a,h,e],c)}}skin(t,a,n,e,s=0,i=!0){const r=this.pos.length/3,o=a+(i?0:1);for(let c=0;c<=n;c++)for(let m=0;m<o;m++){const[v,f,l,h=t,u=s]=e(m/a,c/n,m,c);if(this.vertex([v,f,l],h,u),c===n||m>=a)continue;const p=r+c*o+m,x=r+c*o+(m+1)%o;this.index.push(p,x,x+o,x+o,p+o,p)}}ball(t,a,n,e,s,i=s,r=s,o=10,c=5,m=0){this.skin(t,o,c,(v,f)=>{const l=D*(f-.5),h=w(l);return[a+s*h*w(g*v),n+i*y(l),e+r*h*y(g*v)]},m)}rod(t,a,n,e=.017,s=6,i=0,r=e){const o=new b(...n).sub(new b(...a)).normalize(),c=new b(0,1,0);T(o.y)>.88&&c.set(1,0,0),c.cross(o).normalize();const m=new b().crossVectors(c,o);this.skin(t,s,1,(v,f)=>{const l=f?r:e,h=w(g*v)*l,u=y(g*v)*l,p=f?n:a;return[p[0]+h*c.x+u*m.x,p[1]+h*c.y+u*m.y,p[2]+h*c.z+u*m.z]},i)}pen(t,a,n=.017,e=5,s=0){for(let i=1;i<a.length;i++)this.rod(t,a[i-1],a[i],n,e,s)}mesh(t,a,n){const e=new C;e.setAttribute("position",new k(this.pos,3)),e.setAttribute("pigmentRGB",new k(this.colors,3)),e.setAttribute("uv",new k(this.level,2)),e.setIndex(this.index),e.computeBoundingSphere();const s=new L(e,a.card);return n&&(s.name=n),t.add(s),s}}function se(d,t=null){const a=new Set;function n(e){!e||a.has(e)||e.userData?.shared||e===t?.card||e===t?.uniforms.tooth.value||(a.add(e),e.dispose?.())}d.traverse(e=>{n(e.geometry);for(const s of Array.isArray(e.material)?e.material:[e.material])!s||s.userData.shared||a.has(s)||(n(s.map),n(s))}),d.removeFromParent()}export{te as C,D as P,Q as a,K as b,w as c,J as d,se as e,O as f,$ as g,E as h,Y as i,Z as j,T as k,H as l,ee as p,V as r,y as s,g as t,X as w};
