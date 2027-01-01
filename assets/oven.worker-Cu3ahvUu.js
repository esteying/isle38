(function(){"use strict";const De="srgb",ur="srgb-linear",fr="linear",Ki="srgb";class fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}}const Q=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function Xt(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Q[r&255]+Q[r>>8&255]+Q[r>>16&255]+Q[r>>24&255]+"-"+Q[e&255]+Q[e>>8&255]+"-"+Q[e>>16&15|64]+Q[e>>24&255]+"-"+Q[t&63|128]+Q[t>>8&255]+"-"+Q[t>>16&255]+Q[t>>24&255]+Q[i&255]+Q[i>>8&255]+Q[i>>16&255]+Q[i>>24&255]).toLowerCase()}function R(r,e,t){return Math.max(e,Math.min(t,r))}function Ho(r,e){return(r%e+e)%e}function Qi(r,e,t){return(1-t)*r+t*e}function Yt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function re(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(R(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(R(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*s+e.x,this.y=o*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,a,h){let c=i[s+0],n=i[s+1],l=i[s+2],u=i[s+3];const f=o[a+0],p=o[a+1],d=o[a+2],m=o[a+3];if(h===0){e[t+0]=c,e[t+1]=n,e[t+2]=l,e[t+3]=u;return}if(h===1){e[t+0]=f,e[t+1]=p,e[t+2]=d,e[t+3]=m;return}if(u!==m||c!==f||n!==p||l!==d){let g=1-h;const y=c*f+n*p+l*d+u*m,x=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){const w=Math.sqrt(b),C=Math.atan2(w,y*x);g=Math.sin(g*C)/w,h=Math.sin(h*C)/w}const v=h*x;if(c=c*g+f*v,n=n*g+p*v,l=l*g+d*v,u=u*g+m*v,g===1-h){const w=1/Math.sqrt(c*c+n*n+l*l+u*u);c*=w,n*=w,l*=w,u*=w}}e[t]=c,e[t+1]=n,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,o,a){const h=i[s],c=i[s+1],n=i[s+2],l=i[s+3],u=o[a],f=o[a+1],p=o[a+2],d=o[a+3];return e[t]=h*d+l*u+c*p-n*f,e[t+1]=c*d+l*f+n*u-h*p,e[t+2]=n*d+l*p+h*f-c*u,e[t+3]=l*d-h*u-c*f-n*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,a=e._order,h=Math.cos,c=Math.sin,n=h(i/2),l=h(s/2),u=h(o/2),f=c(i/2),p=c(s/2),d=c(o/2);switch(a){case"XYZ":this._x=f*l*u+n*p*d,this._y=n*p*u-f*l*d,this._z=n*l*d+f*p*u,this._w=n*l*u-f*p*d;break;case"YXZ":this._x=f*l*u+n*p*d,this._y=n*p*u-f*l*d,this._z=n*l*d-f*p*u,this._w=n*l*u+f*p*d;break;case"ZXY":this._x=f*l*u-n*p*d,this._y=n*p*u+f*l*d,this._z=n*l*d+f*p*u,this._w=n*l*u-f*p*d;break;case"ZYX":this._x=f*l*u-n*p*d,this._y=n*p*u+f*l*d,this._z=n*l*d-f*p*u,this._w=n*l*u+f*p*d;break;case"YZX":this._x=f*l*u+n*p*d,this._y=n*p*u+f*l*d,this._z=n*l*d-f*p*u,this._w=n*l*u-f*p*d;break;case"XZY":this._x=f*l*u-n*p*d,this._y=n*p*u-f*l*d,this._z=n*l*d+f*p*u,this._w=n*l*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],a=t[1],h=t[5],c=t[9],n=t[2],l=t[6],u=t[10],f=i+h+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(o-n)*p,this._z=(a-s)*p}else if(i>h&&i>u){const p=2*Math.sqrt(1+i-h-u);this._w=(l-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(o+n)/p}else if(h>u){const p=2*Math.sqrt(1+h-i-u);this._w=(o-n)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+u-i-h);this._w=(a-s)/p,this._x=(o+n)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,a=e._w,h=t._x,c=t._y,n=t._z,l=t._w;return this._x=i*l+a*h+s*n-o*c,this._y=s*l+a*c+o*h-i*n,this._z=o*l+a*n+i*c-s*h,this._w=a*l-i*h-s*c-o*n,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,a=this._w;let h=a*e._w+i*e._x+s*e._y+o*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const c=1-h*h;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const n=Math.sqrt(c),l=Math.atan2(n,h),u=Math.sin((1-t)*l)/n,f=Math.sin(t*l)/n;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pr.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,a=e.y,h=e.z,c=e.w,n=2*(a*s-h*i),l=2*(h*t-o*s),u=2*(o*i-a*t);return this.x=t+c*n+a*u-h*l,this.y=i+c*l+h*n-o*u,this.z=s+c*u+o*l-a*n,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(R(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,a=t.x,h=t.y,c=t.z;return this.x=s*c-o*h,this.y=o*a-i*c,this.z=i*h-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return es.copy(this).projectOnVector(e),this.sub(es)}reflect(e){return this.sub(es.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(R(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const es=new k,pr=new Jt;class at{constructor(e,t,i,s,o,a,h,c,n){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,h,c,n)}set(e,t,i,s,o,a,h,c,n){const l=this.elements;return l[0]=e,l[1]=s,l[2]=h,l[3]=t,l[4]=o,l[5]=c,l[6]=i,l[7]=a,l[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],h=i[3],c=i[6],n=i[1],l=i[4],u=i[7],f=i[2],p=i[5],d=i[8],m=s[0],g=s[3],y=s[6],x=s[1],b=s[4],v=s[7],w=s[2],C=s[5],z=s[8];return o[0]=a*m+h*x+c*w,o[3]=a*g+h*b+c*C,o[6]=a*y+h*v+c*z,o[1]=n*m+l*x+u*w,o[4]=n*g+l*b+u*C,o[7]=n*y+l*v+u*z,o[2]=f*m+p*x+d*w,o[5]=f*g+p*b+d*C,o[8]=f*y+p*v+d*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],h=e[5],c=e[6],n=e[7],l=e[8];return t*a*l-t*h*n-i*o*l+i*h*c+s*o*n-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],h=e[5],c=e[6],n=e[7],l=e[8],u=l*a-h*n,f=h*c-l*o,p=n*o-a*c,d=t*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/d;return e[0]=u*m,e[1]=(s*n-l*i)*m,e[2]=(h*i-s*a)*m,e[3]=f*m,e[4]=(l*t-s*c)*m,e[5]=(s*o-h*t)*m,e[6]=p*m,e[7]=(i*c-n*t)*m,e[8]=(a*t-i*o)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,a,h){const c=Math.cos(o),n=Math.sin(o);return this.set(i*c,i*n,-i*(c*a+n*h)+a+e,-s*n,s*c,-s*(-n*a+c*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(ts.makeScale(e,t)),this}rotate(e){return this.premultiply(ts.makeRotation(-e)),this}translate(e,t){return this.premultiply(ts.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ts=new at;function Xo(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}const mr={};function gr(r){r in mr||(mr[r]=!0,console.warn(r))}const yr=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xr=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yo(){const r={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ki&&(s.r=Je(s.r),s.g=Je(s.g),s.b=Je(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ki&&(s.r=kt(s.r),s.g=kt(s.g),s.b=kt(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ur]:{primaries:e,whitePoint:i,transfer:fr,toXYZ:yr,fromXYZ:xr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:e,whitePoint:i,transfer:Ki,toXYZ:yr,fromXYZ:xr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),r}const Pe=Yo();function Je(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function kt(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ft;class Jo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ft===void 0&&(Ft=dr("canvas")),Ft.width=e.width,Ft.height=e.height;const s=Ft.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ft}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Je(o[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Je(t[i]/255)*255):t[i]=Je(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zo=0;class Ko{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zo++}),this.uuid=Xt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,h=s.length;a<h;a++)s[a].isDataTexture?o.push(is(s[a].image)):o.push(is(s[a]))}else o=is(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function is(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qo=0;const ss=new k;class nt extends fi{constructor(e=nt.DEFAULT_IMAGE,t=nt.DEFAULT_MAPPING,i=1001,s=1001,o=1006,a=1008,h=1023,c=1009,n=nt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qo++}),this.uuid=Xt(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=n,this.format=h,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nt.DEFAULT_IMAGE=null,nt.DEFAULT_MAPPING=300,nt.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,t=0,i=0,s=1){Zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const c=e.elements,n=c[0],l=c[4],u=c[8],f=c[1],p=c[5],d=c[9],m=c[2],g=c[6],y=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+g)<.1&&Math.abs(n+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(n+1)/2,v=(p+1)/2,w=(y+1)/2,C=(l+f)/4,z=(u+m)/4,S=(d+g)/4;return b>v&&b>w?b<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(b),s=C/i,o=z/i):v>w?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=C/s,o=S/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=z/o,s=S/o),this.set(i,s,o,t),this}let x=Math.sqrt((g-d)*(g-d)+(u-m)*(u-m)+(f-l)*(f-l));return Math.abs(x)<.001&&(x=1),this.x=(g-d)/x,this.y=(u-m)/x,this.z=(f-l)/x,this.w=Math.acos((n+p+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(R(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kt{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ie.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ie.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ie.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,h=o.count;a<h;a++)e.isMesh===!0?e.getVertexPosition(a,Ie):Ie.fromBufferAttribute(o,a),Ie.applyMatrix4(e.matrixWorld),this.expandByPoint(Ie);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pi.copy(i.boundingBox)),pi.applyMatrix4(e.matrixWorld),this.union(pi)}const s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ie),Ie.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qt),di.subVectors(this.max,Qt),Tt.subVectors(e.a,Qt),At.subVectors(e.b,Qt),Lt.subVectors(e.c,Qt),lt.subVectors(At,Tt),ct.subVectors(Lt,At),bt.subVectors(Tt,Lt);let t=[0,-lt.z,lt.y,0,-ct.z,ct.y,0,-bt.z,bt.y,lt.z,0,-lt.x,ct.z,0,-ct.x,bt.z,0,-bt.x,-lt.y,lt.x,0,-ct.y,ct.x,0,-bt.y,bt.x,0];return!rs(t,Tt,At,Lt,di)||(t=[1,0,0,0,1,0,0,0,1],!rs(t,Tt,At,Lt,di))?!1:(mi.crossVectors(lt,ct),t=[mi.x,mi.y,mi.z],rs(t,Tt,At,Lt,di))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ie).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ie).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ze),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ze=[new k,new k,new k,new k,new k,new k,new k,new k],Ie=new k,pi=new Kt,Tt=new k,At=new k,Lt=new k,lt=new k,ct=new k,bt=new k,Qt=new k,di=new k,mi=new k,vt=new k;function rs(r,e,t,i,s){for(let o=0,a=r.length-3;o<=a;o+=3){vt.fromArray(r,o);const h=s.x*Math.abs(vt.x)+s.y*Math.abs(vt.y)+s.z*Math.abs(vt.z),c=e.dot(vt),n=t.dot(vt),l=i.dot(vt);if(Math.max(-Math.max(c,n,l),Math.min(c,n,l))>h)return!1}return!0}const ea=new Kt,ei=new k,os=new k;class br{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ea.setFromPoints(e).getCenter(i);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ei.subVectors(e,this.center);const t=ei.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ei,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ei.copy(e.center).add(os)),this.expandByPoint(ei.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ke=new k,as=new k,gi=new k,ht=new k,ns=new k,yi=new k,ls=new k;class ta{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ke)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ke.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ke.copy(this.origin).addScaledVector(this.direction,t),Ke.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){as.copy(e).add(t).multiplyScalar(.5),gi.copy(t).sub(e).normalize(),ht.copy(this.origin).sub(as);const o=e.distanceTo(t)*.5,a=-this.direction.dot(gi),h=ht.dot(this.direction),c=-ht.dot(gi),n=ht.lengthSq(),l=Math.abs(1-a*a);let u,f,p,d;if(l>0)if(u=a*c-h,f=a*h-c,d=o*l,u>=0)if(f>=-d)if(f<=d){const m=1/l;u*=m,f*=m,p=u*(u+a*f+2*h)+f*(a*u+f+2*c)+n}else f=o,u=Math.max(0,-(a*f+h)),p=-u*u+f*(f+2*c)+n;else f=-o,u=Math.max(0,-(a*f+h)),p=-u*u+f*(f+2*c)+n;else f<=-d?(u=Math.max(0,-(-a*o+h)),f=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+f*(f+2*c)+n):f<=d?(u=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+n):(u=Math.max(0,-(a*o+h)),f=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+f*(f+2*c)+n);else f=a>0?-o:o,u=Math.max(0,-(a*f+h)),p=-u*u+f*(f+2*c)+n;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(as).addScaledVector(gi,f),p}intersectSphere(e,t){Ke.subVectors(e.center,this.origin);const i=Ke.dot(this.direction),s=Ke.dot(Ke)-i*i,o=e.radius*e.radius;if(s>o)return null;const a=Math.sqrt(o-s),h=i-a,c=i+a;return c<0?null:h<0?this.at(c,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,a,h,c;const n=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return n>=0?(i=(e.min.x-f.x)*n,s=(e.max.x-f.x)*n):(i=(e.max.x-f.x)*n,s=(e.min.x-f.x)*n),l>=0?(o=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(o=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(h=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(h=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||h>s)||((h>i||i!==i)&&(i=h),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ke)!==null}intersectTriangle(e,t,i,s,o){ns.subVectors(t,e),yi.subVectors(i,e),ls.crossVectors(ns,yi);let a=this.direction.dot(ls),h;if(a>0){if(s)return null;h=1}else if(a<0)h=-1,a=-a;else return null;ht.subVectors(this.origin,e);const c=h*this.direction.dot(yi.crossVectors(ht,yi));if(c<0)return null;const n=h*this.direction.dot(ns.cross(ht));if(n<0||c+n>a)return null;const l=-h*ht.dot(ls);return l<0?null:this.at(l/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(e,t,i,s,o,a,h,c,n,l,u,f,p,d,m,g){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,h,c,n,l,u,f,p,d,m,g)}set(e,t,i,s,o,a,h,c,n,l,u,f,p,d,m,g){const y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=o,y[5]=a,y[9]=h,y[13]=c,y[2]=n,y[6]=l,y[10]=u,y[14]=f,y[3]=p,y[7]=d,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Bt.setFromMatrixColumn(e,0).length(),o=1/Bt.setFromMatrixColumn(e,1).length(),a=1/Bt.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,a=Math.cos(i),h=Math.sin(i),c=Math.cos(s),n=Math.sin(s),l=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const f=a*l,p=a*u,d=h*l,m=h*u;t[0]=c*l,t[4]=-c*u,t[8]=n,t[1]=p+d*n,t[5]=f-m*n,t[9]=-h*c,t[2]=m-f*n,t[6]=d+p*n,t[10]=a*c}else if(e.order==="YXZ"){const f=c*l,p=c*u,d=n*l,m=n*u;t[0]=f+m*h,t[4]=d*h-p,t[8]=a*n,t[1]=a*u,t[5]=a*l,t[9]=-h,t[2]=p*h-d,t[6]=m+f*h,t[10]=a*c}else if(e.order==="ZXY"){const f=c*l,p=c*u,d=n*l,m=n*u;t[0]=f-m*h,t[4]=-a*u,t[8]=d+p*h,t[1]=p+d*h,t[5]=a*l,t[9]=m-f*h,t[2]=-a*n,t[6]=h,t[10]=a*c}else if(e.order==="ZYX"){const f=a*l,p=a*u,d=h*l,m=h*u;t[0]=c*l,t[4]=d*n-p,t[8]=f*n+m,t[1]=c*u,t[5]=m*n+f,t[9]=p*n-d,t[2]=-n,t[6]=h*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*n,d=h*c,m=h*n;t[0]=c*l,t[4]=m-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*l,t[9]=-h*l,t[2]=-n*l,t[6]=p*u+d,t[10]=f-m*u}else if(e.order==="XZY"){const f=a*c,p=a*n,d=h*c,m=h*n;t[0]=c*l,t[4]=-u,t[8]=n*l,t[1]=f*u+m,t[5]=a*l,t[9]=p*u-d,t[2]=d*u-p,t[6]=h*l,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ia,e,sa)}lookAt(e,t,i){const s=this.elements;return oe.subVectors(e,t),oe.lengthSq()===0&&(oe.z=1),oe.normalize(),ut.crossVectors(i,oe),ut.lengthSq()===0&&(Math.abs(i.z)===1?oe.x+=1e-4:oe.z+=1e-4,oe.normalize(),ut.crossVectors(i,oe)),ut.normalize(),xi.crossVectors(oe,ut),s[0]=ut.x,s[4]=xi.x,s[8]=oe.x,s[1]=ut.y,s[5]=xi.y,s[9]=oe.y,s[2]=ut.z,s[6]=xi.z,s[10]=oe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],h=i[4],c=i[8],n=i[12],l=i[1],u=i[5],f=i[9],p=i[13],d=i[2],m=i[6],g=i[10],y=i[14],x=i[3],b=i[7],v=i[11],w=i[15],C=s[0],z=s[4],S=s[8],_=s[12],T=s[1],A=s[5],P=s[9],B=s[13],I=s[2],O=s[6],$=s[10],j=s[14],J=s[3],se=s[7],Z=s[11],Ye=s[15];return o[0]=a*C+h*T+c*I+n*J,o[4]=a*z+h*A+c*O+n*se,o[8]=a*S+h*P+c*$+n*Z,o[12]=a*_+h*B+c*j+n*Ye,o[1]=l*C+u*T+f*I+p*J,o[5]=l*z+u*A+f*O+p*se,o[9]=l*S+u*P+f*$+p*Z,o[13]=l*_+u*B+f*j+p*Ye,o[2]=d*C+m*T+g*I+y*J,o[6]=d*z+m*A+g*O+y*se,o[10]=d*S+m*P+g*$+y*Z,o[14]=d*_+m*B+g*j+y*Ye,o[3]=x*C+b*T+v*I+w*J,o[7]=x*z+b*A+v*O+w*se,o[11]=x*S+b*P+v*$+w*Z,o[15]=x*_+b*B+v*j+w*Ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],a=e[1],h=e[5],c=e[9],n=e[13],l=e[2],u=e[6],f=e[10],p=e[14],d=e[3],m=e[7],g=e[11],y=e[15];return d*(+o*c*u-s*n*u-o*h*f+i*n*f+s*h*p-i*c*p)+m*(+t*c*p-t*n*f+o*a*f-s*a*p+s*n*l-o*c*l)+g*(+t*n*u-t*h*p-o*a*u+i*a*p+o*h*l-i*n*l)+y*(-s*h*l-t*c*u+t*h*f+s*a*u-i*a*f+i*c*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],h=e[5],c=e[6],n=e[7],l=e[8],u=e[9],f=e[10],p=e[11],d=e[12],m=e[13],g=e[14],y=e[15],x=u*g*n-m*f*n+m*c*p-h*g*p-u*c*y+h*f*y,b=d*f*n-l*g*n-d*c*p+a*g*p+l*c*y-a*f*y,v=l*m*n-d*u*n+d*h*p-a*m*p-l*h*y+a*u*y,w=d*u*c-l*m*c-d*h*f+a*m*f+l*h*g-a*u*g,C=t*x+i*b+s*v+o*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/C;return e[0]=x*z,e[1]=(m*f*o-u*g*o-m*s*p+i*g*p+u*s*y-i*f*y)*z,e[2]=(h*g*o-m*c*o+m*s*n-i*g*n-h*s*y+i*c*y)*z,e[3]=(u*c*o-h*f*o-u*s*n+i*f*n+h*s*p-i*c*p)*z,e[4]=b*z,e[5]=(l*g*o-d*f*o+d*s*p-t*g*p-l*s*y+t*f*y)*z,e[6]=(d*c*o-a*g*o-d*s*n+t*g*n+a*s*y-t*c*y)*z,e[7]=(a*f*o-l*c*o+l*s*n-t*f*n-a*s*p+t*c*p)*z,e[8]=v*z,e[9]=(d*u*o-l*m*o-d*i*p+t*m*p+l*i*y-t*u*y)*z,e[10]=(a*m*o-d*h*o+d*i*n-t*m*n-a*i*y+t*h*y)*z,e[11]=(l*h*o-a*u*o-l*i*n+t*u*n+a*i*p-t*h*p)*z,e[12]=w*z,e[13]=(l*m*s-d*u*s+d*i*f-t*m*f-l*i*g+t*u*g)*z,e[14]=(d*h*s-a*m*s-d*i*c+t*m*c+a*i*g-t*h*g)*z,e[15]=(a*u*s-l*h*s+l*i*c-t*u*c-a*i*f+t*h*f)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,a=e.x,h=e.y,c=e.z,n=o*a,l=o*h;return this.set(n*a+i,n*h-s*c,n*c+s*h,0,n*h+s*c,l*h+i,l*c-s*a,0,n*c-s*h,l*c+s*a,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,a){return this.set(1,i,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,a=t._y,h=t._z,c=t._w,n=o+o,l=a+a,u=h+h,f=o*n,p=o*l,d=o*u,m=a*l,g=a*u,y=h*u,x=c*n,b=c*l,v=c*u,w=i.x,C=i.y,z=i.z;return s[0]=(1-(m+y))*w,s[1]=(p+v)*w,s[2]=(d-b)*w,s[3]=0,s[4]=(p-v)*C,s[5]=(1-(f+y))*C,s[6]=(g+x)*C,s[7]=0,s[8]=(d+b)*z,s[9]=(g-x)*z,s[10]=(1-(f+m))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=Bt.set(s[0],s[1],s[2]).length();const a=Bt.set(s[4],s[5],s[6]).length(),h=Bt.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],qe.copy(this);const n=1/o,l=1/a,u=1/h;return qe.elements[0]*=n,qe.elements[1]*=n,qe.elements[2]*=n,qe.elements[4]*=l,qe.elements[5]*=l,qe.elements[6]*=l,qe.elements[8]*=u,qe.elements[9]*=u,qe.elements[10]*=u,t.setFromRotationMatrix(qe),i.x=o,i.y=a,i.z=h,this}makePerspective(e,t,i,s,o,a,h=2e3,c=!1){const n=this.elements,l=2*o/(t-e),u=2*o/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let d,m;if(c)d=o/(a-o),m=a*o/(a-o);else if(h===2e3)d=-(a+o)/(a-o),m=-2*a*o/(a-o);else if(h===2001)d=-a/(a-o),m=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return n[0]=l,n[4]=0,n[8]=f,n[12]=0,n[1]=0,n[5]=u,n[9]=p,n[13]=0,n[2]=0,n[6]=0,n[10]=d,n[14]=m,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(e,t,i,s,o,a,h=2e3,c=!1){const n=this.elements,l=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let d,m;if(c)d=1/(a-o),m=a/(a-o);else if(h===2e3)d=-2/(a-o),m=-(a+o)/(a-o);else if(h===2001)d=-1/(a-o),m=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return n[0]=l,n[4]=0,n[8]=0,n[12]=f,n[1]=0,n[5]=u,n[9]=0,n[13]=p,n[2]=0,n[6]=0,n[10]=d,n[14]=m,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bt=new k,qe=new Re,ia=new k(0,0,0),sa=new k(1,1,1),ut=new k,xi=new k,oe=new k,vr=new Re,wr=new Jt;class Dt{constructor(e=0,t=0,i=0,s=Dt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],a=s[4],h=s[8],c=s[1],n=s[5],l=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(R(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,n),this._z=0);break;case"YXZ":this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(h,p),this._z=Math.atan2(c,n)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(R(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,n)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,n));break;case"YZX":this._z=Math.asin(R(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,n),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(h,p));break;case"XZY":this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,n),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dt.DEFAULT_ORDER="XYZ";class ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oa=0;const Mr=new k,Pt=new Jt,Qe=new Re,bi=new k,ti=new k,aa=new k,na=new Jt,Cr=new k(1,0,0),zr=new k(0,1,0),Sr=new k(0,0,1),_r={type:"added"},la={type:"removed"},It={type:"childadded",child:null},cs={type:"childremoved",child:null};class Ne extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=Xt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const e=new k,t=new Dt,i=new Jt,s=new k(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new at}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pt.setFromAxisAngle(e,t),this.quaternion.multiply(Pt),this}rotateOnWorldAxis(e,t){return Pt.setFromAxisAngle(e,t),this.quaternion.premultiply(Pt),this}rotateX(e){return this.rotateOnAxis(Cr,e)}rotateY(e){return this.rotateOnAxis(zr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return Mr.copy(e).applyQuaternion(this.quaternion),this.position.add(Mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cr,e)}translateY(e){return this.translateOnAxis(zr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bi.copy(e):bi.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(ti,bi,this.up):Qe.lookAt(bi,ti,this.up),this.quaternion.setFromRotationMatrix(Qe),s&&(Qe.extractRotation(s.matrixWorld),Pt.setFromRotationMatrix(Qe),this.quaternion.premultiply(Pt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_r),It.child=e,this.dispatchEvent(It),It.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(la),cs.child=e,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qe.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qe),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_r),It.child=e,this.dispatchEvent(It),It.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,aa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,na,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,c){return h[c.uuid]===void 0&&(h[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const c=h.shapes;if(Array.isArray(c))for(let n=0,l=c.length;n<l;n++){const u=c[n];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let c=0,n=this.material.length;c<n;c++)h.push(o(e.materials,this.material[c]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){const c=this.animations[h];s.animations.push(o(e.animations,c))}}if(t){const h=a(e.geometries),c=a(e.materials),n=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);h.length>0&&(i.geometries=h),c.length>0&&(i.materials=c),n.length>0&&(i.textures=n),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(h){const c=[];for(const n in h){const l=h[n];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new k(0,1,0),Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ue=new k,et=new k,hs=new k,tt=new k,Rt=new k,qt=new k,kr=new k,us=new k,fs=new k,ps=new k,ds=new Zt,ms=new Zt,gs=new Zt;class Ee{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ue.subVectors(e,t),s.cross(Ue);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Ue.subVectors(s,t),et.subVectors(i,t),hs.subVectors(e,t);const a=Ue.dot(Ue),h=Ue.dot(et),c=Ue.dot(hs),n=et.dot(et),l=et.dot(hs),u=a*n-h*h;if(u===0)return o.set(0,0,0),null;const f=1/u,p=(n*c-h*l)*f,d=(a*l-h*c)*f;return o.set(1-p-d,d,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,tt)===null?!1:tt.x>=0&&tt.y>=0&&tt.x+tt.y<=1}static getInterpolation(e,t,i,s,o,a,h,c){return this.getBarycoord(e,t,i,s,tt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,tt.x),c.addScaledVector(a,tt.y),c.addScaledVector(h,tt.z),c)}static getInterpolatedAttribute(e,t,i,s,o,a){return ds.setScalar(0),ms.setScalar(0),gs.setScalar(0),ds.fromBufferAttribute(e,t),ms.fromBufferAttribute(e,i),gs.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ds,o.x),a.addScaledVector(ms,o.y),a.addScaledVector(gs,o.z),a}static isFrontFacing(e,t,i,s){return Ue.subVectors(i,t),et.subVectors(e,t),Ue.cross(et).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ue.subVectors(this.c,this.b),et.subVectors(this.a,this.b),Ue.cross(et).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ee.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ee.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return Ee.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return Ee.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ee.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let a,h;Rt.subVectors(s,i),qt.subVectors(o,i),us.subVectors(e,i);const c=Rt.dot(us),n=qt.dot(us);if(c<=0&&n<=0)return t.copy(i);fs.subVectors(e,s);const l=Rt.dot(fs),u=qt.dot(fs);if(l>=0&&u<=l)return t.copy(s);const f=c*u-l*n;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(i).addScaledVector(Rt,a);ps.subVectors(e,o);const p=Rt.dot(ps),d=qt.dot(ps);if(d>=0&&p<=d)return t.copy(o);const m=p*n-c*d;if(m<=0&&n>=0&&d<=0)return h=n/(n-d),t.copy(i).addScaledVector(qt,h);const g=l*d-p*u;if(g<=0&&u-l>=0&&p-d>=0)return kr.subVectors(o,s),h=(u-l)/(u-l+(p-d)),t.copy(s).addScaledVector(kr,h);const y=1/(g+m+f);return a=m*y,h=f*y,t.copy(i).addScaledVector(Rt,a).addScaledVector(qt,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ft={h:0,s:0,l:0},vi={h:0,s:0,l:0};function ys(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class wt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=De){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Pe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Pe.workingColorSpace){if(e=Ho(e,1),t=R(t,0,1),i=R(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=ys(a,o,e+1/3),this.g=ys(a,o,e),this.b=ys(a,o,e-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(e,t=De){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=s[1],h=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=De){const i=Fr[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Je(e.r),this.g=Je(e.g),this.b=Je(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=De){return Pe.workingToColorSpace(ee.copy(this),e),Math.round(R(ee.r*255,0,255))*65536+Math.round(R(ee.g*255,0,255))*256+Math.round(R(ee.b*255,0,255))}getHexString(e=De){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pe.workingColorSpace){Pe.workingToColorSpace(ee.copy(this),t);const i=ee.r,s=ee.g,o=ee.b,a=Math.max(i,s,o),h=Math.min(i,s,o);let c,n;const l=(h+a)/2;if(h===a)c=0,n=0;else{const u=a-h;switch(n=l<=.5?u/(a+h):u/(2-a-h),a){case i:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-i)/u+2;break;case o:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=n,e.l=l,e}getRGB(e,t=Pe.workingColorSpace){return Pe.workingToColorSpace(ee.copy(this),t),e.r=ee.r,e.g=ee.g,e.b=ee.b,e}getStyle(e=De){Pe.workingToColorSpace(ee.copy(this),e);const t=ee.r,i=ee.g,s=ee.b;return e!==De?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ft),this.setHSL(ft.h+e,ft.s+t,ft.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ft),e.getHSL(vi);const i=Qi(ft.h,vi.h,t),s=Qi(ft.s,vi.s,t),o=Qi(ft.l,vi.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ee=new wt;wt.NAMES=Fr;let ca=0;class Tr extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=Xt(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const h in o){const c=o[h];delete c.metadata,a.push(c)}return a}if(t){const o=s(e.textures),a=s(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ar extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const G=new k,wi=new he;let ha=0;class pt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ha++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXY(t,wi.x,wi.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)G.fromBufferAttribute(this,t),G.applyMatrix3(e),this.setXYZ(t,G.x,G.y,G.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)G.fromBufferAttribute(this,t),G.applyMatrix4(e),this.setXYZ(t,G.x,G.y,G.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)G.fromBufferAttribute(this,t),G.applyNormalMatrix(e),this.setXYZ(t,G.x,G.y,G.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)G.fromBufferAttribute(this,t),G.transformDirection(e),this.setXYZ(t,G.x,G.y,G.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=re(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yt(t,this.array)),t}setX(e,t){return this.normalized&&(t=re(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yt(t,this.array)),t}setY(e,t){return this.normalized&&(t=re(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=re(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yt(t,this.array)),t}setW(e,t){return this.normalized&&(t=re(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=re(t,this.array),i=re(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=re(t,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=re(t,this.array),i=re(i,this.array),s=re(s,this.array),o=re(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class ua extends pt{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class fa extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class pa extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ue extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let da=0;const fe=new Re,xs=new Ne,Ut=new k,ae=new Kt,ii=new Kt,X=new k;class Mi extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=Xt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xo(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new at().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fe.makeRotationFromQuaternion(e),this.applyMatrix4(fe),this}rotateX(e){return fe.makeRotationX(e),this.applyMatrix4(fe),this}rotateY(e){return fe.makeRotationY(e),this.applyMatrix4(fe),this}rotateZ(e){return fe.makeRotationZ(e),this.applyMatrix4(fe),this}translate(e,t,i){return fe.makeTranslation(e,t,i),this.applyMatrix4(fe),this}scale(e,t,i){return fe.makeScale(e,t,i),this.applyMatrix4(fe),this}lookAt(e){return xs.lookAt(e),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ut).negate(),this.translate(Ut.x,Ut.y,Ut.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];ae.setFromBufferAttribute(o),this.morphTargetsRelative?(X.addVectors(this.boundingBox.min,ae.min),this.boundingBox.expandByPoint(X),X.addVectors(this.boundingBox.max,ae.max),this.boundingBox.expandByPoint(X)):(this.boundingBox.expandByPoint(ae.min),this.boundingBox.expandByPoint(ae.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(ae.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const h=t[o];ii.setFromBufferAttribute(h),this.morphTargetsRelative?(X.addVectors(ae.min,ii.min),ae.expandByPoint(X),X.addVectors(ae.max,ii.max),ae.expandByPoint(X)):(ae.expandByPoint(ii.min),ae.expandByPoint(ii.max))}ae.getCenter(i);let s=0;for(let o=0,a=e.count;o<a;o++)X.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(X));if(t)for(let o=0,a=t.length;o<a;o++){const h=t[o],c=this.morphTargetsRelative;for(let n=0,l=h.count;n<l;n++)X.fromBufferAttribute(h,n),c&&(Ut.fromBufferAttribute(e,n),X.add(Ut)),s=Math.max(s,i.distanceToSquared(X))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),h=[],c=[];for(let S=0;S<i.count;S++)h[S]=new k,c[S]=new k;const n=new k,l=new k,u=new k,f=new he,p=new he,d=new he,m=new k,g=new k;function y(S,_,T){n.fromBufferAttribute(i,S),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,T),f.fromBufferAttribute(o,S),p.fromBufferAttribute(o,_),d.fromBufferAttribute(o,T),l.sub(n),u.sub(n),p.sub(f),d.sub(f);const A=1/(p.x*d.y-d.x*p.y);isFinite(A)&&(m.copy(l).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-d.x).multiplyScalar(A),h[S].add(m),h[_].add(m),h[T].add(m),c[S].add(g),c[_].add(g),c[T].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,_=x.length;S<_;++S){const T=x[S],A=T.start,P=T.count;for(let B=A,I=A+P;B<I;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new k,v=new k,w=new k,C=new k;function z(S){w.fromBufferAttribute(s,S),C.copy(w);const _=h[S];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),v.crossVectors(C,_);const A=v.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,A)}for(let S=0,_=x.length;S<_;++S){const T=x[S],A=T.start,P=T.count;for(let B=A,I=A+P;B<I;B+=3)z(e.getX(B+0)),z(e.getX(B+1)),z(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new k,o=new k,a=new k,h=new k,c=new k,n=new k,l=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){const d=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,d),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),l.subVectors(a,o),u.subVectors(s,o),l.cross(u),h.fromBufferAttribute(i,d),c.fromBufferAttribute(i,m),n.fromBufferAttribute(i,g),h.add(l),c.add(l),n.add(l),i.setXYZ(d,h.x,h.y,h.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,n.x,n.y,n.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,o),u.subVectors(s,o),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)X.fromBufferAttribute(e,t),X.normalize(),e.setXYZ(t,X.x,X.y,X.z)}toNonIndexed(){function e(h,c){const n=h.array,l=h.itemSize,u=h.normalized,f=new n.constructor(c.length*l);let p=0,d=0;for(let m=0,g=c.length;m<g;m++){h.isInterleavedBufferAttribute?p=c[m]*h.data.stride+h.offset:p=c[m]*l;for(let y=0;y<l;y++)f[d++]=n[p++]}return new pt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mi,i=this.index.array,s=this.attributes;for(const h in s){const c=s[h],n=e(c,i);t.setAttribute(h,n)}const o=this.morphAttributes;for(const h in o){const c=[],n=o[h];for(let l=0,u=n.length;l<u;l++){const f=n[l],p=e(f,i);c.push(p)}t.morphAttributes[h]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let h=0,c=a.length;h<c;h++){const n=a[h];t.addGroup(n.start,n.count,n.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const n in c)c[n]!==void 0&&(e[n]=c[n]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const n=i[c];e.data.attributes[c]=n.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const n=this.morphAttributes[c],l=[];for(let u=0,f=n.length;u<f;u++){const p=n[u];l.push(p.toJSON(e.data))}l.length>0&&(s[c]=l,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const n in s){const l=s[n];this.setAttribute(n,l.clone(t))}const o=e.morphAttributes;for(const n in o){const l=[],u=o[n];for(let f=0,p=u.length;f<p;f++)l.push(u[f].clone(t));this.morphAttributes[n]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let n=0,l=a.length;n<l;n++){const u=a[n];this.addGroup(u.start,u.count,u.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lr=new Re,Mt=new ta,Ci=new br,Br=new k,zi=new k,Si=new k,_i=new k,bs=new k,ki=new k,Dr=new k,Fi=new k;class ma extends Ne{constructor(e=new Mi,t=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const h=this.morphTargetInfluences;if(o&&h){ki.set(0,0,0);for(let c=0,n=o.length;c<n;c++){const l=h[c],u=o[c];l!==0&&(bs.fromBufferAttribute(u,e),a?ki.addScaledVector(bs,l):ki.addScaledVector(bs.sub(t),l))}t.add(ki)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ci.copy(i.boundingSphere),Ci.applyMatrix4(o),Mt.copy(e.ray).recast(e.near),!(Ci.containsPoint(Mt.origin)===!1&&(Mt.intersectSphere(Ci,Br)===null||Mt.origin.distanceToSquared(Br)>(e.far-e.near)**2))&&(Lr.copy(o).invert(),Mt.copy(e.ray).applyMatrix4(Lr),!(i.boundingBox!==null&&Mt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mt)))}_computeIntersections(e,t,i){let s;const o=this.geometry,a=this.material,h=o.index,c=o.attributes.position,n=o.attributes.uv,l=o.attributes.uv1,u=o.attributes.normal,f=o.groups,p=o.drawRange;if(h!==null)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){const g=f[d],y=a[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,w=b;v<w;v+=3){const C=h.getX(v),z=h.getX(v+1),S=h.getX(v+2);s=Ti(this,y,e,i,n,l,u,C,z,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const d=Math.max(0,p.start),m=Math.min(h.count,p.start+p.count);for(let g=d,y=m;g<y;g+=3){const x=h.getX(g),b=h.getX(g+1),v=h.getX(g+2);s=Ti(this,a,e,i,n,l,u,x,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){const g=f[d],y=a[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,w=b;v<w;v+=3){const C=v,z=v+1,S=v+2;s=Ti(this,y,e,i,n,l,u,C,z,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const d=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=d,y=m;g<y;g+=3){const x=g,b=g+1,v=g+2;s=Ti(this,a,e,i,n,l,u,x,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function ga(r,e,t,i,s,o,a,h){let c;if(e.side===1?c=i.intersectTriangle(a,o,s,!0,h):c=i.intersectTriangle(s,o,a,e.side===0,h),c===null)return null;Fi.copy(h),Fi.applyMatrix4(r.matrixWorld);const n=t.ray.origin.distanceTo(Fi);return n<t.near||n>t.far?null:{distance:n,point:Fi.clone(),object:r}}function Ti(r,e,t,i,s,o,a,h,c,n){r.getVertexPosition(h,zi),r.getVertexPosition(c,Si),r.getVertexPosition(n,_i);const l=ga(r,e,t,i,zi,Si,_i,Dr);if(l){const u=new k;Ee.getBarycoord(Dr,zi,Si,_i,u),s&&(l.uv=Ee.getInterpolatedAttribute(s,h,c,n,u,new he)),o&&(l.uv1=Ee.getInterpolatedAttribute(o,h,c,n,u,new he)),a&&(l.normal=Ee.getInterpolatedAttribute(a,h,c,n,u,new k),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:h,b:c,c:n,normal:new k,materialIndex:0};Ee.getNormal(zi,Si,_i,f.normal),l.face=f,l.barycoord=u}return l}class Pr extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}class q extends nt{constructor(e=null,t=1,i=1,s,o,a,h,c,n=1003,l=1003,u,f){super(null,a,h,c,n,l,s,o,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");let ne;const te=512;function xa(){let r=623125;const e=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=new Uint8Array(te*te*4);function i(n){const l=Float32Array.from({length:n*n},e);return(u,f)=>{const p=u*n/te,d=f*n/te,m=Math.floor(p),g=Math.floor(d),y=g*n,x=(g+1)%n*n,b=(m+1)%n,v=(p-m)*(p-m)*(3-2*(p-m)),w=(d-g)*(d-g)*(3-2*(d-g));return(l[y+m]*(1-v)+l[y+b]*v)*(1-w)+(l[x+m]*(1-v)+l[x+b]*v)*w}}const s=i(7),o=i(19),a=i(38),h=i(97),c=i(237);for(let n=0,l=0;n<te;n++)for(let u=0;u<te;u++,l+=4){const f=h(u,n),p=c(u,n),d=a(u,n),m=e();t[l]=255*(s(u,n)*.27+o(u,n)*.32+.21*d+.126*f+.074*p),t[l+1]=255*ba((d*.39+.34*f+.15*p+.12*m-.126)*1.34),t[l+2]=255*(.37*p+.41*m+.22*f),t[l+3]=255*(.52*f+.34*p+.14*m)}for(let n=0;n<691;n++){const l=Math.floor(e()*te),u=Math.floor(e()*te),f=1.04+e()**2*8.61,p=f*(.34+.58*e()),d=e()-.5,m=e()*12;for(let g=-13;g<=13;g++)for(let y=-13;y<=13;y++){const x=g/f,b=(y+g*d*.69)/p,v=(x*x+b*b)*(1+.22*Math.cos(7*x+m)*Math.sin(9*b-m));if(v>1.38)continue;const w=((l+g+te)%te+te*((u+y+te)%te))*4,C=v<1?Math.sqrt(1-v):0,z=1-Math.min(1,3.5*Math.abs(v-1));t[w+1]=Math.min(255,Math.max(0,t[w+1]*(1-.98*C)+54*z))}}return t}function Ct(r){return ne||(ne=new q(xa(),te,te,1023,1009),ne.name="可丽饼气孔与不规则焦点",ne.wrapS=ne.wrapT=1e3,ne.minFilter=1008,ne.magFilter=1006,ne.generateMipmaps=!0,ne.anisotropy=4,ne.needsUpdate=!0,ne.userData.shared=!0,ne)}function ba(r){return Math.min(1,Math.max(0,r))}const va={crepeTop:1,crepeEdge:2,airy:3,fraise:4,whip:3,rose1:5,crepeBed:6,puffShell:7,biscuit:8,pistachio:9,nutPaste:10};function wa(r,e,t){if(e==="marron10"||e==="vermicelli10"||e==="meringue10")return za(r,e,t);if(e==="burnish"||e==="bakedCustard")return Ca(r,e,t);if(e==="sesameMilk"||e==="cheeseHeart"||e==="silken"||e==="milkIce"||e==="matcha")return Ma(r,e,t);const i=va[e];!i||t<1||(r.onBeforeRender=(s,o,a,h)=>{h.attributes.pastryRest||h.setAttribute("pastryRest",h.attributes.position)},r.roughness=[0,.527,.56,.477,.332,.442,.462,.632,.67,.439,.376][i],r.map=r.bumpMap=null,r.metalness=0,r.onBeforeCompile=s=>{s.uniforms.dessert={value:i},i===6?(s.vertexShader=`attribute vec4 cutFlesh;varying vec4 fleshCell;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fleshCell=cutFlesh;`),s.fragmentShader=`varying vec4 fleshCell;
`+s.fragmentShader):s.fragmentShader=`const vec4 fleshCell=vec4(.0,.0,.5,.0);
`+s.fragmentShader,s.uniforms.flakes={value:Ct()},s.vertexShader=`attribute vec3 pastryRest; varying vec3 localMillimetres; varying vec3 pastryN; varying vec2 fruitUV;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      localMillimetres=pastryRest*1000.;
      pastryN=normal;
      fruitUV=uv;
   `),s.fragmentShader=`varying vec3 localMillimetres; varying vec3 pastryN; varying vec2 fruitUV; uniform float dessert; uniform sampler2D flakes;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    `)},r.customProgramCacheKey=()=>i===6?"38f_patisserie_cradle":"38f_patisserie_slices")}let $e;function Ma(r,e,t){if(t<2)return;const i=Ct();if(e==="milkIce"){const o=r.onBeforeCompile;r.map=r.bumpMap=null,r.roughness=.371,r.onBeforeCompile=a=>{o(a);const h=`varying vec3 scoopN; varying float innerIce;
`;a.vertexShader=h+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 scoopN=normal; innerIce=uv.x;`),a.uniforms.wheyMap={value:i},a.fragmentShader=h+`uniform sampler2D wheyMap;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
     `)},r.customProgramCacheKey=()=>"38f_cream_scoop";return}if(!$e){const o=i.image.data,a=o.length>>2,h=new Uint8Array(a);for(let c=0;c<a;c++)h[c]=Math.min(255,Math.max(0,.53*o[4*c]+.69*o[4*c+1]+.23*o[4*c+3]-61));$e=new q(h,512,512,1028),$e.wrapS=$e.wrapT=1e3,$e.generateMipmaps=!0,$e.magFilter=1006,$e.minFilter=1008,$e.anisotropy=4,$e.needsUpdate=!0,$e.userData.shared=!0}const s=r.onBeforeCompile;r.bumpMap=$e,r.bumpScale=e==="sesameMilk"?.001021:e==="matcha"?.00132:e==="silken"?668e-6:402e-6,r.map=null,r.onBeforeCompile=o=>{s(o),o.uniforms.wheyMap={value:i},o.uniforms.frozen={value:e==="matcha"||e==="sesameMilk"?2:0},o.fragmentShader=`uniform sampler2D wheyMap; uniform float frozen;
`+o.fragmentShader.replace("#include <color_fragment>",`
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
   `)},r.customProgramCacheKey=()=>"38f_baked_cheese"}function Ca(r,e,t){const i=e==="burnish";if(r.roughness=i?.362:.439,r.metalness=0,r.envMapIntensity=i?.9:.7,t<1)return;const s=Ct();r.onBeforeCompile=o=>{o.uniforms.copperChart={value:s},o.uniforms.sugarCoat={value:+i};const a=`varying vec3 fluted,fluteN; varying vec2 wall;
`;o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     fluted=position*1000.;fluteN=normal;
     wall=uv;
   `),o.fragmentShader=a+`uniform float sugarCoat; uniform sampler2D copperChart;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},r.customProgramCacheKey=()=>"38f_copper_custard"}function za(r,e,t){if(t<1)return;const i=Ct();r.onBeforeCompile=s=>{s.uniforms.icingChart={value:i},s.uniforms.nutCourse={value:e==="meringue10"?0:e==="vermicelli10"?1:2};const o=`varying vec3 nutPoint; varying vec2 pressed;
`;s.vertexShader=o+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      nutPoint=position*1000.;pressed=uv;
   `),s.fragmentShader=o+`uniform sampler2D icingChart; uniform float nutCourse;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `)},r.customProgramCacheKey=()=>"38f_pomme_marron"}const vs={value:0},ws=`
    if(foodChannel==1)outgoingLight=diffuseColor.rgb;
    if(foodChannel==2)outgoingLight=vec3(roughnessFactor);
    if(foodChannel==3)outgoingLight=.5+.5*normal;
    if(foodChannel==4)outgoingLight=vec3(wetness);
    if(foodChannel==5)outgoingLight=vec3(film);
    if(foodChannel==6)outgoingLight=material.specularColor*8.;
    if(foodChannel!=0)diffuseColor.a=1.;
`,Ir={malt:[.594,0],brokenCrumb:[.69,0],chantilly:[.456,0],freshCut:[.345,0],bloom:[.492,0],bathButter:[.346,0],sorrel:[.48,0],cacao:[.228,0],nectar:[.165,0],confectioner:[.72,0],rawBatter:[.314,0]},Sa=Object.keys(Ir);function _a(r,e,t){const i=Sa.indexOf(e);i<0||t<1||(r.envMapIntensity=[.62,.52,1.07,1.55,1.06,1.1,.74,1.84,2.38,.5,1.32][i],e==="nectar"&&(r.transparent=!0,r.forceSinglePass=!0,r.depthWrite=!1),r.map=null,r.bumpMap=Ct(),r.bumpScale=[142e-6,341e-6,138e-6,126e-6,177e-6,123e-6,26e-5,16e-6,11e-6,18e-5,37e-6][i],t===1&&(r.bumpScale*=.81),r.onBeforeCompile=s=>{s.uniforms.brunch={value:i},i<2&&(s.vertexShader=`varying vec3 mill; varying vec3 biscuitN;
`+s.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          mill=position*1000.;
          biscuitN=normal;
       `),s.fragmentShader=`varying vec3 mill; varying vec3 biscuitN;
`+s.fragmentShader),s.uniforms.foodChannel=vs,s.fragmentShader=`uniform float brunch; uniform int foodChannel;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",(i<2?`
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
        ${ws}
        #include <opaque_fragment>
      `),i<2&&(s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`
       float porosity=barley.r*.42+speck*.283+flour.a*.19-pore*.24-crumb*.116;
       vec2 delta=vec2(dFdx(porosity),dFdy(porosity))*bumpScale*(1.+broken*.89);
       delta/=max(vec2(.000042),vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition))));
       delta*=inversesqrt(1.+dot(delta,delta)*5.);
       normal=perturbNormalArb(-vViewPosition,normal,delta,faceDirection);
    `))},r.customProgramCacheKey=()=>i<2?"isle38_malt_golden":"isle38_piped_2")}const Ai={12:"wheat silkBread",14:"milkIce wafer caramel",16:"vesicle packedIce",39:"porphyra butterPear",44:"dashi tetsu",49:"ribeye primeBark",51:"cornicione pomodoro",54:"toastCut",56:"bechamel gruyere",57:"lamb lambCore",58:"matbucha tomatoSkin",59:"cochinita masa diced lombarda",65:"tobiko tobikoMembrane",67:"lotusLeaf thigh67",90:"cuke90",91:"cedar puree91 breadCrumb toastCut",96:"soy96 husk96"};for(const r in Ai)Ai[r]=new Set(Ai[r].split(" "));const ka=r=>Ai[r];function Fa(r,e,t,i,s,o){if(e*t<41||e<7&&t<7||!Number.isInteger(e)||!Number.isInteger(t))return;(r.grids??(r.grids=[])).push(r.ix.length,o,e,t,(i?1:0)|(s?2:0))}const Ms=new Float32Array(64**3);let Cs=55238;for(let r=0;r<Ms.length;r++)Cs=Math.imul(1664525,Cs)+1013904223>>>0,Ms[r]=Cs/2147483648-1;const zs=r=>r*r*r*(r*(r*6-15)+10);function M(r,e,t){const i=Math.floor(r),s=Math.floor(e),o=Math.floor(t),a=zs(r-i),h=zs(e-s),c=zs(t-o),n=i&63,l=i+1&63,u=(s&63)*64,f=(s+1&63)*64,p=(o&63)*4096,d=(o+1&63)*4096,m=Ms,g=1-a,y=1-h;return((m[p+u+n]*g+m[p+u+l]*a)*y+(m[p+f+n]*g+m[p+f+l]*a)*h)*(1-c)+((m[d+u+n]*g+m[d+u+l]*a)*y+(m[d+f+n]*g+m[d+f+l]*a)*h)*c}const Ss=new Map;function Ta(r){if(Ss.has(r))return Ss.get(r);const e=r===0?"crisp":r===1?"fibre":"other",t=512,i=t*t,s=new Float32Array(i),o=new Float32Array(i),a=ie(961325);if(r===0)for(let n=0;n<4134;n++){const l=a(0,t),u=a(0,t),f=1.33+a()**3*8.31,p=a(.514,1.37),d=a(.223,.891),m=a(-.41,.53),g=Math.ceil(2.31*f);for(let y=Math.floor(u)-g;y<=u+g;y++)for(let x=Math.floor(l)-g;x<=l+g;x++){const b=(x+t)%t+(y+t)%t*t,v=ci(x-l+m*(y-u),(y-u)*p)/f;v>1.422||(s[b]=V(s[b],Te(V(0,1-v*v))*d),o[b]=V(o[b],d*ni(-((v-.97)**2)*26.1)))}}const h=new Uint8Array(i*4);for(let n=0,l=0;n<t;n++)for(let u=0;u<t;u++,l++){const f=u/t,p=n/t,d=M(f*5.714,p*4.582,7.33),m=M(f*13.42,p*14.91,12.31),g=p+.0246*d+.0082*m+.0187*N(f*10.386+p*4.213),y=M(f*31.44,p*41.481,16.31),x=M(f*92.34,p*106.928,18.11),b=M(f*243,p*246,13.61);let v=.507+.127*d+.171*m+.117*y+.114*x+.106*b,w=.478+.236*d+.187*m+.21*y+.126*x+.155*b,C=.473+.193*y+.238*x+.197*b;if(e==="crisp"){const z=M(14.212*f+1.119*d,36.634*p+.917*m,12.74),S=U(1-rt(z+.238)*5.46);v+=.386*s[l]-.447*o[l]-.127*S,w+=.31*s[l]-.287*o[l]-.171*S,C+=.281*o[l]+.129*S}else if(e==="fibre"){const z=M(7.711*f+.931*d,17.365*g,.703),S=M(19.374*f+1.273*z,51.674*g,22.337),_=M(29.327*f,118.316*g+.726*z,37.847),T=rt(H(93.711*g+.496*z+.236*m))**24;v+=.221*z+.226*S+.201*_-.162*T,w+=.138*z+.283*S+.201*_+.277*T,C+=.487*S+.192*_}h[4*l]=255*L(v),h[4*l+1]=255*L(w),h[4*l+2]=255*L(C),h[4*l+3]=255*L(.518+.361*b+.181*x+.166*y)}const c=new q(h,t,t);return c.generateMipmaps=c.needsUpdate=c.userData.shared=!0,c.minFilter=1008,c.magFilter=1006,c.wrapS=c.wrapT=1e3,c.anisotropy=4,Ss.set(r,c),c}function Aa(r,e,t){const i=["siuBark","siuLean","siuFat","siuBone","siuPlum","siuJus"].indexOf(e);if(i<0||t<2)return;const s=r.onBeforeCompile;r.map=r.bumpMap=Ta(li(2,i)),r.envMapIntensity=[1.46,1.16,1.4,1.03,1.52,1.38][i],r.onBeforeCompile=o=>{s(o);const a=[1.163,.881,1.126,.321,1.53,1.427][i];o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
       vec4 roast38=texture2D(map,vMapUv);
       float charS=roast38.g;
       float wetS=roast38.b;
       float fleckS=roast38.a;
       diffuseColor.rgb*=.847+.191*charS+.126*fleckS;
    `+(i===0?`
       vec3 brown38=mix(vec3(.23,.18,.173),vec3(1.492,1.397,.973),smoothstep(.072,.947,charS));
       diffuseColor.rgb*=brown38;
       diffuseColor.rgb+=vec3(.066,.017,.001)*pow(charS,3.);
    `:i===1?`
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
       outgoingLight+=(sheenS*(.893+.291*fleckS+.321*wetS)+.063*rimS)*${a.toFixed(3)};
       outgoingLight+=diffuseColor.rgb*vec3(.131,.057,.037)*(.639+.347*charS);
       ${i>=4?`
          float sideWindow=pow(max(0.,dot(F38,normalize(vec3(-.724,.216,.516)))),103.);
          float narrow=exp2(-abs(F38.x+.224*F38.y+.751)*87.)*smoothstep(-.217,.214,F38.z);
          float amberLight=pow(max(0.,dot(F38,normalize(vec3(.591,.197,.721)))),54.);
          outgoingLight+=vec3(1.,.957,.881)*(sideWindow*.832+narrow*.711+.391*amberLight);
          outgoingLight+=diffuseColor.rgb*vec3(.191,.133,.043)*(.683+rimS*3.541);
       `:""}
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"qy_siu"+i}const{min:Rr,max:qr,exp:La}=Math;let pe;function Ba(){if(pe)return pe;const r=512,e=new Uint8Array(4*r*r),t=i=>Rr(1,qr(0,i))*255;for(let i=0,s=0;i<r;i++)for(let o=0;o<r;o++){const a=o*.0587,h=i*.0587,c=M(a*.217,h*.37,7.41),n=M(a*.71,h*.817,12.39),l=M(a*3.73,h*3.441,4.71),u=M(a*7.13,h*6.915,21.7),f=.716*l+.634*u+.14*n,p=qr(0,.611+f),d=La(-((f-.541)**2)*174),m=h+.67*c+.16*n,g=M(.51*a,1.36*m,41.31),y=M(.37*a,5.19*m,1.73),x=M(1.23*a,9.111*m,32.113);e[s++]=t(.51+.247*g+.316*y+.223*x+.08*u),e[s++]=t(.419+.261*c+.13*n+.177*l+.233*y),e[s++]=t(.542+.416*f-.311*d+.117*n),e[s++]=t(.716*Rr(1,p)+.294*n+.241*c+.211*l)}return pe=new q(e,r,r),pe.wrapS=pe.wrapT=1002,pe.generateMipmaps=pe.needsUpdate=pe.userData.shared=!0,pe.minFilter=1008,pe.magFilter=1006,pe.anisotropy=4,pe}function Da(r,e,t){if(!["goldSand","thigh67","blackCap"].includes(e)||t<2)return;const i=e==="goldSand",s=e==="blackCap",o=r.onBeforeCompile;r.map=r.bumpMap=Ba(),r.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`
       vec4 cut67=texture2D(map,vMapUv);
       float clear67=smoothstep(.274,.813,cut67.a);
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${i?`
          diffuseColor.rgb*=vec3(.73,.61,.523)+cut67.b*vec3(.527,.797,.933);
          diffuseColor.rgb*=.883+.243*cut67.a;
       `:s?`
          diffuseColor.rgb*=.812+.217*cut67.r+.143*cut67.g;
       `:`
          diffuseColor.rgb*=.691+.347*cut67.r+.317*cut67.g;
          diffuseColor.rgb+=vec3(.081,.076,.059)*smoothstep(.681,.994,cut67.r);
       `}
    `)},r.customProgramCacheKey=()=>"67fill/"+e}const{sin:Ur,cos:Pa,floor:Et,ceil:Ia,max:Li,min:Ra,sqrt:qa,abs:_s}=Math,Ve=r=>Li(0,Ra(1,r)),ks=r=>r*r*(3-2*r);function de(r){let e=r>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function F(r,e,t=e){const i=Float32Array.from({length:e*t},()=>r()*2-1);return(s,o)=>{const a=s*e,h=o*t,c=Et(a),n=Et(h),l=ks(a-c),u=ks(h-n),f=(c+e)%e,p=(n+t)%t,d=(f+1)%e,m=(p+1)%t;return(1-u)*((1-l)*i[p*e+f]+l*i[p*e+d])+u*((1-l)*i[m*e+f]+l*i[m*e+d])}}const Fs=new Map;function le(r,e,t,i){if(Fs.has(r))return Fs.get(r);const s=new Uint8Array(e*e*4);i(s,e,t);const o=new q(s,e,e);return o.colorSpace="",o.wrapS=o.wrapT=1e3,o.generateMipmaps=o.userData.shared=o.needsUpdate=!0,o.minFilter=1008,o.magFilter=1006,o.anisotropy=4,o.name=r,o.userData.period=t,Fs.set(r,o),o}function Ua(r,e,t){const i=de(145723),s=e/t,o=new Float32Array(e*e*4),a=F(i,17,23),h=F(i,27,19),c=F(i,62,71),n=F(i,69,58),l=F(i,45,39),u=F(i,86,91),f=F(i,167,119),p=F(i,316,351),d=F(i,484,538),m=F(i,99,143);for(let g=0;g<1647;g++){const y=i()*e,x=i()*e,b=i()*6.283,w=(g<487?.39+i()*.677:.128+i()*.384)*s,C=w*(.41+i()*.574),z=Ia(w*1.41),S=Pa(b),_=Ur(b),T=i()*.47-.27,A=i()*.6-.32,P=i(),B=.26+.68*i(),I=i(),O=i()<.164?.53+i()*.461:0;for(let $=Et(x)-z;$<=x+z;$++)for(let j=Et(y)-z;j<=y+z;j++){const J=j-y,se=$-x,Z=(S*J+_*se)/w,Ye=(-_*J+S*se)/C+T*Z*Z,Zi=Li(.67*qa(Z*Z+Ye*Ye)+.33*Li(_s(Z),_s(Ye)),_s(Ye*.91+Z*A));if(Zi>1)continue;const xt=(($+e)%e*e+(j+e)%e)*4,hr=ks(Ve((1-Zi)*3.4)),Go=hr*(.68+.316*B);o[xt]+=Go*((P-.47)*1.48+.24*Z-o[xt]),o[xt+1]+=Go*((1-Zi*Zi)*B-.24+.16*Ye-o[xt+1]),o[xt+2]+=hr*(I-.5-o[xt+2]),o[xt+3]+=hr*(O-o[xt+3])}}for(let g=0,y=0;g<e;g++)for(let x=0;x<e;x++,y+=4){const b=x/e,v=g/e,w=p(b,v),C=d(b,v),z=b+.0083*a(b,v)+.0034*c(b,v)+.0012*w,S=v+.0073*h(b,v)+.0031*n(b,v)+.0012*C,_=((Et(S*e)+e)%e*e+(Et(z*e)+e)%e)*4,T=l(z,S),A=u(z,S),P=f(z,S),B=m(z,S),I=o[_+3]*.78+Li(0,(B+.56*P+.49*C+.381*w-.763)*.961),O=o[_+2]*.49+.146*A+.14*B+.134*w+.129*T;r[y]=255*Ve(.492+.41*o[_]+.107*T+.106*A+.085*P+.081*w+.06*C),r[y+1]=255*Ve(.441+.419*o[_+1]+.107*T+.098*A+.074*P+.058*w+.039*C),r[y+2]=255*Ve(.479+O),r[y+3]=255*Ve(I)}}function Ea(r,e){const t=de(38153),i=F(t,373,387),s=F(t,173,161),o=F(t,114,26),a=F(t,13,9),h=F(t,32,29),c=F(t,227,61);for(let n=0,l=0;n<e;n++)for(let u=0;u<e;u++,l+=4){const f=u/e,p=n/e,d=h(f,p),m=s(f,p),g=a(f,p),y=i(f,p),x=f+.013*g+.002*d+.001*Ur(p*25.13274123),b=o(x,p),v=c(x,p),w=Ve((m+.64*y+.437*d-.801)*1.51);r[l]=255*Ve(.51+.143*d+.137*m+.073*y+.087*b+.074*v),r[l+1]=255*Ve(.513+.138*b+.127*v+.111*m+.086*y+.071*d),r[l+2]=255*Ve(.491+.265*g+.175*d+.143*b+.213*m+.11*v-.118*y),r[l+3]=255*w}}const Er=()=>le("minced protein",768,24.71,Ua),$r=()=>le("steamed flour",512,16.63,Ea);function $a(r){const{width:e,data:t}=r.image,i=r.userData.period;return le(r.name+" · slopes",e,i,(s,o,a)=>{const h=o/(a*255),c=(n,l)=>4*((n+o)%o+(l+o)%o*o);for(let n=0,l=0;n<o;n++)for(let u=0;u<o;u++,l+=4)for(let f=0;f<2;f++){const p=1-f,d=f,m=c(u-p,n-d),g=c(u+p,n+d),y=c(u-2*p,n-2*d),x=c(u+2*p,n+2*d),b=(t[g+1]-t[m+1])*h*.5,v=(t[x+1]-t[y+1])*h*.25,w=(t[g+2]-t[m+2])*h*.5,C=(t[x+2]-t[y+2])*h*.25;s[l+f]=255*Ve(.5+(.78*v+.22*b)/12),s[l+2+f]=255*Ve(.5+(.53*b+.24*w+.23*C)/12)}})}const D=(r,e,t,i,s,o,a,h)=>Object.freeze({base:r,roughness:Object.freeze(e),relief:t,ior:i,scatter:s,length:o,transmission:a,tint:Object.freeze(h)}),$t=Object.freeze({pineapple:D(16766008,[.441,.236],.039,1.364,.221,1.286,.162,[1,.756,.222]),pear:D(16773825,[.447,.251],.029,1.357,.27,.97,.114,[1,.933,.649]),lettuce:D(9283883,[.526,.328],.071,1.395,.238,1.076,.233,[.772,1,.198]),caesarSauce:D(16771775,[.367,.261],.026,1.379,.161,.884,.062,[.97,.918,.734]),toastCrumb:D(16767649,[.761,.531],.144,1.382,.186,.39,.033,[1,.835,.477]),toastEdge:D(12940839,[.659,.437],.089,1.412,.091,.231,.021,[1,.614,.231]),grana:D(16770478,[.644,.413],.091,1.414,.168,.913,.051,[1,.852,.519]),granaRind:D(12348961,[.749,.564],.058,1.44,.062,.22,.019,[1,.683,.324]),granaChip:D(16773065,[.581,.411],.037,1.416,.179,.681,.157,[1,.898,.661]),pearSkin:D(12301105,[.536,.337],.041,1.416,.141,.337,.044,[.903,1,.471]),blueCurd:D(16772540,[.647,.418],.114,1.402,.261,.572,.037,[1,.884,.614]),mozzarella:D(16775399,[.441,.225],.021,1.39,.283,1.06,.083,[1,.921,.817]),stracciatella:D(16773841,[.358,.148],.018,1.37,.271,.913,.096,[1,.893,.733]),soybean:D(12110152,[.438,.262],.009,1.391,.283,1.04,.112,[.889,1,.556]),groundBean:D(14146187,[.649,.456],.035,1.408,.172,.651,.041,[.941,1,.721]),testa:D(14868669,[.476,.317],.007,1.363,.19,.472,.231,[.991,1,.89]),podSkin:D(9018407,[.589,.371],.027,1.391,.137,.437,.093,[.83,1,.246]),podLining:D(13025640,[.584,.393],.048,1.398,.231,.569,.126,[.906,1,.516]),pubescence:D(14996869,[.684,.569],.003,1.412,.226,.354,.246,[1,.946,.64]),salt:D(16382709,[.458,.266],.007,1.544,.151,.316,.368,[1,.993,.943]),peaLeaf:D(3169802,[.514,.253],.023,1.371,.173,.346,.202,[.639,1,.256]),peaStem:D(7580717,[.48,.282],.012,1.358,.262,1.221,.247,[.785,1,.376]),amberEgg:D(9192209,[.441,.201],.008,1.369,.164,2.411,.41,[1,.453,.129]),oliveYolk:D(6186313,[.636,.419],.028,1.418,.16,.379,.04,[.874,1,.657]),clearBroth:D(16768131,[.186,.122],.004,1.336,.058,8.711,.239,[1,.843,.537]),pork:D(14923924,[.634,.457],.116,1.405,.214,.613,0,[1,.752,.581]),cutPork:D(14201491,[.643,.504],.085,1.393,.167,.476,0,[1,.784,.618]),prawn:D(16770262,[.467,.326],.033,1.371,.315,1.176,.069,[1,.849,.777]),noodle:D(16372567,[.537,.367],.036,1.41,.293,.731,.263,[1,.79,.354]),fat:D(16376764,[.47,.316],.045,1.443,.311,1.02,.067,[1,.831,.637]),shiitake:D(6570542,[.587,.347],.079,1.422,.064,.276,0,[1,.515,.333]),roe:D(16742403,[.329,.218],.004,1.356,.152,1.64,.639,[1,.371,.018]),oil:D(16765039,[.246,.143],.004,1.46,.01,1.71,.826,[1,.731,.214]),avocado:D(11846465,[.632,.434],.057,1.428,.316,.659,.044,[.914,1,.512]),avocadoDice:D(12244555,[.573,.361],.035,1.417,.352,.947,.074,[.891,1,.541]),cucumber:D(13360248,[.479,.307],.026,1.364,.33,1.37,.249,[.79,1,.483]),peel:D(5077530,[.439,.281],.041,1.392,.154,.364,.073,[.631,1,.296]),crabFibre:D(16773853,[.508,.338],.029,1.382,.315,.869,.143,[1,.904,.814]),crabSkin:D(16746594,[.453,.279],.022,1.39,.269,.601,.092,[1,.689,.488]),cellophane:D(14127680,[.332,.204],.006,1.373,.113,2.348,.571,[1,.632,.331]),caramel:D(7943441,[.437,.313],.018,1.419,.067,.548,.17,[1,.41,.094]),brownPork:D(13206856,[.571,.391],.088,1.411,.186,.64,.017,[1,.743,.437]),chive:D(5346612,[.431,.294],.027,1.373,.261,.671,.137,[.71,1,.113]),garlicChip:D(15582577,[.479,.351],.036,1.413,.274,1.021,.109,[1,.814,.319]),redPork:D(8594439,[.486,.252],.088,1.414,.129,.448,0,[1,.354,.139]),braisedPork:D(12288096,[.572,.393],.092,1.399,.209,.798,.043,[1,.716,.517]),barleySugar:D(9053959,[.331,.193],.009,1.393,.11,.891,.21,[1,.355,.079]),floret:D(16436313,[.534,.347],.024,1.396,.25,.913,.223,[1,.841,.307]),seared:D(7351826,[.528,.303],.123,1.422,.116,.596,0,[1,.536,.261]),steakCut:D(10446160,[.598,.364],.081,1.407,.193,.937,.012,[1,.672,.444]),cortex:D(15119221,[.529,.327],.023,1.482,.073,.271,0,[1,.723,.389]),medulla:D(7290401,[.677,.463],.183,1.426,.112,.427,0,[1,.586,.191]),soyReduction:D(8007688,[.387,.198],.019,1.406,.057,.69,.149,[1,.357,.049]),leek:D(15120489,[.48,.253],.036,1.393,.302,1.394,.261,[1,.809,.502]),capsicum:D(4944666,[.423,.223],.023,1.425,.171,.882,.067,[.648,1,.257]),kiln:D(4925209,[.427,.195],.053,1.522,0,0,0,[1,1,1]),porcelain:D(16316148,[.27,.198],.002,1.514,0,0,0,[1,1,1])});function Ts(r){return((r-1)/(r+1))**2}const si=r=>Number(r).toFixed(6);function W(r){const{roughness:[e,t],relief:i,ior:s,scatter:o,length:a,transmission:h,tint:c}=$t[r];return"FoodMedium(vec4("+[e,t,i,Ts(s)].map(si).join(",")+"),vec3("+[o,a,h].map(si).join(",")+"),vec3("+c.map(si).join(",")+"))"}const Va=`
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
`,Oa=`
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
`;function je(r,{id:e,base:t,vertDecl:i="",vert:s="",fragDecl:o="",evaluate:a,maps:h={},finish:c=""}){const n=$t[t];r.metalness=0,r.roughness=n.roughness[0],r.userData.foodSurface=e,r.envMapIntensity=1,r.map=r.bumpMap=null,r.customProgramCacheKey=()=>"isle-food-"+e,r.onBeforeCompile=l=>{l.uniforms.foodChannel=vs;const u=["uniform int foodChannel;"];for(const[f,p]of Object.entries(h))u.push("uniform sampler2D "+f+";"),l.uniforms[f]={value:p};l.vertexShader=i+`
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s),l.fragmentShader=[u.join(`
`),o,Va,l.fragmentShader].join(`
`),l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`
       vec3 baseSlope=vec3(0.),coatSlope=vec3(0.);
       FoodMedium food=${W(t)};
       float thicknessMM=2.,heightMM=0.,wetness=0.,film=0.,meniscusMM=0.,access=1.;
       ${a}
       wetness=clamp(wetness,0.,1.);
       film=clamp(film,0.,1.);
       float roughnessFactor=mix(food.surface.x,food.surface.y,wetness);
       roughnessFactor=mix(roughnessFactor,${si($t.oil.roughness[1])},.51*film);
    `).replace("#include <normal_fragment_maps>",`
       normal=tiltBySlope(tissueBump(normal,heightMM,-vViewPosition*1000.),baseSlope);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(mix(food.surface.w,${si(Ts($t.oil.ior))},film));
    `).replace("#include <opaque_fragment>",Oa+c+ws+`
#include <opaque_fragment>`)}}const{min:Na,max:ja,sin:Wa}=Math,We=r=>ja(0,Na(1,r)),As=r=>r==="pine21"||r==="mash90"||r==="cuke90"||r==="snow90";function Ga(r,e){const t=de(2237675),i=F(t,361,61),s=F(t,13,7),o=F(t,137,11),a=F(t,61,15),h=F(t,233,171),c=F(t,56,67),n=F(t,19,8),l=F(t,29,25);for(let u=0,f=0;u<e;u++)for(let p=0;p<e;p++,f+=4){const d=p/e,m=u/e,g=s(d,m),y=d+.013*g+.0031*Wa(m*12.56637+.731*g)+.005*l(d,m),x=i(y,m),b=a(y,m),v=o(y,m),w=c(y,m),C=h(y,m),z=We((.53*v+.29*b+.31*x+.064*C-.236)*2.73);r[f]=255*We(.551+.133*b+.115*v+.077*x+.049*C-.18*z),r[f+1]=255*We(.546+.163*b+.189*v+.211*x+.068*C-.119*z),r[f+2]=255*We(.395+.267*w+.208*b+.243*g+.112*C+.123*v),r[f+3]=255*We(.436+.37*n(y,m)+.227*l(y,m)+.196*b+.065*x)}}function Ha(r,e){const t=de(816624),i=F(t,13,10),s=F(t,39,47),o=F(t,74,65),a=F(t,119,97),h=F(t,221,253),c=F(t,323,329),n=F(t,29,107);for(let l=0,u=0;l<e;l++)for(let f=0;f<e;f++,u+=4){const p=f/e,d=l/e,m=s(p,d),g=i(p,d),y=p+.009*m+.008*g,x=d+.013*g,b=h(p,d),v=c(p,d),w=a(y,x),C=n(y,x),z=o(y,x),S=We((b+.461*v+.493*C-.857)*2.23);r[u]=255*We(.485+.173*m+.152*g+.107*w+.093*b+.072*C+.059*v),r[u+1]=255*We(.523+.17*z+.136*w+.11*b+.092*v+.097*C-.075*S),r[u+2]=255*We(.479+.383*g+.245*m+.141*z-.077*w+.209*b+.058*v),r[u+3]=255*We(S+.075*m)}}const Vr=()=>le("撕开的蟹肌",512,14.63,Ga),Bi=()=>le("果肉薄壁细胞",512,16.89,Ha),Di=`
 varying vec3 vCell;
 varying vec4 vFresh;
 varying vec2 vComb;
`;function Xa(r,e,t){if(!As(e)||(r.envMapIntensity=.887,t!==2))return;if(e==="pine21"){je(r,{id:"cut-pineapple",base:"pineapple",maps:{cells21:Bi(),pulp21:Vr()},vertDecl:Di+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:Di,evaluate:`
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
       `});return}const i=e==="snow90",s=e==="mash90",o=i?"crabFibre":s?"avocado":"cucumber",h=`
    vec3 nLocal=normalize(cross(dFdx(vCell),dFdy(vCell)));
    food=combineFood(food,${W(i?"crabSkin":s?"avocadoDice":"peel")},vFresh.r);
    access=clamp(vFresh.b,.32,1.);
 `,c=`
    vec4 tissue=texture2D(cellTexture,vComb/14.63);
    float segment=vFresh.r*smoothstep(.031,.781,tissue.a);
    food=combineFood(food,${W("crabSkin")},segment);
    float pigment=1.+.846*(tissue.r-.513);
    diffuseColor.rgb*=pigment*mix(vec3(1.),vec3(1.036,1.-.511*tissue.a,1.-.659*tissue.a),segment);
    thicknessMM=max(.13,vFresh.a);
    wetness=.211+.648*vFresh.g+.787*(tissue.b-.233);
    heightMM=1.961*food.surface.z*(tissue.g-.48);
    film=smoothstep(.404,.813,tissue.b+.291*vFresh.g)*(.517+.319*segment);
    meniscusMM=film*.021;
 `;je(r,{id:"cold-pick-"+e,base:o,maps:{cellTexture:i?Vr():Bi()},vertDecl:Di+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vFresh=freshSurface; vCell=foodOrigin*1000.; vComb=uv;",fragDecl:Di,evaluate:h+(i?c:`
    vec4 tissue=tissueTile(cellTexture,vCell/16.89,nLocal);
    float sap=vFresh.g*.52+tissue.b*.71;
    float grain=(tissue.r-.5);
 `+(s?`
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
 `))})}const{max:Ya,min:Or,sqrt:Nr,floor:Pi,exp:Ja}=Math,it=r=>Ya(0,Or(1,r)),Za=r=>(r=it(r),r*r*(3-2*r));function Ka(r,e){const t=de(114288491),i=F(t,31,5),s=F(t,142,31),o=F(t,72,12),a=F(t,236,48),h=F(t,8,6),c=F(t,24,17),n=F(t,62,69),l=F(t,114,107),u=F(t,243,234),f=F(t,17,21),p=F(t,34,39);for(let d=0,m=0;d<e;d++)for(let g=0;g<e;g++,m+=4){const y=g/e,x=d/e,b=h(y,x),v=c(y,x),w=y+.014*b+.0021*v,C=x+.006*v,z=i(w,C),S=o(w,C),_=s(w,C),T=a(w,C),A=z*.357+S*.343+_*.261+T*.177,P=Za((-z-.22-.166*S)*2.04),B=n(y,x)*.561+.337*l(y,x)+.213*u(y,x),I=.48+.291*f(y,x)+.213*p(y,x);r[m]=255*it(.529+.416*A-.183*P+.116*B),r[m+1]=255*it(.51+.577*A-.131*P+.081*T),r[m+2]=255*it(I+.072*S-.113*B+.141*P),r[m+3]=255*it(.492+.588*B+.106*v)}}const Qa=()=>le("横切肋束与收汁",512,21.84,Ka);function en(r,e){const t=de(883111137),i=29,s=22,o=F(t,7,8),a=F(t,16,17),h=F(t,11,13),c=F(t,114,148),n=F(t,57,68),l=Array.from({length:i*s},()=>[t()*.973,t()*.977,.526+.671*t()]);for(let u=0,f=0;u<e;u++)for(let p=0;p<e;p++,f+=4){const d=p/e,m=u/e,g=o(d,m),y=a(d,m),x=h(d,m),b=c(d,m),v=n(d,m),w=(d+.023*g+.0075*y+.0019*v)*i,C=(m-.019*x+.0076*y+.0017*v)*s;let z=9,S=9,_=0;for(let B=Pi(C)-1;B<=Pi(C)+1;B++)for(let I=Pi(w)-1;I<=Pi(w)+1;I++){const O=l[(I+i)%i+i*((B+s)%s)],$=(O[0]+I-w)**2+(O[1]+B-C)**2;$<z?(S=z,z=$,_=O[2]):S=Or(S,$)}const T=Nr(S)-Nr(z),P=Ja(-T*T*(18.2-7*v-6.7*x))*(.747+.238*v+.222*x+.11*b)*_+.086*v+.064*b;r[f]=255*it(.125+.864*P+.071*_+.063*g),r[f+1]=255*it(.217+.843*P+.11*b),r[f+2]=255*it(.429+.216*x+.131*y-.217*P),r[f+3]=255*it(.514+.217*v+.171*b+.088*g)}}const tn=()=>le("松质骨横梁与骨髓",512,16.59,en),jr=`
 varying vec3 vStrip;
 varying vec4 vLayer;
 varying vec2 vRind;
`,sn=`
   // The fibres in successive intercostals do not meet at the same angle.
   float sinew=vLayer.x;
   float cut=vLayer.w;
   food=combineFood(food,${W("steakCut")},cut);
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
`,rn=`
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
   food=combineFood(food,${W("medulla")},soft);
   vec3 N=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 slice=tissueTile(ribTile,vStrip/16.59,N);
   diffuseColor.rgb*=mix(.91+.304*slice.a,.174+1.612*slice.r,soft);
   diffuseColor.rgb+=soft*smoothstep(.33,.896,slice.r)*vec3(.123,.088,.053);
   wetness=vLayer.y+.376*(slice.b-.344);
   heightMM=food.surface.z*mix(slice.a-.511,slice.g-.456,soft);
   thicknessMM=1.471;
   access=clamp(vLayer.z,.29,1.);
   film=.433*smoothstep(.61,.983,wetness);
`,on=`
   vec4 streak=texture2D(ribTile,vRind/21.84);
   float wall=vLayer.x;
   float vein=streak.r-.491;
   diffuseColor.rgb*=.986+wall*.451*vein+.441*(streak.a-.479);
   thicknessMM=max(.179,1.327*wall+.083);
   heightMM=food.surface.z*(wall*(streak.g-.458)+.51*(streak.a-.53));
   wetness=vLayer.y+.45*(streak.b-.47);
   film=.581*smoothstep(.68,1.,wetness);
   access=clamp(vLayer.z,.21,1.);
`,an=`
   vec4 s=texture2D(ribTile,vStrip.xz/21.84);
   diffuseColor.rgb*=1.177-.56*s.b+.54*(s.a-.49);
   heightMM=food.surface.z*(s.a-.491);
   thicknessMM=.098+vLayer.x*.636;
   wetness=.82+.18*s.b;
   film=(.22+.497*smoothstep(.362,.711,s.b))*(1.-.63*vLayer.w);
   access=vLayer.z;
`,nn=`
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
   food=combineFood(food,${W("braisedPork")},blade);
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
   food=combineFood(food,${W("barleySugar")},molasses);
   thicknessMM=mix(3.291,.449,molasses);
   heightMM=(.092*(pulse+.651*wobble)+.032*(s.g-.518))*(1.-.612*gloss*coat);
   meniscusMM=molasses*.0194*(wobble+.316*pulse);
   wetness=.774*starch+.154*coat+.108*load;
   film=molasses*(.514+.43*starch)+.298*blade*smoothstep(.386,.934,starch);
   access=clamp(vLayer.z,.31,1.);
`,ln=`
   vec3 n=normalize(cross(dFdx(vStrip),dFdy(vStrip)));
   vec4 s=tissueTile(ribTile,vStrip/16.613,n);
   float surface=vLayer.x;
   thicknessMM=.017+2.11*surface;
   wetness=.316+.487*(s.b-.357)+.246*(1.-surface);
   diffuseColor.rgb*=.849+.209*s.a+.18*(s.g-.489);
   heightMM=.009*(s.g-.468);
   film=.063+.249*smoothstep(.377,.683,s.b);
   access=vLayer.z;
`,Ls={syrup71:"barleySugar",pork71:"redPork",bloom71:"floret",joint71:"cortex",flanken70:"seared",saw70:"cortex",gravy70:"soyReduction",onion70:"leek",bell70:"capsicum"};function cn(r,e,t){const i=Ls[e];if(t<2){r.roughness=$t[i].roughness[1]+.056;return}const s=i==="cortex",o=e==="pork71"?nn:e==="syrup71"?ln:s?rn:i==="seared"?sn:i==="soyReduction"?an:on;je(r,{id:"pepper-"+e,base:i,maps:{ribTile:s?tn():Qa()},vertDecl:jr+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vStrip=foodOrigin*1000.;vRind=uv;vLayer=freshSurface;",fragDecl:jr,evaluate:o})}const{min:hn,max:un,abs:fn}=Math,Ii=r=>hn(1,un(0,r));function pn(r,e){const t=de(3794103),i=F(t,137,132),s=F(t,49,51),o=F(t,249,238),a=F(t,7,6),h=F(t,17,23),c=F(t,59,66),n=F(t,194,21),l=F(t,61,7),u=F(t,11,9),f=F(t,5,5);for(let p=0,d=0;p<e;p++)for(let m=0;m<e;m++,d+=4){const g=m/e,y=p/e,x=u(g,y),b=a(g,y),v=s(g,y),w=i(g,y),C=o(g,y),z=c(g,y),S=l(g+.011*x,y)*.523+n(g+.017*x,y)*.447+.171*C;r[d]=255*Ii(.53+.259*fn(w)-.193+.311*v+.164*C),r[d+1]=255*Ii(.51+.347*b+.223*h(g,y)+.154*z),r[d+2]=255*Ii(.489+.541*S),r[d+3]=255*Ii(.493+.464*f(g,y)+.227*x+.166*v)}}const dn=()=>le("豆苗叶脉纤维与水膜",384,12.71,pn),Wr=`
 varying vec3 vPea;
 varying vec2 vPeaSt;
 varying vec4 vPeaT;
`,mn=`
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
`,gn=`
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
`,yn=`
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
   food=combineFood(food,${W("oliveYolk")},yolk);
   thicknessMM=mix(1.341+thick*5.296,1.141,yolk);
   heightMM=(.007+.081*yolk)*(tex.r-.411)+.028*(tex.a-.417)*yolk;
   wetness=mix(.816,.459+.471*s+.249*heart,yolk);
   film=mix(.431,.109,yolk)*(.77+.31*tex.g);
   access=vPeaT.z;
`,xn=`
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
`,Bs={blade72:"peaLeaf",sprig72:"peaStem",century72:"amberEgg",consomme72:"clearBroth"};function bn(r,e,t){const i=Bs[e],s=e==="consomme72",o=e==="century72";if(t<2){r.roughness=s?.171:o?.34:.373;return}je(r,{id:"steam-"+e,base:i,maps:{peaTile:dn()},vertDecl:Wr+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPea=foodOrigin*1000.; vPeaT=freshSurface; vPeaSt=uv;",fragDecl:Wr,evaluate:s?xn:o?yn:e==="blade72"?mn:gn,finish:s?`
     // Preserve narrow window reflections over a transparent body.
     diffuseColor.a=clamp(diffuseColor.a+.312*max(max(totalSpecular.r,totalSpecular.g),totalSpecular.b),.046,.819);
   `:""})}const{min:vn,max:Gr,cos:wn,sin:Mn,floor:Hr,ceil:Cn}=Math,Ri=r=>vn(1,Gr(0,r));function zn(r,e){const t=de(880471),i=F(t,13,11),s=F(t,33,26),o=F(t,146,147),a=F(t,237,221),h=F(t,39,13),c=new Float32Array(e*e);for(let n=0;n<218;n++){const l=t()*e,u=t()*e,f=l/e,p=u/e,d=(.221+1.41*t()**3)*e/22.481,m=d*(.427+.587*t()),g=1.28+.467*i(f,p)+.851*t(),y=wn(g),x=Mn(g),b=.487+.51*t(),v=Cn(d*1.274);for(let w=Hr(u)-v;w<=u+v;w++)for(let C=Hr(l)-v;C<=l+v;C++){const z=(C+e)%e,S=(w+e)%e,_=h(z/e,S/e),T=o(z/e,S/e),A=((C-l)*y+(w-u)*x)/d,P=((w-u)*y-(C-l)*x)/m,B=Ri(1.058-A*A-P*P-.353*_-.144*T),I=z+e*S;c[I]=Gr(c[I],b*B**.518)}}for(let n=0,l=0;n<e;n++)for(let u=0;u<e;u++,l+=4){const f=u/e,p=n/e,d=i(f,p),m=s(f,p),g=o(f,p),y=a(f,p),x=h(f,p);r[l]=255*Ri(.5+.28*d+.211*m+.097*g),r[l+1]=255*Ri(.481+.163*g+.178*y+.187*x+.116*m),r[l+2]=255*Ri(.486+.231*m+.142*d+.122*y+.116*g),r[l+3]=255*c[u+e*n]}}const Ds={romaine88:"lettuce",toast88:"toastCrumb",dressing88:"caesarSauce",shave94:"granaChip",grana94:"grana"},Sn=()=>le("罗马生菜与烤面包 · 叶面水分、面筋和气室",512,22.481,zn),Xr=`
   varying vec4 greenInfo;
   varying vec2 greenUV;
   varying vec3 greenMM;
`,_n=`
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
`,kn=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   vec4 finer=texture2D(mealTile,greenUV.yx/11.137);
   float crust=greenInfo.x;
   float damp=greenInfo.y;
   float gas=clamp(max(grain.a,.91*finer.a)+.266*(grain.g-.511),0.,1.);
   float pits=smoothstep(.15,.861,gas)*(1.-crust*.783);
   float fibre=grain.g-.461;
   float brown=grain.r-.482+fibre*.4;
   food=combineFood(food,${W("toastEdge")},crust);
   diffuseColor.rgb*=1.+.427*brown+.239*fibre;
   diffuseColor.rgb*=1.-.457*pits-.17*damp;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.924,.861,.773),crust*grain.b);
   thicknessMM=2.29;
   wetness=.16+.154*grain.b+.593*damp;
   heightMM=.124*fibre+.058*brown-.164*pits+.046*(finer.g-.5);
   film=.114*damp*grain.b;
   meniscusMM=.006*film;
   access=greenInfo.z*(1.-pits*.183);
`,Fn=`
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
`,Tn=`
   vec4 grain=texture2D(mealTile,greenUV/22.481);
   float crystal=smoothstep(.647,.812,grain.g+.107*(grain.b-.45));
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.149*(grain.r-.5)),vec3(1.,.974,.879),crystal*.877);
   wetness=.146+grain.b*.182;
   thicknessMM=max(greenInfo.x,.124);
   heightMM=.037*(grain.g-.5)+.027*crystal;
   film=.048*grain.r;
   meniscusMM=.003*film;
   access=.983;
`,An=`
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
   food=combineFood(food,${W("granaRind")},crust);
   food=combineFood(food,${W("granaChip")},cut);
   diffuseColor.rgb*=.989+shade*(.161+.104*broken)-.139*fault*broken;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.966,.804),.94*grain);
   heightMM=shade*(.032+.033*broken)*(.44+.56*detail)-.047*fault*broken+.025*grain;
   thicknessMM=mix(2.617,6.381,crust);
   wetness=.148+.317*pulp.b+.178*cut-.117*broken;
   film=.124*cut*smoothstep(.381,.694,fine.b);
   meniscusMM=.003*film;
   access=.987-.106*fault*broken;
`;function Ln(r,e,t){const i=Ds[e];if(t!==2){r.roughness=e==="toast88"?.721:e==="dressing88"?.336:.526;return}je(r,{id:"greens-"+e,base:i,maps:{mealTile:Sn()},vertDecl:Xr+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"greenMM=foodOrigin*1000.;greenInfo=freshSurface;greenUV=uv;",fragDecl:Xr,evaluate:{romaine88:_n,toast88:kn,dressing88:Fn,shave94:Tn,grana94:An}[e]})}const{min:Bn,max:Yr,abs:Dn,exp:Pn,round:Jr}=Math,Ps=r=>Yr(0,Bn(1,r));function In(r,e){const t=de(837734),i=F(t,19,27),s=F(t,5,6),o=F(t,112,138),a=F(t,253,217),h=F(t,116,12);for(let c=0,n=0;c<e;c++)for(let l=0;l<e;l++,n+=4){const u=l/e,f=c/e,p=s(u,f),d=i(u,f),m=o(u,f),g=a(u,f),y=h(u,f);r[n]=255*Ps(.491+.244*p+.171*d+.073*m),r[n+1]=255*Ps(.43+.214*m+.184*g+.129*Dn(y)+.071*d),r[n+2]=255*Ps(.441+.318*d+.187*p-.146*m+.127*g),r[n+3]=0}for(let c=0;c<413;c++){const n=t()*e,l=t()*e,u=(.71+1.862*t())*e/421,f=u*(.741+t()*.46),p=.246+.733*t();for(let d=Jr(n-u*2);d<=n+u*2;d++)for(let m=Jr(l-2*f);m<=l+f*2;m++){const g=4*((e+d)%e+e*((e+m)%e)),y=(d-n)**2/(u*u)+(m-l)**2/(f*f);r[g+3]=Yr(r[g+3],255*Pn(-y*.936)*p)}}}const Is={pear87:"pear",blue87:"blueCurd"},Rn=()=>le("果肉砂点、浅水膜与皮孔",512,16.741,In),Zr=`
   varying vec3 pieceUV;
   varying vec4 pomeData;
   varying vec2 flecks;
`,qn=`
   vec4 p=texture2D(mealTile,flecks/16.741);
   float peel=pomeData.x;
   float inner=pomeData.y;
   float torn=pomeData.w;
   float grain=p.g-.502;
   float cell=smoothstep(.517,.81,p.g);
   food=combineFood(food,${W("pearSkin")},peel);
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
`,Un=`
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
`;function En(r,e,t){const i=Is[e];if(t!==2){r.roughness=e==="pear87"?.334:.531;return}je(r,{id:"orchard-"+e,base:i,maps:{mealTile:Rn()},vertDecl:Zr+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"pieceUV=foodOrigin*1000.;pomeData=freshSurface;flecks=uv;",fragDecl:Zr,evaluate:e==="blue87"?Un:qn})}const{min:$n,max:Vn}=Math,qi=r=>$n(1,Vn(0,r));function On(r,e){const t=de(126189),i=F(t,9,4),s=F(t,5,9),o=F(t,4,6),a=F(t,19,22),h=F(t,141),c=F(t,263),n=F(t,103,12),l=F(t,38,7),u=F(t,18,5);for(let f=0,p=0;f<e;f++)for(let d=0;d<e;d++,p+=4){const m=d/e,g=f/e,y=s(m,g),x=i(m,g),b=m+.026*y+.013*x,v=l(b,g),w=n(b,g),C=u(b,g),z=a(m,g),S=h(m,g),_=c(m,g),T=.24*v+.12*w+.25*C+.16*y+.21*x,A=Math.max(0,_*.83+S*.261+y*.143-.718);r[p]=255*qi(.527+.27*o(m,g)+.14*x+.23*z+.061*S),r[p+1]=255*qi(.491+.231*S+.163*_+.143*z+.036*x-.597*A),r[p+2]=255*qi(.523+.714*T+.053*S+.059*_),r[p+3]=255*qi(.373+.241*z+.287*y-.301*v-.147*C+.13*S)}}const Nn=()=>le("拉伸凝乳、乳清与软干酪纤维",512,18.347,On),Rs={mozza:"mozzarella",curd85:"stracciatella"},Kr=`
 varying vec3 milkCoord;
 varying vec2 fibreUV;
 varying vec4 milkState;
`,jn=`
    vec4 t=texture2D(strands,fibreUV/vec2(19.41,14.15));
    vec4 crossTile=texture2D(strands,vec2(milkCoord.x*.625+milkCoord.z*.238,milkCoord.y*.774-milkCoord.z*.12)/16.71);
    float whey=smoothstep(.131,.737,t.a*.64+.36*crossTile.r);
    float shadow=milkState.z,inner=milkState.x;
    float fibres=t.b-.51,cells=crossTile.g-.481;
    food=combineFood(food,${W("stracciatella")},inner*.49);
    diffuseColor.rgb*=.992+.149*fibres+.092*cells+.041*(t.r-.49);
    thicknessMM=milkState.w;
    wetness=.341+.462*whey+.473*milkState.y;
    heightMM=.037*fibres+.014*cells+.019*(t.g-.483);
    film=.511*smoothstep(.271,.872,whey+.136*inner);
    meniscusMM=.002*film;
    access=shadow;
`,Wn=`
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
`;function Gn(r,e,t){const i=Rs[e];if(t!==2){r.roughness=e==="mozza"?.381:.313;return}je(r,{id:"dairy-"+e,base:i,maps:{strands:Nn()},vertDecl:Kr+"attribute vec4 freshSurface;attribute vec3 foodOrigin;",vert:"milkCoord=foodOrigin*1000.;fibreUV=uv;milkState=freshSurface;",fragDecl:Kr,evaluate:e==="mozza"?jn:Wn})}const{min:Hn,max:Qr,abs:Xn}=Math,Ui=r=>Qr(0,Hn(1,r));function Yn(r,e){const t=de(2261943),i=F(t,79,87),s=F(t,232,219),o=F(t,22,31),a=F(t,8,11),h=F(t,4,5),c=F(t,11,59),n=F(t,32,179),l=F(t,9,26),u=F(t,137,128),f=F(t,39,22),p=F(t,13,11);for(let d=0,m=0;d<e;d++)for(let g=0;g<e;g++,m+=4){const y=g/e,x=d/e,b=a(y,x),v=y+.004*b,w=x+.015*h(y,x),C=f(v,w),z=p(y,x),S=s(v,w),_=i(v,w),T=u(y,x),A=.474*l(v,w)+.383*c(v,w)+.178*n(y,w),P=Qr(0,A+.16*n(v,w)-.137)*(.41+.25*z);r[m]=255*Ui(.521+.391*h(y,x)+.23*b+.213*o(v,w)+.136*T),r[m+1]=255*Ui(.417+.319*_+.146*S+.093*T+.186*Xn(_)+.061*A),r[m+2]=255*Ui(.474+.478*A+.118*P+.071*S),r[m+3]=255*Ui(.537+.397*z+.237*C+.087*_)}}const Jn=()=>le("毛豆表皮、豆荚内衬与水膜",512,15.41,Yn),qs={soy96:"soybean",testa96:"testa",hilum96:"groundBean",husk96:"podSkin",suture96:"podSkin",hair96:"pubescence",salt96:"salt"},eo=`
 varying vec3 vSoya;
 varying vec2 vSoyaUv;
 varying vec4 vPod;
`,Zn=`
   vec3 n=normalize(cross(dFdx(vSoya),dFdy(vSoya)));
   vec4 tile=tissueTile(seedTile,vSoya/12.413,n);
   float scar=vPod.x;
   float inside=smoothstep(.173,.73,vPod.w);
   float pore=tile.g-.501;
   float tone=tile.r-.494;
   float cut=step(1.16,vPod.w);
   food=combineFood(food,${W("groundBean")},inside);
   if(cut>.5)diffuseColor.rgb=mix(vec3(.542,.600,.125),vec3(.724,.721,.263),tile.r);
   diffuseColor.rgb*=1.+.196*tone+(.118+.227*inside)*pore-.096*scar;
   thicknessMM=mix(2.31,.877,inside);
   wetness=vPod.y+.337*(tile.a-.46)-.15*scar;
   heightMM=(.018+.044*inside)*pore+.009*tone;
   film=(1.-inside)*.563*smoothstep(.338,.717,tile.a-.483*scar);
   meniscusMM=.0042*film;
   access=vPod.z;
`,Kn=`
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
   food=combineFood(food,${W("podLining")},inner);
   float dye=.22*(t.r-.483)+.149*(b.r-.474)+.143*cell+.092*membrane+.196*inner*membrane;
   diffuseColor.rgb*=1.+dye;
   diffuseColor.rgb+=vec3(.017,.009,.003)*(dry-.691);
   thicknessMM=.61+seam*.37;
   wetness=clamp(vPod.y+.54*(t.a-.51)+.129*inner,0.,1.);
   heightMM=.047*relief+.018*(b.r-.468);
   film=(.239+inner*.247)*smoothstep(.37,.854,t.a+.186*t.g-.077*seam);
   meniscusMM=.0093*film;
   access=vPod.z;
`,Qn=`
   vec4 t=texture2D(seedTile,vec2(vSoya.x*.142,vSoya.z*.186));
   thicknessMM=.217;
   wetness=.16+.61*vPod.y;
   heightMM=.017*(t.g-.463);
   diffuseColor.rgb*=.893+.212*t.r;
   access=clamp(vPod.z,.61,1.);
`;function el(r,e,t){const i=qs[e];if(t!==2){r.roughness=e==="soy96"?.367:.51;return}je(r,{id:"pulse-"+e,base:i,maps:{seedTile:Jn()},vertDecl:eo+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vSoya=foodOrigin*1000.;vPod=freshSurface;vSoyaUv=uv;",fragDecl:eo,evaluate:e==="soy96"?Zn:e==="husk96"||e==="suture96"?Kn:Qn,finish:e==="hair96"?`
     outgoingLight*=.719+.276*abs(dot(normalize(vNormal),normalize(vViewPosition)));
   `:""})}const to={...Ds,...Is,...Rs,...qs,...Bs,...Ls,noodle69:"cellophane",mince69:"brownPork",scallion69:"chive",garlic69:"garlicChip",kiln69:"kiln"},Us=r=>Object.hasOwn(to,r),Ei=r=>Math.min(1,Math.max(0,r));function tl(r,e){const t=de(936347),i=F(t,6,5),s=F(t,87,69),o=F(t,131,119),a=F(t,274,214),h=F(t,24,34),c=F(t,43,53);for(let n=0,l=0;n<e;n++)for(let u=0;u<e;u++,l+=4){const f=u/e,p=n/e,d=i(f,p),m=f+.021*d,g=p-.007*d,y=s(m,g),x=o(m,g),b=a(m,g),v=h(m,g),w=c(m,g);r[l]=255*Ei(.426+.23*v+.177*d+.161*w+.139*y+.077*x),r[l+1]=255*Ei(.521+.126*w+.127*v+.126*b+.218*y+.188*x),r[l+2]=255*Ei(.633+.21*w+.147*y+.136*v-.151*d+.06*b),r[l+3]=255*Ei((x+.317*b+.338*v-.774)*3.187)}}const il=()=>le("铁釉析晶",384,19.83,tl),io=`
 varying vec4 vStock;
 varying vec2 vCord;
 varying vec3 vPot;
`,sl=`
    // The fluid on a strand is a cylinder. Its optical path tapers
    // toward either edge, unlike that of a solid ribbon or sphere.
    float crust=vStock.x;
    food=combineFood(food,${W("caramel")},crust);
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
`,rl=`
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
`,so=`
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
`,ol=`
    vec3 axes=normalize(cross(dFdx(vPot),dFdy(vPot)));
    vec4 grist=tissueTile(teaTile,vPot/16.37,axes);
    float bits=grist.a;
    food=combineFood(food,${W("fat")},bits*.563);
    float pigment=grist.r-.441;
    diffuseColor.rgb*=.884+1.284*pigment;
    diffuseColor.rgb+=bits*vec3(.123,.091,.049);
    access=clamp(vStock.z,.271,1.);
    heightMM=food.surface.z*1.691*(grist.g-.527);
    thicknessMM=1.773-.681*bits;
    wetness=(grist.b-.147)*.876+vStock.y*.667;
    film=smoothstep(.617,.924,grist.b+vStock.y*.287)*.456;
    meniscusMM=.016*film;
`,al=`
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
`;function nl(r,e,t){if(!Us(e))return;if(Object.hasOwn(Ds,e))return Ln(r,e,t);if(Object.hasOwn(Is,e))return En(r,e,t);if(Object.hasOwn(Rs,e))return Gn(r,e,t);if(Object.hasOwn(qs,e))return el(r,e,t);if(Object.hasOwn(Bs,e))return bn(r,e,t);if(Object.hasOwn(Ls,e))return cn(r,e,t);if(r.envMapIntensity=1.01,t!==2){r.roughness=e==="noodle69"?.279:e==="kiln69"?.321:.419;return}const[i,s]={noodle69:[sl,$r],mince69:[ol,Er],scallion69:[so,Bi],garlic69:[so,Bi],kiln69:[al,il]}[e];je(r,{id:"simmer-"+e,base:to[e],maps:{teaTile:s()},vertDecl:io+"attribute vec4 freshSurface; attribute vec3 foodOrigin;",vert:"vPot=foodOrigin*1000.; vStock=freshSurface; vCord=uv;",fragDecl:io,evaluate:i,finish:e==="noodle69"?rl:""})}const{max:ll,min:cl,exp:hl}=Math,st=r=>cl(1,ll(0,r)),$i=r=>hl(-r*r);let Es;function ul(){if(Es)return Es;const r=512,e=new Uint8Array(r*r*4);for(let i=0,s=0;i<r;i++)for(let o=0;o<r;o++,s+=4){const a=(o/r-.5)/.439,h=(i/r-.5)/.439,c=M(a*2.337,h*1.94,1.114),n=M(37*a,41*h,3.716),l=M(113*a,98*h,5.71),u=M(11.347*a,13.7*h,2.638),f=M(64*a,72*h,4.591),p=a+.217*h-.159*h*h+.013*n+.067*u+.079*c,d=h+.56*a-.296*a*a+.041*u+.119*c,m=M(6.917*p,23.41*(d+.63*p*p-.171*p*d),.961),g=M(13*p,51*(d+.21*p*p+.134*p*h),5.89),y=a+.224*h-.517+.277*(h+.16)**2+.043*c+.029*u+.009*n+.004*l,x=h-.706+.077*a+.27*a*a+.061*c+.068*u+.017*n,b=$i(y/.012)*st(.383+1.16*h+.91*c+.441*u+.821*n),v=$i(x/.008)*st(.631-.811*a+.491*u+.61*f),w=st(.331+.491*u+.813*n+.731*f+.577*l),C=a+.413*h+.171*a*a+.39+.167*u+.091*c+.024*n,z=$i(C/.014)*st(.527+.711*a+.51*h+.821*c+.713*u+.971*n),S=b+v+.746*z+$i(y/.059)*st(.249+.331*h+.246*c)*w,_=st((m+.79*g+.581*l-.543)*1.981);e[s]=255*st(.507+.167*c+.119*u+.136*m+.059*g+.071*l-.271*S),e[s+1]=255*st(.072*w+.971*S),e[s+2]=255*w,e[s+3]=255*st(.239+.117*m+.054*g+.163*f+.413*_+.227*u)}const t=new q(e,r,r);return t.anisotropy=1,t.minFilter=1008,t.magFilter=1006,t.generateMipmaps=t.needsUpdate=t.userData.shared=!0,Es=t}function fl(r,e,t){if(!["maiMince","wonton"].includes(e)||t<1)return;const i=e==="wonton",s=t===2,o=i?$r():Er(),a=`varying vec4 coating; varying vec3 sampleMM; varying vec3 axisMM; varying vec3 axisU,axisV;
`+(i?"":`varying vec4 tissue; varying vec2 prawnUV; varying float pressHeight;
`),h=`
    vec4 fleck=tissueTile(structureMap,sampleMM/${o.userData.period.toFixed(4)},axisMM);
    vec3 bodyGrain=vec3(0.),dropGrain=vec3(0.);
    ${s?"slopeFields(reliefMap,sampleMM/"+o.userData.period.toFixed(4)+",axisMM,bodyGrain,dropGrain);":""}
    mat3 toView=mat3(axisU,axisV,cross(axisU,axisV));
    float damp=coating.z;
 `,c=h+`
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
 `,n=h+`
    float prawn=smoothstep(.089,.937,coating.x),rind=coating.y,brown=coating.w;
    float fat=tissue.x,blade=tissue.y,broken=tissue.z,openFace=clamp(blade+broken,0.,1.);
    float muscle=clamp(1.-prawn-fat-brown,0.,1.);
    food=combineFood(food,${W("cutPork")},openFace);
    food=combineFood(food,${W("fat")},fat);
    food=combineFood(food,${W("shiitake")},brown);
    food=combineFood(food,${W("prawn")},prawn);
    vec4 strand=vec4(.5,0.,.3,.3);
    ${s?`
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
 `;je(r,{id:e+t,base:i?"noodle":"pork",vertDecl:`attribute vec4 steam65;
`+(s?`attribute vec3 foodOrigin;
`:"")+(i?"":`attribute vec4 filling65;attribute float leanHeight;
`)+a,vert:"coating=steam65; sampleMM="+(s?"foodOrigin":"position")+"*1000.; axisMM=normal; axisU=normalize(normalMatrix[0]); axisV=normalize(normalMatrix[1]);"+(i?"":"tissue=filling65; prawnUV=uv; pressHeight=leanHeight;"),fragDecl:a,evaluate:i?c:n,maps:s?{structureMap:o,reliefMap:$a(o),...i?{}:{cellMap:ul()}}:{structureMap:o}})}const{min:pl,max:$s,exp:ro}=Math;let me;const dt=640;function dl(){const r=new Uint8Array(4*dt*dt),e=t=>pl(1,$s(0,t))*255;for(let t=0,i=0;t<dt;t++)for(let s=0;s<dt;s++){const o=17.34*s/dt,a=17.34*t/dt,h=M(1.07*o,1.16*a,9.13),c=M(3.39*o,3.217*a,13.743),n=M(7.89*o,7.13*a,3.775),l=M(16.21*o,16.33*a,23.971),u=.41*h+.57*c+.181*n,f=.68*n+.641*l,p=$s(0,u-.081),d=ro(-((u-.382)**2)*61),m=$s(0,-f-.49),g=ro(-((u+.437)**2)*46),y=M(.717*o,.99*a,5.786),x=.373*y+.317*u+.241*f;r[i++]=e(.469+.11*h+.128*c+.149*n+.137*l-.417*m+.242*p-.031*d),r[i++]=e(.5+.121*h+.193*c+.296*n+.19*l-.133*m+.227*p-.184*d),r[i++]=e(.444+.367*y-.181*u-.339*p+.194*g+.263*l),r[i++]=e(.263+.514*x+.373*l+.317*p)}return r}function ml(r){return me||(me=new q(dl(),dt,dt),me.generateMipmaps=me.needsUpdate=me.userData.shared=!0,me.wrapS=me.wrapT=1002,me.magFilter=1006,me.minFilter=1008,me.anisotropy=4,me)}const oo=r=>r==="puree91"||r==="hull91"||r==="pea91";function gl(r,e,t){const i=e==="virgin91",s=e==="hull91",o=e==="pea91";if(t<2||!(i||oo(e)))return;i||(r.map=r.bumpMap=ml());const a=r.onBeforeCompile;r.onBeforeCompile=h=>{a(h),h.vertexShader=`attribute vec4 meal91; varying vec4 mealV91;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mealV91=meal91;`),h.fragmentShader=`varying vec4 mealV91;
`+h.fragmentShader,h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",i?`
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
       `+(o||s?`
          diffuseColor.rgb*=.99+.086*seeds91.r-.039*seeds91.a;
       `:`
          diffuseColor.rgb*=vec3(1.016,.993,.966);
          diffuseColor.rgb+=vec3(.064,.038,.016)*pearl91*rough91;
       `))},r.customProgramCacheKey=()=>"91/"+e}let ge;const{max:ao,min:yl,exp:xl}=Math;function bl(){if(ge)return ge;const r=512,e=new Uint8Array(r*r*4),t=i=>255*yl(1,ao(0,i));for(let i=0,s=0;s<r;s++)for(let o=0;o<r;o++){const a=o*.073,h=s*.073,c=M(a*.47,h*.44,9.8),n=M(a*1.471,h*1.711,6.13),l=M(3.4*a,3.8*h,13.91),u=M(6.3*a,6.51*h,8.61),f=M(a*5.54+h*.81,h*1.16,7.17),p=.861*n+.394*l,d=ao(0,p-.617)*4.61,m=xl(-((p-.541)**2)*81.4);e[i++]=t(.527+.117*n+.21*l+.139*u+.136*f+.193*m-.831*d),e[i++]=t(.571+.421*c+.213*n+.138*u-.59*d),e[i++]=t(.537+.223*n+.29*f+.195*l+.143*u),e[i++]=t(.503+.36*l+.14*u+.23*n-.128*c)}return ge=new q(e,r,r),ge.wrapS=ge.wrapT=1002,ge.generateMipmaps=ge.needsUpdate=ge.userData.shared=!0,ge.minFilter=1008,ge.magFilter=1006,ge.anisotropy=4,ge}function vl(r,e,t){if(!["curd","silkTofu","goma"].includes(e)||t<2)return;const i=r.onBeforeCompile;r.map=r.bumpMap=bl(),r.bumpScale=e==="goma"?21e-6:e==="curd"?91e-6:43e-6,r.onBeforeCompile=s=>{i(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
       vec4 curd48=texture2D(map,vMapUv);
       float milk48=smoothstep(.079,.864,curd48.g);
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       diffuseColor.rgb*=${e==="goma"?"vec3(.942)+.137*curd48.g":e==="curd"?"vec3(.916,.907,.899)+.111*curd48.g+.061*curd48.b":"vec3(.966)+.057*curd48.g"};
   `)},r.customProgramCacheKey=()=>"kuzu01"+e}const{min:wl,max:no,exp:Ml}=Math;let Vs;function Cl(){if(Vs)return Vs;const r=768,e=new Uint8Array(r*r*4),t=s=>255*no(0,wl(1,s));for(let s=0,o=0;s<r;s++)for(let a=0;a<r;a++){const h=a*.0721,c=s*.0721,n=M(h*.23,c*.41,17.532),l=M(h*.61,c*.554,3.117),u=M(.76*h+.921*c+.341*l,2.567*c-2.893*h,24.811),f=M(h*2.83+.72*l,c*3.161+n*.574,47.793),p=M(h*5.17,c*5.79,16.94),d=.773*f+.461*p+.171*u,m=Ml(-((d-.467)**2)*64),g=no(0,d-.502)*2.243,y=.136*n+.221*l+.184*u+.127*f+.113*p;e[o++]=t(.475+.639*y+.157*m-.447*g+.141*f+.115*p),e[o++]=t(.486+y-.377*g+.151*p+.123*u),e[o++]=t(.503+.321*u+.186*f+.113*l+.24*n),e[o++]=t(.566+.247*n-.177*u+.416*f+.144*p-.57*g)}const i=Vs=new q(e,r,r);return i.wrapS=i.wrapT=1002,i.magFilter=1006,i.minFilter=1008,i.anisotropy=4,i.generateMipmaps=i.needsUpdate=i.userData.shared=!0,i}function zl(r,e,t){const i=e==="pan68",s=e==="pulp68"||e==="loBak",o=e==="malt68",a=e==="shred68"||e==="turnipSilk";if(t<2||!i&&!s&&!o&&!a)return;const h=e==="loBak",c=r.onBeforeCompile;r.map=r.bumpMap=Cl(),r.envMapIntensity=o?1.66:1.152,r.onBeforeCompile=n=>{c(n),h&&(n.vertexShader=`varying vec3 localBak;attribute vec4 section68; varying vec4 fibre68;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localBak=position*1000.;fibre68=section68;`),n.fragmentShader=`varying vec3 localBak; varying vec4 fibre68;
`+n.fragmentShader),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      vec4 skin68=texture2D(map,vMapUv);
      float fat68=smoothstep(.137,.844,skin68.a);
      ${h?`
         float mark68=smoothstep(5.71,7.73,abs(localBak.y));
         vec4 contact68=texture2D(map,localBak.xz*.02278+vec2(.417,.113));
         skin68=mix(skin68,contact68,mark68*.93);
         fat68=mix(fat68,smoothstep(.17,.82,contact68.a),mark68);
      `:""}
   `).replace("#include <color_fragment>",`
      #include <color_fragment>
      ${i?`
         float burn68=(skin68.g-.531)*.92 + (skin68.b-.451)*.41;
         float heat68=clamp(1.04-diffuseColor.g,0.,1.);
         float tint68=clamp((.761-heat68)*.476+.67,.706,1.);
         diffuseColor.rgb *= exp2(vec3(1.043,2.43,2.833)*burn68*tint68);
         diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.883,.73,.489),
            smoothstep(.64,.999,skin68.b)*(.957-heat68*.88));
         diffuseColor.rgb=min(diffuseColor.rgb,vec3(.996,.849,.689));
      `:o?`
         diffuseColor.rgb*=.913+.147*skin68.b;
      `:`
         diffuseColor.rgb*=vec3(.86,.852,.85)+.113*skin68.g+.14*skin68.b;
         diffuseColor.rgb+=vec3(.061,.056,.057)*smoothstep(.692,.874,skin68.b);
         ${h?`
            float cooked68=smoothstep(.067,.514,diffuseColor.r-diffuseColor.b)*mark68;
            diffuseColor.rgb*=exp2(vec3(.957,2.63,3.016)*(skin68.g-.523)*cooked68);
            diffuseColor.rgb*=vec3(1.,.986,.972);
            diffuseColor.rgb+=vec3(.034,.026,.013)*skin68.b*(1.-mark68);
            diffuseColor.rgb=min(diffuseColor.rgb,vec3(.957,.867,.775));
         `:""}
      `}
   `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=roughness*mix(${i?1.29:1.15},${i?.516:.747},fat68);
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
      ${i?`
         outgoingLight+=beam68*(.243+.885*fat68+.286*rim68)*fat68+.024*rim68;
      `:o?`
         outgoingLight+=beam68*(1.267+.714*fat68)+.134*rim68;
      `:`
         outgoingLight=mix(outgoingLight,diffuseColor.rgb,.171+.176*rim68);
         outgoingLight+=beam68*(.446+1.373*fat68)+.092*rim68;
      `}
      #include <opaque_fragment>
   `)},r.customProgramCacheKey=()=>"qy_pan68_v1"+e}let ye;function Sl(){if(ye)return ye;const r=768,e=r*r,t=new Uint8Array(e*4),i=new Float32Array(e),s=ie(77348);for(let o=0;o<887;o++){const a=s(0,r),h=s(0,r),c=2.03+s()**2.217*19.706,n=s(.553,1.382),l=s(-.57,.56),u=s(.233,.81),f=s(.481,1.314),p=Math.ceil(2.61*c);for(let d=(h|0)-p;d<=h+p;d++)for(let m=(a|0)-p;m<=a+p;m++){const g=(m-a+.27*(d-h))/c,y=(d-h)/c,x=ci(g+l*y,y*n);if(x>1.391)continue;const b=(d+r)%r*r+(m+r)%r,v=1.207-x+.119*H(4.11*g+2.3*y)+.087*N(-3.43*g+8.14*y);i[b]=V(i[b],f*U(v/u))}}for(let o=0,a=0;o<r;o++)for(let h=0;h<r;h++,a++){const c=h/r*43.171,n=o/r*37.24,l=M(.47*c,.459*n,8.417),u=M(3.74*c,3.31*n,5.17),f=M(c*7.877,n*7.297,.914),p=M(c*1.74,n*1.59,7.931),d=M(c*.186,n*.21,1.113),m=c+.173*p+.316*l+.111*H(n*.443),y=(n+.093*p+.329*d+.217*l+.107*N(c*.316))/1.293,x=y-Math.floor(y),b=m/1.813+Math.floor(y)*.5+.197*p+.391*Te(V(0,1-(2*x-1)**2)),v=b-Math.floor(b),w=ni(-((v-.813)**2)*119)*N(Gt*x),C=L(i[a]+i[a]*(.24*f+.31*p+.113*u)-.127*p+.077*u+.217*l),z=.39+.233*w+.217*l+.219*p+.19*f+.194*u+.074*C,S=c+.712*N(n*.448)+.31*N(c*.576+n*.231)+.052*p+.157*l,_=M(4.83*S,n*.614,8.37),T=rt(H(S*3.147+.726*l))**9,A=.527+.236*_+.221*M(1.18*S,n*.591,2.091)+.161*u+.177*f-.187*T;t[4*a]=255*L(z),t[4*a+1]=255*C,t[4*a+2]=255*L(A),t[4*a+3]=255*L(.548+.236*u+.311*f+.187*l+.187*p-.114*T)}return ye=new q(t,r,r),ye.anisotropy=4,ye.needsUpdate=ye.generateMipmaps=ye.userData.shared=!0,ye.wrapS=ye.wrapT=1002,ye.magFilter=1006,ye.minFilter=1008,ye}function _l(r,e,t){const i=e==="garoupaWrap"?0:["garoupa","fishFlake","fishStock","chive64","fishRib"].indexOf(e);if(i<0||t<2)return;const s=r.onBeforeCompile;r.map=r.bumpMap=Sl(),r.envMapIntensity=[1.241,1.176,1.397,1.19,1.043][i],r.onBeforeCompile=o=>{s(o);const a=[.963,1.93,1.217,.467,.631][i],h=i===0?`
       float det=1.-smoothstep(.392,.836,diffuseColor.r);
       vec3 patches=mix(vec3(.33,.297,.311),vec3(.023,.012,.007),det*.951);
       float contrast=smoothstep(.066,.846,scale64.g);
       diffuseColor.rgb*=vec3(.987,.971,.993);
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*patches,contrast);
       diffuseColor.rgb+=vec3(.179,.163,.141)*smoothstep(.553,.986,scale64.r)*smoothstep(.163,.761,scale64.a);
       diffuseColor.rgb*=.763+.124*scale64.a+.387*scale64.r;
   `:i===1?`
       diffuseColor.rgb*=vec3(.691,.643,.621)+vec3(.341,.371,.391)*scale64.b;
       diffuseColor.rgb+=vec3(.129,.117,.104)*smoothstep(.516,.834,scale64.b);
   `:"diffuseColor.rgb*=.879+.245*scale64.a;";o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
      vec4 scale64=texture2D(map,vMapUv);
   `+h).replace("#include <roughnessmap_fragment>",`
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
      outgoingLight+=(spec64*(.617+.561*scale64.a+.111*scale64.b)+.137*grazing64)*${a.toFixed(3)};
      ${i===1?`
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
   `)},r.customProgramCacheKey=()=>"qy_garoupa_v3_"+i}const mt=256;let xe;function kl(){if(xe)return xe;let r=862419;const e=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=mt*mt,i=new Uint8Array(4*t);function s(n){const l=Float32Array.from({length:n*n},e),u=new Float32Array(t);for(let f=0,p=0;f<mt;f++){const d=f*n/mt,m=d|0,g=d-m,y=g*g*(3-2*g),x=m*n,b=(m+1)%n*n;for(let v=0;v<mt;v++,p++){const w=v*n/mt,C=w|0,z=w-C,S=z*z*(3-2*z),_=(C+1)%n;u[p]=(l[x+C]*(1-S)+S*l[x+_])*(1-y)+(l[b+C]*(1-S)+S*l[b+_])*y}}return u}const o=s(7),a=s(18),h=s(47),c=s(106);for(let n=0,l=0;n<t;n++,l+=4){const u=o[n],f=a[n],p=h[n],d=c[n],m=e();i[l]=255*(.19*u+.34*f+.188*p+.213*d+.069*m),i[l+1]=255*(.32*u+.434*f+.176*p+.07*d),i[l+2]=255*(.31*u+.171*f+.357*p+.162*d),i[l+3]=255*(.17*f+.216*p+.22*d+.394*m)}return xe=new q(i,mt,mt),xe.name="蒸气凝结与淀粉薄膜",xe.generateMipmaps=xe.needsUpdate=xe.userData.shared=!0,xe.minFilter=1008,xe.magFilter=1006,xe.wrapS=xe.wrapT=1e3,xe}const lo={chengFen:34e-6,haMeat:49e-6,haMince:87e-6,bambooShoot:51e-6,shahe:39e-6,prawn66:53e-6,soy66:11e-6};function Fl(r,e,t){if(t<2||!Object.hasOwn(lo,e))return;const i=e==="shahe",s=i||e==="chengFen",o=e==="haMeat"||e==="prawn66",a=e==="soy66",h=i?"vec2(1.53,4.71)":e==="prawn66"?"vec2(1.69,1.84)":"vec2(1.)";r.bumpScale=lo[e],r.map=r.bumpMap=kl(),r.envMapIntensity=a?1.08:s?.756:o?.813:.613;const c=r.onBeforeCompile;r.onBeforeCompile=n=>{if(c(n),n.vertexShader=n.vertexShader.replace("#include <uv_vertex>",`
       #include <uv_vertex>
       vMapUv*=${h};
       vBumpMapUv*=${h};
    `),s){const l=i?"vec3(.00157,.010,.0)":"vec3(.0,.012,-.00176)",u=i?"vec3(.52,1.,.09)":"vec3(.42,1.,1.)";n.vertexShader=`varying vec3 diffuseGel;
`+n.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          diffuseGel=normalMatrix*((position-${l})*${u}+vec3(0.,.001,0.));
       `),n.fragmentShader=`varying vec3 diffuseGel;
`+n.fragmentShader.replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          #if NUM_DIR_LIGHTS > 0
             vec3 gelN=diffuseGel*inversesqrt(max(dot(diffuseGel,diffuseGel),.0000001));
             float incidence=dot(gelN,directionalLights[0].direction);
             float softFalloff=(.452+incidence*.622+.115*incidence*incidence);
             vec3 glow=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI*softFalloff;
             glow*=vec3(1.,.946,.882);
             float weight=${i?".313":".472"}-.119*chalk;
             reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,glow,weight);
          #endif
       `)}n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
       vec4 mist=texture2D(map,vMapUv);
       float steamWet=smoothstep(.417,.724,mist.b);
       float chalk=mist.g-.50;
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${s?`
         diffuseColor.rgb*=1.+.142*chalk+.068*(mist.a-.51);
         float filmDye=smoothstep(.183,.56,diffuseColor.r-diffuseColor.b);
         steamWet=max(steamWet,filmDye*.62);
       `:o?`
         float blush=smoothstep(.24,.618,diffuseColor.r-diffuseColor.g);
         diffuseColor.gb*=1.+blush*(.31*chalk+.204*(mist.a-.51));
         diffuseColor.rgb*=1.+.084*chalk+.106*(mist.a-.5);
         if(vMapUv.y>15.){
            float flake=smoothstep(.404,.71,mist.r);
            diffuseColor.rgb*=vec3(.898,.862,.845)+.117*mist.g+.139*flake+.163*chalk;
         }
       `:a?"diffuseColor.rgb*=.964+.068*mist.g;":e==="haMince"?`
         float curd=smoothstep(.377,.651,mist.g+.241*(mist.r-.491));
         vec3 meal=mix(vec3(.917,.824,.742),vec3(1.023,1.026,.994),curd);
         diffuseColor.rgb*=meal*(.805+.186*mist.a+.221*mist.b);
       `:"diffuseColor.rgb*=.837+.168*mist.a+.163*mist.g;"} 
    `).replace("#include <roughnessmap_fragment>",`
       float roughnessFactor=roughness+.083*chalk-${a?".051":s?".135":".103"}*steamWet;
    `).replace("#include <opaque_fragment>",`
       vec3 towards=normalize(vViewPosition);
       float graze=1.-clamp(abs(dot(towards,normal)),0.,1.);
       graze*=graze;
       ${s||o?`
         // Preserve the light level and cast shadows. The thin side
         // facing away from the key accepts a little warm through-light.
         #if NUM_DIR_LIGHTS > 0
            float transmitted=smoothstep(-.12,.923,-dot(directionalLights[0].direction,normal));
            vec3 gelWarm=vec3(1.,.794,.595)*directionalLights[0].color;
            // Only a few areas of the skin hold enough condensate to
            // reflect the key as a tighter lobe. Respect the key colour.
            ${s?`
               vec3 hWet=normalize(towards+directionalLights[0].direction);
               float specWet=max(dot(normal,hWet),0.);
               float catchWet=exp2(197.*(specWet-1.));
               outgoingLight+=directionalLights[0].color*catchWet*(.042+.191*steamWet);
            `:""}
            outgoingLight+=gelWarm*diffuseColor.rgb*transmitted*
              (${s?".036":".019"}+.043*graze)*(.97-.55*chalk);
         #endif
         outgoingLight+=graze*diffuseColor.rgb*vec3(.061,.054,.042);
       `:""}
       #ifdef ISLE_DINING
          vec3 reflected=(vec4(reflect(-towards,normal),0.)*viewMatrix).xyz;
          outgoingLight+=buffetFilm(reflected,roughnessFactor)*
             ${a?"(.417+.57*graze)":s?"(.233+.517*steamWet+.487*graze)":o?"(.102+.146*steamWet+.155*graze)":"(.106+.11*graze)"};
       #endif
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"steam_window_v2_"+e}let be;function Tl(){if(be)return be;const r=512,e=new Uint8Array(r*r*4);for(let t=0,i=0;t<r;t++)for(let s=0;s<r;s++,i+=4){const o=.0713*s,a=.0691*t,h=M(o*4.134,a*4.246,3.477),c=M(o*.233,a*.291,5.664),n=M(o*.856,a*.917,2.736),l=M(o*.343,a*.49,12.174),u=1-L(rt(l-.167)*11.281),f=.463*h+.273*c+.259*n;e[i]=255*L(.577+f*.414-.221*u+.108*n),e[i+1]=255*L(.379+.354*c+.276*n+.241*h+.161*u),e[i+2]=255*L(.214+c*.477+h*.468+.114*u),e[i+3]=255*L(.517+l*.576+.328*h)}return be=new q(e,r,r),be.wrapT=be.wrapS=1e3,be.generateMipmaps=be.needsUpdate=be.userData.shared=!0,be.magFilter=1006,be.minFilter=1008,be.anisotropy=4,be}function Al(r,e,t){if(t<2||!["confitGarlic","potatoRind","potatoFlour","garlicCoat"].includes(e))return;const i=e==="potatoRind",s=e==="potatoFlour",o=e==="confitGarlic",a=r.onBeforeCompile;r.map=r.bumpMap=Tl(),r.bumpScale=i?277e-6:s?371e-6:o?61e-6:154e-6,r.onBeforeCompile=h=>{a(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
       vec4 skin38=texture2D(map,vMapUv);
       float toast38=smoothstep(.481,.887,skin38.g);
       float flame38=smoothstep(.291,.79,skin38.b);
       `+(i?`
          diffuseColor.rgb*=mix(vec3(1.23,1.09,.87),vec3(.281,.133,.094),.817*toast38+.341*flame38);
       `:s?`
          diffuseColor.rgb*=vec3(1.026,1.021,.947)*(.821+.248*skin38.r+.137*skin38.a);
       `:o?`
          float f38=sin(11.3*vFlow.z+.83*vFlow.x+2.643*sin(.332*vFlow.x)+cos(.31*vFlow.z-.18*vFlow.x));
          float stripe38=pow(max(0.,f38),6.)*smoothstep(.384,.779,skin38.a);
          diffuseColor.rgb*=vec3(1.062,1.042,.837)*(.953+.098*skin38.a+.164*stripe38);
       `:"diffuseColor.rgb*=.876+.176*skin38.g+.104*skin38.a;")).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(i?".21+.096*skin38.a+.217*toast38":o?".143+.046*skin38.a":s?".437+.191*skin38.a":".246+.116*skin38.a")+";").replace("#include <opaque_fragment>",i?`
           outgoingLight-=milk.x*(.264+.61*edge)*spec*toast38;
           #include <opaque_fragment>
       `:o?`
           vec3 h38=normalize(vec3(-.291,.761,.584));
           float sparkle38=pow(max(0.,dot(rv,h38)),121.);
           float light38=exp2(-abs(rv.x-.511+rv.z*.145)*57.)*smoothstep(.236,.586,rv.y);
           float tube38=exp2(-abs(rv.y-.791+.136*rv.x)*71.);
           outgoingLight+=vec3(1.,.951,.84)*(.813*sparkle38+.777*light38+.918*tube38)*(.581+.522*skin38.a);
           #include <opaque_fragment>
       `:"#include <opaque_fragment>")},r.customProgramCacheKey=()=>"qy_38_rosemary_"+e}let Vi;function Ll(){if(Vi)return Vi;const r=768,e=r*r,t=ie(788),i=new Float32Array(e),s=new Float32Array(e),o=new Float32Array(e);for(let c=0;c<6387;c++){const n=t(0,r),l=t(0,r),u=1.31+24*t()**7,f=u*t(.49,1.11),p=t()>.369,d=t(.168,.967);for(let m=Math.floor(l-f*1.31);m<l+f*1.31;m++)for(let g=Math.floor(n-u*1.31);g<n+u*1.31;g++){const y=(g+r)%r+(m+r)%r*r,x=((g-n)/u)**2+((m-l)/f)**2;if(x>1.513)continue;const b=Math.pow(V(0,1-x),.613);i[y]+=d*b*(p?.66:-.5),s[y]=V(s[y],d*ni(-rt(x-.925)*6.114)),o[y]=V(o[y],b*d)}}const a=new Uint8Array(4*e);for(let c=0,n=0;c<r;c++)for(let l=0;l<r;l++,n++){const u=l*.0692,f=c*.0692,p=M(.521*u,.617*f,3.711),d=M(1.176*u,1.046*f,4.411),m=M(4.587*u,5.014*f,2.711);a[4*n]=255*L(.53+.562*i[n]+.103*s[n]+.211*p+.116*d+.077*m),a[4*n+1]=255*L(.377+.552*o[n]+.296*p+.183*d+.137*m),a[4*n+2]=255*L(.523+.268*m+.186*d+.137*o[n]-.391*s[n]),a[4*n+3]=255*L(.483+.278*p+.244*d+.177*m+.28*s[n])}const h=Vi=new q(a,r,r);return h.wrapS=h.wrapT=1e3,h.generateMipmaps=h.userData.shared=h.needsUpdate=!0,h.magFilter=1006,h.minFilter=1008,h.anisotropy=4,Vi}function Bl(r,e,t){if(!["gruyere","stringCheese","bechamel","floret","brassica"].includes(e)||t<2)return;const i=e==="gruyere",s=e==="floret",o=e==="brassica",a=r.onBeforeCompile;r.map=r.bumpMap=Ll(),r.bumpScale=i?336e-6:s?312e-6:o?118e-6:45e-6,r.onBeforeCompile=h=>{a(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
       vec4 foam38=texture2D(map,vMapUv);
       float oil38=foam38.b;
       float roast38=smoothstep(.64,.946,foam38.g);
       `+(i?`
          diffuseColor.rgb*=mix(vec3(1.082,1.111,1.061),vec3(.307,.119,.083),roast38);
          diffuseColor.rgb*=.834+.318*foam38.r+.079*foam38.a;
       `:s?`
          diffuseColor.rgb*=vec3(1.041,.991,.937)*(.732+.387*foam38.r+.196*foam38.b);
       `:o?`
          float fibre38=.5+.5*cos(vFlow.z*16.171+.381*vFlow.y+.371*vFlow.x);
          diffuseColor.rgb*=vec3(.973,1.01,1.016)*(.914+.066*fibre38+.082*foam38.a);
       `:`
          diffuseColor.rgb*=vec3(1.046,1.054,1.056)*(.937+.072*foam38.r+.033*foam38.b);
       `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(i?".135+.087*roast38+.09*foam38.b":s?".233+.147*foam38.g":o?".247+.054*foam38.a":".146+.052*foam38.a")+";").replace("#include <opaque_fragment>",`
          float edge38=exp2(-abs(rv.y-.614+rv.x*.181)*61.);
          float heat38=pow(max(0.,dot(rv,normalize(vec3(.427,.933,.325)))),118.);
          float line38=exp2(-abs(rv.x-.463+rv.z*.163)*44.)*smoothstep(.233,.739,rv.y);
          outgoingLight+=vec3(1.,.891,.781)*(.51*edge38+.83*heat38+.631*line38)*(.288+.788*oil38)*`+(i?".937":s||o?".293":".651")+`;
          #include <opaque_fragment>
       `)},r.customProgramCacheKey=()=>"isle38-gratin-"+e}let Os,Ns;function Dl(r){if(r&&Os)return Os;if(!r&&Ns)return Ns;const e=384,t=ie(1935),i=new Uint8Array(e*e*4),s=new Float32Array(e*e),o=new Float32Array(e*e);for(let h=0;h<1676;h++){const c=t(0,e),n=t(0,e),l=.51+5.83*t()**4,u=l*1.41,f=t(.337,1.117);for(let p=Math.floor(n-u);p<=n+u;p++)for(let d=Math.floor(c-u);d<=c+u;d++){const m=(d+e)%e+e*((p+e)%e),g=Te((d-c)**2+(p-n)**2)/l;s[m]=V(s[m],f*U((1-g)*3.441)),o[m]=V(o[m],ni(-(((g-.794)*6.12)**2)))}}for(let h=0,c=0;h<e;h++)for(let n=0;n<e;n++,c++){const l=n*.0961,u=h*.0961,f=M(l*.223,u*.214,9.48),p=M(l*.642,u*.529,17.121),d=M(2.437*l,2.776*u,1.312),m=L(.417+.33*p+.317*d+.31*f),g=u+.067*N(l*1.64+.431*u)+.521*f,y=M(l*.211,g*2.06,16.123),x=M(l*.437,g*7.714,2.483);i[c*4]=255*L(r?.457+.348*y+.323*x+.173*d:.498+.225*f+.122*p+.111*d+.33*s[c]-.121*o[c]),i[c*4+1]=255*L(r?.474+.352*x+.381*y+.172*p:.327+.347*p+.284*f+.157*d),i[c*4+2]=255*L(r?.417+.441*p+.183*y+s[c]*.226:s[c]),i[c*4+3]=255*m}const a=new q(i,e,e);return a.wrapS=a.wrapT=1e3,a.minFilter=1008,a.magFilter=1006,a.userData.shared=a.generateMipmaps=a.needsUpdate=!0,a.anisotropy=4,r?Os=a:Ns=a,a}function Pl(r,e,t){if(!["couscous","lambJus","lamb","lambCore","apricot","onion","terracotta"].includes(e)||t<2)return;const i=r.onBeforeCompile,s=e==="lamb"||e==="lambCore",o=e==="terracotta",a=e==="apricot",h=e==="couscous";r.map=r.bumpMap=Dl(s),r.onBeforeCompile=c=>{i(c),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 base38=texture2D(map,vMapUv);
       float jus38=base38.b;
       float saffron38=base38.g;
    `+(s?`
       diffuseColor.rgb*=vec3(1.022,.973,.976)*(.427+.684*saffron38+.413*base38.r+.187*base38.a);
       diffuseColor.rgb*=mix(vec3(.642,.547,.472),vec3(1.153,1.068,1.024),smoothstep(.053,.641,base38.r));
    `:h?`
       float moisture38=smoothstep(.096,.571,.647-vColor.g);
       diffuseColor.rgb*=vec3(1.034,1.071,1.054)*(.811+.239*saffron38+.319*base38.a+.136*base38.b);
    `:o?`
       float kiln38=smoothstep(.571,.944,saffron38);
       diffuseColor.rgb*=mix(vec3(1.063),vec3(.714,.615,.677),kiln38);
       diffuseColor.rgb*=.915+.142*base38.a+.116*base38.r;
    `:a?`
       diffuseColor.rgb*=vec3(1.091,1.042,1.)*(.687+.426*saffron38+.293*base38.a+.171*jus38);
    `:`
       diffuseColor.rgb*=vec3(1.121,1.021,.974)*(.682+.563*saffron38+.232*base38.a+.496*jus38);
    `)).replace("#include <roughnessmap_fragment>","float roughnessFactor="+(s?".136+.132*base38.a+.062*(1.-jus38)":h?".349-.19*moisture38+.053*saffron38":o?".158+.121*base38.r":".113+.082*saffron38+.036*base38.a")+";").replace("#include <opaque_fragment>",`
       float window38=exp2(-abs(rv.x-.518+rv.y*.227)*84.)*smoothstep(.223,.661,rv.y);
       float low38=pow(max(0.,dot(rv,normalize(vec3(-.367,.512,.61)))),95.);
       float led38=exp2(-abs(rv.y-.462-rv.z*.281)*117.);
       outgoingLight+=vec3(1.,.891,.739)*(.618*window38+1.017*low38+.611*led38)*(.416+.783*jus38)*`+(h?"(.184+.607*moisture38)":o?".472":".798")+`;
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"38F_Souss_"+e}let js;const ce=512;function Il(){const r=ce*ce,e=ie(681),t=new Float32Array(r),i=new Float32Array(r),s=new Float32Array(r);for(let a=0;a<3721;a++){const h=e(0,ce),c=e(0,ce),n=.62+6.115*e()**4,l=e(.483,1.311),u=e(.317,.987),f=n*1.511;for(let p=Math.floor(c-f);p<=c+f;p++)for(let d=Math.floor(h-f);d<=h+f;d++){const m=d-h,g=p-c,y=Te(m*m+g*g)/n;if(y>1.464)continue;const x=(d+ce)%ce+ce*((p+ce)%ce),b=1/l,v=Te(m*m+(g+.317*m)**2*b*b)/n;t[x]=V(t[x],u*U((1.17-y)*2.47)),i[x]=V(i[x],u*U((1-v)*2.966)),s[x]=V(s[x],ni(-(((v-.917)*5.641)**2)))}}const o=new Uint8Array(4*r);for(let a=0,h=0;a<ce;a++)for(let c=0;c<ce;c++,h++){const n=c*.0883,l=a*.0883,u=M(.183*n,.226*l,2.331),f=M(.711*n,.647*l,5.721),p=M(3.752*n,3.163*l,11.33),d=M(1.747*n,2.116*l,7.776);o[h*4]=255*L(.51+.163*u+.274*f+.117*d+.181*p+.164*s[h]-.471*i[h]),o[h*4+1]=255*L(.449+.31*u+.306*f+.184*d+.127*p+.117*i[h]),o[h*4+2]=255*L(t[h]+.116*s[h]),o[h*4+3]=255*L(.271+.341*p+.211*d+.711*i[h])}return o}function Rl(r){if(js)return js;const e=js=new q(Il(),ce,ce);return e.wrapS=e.wrapT=1e3,e.generateMipmaps=e.userData.shared=e.needsUpdate=!0,e.magFilter=1006,e.minFilter=1008,e.anisotropy=4,e}const co={poached:`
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
 `},ho=r=>Object.hasOwn(co,r);function ql(r,e,t){if(!ho(e)||t<2)return;const i=e==="eggOil"||e==="yolkLip",s=["sourdough","toastEdge"].includes(e),o=e==="ironPan",a=r.onBeforeCompile;r.map=r.bumpMap=Rl(),r.onBeforeCompile=h=>{a(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","vec4 skin38=texture2D(map,vMapUv);"+co[e]),s||(h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor="+(i?".096+.017*skin38.g":o?".396+.172*skin38.r":e==="poached"?".161+.096*skin38.r":e==="matbucha"?".133+.147*skin38.a-.069*skin38.b":".154+.117*skin38.a")+";").replace("#include <opaque_fragment>",`
        float h38=exp2(-abs(rv.y-.722-rv.x*.091)*131.)*smoothstep(.197,.611,rv.x);
        float panel38=pow(max(0.,dot(rv,normalize(vec3(-.61,.91,.31)))),163.);
        float strip38=exp2(-abs(rv.x+.66-rv.z*.078)*59.)*smoothstep(.091,.63,rv.y);
        float card38=pow(max(0.,dot(rv,normalize(vec3(.661,.47,.617)))),283.);
        outgoingLight+=vec3(1.,.923,.861)*(.871*h38+.271*strip38+.949*panel38+.856*card38)*`+(i?"1.771":o?".163":"(.367+.817*skin38.b)")+`;
        #include <opaque_fragment>
     `))},r.customProgramCacheKey=()=>"38F_sklt_"+e}let ve;function Ul(){if(ve)return ve;const r=512,e=r*r,t=ie(16509),i=new Float32Array(e),s=new Float32Array(e);for(let h=0;h<3376;h++){const c=t(0,r),n=t(0,r),l=t(.36,1),u=.63+5.7*t()**2.716,f=t(.76,1.29),p=t(-.317,.326),d=2.4*u;for(let m=Math.floor(n-d);m<=n+d;m++)for(let g=Math.floor(c-d);g<=c+d;g++){const y=(m+r)%r*r+(g+r)%r,x=Te(((g-c)*f+p*(m-n))**2+(m-n)**2)/u;x>1.5||(i[y]=V(i[y],l*Te(V(0,1-x*x))),s[y]=V(s[y],U((1.33-x)*3.8)*l))}}const o=new Uint8Array(4*e),a=(h,c)=>((h+r)%r+(c+r)%r*r)*4;for(let h=0;h<r;h++)for(let c=0;c<r;c++){const n=c+h*r,l=c*.0711,u=h*.0711,f=M(l*.276,u*.27,4.19),p=M(l*.693,u*.631,.81),d=M(l*1.715,u*1.812,16.17),m=M(l*3.97,u*4.141,13.73),g=M(.47*l+1.124*f,.61*u+1.321*f,8.11),y=.51+.134*f+.28*p+.186*d+.171*m+.43*i[n]-.058*s[n];o[a(c,h)]=255*L(y),o[n*4+1]=255*L(.418+.246*f+.193*p+.171*d+.173*m+.417*g),o[n*4+2]=255*L(s[n]+.116+.17*p+.147*d),o[n*4+3]=255*L(.316+.581*m+.311*d+.171*p)}return ve=new q(o,r,r),ve.generateMipmaps=ve.needsUpdate=ve.userData.shared=!0,ve.minFilter=1008,ve.magFilter=1006,ve.wrapS=ve.wrapT=1e3,ve.anisotropy=4,ve}function El(r,e,t){const i=["aubergine","plumTomato","courgette","charPeel","piperade"].indexOf(e);if(i<0||t<2)return;const s=r.onBeforeCompile,o=i<4?.693:1;r.map=r.bumpMap=Ul(),r.onBeforeCompile=a=>{s(a),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`
      vec4 oil38=texture2D(map,vMapUv);
      float char38=smoothstep(.647,.957,oil38.g);
      float blister38=smoothstep(.062,1.,oil38.b);
      float cell38=oil38.r*oil38.a;
      diffuseColor.rgb*=mix(vec3(1.069,1.071,1.043),vec3(.346,.179,.104),char38*`+[.81,.46,.62,.97,.61,.261,.114][i]+`);
      diffuseColor.rgb*=.768+.227*oil38.r+.204*oil38.g+.233*cell38;
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=.109+.111*oil38.a+.073*char38-.051*blister38;
    `).replace("#include <opaque_fragment>",`
      float strip38=exp2(-abs(rv.y-.691+rv.z*.206)*92.)*smoothstep(-.231,.671,rv.x);
      float sun38=pow(max(0.,dot(rv,normalize(vec3(-.417,.853,.59)))),186.);
      float window38=exp2(-abs(rv.z+.714-rv.x*.167)*103.)*smoothstep(.197,.741,rv.y);
      outgoingLight+=vec3(1.,.984,.861)*(.62*strip38+1.077*sun38+.549*window38)*(.296+.174*cell38+.891*blister38)*${o.toFixed(3)};
      `+(i>4?`
      float high38=pow(max(0.,dot(rv,normalize(vec3(.537,.863,-.483)))),92.);
      float panel38=pow(max(0.,dot(rv,normalize(vec3(.75,.47,.325)))),165.);
      float band38=exp(-abs(rv.y-.767+rv.x*.19)*57.)*smoothstep(.44,.94,abs(rv.z));
      outgoingLight+=vec3(1.,.923,.864)*(.713*band38+high38*.817+panel38)*(1.+.91*oil38.b);
      outgoingLight+=.087*diffuseColor.rgb;
      `:"")+`
      #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"38_tian_"+i}const $l={puree91:[.416,.127,.41,.193,[1,.827,.533]],pea91:[.267,.415,.487,.41,[1,.776,.417]],hull91:[.191,.619,.466,.579,[1,.797,.433]],virgin91:[.126,.981,0,.063,[1,.827,.183]],turnipSilk:[.169,.863,.732,.79,[1,.946,.867]],loBak:[.427,.094,.73,.54,[1,.827,.631]],shred68:[.181,.849,.69,.764,[1,.947,.864]],pan68:[.497,.074,.13,.071,[1,.753,.491]],malt68:[.142,.841,.08,.14,[1,.641,.263]],shari:[.221,.577,.697,.617,[.982,.977,.936]],goldSand:[.383,.221,.41,.28,[1,.521,.074]],thigh67:[.247,.529,.412,.341,[1,.72,.517]],blackCap:[.223,.619,.184,.264,[1,.494,.163]],lotusLeaf:[.287,.327,.062,.041,[1,.704,.43]],stickyRice:[.196,.758,.737,.763,[1,.864,.67]],riceJelly:[.236,.373,.51,.48,[1,.854,.63]],bomba:[.351,.217,.38,.34,[1,.739,.49]],mash:[.618,.032,.32,.037,[1,.818,.566]],avocado:[.49,.112,.37,.19,[.871,1,.576]],olive:[.118,.948,0,.03,[1,.691,.183]],ribeye:[.349,.215,.33,.23,[1,.314,.187]],primeBark:[.633,.066,.079,.019,[1,.474,.296]],lipid:[.249,.49,.49,.41,[1,.785,.547]],auJus:[.127,.942,.059,.121,[1,.537,.188]],siuBark:[.292,.334,.19,.121,[1,.494,.216]],siuLean:[.386,.168,.23,.187,[1,.513,.341]],siuFat:[.237,.464,.37,.329,[1,.721,.469]],siuPlum:[.131,.871,.061,.196,[1,.547,.177]],siuJus:[.112,.976,.03,.113,[1,.477,.217]],whey48:[.112,.916,.099,.14,[1,.844,.71]],silkTofu:[.267,.401,.714,.638,[1,.948,.83]],curd:[.254,.519,.598,.657,[1,.872,.727]],goma:[.156,.843,.182,.193,[1,.739,.397]],poached:[.316,.29,.74,.55,[1,.926,.812]],eggOil:[.124,.921,.137,.159,[1,.768,.337]],yolkLip:[.147,.826,.194,.271,[1,.512,.041]],matbucha:[.32,.242,.181,.139,[1,.327,.091]],tomatoSkin:[.238,.518,.193,.161,[1,.296,.081]]},ri=r=>Number(r).toFixed(5),Vl=r=>"vec3("+r.map(ri).join(",")+")";function Ol(r,e){return e<2?"":r==="puree91"?`
     float crushed91=rough91*(1.-.741*wiped91);
     float liquid91=clamp(.121+.261*film91+.349*grease91+.211*wiped91-.137*crushed91,0.,1.);
     rT=.369+.046*crushed91-.256*liquid91+.051*(seeds91.g-.494);
     oilT=.193+.697*liquid91+.297*pearl91*(.816+.1*wiped91);
     throughT=.134+.139*liquid91+.091*pearl91;
     wrapT=.463-.112*crushed91;
 `:r==="pea91"||r==="hull91"?`
     rT+=.054*(seeds91.g-.726)-.043*grease91;
     oilT*=.78+.413*film91+.351*grease91;
     throughT*=.841+.311*seeds91.b;
 `:r==="virgin91"?`
     rT=.124+.048*exp(-depth91*1.681)+.061*mealV91.b;
     oilT=.979-.013*mealV91.b;
 `:r==="loBak"?`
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
 `:r==="goldSand"?`
     rT=mix(.511,.197,clear67);
     oilT=.117+.414*clear67;
     throughT=.216+.11*cut67.b;
 `:r==="thigh67"||r==="blackCap"?`
     oilT*=.613+.693*clear67;
     rT+=.057*(.36-clear67)+.041*cut67.g;
     throughT*=.836+.29*cut67.b;
 `:r==="lotusLeaf"?`
     oilT*=.531+.831*wax38.a;
     rT+=.083*(wax38.g-.59);
     diffuseColor.rgb*=vec3(.861,.819,.723);
 `:r==="stickyRice"?`
     float germ67=starch67.r, cavity67=starch67.g, glue67=starch67.b, distinct67=starch67.a;
     rT=.146+.057*starch38.a-.027*glue67+.023*(1.-cavity67);
     oilT=(.674+.279*starch38.g+.172*gel38)*(.811+.217*cavity67);
     throughT=(.757+.208*glue67-.229*germ67)*(.546+.433*cavity67);
     tissueT=mix(vec3(1.,.638,.277),vec3(1.,.937,.861),distinct67);
     diffuseColor.rgb*=vec3(.973,.997,.878)*(.941+.057*starch38.g+.041*starch38.a);
 `:["bomba","shari","riceJelly"].includes(r)?`
     float kernelT=smoothstep(.123,.873,starch38.g);
     float mistT=starch38.a;
     oilT*=.637+.477*gel38+.416*kernelT;
     rT+=.044*(mistT-.471)-.056*gel38;
     throughT*=1.219-.394*kernelT;
     diffuseColor.rgb*=.891+.236*kernelT+.127*mistT;
 `:r==="silkTofu"||r==="curd"||r==="goma"?`
     rT+=.073*(curd48.b-.516)-.041*milk48;
     oilT*=.516+.757*milk48+.191*curd48.a;
     throughT*=.821+.34*milk48;
 `:r==="ribeye"?`
     float bleed49=clamp(.14+.68*fibre38.g+.373*juice49-.157*doneness49,0.,1.);
     rT=.317+.157*fibre38.a-.186*bleed49-.036*seam49;
     oilT=mix(.149+.548*bleed49,.617,seam49);
     throughT=.213+.297*seam49-.117*doneness49;
     tissueT=mix(tissueT,vec3(1.,.713,.414),seam49);
     diffuseColor.rgb*=mix(vec3(.949,.844,.913),vec3(.986,.837,.897),seam49);
 `:r==="primeBark"?`
     float blister49=clamp(.177*muscle49.z+.513*glaze49+.457*seam49+.14*juice49-.067*fibre38.a,0.,1.);
     rT=.534+.097*fibre38.a-.407*blister49;
     oilT=.091+.613*blister49;
     throughT=.011+.146*seam49;
     diffuseColor.rgb*=mix(vec3(.963,.94,.851),vec3(1.173,1.113,.719),seam49);
 `:r==="mash"||r==="avocado"?`
     float mealT=texture2D(map,vMapUv).r;
     rT+=.14*(mealT-.469);
     oilT*=.461+.893*mealT;
 `:""}function Nl(r,e,t){const i=$l[e];if(!i||!t)return;const[s,o,a,h,c]=i,n=r.onBeforeCompile,l=r.customProgramCacheKey();r.customProgramCacheKey=()=>l+"/window/7/"+e+"/"+t,r.envMapIntensity=.44+.45*o,r.roughness=s;const u=["virgin91","malt68","auJus","olive","siuPlum","siuJus","eggOil","yolkLip","goma","whey48"].includes(e),f=["puree91","mash","primeBark","avocado","pan68"].includes(e),p=e==="loBak"||e==="shred68"||e==="turnipSilk",d=["shari","riceJelly","bomba","stickyRice"].includes(e),m=e==="silkTofu"||e==="curd";r.onBeforeCompile=function(g,...y){n.call(this,g,...y),g.fragmentShader=g.fragmentShader.replace("#include <metalnessmap_fragment>",`
       float rT=${ri(s)},oilT=${ri(o)},wrapT=${ri(a)},throughT=${ri(h)};
       vec3 tissueT=${Vl(c)};
       ${Ol(e,t)}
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
          vec3 bodyT=keyT*1.137+fillT*${f?".743":u?".724":".827"};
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
          `:p?`
             bodyT*=vec3(.942,.934,.94);
             bodyT+=vec3(.019,.017,.014)*throughT;
          `:""}


          ${e==="stickyRice"&&t===2?`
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
          float compressionT=${u?"1.16":".263"}+.546*oilT;
          vec3 highlightT=directT/(1.+directT/compressionT);
          vec3 coatT2=(highlightT*.583+envT*.537)*(.341+.71*oilT);
          coatT2+=profileT*mix(vec3(.903,.943,1.),lightT,.32)*min(3.76,oilT*clarityT*waterT*64.);
          // Low fill from the opposite window. Its broad reflection is
          // broken up by the smaller-scale water film on individual grains.
          vec3 oppositeT=normalize(lT-2.*lateralT*.81+upT*.293);
          float smearT=pow(max(0.,dot(rayT,oppositeT)),42.+197.*clarityT);
          float upperT=pow(max(0.,dot(rayT,normalize(upT-.377*lateralT))),65.+119.*clarityT);
          coatT2+=vec3(.991,.974,.953)*(smearT+.511*upperT)*(.317+1.81*waterT)*oilT*clarityT*3.17;
          ${p||d||m||u?`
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
          ${e==="stickyRice"&&t===2?`
             float steam67=(.116+.593*cavity67)*(.313+.857*frost67);
             float ridge67=pow(max(0.,dot(rayT,normalize(.911*upT-.237*lateralT-.28*lT))),93.);
             float angled67=smoothstep(.777,.952,dot(rayT,lT));
             float mist67=exp2(-abs(uvT.y-.437*uvT.x+.124)*76.)*angled67;
             coatT2=(coatT2*(.571+.611*starch38.b)+vec3(.947,.977,1.)*(1.189*ridge67+1.539*mist67)*(.336+gel38*.47))*steam67;
          `:""}
          ${(e==="ribeye"||e==="primeBark")&&t===2?`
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
          ${e==="puree91"&&t===2?`
             vec3 pearlTint91=vec3(.893,.811,.646);
             float sheen91=pow(max(0.,dot(rayT,lT)),61.);
             float side91=pow(max(0.,dot(rayT,oppositeT)),81.);
             float catch91=(sheen91+.54*side91)*(.231+.961*pearl91)*liquid91;
             outgoingLight=bodyT*vec3(.953,1.022,1.153)*(.991+.141*litT)+coatT2*1.141+pearlTint91*catch91*1.917;
          `:""}
          ${e==="virgin91"&&t===2?`
             outgoingLight=bodyT*vec3(.947,1.143,.853)+coatT2*.961/(1.+coatT2*.793);
             diffuseColor.a=clamp((1.-exp(-depth91*1.13))*.601+.196+.44*length(coatT2)+.161*edgeT,.18,1.);
          `:""}
          ${e==="hull91"&&t===2?"diffuseColor.a=clamp(.267+.161*film91+.216*edgeT+.193*seeds91.a,.22,.73);":""}
          ${e==="whey48"?"outgoingLight=bodyT*.47+coatT2/(1.+coatT2*1.11);diffuseColor.a=clamp(.093+.117*edgeT+.151*min(1.,dot(coatT2,vec3(.277,.386,.237))),.087,.287);":""}
          ${e==="turnipSilk"?"diffuseColor.a=.538+.204*angleT+.151*skin68.b+.161*edgeT;":""}
       }
       #include <opaque_fragment>
    `)}}let we;function jl(){if(we)return we;const r=384,e=ie(989317),t=new Uint8Array(4*r*r);for(let i=0,s=0;i<r;i++)for(let o=0;o<r;o++,s+=4){const a=o*.084,h=i*.091,c=M(.216*a,.307*h,7.16),n=M(.473*a,2.337*h,3.06),l=M(2.141*a,1.971*h,1.131),u=M(3.91*a,3.87*h,13.1),f=U((l-.233)*2.6);t[s]=255*L(.54+.236*c+.164*n+.161*l+.179*u),t[s+1]=255*L(.45+.52*c+.19*n+.173*u),t[s+2]=255*L(.133+.287*n+.191*l+.497*f+.391*u),t[s+3]=255*L(.33+.43*n+.263*l+.218*c+e(-.111,.121))}return we=new q(t,r,r),we.wrapS=we.wrapT=1e3,we.minFilter=1008,we.magFilter=1006,we.generateMipmaps=we.userData.shared=we.needsUpdate=!0,we.anisotropy=4,we}function Wl(r,e,t){const i=["shari","stickyRice","bomba","riceJelly","starchThread","curedYolk"].indexOf(e);if(i<0||t<2)return;const s=r.onBeforeCompile,o=i===0,a=i===4,h=i===5,c=i===0?"vec3(.96,1.,1.071)":h?"vec3(1.163,.813,.613)":"vec3(1.086,.957,.823)";r.map=r.bumpMap=jl(),r.onBeforeCompile=n=>{s(n),i===1&&(n.vertexShader=`attribute vec4 grain67; varying vec4 starch67; varying vec4 slope67;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
       `),n.fragmentShader=`varying vec4 starch67; varying vec4 slope67;
`+n.fragmentShader),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
       vec4 starch38=texture2D(map,vMapUv);
       float gel38=smoothstep(.217,.871,starch38.b);
       float pith38=smoothstep(-.07,1.181,starch38.g);
       `+(h?`
       diffuseColor.rgb*=.549+.413*starch38.r+.212*starch38.b+.398*starch38.g;
       `:`
       diffuseColor.rgb*=.841+.106*starch38.r+.131*starch38.g+.071*starch38.a;
       `)).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=`+(h?".327+.157*starch38.a-.229*gel38":a?".091+.026*gel38":".123+.079*starch38.a-.037*gel38")+`;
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
          outgoingLight+=vec3(1.,.954,.847)*wet38*`+[2.167,1.236,.839,.711,1.971,.451][i]+`;
          `+(o?`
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
          `+(a?"diffuseColor.a=clamp(.247+.213*pith38+.416*fres38+1.14*wet38,.23,.943);":"")+`
          #include <opaque_fragment>
       `)},r.customProgramCacheKey=()=>"38F_amylose_"+e}function Gl(r,e,t){const i=["quinoaHeart","quinoaGerm","kabocha","pepita","babySpinach","walnut","crystalCup","crystalRim","clarityLid"].indexOf(e);if(i<0)return;const s=i>=6;s&&(r.envMapIntensity=.472,r.forceSinglePass=!0,r.side=2);const o=i===0||i===1;r.onBeforeCompile=a=>{const h=`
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
    `;let c;s?c=`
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
       diffuseColor.a=clamp(`+[.033,.188,.062][i-6]+`+.491*roll89+.796*radiance89,.033,.921);
    `:o?c=`
       float pearl89=.127+.271*bevel89+.114*roll89+.116*(1.-crest89);
       outgoingLight=outgoingLight*.798+diffuseColor.rgb*vec3(1.163,1.021,.939)*pearl89;
       outgoingLight+=vec3(1.,.914,.828)*((film89+.416*halo89)*`+(i===1?".57":".951")+`+.092*roll89);
       outgoingLight+=vec3(.039,.021,.009)*crest89;
    `:c=`
       float cup89=film89+halo89*.497;
       outgoingLight+=diffuseColor.rgb*(.121+.152*bevel89+.149*roll89);
       outgoingLight+=vec3(1.,.947,.849)*cup89*`+[.673,.194,.437,.11][i-2]+`;
    `,a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",h+c+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"QY_89_"+i+"_"+t}let Ws;function Hl(){if(Ws)return Ws;const r=768,e=r*r,t=ie(5216),i=new Float32Array(e),s=new Float32Array(e),o=new Float32Array(e),a=new Uint8Array(e*4),h=(l,u,f,p,d,m)=>{const g=V(0,Math.floor(l-f)),y=li(r-1,l+f),x=V(0,Math.floor(u-p)),b=li(r-1,u+p);for(let v=x;v<=b;v++)for(let w=g;w<=y;w++){const C=((w-l)/f)**2+((v-u)/p)**2;C<1&&(d[v*r+w]=V(d[v*r+w],m*(1-C)**.676))}};function c(l,u,f,p,d,m){let g=0,y=f,x=t(0,3);const b=d/(m>1?6:4);let v=.11*d;for(let w=0;w<d;w++){const C=w/d;if(l<0||l>=r||u>r)break;const z=p*(1-.653*C);h(l,u,z+.68,z+.73,i,1.041-.131*(3-m)),m>=1&&h(l,u,.53*z+.37,.63*z+.441,s,.841+.151*m),m>0&&w>v&&(c(l,u,y+(v%2>1?-1:1)*t(.373,1.061),p*.462,d*t(.311,.561),m-1),v+=b*t(.61,1.474)),g=.87*g+t(-.113,.113)*(.43+.41/(m+1)),y=y*.887+f*.113+g*.147+.013*N(.261*w+x),l+=N(y),u+=H(y)}}for(let l=-6;l<=6;l++)c(.5*r+l*7.31,-17,l*.21+t(-.067,.063),t(1.17,3.17),r*t(.81,1.214),3);for(let l=0;l<1241;l++){const u=.41+3.871*t()**3;h(t(0,r),t(0,r),u,t(.86,1.27)*u,o,t(.417,1))}for(let l=0,u=0;l<r;l++)for(let f=0;f<r;f++,u++){const p=f*.087,d=l*.101,m=M(.164*p,.161*d,71.716),g=M(.554*p,.341*d,2.281),y=M(.951*p,1.076*d,14.631),x=M(2.311*p,1.117*d,8.474),b=N(3.41*p+1.241*d+.83*y+1.71*g+1.11*m);a[u*4]=255*L(.411+.133*m+.113*g+.086*y+.104*x+.108*b+.317*i[u]+.463*o[u]),a[u*4+1]=255*L(.411+.371*m+.23*g+.226*y+.113*x),a[u*4+2]=255*L(.491*i[u]+.467*s[u]),a[u*4+3]=255*L(.141+.131*y+.133*g+o[u])}const n=Ws=new q(a,r,r);return n.wrapS=n.wrapT=1002,n.magFilter=1006,n.minFilter=1008,n.anisotropy=4,n.generateMipmaps=n.needsUpdate=n.userData.shared=!0,n}function Xl(r,e,t){if(e!=="lotusLeaf"||t<2)return;r.map=r.bumpMap=Hl();const i=r.onBeforeCompile;r.onBeforeCompile=s=>{i(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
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
    `)},r.customProgramCacheKey=()=>"38F_lotus_leaf"}let Me;function Yl(){if(Me)return Me;const r=768,e=ie(31518),t=new Float32Array(r*r),i=t.slice(),s=t.slice(),o=t.slice();for(let h=0;h<9853;h++){const c=e(0,r),n=e(0,r),l=1.341+14.377*e()**3,u=l*e(.311,1.227),f=e(0,zt),p=N(f),d=H(f),m=e(.7,1.133)*Te(l)*.207,g=e(-.162,.321),y=V(l,u)*1.39,x=e(),b=Math.floor(e(3,8));for(let v=Math.floor(c-y);v<c+y;v++)for(let w=Math.floor(n-y);w<n+y;w++){const C=((v-c)*d+(w-n)*p)/l,z=((w-n)*d-(v-c)*p)/u,S=Te(C*C+z*z)+.171*H(b*Math.atan2(C,z)+f);if(S>=1.49)continue;const _=(v+r)%r+r*((w+r)%r),T=U((1.4-S)*1.81),A=V(0,1-S*S)**.641*m;A>t[_]&&(t[_]=A,o[_]=x,i[_]=g),s[_]=V(s[_],T)}}const a=new Uint8Array(r*r*4);for(let h=0,c=0;h<r;h++)for(let n=0;n<r;n++,c++){const l=n/21,u=h/21,f=M(l*.712,u*.726,3.71),p=M(l*3.34,u*3.73,11.71),d=M(l*7.34,u*7.13,5.71),m=t[c];a[4*c]=255*L(.27+.653*m+.119*f+.186*p+.198*d+.086*e(-1,1)),a[4*c+1]=255*L(.418+i[c]+.326*f+.186*d+.152*p),a[4*c+2]=255*L(.744-.43*s[c]+.882*m+.177*f+.123*d),a[4*c+3]=255*L(o[c]*.773+.373*p)}return Me=new q(a,r,r),Me.wrapS=Me.wrapT=1e3,Me.magFilter=1006,Me.minFilter=1008,Me.anisotropy=4,Me.generateMipmaps=Me.needsUpdate=Me.userData.shared=!0,Me}function Jl(r,e,t){e==="breadFry"&&(r.envMapIntensity=1.186,!(t<2)&&(r.map=r.bumpMap=Yl(),r.bumpScale=538e-6,r.customProgramCacheKey=()=>"38f_panade",r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","vec4 crumb=texture2D(map,vMapUv);").replace("#include <color_fragment>",`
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
     `)}))}const Gs=new Map;function uo(r,e){const t=r,i=ie(e),s=Array.from({length:t*t},()=>[i(.03,.97),i(.03,.97)]);return(o,a)=>{const h=o*t,c=a*t,n=Math.floor(h),l=Math.floor(c);let u=1e6,f=1e6;for(let p=l-1;p<=l+1;p++)for(let d=n-1;d<=n+1;d++){const m=s[(p+t*9)%t*t+(d+t*9)%t],g=(m[0]+d-h)**2+(m[1]+p-c)**2;g<u?(f=u,u=g):g<f&&(f=g)}return Te(f)-Te(u)}}function Zl(r){if(Gs.has(r))return Gs.get(r);const e=r==="tuber",t=r==="formaggio",i=e?768:512,s=e?768:512,o=new Uint8Array(i*s*4),a=uo(16,891),h=uo(39,3281);for(let n=0,l=0;n<s;n++)for(let u=0;u<i;u++,l+=4){const f=u/i,p=n/s,d=f*43,m=p*43,g=M(d*4.812,m*5.237,11.378),y=M(d*2.633,m*2.917,6.684),x=M(d*.971,m*.779,13.51),b=M(d*.211,m*.219,4.69);if(e){const v=f+.026*b+.0097*x+.0024*y,w=p+.012*M(d*.291,m*.313,9.511)+.016*H(f*37)+.004*x+.0011*g,C=U((.139+.052*b+.021*g-a(v,w))/.09),z=U((.112+.034*x-h(v,w))/.104),S=L(.831*C+.644*z*U((b+.283)*2.98));o[l]=255*L(.374+.263*S+.089*y+.114*g),o[l+1]=255*L(.311+.516*b+.139*y+.173*x),o[l+2]=255*S,o[l+3]=255*L(.411+.183*y+.218*x+.187*g)}else{const v=M(d*.462,5.229*m+1.679*b,3.697),w=M(d*.119,1.889*m+1.91*b,7.93),C=U((.637*g+.489*y+.297*x-.528)*6.742),z=U((.827*x+.419*y+.229*b+.214*g-.881)*11.148),S=.112*g+.224*y+.107*b+.142*x,_=.253*v+.212*w+.078*x;o[l]=255*L(.431+_*(t?.944:.263)+S*(t?.633:.481)+C*.204+z*.193),o[l+1]=255*L(.413+.229*y+.116*b+.108*x+.173*g+_),o[l+2]=255*z,o[l+3]=255*L(C+.211+.116*y+.131*g)}}const c=new q(o,i,s);return c.generateMipmaps=!0,c.minFilter=1008,c.magFilter=1006,c.wrapS=c.wrapT=1e3,c.anisotropy=4,c.userData.shared=!0,c.needsUpdate=!0,Gs.set(r,c),c}function Kl(r,e,t){if(!["pappardelle","formaggio","tuber","panna"].includes(e))return;const i=e==="tuber",s=e==="formaggio",o=e==="panna",a=t>1&&!o;a&&(r.map=r.bumpMap=Zl(e),r.bumpScale=s?424e-6:i?152e-6:104e-6),r.envMapIntensity=s?.842:1.47,r.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",a?"vec4 pasta38=texture2D(map,vMapUv);":"vec4 pasta38=vec4(.454,.391,.0,.26);").replace("#include <color_fragment>",`
     #include <color_fragment>
     float spice38=pasta38.b;
     float flake38=pasta38.a;
     `+(i?`
       float print38=smoothstep(.017,.098,diffuseColor.r);
       diffuseColor.rgb*=.523+.681*pasta38.g+.433*flake38;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.932,.611,.308),print38*spice38);
     `:s?`
       diffuseColor.rgb*=.691+.556*pasta38.g+.293*flake38;
       diffuseColor.rgb+=.147*pow(flake38,3.);
     `:`
       diffuseColor.rgb*=.838+.285*pasta38.g+.131*flake38;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.093,.047,.009),spice38);
     `)).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=`+(s?".351+.279*pasta38.g":i?".284+.231*pasta38.g":".119+.093*pasta38.g+.052*flake38")+`;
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
       outgoingLight+=vec3(1.,.926,.791)*glint38*`+(s?".13":i?".514":"1.417")+`*(.391+.823*r38);
       outgoingLight+=diffuseColor.rgb*vec3(.197,.147,.073)*(.711+1.514*r38*r38);
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"38_pasta_"+e+t}const{min:Ql,max:e1,sin:t1,exp:i1}=Math,Ge=r=>e1(0,Ql(1,r)),He=r=>Ge(r)**2*(3-2*Ge(r)),Vt=r=>i1(-r*r);let fo,po;function mo(r,e,t,i=!1){const s=new Uint8Array(r*e*4);for(let a=0,h=0;a<e;a++)for(let c=0;c<r;c++,h+=4)t(c/r,a/e,s,h);const o=new q(s,r,e);return o.generateMipmaps=o.needsUpdate=o.userData.shared=!0,o.minFilter=1008,o.magFilter=1006,o.anisotropy=4,i&&(o.wrapS=o.wrapT=1002),o}function s1(r,e,t,i){const s=(r-.5)*148,o=e*91,a=M(.099*s,.096*o,71.171),h=M(.283*s,.263*o,58.571),c=M(s*1.134,o*.951,61.973),n=M(3.51*s,3.713*o,12.37),l=M(s*6.36,5.31*o,21.617),u=o*.731-s*.639+.006*s*s+.0093*s*(o-31.361)+1.46*a+.798*h+.297*c,f=.771*s+.713*o,p=M(u*.431,f*.109,13.473),d=M(u*.941+.71*p,f*.397-.213*p,61.481),m=M(u*3.61+1.137*p,f*.446,53.166),g=M(u*6.873+.819*p,f*1.91,33.376),y=(s-9.37)/34.67,x=(o-31.7-4.37*y)/27.63,b=He((1.22-y*y-x*x)*3.43),v=.341*s+.713*o+1.36*t1(.096*s)+.757*a+.293*h+.153*c,w=M(v*1.27,(.717*s-.613*o)*.197,9.716),C=d*b+w*(1-b),z=Vt((C-.136*p+.136*c)*5.13)*He((.733*h+.737*p+.41)*1.601),S=Vt((C+.31-.217*m)*4.16)*He((c+.947*a+.571)*1.341),_=Vt((m+.11*g)*5.14)*He((d-.114+.634*h)*2.041),T=He((n+.43*c+.36*g+.23*h-.676)*2.241),A=Vt((C-.171+.073*c)*5.79)*He((h+.519)*1.13);t[i]=255*Ge(.531+.097*C+.142*m+.071*g+.041*l+.073*c+.043*n+.082*p-.233*z+.211*T+.208*S-.157*_),t[i+1]=255*Ge(.317+.134*d+.261*c+.527*A+.176*g+.859*T-.217*z),t[i+2]=255*Ge(.524+.139*C+.093*m+.113*p+.103*c-.411*z+.284*S-.173*_),t[i+3]=255*Ge(.391+.167*d+.166*n+.14*c+.197*a+.271*z-.361*T)}function r1(r,e,t,i){const s=r*22.73,o=e*22.73,a=M(s*.914,o*.887,41.613),h=M(s*1.417,o*1.341,31.31),c=M(s*3.941,o*2.764,41.711),n=M(s*7.041,o*8.167,3.043),l=M(s*11.711,o*11.776,15.831),u=a+.361*h+.281*c,f=Vt((u-.127)*6.174)*He((h+.451)*2.398),p=He((u+.461)*1.73),d=He((.573*h-.343*l+.311*c-.376*a+.166)*1.833),m=Vt((u+.261)*5.411)*He((c+.347)*2.381);t[i]=255*Ge(.379+.31*p+.116*h+.157*c+.126*n+.094*l-.243*f+.183*m),t[i+1]=255*Ge(.116+.634*d+.183*c+.127*m+.163*n),t[i+2]=255*Ge(.51+.176*h+.198*c+.269*a+.097*n-.376*f-.213*m),t[i+3]=255*Ge(.517+.216*h-.479*d+.224*c+.116*l+.228*f)}function o1(r,e,t){const i=e==="ribeye";if(!(i||e==="primeBark")||!t)return;const o=t===2;o&&(r.map=r.bumpMap=i?fo??(fo=mo(1344,832,s1)):po??(po=mo(512,512,r1,!0)),r.bumpScale=i?159e-6:298e-6),r.onBeforeCompile=a=>{a.vertexShader=`attribute vec4 section49; varying vec4 muscle49;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
muscle49=section49;`),a.fragmentShader=`varying vec4 muscle49;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",o?"vec4 fibre38=texture2D(map,vMapUv);":"vec4 fibre38=vec4(.54,.347,.49,.453);").replace("#include <color_fragment>",`
       #include <color_fragment>
       float seam49=clamp(muscle49.x,0.,1.);
       float doneness49=clamp(muscle49.y,0.,1.);
       float juice49=clamp(muscle49.w,0.,1.);
       `+(i?`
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
       `))},r.customProgramCacheKey=()=>"49/rib/"+e+t}const{min:a1,max:Oi,cos:Hs,sin:gt,abs:oi,sqrt:n1,PI:l1}=Math,Ot=r=>a1(1,Oi(0,r));function ai(r){const e=Ot(r);return e*e*(3-2*e)}const go=[.024,.217,.396,.584,.747,.906],yo=[.0132,.0101,.0086,.0131,.0068,.0063];function c1(r,e){const t=r-.376+.23*e,i=n1(t*t+.027)-.399,s=.0143*gt(2.23*e-2.782*r)+.0037*gt(4.32*r+3.675*e);return go.map((o,a)=>{const h=o+s+e*(.109-.0077*a)+(.109-.006*a)*r-i*(.159-.011*a)+.021*(a-1.84)*r+.009*gt(3.315*r+2.783*e+a*4.011),c=yo[a]*(.853+.261*gt(3.41*e+1.77*r+a*2.53)+.277*e*r+.141*r*r+.141*gt(a*3.43+r*5.53-e*3.14)),n=ai((.65+.41*gt(a*2.1)-oi(r*.558-e*.291-.32*Hs(a*2.35)))*3.36);return[h,c,n]})}function h1(r,e,t,i){let s=0,o=0;for(let a=0;a<i.length;a++){const[h,c,n]=i[a],l=r-h;if(oi(l)>.075)continue;const u=oi(l)/c,f=ai((1.185-u)*1.25)+.171*ai((2.29-u)*.794);if(s=Oi(s,f),o=Oi(o,ai((1.54-u)*.87)),n>0){const p=oi(l+.026*e-.018*t-.0286+.0041*a);s=Oi(s,.428*n*(1-ai((p-.0014)*162)))}}return[Ot(s),o]}const Nt=1024,Ni=768;let Y,xo=!1;const bo=(r,e)=>Math.sign(r)*oi(r)**e;function vo(r=Nt,e=Ni){const t=new Uint8Array(r*e*4);for(let i=0,s=0;i<e;i++){const o=(i/e-.25)*2*l1,a=bo(Hs(o),.522),h=bo(gt(o),.463),c=c1(a,h),n=Hs(o),l=gt(o);for(let u=0;u<r;u++,s+=4){const f=u/r,p=M(f*183,n*91,l*116),d=M(f*57,n*23,l*25),m=M(f*8.6,n*3.1,l*3.1),g=f+.035*h+.052*a,y=M(93*g+m*1.317+d*.44,a*7.36,h*8.16),[x,b]=h1(f+p*.00117+d*.00233,a,h,c);t[s]=255*Ot(.501+.178*b+.151*p+.19*d+.154*m+.087*y),t[s+1]=255*Ot(x*(.823+.183*d+.113*y+.071*p)+.037*p+.063*y),t[s+2]=255*Ot(.483+.181*m+.078*d+.093*y+.05*p+.094*h-.047*a+.086*f),t[s+3]=255*Ot(.492+.184*p+.271*d+.171*y+.175*m)}}return t}const u1=`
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
    ${go.map((r,e)=>"f=max(f,septum(p,"+e+".0,"+r+","+yo[e]+",roll,fold));").join(`
    `)}
    return clamp(f,.0,1.);
 }
`;function wo(r,e=Nt,t=Ni){return e===Nt&&(xo=!1),Y?(Y.image.width!==Nt&&(Y.dispose(),Y.image={data:r,width:e,height:t},Y.needsUpdate=!0),Y):(Y=new q(r,e,t),Y.wrapS=1001,Y.wrapT=1e3,Y.minFilter=1008,Y.magFilter=1006,Y.generateMipmaps=!0,Y.anisotropy=1,Y.needsUpdate=!0,Y.userData.shared=!0,Y)}function f1(){return Y||(xo?wo(vo(Nt/8,Ni/8),Nt/8,Ni/8):wo(vo()))}function p1(r,e,t){if(!["belly","sashiCut","daikon","shoyu","kiln","celadon37","shiso37"].includes(e))return;const i=e==="belly"||e==="sashiCut",s=e==="belly"&&t===2,o=e==="shoyu",a=e==="shiso37",h=e==="daikon",c=s?.226:o?.247:h?.085:a?.056:.133;r.envMapIntensity=h||a?.557:i?.851:o?.977:1.092,s&&(r.map=r.bumpMap=f1(),r.bumpScale=43e-6),r.onBeforeCompile=n=>{if(i){const l=`varying float soy;
`+(s?`varying vec4 salmonMuscle;
`:"");n.vertexShader=l+`attribute float marinade;
`+(s?`attribute vec4 myotome;
`:"")+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
soy=marinade;`+(s?"salmonMuscle=myotome;":"")),n.fragmentShader=l+(s?u1:"")+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",s?`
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
       `),n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
           #include <color_fragment>
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.407,.274,.15)+vec3(.026,.005,.002),soy);
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=mix(.341+.067*inside+.123*fat-.154*water,.168,soy);
        `)}n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sushiV=normalize(vViewPosition);
      vec3 sushiRay=(vec4(reflect(-sushiV,normal),0.)*viewMatrix).xyz;
      float sushiRim=pow(max(0.,1.-abs(dot(sushiV,normal))),2.37);
      float sushiGloss=${c.toFixed(3)}*(.4+1.3*sushiRim);
      ${i?`
        sushiGloss*=(.397+2.218*water+.731*soy)*(1.-.731*fat);
        outgoingLight+=diffuseColor.rgb*vec3(.263,.193,.089)*(.279+.937*sushiRim)*(1.-.452*soy);
      `:""}
      ${h?"outgoingLight+=diffuseColor.rgb*vec3(.172,.208,.174)*(.677+.287*sushiRim);diffuseColor.a=clamp(.369+.297*sushiRim,.31,.782);":""}
      ${a?"outgoingLight+=diffuseColor.rgb*vec3(.23,.361,.194)*sushiRim;":""}
      #ifdef ISLE_DINING
        outgoingLight+=buffetFilm(sushiRay,roughnessFactor)*sushiGloss;
        ${s?`
          float gliding=smoothstep(.692,.976,dot(sushiRay,vec3(-.118,.94,.32)));
          outgoingLight+=vec3(1.,.953,.846)*gliding*(.029+.258*water*water)*(1.-fat);
        `:""}
      #endif
      #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"qy_sashimi_7_"+e+t}const{min:d1,max:Mo,sin:jt,cos:Xs,floor:Ys,sqrt:m1,exp:g1,PI:Co}=Math,Wt=r=>d1(1,Mo(r,0));let Ce;function y1(r){if(Ce)return Ce;const e=1024,t=960,i=new Uint8Array(e*t*4);for(let s=0,o=0;s<t;s++)for(let a=0;a<e;a++,o+=4){const h=a/e*34,c=s/t*51,n=M(h*.478,c*.376,1.21),l=M(h*.971,c*1.429,2.376),u=M(h*2.771,c*4.269,12.48),f=M(h*8.321,c*7.11,1.14),p=M(h*2.318,c*6.86,3.718),d=h+.23*jt(.48*c+h*.094)+n*.214+.098*l,g=(c+.232*jt(.233*c+.428*h)+.116*l)/.584,y=d/.913+Ys(g)*.5,x=g-Ys(g),b=y+m1(Mo(0,1-(2*x-1)**2))*.412,v=b-Ys(b),w=g1(-134*(v-.836)**2)*(.4+.59*jt(Co*x)),C=.53+.18*Xs(5.1*v+1.476)+.54*w-.064*jt(Co*x),z=h+1.487*jt(.328*c-.133*h)+.327*Xs(.676*c+.288*h)+l*.269+n*.807+.147*u+.14*c,S=.5+.5*Xs(z*.917+.862*jt(.312*h+.149*c)),_=Wt(.967-(c-22)*.011-.00123*(c-22)**2+.202*n),T=Wt((S-.316-.197*(1-_)+.092*u)*1.814)*_;i[o]=255*Wt(.412+(C-.426)*.457+.151*u+.149*f+.211*p+.071*l),i[o+1]=255*Wt(.062+.179*_+.832*T+.071*p+.059*n),i[o+2]=255*Wt(.418+.349*C+.148*l+.191*u+.194*f+.146*p),i[o+3]=255*Wt(.437+.377*n+.248*u+.236*p+.134*l+.172*f)}return Ce=new q(i,e,t),Ce.wrapS=Ce.wrapT=1002,Ce.magFilter=1006,Ce.minFilter=1008,Ce.generateMipmaps=!0,Ce.anisotropy=4,Ce.needsUpdate=!0,Ce.userData.shared=!0,Ce}const Js=`
   vec3 gaze38=normalize(vViewPosition);
   vec3 rd38=normalize((vec4(reflect(-gaze38,normal),0.)*viewMatrix).xyz);
   float cos38=clamp(abs(dot(gaze38,normal)),0.,1.);
   float rim38=1.-cos38;
   float high38=exp2(-abs(rd38.x+.394)*32.)*smoothstep(.32,.688,rd38.y);
   float spot38=pow(clamp(dot(rd38,normalize(vec3(.638,.617,.247))),0.,1.),124.);
   spot38+=pow(clamp(dot(rd38,normalize(vec3(.195,.931,-.607))),0.,1.),53.);
   float mid38=pow(clamp(dot(rd38,normalize(vec3(-.491,.889,-.197))),0.,1.),16.);
`;function x1(r,e,t){if(["scaled","kombu","cedar","cured","kasanegi","flatCover"].includes(e)){if(e==="flatCover")r.envMapIntensity=1.392,r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",Js+`
          float spread38= .11*high38+.021*mid38+.18*spot38;
          float shine38= exp(-abs(rd38.y-.587)*54.)*smoothstep(.121,.683,-rd38.x);
          diffuseColor.a=clamp(.039+.17*rim38*rim38+spread38+.153*shine38,.03,.43);
          outgoingLight=mix(vec3(.232,.287,.291),outgoingLight*.572,rim38)+vec3(.941,.986,1.)*(spread38+shine38*.31);
          #include <opaque_fragment>`)};else if(e==="cedar")r.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vCedar;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCedar=position*1000.;`),i.fragmentShader=`varying vec3 vCedar;
`+i.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float y38=vCedar.y+.274*vCedar.z;
          float l38=vCedar.x+vCedar.z*.713;
          float cy38=y38+.364*sin(l38*.071+cos(.213*y38))+.033*sin(.381*l38+y38*.447)+.137*sin(y38*.657+.073*l38);
          float wood38=1.-.187*pow(.5+.5*sin(cy38*4.277),6.)+.032*sin(cy38*22.167)+.037*sin(cy38*8.147+cos(.461*l38));
          diffuseColor.rgb*=vec3(wood38,1.27*wood38-.27,1.519*wood38-.519);
       `)};else if(e==="scaled"){const i=t===2;i&&(r.map=r.bumpMap=y1(),r.bumpScale=92e-6),r.envMapIntensity=1.07,r.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",i?"vec4 fish38=texture2D(map,vMapUv);":"vec4 fish38=vec4(.401,.287,.51,.416);").replace("#include <color_fragment>",`
          #include <color_fragment>
          vec3 tint38=mix(vec3(.821,.834,.843),vec3(.271,.469,.67),smoothstep(.031,.318,fish38.g));
          tint38=mix(tint38,vec3(.008,.026,.049),smoothstep(.255,.721,fish38.g));
          diffuseColor.rgb*=tint38*(.527+.794*fish38.b);
       `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=.139+.163*fish38.a+.065*fish38.g;
       `).replace("#include <opaque_fragment>",Js+`
          float wink38= .361+.794*fish38.b;
          vec3 prism38=vec3(.892,.943,1.)+.174*cos(12.631*cos38+3.11*fish38.a+rd38.x*3.138+vec3(.7,2.49,4.11));
          vec3 glitter38=prism38*wink38*(.031+.149*mid38+.816*high38+1.08*spot38+.158*rim38);
          outgoingLight=outgoingLight*.776+glitter38*mix(1.,.281,smoothstep(.3,.771,fish38.g));
          #include <opaque_fragment>`)}}else e==="kombu"&&(r.depthWrite=!0),r.envMapIntensity=e==="kombu"?1.58:1.25,r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",Js+(e==="kombu"?`
          float flash38= .666*high38+.274*mid38+1.197*spot38;
          diffuseColor.a=clamp(.321+.397*rim38*rim38+.422*flash38,.26,.92);
          outgoingLight=mix(outgoingLight*.753,vec3(.521,.301,.034),.26)+vec3(.984,.971,.927)*flash38;
       `:`
          outgoingLight+=.132*diffuseColor.rgb+.078*rim38+vec3(1.,.918,.825)*(.382*spot38+.229*high38+.137*mid38);
       `)+`
#include <opaque_fragment>`)};r.customProgramCacheKey=()=>"isle38_battera_"+e+t}}const{min:zo,max:So,pow:b1,sin:v1}=Math,ji=r=>255*So(0,zo(1,r));let ze;function w1(r){if(ze)return ze;const e=1024,t=new Uint8Array(e*e*4);for(let i=0,s=0;i<e;i++)for(let o=0;o<e;o++,s+=4){const a=53*o/e,h=42*i/e,c=M(.211*a,.221*h,7.52),n=M(.569*a,.747*h,11.78),l=M(1.881*a,2.274*h,2.913),u=M(9.477*a,10.237*h,1.38),f=M(4.861*a+.216*l,4.271*h+.169*n,24.767),p=b1(So(0,zo(1,(f+.294*u-.269)*1.846)),2),d=.427*c+.342*n+.188*l+.14*f+.107*u+.048*v1(.463*a+.397*h);t[s]=ji(.519+.141*n+.188*l+.136*f+.092*u-.421*p),t[s+1]=ji((d+.338)*1.579),t[s+2]=ji(.51+.281*n+.281*l+.221*f+.149*u),t[s+3]=ji(.158+.814*p+.097*u+.084*f)}return ze=new q(t,e,e),ze.wrapS=ze.wrapT=1002,ze.magFilter=1006,ze.minFilter=1008,ze.generateMipmaps=!0,ze.anisotropy=4,ze.needsUpdate=!0,ze.userData.shared=!0,ze}function M1(r,e,t){if(!["dashi","tetsu"].includes(e))return;const i=e==="tetsu";t===2&&(r.bumpMap=r.map=w1(),r.bumpScale=i?129e-6:66e-6),r.envMapIntensity=i?1.437:1.131,r.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",t===2?"vec4 texture38=texture2D(map,vMapUv);":"vec4 texture38=vec4(.537,.48,.5,.11);").replace("#include <color_fragment>",`
        #include <color_fragment>
        float blister38=texture38.a;
        float fleck38=texture38.b;
        `+(i?`
           float burn38=smoothstep(.508,1.22,texture38.g*.804+.378*fleck38+.127*blister38);
           vec3 toast38=mix(vec3(.937,.367,.027),vec3(.181,.029,.006),burn38);
           diffuseColor.rgb=mix(diffuseColor.rgb,toast38,burn38*.957);
           diffuseColor.rgb*=.814+.321*fleck38-.16*blister38;
        `:`
           diffuseColor.rgb*=.941+.181*fleck38-.118*blister38;
        `)).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=`+(i?".157":".254")+`+.089*fleck38+.097*blister38;
     `).replace("#include <opaque_fragment>",`
        vec3 eye38=normalize(vViewPosition);
        vec3 ray38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
        float strip38=exp2(-abs(ray38.x+.577)*46.)*smoothstep(.371,.729,ray38.y);
        float panel38=pow(max(dot(ray38,normalize(vec3(.356,.886,.373))),0.),63.);
        float spark38=pow(max(dot(ray38,normalize(vec3(.866,.515,-.547))),0.),112.);
        float wet38=strip38*1.371+panel38*.851+spark38;
        outgoingLight+=vec3(1.,.952,.793)*wet38*`+(i?".844":".293")+`*(1.-.457*blister38);
        float soft38=pow(max(dot(ray38,normalize(vec3(-.176,.471,-.866))),0.),96.);
        outgoingLight+=vec3(.123,.137,.046)*diffuseColor.rgb+vec3(1.,.924,.837)*.671*soft38;
        #include <opaque_fragment>
     `)},r.customProgramCacheKey=()=>"isle38_egg_"+e+t}const{min:C1,max:z1}=Math;let Se;const Wi=1024,Gi=1024;function S1(){const r=new Uint8Array(Wi*Gi*4),e=t=>z1(0,C1(t,1));for(let t=0,i=0;t<Gi;t++)for(let s=0;s<Wi;s++,i+=4){const o=81*s/Wi,a=71*t/Gi,h=M(o*.164,a*.132,12.162),c=M(o*.381,a*.427,6.74),n=M(o*1.384,a*1.852,16.87),l=M(o*3.481,a*3.421,4.22),u=M(o*7.71,a*7.821,17.2),f=.183*h+.362*c+.147*n+.169*l+.101*u,p=e((l-.498)*2.367);r[i]=255*e(.511+.147*c+.193*n+.13*l+.167*u-.317*p),r[i+1]=255*e(.134+f*1.55),r[i+2]=255*e(.5+.223*l+.179*u+.149*n+.136*h+.179*c),r[i+3]=255*e(.246+.116*u+.334*p+.349*n+.094*l)}return r}function _1(r){return Se||(Se=new q(S1(),Wi,Gi),Se.wrapS=Se.wrapT=1002,Se.magFilter=1006,Se.minFilter=1008,Se.anisotropy=4,Se.generateMipmaps=!0,Se.needsUpdate=!0,Se.userData.shared=!0,Se)}const _o=r=>r==="masa"||r==="guac"||r==="cochinita";function k1(r,e,t){if(!_o(e))return;const i=e==="masa",s=e==="guac";t===2&&(r.map=r.bumpMap=_1(),r.bumpScale=i?176e-6:s?69e-6:103e-6),r.envMapIntensity=i?.71:s?.817:.942,r.onBeforeCompile=o=>{const a=s&&t===2;a&&(o.vertexShader=`attribute float pressed59; varying float spoon59;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spoon59=pressed59;`),o.fragmentShader=`varying float spoon59;
`+o.fragmentShader),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",t===2?"vec4 mill38=texture2D(map,vMapUv);":"vec4 mill38=vec4(.52,.12,.53,.31);").replace("#include <color_fragment>",`
          #include <color_fragment>
          float crumb38=mill38.b;
          float dots38=mill38.a;
          float moisten38=${a?"spoon59":"0."};
          ${i?`
            float burn38=smoothstep(.578,.977,mill38.g+.201*dots38);
            diffuseColor.rgb*=1.135-.229*dots38-.064*crumb38;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.106,.035,.012),burn38*burn38*.873);
          `:s?`
            diffuseColor.rgb*=1.034+.077*crumb38-.166*dots38;
          `:`
            diffuseColor.rgb*=.964+.213*crumb38-.128*dots38;
          `}`).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=${i?".602":s?".408":".365"}+.119*dots38+.042*crumb38-.151*moisten38;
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
          outgoingLight+=catch38*${i?".013":s?"(.049+.148*moisten38)":".092"}*(1.12-.42*dots38);
          #include <opaque_fragment>
       `)},r.customProgramCacheKey=()=>"isle38_maize_"+e+t}let Zs;function F1(){if(Zs)return Zs;const r=1024,e=new Uint8Array(r*r*4),t=new Float32Array(r*r),i=ie(182643);for(let o=0;o<1737;o++){const a=i(0,1024),h=i(0,1024),c=1.361+24.381*i()**6,n=c*i(.466,1.491),l=i(.193,.974);for(let u=Math.floor(a-c);u<=a+c;u++)for(let f=Math.floor(h-n);f<=h+n;f++){const p=(u&1023)+(f&1023)*r,d=((u-a)/c)**2+((f-h)/n)**2;t[p]=V(t[p],l*Te(V(0,1-d)))}}for(let o=0,a=0;o<r;o++)for(let h=0;h<r;h++,a+=4){const c=h*81/r,n=o*81/r,l=M(c*8.311,n*8.453,17.61),u=M(c*4.776,n*4.21,2.186),f=M(c*1.478,n*1.731,11.92),p=M(c*.611,n*.518,4.762),d=M(c*.207,n*.212,13.917),m=t[a>>2],g=.35*f+.211*l+.278*u;e[a]=255*L(.422+.542*m+.238*g+.091*l+.136*p+.142*f),e[a+1]=255*L(.267+.173*d+.203*p+.117*l+.373*g+.639*m),e[a+2]=255*L(.512+.308*f+.271*u+.167*l+.226*p),e[a+3]=255*L(.311+.136*l+.211*p+.155*d+.327*u+.314*m)}const s=new q(e,r,r);return s.wrapS=s.wrapT=1e3,s.magFilter=1006,s.minFilter=1008,s.anisotropy=4,s.generateMipmaps=!0,s.needsUpdate=!0,s.userData.shared=!0,Zs=s,s}function T1(r,e,t){if(!["cornicione","pomodoro","filata","basilico"].includes(e))return;const i=e==="cornicione",s=e==="pomodoro",o=s||e==="filata";t>=1&&(r.map=r.bumpMap=F1(),r.bumpScale=i?367e-6:s?128e-6:58e-6),r.envMapIntensity=i?.947:1.33,r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",t>=1?"vec4 flame38=texture2D(map,vMapUv);":"vec4 flame38=vec4(.43,.322,.55,.294);").replace("#include <color_fragment>",`
        #include <color_fragment>
        float speck38=flame38.b;
        float ash38=flame38.g;
        float blister38=flame38.a;
        `+(i?`
          float burnt38=smoothstep(.619,.974,ash38+.173*blister38);
          vec3 fleck38=mix(vec3(.369,.091,.011),vec3(.028,.008,.007),burnt38);
          diffuseColor.rgb=mix(diffuseColor.rgb,fleck38,burnt38*(.82+.161*speck38));
          diffuseColor.rgb*=1.12+.343*speck38-.733*ash38;
          diffuseColor.rgb+=vec3(.16,.104,.067)*pow(max(0.,.464-blister38),2.);
        `:s?`
          float white38=smoothstep(.131,.451,diffuseColor.g);
          float brown38=smoothstep(.721,1.09,ash38+blister38*.289);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.114,.02),brown38*white38*.96);
          diffuseColor.rgb*=.873+.272*speck38-.159*blister38;
        `:`
          diffuseColor.rgb*=1.039+.188*speck38-.231*blister38;
        `)).replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       roughnessFactor=`+(i?".414+.174*ash38":s?".111+.038*white38":".187")+`+.124*blister38;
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
       outgoingLight+=vec3(1.,.931,.842)*glint38*`+(i?".069":o?"1.178":".837")+`*(.667+.615*fres38);
       outgoingLight+=diffuseColor.rgb*vec3(.104,.107,.075)*(.82+.674*fres38);
       #include <opaque_fragment>
     `)},r.customProgramCacheKey=()=>"isle38_pizza_"+e+t}const{min:A1,max:L1,sin:B1,sqrt:D1}=Math;let Xe;function P1(r){if(Xe)return Xe;const e=1024,t=512,i=new Uint8Array(e*t*4),s=o=>255*A1(L1(o,0),1);for(let o=0,a=0;o<t;o++)for(let h=0;h<e;h++,a+=4){const c=81*h/e,n=34*o/t,l=D1((n-17.422)**2+1.16),u=c-.235*l+.649*B1(.37*c+.4*n),f=M(c*1.728,n*1.831,12.61),p=M(c*4.317,n*5.147,19.732),d=M(c*8.593,n*8.733,1.542),m=M(u*2.711+p*.17,.417*n,2.91),g=M(u*6.193+m*.713+f*.321,n*1.107,7.513),y=M(c*.783,n*.722,3.31)+.555*M(c*.413,n*.26,6.91),x=y+.43*f+.337*p+.163*d;i[a]=s(.5+.092*d+.169*p+.153*f+.191*m+.086*g+.11*y),i[a+1]=s((x-.534)*1.27),i[a+2]=s(.49+.181*y+.27*m+.16*f+.15*g+.07*p),i[a+3]=s(.51+.23*f+.072*d+.148*g+.263*p)}return Xe=new q(i,e,t),Xe.minFilter=1008,Xe.magFilter=1006,Xe.generateMipmaps=!0,Xe.anisotropy=4,Xe.needsUpdate=!0,Xe.userData.shared=!0,Xe}function I1(r,e,t){if(!["broil","unagiEdge","kabaskin"].includes(e))return;const i=e==="broil",s=i&&t===2;s&&(r.map=r.bumpMap=P1(),r.bumpScale=217e-6),r.envMapIntensity=1.56,r.onBeforeCompile=o=>{i&&(o.vertexShader=`attribute float varnish;varying float vReduction;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vReduction=varnish;`),o.fragmentShader=`varying float vReduction;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",s?"vec4 rind=texture2D(map,vMapUv);":"vec4 rind=vec4(.51,.11,.49,.51);").replace("#include <color_fragment>",`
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
       `));const a=i?`
       vec3 oil=vec3(1.,.971,.943)*(.838*glaze+.923*smallWindow);
       float coat=mix(1.-burnt*.906,1.,lacquer)*(.689+rind.a*.507);
       outgoingLight+=diffuseColor.rgb*vec3(.201,.084,.062);
       outgoingLight+=coat*(oil*(.568+lacquer*.883)+vec3(.086,.045,.022)*edge);
    `:`
       outgoingLight+=vec3(1.,.897,.767)*(.151*glaze+.171*smallWindow+.061*edge);
    `;o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 dir38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float edge=pow(1.-clamp(abs(dot(eye38,normal)),0.,1.),2.);
       float panel=exp(-abs(dir38.x+.488)*36.)*smoothstep(.198,.679,dir38.y);
       float ceiling=exp2(-abs(dir38.y-.739)*58.)*smoothstep(-.141,.298,dir38.x);
       float smallWindow=pow(max(0.,dot(dir38,normalize(vec3(-.652,.857,.327)))),73.);
       float pointSource=pow(max(0.,dot(dir38,normalize(vec3(.871,.289,.523)))),218.);
       float focus38=pow(max(0.,dot(dir38,normalize(vec3(.424,.731,-.238)))),49.);
       float glaze=panel*1.679+ceiling*.968+pointSource*1.639+focus38*.613;
       ${a}
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"isle38_sushi_"+e+t}const{max:R1,min:q1,abs:U1,exp:ko}=Math;let _e;function E1(r){if(_e)return _e;const e=896,t=new Uint8Array(e*e*4),i=s=>255*R1(0,q1(1,s));for(let s=0,o=0;s<e;s++)for(let a=0;a<e;a++,o+=4){const h=a/e,c=s/e,n=M(22*h,28*c,54.231),l=M(415*h,402*c,4.611),u=M(144*h,187*c,4.0321),f=M(64*h+n*.632,64*c+.216*u,3.455),p=M(201*h+1.37*f,54*c+.76*n,19.217),d=M(92*h+u*.48,48*c+f*.69,4.711)+.21*l,m=ko(-31*d*d),g=ko(-15*(U1(d)-.337)**2);t[o]=i(.41+.118*l+.16*p+.134*u+.163*g-.263*m+.238*f+.168*n),t[o+1]=i(.317+.37*f+.267*u+.166*n+.137*l+.148*p),t[o+2]=i(.49+.26*l+.192*u+.201*p+.174*d),t[o+3]=i(.43+.326*l+.332*f+.341*p)}return _e=new q(t,e,e),_e.wrapS=_e.wrapT=1e3,_e.generateMipmaps=!0,_e.magFilter=1006,_e.minFilter=1008,_e.userData.shared=!0,_e.anisotropy=4,_e.needsUpdate=!0,_e}function $1(r,e,t){if(!["porphyra","butterPear","crabflake","kyuri"].includes(e))return;const i=e==="porphyra",s=i&&t===2;s&&(r.map=r.bumpMap=E1(),r.bumpScale=398e-6),r.envMapIntensity=i?1.36:1.15,r.onBeforeCompile=o=>{i&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",s?"vec4 weed=texture2D(map,vMapUv);":"vec4 weed=vec4(.35,.49,.5,.33);").replace("#include <color_fragment>",`
           #include <color_fragment>
           float leaf38=smoothstep(.062,.948,weed.g);
           float soot38=smoothstep(.229,.672,weed.a);
           vec3 kelp=mix(vec3(.0045,.0051,.0038),vec3(.0558,.0784,.0133),leaf38*leaf38);
           kelp*=.447+.928*weed.b;
           diffuseColor.rgb=diffuseColor.rgb*kelp;
        `).replace("#include <roughnessmap_fragment>",`
           #include <roughnessmap_fragment>
           roughnessFactor=.259+.152*weed.a+.044*weed.b;
        `));const a=i?`
       float transparency=pow(clamp(1.-dot(eye38,normal),0.,1.),4.);
       outgoingLight+=vec3(.043,.057,.021)*transparency*weed.g;
       outgoingLight+=vec3(.281,.263,.188)*spec38*(.27+.862*weed.a);
    `:e==="butterPear"?`
       outgoingLight+=diffuseColor.rgb*vec3(.158,.176,.051)*(.96+.57*rim38);
       outgoingLight+=vec3(1.,.944,.697)*(.174*spec38+.084*rim38);
    `:e==="kyuri"?`
       float patch38=pow(max(0.,dot(env38,normalize(vec3(.362,.271,.94)))),93.);
       float slash38=exp2(-abs(env38.y+.134-env38.x*.433)*83.)*smoothstep(.29,.77,env38.z);
       float ring38=pow(max(0.,dot(env38,normalize(vec3(-.258,.592,.81)))),173.);
       outgoingLight+=diffuseColor.rgb*vec3(.031,.139,.114);
       outgoingLight+=vec3(.983,1.,.971)*(.413*spec38+.119*rim38+.603*patch38+.638*slash38+.844*ring38);
    `:`
       outgoingLight+=diffuseColor.rgb*vec3(.119,.083,.058);
       outgoingLight+=vec3(.97,.956,.868)*(.348*spec38+.119*rim38);
    `;o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye38=normalize(vViewPosition);
       vec3 env38=normalize((vec4(reflect(-eye38,normal),0.)*viewMatrix).xyz);
       float rim38=pow(clamp(1.-abs(dot(eye38,normal)),0.,1.),2.6);
       float w38=exp(-abs(env38.y-.626)*28.)*smoothstep(-.16,.36,env38.z);
       float k38=pow(max(0.,dot(env38,normalize(vec3(-.883,.768,.131)))),92.);
       float glow38=pow(max(0.,dot(env38,normalize(vec3(.568,.789,.569)))),46.);
       float side38=exp(-abs(env38.x+.726)*17.)*smoothstep(.143,.452,env38.y);
       float spec38=1.11*w38+2.48*k38+1.846*glow38+.874*side38;
       ${a}
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"isle38_aonori_"+e+t}let ke;function V1(){if(ke)return ke;const r=768,e=new Uint8Array(r*r*4),t=ie(18437);for(let i=0;i<4671;i++){const s=t(0,r),o=t(0,r),a=.639+3.626*t()**4,h=t(.23,.94),c=t(.58,1.143),n=Math.ceil(a+2),l=t(0,5.27);for(let u=-n;u<=n;u++)for(let f=-n;f<=n;f++){const p=Math.floor(s)+u,d=Math.floor(o)+f,m=p-s,g=d-o,y=Math.hypot(m,g/c)*(1+.141*Math.sin(5*Math.atan2(m,g)+l)),x=1-U((y-a*.35)/(a*.69+.41)),b=((p+r)%r+(d+r)%r*r)*4;e[b]=Math.max(e[b],Math.round(255*x*h)),e[b+1]=Math.max(e[b+1],Math.round(255*x*(a/4.51)))}}return ke=new q(e,r,r),ke.wrapS=ke.wrapT=1e3,ke.generateMipmaps=!0,ke.magFilter=1006,ke.minFilter=1008,ke.anisotropy=4,ke.userData.shared=!0,ke.needsUpdate=!0,ke}function O1(r,e,t){if(!["squidSkin","squidCore","squidFin","citrusOil","yuzuJus","celadon"].includes(e))return;const i=e==="squidSkin"&&t>0;r.envMapIntensity=e==="celadon"?1.767:1.273,r.onBeforeCompile=s=>{i&&(s.uniforms.organelles={value:V1()},s.vertexShader=`varying vec2 sepiaUv;
`+s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
sepiaUv=uv;`),s.fragmentShader=`varying vec2 sepiaUv;uniform sampler2D organelles;
`+s.fragmentShader.replace("#include <color_fragment>",`
         #include <color_fragment>
         vec2 cell=texture2D(organelles,sepiaUv).rg;
         float mottling=.55+.45*sin(sepiaUv.x*7.+sepiaUv.y*15.)*sin(sepiaUv.y*11.-sepiaUv.x*4.);
         float cover=clamp((cell.r*.866+cell.g*.547)*mottling,0.,.923);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.341,.071,.106),cover);
       `)),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 eye=normalize(vViewPosition);
       float edge=1.-clamp(abs(dot(eye,normal)),0.,1.);
       vec3 sheet=normalize((vec4(reflect(-eye,normal),0.)*viewMatrix).xyz);
       float glint=pow(max(dot(sheet,normalize(vec3(.79,.48,.48))),0.),144.);
       float bar=exp2(-abs(sheet.x+.493)*69.)*smoothstep(.33,.63,sheet.y);
       float high=pow(max(dot(sheet,normalize(vec3(-.7,.578,.41))),0.),126.);
       float rim=pow(edge,2.16);
       outgoingLight+=vec3(1.,.971,.954)*(1.697*glint+1.21*high+.586*bar+.073*rim);
       ${e.startsWith("squid")?"outgoingLight+=diffuseColor.rgb*vec3(.178,.149,.132)*(.481+rim);":""}
       ${e==="squidFin"?"diffuseColor.a=clamp(.473+.39*edge+bar+high+glint,.33,.986);":""}
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>e+"38f"+i}function N1(r,e){const t=e==="tobikoMembrane",i=$t.roe,s=i.ior.toFixed(5),o=Ts(i.ior).toFixed(6);r.envMapIntensity=1,r.roughness=t?i.roughness[1]:i.roughness[0],r.metalness=0,t&&(r.side=1),r.defaultAttributeValues={roeA:[0,0,0,0],roeB:[0,0,0,0],roeC:[0,0,0,0],roeD:[0,0,0,0]},r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 roeSeeds;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roeSeeds=uv;`);{const h=`varying vec4 coneA, coneB, coneC, coneD;
`;a.vertexShader=`attribute vec4 roeA,roeB,roeC,roeD;
`+h+a.vertexShader.replace("roeSeeds=uv;",`
          roeSeeds=uv;
          coneA=vec4(mat3(modelViewMatrix)*roeA.xyz,roeA.w);
          coneB=vec4(mat3(modelViewMatrix)*roeB.xyz,roeB.w);
          coneC=vec4(mat3(modelViewMatrix)*roeC.xyz,roeC.w);
          coneD=vec4(mat3(modelViewMatrix)*roeD.xyz,roeD.w);`),a.fragmentShader=h+`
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
       `+a.fragmentShader}a.uniforms.foodChannel=vs,a.fragmentShader=`uniform int foodChannel; varying vec2 roeSeeds;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       roughnessFactor=clamp(roughnessFactor+.105*(roeSeeds.x-.4)+.054*roeSeeds.y,.203,.35);
    `).replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor=vec3(${o});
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
       float lens=sqrt(1.-(1.-mu*mu)/(${s}*${s}));
       float grazing=pow(1.-mu,4.);
       float blockage=min(1.,pile(normal,incident));
       float density=(.673+.477*salt+.146*nearRoe+.115*blockage)*lens;
       vec3 trans=exp(-density*vec3(.078,2.116,6.981));
       vec3 inset=refract(-toward,normal,1./${s});
       vec3 farNormal=normalize(normal+inset*(2.*lens));
       float concavity=pow(clamp(dot(farNormal,-incident),0.,1.),8.);
       float depth=dot(normal,incident);
       float catchLight=pow(clamp(dot(normal,normalize(-incident+toward*1.66)),0.,1.),17.);
       float cavity=1.-.149*nearRoe-.107*blockage;
       vec3 core=trans*vec3(1.01,.93,.512)*(.691+.096*depth+.164*salt);
       core+=vec3(1.,.421,.017)*(.233*concavity+.37*catchLight+.126*grazing);
       core*=cavity;
       vec3 glint=totalSpecular;
       ${t?`
          // Smooth local coating closes over the compressed contact rims.
          float F=${o}+(1.-${o})*pow(1.-mu,5.);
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
          vec3 exitRay=refract(inset,-farNormal,${s});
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
       float wetness=1.,film=${t?"1.":"0."};
       ${ws}
       #include <opaque_fragment>
    `)},r.customProgramCacheKey=()=>"qy-small-roe-"+e}function Fo(r,e){if(!["grapeSkin","pressedGlass","ponzu"].includes(e))return;r.side=e==="grapeSkin"?1:2,r.envMapIntensity=1.161;const t=e==="grapeSkin";r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
     ${t?`
      vec3 worldN=normalize((vec4(normal,0.)*viewMatrix).xyz);
      float inner=pow(max(dot(worldN,normalize(vec3(-.47,-.842,.383))),0.),6.2);
      float amber=pow(max(dot(worldN,normalize(vec3(.414,-.853,-.38))),0.),4.);
      vec3 dye=diffuseColor.rgb;
      outgoingLight=outgoingLight*.434+dye*(.351+inner*1.67+amber*.851);
      outgoingLight+=vec3(.997,.928,.241)*inner*.662;
      outgoingLight=mix(outgoingLight,vec3(.085,.126,.013),.741*rim);
      outgoingLight+=vec3(1.,.958,.868)*light*1.97;
      diffuseColor.a=clamp(.444+.781*rim+.313*inner+.73*light,.351,.99);
     `:e==="ponzu"?`
      diffuseColor.a=clamp(.749+.17*rim+.49*light,.582,.991);
      outgoingLight=outgoingLight*.791+vec3(1.,.82,.471)*light*1.27;
     `:`
      float dark=smoothstep(.216,.686,-dir.y);
      outgoingLight=mix(outgoingLight*.47,vec3(.128,.181,.171),dark+.316*rim);
      outgoingLight+=vec3(.99,.978,1.)*light*1.034;
      diffuseColor.a=clamp(.079+.66*rim*rim+.82*light+.095*dark,.071,.94);
     `}
     #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"isle38_algae_"+e}function j1(r,e){if(e==="tobiko"||e==="tobikoMembrane")return N1(r,e);if(e!=="ikuraCentre"&&e!=="ikuraSkin")return;const i=e==="ikuraSkin"||e==="tobikoMembrane";r.envMapIntensity=i?.364:.162,i&&(r.side=1),r.onBeforeCompile=s=>{s.vertexShader=`varying vec2 source38;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 source38=uv;`),s.fragmentShader=`varying vec2 source38;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${i?`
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
    `)},r.customProgramCacheKey=()=>"qy_ikura_"+e}function W1(r){if(!r.bumpMap||!r.bumpScale||r.bumpScale>.002)return;const e=r.onBeforeCompile,t=r.customProgramCacheKey();r.customProgramCacheKey=()=>t+"+metric",r.onBeforeCompile=function(i,...s){e.call(this,i,...s),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`
     #ifdef USE_BUMPMAP
       vec2 pixel38=max(vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition))),vec2(.000054));
       vec2 slope38=dHdxy_fwd()/pixel38;
       slope38*=inversesqrt(1.+dot(slope38,slope38)*3.31);
       normal=perturbNormalArb(-vViewPosition,normal,slope38,faceDirection);
     #else
       #include <normal_fragment_maps>
     #endif
    `)}}const Ks=new Map;function G1(r){if(Ks.has(r))return Ks.get(r);let e=383504;const t=()=>(e=1664525*e+1013904223>>>0)/4294967296,i=512,s=i*i,o=new Uint8Array(s*4),a=new Float32Array(s),h=new Float32Array(s),c=new Float32Array(4096);for(let m=0;m<64;m++)for(let g=0;g<64;g++){const y=g/64,x=m/64;c[g+m*64]=M(9*y,9*x,17)*.71+M(19*y,19*x,23)*.29}const n=r==="oilGland",l=n||r==="lenticel",u=r==="bundle",f=r==="russet";for(let m=0;m<s;m++){const g=m%i/i,y=(m>>9)/i,x=64*g,b=64*y,v=M(x,b,21),w=M(2*x,b*2,7),C=M(x*4,b*4,3),z=t()-.5;let S=.066*z+.074*v+.045*w+.042*C;u&&(S=.031*z+.046*C+.057*w+.047*v+.067*M(x*1.61+.49*v+.087*b,.427*b+.27*w,13));const _=m%i/8,T=(m>>9)/8,A=_|0,P=T|0,B=A,I=A+1&63,O=64*P,$=(P+1&63)*64,j=_-A,J=T-P,se=(c[O+B]*(1-j)+c[O+I]*j)*(1-J)+(c[$+B]*(1-j)+c[$+I]*j)*J;o[m*4+3]=Math.min(255,Math.max(0,Math.round(255*(.469+.59*se+.179*w)))),h[m]=.517+S*(f?1.91:.83),a[m]=.96+S*(l?.67:.29)}if(l){const m=n?31:19;for(let g=0;g<m;g++)for(let y=0;y<m;y++){const x=(y+.55+.97*(t()-.5))*i/m,b=(g+.65+1.04*(t()-.5))*i/m,v=n?2.56+t()*3.42:1.08+t()*2.86,w=.31+.68*t(),C=Math.ceil(v*1.7),z=n?-.6:t()>.11?.21:-.54;for(let S=-C;S<=C;S++)for(let _=-C;_<=C;_++){const T=Math.floor(x)+_,A=Math.floor(b)+S,P=(A&511)*512+(T&511),B=((T-x)**2+(A-b)**2)/(v*v),I=Math.exp(-3.31*B),O=Math.exp(-3.91*(B-.8)**2);h[P]+=w*(O*.131-I*.48),a[P]+=w*(z*I+O*.088)}}}const p=m=>Math.min(255,Math.max(0,Math.round(m*255)));for(let m=0;m<s;m++){const g=l?.21:0;o[m*4]=p(h[m]),o[m*4+1]=p(a[m]),o[m*4+2]=p(1+(a[m]-1)*(1+g))}const d=new q(o,i,i,1023);return d.minFilter=1008,d.magFilter=1006,d.wrapS=d.wrapT=1e3,d.generateMipmaps=!0,d.needsUpdate=!0,d.anisotropy=4,d.userData.shared=!0,Ks.set(r,d),d}const To={oilGland:382e-6,lenticel:197e-6,russet:387e-6,bundle:149e-6,succulent:142e-6,ruby:93e-6,pitaya:147e-6},H1={succulent:[.394,.195],bundle:[.395,.187],ruby:[.373,.186],pitaya:[.407,.233]};function X1(r,e,t){if(t<2||!To[e])return;r.map=r.bumpMap=G1(e==="succulent"||e==="ruby"||e==="pitaya"?"juiceCells":e),r.bumpScale=To[e];const i=r.onBeforeCompile,s=r.customProgramCacheKey(),o=H1[e];r.customProgramCacheKey=()=>s+"+cuticle/"+e,r.onBeforeCompile=function(a,...h){i.call(this,a,...h),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`
      vec4 pigment38=texture2D(map,vMapUv);
      diffuseColor.rgb*=vec3(.29+.71*pigment38.g,pigment38.b,pigment38.g);
    `),o&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float juice38=smoothstep(.226,.823,pigment38.a);
      float roughnessFactor=mix(${o[0]},${o[1]},juice38);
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
    `))}}let Fe;function Y1(){if(Fe)return Fe;const r=256,e=new Uint8Array(r*r*4),t=i=>Math.min(255,Math.max(0,Math.round(i*255)));for(let i=0;i<r*r;i++){const s=i%r/r,o=(i>>8)/r,a=M(s*64,o*64,4),h=M(s*128,o*128,11),c=M(s*64+.95*h,o*64+.34*a,7),n=M(s*256,o*256,26);e[i*4]=t(.492+a*.145+h*.089+n*.119+.079*c),e[i*4+1]=t(.5+.29*c+.28*n+.21*h),e[i*4+2]=t(.5+.33*M(s*64,o*64,25)+.241*h+.123*a),e[i*4+3]=t(.51+.378*M(s*64+.28*a,o*64+.31*h,43)+.118*a)}return Fe=new q(e,r,r),Fe.wrapS=Fe.wrapT=1e3,Fe.magFilter=1006,Fe.minFilter=1008,Fe.generateMipmaps=!0,Fe.needsUpdate=!0,Fe.anisotropy=4,Fe.userData.shared=!0,Fe}const Ao={valve27:[.45,0],meat27:[.282,0],mantle27:[.292,0],tab27:[.322,0],water27:[.092,0]};function J1(r,e,t){if(!Ao[e])return;const i=e==="valve27",s=e==="water27",o=e==="mantle27",a=e==="tab27";t>=2&&!s&&(r.bumpMap=r.map=Y1(),r.bumpScale=i?166e-6:o?37e-6:a?21e-6:16e-6),r.envMapIntensity=s?1.64:i?.852:1.054,s&&(r.transparent=r.forceSinglePass=!0,r.depthWrite=!1,r.opacity=.238);const c=r.onBeforeCompile;r.customProgramCacheKey=()=>e+"-lowWater-"+t,r.onBeforeCompile=(n,...l)=>{c.call(r,n,...l),n.vertexShader=`varying vec2 bay27; varying vec3 sample27;
`+n.vertexShader.replace("#include <uv_vertex>",`
     #include <uv_vertex>
     bay27=uv;
     sample27=position*1000.;
     #if defined(USE_MAP) && defined(USE_BUMPMAP)
       vMapUv=(sample27.xz+sample27.y*vec2(.143,-.578))*.02857;
       vBumpMapUv=vMapUv;
     #endif
    `),n.fragmentShader=`varying vec2 bay27; varying vec3 sample27;
`+n.fragmentShader.replace("#include <map_fragment>",`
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
       ${i?`
         float chalk=clamp(bay27.x,0.,1.);
         float wrack=smoothstep(.34,.77,tide.b*.87+fleck.b*.31);
         float wet=clamp(bay27.y+.255*patch27+.113*scatter27,0.,1.);
         float grain=(tide.r-.483)*.386+scatter27*.286+patch27*.44;
         diffuseColor.rgb*=1.+mix(.138,1.,chalk)*grain;
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3( .63,.558,.523),chalk*wrack*wrack*.124);
         roughnessFactor=clamp(mix(.302,.636,chalk)-wet*.169+.093*scatter27+.113*patch27,.137,.84);
       `:s?`
         roughnessFactor=.081+.058*smoothstep(.026,.11,abs(vNormal.z));
       `:`
         float wet=clamp(.3+(.43*patch27+.28*scatter27)+smoothstep(9.,20.,sample27.y)*.376,0.,1.);
         diffuseColor.rgb*=1.+(.072*scatter27+.176*patch27+.082*(fleck.r-.493))*${o?"1.94":a?".859":".669"};
         roughnessFactor=clamp(roughnessFactor+.133-.292*wet+.113*(fleck.a-.49),.115,.47);
       `}
    `).replace("#include <normal_fragment_maps>",i?`
       vec3 under27=normal;
       #include <normal_fragment_maps>
       normal=normalize(mix(under27,normal,.099+.901*chalk));
    `:"#include <normal_fragment_maps>").replace("#include <lights_physical_fragment>",`
       #include <lights_physical_fragment>
       material.specularColor*=${s?".61":i?"mix(.968,.673,chalk)":".729"};
    `).replace("#include <opaque_fragment>",`
       outgoingLight-=milk.x*(.42+edge*2.02)*spec*${i?"(.85*chalk+.07)":s?"0.":".85*(1.-wet)"};
       float cos27=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
       float edge27=1.-cos27;
       ${s?`
        vec3 glint=reflectedLight.indirectSpecular+reflectedLight.directSpecular;
        outgoingLight=outgoingLight*.68+glint*1.12;
        diffuseColor.a=clamp(.173+.69*edge27*edge27+.41*dot(spec+glint,vec3(.28,.62,.1)),.129,.944);
       `:i?`
         // Angle-dependent violet, shell-pink and blue in the nacre.
         float film27=cos27*8.9+sample27.x*.037+sample27.z*.05+patch27*.74;
         vec3 pearl27=vec3(.978,.985,1.)+vec3(.153,.112,.142)*cos(film27+vec3(.65,2.33,3.515));
         outgoingLight*=mix(vec3(1.),pearl27,(1.-chalk)*(.374+.56*edge27));
       `:`
         vec3 transmitted=diffuseColor.rgb*vec3(.115,.092,.062);
         outgoingLight+=transmitted*(.27+edge27*edge27*.851)*(.695+.485*wet);
       `}
       #include <opaque_fragment>
    `)}}function Z1(r){const e=r?224:288,t=r?224:120,i=new Float32Array(e*t),s=i.slice(),o=new Uint8Array(4*i.length);let a=38047;const h=()=>((a=Math.imul(a,1664525)+1013904223)>>>0)/4294967296,{sin:c,cos:n,min:l,max:u,sqrt:f,floor:p}=Math;for(let d=0;d<1448;d++){const m=h()*e,g=h()*t,x=(r?Math.atan2(g-110,m-115):Math.atan2(g+21,m*.694-104))+.093*M(m*.014,g*.028,5.68)+.19*h()-.11,b=n(x),v=c(x),w=1.22+h()*1.46,C=3.21+h()**2*8.46,z=.5+.5*h(),S=.36*h()-.18;for(let _=u(0,p(g-C-2));_<l(t,g+C+1);_++)for(let T=u(0,p(m-C-2));T<l(e,m+C+1);T++){const A=((_-g)*v+(T-m)*b)/C;if(A*A>=1)continue;const P=((_-g)*b-(T-m)*v)/w+S*A*A,B=A*A+P*P*(1+.47*A);if(B>1)continue;const I=_*e+T;s[I]=u(s[I],z*B),i[I]=u(i[I],f(1-B)*z)}}for(let d=0,m=0;d<t;d++)for(let g=0;g<e;g++,m++){const y=i[m],x=s[m],b=.55*M(g*.22,d*.25,2.39)+.45*M(g*.61,d*.7,7.31),v=.153+.53*y+.18*x+.125*b;o[4*m]=91+91*y+19*x+23*b,o[4*m+1]=46+97*x+53*b+47*y,o[4*m+2]=255*v,o[4*m+3]=r?Q1(g-115,d-110,b):255}return{data:o,sx:e,sy:t,wheel:r}}const K1=[-2.96,-2.38,-1.73,-1.07,-.247,.372,1.127,1.731,2.246,2.84];function Q1(r,e,t){const i=Math.sqrt(r*r+e*e),s=Math.atan2(e,r),{min:o,max:a,abs:h,sin:c,cos:n}=Math,l=.61*c(s*3.2+.061*i)+.98*c(s*6.8-.02*i)+.83*t,u=Math.sqrt((r+3)**2+(e-2)**2)+2.66*c(3*s+1)+.94*n(s*11)+2*t,f=a(0,o(1,(11.3+1.7*c(s*4)+l-i)/4)),p=a(0,o(1,(u-95.7+l)/5));if(f>.99||p>.99)return 255;let d=6.29;for(const g of K1)d=o(d,h(s-g));d=o(d,s+3.4432,3.3232-s);const m=a(0,o(1,(2.13+l*.87-d*i)*.59));return Math.round(255*a(f,p,m*(.76+.23*t)))}const Hi=new Map;function ec(r=!1){return Hi.get(r)??tc(Z1(r))}function tc({wheel:r,data:e,sx:t,sy:i}){if(Hi.has(r))return Hi.get(r);const s=new q(e,t,i,1023);return s.magFilter=1006,s.minFilter=1008,s.anisotropy=4,s.generateMipmaps=!0,s.needsUpdate=!0,s.userData.shared=!0,Hi.set(r,s),s}function ic(r,e,t){if(e!=="cutLemon"||t<2)return;const i=r.onBeforeCompile,s=r.customProgramCacheKey();r.map=r.bumpMap=ec(),r.bumpScale=173e-6,r.customProgramCacheKey=()=>s+"+lemon-cells",r.onBeforeCompile=function(o,...a){i.call(this,o,...a),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
      vec3 sac38=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=vec3(.943+.111*sac38.g,.754+.403*sac38.g,.63+.71*sac38.g);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.331,.143,smoothstep(.24,.82,sac38.b));
    `).replace("#include <opaque_fragment>",`
      float fresnel38=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=vec3(1.,.723,.121)*(.064+.13*fresnel38*fresnel38)*(.51+.65*sac38.b);
      #include <opaque_fragment>
    `)}}const Qs=new Map;function sc(r){if(Qs.has(r))return Qs.get(r);let e=388180;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,{sin:i,cos:s,exp:o,max:a,min:h}=Math,c=512,n=new Float32Array(c*c),l=n.slice(),u=n.slice(),f=n.slice(),p=new Uint8Array(n.length*4);for(let g=0;g<n.length;g++){const y=(g&511)/c,x=(g>>9)/c,b=y*64,v=x*64,w=M(b,v,33),C=M(b*2,v*2,15),z=M(b*4,v*4,6),S=t()-.5;let _=.086*w+.043*C+.054*z+.063*S;if(r){const T=M(b*.29,2*v+w*.264+1.43*i(y*12.566+s(x*6.283)),19);_+=T*.245,l[g]=.958+.071*T+.05*w+.069*z,n[g]=.49+_}else l[g]=.814+.133*w+.29*M(b*.2+.37*C,v*.2+.37*w,41)+.12*C+.127*z,n[g]=.509+_+.034*M(b*.3,v*.3,18);f[g]=.4+.321*w+.25*z+.11*S}if(!r)for(let g=0;g<3;g++){const y=[531,1713,2660][g],x=[7.8,4.2,2.1][g];for(let b=0;b<y;b++){const v=t()*c,w=t()*c,C=x*(.34+.66*t()),z=Math.ceil(1.34*C),S=t(),_=.29+.695*t(),T=S<.46,A=S>.76;for(let P=-z;P<=z;P++)for(let B=-z;B<=z;B++){const I=(v|0)+B,O=(w|0)+P,$=(I&511)+(O&511)*c,j=((I-v)**2+.837*(O-w)**2)/(C*C);if(j>1.775)continue;const J=o(-4.6*j),se=o(-7.8*(j-.468)**2),Z=o(-2.55*j);n[$]+=_*(A?-.39*J+.182*se:.462*Z),l[$]+=_*(A?-.61*J:.09*J-.286*se),u[$]+=_*(T?.82*J:.073*Z),f[$]+=_*(A?.89*J:-.23*Z)}}}const d=g=>h(255,a(0,Math.round(g*255)));for(let g=0;g<n.length;g++)p[g*4]=d(n[g]),p[g*4+1]=d(l[g]),p[g*4+2]=d(u[g]),p[g*4+3]=d(f[g]);const m=new q(p,c,c,1023);return m.wrapS=m.wrapT=1e3,m.generateMipmaps=!0,m.anisotropy=4,m.minFilter=1008,m.magFilter=1006,m.needsUpdate=!0,m.userData.shared=!0,Qs.set(r,m),m}function rc(r,e,t){if(t<2||!["carapace","legShell","toastTail","isleTail","isleSweet","pearl","fibres","lobes","opalescent"].includes(e))return;const i=!["carapace","legShell"].includes(e),s=e==="toastTail",o=e==="isleTail"||e==="isleSweet";r.map=r.bumpMap=sc(i);const a=r.onBeforeCompile,h=r.customProgramCacheKey();r.customProgramCacheKey=()=>h+(s?"+gratin-film":o?"+tail-film":i?"+pearls":"+mineral"),r.onBeforeCompile=function(c,...n){a.call(this,c,...n),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
       vec4 grain38=texture2D(map,vMapUv);
       ${i?"diffuseColor.rgb*=vec3(.42+.58*grain38.g,.18+.82*grain38.g,grain38.g);":`
       float freckle=grain38.b;
       vec3 clr=diffuseColor.rgb*vec3(.261+.851*grain38.g,.079+1.022*grain38.g,.05+1.09*grain38.g);
       diffuseColor.rgb=mix(clr,vec3(1.,.694,.448),freckle*.81);`}
   `).replace("#include <color_fragment>",`
       #include <color_fragment>
       ${s?`
       // Golden butter and roast colour gather on the dry rim. No coral
       // membrane over the steamed, split face, even in strong side light.
       float roast38=smoothstep(.11,.54,(vColor.r-vColor.b));
       float heat38=smoothstep(.49,.82,grain38.a+.53*(grain38.r-.48))*roast38;
       diffuseColor.rgb*=vec3(1.-.156*heat38,1.-.437*heat38,1.-.511*heat38);
       `:o?`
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
       roughnessFactor*=${o?"mix(.60,1.16,wet38)":i?"mix(.69,1.21,wet38)":"mix(.77,1.37,wet38)"};
   `).replace("#include <opaque_fragment>",`
       ${i?`
       float edge38=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
       outgoingLight+=diffuseColor.rgb*vec3(.119,.088,.073)*(.45+edge38*edge38)*(1.-.58*wet38);
       `:""}
       #include <opaque_fragment>
   `)}}function oc(r,e,t){if(e!=="granule"&&e!=="packedIce"&&e!=="rime"&&e!=="dew"&&e!=="tumbler")return;const i=e==="tumbler"||e==="dew"||e==="rime",s={granule:1,packedIce:2,rime:3,dew:4,tumbler:5}[e];r.envMapIntensity=i?1.36:.6,r.onBeforeCompile=o=>{o.uniforms.iceDose={value:s},o.vertexShader=`varying vec3 vCrush;
`+o.vertexShader.replace("#include <morphtarget_vertex>",`
       #include <morphtarget_vertex>
       vCrush=transformed*1000.;
    `),o.fragmentShader=`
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
    `+o.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)},r.customProgramCacheKey=()=>"38f_chipped_ice"}function ac(r,e,t){if(t<1||e!=="melon45"&&e!=="ham45")return;const i=e==="melon45",s=Ct();r.envMapIntensity=i?.82:.709,r.onBeforeCompile=o=>{const a=`varying vec2 sheet; varying vec3 melonP;
`;o.uniforms.isMelon={value:+i},o.uniforms.parma={value:s},o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sheet=uv;melonP=position*1000.;
    `),o.fragmentShader=a+`uniform float isMelon; uniform sampler2D parma;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    `)},r.customProgramCacheKey=()=>"38f_cured_melon"}function nc(r,e,t){const i=e==="mango18";if(t<1||!i&&e!=="milkSnow18"&&e!=="flake18")return;r.envMapIntensity=i?.916:.703;const s=Ct();r.onBeforeCompile=o=>{const a=`varying vec3 shave; varying vec2 ripe;
`;o.uniforms.iceChart={value:s},o.uniforms.isDiced={value:+i},o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      shave=position*1000.;ripe=uv;
    `),o.fragmentShader=a+`uniform sampler2D iceChart; uniform float isDiced;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
    `)},r.customProgramCacheKey=()=>"38f_shaved_milk"}const er=new Map,K=512;function lc(r){const e=r==="cocoa",t=r==="breadCrumb",i=r==="craquelin",s=r==="nougat";let o=428496;const a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),h=new Float32Array(K*K),c=new Float32Array(K*K),n=i?[[640,2,5.92],[7812,.84,3.4],[17313,.59,2.5]]:s?[[57,6.5,13.9],[490,2.6,7.12],[5123,1,3.5]]:t?[[36,15,49],[155,5.2,23],[1940,1,8.21]]:e?[[87,6,18],[779,2,8.98],[4119,.81,5.15]]:[[54,7,21],[984,1.3,6.7],[2853,1,4.33]];for(const[u,f,p]of n)for(let d=0;d<u;d++){const m=a()*K,g=a()*K,y=f+(p-f)*a()**2,x=a()*6.28,b=Math.cos(x),v=Math.sin(x),w=y*(.93+.21*a()),C=y*(.52+.66*a()),z=Math.ceil(y*1.52),S=.44+.56*a();for(let _=-z;_<=z;_++)for(let T=-z;T<=z;T++){const A=(T*b+_*v)/w,P=(_*b-T*v)/C;let B=A*A+P*P;if(B>2.2)continue;B*=1+.34*Math.sin(A*6+4.2*P+x)*Math.cos(P*4.6+x);const I=(Math.floor(m)+T+K)%K+(Math.floor(g)+_+K)%K*K,O=Math.max(0,1-B)**.43,$=Math.max(0,1-Math.abs(1-B)*2.7);h[I]=Math.max(h[I],S*O),c[I]=Math.max(c[I],$)}}const l=new Uint8Array(K*K*4);for(let u=0,f=0;u<K;u++)for(let p=0;p<K;p++,f++){const d=a()-.5+.33*Math.sin(p*.674+u*.29)*Math.abs(Math.cos(u*.673)),m=.884-h[f]*(i?.496:s?.607:t?.472:e?.871:.714)+.147*d+.19*c[f];l[4*f]=Math.min(255,Math.max(3,m*255)),l[4*f+1]=Math.min(255,Math.max(3,(m-.038*h[f])*255)),l[4*f+2]=Math.min(255,Math.max(3,(m-.081*h[f])*255)),l[4*f+3]=255}return l}function cc(r,e){if(er.has(r))return er.get(r);const t=new q(lc(r),K,K);return t.wrapS=t.wrapT=1e3,t.generateMipmaps=!0,t.magFilter=1006,t.minFilter=1008,t.needsUpdate=!0,t.userData.shared=!0,t.anisotropy=4,er.set(r,t),t}function hc(r,e,t){["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(e)&&(r.roughness=e==="nougat"?.452:e==="cocoa"?.652:.724,r.envMapIntensity=.91,t>1&&(r.map=r.bumpMap=cc(e),r.bumpScale=e==="nougat"?57e-5:e==="craquelin"?69e-5:e==="cocoa"?59e-5:96e-5))}const uc={lotusLeaf:[.21,.796,.063,.411,.331],socarrat:[.293,.638,.091,.246,.441],shari:[.196,.513,.116,.347,.264],stickyRice:[.151,.823,.164,.331,.217],bomba:[.17,.617,.173,.374,.293],riceJelly:[.19,.519,.179,.331,.183],starchThread:[.116,1.182,.037,.462,.316],curedYolk:[.33,.618,.084,.336,.141],aubergine:[.183,.821,.19,.512,.231],plumTomato:[.151,.947,.266,.471,.226],courgette:[.213,.762,.198,.49,.27],charPeel:[.177,.921,.083,.47,.316],piperade:[.171,.839,.139,.361,.217],poached:[.237,.752,.184,.316,.336],eggOil:[.113,1.393,.047,.459,.237],yolkLip:[.155,1.016,.132,.339,.041],matbucha:[.214,.892,.091,.347,.246],tomatoSkin:[.193,.913,.131,.321,.367],parsley:[.323,.493,.071,.261,.522],paprikaOil:[.141,1.17,.037,.341,.344],ironPan:[.438,.539,0,.281,.268],couscous:[.347,.561,.219,.308,.72],lambJus:[.158,.631,.051,.471,.43],lamb:[.253,.932,.083,.417,.522],lambCore:[.213,.819,.144,.473,.273],apricot:[.167,1.036,.188,.315,.41],onion:[.194,.915,.147,.467,.531],terracotta:[.229,.772,.031,.519,.451],gruyere:[.19,1.064,.071,.371,.354],stringCheese:[.171,1.128,.144,.489,.143],bechamel:[.187,.873,.239,.384,.291],floret:[.284,.541,.178,.432,.443],brassica:[.221,.635,.217,.417,.346],confitGarlic:[.173,1.162,.217,.53,.27],garlicThread:[.154,.871,.311,.465,.314],garlicCoat:[.276,.686,.177,.416,.41],potatoRind:[.254,.877,.078,.371,.672],potatoFlour:[.443,.273,.222,.255,.812],allium:[.207,.977,.132,.231,.661],diced:[.178,1.51,.071,.544,.316],lombarda:[.234,.927,.087,.443,.51],periostracum:[.233,.751,.013,.326,.527],motherPearl:[.182,1.23,.058,.481,.336],abalone:[.188,1.14,.097,.428,.344],octopus:[.208,1.18,.029,.434,.569],byssus:[.243,.751,.008,.219,.43],whelk:[.316,.654,.026,.28,.18],buccal:[.215,.939,.114,.497,.32],prawnShell:[.193,1.024,.106,.449,.316],prism:[.158,1.129,.161,.386,.228],prawn:[.217,.784,.236,.435,.36],valve27:[.35,.64,.011,.116,.12],meat27:[.266,1.19,.101,.272,.088],mantle27:[.251,1.117,.029,.197,.082],tab27:[.312,.968,.078,.196,.139],water27:[.085,1.61,.011,.196,.106],nacre:[.194,.861,.118,.311,.229],oyster:[.195,.94,.217,.338,.32],mantle:[.176,1.231,.193,.381,.376],gill:[.207,.86,.039,.423,.36],brine:[.123,1.691,.038,.39,.118],coral:[.179,.96,.161,.382,.287],adductor:[.189,1.12,.203,.338,.35],carapace:[.207,1.16,.011,.332,.613],legShell:[.229,1.09,.037,.386,.827],pearl:[.181,.88,.236,.491,.414],fibres:[.213,.972,.246,.454,.382],lobes:[.211,.943,.204,.46,.422],tomalley:[.231,.814,.039,.321,.85],opalescent:[.183,1.03,.151,.452,.247],puff:[.237,.827,.037,.281,.672],porcini:[.252,.714,.057,.342,.44],capSkin:[.21,.738,.023,.272,.385],veloute:[.218,.586,.164,.312,.471],basilOil:[.136,1.22,.018,.717,.172],xiaolong:[.186,1.096,.237,.526,.457],porkPaste:[.242,.69,.114,.411,.482],soupGold:[.171,.364,.023,.38,.18],soupFat:[.113,1.453,.061,.697,.139],wheat:[.44,.397,.041,.26,.762],sweetButter:[.253,.697,.146,.478,.36],butterOil:[.18,1.08,.135,.617,.34],honey:[.125,1.614,.074,.884,.149],burnish:[.218,.897,.013,.422,.63],silkBread:[.594,.092,.461,.23,.57],eggWash:[.295,.76,.083,.266,.637],lamella:[.479,.19,.104,.214,.72],bakedCustard:[.234,.744,.316,.388,.372],lemon:[.184,.961,.075,.466,.291],meringue:[.286,.476,.13,.331,.43],amande:[.495,.171,.094,.24,.839],sugarCrust:[.519,.217,.086,.23,.66],duckLean:[.357,.39,.126,.514,.34],cured:[.286,.711,.121,.49,.345],duckFat:[.236,.72,.18,.455,.485],honeySkin:[.193,.923,.054,.488,.41],figConserve:[.158,1.13,.136,.583,.271],raspberry:[.169,.934,.116,.526,.316],ume:[.228,.76,.193,.48,.376],cucumber:[.217,.864,.239,.391,.382],oilGland:[.371,.268,.037,.33,.34],lenticel:[.346,.317,.053,.29,.33],bundle:[.182,1.012,.139,.36,.49],succulent:[.218,.876,.136,.48,.46],ruby:[.167,.917,.123,.524,.32],pitaya:[.19,.97,.112,.69,.38],yellowRind:[.339,.287,.029,.12,.35],seedPip:[.264,.38,.017,.33,.41],confit:[.208,.62,.134,.369,.277],silkTofu:[.251,.693,.117,.417,.53],curd:[.341,.263,.079,.347,.26],goma:[.176,1.13,.079,.571,.23],seedOil:[.204,1.124,.077,.434,.264],snapChoco:[.447,.133,.014,.113,.881],sesameMilk:[.413,.328,.031,.179,.512],tahini:[.154,.852,.009,.52,.116],vesicle:[.164,1.127,.156,.576,.292],nectar:[.124,1.391,.086,.826,.158],adzuki:[.256,.81,.043,.38,.422],matcha:[.48,.367,.069,.37,.51],starch:[.565,.21,.131,.29,.73],milkIce:[.365,.47,.087,.41,.89],crystal:[.112,2.58,.05,1.6,.217],burnt:[.321,.434,.011,.32,.88],flan:[.254,.61,.118,.58,.24],caramel:[.133,1.43,.012,.92,.15],creme:[.257,.825,.101,.42,.34],mirror:[.128,1.28,.014,.61,.11],cheeseHeart:[.247,.69,.147,.425,.27],silken:[.32,.54,.076,.44,.41],avocado:[.294,.78,.049,.32,.81],crabSilk:[.267,.67,.087,.53,.42],mozza:[.223,1.65,.069,.66,.31],panna:[.185,1.86,.087,.71,.21],syrup:[.157,1.16,.014,.91,.17],ganache:[.162,.894,.008,.76,.11],mash:[.357,.51,.064,.43,.86],olive:[.197,.58,.032,.58,.17],yolk:[.17,1.12,.062,.64,.23],velvet:[.241,.7,.056,.47,.45],pulpJuice:[.186,.79,.072,.62,.42],lacquer:[.147,1.24,.043,.66,.2],vein:[.34,.41,.069,.51,.42]};function fc(r,e){const t=uc[e];if(!t)return;const[i,s,o,a,h]=t;r.roughness=i,r.envMapIntensity=.93,r.onBeforeCompile=c=>{c.uniforms.milk={value:[s,o,a,h]},c.vertexShader=`varying vec3 vFlow;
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
      #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"isle38_scatter_coat_2"}const{sin:N,cos:H,sqrt:Te,abs:rt,exp:ni,min:li,max:V,hypot:ci}=Math,Gt=Math.PI,zt=2*Gt,L=(r,e=0,t=1)=>r<e?e:r>t?t:r,ot=(r,e,t)=>r+(e-r)*t,U=r=>L(r)**2*(3-2*L(r));function ie(r=1){let e=r>>>0;return(t=0,i=1)=>{e=e+1831565813|0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),ot(t,i,((s^s>>>14)>>>0)/4294967296)}}const Lo=(r,e)=>[r[0]+e[0],r[1]+e[1],r[2]+e[2]],pc=(r,e)=>[r[0]-e[0],r[1]-e[1],r[2]-e[2]],Xi=(r,e)=>[r[0]*e,r[1]*e,r[2]*e],Bo=(r,e,t)=>[ot(r[0],e[0],t),ot(r[1],e[1],t),ot(r[2],e[2],t)],tr=(r,e)=>[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]],ir=r=>Xi(r,1/(ci(...r)||1)),Do=(r,e,t)=>[r[0]+e[0]*t,r[1]+e[1]*t,r[2]+e[2]*t],dc=(r,e)=>[H(e)*r[0]+N(e)*r[2],r[1],-N(e)*r[0]+H(e)*r[2]],mc=(r,e)=>[r[0],H(e)*r[1]-N(e)*r[2],H(e)*r[2]+N(e)*r[1]],gc=(r,e)=>[H(e)*r[0]-N(e)*r[1],N(e)*r[0]+H(e)*r[1],r[2]],Po=(r,[e=0,t=0,i=0])=>dc(mc(gc(r,i),e),t),sr=new Map;function Yi(r){return Array.isArray(r)?r:(sr.has(r)||sr.set(r,new wt(r).toArray()),sr.get(r))}const yc=(r,e)=>Xi(Yi(r),V(0,e)),rr=(r,e,t)=>Bo(Yi(r),Yi(e),L(t)),xc=(r,e,t=1)=>[r[0],r[1],r[2],t===1?e:yc(e,t)],or=new Map,ar=new Map;let nr;const Ae=256;function bc(){if(nr)return nr;const r=new Float64Array(Ae*Ae),e=ie(18849),t=a=>{const h=Float64Array.from({length:a*a},()=>e(-1,1)),c=new Int16Array(Ae),n=new Float64Array(Ae);for(let l=0;l<Ae;l++){const u=l*a/Ae;c[l]=Math.floor(u),n[l]=U(u-c[l])}return(l,u)=>{const f=c[l],p=(f+1)%a,d=c[u]*a,m=(c[u]+1)%a*a,g=n[l];return ot(ot(h[d+f],h[d+p],g),ot(h[m+f],h[m+p],g),n[u])}},i=t(96),s=t(33),o=t(11);for(let a=0,h=0;a<Ae;a++)for(let c=0;c<Ae;c++)r[h++]=.42*e(-1,1)+.43*i(c,a)+.36*s(c,a)+.23*o(c,a);return nr=r}function vc(r,e){const t=bc(),i=new Uint8Array(Ae*Ae*4);for(let s=0,o=0;s<t.length;s++){const a=t[s],h=r==="bake"&&a<-.52?.2:0,c=L(1-e*(.48-a*.58)-h);i[o++]=Math.round(255*L(c+.04*h)),i[o++]=Math.round(255*c),i[o++]=Math.round(255*L(c-.62*h)),i[o++]=255}return i}const wc=(r,e)=>r==="bake"?r:e;function Mc(r,e,t){const i=wc(r,e);if(or.has(i))return or.get(i);const s=new q(vc(r,e),Ae,Ae);return s.wrapS=s.wrapT=1e3,s.generateMipmaps=!0,s.minFilter=1008,s.magFilter=1006,s.needsUpdate=!0,s.userData.shared=!0,or.set(i,s),s}const lr={...Ao,...Ir,film96:[.168,0,18e-6,.017],puree91:[.33,0,47e-6,.143],virgin91:[.121,0,3e-6,.003],hull91:[.193,0,22e-6,.073],pea91:[.263,0,39e-6,.091],siuBark:[.158,0,114e-6,.194],siuLean:[.196,0,68e-6,.149],siuBone:[.297,0,173e-6,.139],siuFat:[.179,0,107e-6,.116],siuPlum:[.127,0,61e-6,.037],siuJus:[.122,0,7e-6,.021],turnipSilk:[.206,0,49e-6,.053],loBak:[.153,0,69e-6,.049],pan68:[.263,0,91e-6,.051],pulp68:[.226,0,57e-6,.051],shred68:[.185,0,51e-6,.051],malt68:[.112,0,19e-6,.058],shahe:[.412,0],prawn66:[.414,0],soy66:[.217,0],garoupa:[.183,0,103e-6,.072],fishFlake:[.118,0,41e-6,.057],fishRib:[.213,0,69e-6,.071],fishStock:[.124,0,4e-6,.039],chive64:[.186,0,39e-6,.071],garoupaWrap:[.179,0,93e-6,.068],chengFen:[.353,0],haMeat:[.396,0],haMince:[.549,0],bambooShoot:[.496,0],goldSand:[.371,0,22e-5,.141],thigh67:[.219,0,101e-6,.113],blackCap:[.164,0,47e-6,.097],stickyRice:[.164,0,68e-6,.039],bomba:[.181,0,67e-6,.049],riceJelly:[.161,0,31e-6,.031],starchThread:[.113,0,11e-6,.027],curedYolk:[.31,0,173e-6,.13],lotusLeaf:[.172,0,161e-6,.119],peaSkin:[.177,0,37e-6,.055],socarrat:[.224,0,103e-6,.101],mash90:[.549,0],snow90:[.439,0],cuke90:[.375,0],maiMince:[.56,0],wonton:[.44,0],tobiko:[.162,0],tobikoMembrane:[.092,0],beadLens:[.223,0],aubergine:[.178,0,53e-6,.13],plumTomato:[.139,0,32e-6,.091],courgette:[.193,0,34e-6,.09],charPeel:[.161,.036,73e-6,.136],piperade:[.174,0,77e-6,.162],oliveTrace:[.126,.014,11e-6,.022],poached:[.234,0,91e-6,.071],eggOil:[.107,.021,9e-6,.021],yolkLip:[.136,0,37e-6,.016],matbucha:[.172,0,236e-6,.172],tomatoSkin:[.183,.021,84e-6,.114],parsley:[.291,0,107e-6,.17],paprikaOil:[.137,.014,13e-6,.017],ironPan:[.451,.41,217e-6,.327],sourdough:[.671,0,361e-6,.274],toastEdge:[.523,0,328e-6,.166],couscous:[.342,0,79e-6,.12],lambJus:[.142,0,33e-6,.071],lamb:[.238,.023,231e-6,.131],lambCore:[.208,0,104e-6,.18],apricot:[.172,0,91e-6,.154],onion:[.171,0,87e-6,.15],terracotta:[.224,.051,144e-6,.134],belly:[.308,0],sashiCut:[.357,0,22e-6,.037],daikon:[.356,0,18e-6,.029],shoyu:[.159,0,9e-6,.036],kiln:[.277,.016,91e-6,.119],celadon37:[.251,0,67e-6,.147],shiso37:[.49,0,47e-6,.107],shari:[.198,0,17e-6,.028],broil:[.194,.038,172e-6,.11],unagiEdge:[.352,.018,219e-6,.156],kabaskin:[.257,.179,293e-6,.221],ikuraSkin:[.123,.019],ikuraCentre:[.352,0],gomaDry:[.432,0,63e-6,.079],eggTurn:[.373,0,121e-6,.121],quinoaHeart:[.179,0,24e-6,.061],quinoaGerm:[.239,0,19e-6,.047],kabocha:[.248,0,161e-6,.213],babySpinach:[.264,0,74e-6,.156],pepita:[.367,0,132e-6,.176],walnut:[.421,0,29e-6,.059],crystalCup:[.136,0],crystalRim:[.107,0],clarityLid:[.173,0],dashi:[.298,0,83e-6,.086],tetsu:[.221,0,138e-6,.113],masa:[.643,0,241e-6,.16],guac:[.274,0,147e-6,.119],cochinita:[.312,0,121e-6,.144],pappardelle:[.181,0,99e-6,.011],formaggio:[.423,0,419e-6,.151],tuber:[.271,0,167e-6,.091],panna:[.133,0,0],ribeye:[.212,0,22e-5,.084],primeBark:[.472,0,421e-6,.091],auJus:[.123,0,0],lipid:[.209,0,0],cornicione:[.498,0,367e-6,.093],pomodoro:[.144,0,128e-6,.093],filata:[.182,0,58e-6,.061],basilico:[.214,0,58e-6,.132],allium:[.139,.031,23e-6,.077],diced:[.267,0,68e-6,.071],lombarda:[.278,0,59e-6,.102],scaled:[.233,.417,93e-6,.314],kombu:[.159,.057,34e-6,.093],cedar:[.651,0,84e-6,.096],cured:[.289,0,71e-6,.091],kasanegi:[.227,0,72e-6,.084],shiso:[.421,0,209e-6,.251],leafVein:[.398,0],wasabi:[.489,0,243e-6,.261],porphyra:[.338,.097,368e-6,.222],butterPear:[.329,0,92e-6,.086],crabflake:[.272,0,143e-6,.121],kyuri:[.174,0,43e-6,.061],squidSkin:[.19,0,131e-6,.072],squidCore:[.174,0,84e-6,.061],squidFin:[.204,0,11e-5,.064],yuzuJus:[.101,0],celadon:[.161,.023,6e-5,.042],citrusOil:[.226,0,275e-6,.107],grapeHeart:[.282,0,118e-6,.145],grapeSkin:[.089,0],pressedGlass:[.081,.214],ponzu:[.137,.032],periostracum:[.26,.113,271e-6,.318],motherPearl:[.137,.176,151e-6,.106],abalone:[.194,0,132e-6,.123],octopus:[.211,0,281e-6,.271],byssus:[.238,.131,219e-6,.24],whelk:[.323,0,523e-6,.267],buccal:[.22,0,216e-6,.183],prawnShell:[.178,0,121e-6,.116],prism:[.182,0,78e-6,.093],prawn:[.227,0,118e-6,.094],calcite:[.586,0,.001196,.48],nacre:[.194,0,102e-6,.095],oyster:[.193,0,102e-6,.083],mantle:[.172,0,103e-6,.103],gill:[.217,0,162e-6,.141],brine:[.139,0,25e-6,.054],coral:[.165,0,241e-6,.131],adductor:[.231,0,127e-6,.079],isleTail:[.352,0,106e-6,.08],toastTail:[.364,0,68e-6,.069],isleSweet:[.323,0,73e-6,.073],carapace:[.335,0,142e-6,.14],legShell:[.241,0,462e-6,.197],pearl:[.22,0,144e-6,.12],fibres:[.24,0,167e-6,.13],lobes:[.303,0,74e-6,.09],tomalley:[.267,0,39e-5,.213],opalescent:[.178,0,118e-6,.12],walnut:[.394,0,519e-6,.226],puff:[.242,0,564e-6,.186],porcini:[.232,0,173e-6,.148],capSkin:[.247,0,21e-5,.16],veloute:[.227,0,113e-6,.073],herbChip:[.429,0,217e-6,.216],basilOil:[.137,0,17e-6,.083],xiaolong:[.224,0,107e-6,.047],porkPaste:[.248,0,216e-6,.123],scallion:[.279,0,97e-6,.112],soupGold:[.154,0,28e-6,.039],soupFat:[.121,0,13e-6,.018],wheat:[.462,0,592e-6,.252],sweetButter:[.253,0,152e-6,.063],butterOil:[.231,0,43e-6,.073],honey:[.127,0,14e-6,.043],burnish:[.364,0],meringue10:[.649,0],vermicelli10:[.527,0],marron10:[.336,0],eggWash:[.323,0,419e-6,.176],lamella:[.499,0,294e-6,.159],silkBread:[.672,0,262e-6,.161],bakedCustard:[.435,0],cutLemon:[.232,0],lemon:[.213,0,58e-6,.063],meringue:[.34,0,213e-6,.098],amande:[.497,0,443e-6,.159],sugarCrust:[.519,0,618e-6,.215],duckLean:[.367,0,177e-6,.193],cured:[.298,0,99e-6,.112],duckFat:[.235,0,93e-6,.103],honeySkin:[.219,0,342e-6,.217],figConserve:[.179,0,92e-6,.098],raspberry:[.204,0,124e-6,.097],slate:[.587,0,672e-6,.296],ume:[.213,0,159e-6,.098],cucumber:[.214,0,144e-6,.217],oilGland:[.358,0,46e-5,.17],lenticel:[.352,0,24e-5,.17],russet:[.621,0,53e-5,.189],bundle:[.231,0,182e-6,.17],succulent:[.224,0,17e-5,.081],ruby:[.175,0,16e-5,.073],pitaya:[.217,0,21e-5,.077],pith:[.638,0,719e-6,.256],yellowRind:[.331,0,551e-6,.186],seedPip:[.252,0,118e-6,.166],aril:[.138,0,26e-6,.089],confit:[.219,0,83e-6,.063],whey48:[.127,0,14e-6,.021],satinCup:[.239,.047,148e-6,.061],silkTofu:[.29,0,112e-6,.066],curd:[.341,0,187e-6,.114],goma:[.198,0,67e-6,.13],seedOil:[.253,0,34e-6,.06],snapChoco:[.513,0,467e-6,.24],sesameMilk:[.471,0,391e-6,.197],sesame:[.365,0,74e-6,.081],tahini:[.157,0,14e-6,.043],birch:[.531,0,129e-6,.084],stampedFoil:[.247,.663,854e-6,.27],granule:[.177,0],packedIce:[.263,0],rime:[.132,.031],dew:[.077,.011],tumbler:[.115,.021],vesicle:[.156,0,71e-6,.057],nectar:[.118,0,14e-6,.027],starch:[.618,0,325e-6,.124],matcha:[.502,0,499e-6,.164],adzuki:[.296,0,221e-6,.152],ham45:[.441,0],melon45:[.317,0],milkSnow18:[.528,0],flake18:[.519,0],mango18:[.339,0],milkIce:[.363,0,38e-5,.162],crystal:[.113,.061,48e-6,.12],burnt:[.335,0,342e-6,.314],breadFry:[.456,0,381e-6,.142],gruyere:[.211,0,213e-6,.191],stringCheese:[.18,0,37e-6,.057],bechamel:[.176,0,91e-6,.116],floret:[.283,0,347e-6,.232],brassica:[.268,0,193e-6,.117],confitGarlic:[.191,0,22e-6,.032],garlicThread:[.173,0,38e-6,.061],potatoRind:[.271,0,251e-6,.173],potatoFlour:[.426,0,299e-6,.178],garlicCoat:[.324,0,134e-6,.082],flan:[.243,0,66e-6,.043],caramel:[.135,0,16e-6,.012],creme:[.252,0,145e-6,.104],cheeseHeart:[.24,0,127e-6,.071],silken:[.29,0,233e-6,.113],mirror:[.125,0,8e-6,.016],crepeTop:[.506,0],crepeEdge:[.564,0],airy:[.482,0],fraise:[.341,0],rose1:[.43,0],whip:[.493,0],crepeBed:[.482,0],puffShell:[.632,0],biscuit:[.67,0],pistachio:[.487,0],nutPaste:[.365,0],avocado:[.313,0,457e-6,.129],crabSilk:[.245,0,259e-6,.128],mozza:[.282,0,61e-6,.038],panna:[.218,0,33e-6,.028],syrup:[.147,0],ganache:[.17,0,2e-5,.063],mash:[.41,0,67e-5,.213],velvet:[.269,0,107e-6,.11],pulpJuice:[.228,0,104e-6,.128],lacquer:[.155,0,8e-5,.059],vein:[.284,0,119e-6,.144],sashimi:[.226,0,198e-6,.127],fat:[.394,0,174e-6,.085],tare:[.148,0,79e-6,.096],nori:[.358,0,665e-6,.426],rice:[.367,0,112e-6,.102],chitin:[.336,0,19e-5,.179],seaMeat:[.387,0,172e-6,.119],butter:[.164,0,122e-6,.089],wrap:[.217,.155,75e-6,.062],cream:[.431,0,47e-5,.205],wafer:[.536,0,68e-5,.29],berry:[.141,0,21e-5,.123],pulp:[.217,0,21e-5,.186],dry:[.65,0,39e-5,.24],bake:[.56,0,49e-5,.31],soft:[.46,0,24e-5,.162],wet:[.329,0,19e-5,.131],glaze:[.16,0,95e-6,.085],gloss:[.13,0],silk:[.4,0],shell:[.34,0,15e-5,.145],kraft:[.81,0,47e-5,.294],paper:[.71,0,8e-5,.055],gold:[.26,.68,23e-6,.048],steel:[.21,.84],plate:[.19,0],foil:[.36,.78],matte:[.57,0],pet:[.095,.21],glass:[.085,.12],juice:[.17,0],fog:[.33,0],roe:[.13,0]},E={daikon:.49,hull91:.473,virgin91:.714,wrapCell:.078,squidFin:.627,yuzuJus:.452,soupGold:.894,soupFat:.718,honey:.581,butterOil:.619,aril:.324,satinCup:.176,tumbler:.092,rime:.167,dew:.161,tare:.63,butter:.78,pet:.122,glass:.16,juice:.67,fog:.35,roe:.29};E.consomme72=.317,E.film96=.067,E.testa96=.292,E.salt96=.737,E.ikuraSkin=.316,E.crystalCup=.071,E.crystalRim=.364,E.clarityLid=.138,E.whey48=.396,E.turnipSilk=.837,E.starchThread=.44,E.tobikoMembrane=.34,E.beadLens=.622,E.garlicCoat=.744,E.brine=.344,E.prism=.576,E.grapeSkin=.565,E.pressedGlass=.183,E.ponzu=.638,E.kombu=.364,E.flatCover=.074,E.oliveTrace=.487;const Io=typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope?new Ar:null;function Cc(r,e=2){if(Io)return Io;const t=r==="maiMince"||r==="wonton"||As(r)||Us(r),i=e>1&&(lr[r]?.[2]||t||["cocoa","breadCrumb","toastCut","nougat","craquelin"].includes(r)),s=r+":"+e;if(!ar.has(s)){const[o,a,h=0,c=0]=lr[r]||lr.soft,n={vertexColors:!0,roughness:o,metalness:a,side:2};i&&h&&(!_o(r)&&!ho(r)&&!oo(r)&&(n.map=n.bumpMap=Mc(r,c)),n.bumpScale=h),["glaze","gloss","plate","berry","wrap"].includes(r)&&(n.envMapIntensity=2.48),(r==="wet"||r==="shell")&&(n.envMapIntensity=1.56),(r==="gold"||r==="steel")&&(n.envMapIntensity=1.47),r in E&&(n.transparent=!0,n.depthWrite=!1,n.opacity=E[r],n.envMapIntensity=1.6);const l=new ya(n);l.userData.shared=!0,l.name="食材 • "+r;const u={sashimi:1.22,tare:1.71,nori:.42,rice:.47,chitin:.72,seaMeat:.48,butter:1.7,wrap:1.63,pulp:1.5,berry:2.57,gloss:1.3,roe:2.3,glaze:1.42,wet:.7,gold:.72,steel:1.35,stampedFoil:1.586,plate:.7,shell:.87}[r];if(u&&(l.onBeforeCompile=f=>{f.uniforms.isleSheen={value:u},i&&h&&(f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+(.934-sampledDiffuseColor.g)*.67,.13,.69);`)),f.fragmentShader=`uniform float isleSheen;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_food_sheen"+(i&&h?"_wet":"")),r==="roe"&&(l.side=1,l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 V=normalize(vViewPosition);
          vec3 R=normalize((vec4(reflect(-V,normal),0.)*viewMatrix).xyz);
          float glint=pow(max(0.,dot(R,normalize(vec3(.79,.73,.27)))),89.);
          float key=pow(max(0.,dot(R,normalize(vec3(-.8,.72,.53)))),52.);
          float line=exp(-pow(abs(R.y-.63)*32.,2.))*smoothstep(-.26,.5,R.x);
          float rim=pow(1.-clamp(abs(dot(V,normal)),0.,1.),.84);
          float gleam=glint+line*.76+key*.98;
          outgoingLight+=vec3(1.,.87,.49)*(gleam*2.86+rim*.174);
          diffuseColor.a=clamp(.36+rim*.57+gleam*.46,.33,.96);
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_ikura"),(r==="cream"||r==="wafer")&&(l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 lift=vec3(1.,.77,.62)*diffuseColor.rgb;
          float softness=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=lift*(.105+.085*softness);
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_whip"),(r==="glass"||r==="pet")&&(l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 vClear = normalize(vViewPosition);
          vec3 rClear = normalize((vec4(reflect(-vClear,normal),0.)*viewMatrix).xyz);
          float rimClear = pow(clamp(1.-abs(dot(normal,vClear)),0.,1.),3.);
          float lightClear = exp(-pow(abs(rClear.y-.613)*41.,2.))*smoothstep(-.28,.41,rClear.x)
                          + exp(-pow(abs(rClear.x+.62)*26.,2.))*smoothstep(-.3,.48,rClear.y);
          outgoingLight = mix(outgoingLight*.82, vec3(.32,.61,.67), rimClear*.53)
                        + vec3(1.,.91,.78)*lightClear*1.9;
          diffuseColor.a = clamp(diffuseColor.a+.57*rimClear+.29*lightClear,.08,.91);
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_clear_food"),r==="aril"&&(l.side=0,l.envMapIntensity=.97,l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_golden_aril"),r==="satinCup"&&(l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
             #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_satin_glass"),r in E&&(l.forceSinglePass=!0),fc(l,r),Fo(l,r),j1(l,r),r==="motherPearl"){const f=l.onBeforeCompile;l.onBeforeCompile=p=>{f(p),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
            float x38=length(vFlow.xz*vec2(.793,1.163));
            float y38=sin(vFlow.z*.673+x38*.571)+cos(vFlow.x*.41);
            float band38=dot(eye,normal)*13.3+.472*x38+.844*y38;
            float silver38=.15+.084*sin(6.6*x38+.338*y38);
            vec3 tint38=vec3(.978,1.,.987)+silver38*cos(band38+vec3(1.28,3.346,5.436));
            outgoingLight=mix(outgoingLight,outgoingLight*tint38,.61+.264*edge);
            #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_ear_shell"}if(r==="nacre"||r==="brine"){const f=l.onBeforeCompile;l.onBeforeCompile=p=>{f(p),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",r==="nacre"?`
             float fringe = dot(eye,normal)*9.3+vFlow.y*.21;
             vec3 pearl = vec3(.95,.98,1.)+.116*cos(fringe+vec3(.7,2.37,3.86));
             outgoingLight=mix(outgoingLight,outgoingLight*pearl,.461+edge*.474);
             #include <opaque_fragment>
          `:`
             float gleam=dot(spec,vec3(.399,.288,.411));
             outgoingLight=mix(outgoingLight,outgoingLight*.672+vec3(.14,.105,.057),.46);
             diffuseColor.a=clamp(.257+.54*edge+.466*gleam,.23,.956);
             #include <opaque_fragment>
          `)},l.customProgramCacheKey=()=>"isle38_valve_"+r}if(r==="honey"){const f=l.onBeforeCompile;l.onBeforeCompile=p=>{f(p),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
              float sugarRim = pow(1.0-clamp(dot(eye,normal),0.,1.),2.);
              float transmission = clamp(1.0-diffuseColor.g*.74,0.6,1.0);
              float freshLight = clamp(dot(spec,vec3(.91,.96,.737)),0.,1.);
              diffuseColor.a = clamp((.516+sugarRim*.211)*transmission + .533*freshLight,.398,.984);
              outgoingLight *= vec3(.973,.927,.75);
              outgoingLight += vec3(.96,.621,.31)*sugarRim*.114;
              #include <opaque_fragment>`)},l.customProgramCacheKey=()=>"isle38_honey_glaze"}hc(l,r,e),wa(l,r,e),oc(l,r),nc(l,r,e),ac(l,r,e),X1(l,r,e),rc(l,r,e),ic(l,r,e),J1(l,r,e),O1(l,r,e),p1(l,r,e),I1(l,r,e),x1(l,r,e),M1(l,r,e),k1(l,r,e),T1(l,r,e),Jl(l,r,e),Al(l,r,e),Bl(l,r,e),Pl(l,r,e),ql(l,r,e),El(l,r,e),fl(l,r,e),Xa(l,r,e),nl(l,r,e),Fl(l,r,e),Aa(l,r,e),_l(l,r,e),Da(l,r,e),gl(l,r,e),vl(l,r,e),zl(l,r,e),Wl(l,r,e),Xl(l,r,e),o1(l,r,e),Kl(l,r,e),$1(l,r,e),Gl(l,r,e),r==="wrapCell"&&(Fo(l,"pressedGlass"),l.customProgramCacheKey=()=>"qy_38_soft_cello"),Nl(l,r,e),W1(l),_a(l,r,e),l.map&&l.map!==n.map&&l.map===l.bumpMap&&l.map.colorSpace===""&&(l.userData.reliefField=!0),ar.set(s,l)}return ar.get(s)}class zc{constructor(e,t){this.kind=e,this.part=t,this.xyz=[],this.rgb=[],this.uv=[],this.ix=[]}push(e,t){let[i,s,o,a=t,h=1]=e;const c=Yi(a);this.xyz.push(i*.001,s*.001,o*.001),this.rgb.push(c[0]*h,c[1]*h,c[2]*h),(As(this.kind)||Us(this.kind))&&(this.fresh??(this.fresh=[])).push(e[7]??c[3]??.25,e[8]??c[4]??.34,e[9]??c[5]??.91,e[10]??c[6]??0),this.kind==="crepeBed"&&(this.fruit??(this.fruit=[])).push(e[7]??0,e[8]??0,e[9]??1,e[10]??0),this.kind==="maiMince"&&c.length>8?this.uv.push(c[7],c[8]):this.kind==="haMince"?this.uv.push((o+.37*i)*.061,(s-.217*i)*.068):this.uv.push(e[5]??(i+.36*o-.127*s)*.026,e[6]??(s-.63*o+.22*i)*.026),(this.kind==="maiMince"||this.kind==="wonton")&&(this.steam??(this.steam=[])).push(e[7]??c[3]??.17,e[8]??c[4]??.213,e[9]??c[5]??.571,e[10]??c[6]??0),this.kind==="maiMince"&&((this.filling??(this.filling=[])).push(c[9]??0,c[10]??0,c[11]??0,c[12]??.41),(this.sliver??(this.sliver=[])).push(c[13]??0)),this.kind==="belly"&&(this.belly??(this.belly=[])).push(e[7],e[8],e[9],e[10]),(this.kind==="ribeye"||this.kind==="primeBark")&&(this.sections??(this.sections=[])).push(e[7]??.047,e[8]??.146,e[9]??.57,e[10]??.41)}build(e){const t=new Mi;if(t.setAttribute("position",new ue(this.xyz,3)),t.setAttribute("color",new ue(this.rgb,3)),t.setAttribute("uv",new ue(this.uv,2)),t.setIndex(this.ix),t.computeVertexNormals(),this.fruit&&t.setAttribute("cutFlesh",new ue(this.fruit,4)),this.fold&&(t.userData.fold=this.fold),this.drape&&(t.userData.drape=this.drape),this.kind==="guac"&&e===2&&t.setAttribute("pressed59",new pt(new Uint8Array(this.xyz.length/3),1,!0)),this.yolk&&(t.userData.yolk=this.yolk),this.grids&&this.ix.length>=12540&&(t.userData.patchLayout=new Uint32Array(this.grids)),e===2&&["puree91","pea91","hull91","virgin91"].includes(this.kind)){const s=this.kind==="virgin91"?[.273,.61,.29,1]:[.614,.213,.197,.893],o=this.meal||new Float32Array(this.xyz.length/3*4);if(!this.meal)for(let a=0;a<o.length;a++)o[a]=s[a%4];t.setAttribute("meal91",new ue(o,4))}if(this.fresh&&t.setAttribute("freshSurface",new ue(this.fresh,4)),(this.steam||this.fresh)&&e===2&&t.setAttribute("foodOrigin",t.attributes.position.clone()),this.filling&&t.setAttribute("filling65",new ue(this.filling,4)),this.sliver&&t.setAttribute("leanHeight",new ue(this.sliver,1)),this.steam&&t.setAttribute("steam65",new ue(this.steam,4)),this.belly&&t.setAttribute("myotome",new ue(this.belly,4)),this.sections&&t.setAttribute("section49",new ue(this.sections,4)),e===2&&this.kind==="stickyRice"){const s=this.grain??new Uint8Array(4*this.xyz.length/3).fill(161);t.setAttribute("grain67",new ua(s,4,!0))}const i=new ma(t,Cc(this.kind,e));return i.receiveShadow=!0,i.castShadow=!(this.kind in E)&&e>=1,i.name=this.kind,this.part>=0&&(i.userData.part=this.part),this.kind in E&&(i.renderOrder=this.kind==="juice"?2:this.kind==="pressedGlass"?5:this.kind==="grapeSkin"?4:3),i}}const St={wrapCell:"glass",pressedGlass:"glass",ponzu:"juice",aril:"juice",satinCup:"glass",tumbler:"glass",rime:"glass",dew:"glass",gold:"gold",steel:"gold",foil:"gold",glass:"glass",pet:"pet",fog:"glass",juice:"juice"};for(const r of["crystalCup","crystalRim","clarityLid"])St[r]=r;St.kombu="juice",St.flatCover="glass",St.consomme72="juice",St.film96="glass",St.testa96="dew";const Sc={sashimi:"wet",fat:"silk",tare:"juice",nori:"wet",rice:"silk",chitin:"wet",seaMeat:"wet",butter:"juice",wrap:"wet",pulp:"wet",cream:"silk",wafer:"silk",berry:"wet",dry:"matte",bake:"matte",soft:"silk",shell:"silk",paper:"matte",wet:"wet",glaze:"wet",gloss:"wet",plate:"wet",steel:"gold",foil:"gold"};class _c{constructor(e={},t=2,{name:i=""}={}){this.item=e,this.detail=t,this.hi=t>=2,this.mid=t>=1,this.seed=(e.seed??91)>>>0,this.rand=ie(this.seed),this.removed=e.removed??[],this.step=e.step||0,this.progress=e.progress||0,this.root=new Pr,this.root.name=i||"isle38_food_"+String(e.id||0).padStart(3,"0"),this.motionSurfaces=this.hi&&ka(e.id),this.buckets=new Map,this.partId=-1,this.pose=null}n(e,t,i){return this.hi?i:this.mid?t:e}at(e=0){return L(this.step+this.progress-e)}has(e){return!this.removed.includes(e)}part(e,t){if(!this.has(e))return;const i=this.partId;this.partId=e,t(e),this.partId=i}place(e,t){const i=this.pose;this.pose=i?s=>i(e(s)):e,t(),this.pose=i}offset(e,t){this.place(i=>Lo(i,e),t)}bucket(e){this.mid?this.hi||(e=Sc[e]||e):e=St[e]||"silk";const t=this.partId,i=e+"_"+t;let s=this.buckets.get(i);return s||this.buckets.set(i,s=new zc(e,t)),s}patch(e,t,i,s,o,a=!1,h=!1){const c=this.bucket(e),n=i+(a?0:1),l=s+(h?0:1),u=c.xyz.length/3;this.motionSurfaces&&this.motionSurfaces.has(e)&&Fa(c,i,s,a,h,u);for(let f=0;f<l;f++)for(let p=0;p<n;p++){const d=o(p/i,f/s,p,f);if(this.pose){const m=this.pose(d);c.push(d.length>7?[m[0],m[1],m[2],...d.slice(3)]:[m[0],m[1],m[2],d[3],d[4],d[5],d[6]],t)}else c.push(d,t);if(p<i&&f<s){const m=u+f*n+p,g=p+1===n?m+1-n:m+1,y=f+1===l?(1-l)*n:n;c.ix.push(m,g,m+y,g,g+y,m+y)}}}lathe(e,t,i,s,o=this.n(10,18,40),a={}){const{a:h=0,span:c=zt,scaleZ:n=1,mod:l=null,seal:u=!1}=a,f=rt(c)>=zt-1e-5,p=(d,m)=>{const[g,y,x=1,b=t]=s[m];let v=[g*H(d),y,g*N(d)*n,b,x];return l&&(v=l(v,d,m,g,y,x)),v[0]+=i[0],v[1]+=i[1],v[2]+=i[2],v};if(this.patch(e,t,o,s.length-1,(d,m,g,y)=>p(h+d*c,y),f),!f&&u)for(const d of[h,h+c]){const m=s.length-1;this.patch(e,t,1,Math.ceil(m/2),(g,y,x,b)=>p(d,x?m-b:b))}}egg(e,t,i,s,o=null,a=this.n(6,10,16),h=this.n(4,6,10),c=null){const[n,l,u]=i,[f,p,d]=s;this.patch(e,t,a,h,(m,g)=>{const y=m*zt,x=(g-.5)*Gt;let b=[f*H(y)*H(x),p*N(x),d*N(y)*H(x)];return o&&(b=Po(b,o)),b[0]+=n,b[1]+=l,b[2]+=u,c?c(b,m,g):(b.push(t,.82+.18*U(g*1.8)),b)},!0)}tube(e,t,i,s,o=this.n(4,8,16),a=this.n(4,5,7),h={}){const{up:c=[0,1,0],mod:n=null,arc:l=zt,start:u=0,cap:f=!1,loop:p=!1}=h,d=Array.from({length:o+1},(x,b)=>i(b/o)),m=[];let g;for(let x=0;x<=o;x++){const b=x/o,v=ir(pc(d[x===o?p?1:o:x+1],d[x===0?p?o-1:0:x-1]));let w=tr(v,g||c);ci(...w)<1e-4&&(w=tr(v,rt(v[2])<.95?[0,0,1]:[1,0,0])),w=ir(w);const C=ir(tr(w,v));g=C;const z=typeof s=="function"?s(b,x):s,[S,_]=Array.isArray(z)?z:[z,z];m.push([Xi(w,S),Xi(C,_)])}const y=(x,b,v,w)=>{const C=u+x*l,[z,S]=m[w],_=Do(Do(d[w],z,H(C)),S,N(C));return n?n(_,b,C,w,v,d[w],z,S):_};if(this.patch(e,t,a,o,y,rt(l)>=zt-1e-5,p),f&&!p)for(const x of[0,o])this.patch(e,t,a,1,(b,v,w,C)=>C?y(b,x/o,w,x):d[x],rt(l)>=zt-1e-5)}line(e,t,i,s,o,a=this.n(4,6,10),h=!0){this.tube(e,t,c=>Bo(i,s,c),o,1,a,{cap:h})}box(e,t,i,s,o=2,a=null,h=this.n(1,2,4),c=null){const[n,l,u]=s,f=li(o,l*.49,c??1.5),p=f>0&&this.mid?[[-l*.5,f,.74],[-l*.5+f,0,.9],[l*.5-f,0,1],[l*.5,f,1]]:[[-l*.5,0,.83],[l*.5,0,1]];this.patch(e,t,4*(h+1),p.length+1,(d,m,g,y)=>{let[x,b,v]=p[L(y-1,0,p.length-1)],[w,C]=kc(n-2*b,u-2*b,V(.001,o-b),g,h);(!y||y===p.length+1)&&(w=C=0);const z=a?Po([w,x,C],a):[w,x,C];return xc(Lo(i,z),t,v)},!0)}finish(){const e=new Map;for(const t of this.buckets.values()){if(!t.ix.length)continue;const i=t.build(this.detail);if(this.polishedDome&&t.kind==="gloss"||t.kind==="mirror"){const s=i.geometry.attributes.position,o=i.geometry.attributes.normal;for(let a=0;a<s.count;a++){const h=s.getX(a),c=(s.getY(a)-.00546)*1.068,n=s.getZ(a),l=ci(h,c,n)||1,u=o.getX(a)*h+o.getY(a)*c+o.getZ(a)*n>0?1:-1;o.setXYZ(a,u*h/l,u*c/l,u*n/l)}}if(t.part<0)this.root.add(i);else{let s=e.get(t.part);s||(s=new Pr,s.name="可食部分 "+t.part,s.userData.part=t.part,this.root.add(s),e.set(t.part,s)),s.add(i)}}return this.buckets.clear(),this.root}}function kc(r,e,t,i,s){const o=Math.floor(i/(s+1)),a=(o+i%(s+1)/s)*Gt*.5;return t=li(t,r*.499,e*.499),[(o===0||o===3?1:-1)*(r*.5-t)+t*H(a),(o<2?1:-1)*(e*.5-t)+t*N(a)]}Array.from({length:12},(r,e)=>97+e);function Le(r,e,t,i,s,o,a=2,h={}){return{w:r/1e3,d:e/1e3,h:t/1e3,steps:i,parts:s,seconds:o,faces:a,...h}}function Fc(r){const e=i=>{const s=r[Math.max(0,i-1)],o=r[Math.min(r.length-1,i+1)];return(o[1]-s[1])/(o[0]-s[0])},t=[];for(let i=1;i<r.length;i++){const[s,o]=r[i-1],[a,h]=r[i];for(let c=0;c<4;c++){const n=c*.25,l=1-n;t.push([s+(a-s)*n,l*l*(1+2*n)*o+n*n*(1+2*l)*h+n*l*(a-s)*(l*e(i-1)-n*e(i))])}}return[...t,r.at(-1)]}function Be(r,e,t,i,s,o,a,h={}){h.pitcher&&(o=Fc(o));const[c,n]=o.at(-1);return{w:r/1e3,d:e/1e3,h:t/1e3,steps:i,parts:["饮品"],ml:s,rim:c/1e3,radius:n/1e3,profile:o,color:a,...h}}Le(129,77,26,["捏住角签揭开封膜"],["缺口侧","脂线侧"],6.5,2,{bare:[.113,.054,.0168]}),Le(91,60,18,["撒上葱盐"],["舌尖","厚切段"],7.8,2,{postGrill:!0}),Le(99,84,39,["添蒜蓉"],["扇贝柱","裙边"],9.3,1),Le(168,40,39,[],["串头肉","鸡腿肉","葱段肉","签尾肉"],3.6,4),Le(105,61,16,[],["卷边","颈肉"],5.2),Le(136,69,26,["沿骨柄抽下纸套"],["肋尖肉","肉眼","脂盖"],7.5,3),Le(151,76,35,["沿背线分节掀甲","挤入柠檬汁"],["虾腹","虾尾"],6.1,2,{postGrill:!0}),Le(84,92,42,["掀开硬盖"],["甜玉米","焦香芝士","奶油玉米"],9,1),Le(112,51,14,["刷上照烧汁"],["菇帽","菇身"],5.4),Le(129,47,16,["撕开纸腰封"],["左边一支","中间一支","右边一支"],4.7),Le(87,87,14,["沿果纤刷蜜"],["左瓣","前瓣","右瓣","后瓣"],4.2),Le(66,64,34,["在菌褶间放黄油"],["菇冠","菇柄侧"],8.3,1),Be(135,87,123,[],0,[[6,31],[10,35],[21,39],[37,41],[56,39.5],[78,33],[95,26.5],[105,25],[117,27],[120,28]],16753178,{spout:[-48,122,1],pitcher:!0}),Be(75,75,137,[],0,[[11,29.6],[13,31],[36,31.8],[104,34.4],[136,35.2]],14349815),Be(75,75,148,["夹入白桃片","回旋搅拌"],260,[[9,27],[12,28],[144,35]],16100420),Be(69,91,201,["向外扳开钢扣","向上拔出软木塞"],350,[[5,26],[11,29.5],[119,29.5],[135,26],[148,15],[155,11.5],[189,11.5]],11146300,{sealed:!0}),Be(63,63,123,["抬拉环 · 压下金属舌"],300,[[4,24],[10,29.8],[106,29.8],[117,25],[121,25]],16746105,{sealed:!0,spout:[-14,121,0]}),Be(120,106,182,["拔开椰顶拉片","撕开吸管纸套","插入粗吸管"],280,[[17,25],[33,38],[74,40],[90,33],[110,12],[115,6]],15525319,{sealed:!0,straw:!0}),Be(77,77,154,["沿冰块淋入浓缩","转匙搅拌"],270,[[10,29],[13,32],[54,33],[153,35]],16310980,{ice:3,sealed:!0,recipe:{step:0,id:106,ml:36}}),Be(124,97,66,["推奶拉花"],162,[[7,20],[9,24],[17,33],[29,39],[45,43],[64,44]],10706994,{sealed:!0,recipe:{step:0,id:103,ml:44}}),Be(95,95,89,["轻敲粉筛","茶筅击拂","沿杯壁淋入抹茶"],188,[[14,15],[20,27],[30,34],[43,37],[87,41]],6521396,{sealed:!0,recipe:{step:2,id:105,ml:32,base:103}}),Be(134,98,137,["放入方糖","转匙搅拌"],360,[[5,40],[10,45],[19,45.5],[58,38],[79,30],[105,26],[122,27],[134,31]],4922634,{spout:[-48,136,0],pitcher:!0}),Be(65,65,136,["旋起防拆盖","拉耳揭开内膜"],235,[[6,24],[12,29],[82,29],[95,27],[109,19],[130,18]],13152217,{sealed:!0}),Be(66,55,161,["撕开吸管套","拉长吸管","向下刺破铝膜"],230,[[4,28],[99,28],[112,16]],7619115,{sealed:!0,straw:!0});const Ro={ruby:[100,"洛神莓",47],orange:[97,"鲜橙",86],fizz:[98,"苏打",114],oolong:[99,"白桃茶",91],cold:[106,"黑咖啡",57],dairy:[103,"鲜奶",108],tea:[105,"抹茶",51],jam:[107,"蓝莓酸奶",59]},Tc={ice:"冰块",lime:"青柠",stir:"长匙",straw:"吸管"};[...Object.keys(Ro),...Object.keys(Tc)],{...Object.fromEntries(Object.entries(Ro).map(([r,e])=>[r,e[1]]))};const{min:qo,max:Uo,PI:Ac,sin:hi,cos:Eo}=Math,Lc=(r,e=0,t=1)=>qo(t,Uo(e,r)),Ji=Ac/4,Bc=168,$o=Bc/2;function Dc(r){let e=0,t=0,i=0;for(const[n,l,u]of r.drops)e+=n*u,t+=l*u,i+=u;const s=Lc(i*.001),o=$o*(.63+.37*Math.sqrt(s)),a=(1-s*.81)/Uo(1,i)*.29;e*=a,t*=a;const h=r.seed%97*.51;return{edge:(n,l=Eo(n),u=hi(n))=>qo($o+.94,o+e*l+t*u+(.31+.77*(1-s))*hi(7*n+h)+.62*hi(13*n-2*h)+.39*Eo(26*n+.1)+.23*hi(53*n+h)+.163*hi(n*99+.7)),r:o,x:e,z:t,wet:s,phase:h}}const{abs:yt,min:ui,max:cr,hypot:Vo,sin:Oe,cos:_t,floor:Pc}=Math,Oo=19.2,No=11.7,Ic=[[16772546,16763767,11689248,5579267,16771e3],[14718833,11097908,6828053,3740938,13871492],[12965237,11056724,9609539,6899748,13819546]],jo=r=>No+Oo*Math.max(0,Math.round((Math.abs(r)-No)/Oo));function Wo(r,e){const t=yt(yt(r)-jo(r))-3.16,i=yt(yt(e)-jo(e))-3.16,s=Vo(cr(0,t),cr(0,i))+ui(cr(t,i),0)-1.52;return 1-U((s+.42)/4.19)}function Rc(r){const e=Dc(r),t=.497+e.phase*.394,i=1.52*(e.wet-.81),s=Ic[r.mix];function o(c,n,l=e.edge(Math.atan2(n,c))-Vo(c,n)){const u=ui(yt(c),yt(n)),f=1-U((u-.08)/2.24),p=Wo(c,n)*U((l-3.22)*.348),d=1-U((l-.48)*.421);return 21.83+i+.53*Oe(.096*c+.78)*_t(.17*n)+.17*Oe(n*.48+c*.38)+.193*_t(.43*n-.24*c)-9.61*p-4.64*f-1.34*d+.185*M(c*.37,n*.392,t)}function a(c,n,l){return .12+(.115+.08*Oe(n*.37+c*.13))+7.16*Wo(c,n)*U((l-4)*.39)+.78*(1-U(l*.32))}function h(c,n){const l=L(.493*r.heat+.064+(r.heat-.58)*.22+.315*n+.361*c)*3,u=ui(2,Pc(l)),f=rr(s[u],s[u+1],l-u);return r.mix===2?rr(f,r.heat>.78?9785635:14063684,U((n+.48*r.heat+.41*c-.809)*2.49)*.74):f}return{...e,seed:t,color:s,surface:o,underside:a,toasted:h,thick:i}}function qc(r,e,t){const i=ie(r.item.craft.seed+e*866),s=r.n(16,35,66),o=r.n(24,50,86),a=r.n(10,22,31),h=Ji*e;function c(f,p){const d=h+f*Ji,m=.248+.928*Oe(d*2)**2,g=(1.31*Oe(p*16.32+d*14)+.822*_t(p*35.9)+.531*M(p*83,3,2.7))*m*p*(1-p)*4,y=d+g/Math.max(p*78,9),x=t.edge(y),b=x*p;return[_t(y)*b,Oe(y)*b,x-b]}const n=(f,p)=>{const[d,m,g]=c(f,p),y=t.surface(d,m,g),x=U((y-12-t.thick)*.098),b=.578*M(d*.064,m*.064,t.seed)+.178*M(d*.311,m*.378,t.seed)+.096*M(m*.711,d*.691,.837),v=t.toasted(b,.031+.84*x+.137*(1-U(g*.25))),w=.647+.364*x+.119*b-.119*(1-U(ui(yt(d),yt(m))*.493));return[d,y,m,v,w,.027*(d+.31*y),.026*(m+.249*y)]};r.patch("malt",0,s,o,n),r.patch("malt",0,s,a,(f,p)=>{const[d,m,g]=c(f,p),y=t.underside(d,m,g);return[d,y,m,t.toasted(M(d*.12,m*.16,.81)*.53,.52-y*.084),.68]});const l=[[0,0,.73],[.059,.564,.88],[.18,1.33,.87],[.38,1.56,.79],[.474,1.97,.32],[.492,2.49,.29],[.529,2.26,.42],[.563,1.33,.77],[.66,1.36,.83],[.887,1.05,.89],[.969,.574,.83],[1,0,.78]],u=(f,p,d=1)=>{const m=h+f*Ji,[g,y,x]=c(f,1),[b,v,w]=l[p],C=ot(t.underside(g,y,x),t.surface(g,y,x),b),z=M(g*.19,y*.19,t.seed),S=M(g*.482,y*.488,C*.55),_=v*(.84+.298*z+.207*S)*d,T=t.toasted(.47*z+.21*S,w);return[g+_*_t(m),C,y+_*Oe(m),T,.71+.22*b+.125*S,(g+.29*y)*.031,C*.028]};r.patch("malt",0,s,l.length-1,(f,p,d,m)=>u(f,m));for(const f of[0,1]){const p=r.bucket("malt"),d=[a,...Array(r.n(1,4,7)).fill(o),o];for(let m=0;m<d.length;m++){const g=d[m],y=m/(d.length-1),x=p.xyz.length/3;for(let z=0;z<=g;z++){const[S,_,T]=c(f,z/g),A=t.underside(S,_,T),P=t.surface(S,_,T),B=ot(A,P,y),I=M(S*.63,_*.71,B*.59),O=Oe(y*Gt)*Oe(Gt*z/g)**.29,$=M(S*.263,_*.21,1.43+B*.313),j=O*(.967*$+.48*I),J=U(1-ui(B-A,P-B)*.499+.17*$),se=h+f*Ji,Z=rr(t.color[4],t.color[2],J*.739+.081*I+.063*$);p.push([S-Oe(se)*j,B,_+_t(se)*j,Z,.801+.13*I+.092*y,56+(S+_)*.034,B*.031])}if(!m)continue;const b=d[m-1],v=x-b-1;let w=0,C=0;for(;w<b||C<g;)(w+1)*g<(C+1)*b?p.ix.push(v+w,x+C,v+ ++w):p.ix.push(v+w,x+C,x+ ++C)}r.patch("malt",0,1,l.length-1,(m,g,y,x)=>u(f,x,m))}if(r.hi)for(let f=0;f<29;f++){const p=h+i(.01,.77),d=t.edge(p)+i(.48,1.78),m=i(6,13),g=i(.125,.573);r.egg("malt",t.toasted(i(-.4,.43),.47),[_t(p)*d,m,Oe(p)*d],[g*1.33,g*.68,g],[-.172,-p,.235],4,3)}}const Ht=new Map,Uc=r=>JSON.stringify([r.mix,r.heat,r.seed,r.drops]);function Ec(r){return Ht.has(r)||(Ht.size>=3&&Ht.delete(Ht.keys().next().value),Ht.set(r,{})),Ht.get(r)}function $c(r,e,t=Rc(r.craft)){const i=Ec(Uc(r.craft));if(!i[e]){const a=new _c({...r,removed:[]},e);for(let c=0;c<8;c++)a.part(c,()=>qc(a,c,t));const h=a.finish();for(const c of h.children)for(const n of c.children){if(n.name!=="malt")continue;const l=n.geometry.attributes,u=l.normal,f=l.position,p=a.n(16,35,66),d=a.n(24,50,86);for(let m=0;m<=d;m++)for(const g of[0,p]){const y=m*(p+1)+g,x=f.getX(y)*1e3,b=f.getZ(y)*1e3,v=t.surface(x+.32,b)-t.surface(x-.32,b),w=t.surface(x,b+.32)-t.surface(x,b-.32),C=Math.hypot(v,w,.64);u.setXYZ(y,-v/C,.64/C,-w/C)}}i[e]=h}const s=i[e],o=s.clone(!1);for(const a of s.children){if(r.removed?.includes(a.userData.part))continue;const h=a.clone();h.traverse(c=>{c.geometry&&(c.geometry=c.geometry.clone())}),o.add(h)}return o}self.onmessage=({data:{key:r,craft:e,level:t}})=>{const i=$c({id:12,seed:e.seed,craft:e,removed:[]},t),s=[],o=i.children.map(a=>({part:a.userData.part,meshes:a.children.map(h=>{const c=h.geometry.attributes,n={name:h.name,index:h.geometry.index.array};for(const l of["position","color","uv","normal"])n[l]=c[l].array;for(const l of Object.values(n))ArrayBuffer.isView(l)&&s.push(l.buffer);return n})}));self.postMessage({key:r,level:t,pieces:o},s)}})();
