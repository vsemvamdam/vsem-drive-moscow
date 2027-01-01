(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ir=`attached`,ns=1e3,ru=1001,iu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,P=33778,te=33779,F=35840,I=35841,ne=35842,re=35843,ie=36196,L=37492,ae=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,R=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,z=2303,ot=2400,st=2401,ct=2402,B=2500,lt=3200,ut=`srgb`,V=`srgb-linear`,dt=`linear`,ft=`srgb`,pt=7680,mt=35044,ht=35048,gt=2e3;function _t(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vt={};function yt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xt(...e){let t=e.join(` `);t in vt||(vt[t]=!0,H(...e))}var St={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=1234567,Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function nn(e,t){return(e%t+t)%t}function rn(e,t,n){return(1-n)*e+n*t}function an(e){return 2**Math.floor(Math.log2(e))}function on(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ln={DEG2RAD:Et,RAD2DEG:en,generateUUID:tn,clamp:W,euclideanModulo:nn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:rn,damp:function(e,t,n,r){return rn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(nn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tt=e);let t=Tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Et},radToDeg:function(e){return e*en},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:an,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:cn,denormalize:sn},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new K,fn=new un,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new q,mn=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=_t(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_t(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new K,En=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ru,i=ru,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=tn(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x-=Math.floor(e.x);break;case ru:e.x=e.x<0?0:1;break;case iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y-=Math.floor(e.y);break;case ru:e.y=e.y<0?0:1;break;case iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ru,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ru,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new K,sr=new ar,cr=new K(0,0,0),lr=new K(1,1,1),ur=new K,dr=new K,fr=new K,pr=new ar,mr=new un,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new K,yr=new un,br=new ar,xr=new K,Sr=new K,Cr=new K,wr=new un,Tr=new K(1,0,0),Er=new K(0,1,0),ei=new K(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new hr,r=new un,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new q}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new K(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=nn(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=di[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return gn.workingToColorSpace(hi.copy(this),e),Math.round(W(hi.r*255,0,255))*65536+Math.round(W(hi.g*255,0,255))*256+Math.round(W(hi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ut){gn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=rn(fi.h,pi.h,t),r=rn(fi.s,pi.s,t),i=rn(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new J;J.NAMES=di;var gi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},_i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new er,na=new er,ra=new er,ia=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new K,new K,new K,new K,new K,new K,new K,new K],sa=new K,ca=new aa,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new K,Sa=new G,Ca=0,wa=class extends Ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:on(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new aa,to=new K,no=new K,ro=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new ar,oo=new si,so=new K,co=new aa,lo=new aa,uo=new K,fo=new K,po=new K,mo=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mt,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function go(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=tn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _o=new K,vo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:on(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){yt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.round(e*t)}},yo=new K,bo=new K,xo=new q,So=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new K,Eo=new K,es=new K,ts=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,I=E-P*D,ne=O-N*A,re=k-P*A,ie=j-N*M,L=ee-P*M,ae=ie*re-L*ne,oe=F*L-I*ie,se=ne*I-re*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new ar,as=new t,os=new ro,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new K,ps=new K,ms=new G,hs=new G,gs=new G,_s=new er,vs=new er,ys=new K,bs=new K,X=class extends si{constructor(e=new mo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,cs,ls,us,ys);if(u){let t=new K;ia.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new G().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new G().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new K().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ia.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var Ss=new er,Cs=new er,ws=new er,Ts=new er,Es=new er,ec=new K,tc=new ro,nc=new ar,rc=new t,ic=class extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ir,this.bindMatrix=new ar,this.bindMatrixInverse=new ar,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new aa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ec),this.boundingBox.expandByPoint(ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ec),this.boundingSphere.expandByPoint(ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(r),e.ray.intersectsSphere(tc)!==!1&&(nc.copy(r).invert(),rc.copy(e.ray).applyMatrix4(nc),this.boundingBox===null||rc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,rc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Es.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Es),n.x=Es.x,n.y=Es.y,n.z=Es.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new er,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cs.fromBufferAttribute(r.attributes.skinIndex,e),ws.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ss.copy(t),t.set(0,0,0,0)):(Ss.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ss.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ws.getComponent(e);if(r!==0){let i=Cs.getComponent(e);Ts.copy(Ss).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Ts,r)}}return t.isVector4&&(t.w=Ss.w),t.applyMatrix4(this.bindMatrixInverse)}},ac=class extends si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},oc=class extends En{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=new ar,cc=new ar,lc=class e{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ar)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ar;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:cc;sc.multiplyMatrices(i,t[r]),sc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new ac),this.bones.push(i),this.boneInverses.push(new ar().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},uc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dc=new ar,fc=new ar,pc=[],mc=new aa,hc=new ar,gc=new X,_c=new ro,vc=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),mc.copy(e.boundingBox).applyMatrix4(dc),this.boundingBox.union(mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dc),_c.copy(e.boundingSphere).applyMatrix4(dc),this.boundingSphere.union(_c)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gc.geometry=this.geometry,gc.material=this.material,gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(n),e.ray.intersectsSphere(_c)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,dc),fc.multiplyMatrices(n,dc),gc.matrixWorld=fc,gc.raycast(e,pc);for(let e=0,n=pc.length;e<n;e++){let n=pc[e];n.instanceId=i,n.object=this,t.push(n)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yc=new ro,bc=new G(.5,.5),xc=new K,Sc=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yc)}intersectsSprite(e){return yc.center.set(0,0,0),yc.radius=.7071067811865476+bc.distanceTo(e.center),yc.applyMatrix4(e.matrixWorld),this.intersectsSphere(yc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new ar,wc=class e{constructor(){this.coordinateSystem=gt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Sc),n[e].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Tc=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new K,el=new K,tl=new ar,nl=new t,rl=new ro,il=new K,al=new K,ol=class extends si{constructor(e=new mo,t=new Tc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ec.fromBufferAttribute(t,e-1),el.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ec.distanceTo(el);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=i,e.ray.intersectsSphere(rl)===!1)return;tl.copy(r).invert(),nl.copy(e.ray).applyMatrix4(tl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=sl(this,e,nl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=sl(this,e,nl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=sl(this,e,nl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=sl(this,e,nl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ec.fromBufferAttribute(s,i),el.fromBufferAttribute(s,a),n.distanceSqToSegment(Ec,el,il,al)>r)return;il.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(il);if(!(c<t.near||c>t.far))return{distance:c,point:al.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var cl=new K,ll=new K,ul=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)cl.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+cl.distanceTo(ll);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},dl=class extends ol{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},fl=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new ar,ml=new t,hl=new ro,gl=new K,_l=class extends si{constructor(e=new mo,t=new fl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=i,e.ray.intersectsSphere(hl)===!1)return;pl.copy(r).invert(),ml.copy(e.ray).applyMatrix4(pl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gl.fromBufferAttribute(l,n),vl(gl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gl.fromBufferAttribute(l,a),vl(gl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=ml.distanceSqToPoint(e);if(s<n){let n=new K;ml.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yl=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends En{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends En{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wl=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tl=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends Tl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eu=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ar;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nu=class extends tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends nu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var au=new K,ou=new K,su=new r,cu=new r,lu=new r,uu=class extends tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ou.subVectors(n[0],n[1]).add(n[0]),s=ou);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(au.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=au),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),su.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),cu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),lu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(su.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),cu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),lu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(su.calc(o),cu.calc(o),lu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function pu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var mu=class extends tu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(pu(e,n.x,r.x,i.x,a.x),pu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends tu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(pu(e,n.x,r.x,i.x,a.x),pu(e,n.y,r.y,i.y,a.y),pu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends tu{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends tu{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends tu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(fu(e,n.x,r.x,i.x),fu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends tu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(fu(e,n.x,r.x,i.x),fu(e,n.y,r.y,i.y),fu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(du(a,o.x,s.x,c.x,l.x),du(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:uu,CubicBezierCurve:mu,CubicBezierCurve3:hu,EllipseCurve:nu,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:bu}),Su=class extends tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cu=class extends Su{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gu(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vu(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new mu(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wu=class extends Cu{constructor(e){super(e),this.uuid=tn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cu().fromJSON(n))}return this}};function Tu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ud(o))}i.sort(od);for(let e=0;e<i.length;e++)n=sd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return td(a,o,n,s,c,l,0),o}function Eu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xd(i/r|0,e[i],e[i+1],a);return a&&hd(a,a.next)&&(Sd(a),a=a.next),a}function ed(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(hd(n,n.next)||md(n.prev,n,n.next)===0)){if(Sd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ld(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?rd(e,r,i,a):nd(e))t.push(c.i,e.i,l.i),Sd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=id(ed(e),t),td(e,t,n,r,i,a,2)):o===2&&ad(e,t,n,r,i,a):td(ed(e),t,n,r,i,a,1);break}}}function nd(e){let t=e.prev,n=e.next;if(md(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&fd(r,o,i,s,a,c,p.x,p.y)&&md(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rd(e,t,n,r){let i=e.prev,a=e.next;if(md(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ld(f,p,t,n,r),_=ld(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&fd(o,l,s,u,c,d,v.x,v.y)&&md(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&fd(o,l,s,u,c,d,y.x,y.y)&&md(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&fd(o,l,s,u,c,d,v.x,v.y)&&md(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&fd(o,l,s,u,c,d,y.x,y.y)&&md(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function id(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hd(r,i)&&gd(r,n,n.next,i)&&yd(r,i)&&yd(i,r)&&(t.push(r.i,n.i,i.i),Sd(n),Sd(n.next),n=e=i),n=n.next}while(n!==e);return ed(n)}function ad(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&pd(o,e)){let s=bd(o,e);o=ed(o,o.next),s=ed(s,s.next),td(o,t,n,r,i,a,0),td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function od(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function sd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hd(e,n))return n;do{if(hd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&dd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);yd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=bd(n,e);return ed(r,r.next),ed(n,n.next)}function cd(e,t){return md(e.prev,e,t.prev)<0&&md(t.next,e,e.next)<0}function ld(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ud(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function dd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&dd(e,t,n,r,i,a,o,s)}function pd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(yd(e,t)&&yd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(md(e.prev,e,t.prev)||md(e,t.prev,t))||hd(e,t)&&md(e.prev,e,e.next)>0&&md(t.prev,t,t.next)>0)}function md(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hd(e,t){return e.x===t.x&&e.y===t.y}function gd(e,t,n,r){let i=vd(md(e,t,n)),a=vd(md(e,t,r)),o=vd(md(n,r,e)),s=vd(md(n,r,t));return!!(i!==a&&o!==s||i===0&&_d(e,n,t)||a===0&&_d(e,r,t)||o===0&&_d(n,e,r)||s===0&&_d(n,t,r))}function _d(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vd(e){return e>0?1:e<0?-1:0}function yd(e,t){return md(e.prev,e,e.next)<0?md(e,t,e.next)>=0&&md(e,e.prev,t)>=0:md(e,t,e.prev)<0||md(e,e.next,t)<0}function bd(e,t){let n=Cd(e.i,e.x,e.y),r=Cd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xd(e,t,n,r){let i=Cd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Sd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var wd=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},Td=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ed(e),ef(n,e);let a=e.length;t.forEach(Ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ef(n,t[e]);let o=wd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var tf=class e extends mo{constructor(e=new wu([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?nf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Td.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Td.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=Td.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=Td.triangulateShape(e,t)}let te=P.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];re(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xu[i.type]().fromJSON(i)),new e(r,t.options)}},nf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},rf=class e extends eu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},af=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},of=class e extends mo{constructor(e=new wu([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`normal`,new Y(i,3)),this.setAttribute(`uv`,new Y(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Td.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Td.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Td.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},sf=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cf=class e extends mo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lf=class e extends mo{constructor(e=new yu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ff(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ff(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function df(e){let t={};for(let n=0;n<e.length;n++){let r=uf(e[n]);for(let e in r)t[e]=r[e]}return t}function ff(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var mf={clone:uf,merge:df},hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_f=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vf=class extends _f{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yf=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bf=class extends yf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xf=class extends wo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new J(0xffffff),this.specular=new J(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sf=class extends wo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wf=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ep(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function tp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var np=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rp=class extends np{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ip=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ap=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},op=class extends np{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lp(n,t,g,y,r);i[p]=sp(x,o,_,b,m)}return i}};function sp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var up=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tf(t,this.TimeBufferType),this.values=Tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tf(e.times,Array),values:Tf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ef(e.settings)&&(n.settings={inTangents:Tf(e.settings.inTangents,Array),outTangents:Tf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new op(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ef(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ef(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ef(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}up.prototype.ValueTypeName=``,up.prototype.TimeBufferType=Float32Array,up.prototype.ValueBufferType=Float32Array,up.prototype.DefaultInterpolation=it;var pp=class extends up{constructor(e,t,n){super(e,t,n)}};pp.prototype.ValueTypeName=`bool`,pp.prototype.ValueBufferType=Array,pp.prototype.DefaultInterpolation=rt,pp.prototype.InterpolantFactoryMethodLinear=void 0,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`color`;var hp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};hp.prototype.ValueTypeName=`number`;var gp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)un.slerpFlat(i,0,a,c-o,a,c,s);return i}},_p=class extends up{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}};_p.prototype.ValueTypeName=`quaternion`,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends up{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`string`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=rt,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`vector`;var bp=class{constructor(e=``,t=-1,n=[],r=B){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(xp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(up.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ep(o);o=tp(o,1,c),s=tp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new hp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return hp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return yp;case`color`:return mp;case`quaternion`:return _p;case`bool`:case`boolean`:return pp;case`string`:return vp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ef(e.settings)&&(n.settings={inTangents:Tf(e.settings.inTangents,Float32Array),outTangents:Tf(e.settings.outTangents,Float32Array)}),n}var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep={},em=class extends Error{constructor(e,t){super(e),this.response=t}},tm=class extends Tp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Sp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ep[e]!==void 0){Ep[e].push({onLoad:t,onProgress:n,onError:r});return}Ep[e]=[],Ep[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ep[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new em(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Sp.add(`file:${e}`,t);let n=Ep[e];delete Ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ep[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},nm=new WeakMap,rm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nm.get(a);e===void 0&&(e=[],nm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=_t(`img`);function s(){l(),t&&t(this);let n=nm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=nm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},im=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new oc,o=new tm(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?U(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new oc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?ru:t.wrapS,e.wrapT=t.wrapT===void 0?ru:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},am=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new En,a=new rm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},om=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sm=class extends om{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cm=new ar,lm=new K,um=new K,dm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new ar,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new er(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){cm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fm=new K,pm=new un,mm=new K,hm=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=gt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fm,pm,mm),mm.x===1&&mm.y===1&&mm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fm,pm,mm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fm,pm,mm),mm.x===1&&mm.y===1&&mm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fm,pm,mm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gm=new K,_m=new G,vm=new G,ym=class extends hm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gm.x,gm.y).multiplyScalar(-e/gm.z),gm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gm.x,gm.y).multiplyScalar(-e/gm.z)}getViewSize(e,t){return this.getViewBounds(e,_m,vm),t.subVectors(vm,_m)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bm=class extends dm{constructor(){super(new ym(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=en*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xm=class extends om{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new bm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sm=class extends dm{constructor(){super(new ym(90,1,.5,500)),this.isPointLightShadow=!0}},Cm=class extends om{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wm=class extends hm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tm=class extends dm{constructor(){super(new wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Em=class extends om{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},th=new WeakMap,nh=class extends Tp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&H(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&H(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{th.has(a)===!0?(r&&r(th.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Sp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),th.set(s,t),Sp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Sp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rh=-90,ih=1,ah=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ym(rh,ih,e,t);r.layers=this.layers,this.add(r);let i=new ym(rh,ih,e,t);i.layers=this.layers,this.add(i);let a=new ym(rh,ih,e,t);a.layers=this.layers,this.add(a);let o=new ym(rh,ih,e,t);o.layers=this.layers,this.add(o);let s=new ym(rh,ih,e,t);s.layers=this.layers,this.add(s);let c=new ym(rh,ih,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oh=class extends ym{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ch=`[^\\[\\]\\.:\\/]`,lh=`((?:WC+[\\/:])*)`.replace(`WC`,ch),uh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ch),dh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ch),fh=RegExp(`^`+lh+`([^\\[\\]:\\/]+)?`+uh+dh+`$`),ph=[`material`,`materials`,`bones`,`map`],mh=[`__proto__`,`constructor`,`prototype`],hh=class{constructor(e,t,n){let r=n||gh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sh,``)}static parseTrackName(e){let t=fh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ph.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mh.includes(r)||mh.includes(n.objectIndex)||mh.includes(i)||mh.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gh.Composite=hh,gh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gh.prototype.GetterByBindingType=[gh.prototype._getValue_direct,gh.prototype._getValue_array,gh.prototype._getValue_arrayElement,gh.prototype._getValue_toArray],gh.prototype.SetterByBindingTypeAndVersioning=[[gh.prototype._setValue_direct,gh.prototype._setValue_direct_setNeedsUpdate,gh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gh.prototype._setValue_array,gh.prototype._setValue_array_setNeedsUpdate,gh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gh.prototype._setValue_arrayElement,gh.prototype._setValue_arrayElement_setNeedsUpdate,gh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gh.prototype._setValue_fromArray,gh.prototype._setValue_fromArray_setNeedsUpdate,gh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var _h=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),vh=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),_h.floatView[0]=e;let t=_h.uint32View[0],n=t>>23&511;return _h.baseTable[n]+((t&8388607)>>_h.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return _h.uint32View[0]=_h.mantissaTable[_h.offsetTable[t]+(e&1023)]+_h.exponentTable[t],_h.floatView[0]}(e)}};function yh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case L:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Sh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ch=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wl(5,5,5),i=new _f({name:`CubemapFromEquirect`,uniforms:uf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ah(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ah(1,10,null),this._boxMesh=new X(new wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(e,t,n){return new Ch(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:V,depthBuffer:n})}function Eh(e,t,n){return new _f({name:e,uniforms:t,vertexShader:Sh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function eg(e){return Eh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tg(e){return Eh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,rg=256,ig=512,ag=class{constructor(e){this._cubeMapGenerator=new wh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(an(6/i),16),ng),o=Math.min(2*a,rg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Th(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(an(n),rg),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},og={basic:{uniforms:df([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:Sh.meshbasic_vert,fragmentShader:Sh.meshbasic_frag},lambert:{uniforms:df([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Sh.meshlambert_vert,fragmentShader:Sh.meshlambert_frag},phong:{uniforms:df([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphong_vert,fragmentShader:Sh.meshphong_frag},standard:{uniforms:df([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag},toon:{uniforms:df([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:Sh.meshtoon_vert,fragmentShader:Sh.meshtoon_frag},matcap:{uniforms:df([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:Sh.meshmatcap_vert,fragmentShader:Sh.meshmatcap_frag},points:{uniforms:df([Z.points,Z.fog]),vertexShader:Sh.points_vert,fragmentShader:Sh.points_frag},dashed:{uniforms:df([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sh.linedashed_vert,fragmentShader:Sh.linedashed_frag},depth:{uniforms:df([Z.common,Z.displacementmap]),vertexShader:Sh.depth_vert,fragmentShader:Sh.depth_frag},normal:{uniforms:df([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:Sh.meshnormal_vert,fragmentShader:Sh.meshnormal_frag},sprite:{uniforms:df([Z.sprite,Z.fog]),vertexShader:Sh.sprite_vert,fragmentShader:Sh.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sh.background_vert,fragmentShader:Sh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Sh.backgroundCube_vert,fragmentShader:Sh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sh.cube_vert,fragmentShader:Sh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sh.equirect_vert,fragmentShader:Sh.equirect_frag},distance:{uniforms:df([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sh.distance_vert,fragmentShader:Sh.distance_frag},shadow:{uniforms:df([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Sh.shadow_vert,fragmentShader:Sh.shadow_frag}};og.physical={uniforms:df([og.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag};var sg={r:0,b:0,g:0},cg=new ar,lg=new q;lg.set(-1,0,0,0,1,0,0,0,1);function ug(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ag(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(sg,pf(e)),n.buffers.color.setClear(sg.r,sg.g,sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new wl(1,1,1),new _f({name:`BackgroundCubeMaterial`,uniforms:uf(og.backgroundCube.uniforms),vertexShader:og.backgroundCube.vertexShader,fragmentShader:og.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==ft,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new af(2,2),new _f({name:`BackgroundMaterial`,uniforms:uf(og.background.uniforms),vertexShader:og.background.vertexShader,fragmentShader:og.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==ft,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hg=256,gg=3,_g=20,vg=256,yg=16,bg=3,xg=new K,Sg=new J,Cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sg));let h=new ah(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hg,an(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-gg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Eh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Ch(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Eg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function n_(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new rr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a_(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new vf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new wm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o_=new En,s_=new xl(1,1),c_=new Sl(1),l_=new rr,u_=new e,d_=new yl,f_=[],p_=[],m_=new Float32Array(16),h_=new Float32Array(9),g_=new Float32Array(4);function __(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f_[i];if(a===void 0&&(a=new Float32Array(i),f_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b_(e,t){let n=p_[t];n===void 0&&(n=new Int32Array(t),p_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2fv(this.addr,t),y_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v_(n,t))return;e.uniform3fv(this.addr,t),y_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4fv(this.addr,t),y_(n,t)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;g_.set(r),e.uniformMatrix2fv(this.addr,!1,g_),y_(n,r)}}function E_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;h_.set(r),e.uniformMatrix3fv(this.addr,!1,h_),y_(n,r)}}function e1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;m_.set(r),e.uniformMatrix4fv(this.addr,!1,m_),y_(n,r)}}function t1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2iv(this.addr,t),y_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3iv(this.addr,t),y_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4iv(this.addr,t),y_(n,t)}}function a1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2uiv(this.addr,t),y_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3uiv(this.addr,t),y_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4uiv(this.addr,t),y_(n,t)}}function l1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_,n.setTexture2D(t||a,i)}function d1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u_,i)}function f1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_,n.setTextureCube(t||a,i)}function p1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l_,i)}function m1(e,t){e.uniform1fv(this.addr,t)}function h1(e,t){let n=__(t,this.size,2);e.uniform2fv(this.addr,n)}function g1(e,t){let n=__(t,this.size,3);e.uniform3fv(this.addr,n)}function _1(e,t){let n=__(t,this.size,4);e.uniform4fv(this.addr,n)}function v1(e,t){let n=__(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y1(e,t){let n=__(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b1(e,t){let n=__(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x1(e,t){e.uniform1iv(this.addr,t)}function S1(e,t){e.uniform2iv(this.addr,t)}function C1(e,t){e.uniform3iv(this.addr,t)}function w1(e,t){e.uniform4iv(this.addr,t)}function T1(e,t){e.uniform1uiv(this.addr,t)}function E1(e,t){e.uniform2uiv(this.addr,t)}function e0(e,t){e.uniform3uiv(this.addr,t)}function t0(e,t){e.uniform4uiv(this.addr,t)}function n0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u_,a[e])}function i0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l_,a[e])}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return r1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return o1;case 36295:return s1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}(t.type)}},s0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return m1;case 35664:return h1;case 35665:return g1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return x1;case 35667:case 35671:return S1;case 35668:case 35672:return C1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return E1;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l0=/(\w+)(\])?(\[|\.)?/g;function u0(e,t){e.seq.push(t),e.map[t.id]=t}function d0(e,t,n){let r=e.name,i=r.length;for(l0.lastIndex=0;;){let a=l0.exec(r),o=l0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u0(n,l===void 0?new o0(s,e,t):new s0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c0(s),u0(n,e)),n=e}}}var f0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m0=37297,h0=0,g0=new q;function _0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var v0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y0=new K;function b0(e){return e!==``}function x0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function w0(e){return e.replace(C0,T0)}function T0(e,t){let n=Sh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return w0(n)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(e){return e.replace(E0,tv)}function tv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},iv={302:`ENVMAP_MODE_REFRACTION`},av={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ov(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:iv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:av[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(g+=`
`)):(h=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b0).join(`
`),g=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v0[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sh.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(g0,gn.workingColorSpace,e);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(y0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y0.x.toFixed(4)}, ${y0.y.toFixed(4)}, ${y0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b0).join(`
`)),o=w0(o),o=x0(o,n),o=S0(o,n),s=w0(s),s=x0(s,n),s=S0(s,n),o=ev(o),s=ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p0(i,i.VERTEX_SHADER,v),x=p0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_0(i,b,`vertex`),n=_0(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sv=0,cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lv(e),t.set(e,n)),n}},lv=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};function uv(e,t,n,r,i,a){let o=new gr,s=new cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=og[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,R=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=R&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,z=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ct.length-1:null,envMapSize:I?ct[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:R,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:z,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=og[t];n=mf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ov(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function dv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fv),r.length>1&&r.sort(t||pv),i.length>1&&i.sort(t||pv)}}}function hv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mv,e.set(t,[i])):n>=r.length?(i=new mv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var _v=0;function vv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yv(e){let t=new gv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(vv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_v++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function bv(e){let t=new yv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function xv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new bv(e),t.set(n,[a])):r>=i.length?(a=new bv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wv=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Tv=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ev=new ar,ey=new K,ty=new K;function ny(e,t,n){let r=new Sc,a=new G,o=new G,c=new er,l=new Cf,u=new wf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new _f({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Sv,fragmentShader:Cv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new xl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Ch(a.x),p.map.depthTexture=new Sl(a.x,h)):(p.map=new nr(a.x,a.y),p.map.depthTexture=new xl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ey.setFromMatrixPosition(d.matrixWorld),e.position.copy(ey),ty.copy(e.position),ty.add(wv[t]),e.up.copy(Tv[t]),e.lookAt(ty),e.updateMatrixWorld(),n.makeTranslation(-ey.x,-ey.y,-ey.z),Ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ev,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ry(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=St[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new er().fromArray(P),I=new er().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new G,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):_t(`canvas`)}function w(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dt:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){te(e.target)}function P(e){F(e.target)}function te(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function F(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ne=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[ns]:e.REPEAT,[ru]:e.CLAMP_TO_EDGE,[iu]:e.MIRRORED_REPEAT},ae={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&xt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,L[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=_e(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=yh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=yh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function R(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(u.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ne;return e>=u.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&R(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)R(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),R(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else R(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=R,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):te(t))}b.clear(),_.clear()}}function ay(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _f({vertexShader:oy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new af(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ly=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new cy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new G,k=null,A=null,j=new ym;j.viewport=new er;let ee=new ym;ee.viewport=new er;let M=[j,ee],N=new oh,P=null,te=null;function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new xl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null,L=new bh;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new ym,o.layers.enable(n),o.viewport=new er,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Cl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},uy=new ar,dy=new q;dy.set(-1,0,0,0,1,0,0,0,1);function fy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function py(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hy=null,gy=class{constructor(e={}){let{canvas:t=function(){let e=_t(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,re=null,ie=null,L=null,ae=null;this._outputColorSpace=ut;let oe=0,se=0,ce=null,le=-1,ue=null,R=new er,de=new er,fe=null,pe=new J(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new er(0,0,he,ge),xe=new er(0,0,he,ge),Se=!1,Ce=new Sc,we=new wc,Te=!1,Ee=!1,et=new ar,tt=new K,nt=new er,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return ce===null?_e:1}let z=n;function ot(e,n){return t.getContext(e,n)}let st,ct,B,lt,V,dt,ft,pt,mt,ht,vt,bt,xt,St,Ct,wt,Tt,Et,en,tn,W,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),z===null){let t=`webgl2`;if((z=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),U(`WebGLRenderer: `+e.message),e}function an(){st=new Tg(z),st.init(),W=new ay(z,st),ct=new pg(z,st,e,W),B=new ry(z,st),ct.reversedDepthBuffer&&g&&B.buffers.depth.setReversed(!0),ie=z.createFramebuffer(),L=z.createFramebuffer(),ae=z.createFramebuffer(),lt=new t_(z),V=new dv,dt=new iy(z,st,B,V,ct,W,lt),ft=new wg(I),pt=new xh(z),nn=new dg(z,pt),mt=new Eg(z,pt,lt,nn),ht=new r_(z,mt,pt,nn,lt),Et=new n_(z,ct,dt),Ct=new mg(V),vt=new uv(I,ft,st,ct,nn,Ct),bt=new fy(I,V),xt=new hv,St=new xv(st),Tt=new ug(I,ft,B,ht,S,c),wt=new ny(I,ht,ct),rn=new py(z,lt,ct,B),en=new fg(z,st,lt),tn=new e_(z,st,lt),lt.programs=vt.programs,I.capabilities=ct,I.extensions=st,I.properties=V,I.renderLists=xt,I.shadowMap=wt,I.state=B,I.info=lt}C!==1009&&(F=new a_(C,t.width,t.height,o,r,i));let on=new ly(I,z);function sn(e){e.preventDefault(),yt(`WebGLRenderer: Context Lost.`),ne=!0}function cn(){yt(`WebGLRenderer: Context Restored.`),ne=!1;let e=lt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;an(),lt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function ln(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function G(e){let t=e.target;t.removeEventListener(`dispose`,G),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),V.remove(e)}(t)}function un(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Te===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=on,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){on.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),B.viewport(R.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),B.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){B.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,z.clearBufferiv(z.COLOR,0,D))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),F!==null&&F.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),dt.dispose(),V.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,fn),on.removeEventListener(`sessionend`,q),pn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=V.get(r),x=N.state.lights;if(Te===!0&&(Ee===!0||e!==ue)){let t=e===ue&&r.id===le;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):xn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(B.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,dt),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,dt),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,dt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(hy===null&&(hy=new oc(my,16,16,A,_),hy.name=`DFG_LUT`,hy.minFilter=s,hy.magFilter=s,hy.wrapS=ru,hy.wrapT=ru,hy.generateMipmaps=!1,hy.needsUpdate=!0),hy)),E){if(k.setValue(z,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,_e,ge,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}f0.upload(z,Sn(b),j,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f0.upload(z,Sn(b),j,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=mt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nn.setup(i,r,c,n,l);let g,v=en;if(l!==null&&(g=pt.get(l),(v=tn).setIndex(g)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*at()),v.setMode(z.LINES)):v.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*at()),i.isLineSegments?v.setMode(z.LINES):i.isLineLoop?v.setMode(z.LINE_LOOP):v.setMode(z.LINE_STRIP)}else i.isPoints?v.setMode(z.POINTS):i.isSprite&&v.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pt.get(l).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),N=St.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),re!==null&&re.updateLights(N.state.lightsArray),Ee=this.localClippingEnabled,(Te=Ct.init(this.clippingPlanes,Ee))===!0&&Ct.setGlobalState(this.clippingPlanes,t),re!==null&&wt.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),N=te.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){pn.stop()}function q(){pn.start()}let pn=new bh;function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=ht.update(e),a=e.material;a.visible&&M.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,nt.z,s,t)}}else a.visible&&M.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),Te===!0&&Ct.setGlobalState(I.clippingPlanes,n),r&&B.viewport(R.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||R;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(pe),(me=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),it&&Tt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),Te===!0&&Ct.setGlobalState(I.clippingPlanes,r),vn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(pe,me),p!==void 0&&(r.viewport=p),I.toneMapping=f}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=rt);let r=V.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,G),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=vt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,I),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}pn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){dn=e,on.setAnimationLoop(e),e===null?pn.stop():pn.start()},on.addEventListener(`sessionstart`,fn),on.addEventListener(`sessionend`,q),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),N=St.get(e,te.length),N.init(t),N.state.textureUnits=dt.getTextureUnits(),te.push(N),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,gt,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ct.init(this.clippingPlanes,Ee),M=xt.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,I.sortObjects)}mn(e,t,0,I.sortObjects),M.finish(),re!==null&&re.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(ve,ye),(it=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&Tt.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ct.beginShadows();let i=N.state.shadowsArray;if(wt.render(i,e,t),Te===!0&&Ct.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);it&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(M,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),it&&Tt.render(e),hn(M,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),nn.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(N=te[te.length-1],dt.setTextureUnits(N.state.textureUnits),Te===!0&&Ct.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(R),B.scissor(de),B.setScissorTest(fe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else R.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ie),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(R),B.scissor(de),B.setScissorTest(fe),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,W.convert(c),W.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,W.convert(u),W.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=W.convert(t.format),_=W.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,L),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,B.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}},_y=`#faf8ef`,vy=`#222124`,yy=`#a95841`,by=`#204e94`,xy=`w43653906`;function Sy(e,t,n,r,i,a=_y){let o=i-r,s=r+o/2;e(t,s,.168,n,o,.335,yy),e(t,s,.356,n-.41,o-.09,.084,`glass`);for(let r of[-1,1])e(t+r*(n/2-.15),s,.397,.19,o,.229,_y),e(t+r*.54,s,.436,.094,o,.086,a);e(t,i-.51,.423,n-.39,.085,.095,_y),e(t+.31,r+.99,.502,.045,.46,.071,_y),a!==_y&&(e(t,r+.28,.427,1.12,.545,.085,a),e(t,i-.51,.452,1.14,.144,.105,a)),e(t,i,.45,n,.103,.28,_y)}function Cy(e,t,n){let r=`#a7342f`,i=`#d8896b`;e(t,n+1.04,.092,1.61,2.08,.172,i),e(t,n+.958,.191,1.31,1.91,.077,`glass`),e(t,n+.98,.244,.068,1.84,.061,_y);for(let i of[-.678,.678])e(t+i,n+.977,.243,.066,1.92,.085,_y),e(t+i,n-.025,.514,.078,.149,1.13,r);for(let r=0;r<13;r++){let a=Math.PI*(r+.5)/13;e(t+.81*Math.cos(a),n+1.773+.442*Math.sin(a),.214,.213,.12,.271,i,Math.atan2(-.442*Math.cos(a),.81*Math.sin(a)))}e(t,n,.56,2.19,.13,1.18,r);for(let i of[.17,.93]){e(t,n+i,1.092,2.11,.076,.081,r);for(let a of[-1.01,1.01])e(t+a,n+i,.56,.081,.076,1.08,r)}for(let i=-7;i<=7;i++)e(t+i*.144,n+.51,1.09,.036,.859,.048,r)}var wy={facades:{w43653906:{style:`hospital`,colors:[`#f1dfb3`]}},trees:[[1667.01,-2430.51,10,3.3],[1663.27,-2425.81,13,4],[1659.68,-2422.32,9.2,3.7],[1650.7,-2412.91,12,3.6],[1644.71,-2406.19,10,3.1],[1639.99,-2401.02,11,3.9],[1635.88,-2396.65,11,3.4],[1630.94,-2391.68,13,3.8]],detail({span:e}){let t=11.64/5;for(let[n,r]of[[5,3],[6,5]])e(xy,n,r,(e,n,r)=>{for(let n=1;n<=5;n++){let i=1.07+t*n;r(e/2,i-.07,.091,e,.132,.21,`#be6b50`),r(e/2,i+.013,.093,e,.047,.239,`#f4d9b7`)}r(e/2,12.46,.096,e,.107,.216,`#d78765`)});e(xy,5,3,(e,n,r,i)=>{r(e/2,1.44,.07,e,4.05,.24,yy);for(let t=0;t<29;t++)r(e/2,t*.131-.32,.194,e,.011,.019,`#c98d78`);let a=e=>.16-.35*(1-Math.exp(-e/27));for(let t=0;t<40;t++){let n=e*(t+.5)/40,i=e/40+.007,o=a(n);r(n,o-.21,.702,i,.42,1.17,`#343138`),r(n,o-.345,1.409,i,.365,.338,`#242229`)}for(let e=0;e<4;e++)Sy(r,2.375+e*4.75,4.66,a(2.375+e*4.75),2.725);let o=[[23.3,`Мясная лавка`,`#af2630`,_y],[28.91,`ИНДИЙСКИЙ МАГАЗИН`,`#33834e`,_y],[31.24,`t2`,vy,`#ff75bb`],[35.68,`ИВАНОВСКИЙ ТРИКОТАЖ`,`#e6cea3`,`#703c28`],[38.44,`ТАБАК 24`,vy,_y],[41.71,`ONE COFFEE`,vy,_y],[43.87,`АРЕНДА`,`#cf202b`,_y],[46.49,`МТС`,`#d9192b`,_y],[49.11,`cofix`,vy,_y],[52.5,`pedant.ru`,`#1764b2`,_y],[57.97,`Кофейня БарБариста`,`#63402d`,_y],[e-.13,`Газпромбанк`,by,_y]],s=19;for(let[e,t,n,c]of o){let o=(s+e)/2,l=e-s-.055;if(Sy(r,o,l,a(o),2.727,t.includes(`БарБариста`)?`#b4312d`:_y),t===`АРЕНДА`)for(let[e,r]of Array.from(t).entries())i(o-.21,2.485-e*.35,.571,.46,.365,r,n,c);else r(o,3.057,.365,l,.57,.296,n),i(o,3.057,.522,l-.055,.515,t,n,c);s=e}for(let n of[2,8,14]){let i=8.54+(n+.5)*(e-8.54)/17;for(let e of[2,3])Cy(r,i,1.07+t*e)}for(let[n,i]of[[1,1],[5,2],[10,3],[13,1],[15,3]]){let a=8.54+(n+.5)*(e-8.54)/17,o=1.39+i*t;r(a,o,.243,.816,.483,.414,`#dacfc1`),r(a-.122,o,.462,.398,.378,.051,`#666b69`);for(let e=-2;e<=2;e++)r(a-.122,o+.061*e,.495,.393,.018,.024,_y)}let c=29.43;r(c,2.28,8.26,4.43,.151,1.45,`#434844`),r(c,.932,7.61,4.2,2.26,.041,`glass`);for(let e of[-2.1,0,2.1])r(c+e,.89,7.62,.082,2.76,.085,`#303537`);r(c,.044,7.95,3.93,.096,.439,`#97654f`);for(let e of[-1.66,1.66])r(c+e,-.208,7.95,.099,.56,.324,`#353b3e`)}),e(xy,6,5,(e,t,n,r)=>{n(e/2,1.54,.083,e,3.83,.244,yy);for(let t=0;t<25;t++){let r=t*.14+.015;n(e/2,r,.207,e,.013,.025,`#c58a6e`);for(let[i,a]of[[.03,1.5],[9.95,10.4],[15.92,17.04],[28.4,29.82],[35.26,38.72],[46,47.45],[54.6,e]])if(!(r<1.01-i*.019))for(let e=i+(t%2?.162:.041);e<a;e+=.369)n(e,r+.07,.207,.011,.126,.021,`#ba755e`)}for(let[e,t,r]of[[5.8,8.15,1.24],[13.21,5.33,.89],[18.91,3.56,1.06],[22.7,3.78,1.06],[26.54,3.61,1.06],[32.58,5.3,.53],[42.6,6.6,.28],[51.1,6.6,.12]])if(Sy(n,e,t,r,e===5.8?3.21:2.97),e===5.8||e===22.7)for(let t=0;t<(e===5.8?3:4);t++){let i=r-t*.13;n(e,(i-.22)*.5,.795+t*.341,3.97,i+.22,.462,`#857c74`),n(e,i,.795+t*.341,3.98,.043,.473,`#b7afa8`)}for(let[e,t,r,i]of[[5.8,3.543,8.15,.604],[13.21,3.306,5.37,.597],[22.7,3.673,11.62,.647],[22.7,3.145,6.47,.394],[32.58,3.301,5.21,.58]])n(e,t,.322,r,i,.266,`#807a6f`);r(5.8,3.543,.467,8.15,.604,`Совкомбанк`,_y,`#20539e`),r(13.21,3.306,.467,5.37,.597,`СЕКОНД ХЕНД`,_y,`#8b2840`),r(22.7,3.673,.468,11.62,.647,`ЦВЕТЫ  СоюзЦветТорг`,`#c91d30`,_y),r(22.7,3.145,.503,6.47,.394,`Народный кондитер`,`#9d2836`,_y),r(32.58,3.301,.473,5.21,.58,`АПТЕКА`,yy,_y);for(let[e,t]of[[.98,.32],[.32,.98]])n(29.22,3.11,.377,e,t,.284,`#40ab4e`)})}},Ty=`#f5f0e7`,Ey=`#989a98`,e2=`#37383d`,t2=`#f3bf2b`,n2=`#882634`,r2=`#b91658`,i2=`#26883c`,a2={facades:{w27633734:{style:`russet`,colors:[`#a19382`]}},trees:[[1595.3,-2346.73,8.5,2.94],[1592.45,-2343.65,1.71,1.62],[1588.17,-2339.02,10.5,3.33],[1586.47,-2337.18,1.49,1.53],[1584.44,-2334.98,1.58,1.56],[1580.03,-2330.21,8.9,2.85],[1578.33,-2328.37,1.71,1.62],[1576.29,-2326.17,1.57,1.55]],detail({span:e,box:t}){t(1607.645,-2352.86,1.505,1.59,.102,1.77,2.398,`#968c82`),t(1607.65,-2354,2,.05,.92,.05,0,Ey);for(let e of[1.98,2.48])t(1608.22,-2353.47,e,1.6,.05,.05,2.398,Ey),t(1607.08,-2353.37,e,1.73,.05,.05,.827,Ey);for(let t of[4,3])e(`w27633734`,t,t-1,(e,n,r,i)=>{let a=t===4,o=(n-1.54-.76)/5,s=Math.round(e/3.26),c=e/s;for(let e=1;e<5;e++)for(let t=0;t<s;t++){let n=c*(t+.5),i=.76+o*e;if(t>0&&t<s-1&&t%4==(e%2?1:3)&&e>=2){let e=c*.89;r(n,i+.08,.51,e,.17,1.12,`#b6b1a9`),r(n,i+.54,.98,e,.91,.14,`#e4e1db`),r(n,i+1.79,.98,e,1.56,.11,`glass`);for(let t of[-1,1]){r(n+t*(e*.5-.056),i+.56,.49,.112,.93,.97,`#dfdcd6`),r(n+t*(e*.5-.056),i+1.8,.49,.11,1.54,.97,`glass`);for(let a of[.14,.5])r(n+t*(e*.5-.045),i+1.78,a,.143,1.57,.069,Ty)}for(let t=-2;t<=2;t++)r(n+t*(e-.074)/4,i+1.77,1.063,.084,1.61,.098,Ty);for(let t of[.99,2.15,2.55])r(n,i+t,1.061,e,.069,.099,Ty);r(n,i+2.63,.5,e+.11,.1,1.22,`#d4d2cd`)}else{let e=c*.44,t=o*.53;for(let a of[-1,1])r(n+a*e/2,i+o*.54,.05,.077,t,.092,Ty);r(n,i+o*.54+t/2,.05,e,.071,.097,Ty),r(n,i+o*.54,.056,.044,t,.082,Ty)}}let l=a?1.66:1.84,u=a?3.73:3.84;r(e/2,1.61,.104,e,5.03,.25,`#71675b`),r(e/2,l-.05,.267,e,.17,.24,`#b7aca2`),r(e/2,u+.6,.16,e,.09,.41,`#cdc3b6`);function d(e,t,n,i,a=e2){let o=(e+t)/2,s=t-e,c=i-n,l=(n+i)/2,u=Math.max(2,Math.round(s/1.18));r(o,l,.264,s,c,.075,a),r(o,l,.314,s-.14,c-.14,.068,`glass`);for(let t=0;t<=u;t++)r(e+.04+t*(s-.08)/u,l,.37,.071,c,.071,a);r(o,i-.35,.37,s,.056,.068,a)}function f(e,t,n,a,o,s,c=Ty){r(e,t,.405,n,a,.306,s),i(e,t,.584,n-.08,a-.022,o,s,c)}function p(e,t,n,i,a){let o=(n+i)*.5,s=i-n;r(e,o,.431,t+.17,s+.06,.16,a),r(e,o,.526,t-.1,s-.19,.067,`glass`),r(e,o,.579,.086,s,.1,a);for(let i of[-1,1])r(e+i*t*.5,o,.54,.093,s,.117,a),r(e+i*.125,n+.93,.642,.03,.56,.071,Ey);r(e,i-.23,.59,t,.066,.09,a)}function m(e,t,n,i=!1,a=Ey){let o=l-n,s=Math.ceil(o/.169),c=o/s,u=.297,d=1.57;r(e,(l+n)*.5-.17,d/2,t,o+.34,d,`#9c9289`),r(e,l-.039,d/2,t+.045,.078,1.6500000000000001,`#bcafa1`);for(let a=0;a<s-1;a++){let o=l-c*(a+1),s=d+u*(a+.5);r(e,(o+n-.31)/2,s,t,o-n+.31,.305,`#908983`),r(e,o-.024,s,t,.048,.309,`#b6a99a`),i&&r(e,o-.017,s+u*.5,t,.046,.064,t2)}for(let n of[-1,1]){let i=e+n*(t/2-.075);for(let e=0;e<=s;e++)r(i,l+.483-e*c,d+e*u,.043,.98,.043,a);for(let e of[.31,.96])r(i,l+e,.98,.053,.06,1.23,a),r(i,l+e-o/2,d+u*s/2,Math.hypot(o,s*u),.059,.053,a,-Math.atan2(o,s*u),-Math.PI/2)}}if(a){d(.28,10.94,l,u,`#bcbab8`),d(11.06,22.54,l,u,`#54463c`),d(22.72,32.65,l,u,Ty),d(32.8,39.47,l,u,`#802b23`),d(39.64,e-.23,l,u,Ty),p(13.03,2.07,l,u,`#755b43`),p(15.53,2.07,l,u,`#755b43`),m(14.29,5.18,-.155,!0),f(5.57,4,10.57,.58,`ПРОФЕССИОНАЛЬНАЯ КОСМЕТИКА`,`#646364`),f(16.8,4,10.97,.58,`Каравай-СВ`,`#382d28`,`#f7cf7f`),f(28.69,4,7.71,.58,`АПТЕКА`,`#f5f3cb`,`#66a91d`),r(24.01,4.32,.44,1.36,1.45,.21,Ty);for(let[e,t]of[[1.22,.4],[.4,1.22]])r(24.01,4.32,.588,e,t,.139,`#2da035`);r(28.7,3.66,.434,7.73,.103,.27,`#dfdd31`),p(35.41,1.98,l,u,`#bc3527`),r((e+33.7)/2,l-.051,1.01,e-33.7,.102,1.51,`#968c82`);for(let t of[33.8,36.55,39.3,42.05,44.8,e-.08])r(t,l+.448,1.707,.045,.911,.045,Ey);for(let t of[.42,.92])r((e+33.7)/2,l+t,1.707,e-33.7,.049,.049,Ey);f(35.86,4,5.87,.58,`ШАУРМА`,`#b22921`),f(43.25,4,7.06,.58,`ВкусВилл`,`#f3eee4`,i2);for(let[e,t,n,r,i]of[[17.13,22.69,`Овощи фрукты`,`#4b713f`,Ty],[22.81,28.84,`ВСЁ ДЛЯ ДОМА`,`#1d5383`,Ty],[28.96,35.06,`ЮВЕЛИРНАЯ МАСТЕРСКАЯ`,`#46322b`,`#ffdf6a`],[35.18,39.44,`ВЕТЫ24`,`#bc293c`,Ty]])d(e,t,-.23,1.17,`#534941`),f((e+t)/2,1.38,t-e,.415,n,r,i)}else{d(.22,5.95,l,u,Ty),p(3.2,2.59,l,u,i2),m(3.2,4.12,.33),r(.59,l-.064,.789,1.18,.128,1.578,`#948b80`),r(3.1,4.07,.39,5.7,.51,.287,i2),d(6.07,12.54,l,u,r2),p(8.85,2.24,l,u,r2),m(8.85,3.39,.395,!1,`#8a8887`);for(let e of[-1,1])r(8.85+e*1.5,2.81,.57,.53,2.31,.72,r2);r(8.85,3.723,.62,3.56,.16,1.26,r2),f(9.29,4.09,6.39,.52,`ЦВЕТОЧНЫЙ СКЛАД 24`,`#231e23`,`#ffdbf0`),d(12.66,17.85,l,u,`#692d2b`),f(15.25,4.09,5.14,.52,`Мясницкий ряд`,`#9c2021`),d(17.97,24.21,l,u,`#b3ac99`),f(21.09,4.09,6.19,.52,`Углече Поле`,`#eaddbc`,`#476638`),d(24.35,38.7,l+.42,u,`#76685c`);for(let[e,t,n]of[[27.77,6.8,`СуперМен`],[34.97,7.38,`Добрынинский`]])r(e,1.3,.245,t,1.99,.054,n2),d(e-t/2+.17,e+t/2-.17,.575,1.759,n2),f(e,2.04,t,.513,n,n2);d(38.84,e-.17,l,u,`#434f59`),p(43.51,1.96,l,u,`#d8d5ca`),m(43.51,3.68,.91),f(42.8,4.09,7.84,.52,`Рыбная мануфактура №1`,`#263d4b`);for(let t of[.24,e-.34])r(t,2.73,.665,.078,3.71,.092,t2);r(e/2,4.53,.635,e-.34,.083,.086,t2)}for(let[e,t]of a?[[3,2],[6,1],[9,3],[10,2],[12,1]]:[[1,1],[3,3],[4,1],[5,2],[6,1],[7,3],[8,2],[9,1],[10,3],[11,2],[12,1],[13,4]]){let n=t%2?1:3,i=t>=2?e%4===n?-.275:(e-1)%4===n?.275:0:0,a=c*e+i,s=.76+o*(t+.55);r(a,s,.239,.83,.535,.437,`#d3d0c6`),r(a-.09,s,.472,.507,.439,.049,`#626669`);for(let e=-3;e<=3;e++)r(a-.09,s+e*.057,.512,.506,.018,.037,`#d1d0c4`);for(let e of[-1,1])r(a+e*.33,s-.295,.257,.041,.059,.48,`#888784`)}})}},o2=`#ede5d2`,s2=`#b8a586`,c2=`#393434`,l2={facades:{w43653907:{style:`russet`,colors:[`#bc955e`]},w42747325:{style:`limestone`,colors:[`#deba70`]}},trees:[[1601.8,-2409.5,14.2,4.3],[1621.1,-2404.4,14,4.9],[1629.8,-2417,13.1,4.5],[1635.7,-2423.6,13.6,4.34],[1577.2,-2385,13.3,4.2],[1571.4,-2390.7,15.4,4.4],[1565,-2396.2,15.1,4.3],[1558.7,-2402.3,14.1,4.34],[1550.1,-2410,13.2,4.4]],detail({span:e,box:t}){let n=(e,n,r,i,a,o)=>{let s=Math.hypot(r-e,i-n),c=(r-e)/s,l=(i-n)/s,u=Math.ceil(s/1.58),d=Math.ceil(a/1.58);for(let r=0;r<u;r++)for(let i=0;i<d;i++){let f=s*(r+.5)/u,p=a*(i+.5)/d;t(e+c*f-l*p,n+l*f+c*p,.007,s/u+.004,.144,a/d+.004,-Math.atan2(l,c),o)}};n(1642.32,-2319.76,1607.63,-2351.68,10.43,`#928987`),n(1634.61,-2382.49,1682.27,-2338.71,9.02,`#b09b85`),n(1583.3,-2432.41,1614.21,-2403.87,6.53,`#a39d90`),e(`w43653906`,5,3,(e,t,n,r)=>{let i=58.3;n(i,2.78,6.96,4.61,.24,2.78,`#a09179`),n(i,2.51,8.34,4.61,.34,.18,o2);for(let e of[-1,1])n(i+e*2.19,1.08,6.96,.22,3.25,2.63,s2),n(i+e*2.19,1.38,6.96,.23,2.48,2.33,`glass`);n(i,1.06,5.74,4.21,3.22,.12,`#373432`),n(55.559999999999995,1.71,8.15,.085,4.65,.085,c2),n(55.559999999999995,3.81,8.15,1.11,.82,.13,`#f2efdf`),r(55.559999999999995,3.81,8.25,1.07,.78,`М  3`,`#f2efdf`,`#cf1125`)});for(let[t,n]of[[16,13],[1,16]])e(`w43653907`,t,n,(e,n,r,i)=>{r(e/2,1.61,.23,e,4.45,.47,`#b9a58a`),r(e/2,10.31,.13,e,.24,.42,o2),r(e/2,14.33,.24,e,.32,.53,o2);for(let t=.24;t<e;t+=.68)r(t,14.04,.22,.17,.29,.32,o2);for(let t=.21;t<3.8;t+=.54)r(e/2,t,.47,e,.015,.016,s2);if(t===1){for(let[t,n,a,o,s]of[[.02,.31,`РУССКИЙ СТАНДАРТ`,`#b8232c`,o2],[.32,.56,`ОБУВЬ`,`#913331`,o2],[.57,.78,`FRANCESCO DONNI`,`#6c3a33`,o2],[.79,.995,`ЦВЕТЫ МОСЦВЕТОК`,`#d4b98b`,`#ad1118`]]){let c=(n-t)*e,l=(t+n)*e/2;r(l,1.63,.47,c-.38,2.76,.16,`glass`),r(l,3.49,.5,c,.66,.21,o),i(l,3.49,.618,c,.66,a,o,s);for(let i=t*e;i<n*e;i+=1.44)r(i,1.61,.61,.07,2.81,.08,o2);r(l,.095,1.15,c,.19,1.28,s2)}i(e-1.3,4.65,.18,.96,.42,`18`,`#25549a`,o2);for(let e of[6,10.8])r(e,1.43,7.1,.1,2.86,.11,c2),r(e,.27,7.1,.19,.54,.21,s2);r(8.4,2.86,7.63,5.1,.17,1.58,`#a1a6a8`),r(8.4,.62,7.45,3.46,.16,.57,`#70503d`),r(6.7,1.48,7.1,1.08,2.33,.09,`glass`)}else{for(let t of[e*.41,e*.72]){r(t,2.46,.48,2.11,2.72,.21,`glass`),r(t,3.91,.56,3.16,.87,.29,t<e*.5?`#6e2532`:c2),t>e*.5&&i(t,3.91,.72,3.15,.78,`SURF COFFEE`,`#18191b`,o2);for(let n=0;n<9;n++)r(t,1.5-n*.175,.66+n*.33,2.29,.23,.38,t<e*.5?`#855439`:s2);for(let e of[-1,1])for(let n=0;n<9;n+=2)r(t+e*1.09,2.02-n*.175,.66+n*.33,.059,1.04,.066,c2)}for(let e=0;e<3;e++){let t=1.8+e*2.8;r(t,1.53,4,.073,3.12,.085,c2),r(t,.64,4,1.32,.12,.74,`#997556`);for(let e=0;e<5;e++)r(t,2.63+e*.09,4,2.84-e*.47,.091,2.84-e*.47,o2)}}});let r=`w42747325`;e(r,15,11,(e,t,n,r)=>{n(e/2,.09,.12,e,.94,.24,`#856250`);for(let t of[3.24,7.83,7.99])n(e/2,t,.17,e,.165,.38,o2);for(let t of[e/6,e/2,e*5/6]){n(t,1.65,.17,2.16,3.29,.35,o2),n(t,1.12,.37,1.34,2.22,.13,`#502a27`);for(let e of[-1,1])n(t+e*1.05,1.68,.37,.22,3.44,.24,o2),n(t+e*.68,3.59,.35,1.61,.14,.36,o2,-e*.35);n(t,5.75,.096,1.78,4.74,.25,o2);for(let e of[4.53,6.64])n(t,e,.24,1.12,1.36,.09,`glass`),n(t,e,.3,.049,1.36,.04,c2),n(t,e+.25,.3,1.1,.051,.04,c2)}for(let t of[e*.26,e*.42,e*.58,e*.74]){n(t,5.94,.5,1.83,.19,1.18,o2);for(let e=-6;e<7;e++)n(t+e*.14,6.41,1.05,.028,.88,.041,c2);n(t,6.89,1.05,1.83,.079,.074,c2)}r(2.4,2.96,.26,2.5,.41,`KDL`,`#922d39`,o2)});for(let t=16;t<21;t++)e(r,t,t-1,(e,t,n)=>{n(.08,5.61,.27,.39,4.64,.4,o2),n(e*.5,7.95,.29,e+.17,.51,.66,o2),n(e*.5,3.08,.69,e+.48,.54,1.38,c2),n(e*.5,1.47,.24,e-.1,2.81,.52,`glass`)});for(let[e,n]of[[1586,-2371],[1584.4,-2367.6]]){t(e,n,1.49,.078,3,.08,0,o2),t(e,n,.75,1.37,.12,.81,.74,s2);for(let r=0;r<5;r++)t(e,n,2.6+r*.13,3-r*.52,.13,3-r*.52,.74,o2)}}},u2=`#f7f6f1`,d2=`#272c2c`;function f2({span:e}){function t(t,n,r){e(`w96711050`,t,n,(e,t,n)=>{n(e/2,(t-.34)/2,.09,e,t+.34,.2,`#a1a6a7`);let i=Math.ceil(e/.183);for(let r=0;r<i;r++)n((r+.5)*e/i,t/2,.208,.062,t,.044,`#8e9497`);n(e/2,-.07,.224,e,.6,.15,`#65696b`),n(e/2,t-.09,.174,e+.12,.18,.35,`#666d70`),n(e/2,t-1.26,.244,e-.6,1.17,.08,`#445054`),n(e/2,t-1.26,.295,e-.74,.995,.041,`glass`);let a=Math.round((e-.7)/1.4);for(let r=0;r<=a;r++)n(.35+r*(e-.7)/a,t-1.26,.325,.076,1.16,.072,`#bbc0be`);for(let r of[t-1.81,t-.71])n(e/2,r,.319,e-.5,.077,.143,`#c5c9c9`);if(!r)return;for(let t of[e*.569,e*.815]){n(t,2.06,.29,5.59,4.24,.16,`#51575a`);for(let e=0;e<8;e++)n(t,.222+e*.511,.39,5.3,.489,.079,`#919799`);for(let e of[-1.8,-.6,.6,1.8])n(t+e,2.266,.442,.9,.345,.076,`#404446`),n(t+e,2.266,.486,.77,.244,.029,`glass`);n(t,4.21,.41,5.6899999999999995,.094,.39,`#6e7579`)}let o=e*.303;n(o,1.24,.27,1.4,2.48,.16,`#555a5f`),n(o,1.2,.367,1.23,2.35,.072,`#8b9194`),n(o+.45,1.06,.454,.038,.25,.093,d2),n(1.05,t/2,.43,.26,t+.64,.26,`#747d82`);for(let e=0;e<4;e++)n(1.05,.62+1.77*e,.37,.32,.08,.43,`#4a5358`);for(let e of[-.306,.306]){n(2.61+e,t*.5+.77,.58,.055,t-.09,.067,d2);for(let t=1;t<=4;t++)n(2.61+e,1.571*t,.397,.07,.087,.38,d2)}for(let e=0;e<=17;e++)n(2.61,1.1+e*.307,.58,.64,.037,.05,d2);for(let e=0;e<=39;e++)n(.5+e*.16,1.06,3.44,e%13==0?.084:.028,2.19,.054,d2);for(let e of[.49,1.9])n(3.62,e,3.44,6.3,.071,.078,d2)})}t(3,2,!0),t(2,1,!1)}function p2({span:e,box:t}){function n(t,n,r,i=!1){e(`r17679465`,t,n,(e,t,n)=>{let a=t-1.54,o=(a-.56)/5,s=`#c5aa86`,c=`#a18465`,l=i?5:4,u=e/l;n(e/2,(a-.54)/2,r/2,e,a+.54,r,`#ece8dc`),n(e/2,.02,r,e,1.12,.14,`#9d9180`);for(let t=0;t<5;t++){let a=.56+t*o;t>0&&(n(e/2,a-.09,r+.058,e,.34,.176,s),n(e/2,a-.31,r+.078,e,.077,.156,c),n(e/2,a+.103,r+.09,e,.072,.235,`#ded2bf`));for(let e=0;e<l;e++){let o=(e+.5)*u,s=i&&e===2&&t<2,c=s?2.19:1.71,l=s?3.05:2.32,d=s?a:a+.955,f=d+l/2;n(o,f,r+.035,c+.36,l+.32,.08,`#cbc5b8`),n(o,f,r+.113,c,l,.102,`glass`);for(let e of[-1,1])n(o+e*(c/2+.04),f,r+.148,.133,l+.25,.24,u2),n(o+e*(c/2+.04),f,r+.271,.059,l+.2,.037,`#efe9dc`);if(n(o,d+l+.054,r+.181,c+.29,.134,.33,u2),n(o,d-.049,r+.185,c+.38,.128,.43,`#e7e0d6`),n(o,f,r+.194,.085,l,.07,u2),n(o,d+l-.6,r+.194,c,.074,.07,u2),s)for(let e of[-1,1])n(o+e*.109,d+1.04,r+.24,.039,.396,.127,d2)}}n(e/2,a-.15,r+.19,e,.37,.61,s),n(e/2,a-.38,r+.11,e,.124,.37,c),n(e/2,a-.7,r+.09,e,.092,.31,s);let d=Math.round(e/.39);for(let t=0;t<d;t++)n(e*(t+.5)/d,a-.54,r+.197,.216,.255,.34,`#dac5a5`);if(!i)return;let f=e/2,p=.56+o,m=p+.58;for(let e=0;e<5;e++){let t=.112*(5-e);n(f,t*.5-.04,r+.48+e*.32,4.21,t+.08,.36,`#b8b0a4`)}n(f,p-.19,r+.945,5.38,.354,1.94,`#d4bd9f`),n(f,p-.364,r+.914,5.44,.078,1.84,c);for(let e of[-1,1]){for(let t=0;t<5;t++){let i=1.4-t*.25;n(f+e*1.91,p-.46-t*.165,r+i/2,.254,.167,i,c)}for(let t=0;t<10;t++)n(f+e*2.58,m,r+.29+t*.171,.036,1.15,.041,d2);n(f+e*2.58,p+1.16,r+1,.074,.067,1.87,d2)}for(let e=0;e<=30;e++)n(f+5.16*(e/30-.5),m,r+1.84,.037,1.15,.039,d2);for(let e of[.14,.96,1.16])n(f,p+e,r+1.84,5.23,.054,.066,d2)})}n(0,9,1.87),n(8,7,.205,!0),n(6,5,1.39);let r=53.036/14,i=19.914/14,a=Math.hypot(r,i),o=-Math.atan2(i,r);for(let e=0;e<=14;e++){let n=4770.929+r*e,s=-83.281+i*e;if(t(n,s,.89,.384,1.89,.384,o,`#994734`),t(n,s,1.87,.48,.13,.48,o,`#c09e84`),t(n,s,1.971,.422,.079,.42,o,`#756d60`),e!==14){t(n+r/2,s+i/2,.124,a,.49,.316,o,`#94887d`);for(let e of[.43,1.56])t(n+r/2,s+i/2,e,a,.062,.094,o,d2)}}}function m2({span:e}){e(`w34869660`,2,1,(e,t,n)=>{let r=Math.round(e/3.24),i=e/r,a=(t-.56)/16,o=`#e6e5dd`;for(let s=0;s<16;s++){let c=.56+a*s;if(n(e/2,c+.09,.05,e,1.19,.106,o),s===15&&n(e/2,t-.21,.06,e,.42,.126,u2),s)for(let e=1;e+3<=r;e+=6){let t=(e+1.5)*i,r=i*3-.14;n(t,c+.076,.606,r+.16,.144,1.33,u2),n(t,c+.546,1.178,r,.836,.127,`#c6bdac`),n(t,c+1.79,1.164,r,1.65,.093,`glass`),n(t,c+1.005,1.23,r,.076,.156,u2),n(t,c+a-.102,1.196,r,.209,.18,u2);for(let e=0;e<=9;e++){let i=t+r*(e/9-.5),a=e%3==0;n(i,c+(a?1.42:1.832),1.218,a?.117:.062,a?2.703:1.65,.119,u2)}for(let e of[-r/2,r/2])n(t+e,c+.55,.628,.131,.961,1.24,o),n(t+e,c+1.816,.627,.082,1.627,1.18,`glass`),n(t+e,c+1.846,.596,.113,1.723,.074,u2)}}})}var h2={facades:{w96711050:{style:`service`,colors:[`#999ea1`]},r17679463:{style:`hospital`,colors:[`#ece8dc`]},w34869660:{style:`hospital`,colors:[`#459ac3`]}},trees:[[4779,-144.6,10.5,3.55],[4785,-141.4,10,3.25],[4791,-139.1,9.8,3.33],[4803,-134.6,10.6,3.3],[4808.9,-132.4,10.2,3.26],[4815.4,-129.9,10.7,3.64],[4821.7,-127.1,10.4,3.48]],detail(e){f2(e),p2(e),m2(e)}},g2={facades:{w40686999:{style:`panel`,colors:[`#d9d4c9`]},w40687000:{style:`russet`,colors:[`#c66944`]},w40687003:{style:`russet`,colors:[`#c96943`]},w40687004:{style:`russet`,colors:[`#d77c4c`]},w107575781:{style:`glass`,colors:[`#5a6264`]},w40686975:{style:`panel`,colors:[`#eaeae5`,`#bdd584`,`#c8db99`]},w112957608:{style:`graphite`,colors:[`#454749`]},w107575788:{style:`panel`,colors:[`#efe1b9`]}},trees:[[-1032,-4034,12,3.25],[-1026.4,-4034.4,10.2,3.4],[-1018.1,-4036.5,13.4,3.7],[-984,-4045,11.1,3.9],[-977,-4037,9.2,3.3],[-916,-4049,11.6,3.3],[-898,-4044,9.2,2.3],[-850,-4045,14,2.3],[-1034.2,-4035,1.8,1.74],[-1030.2,-4035.6,1.55,1.7],[-1028.2,-4035.4,1.73,1.46],[-1024,-4035.32,1.96,1.74],[-1022,-4035.1,1.74,1.6],[-1020,-4035.4,1.48,1.6],[-778.5,-4017,11,3.9],[-747,-4011.1,8.7,2.7],[-682,-4021,8.3,2.9]],detail({span:e,box:t}){e(`w40686999`,2,1,(e,t,n,r)=>{let i=Math.round(e/3.12),a=e/i,o=.56+(t-.56)/12*.54;n(e/2,.03,.04,e,1.51,.11,`#625850`);for(let t=.44;t<e;t+=.44)n(t,.12,.102,.012,1.3,.012,`#918881`);for(let t of[-.53,-.27,-.01,.25,.51,.77])n(e/2,t,.102,e,.017,.012,`#958b80`);for(let e=0;e<i;e++){let t=(e+.5)*a;for(let e=-4;e<=4;e++)n(t+e*a*.058,o,.116,.025,1.54,.034,`#4b4b46`);for(let e of[-.74,0,.74])n(t,o+e,.132,a*.51,.036,.032,`#414440`)}r(e-.8,3.01,.12,1.35,.45,`74 к1`,`#15406b`,`#f6f7f8`)});let n=(e,n,r,i,a=0)=>t(e,-4032.74-(e+1038)*.062,n,r,i,.053,.062,`#f3f1e9`,a);for(let e=0;e<=12;e++){let t=-1038+2.12*e;if(n(t,.48,.081,1.1),e===12)break;for(let e of[.19,.94])n(t+1.06,e,2.12,.055);for(let e of[-.342,.342])n(t+1.06,.56,2.23,.041,e)}function r(t,n,r){e(t,n,r,(e,t,n)=>{let r=(t-.56)/17;for(let r of[.1,e-.1])n(r,t/2+1.9,.115,.2,t-3.8,.3,`#f3efe4`);for(let t=1;t<17;t++){let i=.56+t*r;n(e/2,i+.48,.113,e,.94,.22,`#e1ded3`),n(e/2,i+1.99,.065,e-.32,2.05,.12,`glass`);let a=Math.round(e/1.25);for(let t=1;t<a;t++)n(e*t/a,i+1.99,.148,.065,2.09,.082,`#d8dedd`);n(e/2,i+2.98,.14,e,.145,.27,`#f4eee2`)}})}r(`w40687004`,4,3),r(`w40687003`,10,9),r(`w40687003`,5,4),r(`w40687000`,32,31),r(`w40687000`,25,24),e(`w40687000`,30,29,(e,t,n)=>{for(let r of[2,5,8]){let i=.56+(t-.56)*r/17+.5,a=e*.5;n(a,i,.22,.87,.65,.42,`#e2e0d7`),n(a+.09,i,.441,.55,.51,.03,`#7a8587`);for(let e=-3;e<=3;e++)n(a+.09,i+e*.063,.46,.54,.024,.025,`#cccfc7`)}}),e(`w40687000`,32,31,(e,n,r,i)=>{let a=e/2;r(a,1.1,.14,e,5.21,.27,`#d7cbb9`),r(a,1.79,.302,2.15,2.43,.1,`#535453`);for(let e of[-1,1])r(a+e*.49,1.84,.375,.88,2.17,.08,`glass`),r(a+e*.12,1.65,.464,.035,.42,.091,`#d7d8d5`);r(a,3.04,.56,e,.135,1.13,`#796c5c`),i(a,3.38,.309,e-.12,.41,`МАНИКЮР И ПЕДИКЮР`,`#837566`,`#ffffff`);for(let e=0;e<11;e++){let t=.6-e*.17;if(r(a,(t-1.44)/2,.59+.283*e,2.57,t+1.44,.307,`#b3aa9d`),e%5==0)for(let n of[-1.24,1.24])r(a+n,t+.47,.59+.283*e,.046,.96,.046,`#77736c`)}t(-870.084,-4045.264,2.038,3.36,.057,.057,-1.5045,`#77736c`,-.541),t(-867.61,-4045.429,1.875,3.36,.057,.057,-1.5045,`#77736c`,-.541)});for(let e=0;e<=10;e++){if(e<10)for(let n of[.32,1.79])t(-879.55+4.5*e,-4037.226-.333*e,n,4.57,.06,.09,.074,`#272726`);let n=-881.8+4.5*e,r=-4037.06-.074*(n+881.8);t(n,r,1.03,.45,2.13,.45,.074,`#dbc6ab`),t(n,r,2.12,.54,.13,.54,.074,`#efe3cd`);for(let e=-2;e<=2;e++){let i=.32*Math.sqrt(1-e*e/6.25);t(n,r,2.34+e*.063,i,.064,i,.074,`#f2edde`)}}let i=`#f8f7f2`;function a(t,n){e(`w107575781`,t,n,(e,n,r,a)=>{let o=Math.round(e/1.49),s=e/o;r(e/2,1.41,.054,e,2.81,.102,`glass`);for(let e=0;e<=o;e++)r(e*s,1.44,.14,.074,2.89,.093,`#acb9b8`);r(e/2,2.29,.148,e,.072,.111,`#c1cac6`),r(e/2,-.25,.141,e,.85,.16,`#716e64`),r(e/2,n-.5,.18,e,.99,.42,`#f56817`),r(e/2,n,.14,e,.093,.55,`#b1ac9e`),a(e*.46,n-.49,.402,4.16,.86,`ДИКСИ 24`,`#f56817`,i);let c=t===4?e/2:e-3.3;r(c,1.29,.224,3.03,2.58,.13,t===4?`#d7dedb`:`#6d37bc`);for(let e of[-.67,.67])r(c+e,1.22,.302,1.24,2.33,.044,`glass`);t===2&&a(c,2.76,.413,2.44,.59,`OZON`,`#6445da`,i)})}function o(t,n){e(`w112957608`,t,n,(e,n,r)=>{r(e/2,(n-.58)/2,.06,e,n+.58,.12,`#494b4e`);let a=Math.round(e/1.46);for(let t=0;t<=a;t++)r(e*t/a,1.24,.128,.021,2.48,.022,`#353639`);r(e/2,n-1,.142,e,1.37,.07,`glass`);for(let t of[n-.32,n-1.68])r(e/2,t,.22,e,.14,.19,i);for(let t=0;t<=a;t++)r(e*t/a,n-1,.19,.086,1.42,.094,i);if(t!==3)return;let o=e*.55;r(o,-.069,1.04,5.3,.4,1.86,`#383937`);for(let e of[-2.54,-1.27,0,1.27,2.54])r(o+e,.53,1.98,.054,1.08,.063,i);for(let e of[.4,.73,1.05])r(o,e,1.98,5.16,.057,.062,i);for(let e=0;e<3;e++)r(o+2.34-e*.29,.091+e*.035,1.04,.29,.115+e*.07,1.73,`#787774`)})}a(4,2),a(2,1),o(3,2),o(0,3);for(let[t,n]of[[2,1],[22,21],[21,20],[3,2]])e(`w107575788`,t,n,(e,n,r)=>{let i=Math.round(e/3.12),a=e/i,o=(n-.56)/26;for(let e=1;e<26;e++)for(let n=e%2;n<i;n+=2){let i=(n+.5)*a,s=.56+e*o;r(i,s+.12,.04,a-.035,1.4,.08,`#aad8ca`);for(let e of[-.39,.39])r(i+a*e,s+o*.54,.04,a*.206,o-1.4,.08,`#aad8ca`);(n*11+e*7+t)%29==0&&(r(i,s+.36,.257,.87,.61,.42,`#f2efde`),r(i+.091,s+.36,.48,.49,.44,.04,`#787b76`))}});e(`w107575788`,22,21,(e,t,n,r)=>{let a=`#a6d2cc`,o=`#ffdc39`,s=`#35322c`;n(e/2,2.24,.18,e,4.5,.35,a),n(e/2,.16,1.24,e,2.67,2.48,a),n(e/2,1.49,1.26,e,.14,2.55,i),n(e/2,4.55,.46,e,.21,1.06,i);let c=[`ИНТЕЛЛЕКТУАЛЬНАЯ ГИМНАСТИКА`,`ЛОГОПЕД ДЕФЕКТОЛОГ`,`ВСЕСТОРОННЕЕ РАЗВИТИЕ`,`ЦЕНТР КОСМЕТОЛОГИИ`];[[3.24,6.1],[9.06,4.73],[14.51,5.84],[21.91,6.87]].forEach(([e,t],a)=>{r(e,4.1,.408,t,.64,c[a],a===3?`#694657`:o,a===3?i:s);for(let r of[-1,0,1]){let s=e+r*t*.297;n(s,2.68,.4,t*.276,2.21,.09,a===3?i:r?`#73b964`:o),n(s,2.92,.457,t*.245,1.51,.046,`glass`),n(s,2.79,.491,.06,1.76,.045,i)}});for(let e=-3;e<=3;e++)n(6.51,4.18+e*.049,.479,.33*Math.sqrt(1-e*e/12.25),.05,.08,`#ffef80`);n(6.51,3.96,.479,.14,.16,.08,s);for(let e=-1;e<=1;e++)n(6.51+e*.194,4.421-Math.abs(e)*.061,.49,.031,.091,.063,`#ffdb43`,-e*.75);for(let e=0;e<16;e++)n(.2+e*1.36,2.02,2.41,.052,.97,.055,i);for(let e of[1.82,2.13,2.47])n(10.39,e,2.41,20.45,.046,.056,i);for(let e=0;e<14;e++){let t=1.55-e*.172,r=20.9+e*.293;n(r,(t-1.18)/2,3.35,.296,t+1.18,1.68,a),n(r,t,3.35,.31,.04,1.69,i),n(r,t+.49,4.17,.05,1,.05,i)}n(22.8,1.43,4.17,4.53,.064,.063,i,-.531),n(22.39,4.57,1.48,5.86,.16,2.71,i)})}},_2={facades:{w27753929:{style:`ochre`,colors:[`#cdaa78`]},w27937525:{style:`russet`,colors:[`#b9ac7b`]},w27937524:{style:`spa`,colors:[`#884534`]}},trees:[[1308,-1643.5,16,4.3],[1330,-1636.4,15.3,4.4],[1353,-1637.6,15.5,4.6],[1362,-1642.3,16.5,4.2],[1396,-1619.5,14.5,3.2],[1406,-1617.3,15.1,3.4],[1417,-1615.3,13.9,3.4],[1428,-1613,16.6,3.5],[1438,-1610.9,13.8,3.3],[1474,-1602,13.9,3.5],[1483,-1601,14.5,3.7],[1495,-1600,15.2,3.9],[1505,-1599,12.8,3.2]],detail({span:e}){function t(e,t,n,r){e(t,n,.275,.81,.52,.5,r?`#b09779`:`#eae8dd`),e(t-.075,n,.536,.47,.43,.029,r?`#665d51`:`#9a9a94`);for(let i=-2;i<=2;i++)e(t-.075,n+.078*i,.558,.49,.027,.023,r?`#bca990`:`#d6d6ce`);r&&e(t,n-.31,.215,.89,.095,.49,`#945536`)}for(let[n,r]of[[2,1],[1,13]])e(`w27753929`,n,r,(e,r,i)=>{let a=Math.round(e/3.06),o=e/a,s=(r-1.54-.56)/8,c=`#dca582`,l=`#efece5`;if(i(e/2,.27,.066,e,.75,.16,`#713f37`),i(e/2,.95,.043,e,.77,.103,c),i(e/2,3,.05,e,.56,.12,c),n===2){for(let t=0;t<=a;t++){let n=o*.48;i(t===0?n/4:t===a?e-n/4:t*o,2,.05,t===0||t===a?n/2:n,1.47,.115,c)}for(let t=1;t<a;t+=4){let n=e-(t+.5)*o;for(let e=1;e<8;e++){let t=.56+e*s;i(n,t+.56,.883,.9*o,.91,.065,l);for(let e of[-1,1])i(n+e*o*.456,t+.56,.45,.064,.91,.91,l)}}for(let n=3;n<=6;n++)t(i,e-n*o,2.41,!1);let n=e-1.5*o;i(n,1.29,.14,1.78,2.68,.27,`#904e3f`),i(n,1.22,.295,1.49,2.43,.065,`#72262a`),i(n+.54,1.03,.353,.055,.4,.08,`#ccbca0`);for(let t of[e-.48,e-7*o])i(t,1.54,.265,.096,2.96,.097,`#e9b826`);i(e-3.5*o,3,.265,7*o,.105,.105,`#e9b826`)}else{i(14,1.58,.25,5.2,3.28,.57,l),i(14,1.46,1.3,4.68,2.9,2.44,`glass`);for(let e=-3;e<=3;e++)i(14+e*.77,1.46,2.55,.073,2.9,.079,`#242a2e`);for(let e of[.32,2.27,2.88])i(14,e,2.55,4.68,.08,.075,`#292b2a`);for(let e of[-1,1])i(14+e*.38,1.32,2.56,.675,1.87,.06,`#576468`);i(14,3.02,1.47,5.16,.24,2.97,`#4d4642`),i(14,3.145,1.47,5.2,.078,3.02,l)}});e(`w27937525`,2,1,(e,n,r,i)=>{let a=Math.round(e/3.26),o=e/a,s=(n-.56)/5,c=`#f4eee1`,l=`#484942`;r(e/2,.6,.054,e,1.46,.14,`#6e3834`),r(e/2,.56+s*2,.075,e,.72,.19,c);for(let e=0;e<a;e++){let t=o*(e+.5),n=o*.44;for(let e of[-1,1])r(t+e*(n/2+.1),2.21,.105,.206,1.96,.231,c),r(t,2.21+e*.9,.118,n+.41,.16,.26,c);for(let e=-3;e<=3;e++){let i=e*n/7;r(t+i,1.864,.142,.026,.97,.031,l),r(t+i/2,2.603,.142,.026,Math.hypot(i,.51),.031,l,-Math.atan2(i,.51))}for(let e of[1.67,2.35])r(t,e,.15,n,.038,.039,l)}for(let e of[4,9,12])t(r,o*e,2.65,!0);i(e-.81,3.7,.258,1.52,.48,`Берзарина 14`,`#195087`,`#f4f8ff`)}),e(`w27937525`,1,0,(e,t,n)=>{n(e/2,.6,.06,e,1.46,.14,`#6e3834`),n(e/2,6.7,.08,e,.72,.19,`#f4eee1`),n(3.5,1.57,.17,1.64,2.56,.39,`#4a4337`),n(3.5,3,1.17,3.16,.2,2.43,`#676259`);for(let e of[-1.34,1.34])n(3.5+e,1.55,2.16,.086,2.78,.086,`#504643`);for(let e=0;e<3;e++)n(3.5,.063+.15*e,1.5-e*.16,3,.15,3-e*.32,`#9c968a`)});for(let[n,r]of[[3,2],[2,1],[1,0]])e(`w27937524`,n,r,(e,r,i,a)=>{let o=Math.round(e/3.21),s=e/o,c=(r-.56)/5,l=`#3f3b3b`;i(e/2,.23,.07,e,.76,.16,l);for(let t=0;t<=o;t++){if(n===3&&Math.abs(t*s-e/2)<2)continue;let a=Math.max(.17,Math.min(e-.17,t*s));i(a,(r+.56)/2,.067,.32,r-.56,.166,`#c96736`),i(a-.103,(r+.56)/2,.168,.074,r-.56,.041,`#d78043`)}for(let t=1;t<=5;t++){let n=.56+c*t;i(e/2,n-.13,.176,e+.11,.24,.36,l),i(e/2,n-.013,.206,e+.14,.042,.43,`#58504d`)}if(n===2)for(let[e,n]of[[3,1],[8,2],[13,1],[3,4]])t(i,e*s,.56+c*(n+.62),!1);if(n!==3)return;let u=e/2;i(u,r/2,.385,3.62,r-.31,.36,`glass`);for(let e=-2;e<=2;e++)i(u+.886*e,r/2,.592,.073,r-.27,.075,l);for(let e=0;e<10;e++)i(u,.56+c*e/2,.594,3.59,.081,.073,l);i(u,1.36,.62,2.35,2.67,.134,`#1e2325`);for(let e of[-.56,.56])i(u+e,1.43,.702,.966,2.25,.057,`#45515a`),i(u+.23*e,1.25,.76,.048,.53,.078,`#b7b6b1`);function d(e,t,n,r,a){for(let o=-10;o<=10;o++){let s=o/10.5;i(e,t+s*r,n,2*r*Math.sqrt(1-s*s),r/10.45,.065,a)}}i(u,2.84,.89,3.3,.18,1.65,l),a(e-4.15,2.96,.46,3.23,.62,`Академия тела`,`#57372a`,`#f1dfca`),d(e-6.15,2.96,.474,.366,`#f3f1ed`),d(e-6.15,2.96,.539,.24,`#a3c745`),i(e-1.1,1.37,.234,1.71,2.76,.53,l),i(e-1.1,1.34,.53,1.39,2.34,.073,`glass`),i(e-1.6,1.27,.612,.056,.63,.099,`#bbbbb7`),a(e-1.1,2.9,.535,1.86,.46,`AlphaMan`,`#283034`,`#f0f8f8`),d(e-.59,3.79,.544,.428,`#eef9ef`),d(e-.59,3.79,.609,.38,`#17bcb6`)});for(let t of[20,22])e(`w48673236`,t,t-1,(e,t,n)=>{let r=Math.round(e/3.06),i=e/r,a=(t-.817)/5;for(let t=1;t<r;t+=4){let r=e-i*(t+.5),o=`#484443`;for(let e=1;e<5;e++){let t=.817+e*a;n(r,t+.56,.88,i*.9,.86,.06,`#625a53`),n(r,t+1.08,.9,i*.92,.059,.075,o);for(let e=-2;e<=2;e++)n(r+e*i*.22,t+.59,.923,.044,.995,.048,o);for(let e of[-1,1])n(r+e*i*.45,t+.56,.48,.055,.86,.85,`#554f4a`)}}});for(let[t,n,r]of[[`w737356421`,1,0],[`w737356421`,0,4],[`w737356422`,1,0]])e(t,n,r,(e,t,n)=>{n(e/2,t-.21,.32,e+.28,.23,.78,`#f1dfbc`),n(e/2,t-.43,.18,e,.15,.42,`#aa8c6a`)})}},v2=`#f4f1e9`,y2=`#df548d`,b2=`#787e7d`,x2={facades:{w27729412:{style:`facade`,colors:[`#d9cf98`]},w27729413:{style:`facade`,colors:[`#e8d8a5`]},w27729426:{style:`russet`,colors:[`#c4b49b`]},w27729427:{style:`russet`,colors:[`#c7b79d`]},w27811018:{style:`ivory`,colors:[`#deb362`]},w27811017:{style:`ivory`,colors:[`#dfc699`]},w85514249:{style:`ivory`,colors:[`#c38580`]}},trees:[[1239.4,-2737.2,15,4.4],[1248.6,-2736.7,16,4.6],[1254.6,-2722.7,14,4.1],[1283.5,-2695.7,14,3.8],[1293.8,-2686.3,16,4.2],[1303,-2686,13,3.8],[1309.4,-2672.1,15,4.2],[1324.9,-2658,14,4],[1335.3,-2648.6,15,4.3],[1275.5,-2662.6,14,4],[1244.3,-2690.7,15,4.5],[1233.4,-2707.4,15,4.7],[1226.1,-2720,16,4.3],[1213.3,-2726.9,14,4.1],[1263.8,-2675.1,1.6,1.45],[1262.4,-2676.4,1.8,1.6],[1260.9,-2677.9,1.7,1.55],[1259.3,-2679.1,1.5,1.42],[1257.8,-2680.4,1.55,1.5],[1256.4,-2681.8,1.85,1.5],[1254.9,-2683.1,1.7,1.6],[1253.4,-2684.5,1.5,1.48],[1128.1,-2846.3,5.3,2.1],[1133.1,-2839.9,1.7,1.45],[1136,-2837.2,1.85,1.6],[1139,-2834.6,1.53,1.57],[1142,-2831.9,5.4,2],[1145,-2829.3,1.7,1.6],[1148,-2826.6,1.6,1.48],[1151,-2824,1.67,1.5],[1154,-2821.3,5.7,2.3],[1157,-2818.7,1.53,1.51],[1160,-2816,1.62,1.56],[1163,-2813.3,1.71,1.48],[1166,-2810.7,5.45,2.2],[1171.9,-2805.4,1.7,1.6],[1174.9,-2802.7,1.65,1.5],[1193.4,-2793.4,5.84,2.3]],detail({span:e,box:t}){for(let[t,n,r]of[[`w27811018`,2,1],[`w27811018`,1,4],[`w27811017`,4,2],[`w27811017`,2,1]])e(t,n,r,(e,r,i)=>{let a=t===`w27811018`,o=`#f2ead8`,s=`#107b8c`,c=Math.round(e/4.36),l=e/c;i(e/2,2.92,.098,e,7.13,.23,o),i(e/2,.21,.22,e,.76,.37,`#a59a8a`);for(let t=1;t<=12;t++)i(e/2,.35+t*.47,.222,e,.028,.038,`#b4aa9c`);i(e/2,6.39,.26,e,.31,.59,v2);for(let e=0;e<c;e++){let t=(e+.5)*l,n=l*.286;i(t,2.56,.265,n*2,2.87,.08,`glass`);for(let e=0;e<12;e++){let r=Math.PI*e/12,a=Math.PI*(e+1)/12,o=n*(Math.cos(r)-Math.cos(a)),s=n*(Math.sin(a)-Math.sin(r)),c=t-n*Math.cos(r)+o/2,l=n*Math.sin(r)+s/2;i(c,4+l*.5,.265,o+.004,l+.025,.08,`glass`),i(c,4+l,.345,Math.hypot(o,s)+.037,.175,.18,v2,Math.atan2(s,o))}for(let e of[-1,1])i(t+e*n,2.54,.345,.18,2.92,.18,v2);for(let e of[-.5,0,.5])i(t+e*n,2.56,.32,.068,2.86,.056,`#766a5d`);i(t,4,.32,n*2,.082,.068,`#766a5d`),i(t,1.11,.35,2*n+.42,.18,.37,v2)}let u=e*.404,d=.876,f=(r-6.5)/20,p=t=>[e/2+u*Math.sin(t),.29+u*(Math.cos(t)-Math.cos(d))];for(let e=0;e<12;e++){let t=d*(2*e/12-1),n=t+2*d/12,[c,l]=p(t),[u,m]=p(n),h=(t+n)*.5,g=Math.hypot(u-c,m-l),_=(c+u)*.5,v=(l+m)*.5;i(_,(6.5+r)/2,v,g+.014,r-6.5,.12,`glass`,0,h);for(let t=0;t<=20;t++){let n=6.5+f*t;i(_,n,v,g+.047,.274,.33,o,0,h),i(_,n+.196,v,g+.033,.113,.185,a||e%3==1?s:`#924c5c`,0,h)}i(c,(r+6.5)/2,l,.135,r-6.5,.21,a||e%3==1?s:`#974c5d`,0,t)}let[m,h]=p(d);i(m,(r+6.5)/2,h,.135,r-6.5,.21,s,0,d);for(let t of[-1,1])i(e/2+t*(m-e/2),(r+6.5)/2,.12,.18,r-6.5,.39,s);if(!a&&n===2){for(let[t,n,a,s]of[[21.2,17.8,0,1.65],[13.2,12.3,1.65,1.75],[6.4,6.4,3.4,2.3]])i(e/2,r+a+s/2,-12.6,t,s,n,`#e1c9a2`),i(e/2,r+a+s,-12.6,t+.52,.19,n+.52,o);for(let t of[-1,1])i(e/2+t*3.2,r+4.5,-12.6,.12,1.68,5.48,`glass`),i(e/2,r+4.5,-12.6+3.2*t,5.48,1.68,.12,`glass`)}});for(let[t,n]of[[8,7],[7,6],[6,5]])e(`w85514249`,t,n,(e,t,n)=>{n(e*.5,t-.47,.12,e,.92,.33,`#d18e87`),n(e*.5,t,.21,e,.19,.5,v2),n(e*.5,t+.94,.15,e,.15,.35,v2);let r=Math.round(e/.39);for(let i=0;i<r;i++){let a=e*(i+.5)/r;n(a,t+.46,.15,.104,.84,.144,v2),n(a,t+.32,.15,.179,.32,.186,v2)}});{let e=73.358,n=65.091,r=-Math.atan2(n,e),i=Math.hypot(e,n)/42,a=`#212120`,o=`#d6ad53`;for(let s=0;s<=42;s++){let c=1123.695+e*s/42,l=-2845.921+n*s/42;if(t(c,l,.96,.113,1.98,.113,r,a),t(c,l,1.97,.158,.105,.158,r,o),t(c,l,2.08,.072,.185,.072,r,o),s!==42){for(let o of[.19,1.63])t(c+e/42*.5,l+n/42*.5,o,i,.068,.077,r,a);for(let i=1;i<8;i++){let s=c+e/42*i/8,u=l+n/42*i/8;t(s,u,.91,.03,1.7,.03,r,a),t(s,u,1.8,.067,.148,.067,r,o)}}}}for(let[t,n]of[[5,4],[4,3],[3,2]])e(`w27729412`,t,n,(e,t,n)=>{let r=`#853e2e`,i=Math.max(1,Math.round(e/3.13)),a=e/i,o=1.37,s=(t-o)/6,c=o+s*.236,l=o+s*.84;n(e/2,(c-1.43)/2,.026,e,c+1.43,.07,r),n(e/2,(l+o+s)/2,.026,e,o+s-l,.07,r);for(let e=0;e<=i;e++){let t=e===0||e===i;n(e*a+(e===0?.103:e===i?-.103:0)*a,(l+c)*.5,.026,a*(t?.206:.412),l-c,.07,r)}n(e/2,o+s,.085,e,.14,.22,`#b87e5b`)});e(`w27729412`,3,2,(e,t,n)=>{let r=e*.5,i=1.37+2*(t-1.37)/6;n(r,i,.62,3.58,.16,1.28,`#b3aa98`),n(r,i+.52,1.16,3.44,.93,.15,v2),n(r,i+1.68,1.16,3.44,1.39,.1,`glass`);for(let e of[1,2.34])n(r,i+e,1.23,3.49,.085,.11,v2);for(let e=-2;e<=2;e++)n(r+e*.845,i+1.68,1.23,.071,1.42,.11,v2);for(let e of[-1,1])n(r+e*1.68,i+.52,.57,.1,.93,1.15,v2),n(r+e*1.68,i+1.68,.57,.1,1.36,1.15,`glass`);n(r,i+2.41,.61,3.58,.11,1.46,v2)});for(let[t,n]of[[4,2],[2,17]])e(`w27729413`,t,n,(e,t,n)=>{n(e/2,-.25,.014,e,2.1,.094,`#36353a`),n(e/2,.79,.055,e,.08,.18,`#56545a`)});e(`w27729413`,2,1,(e,t,n,r)=>{n(4.2,1.8,.13,2.45,2.33,.24,`glass`);for(let e of[-1.18,0,1.18])n(4.2+e,1.8,.29,.088,2.33,.12,v2);n(4.2,2.98,.3,2.45,.09,.1,v2),n(4.2,3.15,1.28,4.5,.21,2.66,y2),n(4.2,3.11,2.58,4.55,.39,.14,y2),r(4.2,3.17,2.69,3.58,.36,`Подружка`,y2,v2),r(8,3.16,.19,3.6,.57,`косметика`,`#e8d8a5`,v2),n(19.6,3.03,.99,4.15,.41,2.09,`#36353a`),r(19.6,3.03,2.06,3.06,.38,`Суши стор`,`#36353a`,v2);for(let e=0;e<4;e++)n(4.2,.57-e*.145,.86+e*.31,3.72,.16,1.74,`#998d81`);for(let e of[-1,1]){let t=4.2+e*1.78;for(let e=0;e<4;e++)n(t,1.1-e*.145,1.68+e*.31,.05,.94,.05,b2);for(let e=0;e<12;e++)n(t,1.57-e*.048,1.68+e*.103,.061,.087,.13,b2);n(t,1.57,.88,.06,.07,1.62,b2);for(let[e,r]of[[1.68,1.8],[2.62,1.37]])for(let i=-2;i<=2;i++){let a=.43*Math.sqrt(1-(i/2.49)**2);n(t,r+i*.085,e,a,.088,a,y2)}}});for(let[t,n,r]of[[`w27729426`,5,4],[`w27729427`,1,0],[`w27729427`,2,1]])e(t,n,r,(e,r,i)=>{let a=t===`w27729426`,o=n===2,s=a?`#54352d`:`#652f32`,c=Math.round(e/3.26),l=e/c,u=(r-.56)/5,d=(e,t,n,r,a,o,s,c=!1)=>{for(let l=0;l<s;l++){let u=Math.PI*l/s,d=Math.PI*(l+1)/s,f=n*(Math.cos(u)-Math.cos(d)),p=r*(Math.sin(d)-Math.sin(u)),m=e-n*Math.cos(u)+f*.5,h=r*Math.sin(u)+p*.5;c?i(m,t+h/2,a/2,f+.003,h+.1,a,o):i(m,t+h,a/2,Math.hypot(f,p)+.035,.146,a,o,Math.atan2(p,f))}};i(e/2,-.04,.032,e,1.43,.091,s),i(e/2,1.34,.043,e,.18,.17,v2),i(e/2,.56+u*3,.07,e,.19,.23,v2),i(e/2,r-.17,.15,e,.31,.41,v2);let f=Math.round(e/.46);for(let t=0;t<f;t++)i((t+.5)*e/f,r-.424,.097,.205,.26,.29,v2);for(let t of[-1,1])for(let n=0;n<24;n++){let r=n%2?.46:.71;i(t===1?e-r/2:r/2,.93+n*.609,.055,r,.56,.157,v2)}for(let e=0;e<c;e++){let t=(e+.5)*l,n=l*.244;if(!a&&!o&&e===0){i(t,1.22,.105,n*2,2.62,.21,`#3f3834`),d(t,2.51,n+.31,.57,1.71,`#80392c`,17);for(let e of[-1,1])i(t+e*n,1.35,.18,.098,2.49,.21,v2)}else{d(t,2.58,n,.74,.169,v2,10);for(let e of[-1,1])i(t+e*n,1.97,.069,.156,1.29,.149,v2);if(!a){for(let e of[-.5,0,.5])i(t+e*n,2.16,.048,.026,1.55,.045,`#524947`);i(t,2.15,.04,n*1.77,.034,.044,`#524947`)}if(a&&(e===2||e===5||e===c-3||e===c-6))for(let e of[1,2,3,4]){let n=.64+u*e;i(t,n,.42,2.28,.135,.92,`#877d72`),i(t,n+.99,.86,2.22,.063,.078,`#292628`);for(let e=-5;e<=5;e++)i(t+.216*e,n+.54,.86,.035,.9,.044,`#292628`);for(let e of[-1,1])i(t+e*1.08,n+.99,.43,.059,.063,.87,`#292628`)}}}if(a){d(e/2,r,3.69,2.14,.82,`#c4b49b`,43,!0),d(e/2,r,3.73,2.18,.93,v2,29);for(let t of[-1,1]){let n=e/2+3.66*t;i(n,r+.38,.24,.39,.79,.52,v2),i(n,r+1.16,.24,.095,1.16,.095,`#615850`)}}});for(let[e,n,r,i]of[[1272.18,-2724.035,4.862,3.706],[1279.64,-2715.297,4.467,4.062]]){let a=-Math.atan2(i,r),o=Math.hypot(r,i),s=Math.round(o/.152);for(let o=0;o<=s;o++){let c=o===0||o===s||o===Math.round(s*.5),l=c?.105:.025;t(e+r*o/s,n+i*o/s,1.02,l,c?2.16:1.85,l,a,b2)}for(let s of[.16,1.55,1.92])t(e+r/2,n+i/2,s,o,.061,.058,a,b2)}for(let[e,n]of[[1273.4,-2721.8],[1275,-2720.6]])t(e,n,.17,1.5,.34,.55,-.65,`#b03223`),t(e,n,.5,1.48,.42,.33,-.65,`#d43d28`)}},S2=`w27811019`,C2=[g2,_2,x2,h2,wy,a2,l2],w2=Object.fromEntries(C2.flatMap(e=>Object.entries(e.facades??{}))),T2=C2.flatMap(e=>(e.trees||[]).map(([e,t,n,r])=>({id:`survey-`+e+`_`+t,p:[e,t],height:n,crown:r,radius:Math.min(.23,.015*n),estimated:!0})));function E2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=e4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=e4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function e4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new wa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function t4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var n4=(e,t)=>{let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new bl(n);return r.anisotropy=8,r.colorSpace=ut,{ctx:n.getContext(`2d`),mat:new yf({map:r,emissiveMap:r,emissive:0xffffff,roughness:.55})}};function r4(e,t,n,r,i){let a=new Map,o=new Map(t.map(e=>[e.id,e])),s=(e,t)=>{let n=Math.floor(e/128)+`:`+Math.floor(t/128);return a.has(n)||a.set(n,{group:new ci,blocks:[],panes:[],labels:[],uv:[],center:new K,r:0}),a.get(n)},c=new yf({roughness:.7}),l=new yf({color:5465714,metalness:.57,roughness:.1,envMapIntensity:1.45}),u={value:0};l.onBeforeCompile=e=>{e.uniforms.dusk=u,e.vertexShader=`varying vec3 opening; varying vec2 faceSize;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   opening=position;
   faceSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));`),e.fragmentShader=`varying vec3 opening; varying vec2 faceSize; uniform float dusk;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
   if (opening.z>.49 && faceSize.y>1.34 && faceSize.y<3.33 && faceSize.x>1.08) {
    vec3 eye=normalize(vViewPosition);
    float slide=dot(eye,normalize(dFdx(vViewPosition)));
    vec2 q=opening.xy*faceSize+vec2(slide,eye.y)*.78;
    float lamp=(1.-smoothstep(.11,.22,abs(fract(q.x*.78)-.5)))*(1.-smoothstep(.024,.065,abs(q.y-.74)));
    float shelf=smoothstep(.07,.11,abs(fract(q.y*2.7)-.5))*smoothstep(.03,.14,abs(fract(q.x*3.3)-.5));
    float goods=(1.-smoothstep(-.22,.06,q.y))*shelf*(.48+.45*cos(floor(q.x*3.3)*12.+floor(q.y*2.7)));
    vec3 warm=vec3(1.,.62,.29);
    outgoingLight=outgoingLight*.58+warm*(.014+.13*dusk+(.13+.4*dusk)*goods+lamp*(.78+2.3*dusk));
   }
   #include <opaque_fragment>`)};let d=r?16:4,f=Math.ceil(Math.max(1,r?i.retail.length:96)/d),p=r?256:512,m=r?52:106,{ctx:h,mat:g}=n4(d*p,f*m),_=new si,v=new K,y=0;function b(e,t,n,r,i,a,o,c,l=0){_.position.set(e,n,t),_.rotation.set(0,o,l,`YXZ`),_.scale.set(r,i,a),_.updateMatrix();let u=s(e,t);c===`glass`?u.panes.push(_.matrix.clone()):u.blocks.push([_.matrix.clone(),new J(c)])}function x(e,t,n,r,i,a,o,c,l){let u=y%d,g=Math.floor(y++/d);if(g>=f)throw Error(`Sign atlas overflow`);let _=u*p,v=g*m;h.fillStyle=c,h.fillRect(_,v,p,m),h.fillStyle=l,h.font=`bold `+Math.floor(m*.62)+`px Arial`,h.textAlign=`center`,h.textBaseline=`middle`;let b=Math.min(p-18,h.measureText(o).width*(p/r)/(m/i));h.save(),h.translate(_+p/2,v+m*.525),h.scale(b/Math.max(1,h.measureText(o).width),1),h.fillText(o,0,0),h.restore();let x=s(e,t);for(let[o,s]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let c=(o-.5)*r;x.labels.push(e+c*Math.cos(a),n+(s-.5)*i,t-c*Math.sin(a)),x.uv.push((_+3+o*(p-6))/(d*p),1-(v+3+(1-s)*(m-6))/(f*m))}}let S={box:(e,t,r,...i)=>b(e,t,n(e,t)+r,...i),sign:(e,t,r,...i)=>x(e,t,n(e,t)+r,...i),span(e,t,r,i){let a=o.get(e);if(!a?.ring[t]||!a.ring[r])return;let[s,c]=a.ring[t],l=a.ring[r][0]-s,u=a.ring[r][1]-c,d=Math.hypot(l,u);if(d<.05)return;let f=-Math.atan2(u,l),p=n(a.origin[0],a.origin[1]),m=(e,t,n)=>[s+(l*e-u*n)/d,c+(u*e+l*n)/d,p+t];i(d,a.height,(e,t,n,r,i,a,o,s,c=0)=>b(...m(e,t,n),r,i,a,f+c,o,s),(e,t,n,r,i,a,o,s)=>x(...m(e,t,n),r,i,f,a,o,s))}};if(r){let e=new Set([S2,...Object.keys(w2),...i.survey.views.flatMap(e=>Object.keys(e.houses))]),t=[];for(let r of i.retail){let i=o.get(r.building);if(!i||e.has(i.parent)||e.has(i.id)||i.base>0)continue;let{u:a,width:s,edge:c}=r;S.span(r.building,c,(c+i.ring.length-1)%i.ring.length,(e,o,l,u)=>{let[d,f]=i.ring[c],p=i.ring[(c+i.ring.length-1)%i.ring.length],m=n(d+(p[0]-d)*a/e,f+(p[1]-f)*a/e)-n(i.origin[0],i.origin[1]),h=Math.min(3.22,o-m-.12);if(h<2.44||s<1.8||a-s/2<0||a+s/2>e)return;t.push(r);let g=i4(r.name,r.type),_=Math.min(.69,h*.22);l(a,m+(h-.2)*.5,.13,s,h+.2,.27,`#41403d`),l(a,m+(h-_)/2,.294,s-.17,h-_-.24,.085,`glass`);let v=Math.max(2,Math.round(s/1.38));for(let e=1;e<v;e++)l(a-s/2+s*e/v,m+(h-_)/2,.35,.062,h-_,.07,`#9a9893`);l(a-s/2+s/v-.15,m+1,.39,.034,.61,.042,`#d9dedf`),l(a,m+h-_/2,.28,s,_,.32,g),u(a,m+h-_/2,.448,s,_,r.name,g,`#ffffff`)})}i.retail=t}else for(let e of C2)e.detail?.(S);let C=new wl;for(let t of a.values()){let n=e=>{e.castShadow=e.receiveShadow=!0,t.group.add(e)};if(t.blocks.length){let e=new vc(C,c,t.blocks.length);t.blocks.forEach(([t,n],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,n)}),n(e)}if(t.panes.length){let e=new vc(C,l,t.panes.length);t.panes.forEach((t,n)=>e.setMatrixAt(n,t)),n(e)}if(t.labels.length){let e=new mo;e.setAttribute(`position`,new Y(t.labels,3)),e.setAttribute(`uv`,new Y(t.uv,2)),e.computeVertexNormals();let n=new X(e,g);n.receiveShadow=!0,t.group.add(n)}t.group.name=r?`Витрины · OSM`:`Уличные детали`;let i=new aa().setFromObject(t.group);i.getCenter(t.center),t.r=i.getSize(v).length()/2,e.add(t.group),t.blocks=[],t.panes=[],t.labels=[],t.uv=[]}return e.userData[r?`osmSigns`:`streetSigns`]=y,(e,t,n,i=!0)=>{g.emissiveIntensity=n?1.16:.22,u.value=Number(n),l.emissive.setHex(n?3221282:0);for(let n of a.values())n.group.visible=i&&(n.center.x-e)**2+(n.center.z-t)**2<(n.r+(r?215:320))**2}}function i4(e,t){return/дикси/i.test(e)?`#dc6716`:/пятёрочка|пятерочка|магнит|мтс|вкусно и точка/i.test(e)?`#ad2922`:/аптек|вкусвилл|перекр[её]сток|сбер|ригла/i.test(e)||t===`pharmacy`?`#116c49`:/ozon|озон|почта россии/i.test(e)?`#164adb`:/wildberries|вайлдберриз/i.test(e)?`#a32a88`:{cafe:`#493932`,hairdresser:`#684656`,beauty:`#824f55`,bakery:`#86502e`,convenience:`#246257`}[t]||`#303642`}var a4=location.hostname===`127.0.0.1`&&location.pathname===`/`&&location.protocol===`http:`,o4=a4?``:`vsem-drive-moscow:`+new URL(`.`,location.href).pathname+`:`,s4=new Map;function c4(e){try{return localStorage.getItem(o4+e)}catch{return s4.get(e)??null}}function l4(e,t){try{return localStorage.setItem(o4+e,t),!0}catch{return s4.set(e,t),!1}}async function u4(){try{return a4?await(await fetch(`./edits`)).json():JSON.parse(c4(`edits`)||`{}`)}catch{return{}}}async function d4(e){let t=JSON.stringify(e);if(!a4){if(!l4(`edits`,t))throw Error(`storage`)}else if(!(await fetch(`./edits`,{method:`POST`,headers:{"Content-Type":`application/json`},body:t})).ok)throw Error(`local edit`)}var f4=new WeakMap;function p4(e){let t=new Map;for(let n of e)n.deckEstimate!=null&&(t.set(n.nodes[0],n.deckEstimate),t.set(n.nodes[n.nodes.length-1],n.deckEstimate));for(let n of e)n.deckEstimate==null&&n.nodes.some(e=>t.has(e))&&f4.set(n,n.nodes.map(e=>t.get(e)))}function m4(e,t,n,r,i,a,o=0,s=a(r,i)){if(e.deckEstimate!=null)return e.deckEstimate+o;let c=e.offset[t-1]+n*(e.offset[t]-e.offset[t-1]),l=f4.get(e);if(!l||l[t-1]==null&&l[t]==null)return s+o+c;let u=e.pts[t-1],d=e.pts[t],f=l[t-1]!=null&&(l[t]==null||n<=.5)?t-1:t,p=f===t?n:1-n,m=(1-p)*Math.hypot(d[0]-u[0],d[1]-u[1]);if(m>=12)return s+o+c;let h=e.pts[f],g=l[f]-e.offset[f]-a(h[0],h[1]),_=a(u[0]+n*(d[0]-u[0]),u[1]+n*(d[1]-u[1])),v=1-m/12;return(l[t-1]==null||l[t]==null)&&(v=Math.min(v,p*1.8)),s+o+c+(_-s+g)*v*v*(3-2*v)}var h4=`w48673226`,g4=[...T2,{id:`aviation-1`,p:[-1036.6,-4004.2],height:6.1,radius:.12,crown:2.64,estimated:!0},{id:`aviation-2`,p:[-1031.3,-4004.4],height:6.6,radius:.12,crown:2.9,estimated:!0},{id:`aviation-3`,p:[-1025.7,-4004.8],height:6.3,radius:.11,crown:2.5,estimated:!0},{id:`berzarina-west`,p:[593.1,-1716.5],height:7.5,radius:.12,crown:3.01,estimated:!0},{id:`berzarina-east`,p:[596.7,-1716.9],height:6.1,radius:.11,crown:2.4,estimated:!0}],_4=(e,t,n)=>Math.max(t,Math.min(n,e)),v4=(e,t,n)=>e+(t-e)*n,y4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),b4=(e,t=0,n=0)=>[e.x+Math.sin(e.a)*t+Math.cos(e.a)*n,e.z-Math.cos(e.a)*t+Math.sin(e.a)*n],x4=(e,t)=>Math.atan2(t[0]-e[0],e[1]-t[1]),S4=e=>Math.atan2(Math.sin(e),Math.cos(e));function C4(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1];return _4(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1),0,1)}function w4(e,t,n,r){let i=C4(e,t,n,r);return Math.hypot(e-v4(n[0],r[0],i),t-v4(n[1],r[1],i))}function T4(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o[1]>t!=s[1]>t&&e<(s[0]-o[0])*(t-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r}var E4=(e,t,n)=>T4(t,n,e.ring||e.pts)&&!e.holes?.some(e=>T4(t,n,e)),e3=[],t3=class{db=new Map;add(e,t,n=3){let r=e.map(e=>e[0]),i=e.map(e=>e[1]);for(let e=Math.floor((Math.min(...r)-n)/24);e<=Math.floor((Math.max(...r)+n)/24);e++)for(let r=Math.floor((Math.min(...i)-n)/24);r<=Math.floor((Math.max(...i)+n)/24);r++){let n=e*1e3+r;this.db.has(n)||this.db.set(n,[]),this.db.get(n).push(t)}}get(e,t){return this.db.get(Math.floor(e/24)*1e3+Math.floor(t/24))||e3}},n3=e=>[`gate`,`lift_gate`,`swing_gate`,`chain`].includes(e.kind),r3=new Set([`w1173763912`,`w1174404717`,`w1173763925`,`w1173763923`,`w1174404706`]),i3=(e,t)=>e.drive&&!e.restrictedZone&&![`no`,`military`,`emergency`,`permit`].includes(e.access)&&(e.access!==`private`||!t&&r3.has(e.id))&&!(t&&[`customers`,`delivery`,`agricultural`].includes(e.access)),a3=class{ground;data;walls=new t3;lines=new t3;parking=new t3;land=new t3;strict=!1;parked=!0;constructor(e,t){this.data=e,this.ground=t,p4(e.roads);for(let t of e.roads)for(let e=1;e<t.pts.length;e++){let n=t.pts[e-1],r=t.pts[e];this.lines.add([n,r],{a:n,b:r,r:t,i:e,angle:x4(n,r)},t.width*.5+8)}for(let n of e.buildings){if(n.id===`w48673226`)continue;let e=t(...n.origin||n.ring[0]);this.walls.add(n.ring,{id:n.id,b:n,y:e,y0:n.base>0?e+n.base:-1e3,y1:e+(n.id===`w27811019`?22.2:n.height)})}for(let t of e.barriers){let e=t.pts,n=t.radius||.1;if(n3(t)&&e.length===1){let[r,i]=e[0],a=(t.dz||0)*t.width*.5,o=-(t.dx??1)*t.width*.5;e=[[r-a,i-o],[r+a,i+o]];for(let r of e)this.walls.add([r],{id:t.id,a:r,c:r,rad:n,layer:t.layer})}for(let r=e.length===1?0:1;r<e.length;r++){let i=e[Math.max(0,r-1)],a=e[r];this.walls.add([i,a],{id:t.id,a:i,c:a,rad:n,layer:t.layer,gate:n3(t)?t:null})}}for(let t of e.parking)this.parking.add(t.pts,t);for(let t of e.t.grass)this.land.add(t.ring,t);for(let t of e.t.pitches)this.land.add(t.ring,t);for(let t of e.t.water)this.land.add(t.ring,{...t,water:!0});for(let t of e.parked||[]){let e={x:t.p[0],z:t.p[1],y:0,a:t.a},n=b4(e,-1.36),r=b4(e,1.36);this.walls.add([n,r],{a:n,c:r,rad:.91,id:t.id,layer:0,parked:!0})}for(let t of[...e.trees||[],...g4]){let e=t.p;this.walls.add([e],{a:e,c:e,rad:t.radius||.16,id:t.id,layer:0})}}hit(e,t,n,r=.26,i=!1,a=i?1.78:1.5){let o=this.ground(e,t);for(let s of this.walls.get(e,t))if(s.b){if(n+a<s.y0||n>s.y1||n<o-3)continue;let i=s.b;if(E4(i,e,t))return s.id;for(let n of[i.ring,...i.holes||[]])for(let i=0,a=n.length-1;i<n.length;a=i++)if(w4(e,t,n[i],n[a])<r)return s.id}else{if(s.parked&&!this.parked||Math.abs(o+(s.layer||0)*6-n)>3||s.gate&&(!this.strict&&s.gate.virtual||i&&!s.gate.restricted&&s.gate.foot!==`no`))continue;if(w4(e,t,s.a,s.c)<s.rad+r)return s.id}return``}sample(e,t,n,r=!1){let i=this.ground(e,t),a=1/0,o=null,s=i,c=1/0;for(let l of this.lines.get(e,t)){let{a:u,b:d,r:f,i:p}=l;if(!f.drive&&!r)continue;let m=C4(e,t,u,d),h=Math.hypot(e-v4(u[0],d[0],m),t-v4(u[1],d[1],m)),g=h-f.width*.5,_=m4(f,p,m,e,t,this.ground,.06,i),v=n===void 0?0:Math.abs(_-n),y=Math.max(g,0)*3+h/(f.width+.1)+v*1.8+(i3(f,this.strict)||r?0:2);y<a&&(a=y,o=l,s=_,c=g)}return c>(r?.6:.25)?this.parking.get(e,t).some(n=>n.access!==`no`&&n.access!==`private`&&E4(n,e,t))?{y:i+.04,seg:null,off:!1,parking:!0}:{y:i,seg:null,off:!r||this.land.get(e,t).some(n=>n.water&&E4(n,e,t))}:{y:s,seg:o,off:!r&&!i3(o.r,this.strict)}}check(e){for(let t of[-1.46,-.5,.5,1.46]){let[n,r]=b4(e,t),i=this.hit(n,r,e.y,.89);if(i)return i}return``}spawn(e,t=``,n,r=180,i=!1){let a=[];for(let o of this.data.roads)if(!(!i3(o,this.strict)||t&&o.id!==t||o.tunnel||i&&o.kind===`service`))for(let t=1;t<o.pts.length;t++){let i=o.pts[t-1],s=o.pts[t],c=y4(i,s);if(c<.1||w4(...e,i,s)>r)continue;let l=C4(...e,i,s);l=c>6?_4(l,3/c,1-3/c):.5;let u=x4(i,s);(o.oneway===-1||!o.oneway&&n!==void 0&&Math.abs(S4(u-n))>Math.PI/2)&&(u+=Math.PI);let d=v4(i[0],s[0],l),f=v4(i[1],s[1],l),p=!o.oneway&&o.width>=5.5?o.width*.5-o.width/(2*(o.lanes||2)):0;d+=p*Math.cos(u),f+=p*Math.sin(u),a.push({p:{x:d,z:f,a:u,y:m4(o,t,l,d,f,this.ground,.06)},score:Math.hypot(d-e[0],f-e[1])})}for(let{p:e}of a.sort((e,t)=>e.score-t.score))if(!this.check(e)&&[-1.35,0,1.35].every(t=>!this.sample(...b4(e,t),e.y).off)&&!this.data.barriers.some(t=>n3(t)&&t.restricted&&y4(t.pts[0],[e.x,e.z])<4))return e;return null}},o3={length:4.41,width:1.764,wheelbase:2.635,track:1.51,eye:1.18,turn:5.2},s3=1/90,c3=o3.wheelbase,l3=Math.atan(c3/(Math.sqrt(o3.turn**2-c3**2)-.755)),u3=class{w;p;prev;safe;v=0;steer=0;pitch=0;roll=0;vertical=0;travel=0;block=``;cooldown=0;gear=1;shift=0;last;turnNode=``;from=``;maxDelta=0;grass=0;lift=0;contacts=[];constructor(e,t){this.w=e,this.p={...t},this.prev={...t},this.safe={...t}}pose(e){let t=this.p,n=this.prev;return{x:v4(n.x,t.x,e),z:v4(n.z,t.z,e),y:v4(n.y,t.y,e),a:v4(n.a,t.a,e)}}stop(e){this.v=0,this.block=e,this.cooldown=.55}tick(e,t,n,r=s3){let i=this.p;this.prev={...i},this.cooldown-=r,this.cooldown<0&&(this.block=``);let a=Math.abs(this.v),o=l3/(1+.008*a*a),s=t===0?1.7:1.32;if(this.steer+=_4(o*t-this.steer,-s*r,s*r),n||e*this.v<0)this.v=Math.sign(this.v)*Math.max(0,a-(n?9.6:6.3)*r),this.shift=0;else if(e&&Math.sign(e)!==this.gear)this.shift+=r,this.shift>.22&&(this.gear=Math.sign(e),this.shift=0);else{this.shift=0;let t=(this.gear<0?1.65:2.65)*Math.abs(e);this.v=this.gear*_4(a+r*(t-(e?.12:.74)-a*a*.008),0,this.gear<0?4:18)}if(!this.v)return;let c=this.v*r,l=c*Math.tan(this.steer)/c3,u={...i,a:i.a+l},[d,f]=b4(i,-c3/2);u.x=d+Math.sin(i.a+l*.5)*c+Math.sin(u.a)*c3*.5,u.z=f-Math.cos(i.a+l*.5)*c-Math.cos(u.a)*c3*.5;let p=this.w.sample(u.x,u.z,i.y);if(p.off)return this.stop(`За пределами проезда`);let m=p.seg;if(m&&this.w.strict){if(m.r.oneway&&Math.cos(u.a-m.angle)*m.r.oneway*this.gear<-.55)return this.stop(`Одностороннее движение`);if(this.last&&this.last.r.baseId!==m.r.baseId){let e=this.last.r,t=e.nodes.find(e=>m.r.nodes.includes(e));if(t&&this.w.data.restrictions.some(n=>n.from===e.baseId&&n.via===t&&(n.rule.startsWith(`only_`)?n.to!==m.r.baseId:n.to===m.r.baseId)))return this.stop(`Запрет поворота`)}}let h=[],g=0,_=!1;for(let e of[c3*.5,-c3*.5])for(let t of[-.755,.755]){let[n,r]=b4(u,e,t),a=this.w.sample(n,r,i.y);if(a.off)return this.stop(`Край проезда`);g=Math.max(g,Math.abs(a.y-i.y)),Math.abs(a.y-this.w.ground(n,r))<.3&&this.w.land.get(n,r).length&&a.parking!==!0&&(!a.seg||!a.seg.r.drive)&&(_=!0),h.push(a.y)}if(g>1.12)return this.stop(`Разрыв по высоте`);let v=this.w.check(u);if(v)return this.stop(`Препятствие `+v);let[y,b,x,S]=h,C=(y+b+x+S)*.25;this.vertical+=((C-i.y)*265-28*this.vertical)*r,u.y=i.y+this.vertical*r,this.maxDelta=Math.max(this.maxDelta,Math.abs(u.y-i.y)),this.pitch=v4(this.pitch,Math.atan((y+b-x-S)/(2*c3)),.105),this.roll=v4(this.roll,Math.atan((b+S-y-x)/3.02)-_4(l*this.v*.34,-.055,.055),.11),this.contacts=h,_&&this.grass++,this.p=u,this.last=m,this.travel+=Math.abs(c),this.travel>6&&m&&!m.r.tunnel&&Math.abs(this.steer)<.22&&(this.safe={...u},this.travel=0)}},d3=new K;function f3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;d3.copy(t),d3[r]=0,d3.normalize();let l=.5*o/(o+s),u=1-d3.angleTo(e)/c;return Math.sign(d3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var p3=class e extends wl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=f3(m,c,`z`,`y`,i,n),f[a+1]=1-f3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-f3(m,c,`z`,`y`,i,n),f[a+1]=1-f3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-f3(m,c,`x`,`z`,i,e),f[a+1]=f3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-f3(m,c,`x`,`z`,i,e),f[a+1]=1-f3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-f3(m,c,`x`,`y`,i,e),f[a+1]=1-f3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=f3(m,c,`x`,`y`,i,e),f[a+1]=1-f3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},m3=1521743,h3=659995,g3=1250843,_3=0xabb3b7,v3=9900829,y3=0xff2537,b3=Math.PI,x3=e=>Array.from({length:e+1},(t,n)=>n/e);function S3(e){let t=new mo,n=e[0].length,r=[];for(let t=1;t<e.length;t++)for(let e=1;e<n;e++){let i=(t-1)*n+e-1;r.push(i,i+1,i+n,i+n,i+1,i+n+1)}return t.setAttribute(`position`,new Y(e.flat(2),3)),t.setIndex(r),t.computeVertexNormals(),t}function C3(e,t=!1){let n=new Map;function r(t){let r=n.get(t);if(r)return r;let i=t===m3||t===_3||t===h3||t===v3;return r=new xf({color:t,shininess:i?83:18,specular:i?8686741:921620,side:2,envMap:i?e:null,combine:1,reflectivity:t===h3?.19:t===_3?.43:.074,emissive:t===y3?0x9a0904:t===0xebfcff?9212055:0}),e&&i&&(r.onBeforeCompile=e=>{let t=Sh.envmap_fragment.replaceAll(`specularStrength * reflectivity`,`specularStrength * (reflectivity + (1.0 - reflectivity) * 0.73 * pow(1. - max(0.,dot(normal,normalize(vViewPosition))), 3.))`);e.fragmentShader=e.fragmentShader.replace(`#include <envmap_fragment>`,t)}),n.set(t,r),r}function i(e,t,n,i=0,a=0,o=0){let s=new X(n,typeof t==`number`?r(t):t);return s.position.set(i,a,o),s.castShadow=!0,s.receiveShadow=!0,e.add(s),s}return{mesh:i,box:(e,n,r,a,o,s,c,l,u=.008)=>i(e,n,t||!u?new wl(s,c,l):new p3(s,c,l,2,u),r,a,o),tube:(e,n,r,a)=>i(e,n,new lf(new uu(r.map(e=>new K(...e))),t?4:Math.max(10,r.length*2),a,t?4:7,!1)),style:r}}var w3=[[-2.205,.57,.662],[-2.19,.64,.723],[-2.14,.743,.778],[-2.035,.809,.803],[-1.82,.854,.827],[-1.56,.872,.842],[-1.28,.881,.86],[-1.05,.88,.878],[-.94,.87,.884],[-.58,.863,.893],[-.14,.859,.91],[.43,.859,.939],[.95,.864,.972],[1.2,.874,.991],[1.47,.879,1.008],[1.69,.876,1.009],[1.91,.855,1.01],[2.08,.82,1.006],[2.156,.755,.994],[2.191,.662,.953],[2.205,.525,.88]];function T3(e){let t=1;for(;t+1<w3.length&&w3[t][0]<e;)t++;let n=w3[t-1],r=w3[t],i=_4((e-n[0])/(r[0]-n[0]),0,1);return[v4(n[1],r[1],i),v4(n[2],r[2],i)]}function E3(e=null,t=!1){let n=new ci,r=new ci,i=[],{mesh:a,box:o,tube:s,style:c}=C3(e,t),l=w3.map(e=>e[0]);for(let e of[-1.3175,1.3175])for(let n of x3(t?9:22))l.push(e+.36*Math.cos(n*b3));let u=l.sort((e,t)=>e-t),d=e=>{let t=Math.abs(Math.abs(e)-1.3175);return t>.361?.187:.336+Math.sqrt(Math.max(0,.36**2-t*t))};for(let e of[-1,1]){let r=[];for(let t of u){let[n,i]=T3(t),a=d(t),o=Math.abs(Math.abs(t)-1.3175)<.4?.012:0,s=e=>Math.min(i-.126,v4(a,i,e));r.push([[e*(n-.061),a,t],[e*(n-.014+o),a,t],[e*(n-.004+o),a+.044,t],[e*(n-.012),s(.32),t],[e*(n-.004),s(.77),t],[e*n,i-.091,t],[e*(n-.002),i-.058,t],[e*(n-.026),i-.015,t],[e*(n-.06),i,t]])}if(a(n,m3,S3(r)),!t){s(n,g3,u.filter(e=>Math.abs(e)<1).map(t=>[e*(T3(t)[0]-.009),.223,t]),.017),s(n,1054237,u.filter(e=>e>=-.94&&e<=1.2).map(t=>[e*(T3(t)[0]-.053),T3(t)[1],t]),.008);for(let t of[-.945,.113,1.115]){let[r,i]=T3(t),a=t>1?.922:t+.026;s(n,791579,[[e*(r-.042),i-.001,t],[e*r,i-.065,t],[e*(r-.002),i-.26,t],[e*(r-.009),.465,a],[e*(r-.004),.242,a]],.0033)}for(let t of[-.04,.904]){let[r,i]=T3(t);o(n,g3,e*(r-.001),i-.144,t,.016,.047,.154,.018),o(n,_3,e*(r+.011),i-.134,t,.026,.025,.17)}}o(n,g3,e*.872,.972,-.753,.18,.056,.085).rotation.y=e*.23,o(n,m3,e*.949,1.01,-.757,.205,.114,.14,.047),o(n,g3,e*.951,1.008,-.702,.207,.103,.063,.022),o(n,h3,e*.951,1.01,-.676,.179,.086,.032,.013),t||o(n,0xced8d6,e*.973,1.007,-.819,.13,.012,.014);for(let r of[-1.3175,1.3175]){let s=new ci;n.add(s),s.position.set(e*.755,.319,r),i.push(s);let c=(n,r,i,o)=>a(s,n,new Tl(i,i,o,t?14:40),r*e,0,0).rotation.z=b3/2;if(c(1513497,0,.308,.202),c(g3,.092,.287,.027),c(_3,.106,.207,.013),c(2435378,.112,.183,.006),t)for(let t=0;t<3;t++)o(s,_3,e*.12,0,0,.014,.027,.385).rotation.x=t*b3/3;else{let t=(t,n,r,i)=>a(s,i,new cf(n,r,10,46),t*e).rotation.y=b3/2;t(0,.278,.04,1250326),t(.078,.28,.036,1644827),t(.105,.24,.006,2434343),t(.108,.21,.005,_3),c(4606797,.116,.149,.014),c(0xced5d6,.122,.056,.027);for(let t=0;t<10;t++){let n=t*b3/5;o(s,_3,e*.122,.108*Math.sin(n),.108*Math.cos(n),.018,.022,.179,.005).rotation.x=-n+.15}for(let t=0;t<5;t++){let n=t*2*b3/5;a(s,g3,new Tl(.007,.007,.011,6),e*.135,.039*Math.sin(n),.039*Math.cos(n)).rotation.z=b3/2}}}}o(n,g3,0,.197,0,1.55,.072,4.11);let f=(e,t)=>{let[n,r]=T3(e),i=Math.abs(t);return[t*(n-.054),r+(.017+.018*Math.exp(-(((i-.8)*12)**2)))*(1-i**8),e]};if(a(r,m3,S3(u.filter(e=>e<=-.94).map(e=>x3(t?6:24).map(t=>f(e,t*2-1))))),a(n,m3,S3(u.filter(e=>e>=1.47).map(e=>x3(t?6:24).map(t=>f(e,t*2-1))))),!t)for(let e of[-1,1])s(r,594721,u.filter(e=>e<=-1.05).map(t=>f(t,e*.954)),.003);let p=[[-1.05,.821,.864],[-.956,.808,.95],[-.48,.716,1.342],[-.33,.699,1.414],[-.16,.682,1.439],[.17,.678,1.454],[.57,.675,1.446],[.795,.679,1.402],[1.025,.703,1.306],[1.342,.742,1.141],[1.604,.78,1.009],[1.689,.8,.99]],m=(e,t)=>{let[n,r,i]=p[e],a=1-t*t;return[t*r,i+a*(e<2||e>9?.019:.042),n+a*(e<3?-.071:e>7?.084:0)]},h=x3(t?6:18).map(e=>e*2-1),g=(e,t,r)=>a(n,r,S3(Array.from({length:t-e+1},(t,n)=>h.map(t=>m(e+n,t)))));g(0,1,g3),g(1,3,h3),g(3,7,m3),g(7,10,h3),g(10,11,m3);for(let e of[-1,1]){let r=[],i=[];for(let t=0;t<p.length;t++){let[n,a,o]=p[t],[s,c]=T3(n),l=[e*(s-.054),c-.018,n];i.push(l),r.push([l,[e*(s-.06),c+.016,n],[e*(v4(s-.06,a,.53)+.01),v4(c,o,.53),n],m(t,e)])}if(a(n,h3,S3(r.slice(0,10))),a(n,m3,S3(r.slice(9))),s(n,m3,p.map((t,n)=>m(n,e)),.033),s(n,g3,i,.015),s(n,_3,i.map(([t,n,r])=>[t+e*.007,n+.015,r]),.008),s(n,g3,[[e*.81,.897,.104],[e*.75,1.17,.125],[e*.68,1.455,.15]],.037),s(n,g3,[[e*.812,.96,.921],[e*.769,1.16,.91],[e*.692,1.39,.823]],.017),!t){for(let e of[1,3,7,10])s(n,g3,h.map(t=>m(e,t)),.012);s(n,m3,p.slice(7).map((t,n)=>m(n+7,e*.951)),.04)}}for(let e of[-1,1]){let[t,r]=T3(e*2.205);a(n,m3,S3([.18,.205,.243,.338,.392,.46,.54,r-.056,r-.02,r].map((n,r)=>h.map(i=>[i*(t+.032),n,e*(2.205-[.066,.017,.003,.004,.018,.018,.017,.01,0,0][r]-.002*Math.abs(i))]))))}o(n,g3,0,.235,2.171,1.444,.118,.067,.043),o(n,g3,0,.291,-2.18,1.43,.207,.067,.05),o(n,g3,0,.544,-2.188,1.039,.202,.042,.026),o(n,2238253,0,.597,2.187,.684,.212,.039,.036);for(let e of[-1,1]){let r=(t,n,r,i=0)=>{let a=(t?.424:.292)+(t?.389:.53)*n,o=2.223-.004*n-.117*Math.max(0,(a-.49)/.338)**4,s=(t?.489:.678)+(t?.124:.055)*n+r*(t?.133:.146)*(1-.45*n);return[e*a,s,(t?-1:1)*(o+i)]};for(let e of[!0,!1]){let i=(i,o,s,c)=>a(n,s,S3([i,o].map(n=>x3(t?4:16).map(t=>r(e,t,n,c)))));if(i(-.065,1.08,g3,.001),i(0,1,e?6385017:v3,.004),i(.73,.91,e?0xebfcff:y3,.009),i(.18,.33,e?_3:0xe8292a,.01),!t){let t=(t,i,a)=>{let s=r(e,t,i,.012);o(n,a,...s,.018,.018,.012,.002)};for(let n=0;n<15;n++)t(.06+n*.059,.524,e?0xcbd6dc:n<6?0xf2d9a7:0xe1342d)}}o(n,v3,e*.556,.371,2.193,.209,.032,.021,.009),t||(s(n,g3,[[e*.532,.46,2.199],[e*.585,.563,2.2],[e*.623,.834,2.185],[e*.669,.991,2.151],[e*.699,1.008,1.656]],.004),o(n,_3,e*.619,.221,2.194,.174,.049,.011))}if(o(n,_3,0,.834,2.203,.996,.013,.009),o(n,g3,0,.727,2.206,.672,.076,.012),o(n,_3,0,.657,2.213,.518,.013,.017),o(n,0xdee2df,0,.565,2.215,.472,.108,.012),o(n,0xfffaf2,0,.425,-2.22,.47,.112,.011),!t){for(let e=0;e<4;e++)o(n,6646897,0,.481+.043*e,-2.215,.936,.009,.012);for(let e=0;e<9;e++)o(n,1513757,(e-4)*.041,.562,2.223,.026,.046,.008,.002);for(let e=0;e<6;e++)o(n,_3,(e-2.5)*.079,.924,2.21,.031,.016,.006,.003);o(n,1909544,0,.565,2.226,.411,.081,.013);let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#14202c`,t.fillRect(0,0,512,128),t.fillStyle=`#d9e2ea`,t.textAlign=`center`,t.font=`bold italic 68px Segoe UI`,t.fillText(`VSEM  DRIVE`,256,87);let r=new bl(e);r.colorSpace=ut,a(n,new rs({map:r}),new af(.412,.084),0,.565,2.235);let i=a(n,m3,new El(.052,.085,6),0,1.495,.54);i.scale.z=1.65,i.rotation.x=.39,s(n,m3,[[-.723,1.015,2.112],[0,1.044,2.151],[.723,1.015,2.112]],.012),o(n,v3,0,1.053,1.652,.356,.023,.01)}if(!t){e6(n),e6(r);for(let e of i)e6(e)}return{body:n,bonnet:r,wheels:i,style:c}}function e6(e){let t=new Map;for(let n of e.children)n instanceof X&&(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,r]of t){if(r.length<2)continue;let t=[],i=[],a=[],o=[],s=new K,c=new q;for(let n of r){n.updateMatrix(),c.getNormalMatrix(n.matrix);let r=n.geometry,l=t.length/3;for(let e=0;e<r.attributes.position.count;e++)s.fromBufferAttribute(r.attributes.position,e).applyMatrix4(n.matrix),t.push(s.x,s.y,s.z),s.fromBufferAttribute(r.attributes.normal,e).applyMatrix3(c).normalize(),i.push(s.x,s.y,s.z),a.push(r.attributes.uv?.getX(e)??0,r.attributes.uv?.getY(e)??0);if(r.index)for(let e=0;e<r.index.count;e++)o.push(l+r.index.getX(e));else for(let e=0;e<r.attributes.position.count;e++)o.push(l+e);e.remove(n),r.dispose()}let l=new mo;l.setAttribute(`position`,new Y(t,3)),l.setAttribute(`normal`,new Y(i,3)),l.setAttribute(`uv`,new Y(a,2)),l.setIndex(o);let u=new X(l,n);u.castShadow=r[0].castShadow,u.receiveShadow=r[0].receiveShadow,e.add(u)}}function t6(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#030507`,t.filter=`blur(8px)`,t.globalAlpha=.7,t.fillRect(17,24,94,208),t.filter=`blur(4px)`,t.globalAlpha=.59,t.fillRect(24,29,80,199),t.globalAlpha=1;for(let e of[16,112])for(let n of[65,191])t.fillRect(e-5,n-9,10,18);return new bl(e)}function n6(e,t){let n=e.pitch,r=e.roll,i=t.y;if(!e.contacts.length){let a=(n,r)=>e.w.sample(...b4(t,n,r),t.y).y,o=a(1.3175,-.755),s=a(1.3175,.755),c=a(-1.3175,-.755),l=a(-1.3175,.755);n=_4(Math.atan((o+s-c-l)/5.27),-.2,.2),r=_4(Math.atan((s+l-o-c)/3.02),-.2,.2),i=(o+s+c+l)*.25}return{pitch:n,roll:r,y:i}}var r6=e=>b4(e,-o3.wheelbase*.5);function i6(e,t,n,r=3.9,i=2.72){let a=t.filter((e,n)=>!n||y4(e,t[n-1])>.02),o=[0];for(let e=1;e<a.length;e++)o.push(o[e-1]+y4(a[e-1],a[e]));let s=o.at(-1),c=0,l=1,u=0,d=``,f=!1,p=0;return{next:function(){if(f||d)return;let t=e.p,m=r6(t),h=1/0,g=c;for(let e=Math.max(1,l-1);e<a.length&&o[e-1]<c+7;e++){let t=a[e-1],n=a[e],r=C4(...m,t,n),i=Math.hypot(m[0]-v4(t[0],n[0],r),m[1]-v4(t[1],n[1],r));i<h&&(h=i,l=e,g=v4(o[e-1],o[e],r))}c=Math.max(g,c);let _=Math.min(c+r,s),v=l;for(;o[v]<_&&v<a.length-1;)v++;let y=a[v-1],b=a[v],x=_4((_-o[v-1])/(o[v]-o[v-1]||1),0,1),S=[v4(y[0],b[0],x),v4(y[1],b[1],x)],C=S4(x4(m,S)-t.a-(n?Math.PI:0)),w=Math.atan(2*o3.wheelbase*Math.sin(C)/Math.max(.85,y4(m,S)))*(n?-1:1),T=Math.abs(e.v),E=n?-1:1,D=s-c-(n?0:1.32)<T*T/18.5+.08,O=E*_4((i-T)*.76+.07,0,.85);e.tick(O,_4(w*(1+.008*T*T)/.614,-1,1),D),u++,p+=Math.abs(e.v)*s3,e.block?d=e.block:D&&!e.v?f=!0:(h>5||u>(s/Math.max(1,i)*2+10)/.011111111111111112)&&(d=`Сбой ведения`)},get done(){return f},get reason(){return d},get station(){return c},get total(){return p}}}var a6=[0x45dbfca4,-24424682,0x962d3e4,0x4a01d39b,0x962d3dc,430017842,362901432,362901438,47753129,75400224,0xb12e17d,430017843,0x7e40e70,0x6d2696c,0x75982fc,0x40baf124,-420328835,-420328834,-0x3ebc4ea2,-525003051];function o6(e){let t=[];for(let n of a6){let r=e.data.roads.find(e=>e.id===`w`+Math.abs(n));if(!r||r.oneway*Math.sign(n)<0)throw Error(`Участок недоступен `+n);let i=r.pts.slice();n===0x45dbfca4&&(i=i.slice(1)),n===-24424682&&(i=i.slice(0,r.nodes.indexOf(`304929000`)+1)),n<0&&i.reverse();let a=r.oneway?0:1.55;for(let e=0;e<i.length;e++){let[n,r]=i[e],o=b4({x:n,z:r,a:x4(i[Math.max(e-1,0)],i[Math.min(e+1,i.length-1)]),y:0},0,a);(!t.length||y4(t[t.length-1],o)>3)&&t.push(o)}}return t}function s6(e,t=5.35,n=9.1){let r=o6(e.w),i=i6(e,r,!1,t,n);return{route:r,reverse:!1,next(){return i.next(),i.reason||(i.done?`Поездка завершена`:``)},get total(){return i.total},get station(){return i.station}}}var c6=[2437957,0xe6e7e4,2828593,7439771,3553858,7610147,0xebe9df,2766655,9609127,1382434,0xd2d0c7,3491414];function l6(e){let t=e.lane.path,n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i].s<e.s?n=i:r=i}let i=t[n],a=t[r],o=_4((e.s-i.s)/(a.s-i.s||1),0,1);e.x=v4(i.x,a.x,o),e.y=v4(i.y,a.y,o),e.z=v4(i.z,a.z,o),e.a=i.a+S4(a.a-i.a)*o,e.pitch=v4(i.pitch,a.pitch,o),e.roll=v4(i.roll,a.roll,o)}var u6=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),d6=new wm(-1,1,1,-1,0,1),f6=new class extends mo{constructor(){super(),this.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Y([0,2,0,0,2,0],2))}},p6=class{constructor(e){this._mesh=new X(f6,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d6)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},m6=class extends im{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=vh.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=vh.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=vh.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=vh.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:V,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};async function h6(){let e=async(e,t)=>{let n=await new m6().loadAsync(`./textures/`+e+`.hdr`);n.wrapS=ns;let{data:r,width:i,height:a}=n.image,o=new Float32Array(524288),c=(t?.61279:.59473)-.5-.371,l=t?[.215,.255,.43]:[1.68,1.65,1.6];for(let e=0;e<256;e++)for(let n=0;n<512;n++){let s=(n+e*512)*4,u=Math.floor((n/512+c+1)%1*i),d=Math.min(a-1,Math.floor(2*e*a/512)),f=ln.smoothstep(e/512,.238,.31);for(let e=0;e<3;e++){let n=0;for(let t=0;t<4;t++)for(let o=0;o<4;o++)n+=Math.min(9,vh.fromHalfFloat(r[(Math.min(a-1,d+t)*i+(u+o)%i)*4+e]));let c=t?[.034,.03,.025]:[.142,.131,.112];o[s+e]=ln.lerp(Math.min(t?1.2:4,n*l[e]/16),c[e],f)}o[s+3]=1}let u=new oc(o,512,256,T,g);return u.flipY=!0,u.mapping=303,u.colorSpace=V,u.minFilter=u.magFilter=s,u.needsUpdate=!0,{sky:n,envMap:u,rot:c,gain:new K(...l)}};return await Promise.all([e(`kloofendal_48d_partly_cloudy_puresky`,!1),e(`kloppenheim_06_puresky`,!0)])}var g6=`
 uniform sampler2D horizon;
 uniform vec3 tint;
 uniform float rotationUV,twilight;
 vec3 atmosphere(vec3 dir){
    vec2 st=vec2(atan(dir.z,dir.x)*.159154943+.5+rotationUV,asin(clamp(dir.y,-1.,1.))*.318309886+.5);
    vec3 rad=texture2D(horizon,vec2(st.x,max(.5,st.y))).rgb*tint;
    if(twilight>.5){
      float y=max(.0,dir.y);
      rad=mix(rad, min(rad,vec3(.265,.358,.55))*.66,.5+smoothstep(.02,.28,y)*.45);
      rad+=vec3(.016,.032,.06)+vec3(.025,.018,.009)*exp(-15.*y);
    }else rad=min(rad,vec3(18.));
    return mix(mix(vec3(.53,.635,.75),vec3(.138,.149,.201),twilight),rad,smoothstep(-.014,.074,dir.y));
 }`;function _6(e,t){let n=new ym,r=new nr(896,504,{type:_}),i=[],a=new K,o=new K,s=new K,c=t||new So(new K(0,1,0),-.035),l=new So,u=new er,d=new er,f=new ar,p={value:0},m={reflection:{value:r.texture},fromRiver:{value:f},reflectWeight:p},h=new aa,g=new K,v=new K,y=-1/0,b=!1;return addEventListener(`pagehide`,e=>{e.persisted||r.dispose()},{once:!0}),{uniforms:m,update:function(m,_,x,S,C){if(p.value=0,x||_.position.y>195||!t&&_.position.y<.23||!m.extensions.has(`EXT_color_buffer_float`))return;_.updateMatrixWorld(),_.getWorldDirection(o);let w=o.x<.52||o.y<-.32;if(t){if(c.distanceToPoint(_.position)<.05||o.dot(c.normal)>.75)return}else if(_.position.x>-340&&!w)return;let T=Math.min(...i.map(e=>{if(t)return h.setFromObject(e).distanceToPoint(_.position);let n=e.geometry;return n.boundingBox||n.computeBoundingBox(),n.boundingBox.distanceToPoint(_.position)}));if(T>(t?93:450)||(p.value=1-(t?ln.smoothstep(T,51,93):ln.smoothstep(T,265,450)),C-y<(t?60:115)&&b===S&&g.distanceToSquared(_.position)<(t?.025:3)&&v.dot(o)>(t?.9997:.996)))return;g.copy(_.position),v.copy(o),y=C,b=S,a.copy(_.position).addScaledVector(c.normal,-2*c.distanceToPoint(_.position)),n.position.copy(a),o.reflect(c.normal),s.set(0,1,0).applyQuaternion(_.quaternion).reflect(c.normal),n.up.copy(s),n.lookAt(o.add(a)),n.far=_.far,n.near=_.near,n.updateMatrixWorld(),n.projectionMatrix.copy(_.projectionMatrix);let E=n.projectionMatrix.elements;E[0]*=.86,E[5]*=.86,f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),l.copy(c).applyMatrix4(n.matrixWorldInverse),u.set(l.normal.x,l.normal.y,l.normal.z,l.constant),d.set(Math.sign(u.x)/E[0],Math.sign(u.y)/E[5],-1,(1+E[10])/E[14]),u.multiplyScalar(2/u.dot(d)),E[2]=u.x,E[6]=u.y,E[10]=u.z+1,E[14]=u.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let D=m.shadowMap.autoUpdate,O=m.getRenderTarget();m.shadowMap.autoUpdate=!1;for(let e of i)e.visible=!1;try{m.setRenderTarget(r),m.render(e,n)}finally{m.setRenderTarget(O),m.shadowMap.autoUpdate=D;for(let e of i)e.visible=!0}},surfaces:i}}function v6(e,t,n=!1){let r=new am().load(`./textures/`+e+(n?`-nor_gl.jpg`:`-Diffuse.jpg`));return r.wrapS=r.wrapT=ns,r.anisotropy=12,r.repeat.set(t,t),r}var y6=1536;function b6(e){let t=new Map,n=new Map,r=e.clone();return x6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function x6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)x6(e.children[r],t.children[r],n)}var S6=class extends Tp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new nb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new gb(e,T6.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new gb(e,T6.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _b(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=eh.extractUrlBase(e);a=eh.resolveURL(t,this.path)}else a=eh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new tm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===vb){try{a[T6.KHR_BINARY_GLTF]=new xb(e)}catch(e){r&&r(e);return}i=JSON.parse(a[T6.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new v8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case T6.KHR_MATERIALS_UNLIT:a[t]=new eb;break;case T6.KHR_DRACO_MESH_COMPRESSION:a[t]=new Sb(i,this.dracoLoader);break;case T6.KHR_TEXTURE_TRANSFORM:a[t]=new Cb;break;case T6.KHR_MESH_QUANTIZATION:a[t]=new wb;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function C6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function w6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var T6={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},E6=class{constructor(e){this.parser=e,this.name=T6.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],V);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Em(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Cm(s),o.distance=c;break;case`spot`:o=new xm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),f8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},eb=class{constructor(){this.name=T6.KHR_MATERIALS_UNLIT}getMaterialType(){return rs}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],V),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ut))}return Promise.all(r)}},tb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},nb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(e,e)}return Promise.all(r)}},rb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ib=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_DISPERSION}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},ab=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ob=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_SHEEN}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],V)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ut)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},sb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},cb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_VOLUME}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],V),Promise.all(r)}},lb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_IOR}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ub=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_SPECULAR}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],V),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ut)),Promise.all(r)}},db=class{constructor(e){this.parser=e,this.name=T6.EXT_MATERIALS_BUMP}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},fb=class{constructor(e){this.parser=e,this.name=T6.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return w6(this.parser,e,this.name)===null?null:bf}extendMaterialParams(e,t){let n=w6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},pb=class{constructor(e){this.parser=e,this.name=T6.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},mb=class{constructor(e){this.parser=e,this.name=T6.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},hb=class{constructor(e){this.parser=e,this.name=T6.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_b=class{constructor(e){this.name=T6.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==t8.TRIANGLES&&e.mode!==t8.TRIANGLE_STRIP&&e.mode!==t8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new ar,n=new K,a=new un,s=new K(1,1,1),c=new vc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new uc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new mo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new uc(t.array,t.itemSize,t.normalized))}si.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},vb=`glTF`,yb=12,bb={JSON:0x4e4f534a,BIN:5130562},xb=class{constructor(e){this.name=T6.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vb)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-yb,i=new DataView(e,yb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===bb.JSON){let r=new Uint8Array(e,yb+a,t);this.content=n.decode(r)}else if(r===bb.BIN){let n=yb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Sb=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=T6.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=o8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=o8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=n8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,V,n)})})}},Cb=class{constructor(){this.name=T6.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wb=class{constructor(){this.name=T6.KHR_MESH_QUANTIZATION}},Tb=class extends np{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Eb=new un,e8=class extends Tb{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Eb.fromArray(i).normalize().toArray(i),i}},t8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},n8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r8={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},i8={33071:ru,33648:iu,10497:ns},a8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},o8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},s8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},c8={CUBICSPLINE:void 0,LINEAR:it,STEP:rt},l8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function u8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new yf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function d8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function f8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function p8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m8(e){let t,n=e.extensions&&e.extensions[T6.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h8(n.attributes):e.indices+`:`+h8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h8(e.targets[n]);return t}function h8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var _8=new ar,v8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new C6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new am(this.options.manager):new nh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return d8(i,a,r),f8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[T6.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(eh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=a8[r.type],t=n8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new wa(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=a8[r.type],o=n8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ho(f,u/s),t.cache.add(n,c)),p=new vo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new wa(f,a,d);if(r.sparse!==void 0){let t=a8.SCALAR,n=n8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new wa(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=r8[n.magFilter]||1006,t.minFilter=r8[n.minFilter]||1008,t.wrapS=i8[n.wrapS]||1e3,t.wrapT=i8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new En(e);t.needsUpdate=!0,n(t)}),t.load(eh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),f8(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[T6.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[T6.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[T6.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new fl,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Tc,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return yf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[T6.KHR_MATERIALS_UNLIT]){let e=r[T6.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],V),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ut)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||l8.OPAQUE;if(l===l8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===l8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==rs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new G(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==rs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==rs){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],V)}return i.emissiveTexture!==void 0&&a!==rs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ut)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),f8(n,i),t.associations.set(n,{materials:e}),i.extensions&&d8(r,n,i),n})}createUniqueName(e){let t=gh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[T6.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return y8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[T6.KHR_DRACO_MESH_COMPRESSION]?i(o):y8(new mo,o,t),o.mode===t8.TRIANGLE_STRIP?e=e.then(e=>t4(e,1)):o.mode===t8.TRIANGLE_FAN&&(e=e.then(e=>t4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?u8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===t8.TRIANGLES||u.mode===t8.TRIANGLE_STRIP||u.mode===t8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ic(l,f):new X(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===t8.LINES)d=new ul(l,f);else if(u.mode===t8.LINE_STRIP)d=new ol(l,f);else if(u.mode===t8.LINE_LOOP)d=new dl(l,f);else if(u.mode===t8.POINTS)d=new _l(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),f8(d,i),u.extensions&&d8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&d8(r,c[0],i),c[0];let l=new ci;i.extensions&&d8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ym(ln.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new wm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),f8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new ar;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new lc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new bp(i,void 0,l);return f8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new ac:t.length>1?new ci:t.length===1?t[0]:new si)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),f8(o,i),i.extensions&&d8(n,o,i),i.matrix!==void 0){let e=new ar;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ci;n.name&&(i.name=r.createUniqueName(n.name)),f8(i,n),n.extensions&&d8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(b6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof wo||e instanceof En)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(s8[i.path]===s8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),s8[i.path]){case s8.weights:c=hp;break;case s8.rotation:c=_p;break;case s8.translation:case s8.scale:c=yp;break;default:c=n.itemSize===1?hp:yp}let u=r.interpolation===void 0?it:c8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+s8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof _p?e8:Tb)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=o8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return gn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gn.workingColorSpace}" not supported.`),f8(e,t),function(e,t,n){let r=t.attributes,i=new aa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=g8(n8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g8(n8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ro;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var b8=[1845039,4874351,0x9e9fa2,0xada79a,0xf2f0eb,2633271,6693673,1451830,0xe2e7e6,4211780,2436665];async function x8(){let e=await new S6().loadAsync(`./data/sedan.glb`);return[`body`,`trim`].map(t=>e.scene.getObjectByName(t).geometry)}function S8(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var C8=K,w8=2*Math.PI,T8=(e,t,n,r)=>new C8(e.x+Math.cos(t)*n,e.y+r,e.z+Math.sin(t)*n),E8=(e,t,n)=>e.clone().lerp(t,n);function ex(e){let t=e.clone(),n=Math.hypot(t.x,t.z);if(n>2.85){let e=(2.85+1.45*Math.tanh((n-2.85)/1.45))/n;t.x*=e,t.z*=e}return t.y>12.9&&(t.y=12.9+1.1*Math.tanh((t.y-12.9)/1.1)),t}var tx=class{p=[];n=[];uv=[];c=[];radial=[];triangles=[];vertex(e,t,n,r,i){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,r),this.c.push(i,i,i)}geometry(){let e=new mo;return e.setAttribute(`position`,new Y(this.p,3)),e.setAttribute(`normal`,new Y(this.n,3)),e.setAttribute(`uv`,new Y(this.uv,2)),e.setAttribute(`color`,new Y(this.c,3)),this.radial.length&&e.setAttribute(`radial`,new Y(this.radial,3)),e.setIndex(this.triangles),e}};function nx(e,t,n,r,i=!1){t=t.map(ex);let a=new C8(1,0,0),o=0;Math.abs(t[1].clone().sub(t[0]).normalize().x)>.8&&a.set(0,0,1);for(let s=0;s<t.length;s++){let c=t[s],l=n[s],u=e.p.length/3,d=t[Math.min(s+1,t.length-1)].clone().sub(t[Math.max(0,s-1)]).normalize(),f=d.clone().cross(a).normalize();a=f.clone().cross(d),s&&(o+=t[s-1].distanceTo(c));for(let t=0;t<=r;t++){let n=t*w8/r,d=a.clone().multiplyScalar(Math.cos(n)).addScaledVector(f,Math.sin(n)),p=i?(.05+Math.max(0,1-c.y)*.16)*Math.cos(5*n+s*.17):.02*Math.cos(3*n),m=d.clone().multiplyScalar(l*(1+p)),h=.33+.59*Math.min(1,Math.max(c.y,0)/1.21)-.24*Math.min(1,c.y/6);if(e.vertex(c.clone().add(m),d,t/r*(i?1:.4),o*.86,h),e.radial.push(m.x,m.y,m.z),s&&t<r){let n=u+t,i=n-r-1;e.triangles.push(i,i+1,n,n,i+1,n+1)}}}}function rx(e,t,n,r,i,a,o){let s=T8(new C8,r,Math.cos(i),Math.sin(i)),c=T8(new C8,r+Math.PI/2,1,0).applyAxisAngle(s,(t()-.5)*2.86),l=s.clone().cross(c),u=a*(.78+.47*t()),d=.84+t()*.28,f=t()>.5?.5:0,p=o===0?.5:0,m=o===0?2:1;for(let t=0;t<=m;t++){let r=t/m,i=n.clone().addScaledVector(s,a*r).addScaledVector(l,a*.36*r*(1-r));i.y-=a*.13*r*r;let o=e.p.length/3;for(let t of[-1,1]){let n=ex(i.clone().addScaledVector(c,u*.5*t)),a=Math.hypot(n.x,n.z),o=new C8(n.x*.69,1.65+(n.y-8)*.36,n.z*.69).addScaledVector(l,.61).normalize(),s=d*(.43+Math.max(0,n.y-4)*.048+.11*Math.min(4.3,a))*(.77+.37*r);e.vertex(n,o,f+(t===1?.499:.001),p+.001+r*.498,s)}t&&e.triangles.push(o-2,o-1,o,o,o-1,o+1)}}function ix(e){e.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 radial;
attribute float trunkScale;
`+e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=position+radial*(trunkScale-1.0);`)}}function ax(e){let t=new am().load(`./textures/asphalt_02-`+(e?`nor_gl`:`Diffuse`)+`.jpg`);return t.wrapS=t.wrapT=ns,t.repeat.setScalar(2.5),t.anisotropy=12,t}var ox=(e,t,n)=>e+(t-e)*n,sx=(e,t,n)=>[ox(e[0],t[0],n),ox(e[1],t[1],n),ox(e[2],t[2],n)],cx=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),lx=(e,t)=>[e[0],e[1]+t,e[2]],ux=(e,t,n,r,i=0)=>[e[0]+t*r,e[1]+i,e[2]+n*r],dx=(e,t)=>{let n=cx(e,t)||1;return[(t[0]-e[0])/n,(t[1]-e[1])/n]},fx=new Map;function px(e){let t=new Float32Array(e.length*2);return t.set(e),t}var mx=class{count=0;pos=new Float32Array(3072);rgb=new Float32Array(3072);uv=new Float32Array(2048);layer;indices=new Uint32Array(3072);used=0;constructor(e=!1){e&&(this.layer=new Float32Array(4096))}vertex(e,t,n=1,r=e[0]/7.5,i=e[2]/7.5,a=0,o=0,s=50,c=0){let l=this.count++,u=l*3;u===this.pos.length&&(this.pos=px(this.pos),this.rgb=px(this.rgb),this.uv=px(this.uv),this.layer&&=px(this.layer));let d=(fx.has(t)||fx.set(t,new J(t)),fx.get(t));return this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.rgb[u]=d.r*n,this.rgb[u+1]=d.g*n,this.rgb[u+2]=d.b*n,this.uv[2*l]=r,this.uv[2*l+1]=i,this.layer&&(this.layer[4*l]=a,this.layer[4*l+1]=o,this.layer[4*l+2]=s,this.layer[4*l+3]=c),l}tri(e,t,n){if(this.used===this.indices.length){let e=new Uint32Array(this.used*2);e.set(this.indices),this.indices=e}this.indices[this.used++]=e,this.indices[this.used++]=t,this.indices[this.used++]=n}face(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}quad(e,t,n,r,i,a=1){if(i===_x){let o=Math.hypot(t[0]-e[0],t[2]-e[2])*.5,s=Math.hypot(r[0]-e[0],r[2]-e[2]),c=this.vertex(e,i,a,void 0,void 0,-o,0,o,2);this.vertex(t,i,a,void 0,void 0,o,0,o,2),this.vertex(n,i,a,void 0,void 0,o,s,o,2),this.vertex(r,i,a,void 0,void 0,-o,s,o,2),this.face(c,c+1,c+2,c+3);return}let o=this.vertex(e,i,a);this.vertex(t,i,a),this.vertex(n,i,a),this.vertex(r,i,a),this.face(o,o+1,o+2,o+3)}bar(e,t,n,r,i){let a=Math.hypot(t[0]-e[0],t[2]-e[2])||1,o=(e[2]-t[2])/a,s=(t[0]-e[0])/a,c=ux(e,o,s,n/2),l=ux(t,o,s,n/2),u=ux(t,o,s,-n/2),d=ux(e,o,s,-n/2),f=lx(c,r),p=lx(l,r),m=lx(u,r),h=lx(d,r);this.quad(c,l,p,f,i,.8),this.quad(u,d,h,m,i,.8),this.quad(f,p,m,h,i),this.quad(l,u,m,p,i,.68),this.quad(d,c,f,h,i,.68)}post(e,t,n,r){this.bar([e[0]-t/2,e[1],e[2]],[e[0]+t/2,e[1],e[2]],t,n,r)}finish(e,t,n=!1){let r=this.count;if(!r)return;let i=new mo;i.setAttribute(`position`,new wa(this.pos.slice(0,r*3),3)),i.setAttribute(`color`,new wa(this.rgb.slice(0,r*3),3)),i.setAttribute(`uv`,new wa(this.uv.slice(0,r*2),2)),this.layer&&i.setAttribute(`roadLayer`,new wa(this.layer.slice(0,r*4),4));let a=this.indices.subarray(0,this.used);i.setIndex(new wa(r>65535?a.slice():new Uint16Array(a),1)),this.used=0,this.count=0,i.computeVertexNormals(),i.computeBoundingSphere();let o=new X(i,t);return o.castShadow=n,o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o),o}};function hx(e,t){let n=dx(e[Math.max(t-1,0)],e[t]),r=dx(e[t],e[Math.min(t+1,e.length-1)]),i=1/Math.max(.6,1+n[0]*r[0]+n[1]*r[1]);return[-(n[1]+r[1])*i,(n[0]+r[0])*i]}var gx=7632506,_x=0xebe8d8,vx=8819350;function yx(e,t,n,r){let{pts:i,width:a,drive:o}=e,s=a/2,c=[`ground`,`gravel`,`sand`,`unpaved`].includes(e.surface),l=e.surface===`paving_stones`||e.surface===`sett`,u=e.surface===`concrete`||!o&&!e.surface&&e.kind===`footway`,d=c?5:l?3:u?8:o?1:4,f=c?0xb49c77:l?0xa59e94:u?0x9f9c95:o?gx:e.kind===`path`?0xaaa18d:9671053,p=o&&![`service`,`living_street`,`track`].includes(e.kind)&&!c,m=p?Math.max(2,e.lanes*4):Math.max(1,Math.ceil(a/2.6)),h=0;for(let c=1;c<i.length;c++){let l=i[c-1],u=i[c],g=cx(l,u);if(g<.001)continue;let _=Math.ceil(g/3.1),v=hx(i,c-1),y=hx(i,c),b=e.offset[c-1],x=e.offset[c],S=(t,r,i=0)=>{let a=ox(l[0],u[0],t)+ox(v[0],y[0],t)*r,s=ox(l[1],u[1],t)+ox(v[1],y[1],t)*r;return[a,m4(e,c,t,a,s,n)+(o?.06:.04)+i,s]};for(let i=0;i<_;i++){let C=i/_,w=(i+1)/_,T=t.count;for(let e=0;e<=m;e++){let n=e*a/m-s,r=o&&(e===0||e===m)?.82:p&&e%2?.918:1;if(t.vertex(S(C,n),f,r,void 0,void 0,n,h+C*g,s,d),t.vertex(S(w,n),f,r,void 0,void 0,n,h+w*g,s,d),e>0){let n=T+2*e;t.face(n-2,n,n+1,n-1)}}let E=ox(b,x,(i+.5)/_);if(e.bridge||E>.08||Math.min(b,x)<-.14){let r=(e,t)=>S(e,t);for(let i of[-s,s]){let a=r(C,i),s=r(w,i),c=t=>e.tunnel?o?5.15:2.65:e.bridge?-.83:-ox(b,x,t)-.08;if(t.quad(a,s,lx(s,c(w)),lx(a,c(C)),0x9a9892,.78),Math.min(b,x)<-.14&&!e.tunnel){let e=(e,t)=>{let r=e[0]+Math.sign(i)*ox(v[0],y[0],t)*4.4,a=e[2]+Math.sign(i)*ox(v[1],y[1],t)*4.4;return[r,n(r,a)-.077,a]};t.quad(lx(a,c(C)),lx(s,c(w)),e(s,w),e(a,C),9276291)}(e.bridge||E>.6)&&(t.bar(a,s,.25,.57,0xb3b2ab),t.bar(lx(a,.71),lx(s,.71),.15,.11,vx)),e.tunnel&&t.bar(lx(a,o?4.3:2.25),lx(s,o?4.3:2.25),.16,.15,0xffecb9)}if(Math.min(b,x)<-.14&&!e.tunnel&&(i===0||i===_-1))for(let e of[C,w]){if(e>0&&e<1||ox(b,x,e)<-.15)continue;let r=e===0?-1:1,i=dx(l,u),a=S(e,-s),o=S(e,s),c=e=>{let t=e[0]+r*4.4*i[0],a=e[2]+r*4.4*i[1];return[t,n(t,a)-.059,a]};t.quad(lx(a,-.03),lx(o,-.03),c(o),c(a),f)}if(e.bridge||e.tunnel){let n=e.bridge?-.83:o?5.15:2.65;t.quad(S(C,-s,n),S(w,-s,n),S(w,s,n),S(C,s,n),9145479,.72)}}if(!p)continue;let D=(r.get(e.nodes[c-1])||0)>2?Math.min(g/2,4):0,O=(r.get(e.nodes[c])||0)>2?Math.min(g/2,4):0,k=Math.max(C*g,D),A=Math.min(w*g,g-O);if(A<=k)continue;function j(e,n,r,i=.12){if(r<=n)return;let a=n/g,o=r/g;t.quad(S(a,e-i/2,.018),S(a,e+i/2,.018),S(o,e+i/2,.018),S(o,e-i/2,.018),_x)}(a>5.2||e.bridge)&&(j(-s+.25,k,A),j(s-.25,k,A));for(let t=1;t<e.lanes;t++){let n=a*t/e.lanes-s;if(e.oneway===0&&t===e.lanes/2&&e.lanes>2)j(n-.14,k,A),j(n+.14,k,A);else{let e=Math.floor((h+k)/9)*9-h;j(n,k,Math.min(A,e+3)),e+9<A&&j(n,e+9,A)}}}h+=g}}function bx(e,t,n,r,i){let a=t.surface===`paving_stones`?3:t.surface===`concrete`?8:i===gx||i===9013896?7:0,o=[t.pts,...t.holes||[]].map(e=>e.slice(0,-1).map(([e,t])=>new G(e,t)));if(o[0].length<3)return;let s=Td.triangulateShape(o[0],o.slice(1)),c=o.flat(),l=new Map;function u(t){let o=Math.round(t.x*1e3)*1e7+Math.round(t.y*1e3),s=l.get(o);return s===void 0&&(s=e.vertex([t.x,n(t.x,t.y)+r,t.y],i,1,void 0,void 0,t.x,t.y,4096,a),l.set(o,s)),s}function d(t,n,r,i=0){let a=t.distanceToSquared(n),o=n.distanceToSquared(r),s=r.distanceToSquared(t),c=Math.max(a,o,s);if(c>23&&i<14){let[e,s,l]=a===c?[t,n,r]:o===c?[n,r,t]:[r,t,n],u=e.clone().lerp(s,.5);d(e,u,l,i+1),d(u,s,l,i+1)}else e.tri(u(t),u(r),u(n))}for(let[e,t,n]of s)d(c[e],c[t],c[n])}function xx(e,t,n){let r=-1,i=0,a=(e,i,a,o,s)=>{let c=n(e,i),l=t.count,u=(n,r,l,u)=>t.vertex([e+n*a,c+r,i+n*o],l,1,u*.3,s*.3,u,s,.084,6);if(u(-.084,.012,5723473,-.229),u(-.084,.155,9210756,-.087),u(-.071,.17,0xb4b1aa,-.071),u(.071,.17,0xb4b1aa,.071),u(.084,.155,9210756,.087),u(.084,.012,5723473,.229),r>=0)for(let e=0;e<5;e++)t.face(r+e,l+e,l+e+1,r+e+1);r=l};for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],o=cx(n,r),s=Math.ceil(o/3.2),c=hx(e,t-1),l=hx(e,t);t===1&&a(n[0],n[1],c[0],c[1],0);for(let e=1;e<=s;e++){let t=e/s;a(ox(n[0],r[0],t),ox(n[1],r[1],t),ox(c[0],l[0],t),ox(c[1],l[1],t),i+t*o)}i+=o}}function Sx(e,t,n,r,i,a){let{pts:o,kind:s,rid:c}=e,l=a.get(c),u=(t,n=0)=>[t[0],i(...t)+n+(l?l.offset[e.i]:0),t[1]],d=u(o[0],.058),f=e.dx??1,p=e.dz??0,m=(e,t=0,n=0)=>ux(ux(d,-p,f,e,t),f,p,n);if(o.length>1){let r=s===`fence`&&![`concrete`,`wood`,`metal_plate`].includes(e.style),a=0;for(let c=1;c<o.length;c++){let l=u(o[c-1],-.09),d=u(o[c],-.09),f=cx(o[c-1],o[c]),p=Math.ceil(f/4.5),m=l;for(let o=0;o<p;o++){let c=sx(l,d,(o+1)/p);c[1]=i(c[0],c[2])-.09;let u=e.height+.09;if(r){let e=a+f/p/2.8,t=n.vertex(m,4477007,1,a,1);n.vertex(c,4477007,1,e,1),n.vertex(lx(c,u),4477007,1,e,0),n.vertex(lx(m,u),4477007,1,a,0),n.face(t,t+1,t+2,t+3),a=e}else s===`chain`||s===`guard_rail`||s===`handrail`?(t.bar(lx(m,u-.12),lx(c,u-.12),.085,.12,vx),t.post(m,.1,u,vx)):t.bar(m,c,e.radius*2,u,s===`retaining_wall`?9933194:0xaba9a3);m=c}}}else if(s===`bridge_pier`){t.bar(m(-1.25,-.3),m(1.25,-.3),1.34,e.height+.32,0xaaa79e);let n=e.width*.36;t.bar(m(-n,e.height-.82),m(n,e.height-.82),1.88,.9,0xb7b6ac)}else if([`gate`,`lift_gate`,`sliding_gate`,`swing_gate`,`chain`,`toll_booth`,`yes`].includes(s)){let n=s===`lift_gate`?1:1.35,i=-e.width/2,a=-i;for(let e of[i,a])t.post(m(e),.22,n+.1,s===`lift_gate`?0xd77b1b:4411471);let o=e.virtual?r[1]:t,c=Math.ceil(e.width/.56);if(s===`lift_gate`)for(let t=0;t<c;t++){let a=t%2?0xd03523:0xf5f1df;o.bar(m(i+t*e.width/c,n),m(i+(t+1)*e.width/c,n),.09,.105,a),e.virtual&&r[0].post(m(i,n+t*e.width/c),.105,e.width/c,a)}else{for(let e of[0,.6,1.16])o.bar(m(i,e+.1),m(a,e+.1),.07,.065,3425350);for(let t=1;t<c*3;t++)o.post(m(i+e.width*t/(c*3)),.04,n,3557451)}}else if(s===`bench`){for(let e of[-.65,.65])t.post(m(e),.09,.47,3424840);for(let e of[-.2,0,.2])t.bar(m(-.86,.43,e),m(.86,.43,e),.16,.055,0x996743);for(let e of[.58,.72,.86])t.bar(m(-.86,e,-.21),m(.86,e,-.21),.06,.115,0xb07e4a)}else s===`street_lamp`?(t.post(d,.15,7.65,vx),t.bar(m(0,7.55),m(1.2,7.55),.17,.13,vx),t.bar(m(.96,7.47),m(1.6,7.47),.32,.09,0xe1e5db)):s===`bus_stop`?(t.post(d,.075,2.86,vx),t.bar(m(-.34,2.22),m(.34,2.22),.075,.7,1398948),t.bar(m(-.24,2.36),m(.24,2.36),.09,.43,0xf7faf7),t.bar(m(-.18,2.46),m(.18,2.46),.098,.18,1517622)):s===`waste_basket`||s===`waste_disposal`||s===`bicycle_parking`?(t.post(d,e.radius*1.5,.89,4482652),t.post(lx(d,.89),e.radius*1.6,.095,8885642)):(t.post(d,e.radius*1.7,.7,4541520),t.post(lx(d,.59),e.radius*1.75,.065,0xf8f4dd))}function Cx(e,t,n,r){let i=r.get(e.rid);if(!i)return;let{dx:a,dz:o,width:s,kind:c}=e,[l,u]=e.pts[0],d=(t,r,s=.088)=>{let c=l-o*t+a*r,d=u+a*t+o*r;return[c,n(c,d)+i.offset[e.i]+s,d]},f=s/2;if(c===`crossing`&&![`unmarked`,`no`].includes(e.markings)){let e=Math.max(1,Math.floor(s/.92));for(let n=0;n<e;n++){let r=s*((n+.5)/e-.5);t.quad(d(r-.24,-1.8),d(r+.24,-1.8),d(r+.24,1.8),d(r-.24,1.8),_x)}}else if(c===`bump`)for(let e=0;e<s-.5;e+=.5)t.bar(d(e-f,0),d(e-f+.5,0),.35,.048,e%1?3684669:0xe1b751);else if(c===`traffic_signals`)for(let e of[f+.6,-f-.6]){let n=d(e,0);t.post(n,.105,3.34,vx),t.post(lx(n,2.24),.37,1.04,2304297);for(let e=0;e<3;e++)t.post(lx(n,2.32+.325*e),.38,.21,[4367471,4933675,5844006][e])}else c===`stop`&&t.quad(d(0,-.17),d(f,-.17),d(f,.17),d(0,.17),_x)}function wx(e,t,n,r){let i=e.pts[t],a=e.pts[t?t-1:1],o=e.width/2+4.6,[s,c]=dx(i,a),l=(e,t)=>{let n=i[0]+s*t-c*e,a=i[1]+c*t+s*e;return[n,r(n,a)-.069,a]},u=o+1,d=e.tunnel?1:-1;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let r=o*(e/2-1),i=o*((e+1)/2-1),a=u*t*.25*d,s=u*(t+1)*.25*d;n.quad(l(r,a),l(i,a),l(i,s),l(r,s),9802378)}let f=l(-e.width/2,0),p=l(e.width/2,0),m=e.tunnel?e.offset[t]+(e.drive?5.23:2.73):e.offset[t];n.quad(f,p,lx(p,m),lx(f,m),0xb4b1aa)}var Tx=`#b05b42`,Ex=`#e4c8ab`,e5=`#663e34`,t5=`#634640`,n5=`#116576`;function r5(e,t,n,r,i,a,o,s,c){let l=new wu;l.absellipse(0,0,i,a,0,Math.PI,!1,0),l.closePath();let u=new X(new of(l,24),o);u.position.set(t,n,r),u.receiveShadow=!0,e.add(u);let d=new wu;d.absellipse(0,0,i+.25,a+.25,0,Math.PI,!1,0),d.absellipse(0,0,i,a,Math.PI,0,!0,0),d.closePath();let f=new X(new tf(d,{depth:.16,curveSegments:18,bevelEnabled:!1}),s);f.position.set(t,n,r-.02),f.castShadow=f.receiveShadow=!0,e.add(f);for(let o=1;o<5;o++){let s=i*Math.cos(o*Math.PI/5),l=a*Math.sin(o*Math.PI/5),u=new X(new wl(.08,Math.hypot(s,l),.084),c);u.position.set(t+s*.5,n+l*.5,r+.042),u.rotation.z=-Math.atan2(s,l),e.add(u)}}function i5(){let e=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#aaa29c`,t.fillRect(0,0,512,512);for(let e=0;e<32;e++)for(let n=-1;n<8;n++){let r=220+Math.round(Math.sin(n*27+e*33)*12);t.fillStyle=`rgb(`+r+`,`+(r-4)+`,`+(r-7)+`)`,t.fillRect(n*64+e%2*32,e*16,63,15)}let n=new bl(e);return n.colorSpace=ut,n.wrapS=n.wrapT=ns,n.anisotropy=8,n}(),t=new yf({color:Tx}),n=new yf({color:n5}),r=new yf({color:`#46849a`,roughness:.12,metalness:.56,envMapIntensity:1.1}),i=new yf({color:`#faf5db`}),a=new sf(.19,12,8);return{face:function(o,s,c,l,u){let d=s/u,f=e.clone();f.repeat.set(s/2.1,(c+1.3)/2.5),f.needsUpdate=!0;let p=new yf({map:f});l(s/2,c/2-.65,-.14,s,c+1.3,.26,`#c5684d`,p),l(s/2,.23,.02,s,1.15,.13,t5);for(let e of[1.16,1.78,2.38,3.03])l(s/2,e,.02,s,.135,.09,e5);for(let e of[3.9,6.28])l(s/2,e,.07,s,.136,.19,Tx);for(let e=0;e<u;e++){let s=d*(e+.5),u=e*d;l(u,3.41,.06,.5,5.96,.27,Tx);for(let e of[1.16,1.78,2.38,3.03])l(u,e,.15,.51,.145,.114,e5);r5(o,s,4.05,.051,d*.404,1.51,r,t,n),l(s,4.02,.117,d*.82,.1,.17,n5);for(let e=1;e<10;e++)l(u+d*e/10,3.525,.058,.225,.22,.11,e%2?Ex:e5);for(let e=0;e<18;e++)l(u+d*(e+.5)/18,6.01,.048,.138,.286,.12,Ex);l(u,4.08,.28,.116,.64,.18,`#29232a`),l(u,4.36,.43,.27,.16,.43,`#393039`);let f=new X(a,i);if(f.position.set(u,4.46,.55),o.add(f),c>7){l(s,7.85,.065,d-.41,2.43,.18,Ex),l(s,7.87,.174,d*.53,1.92,.18,`#c3e1eb`,r);for(let e of[-.265,0,.265])l(s+d*e,7.87,.29,.092,1.99,.11,n5)}}l(s/2,c-.05,.15,s,.17,.48,e5)},gate:function(o,s){let c=e.clone();c.repeat.set(5,3),c.needsUpdate=!0,s(0,2.77,-5.58,13.15,7.46,11.16,`#c76240`,new yf({map:c}));for(let e of[.41,1.29,2.2,3.1,3.97,5.94])s(0,e,.044,13.21,.22,.24,Ex);for(let e of[-1,1]){let c=10.41*e;for(let e of[-2.7,2.7]){let t=c+e;s(t,2.65,-5.23,1,7.5,6.1,Ex);for(let e=0;e<7;e++)s(t,e*.61+.55,-5.23,1.045,.32,6.14,Tx);s(t,.01,-5.23,1.08,1.7,6.22,t5)}let l=new wu;l.moveTo(-2.24,6.42),l.lineTo(-2.24,3.55),l.quadraticCurveTo(0,4.85,2.24,3.55),l.lineTo(2.24,6.42),l.closePath();let u=new X(new tf(l,{depth:6.1,bevelEnabled:!1}),new yf({color:Ex}));u.position.set(c,0,-8.28),u.castShadow=u.receiveShadow=!0,o.add(u),s(c,6.25,-5.26,6.65,.49,6.53,Tx),s(c,5.86,-2.04,6.48,.09,.39,e5);for(let e=-7;e<=7;e++){let n=e/7.5,r=new X(new wl(.303,.29,.18),t);r.position.set(c+2.22*n,4.38-.65*n*n,-2.09),r.rotation.z=-.53*n,o.add(r)}let d=e*4.98;s(d,1.8,.14,1.96,4.1,.16,`#302728`),r5(o,d,3.79,.23,.98,1.18,r,t,n);for(let e of[-1.2,1.2])s(d+e,1.83,.24,.44,4,.52,Tx);s(d,.14,.21,2.12,.55,.52,t5);for(let t=0;t<3;t++){let n=e*3.13+(t-1)*.42;s(n,1.76,.58,.065,3.6,.071,`#292636`);let r=new X(a,i);r.position.set(n,3.64+(t===1?.32:0),.58),o.add(r)}}for(let e of[-2.26,0,2.26])s(e,1.93,.12,1.31,1.63,.13,n5),s(e,1.93,.203,1.11,1.46,.1,`#d0f2ff`,r),s(e,1.93,.28,.073,1.43,.1,n5),s(e,1.94,.28,1.11,.079,.1,n5);r5(o,0,4.02,.16,.97,1.05,r,t,n);let l=new wu;l.moveTo(-6.83,6.5),l.lineTo(0,9.44),l.lineTo(6.83,6.5),l.closePath();let u=new X(new tf(l,{depth:11.4,bevelEnabled:!1}),new yf({color:`#d5a38a`}));u.position.z=-11.3,u.castShadow=u.receiveShadow=!0,o.add(u);for(let e of[-1,1]){let t=new X(new wl(7.9,.22,11.9),new yf({color:t5}));t.position.set(e*3.44,8.09,-5.55),t.rotation.z=-e*.401,t.castShadow=!0,o.add(t)}s(0,6.45,.17,14,.31,.6,Tx)},bulb:i}}var a5=[`w105733205`,`w105733220`,`w105733218`],o5=`#dfd6bf`,s5=`#272729`,c5=[[`ВИНЛАБ`,`#d1a189`],[`ВКУСВИЛЛ`,`#7ec27b`],[`АПТЕКИ`,`#fafafa`],[`✚ ГОРЗДРАВ`,`#c0e899`],[`БУЛОЧНАЯ`,`#ffce83`],[`BAZAR`,`#fafafa`],[`НАПИТКИ`,`#ffb365`],[`ТАБАК`,`#eae8e7`],[`ФРУКТЫ`,`#fc6c50`],[`АРБУЗЫ`,`#eef1da`],[`АВС-МЕДИЦИНА`,`#fafafa`],[`ПЯТЁРОЧКА`,`#edece8`],[`МЯСНАЯ ЛАВКА`,`#ffffff`],[`Верный`,`#ffffff`],[`универсам`,`#ffffff`]];function l5(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}var u5={sails:{wall:`#c98e69`,frame:`#316071`,w:.58,h:.7,pitch:2.78,brick:!0,band:`#a55536`},ochre:{wall:`#d9b77f`,frame:`#f9f4e8`,w:.49,h:.54,pitch:3.06,brick:!0,loggia:!0},limestone:{wall:`#e2cbaa`,frame:`#443c36`,w:.53,h:.71,pitch:2.71},apricot:{wall:`#da9873`,frame:`#faf4e7`,w:.5,h:.57,pitch:3.1,loggia:!0,brick:!0},ivory:{wall:`#d5c7aa`,frame:`#353537`,w:.54,h:.67,pitch:3.25},graphite:{wall:`#3b3c40`,frame:`#222933`,w:.65,h:.62,pitch:3.1},russet:{wall:`#b65d4a`,frame:`#f0ebe2`,w:.44,h:.53,pitch:3.26,brick:!0},panel:{wall:`#d5ccbb`,frame:`#f3eede`,w:.51,h:.52,pitch:3.12,panel:!0,loggia:!0},slab:{wall:`#dbd4c7`,frame:`#f3f3f0`,w:.51,h:.51,pitch:3.08,panel:!0,band:`#a79d8d`,loggia:!0},brick:{wall:`#dcc6a2`,frame:`#f3eee6`,w:.48,h:.54,pitch:3.18,brick:!0,loggia:!0},river:{wall:`#bd5d3e`,frame:`#413934`,w:.51,h:.51,pitch:3.08,brick:!0,band:`#f6ede0`},recess:{wall:`#dfdcd3`,frame:`#5f5953`,w:.86,h:.63,pitch:3.1,band:`#fbf7f0`},riverBase:{wall:`#e6e2d8`,frame:`#413934`,w:.51,h:.51,pitch:3.08,panel:!0},riverBack:{wall:`#ac5538`,frame:`#393331`,w:.5,h:.51,pitch:3.1,brick:!0,band:`#f4e8db`},spa:{wall:`#e3d6c3`,frame:`#534b42`,w:.63,h:.73,pitch:3.21,brick:!0,band:`#e7dac6`},tower:{wall:`#c6caca`,frame:`#8d969a`,w:.72,h:.75,pitch:2.8,band:`#6e787c`},bay:{wall:`#eee9df`,frame:`#403c3b`,w:.969,h:.61,pitch:1.28},glass:{wall:`#566875`,frame:`#b0b5b0`,w:.89,h:.81,pitch:2.7,band:`#959e9b`},gold:{wall:`#c49a5a`,frame:`#a7834b`,w:.77,h:.84,pitch:2.87,brick:!0},campus:{wall:`#f0e5d2`,frame:`#555d5f`,w:.68,h:.83,pitch:2.21,band:`#c69c70`},school:{wall:`#ddd3c4`,frame:`#626f70`,w:.74,h:.64,pitch:3.45,panel:!0},hospital:{wall:`#e1ded1`,frame:`#edf0ef`,w:.64,h:.54,pitch:3.24,panel:!0},clinic:{wall:`#e9edec`,frame:`#838f96`,w:.66,h:.58,pitch:3.1,band:`#95afb3`},facade:{wall:`#ded6c9`,frame:`#eff1ed`,w:.56,h:.58,pitch:3.13,loggia:!0},service:{wall:`#b6ad9d`,frame:`#736b5e`,w:.33,h:.27,pitch:4.25,brick:!0},garage:{wall:`#a79e8d`,frame:`#475358`,w:.85,h:.74,pitch:3.26}},d5=new Set([`r6574622`,`r6552080`,`r6575532`,`r6566123`,`r6575531`,`r6578046`]),f5=new Set([`r10017968`,`r10017969`,`r10017970`,`r14468987`]),p5={w38027550:`sails`,w1181094174:`sails`,r15878922:`sails`,w48673236:`ochre`,w48673239:`ochre`,w737356421:`limestone`,w737356422:`limestone`,w737356423:`limestone`,r14388781:`limestone`,r18971596:`ivory`,w27528620:`panel`,w27528621:`panel`,w27541252:`apricot`,w27541251:`recess`,w425286979:`panel`},m5={w38027550:`#d0a17c;#bb6547;#efdabd`,w1181094174:`#c96a46;#d99066`,r15878922:`#eed5b9;#bb6041`,r18971596:`#6d5144;#f8f4ed`,r18902758:`#36373c;#f7f5f1`,w27528620:`#a9a9a7`,w27528621:`#f0eeeb;#903932`,w27541252:`#e19a78;#ab5338;#f7eedc`,w27541251:`#e0d0b7`,w425286979:`#e0dfda`};for(let[e,t]of Object.entries(w2)){if(!u5[t.style])throw Error(`Unknown facade style `+t.style);p5[e]=t.style,m5[e]=t.colors.join(`;`)}function h5(e,t,n){return d5.has(e.parent)&&e.levels>2&&t>.38&&t<=1.65?`bay`:!e.levels||e.kind===`roof`||e.kind===`church`||e.cut===`lower`||t<1.65||e.height-e.base<2.15||[`w27528620`,`w27528621`].includes(e.parent)&&t<14&&!n?``:p5[e.parent]?p5[e.parent]:e.parent===`r17738090`||e.id===`r14388344`?`ivory`:e.id===`r14388344-p1`||e.parent===`r18902758`?`graphite`:e.parent===`r2611413`?`russet`:e.parent===`r14468985`?e.levels>=4?`gold`:`glass`:f5.has(e.parent)?e.levels>3?`tower`:`glass`:e.parent===`w523731664`?`campus`:e.parent===`w1450636830`?`school`:e.parent===`r7565015`?`clinic`:e.parent===`r17738152`?e.levels>2?`spa`:`glass`:d5.has(e.parent)&&e.levels>2?t>11.5?`riverBack`:`river`:e.kind===`school`||e.kind===`kindergarten`?`school`:e.kind===`hospital`?`hospital`:[`garage`,`garages`,`parking`].includes(e.kind)?`garage`:[`retail`,`commercial`,`office`].includes(e.kind)?`glass`:e.series?.startsWith(`1-5`)&&t<14&&!n?``:e.series?.startsWith(`1-511`)||e.material===`brick`?`brick`:e.series?.startsWith(`1-5`)||e.series?.startsWith(`II`)?`panel`:e.series?`slab`:e.kind===`apartments`?e.year&&e.year<1990?`panel`:`facade`:e.levels<2?`service`:`facade`}function g5(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function _5(e){let t=new bl(e.canvas);return t.colorSpace=ut,t.wrapS=t.wrapT=ns,t.anisotropy=8,t}function v5(e){let t=u5[e],n=g5(512,512),r=(e,t,r,i,a)=>{n.fillStyle=e,n.fillRect(t,r,i,a)};r(t.wall,0,0,512,512);for(let i=0;i<4;i++)for(let a=0;a<4;a++){let o=a*128,s=i*128,c=i*4+a;if(e===`clinic`){let e=[`#549f98`,`#cadb58`,`#89be4d`,`#f8d452`,`#369089`,`#b1cd45`,`#759b47`];for(let t=0;t<4;t++)r(e[(5*c+t*2+i*3)%7],o+t*32,s,31,127)}e===`tower`&&a%3==0&&r(`#78878f`,o,s,128,128),t.panel&&(r(`#4a443962`,o,s,1.4,128),r(`#fff9ed7a`,o+1.4,s,.9,128),r(`#3d38354d`,o,s,128,1.5),r(`#fff9ed7a`,o,s+1.5,128,.9)),t.band&&r(t.band,o,s,128,e.startsWith(`river`)?5:11),e===`riverBack`&&a===1&&r(`#e7e4db`,o+1,s,126,128),t.loggia&&a===1&&e!==`panel`&&r(e===`river`?`#ecdfc9`:`#4031261a`,o+2,s,124,128);let l=t.w*128,u=t.h*128,d=o+64-l/2,f=s+59-u/2;if(e===`recess`){let e=n.createLinearGradient(o,s,o,s+95);e.addColorStop(0,`#655e55`),e.addColorStop(.38,`#292c30`),e.addColorStop(1,`#68696a`),r(e,o+7,s+4,114,85),r(`#272728`,o+7,s+84,114,5),r(`#fbf8ef`,o+5,s+89,118,4),r(`#c5c3bd`,o+7,s+122,114,6);continue}if(e===`garage`){r(`#383d3f`,d-2,f+7,l+4,u+2),r(`#656d6a`,d,f+11,l,u-2);for(let e=0;e<u-2;e+=5)r(`#434b48`,d,f+11+e,l,1);continue}r(`#796e63`,d-2,f-2,l+4,u+5),r(`#4d4743`,d-2,f-2,l+4,3),r(t.frame,d,f,l,u);let p=e===`bay`?1:e===`campus`?2:l>105?4:l>75?3:2;for(let o=0;o<p;o++){let s=d+3+o*(l-3)/p,m=(l-3)/p-2.5,h=n.createLinearGradient(s,f+1,s+3,f+u);h.addColorStop(0,`#263744`),h.addColorStop(.14,[`#6a818e`,`#889ca7`,`#5b6c7b`,`#8497a6`][(c*7+o+i)%4]),h.addColorStop(.66,[`#394952`,`#627478`,`#596776`,`#2f3e47`,`#534f46`][(o*4+c*7)%5]),h.addColorStop(1,`#263238`),n.clearRect(s,f+2.5,m,u-5),n.globalAlpha=.34+.055*((c*5+o)%4),r(h,s,f+2.5,m,u-5),n.globalAlpha=1,r(`#e6eeef21`,s+2,f+5,1.6,u-10),e===`bay`||e.startsWith(`river`)||a===2&&e!==`glass`||r(t.frame,s,f+u*.29,m,1.8)}e===`spa`&&(n.lineWidth=5,n.strokeStyle=`#eadfcb`,n.beginPath(),n.arc(o+64,f+l*.5,l*.5,Math.PI,2*Math.PI),n.stroke(),n.fillStyle=t.wall,n.beginPath(),n.moveTo(d-3,f+l*.5),n.arc(o+64,f+l*.5,l*.5+2,Math.PI,2*Math.PI),n.lineTo(d+l+3,f-3),n.lineTo(d-3,f-3),n.closePath(),n.fill());let m=n.createLinearGradient(0,f+u,0,f+u+7);m.addColorStop(0,`#302b2188`),m.addColorStop(1,`#302b2100`),r(m,d-4,f+u,l+8,7),r(`#ebe4d8`,d-4,f+u,l+8,2)}return _5(n)}var y5={beige:`#dbc9ac`,grey:`#898884`,lightgrey:`#c1c2bd`,brown:`#815843`,white:`#eceae3`,orange:`#ce7240`,red:`#ac4b3c`,black:`#333539`,lightyellow:`#ebdba9`,yellow:`#e7bc6b`,green:`#6d8c6d`,pink:`#dfac9f`,blue:`#456c91`,wheat:`#d6bb91`,lightblue:`#a4bacd`,lighblue:`#a4bacd`},b5=new Map;function x5(e){return e=e.split(`;`)[0].trim(),e=y5[e]||e,b5.has(e)||b5.set(e,new J(e)),b5.get(e)}var S5=class{mod=[];info;pos=[];colors=[];uv=[];idx=[];vertex(e,t,n=0,r=0,i=1){let a=x5(t);this.info&&this.mod.push(...this.info),this.pos.push(...e),this.colors.push(a.r*i,a.g*i,a.b*i),this.uv.push(n,r)}quad(e,t,n,r,i,a=1,o=1,s=1,c=0,l=0){let u=this.pos.length/3;this.vertex(e,i,c,l,s),this.vertex(t,i,c,o),this.vertex(n,i,a,o),this.vertex(r,i,a,l,s),this.idx.push(u,u+1,u+2,u,u+2,u+3)}tri(e,t,n,r){let i=this.pos.length/3;this.vertex(e,r),this.vertex(t,r),this.vertex(n,r),this.idx.push(i,i+1,i+2)}bake(e,t,n,r=!0){if(!this.idx.length)return null;let i=new mo;i.setAttribute(`position`,new Y(this.pos,3)),i.setAttribute(`color`,new Y(this.colors,3)),i.setAttribute(`uv`,new Y(this.uv,2)),this.mod.length&&i.setAttribute(`moduleData`,new Y(this.mod,4)),i.setIndex(this.idx),i.computeVertexNormals(),i.computeBoundingSphere();let a=new X(i,t);return a.castShadow=r,a.receiveShadow=!0,a.name=n,e.add(a),a}};function C5(e,t){if(![`r6544957`,`r6566123`].includes(e.id)||Math.abs(t.dz)<.9)return[t];let n=t.length,r=n>6.1&&n<6.6?[`recess`,`river`]:n>9.8&&n<10.4?[`river`,`bay`,`river`]:n>4.95&&n<5.3||n>9.4&&n<9.8?[`river`,`recess`]:[];if(!r.length)return[t];t.dz>0&&r.reverse();let i=n/r.length;return r.map((e,n)=>({...t,feature:e,length:i,x:t.x+i*n*t.dx,z:t.z+i*n*t.dz}))}function w5(e,t){let[n,r]=e,i=t[0]-n,a=t[1]-r,o=Math.hypot(i,a);return{x:n,z:r,dx:i/o,dz:a/o,length:o}}function T5(e,t,n,r=0){return[e.x+e.dx*t+e.dz*r,n,e.z+e.dz*t-e.dx*r]}function E5(e,t,n,r,i,a,o,s=.025){e.quad(T5(t,n,a,s),T5(t,n,i,s),T5(t,r,i,s),T5(t,r,a,s),o)}function Q(e,t,n,r,i,a,o,s,c=.01){let l=n-i/2,u=n+i/2,d=r-a/2,f=r+a/2,p=T5(t,l,d,c),m=T5(t,u,d,c),h=T5(t,u,f,c),g=T5(t,l,f,c),_=T5(t,l,d,o),v=T5(t,u,d,o),y=T5(t,u,f,o),b=T5(t,l,f,o);e.quad(_,b,y,v,s),e.quad(p,g,b,_,s),e.quad(v,y,h,m,s),e.quad(b,g,h,y,s),e.quad(p,_,v,m,s),e.quad(m,h,g,p,s)}function e7(e,t){let{f:n,lo:r,n:i,floors:a,rise:o,style:s,doors:c}=t,l=u5[s],u=n.length/i;if(!(s===`garage`||n.length<.9)){if(s===`recess`)for(let t=0;t<a;t++)Q(e,n,u*.5,r+(t+.29)*o,u*.94,.07,.13,`#f2eee4`);else{if(n.length>14){let t=r+a*o;Q(e,n,.13,r+a*o*.5,.103,a*o,.137,`#8b8f8d`),Q(e,n,.111,r+a*o*.5,.036,a*o,.14,`#bfc1be`);for(let i=r+.38;i<t;i+=2.75)Q(e,n,.13,i,.13,.053,.157,`#656966`)}for(let t=0;t<i;t++){let i=u*(t+.5);for(let d=0;d<Math.min(8,a);d++){let a=r+d*o,f=u*l.w,p=o*l.h,m=a+69/128*o,h=m-p*.5;if(d===0&&c.some(e=>Math.abs(i-e)<1.45))continue;let g=s===`bay`?.041:.112,_=s===`bay`?.051:.125,v=s===`bay`?.017:.038,y=s===`bay`?`#bcbab5`:`#cdc9bd`;if(Q(e,n,i,h-.037,f+g,.063,_,y,-.035),E5(e,n,i-f*.5-v*.5,i-f*.5+v*.5,m+p*.5,h,l.frame,.019),E5(e,n,i+f*.5-v*.5,i+f*.5+v*.5,m+p*.5,h,l.frame,.019),E5(e,n,i-f*.5-v,i+f*.5+v,m+p*.5+.023,m+p*.5-.019,l.frame,.019),d<3&&u>1.6&&E5(e,n,i-f*.5-g*.5,i+f*.5+g*.5,h-.057,h-.068,`#6e6961`,_+.002),s===`spa`&&d>0&&u>1.7){Q(e,n,i,h+.43,f+.13,.045,.24,`#4b4740`,.18);for(let t=-4;t<=4;t++)Q(e,n,i+t*f/8,h+.2,.022,.46,.21,`#413b35`,.18)}if(l.loggia&&d>0&&t%4==1&&n.length>8){let t=a+.07,r=l.wall===`#be6f4d`?`#e7d7bc`:`#bcbcaf`;Q(e,n,i,t,u*.9,.17,.85,`#b8b7ac`),Q(e,n,i,t+.55,u*.9,.89,.86,r,.78),Q(e,n,i,t+1.08,u*.9,.055,.88,`#4f5552`,.79);for(let r of[-.44,0,.44])Q(e,n,i+u*r,t+.975,.045,.24,.86,`#4f5552`,.8);for(let a of[-.445,.445])Q(e,n,i+u*a,t+.49,.068,.91,.8,r)}}}}}}function t7(e,t,n,r,i,a){let o=a?3.05:1.55;if(Q(e,n,r,i+1.14,o+.68,2.63,.18,`#8d897c`),Q(e,n,r,i+1.1,o+.12,2.28,.22,`#323e41`),Q(e,n,r,i+1.1,o,2.18,.25,`#4b5855`),!a){Q(e,n,r-.2,i+1.47,.77,1.22,.27,`#263843`),Q(e,n,r-.2,i+1.5,.77,.045,.29,`#b1b3a7`),Q(e,n,r+.275,i+1.05,.055,2.09,.28,`#242c2d`),Q(e,n,r-.88,i+1.34,.15,.325,.24,`#272d30`);for(let t of[r-.598,r+.196])Q(e,n,t,i+1.47,.026,1.26,.288,`#172124`);for(let t of[i+.85,i+2.09])Q(e,n,r-.2,t,.82,.027,.29,`#78807b`);Q(e,n,r-.2,i+.24,.94,.17,.264,`#828687`),Q(e,n,r-.47,i+2.11,.26,.081,.312,`#989c99`),Q(e,n,r-.39,i+2.181,.39,.023,.328,`#363a37`),Q(e,n,r+.147,i+1.14,.074,.361,.303,`#1b2326`);for(let t of[1.02,1.28])Q(e,n,r+.157,i+t,.039,.035,.361,`#a1a9a8`);Q(e,n,r+.157,i+1.15,.038,.295,.36,`#c3cac8`,.32);for(let t=0;t<3;t++)for(let a=0;a<4;a++)E5(e,n,r-.939+t*.045,r-.909+t*.045,i+1.365-a*.04,i+1.337-a*.04,`#b2b2ac`,.243);E5(t,n,r-.933,r-.822,i+1.437,i+1.398,`#92ca9c`,.245);for(let e of[i+.89,i+1.54]){let i=(t,i)=>T5(n,r+t,e+i,.277);t.quad(i(-.584,0),i(-.584,.52),i(.185,.52),i(.185,0),`#a8a5a1`,1,1,.27)}for(let t of[-1.05,1.05])Q(e,n,r+t,i+2.32,.078,.33,.095,`#565854`),Q(e,n,r+t,i+2.455,.078,.076,1.165,`#4a5152`);let a=i+2.425;Q(e,n,r,a+.022,.69,.062,.834,`#464744`,.515),t.quad(T5(n,r-.31,a-.012,.53),T5(n,r-.31,a-.012,.803),T5(n,r+.31,a-.012,.803),T5(n,r+.31,a-.012,.53),`#ffffe6`),Q(e,n,r,i-.144,o+1.5,.418,1.335,`#89877f`),Q(e,n,r,i+.148,o+.75,.042,.948,`#a6a59c`),Q(e,n,r,i+.177,o+.51,.018,.733,`#313935`)}Q(e,n,r,i+2.54,o+1.32,.17,1.65,`#aaa99d`),Q(e,n,r,i+2.59,o+1.38,.085,1.69,`#525e5c`),Q(e,n,r,i+.065,o+1.12,.15,1.03,`#9f9c8e`)}function n7(e,t,n,r,i,a){let o=n.flat(),s=Td.triangulateShape(n[0].map(e=>new G(...e)),n.slice(1).map(e=>e.map(e=>new G(...e)))),c=n[0].map((e,t,n)=>w5(e,n[(t+1)%n.length])).sort((e,t)=>t.length-e.length)[0],l=e=>e[0]*c.dz-e[1]*c.dx,u=o.map(l),d=Math.min(...u),f=Math.max(...u),p=(d+f)/2,m=e=>[e[0],r+i*(1-(t.roof===`skillion`?l(e)-d:Math.abs(l(e)-p)*2)/(f-d||1)),e[1]],h=e=>[e[0],r,e[1]];function g(e,t){let n=(p-l(e))/(l(t)-l(e));return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]}for(let[n,r,c]of s){let s=[o[c],o[r],o[n]];if(i===0||t.roof===`skillion`)e.tri(m(o[c]),m(o[r]),m(o[n]),a);else for(let t of[-1,1]){let n=[];s.forEach((e,r)=>{let i=s[(r+1)%3],a=t*(l(e)-p),o=t*(l(i)-p);a>=0&&n.push(e),a*o<0&&n.push(g(e,i))});for(let t=2;t<n.length;t++)e.tri(m(n[0]),m(n[t-1]),m(n[t]),a)}}if(i>0)for(let t of n)t.forEach((n,r)=>{let i=t[(r+1)%t.length];if((l(n)-p)*(l(i)-p)<0){let t=g(n,i);e.quad(h(n),m(n),m(t),h(t),a),e.quad(h(t),m(t),m(i),h(i),a)}else e.quad(h(n),m(n),m(i),h(i),a)});return s}function r7(e,t,n){let r=function(e,t,n){let r=new ci;r.name=`Уличные фасады · 2026`,e.add(r);let i=new wl,a=new ar,o=new J,s=new yf({roughness:.87}),c=new yf({metalness:.41,roughness:.085,envMapIntensity:1.24}),l=new yf({metalness:.19,roughness:.12,envMapIntensity:1.05}),u=new yf({map:function(){let e=document.createElement(`canvas`);e.width=512,e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#242426`,t.fillRect(0,0,512,1024),t.font=`bold 49px Arial`,t.textAlign=`center`,t.textBaseline=`middle`,c5.forEach(([e,n],r)=>{r>=12&&(t.fillStyle=`#ba1522`,t.fillRect(0,64*r,512,64)),t.fillStyle=n,t.shadowColor=n,t.shadowBlur=3,t.fillText(e,256,64*r+34,487)});let n=new bl(e);return n.colorSpace=ut,n.anisotropy=8,n}(),roughness:.51});u.emissiveMap=u.map;let d=new yf({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#877d6f`,t.fillRect(0,0,512,512);for(let e=-1;e<17;e++)for(let n=0;n<32;n++){let r=e*32+n%2*16,i=172+Math.floor(14*Math.sin(e*237.21+n*856.41));t.fillStyle=`rgb(`+i+`,`+(i-11)+`,`+(i-27)+`)`,t.fillRect(r,n*16,31,15),t.fillStyle=`#f0d9b855`,t.fillRect(r,n*16,30,1)}let n=t.getImageData(0,0,512,512);for(let e=0;e<n.data.length;e+=4){let t=17*Math.sin(e*e*.025);for(let r=0;r<3;r++)n.data[e+r]+=t}t.putImageData(n,0,0);let r=new bl(e);return r.colorSpace=ut,r.wrapS=r.wrapT=ns,r.anisotropy=8,r}(),roughness:.88}),f=new Map(t.map(e=>[e.id,e])),p=new Map,m=new ci,h=new yf({roughness:.2,metalness:.25,color:9549507,opacity:.21,transparent:!0,depthWrite:!1}),g=Math.hypot(96.834,21.192),_=Math.round(g/2.5),v=g/_,y=new vc(i,s,_*10),b=new vc(i,h,_);m.position.set(267.795,0,-1787.426),m.rotation.y=-Math.atan2(21.192,96.834),m.name=`Берзарина · прозрачный экран`,m.add(y,b),r.add(m);let x=0;for(let e=0;e<_;e++){let t=(e+.5)*v,r=n(267.795+96.834*t/g,-1787.426+21.192*t/g);function i(e,t,n,i,s,c,l){y.setMatrixAt(x,a.makeScale(i,s,c).setPosition(e,r+t,n)),y.setColorAt(x++,o.set(l))}b.setMatrixAt(e,a.makeScale(v-.05,5.02,.038).setPosition(t,r+2.91,0)),i(t,.16,0,v,.57,.31,`#948d81`),i(t-v/2,2.73,0,.116,5.56,.174,`#8d9393`);for(let e of[.48,2.03,3.72,5.4])i(t,e,0,v,.068,.124,`#a5a6a3`);i(t-v/2,1.02,-1.35,.061,2.1,.062,`#235444`);for(let e of[.12,1.21,2.03])i(t,e,-1.35,v,.043,.044,`#38624c`)}y.castShadow=y.receiveShadow=!0;let S=new vc(new rf(1,0),new Sf,1440),C=0;for(let[e,t,r]of[[604.46,-1716.4,4.62],[607.83,-1714.85,4.31]]){let i=n(e,t);for(let n=0;n<720;n++){let s=n/720,c=n*2.39996,l=.68*(1-s*s)*(.7+.21*Math.cos(7*c));S.setMatrixAt(C,a.makeScale(.145-.082*s,.36-.17*s,.146-.08*s).setPosition(e+l*Math.cos(c),i+.52+s*(r-.65),t+l*Math.sin(c))),S.setColorAt(C++,o.set(n%3?`#375429`:`#526e37`).multiplyScalar(.76+.48*Math.abs(Math.cos(c*2.5))))}}S.castShadow=S.receiveShadow=!0,r.add(S);let w=i5(),T=new So,E=_6(e,T),D=c.clone(),O={value:0};D.onBeforeCompile=e=>{Object.assign(e.uniforms,E.uniforms,{late:O}),e.vertexShader=`varying vec4 mirrorPoint; varying vec3 pane; uniform mat4 fromRiver;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
     vec4 projected=modelMatrix*instanceMatrix*vec4(transformed,1.);
     mirrorPoint=fromRiver*projected;
     pane=(instanceMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`varying vec4 mirrorPoint; varying vec3 pane; uniform sampler2D reflection; uniform float reflectWeight,late;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
     vec2 samplePoint=mirrorPoint.xy/max(mirrorPoint.w,.001)*.5+.5;
     vec3 viewRay=normalize(vViewPosition);
     float incidence=clamp(dot(viewRay,normal),0.,1.);
     float strength=.32+.56*pow(1.-incidence,3.);
     float visible=step(.0,mirrorPoint.w)*step(.0,min(samplePoint.x,samplePoint.y))*step(max(samplePoint.x,samplePoint.y),1.);
     vec3 bounced=texture2D(reflection,clamp(samplePoint,.0,1.)).rgb;
     vec2 inside=pane.xy-vec2(dot(viewRay,normalize(dFdx(vViewPosition))),viewRay.y)*.7;
     float bulbs=smoothstep(.88,.96,cos(inside.x*5.1))*smoothstep(.92,.99,cos(inside.y*8.1))*smoothstep(2.45,2.7,inside.y);
     float rows=smoothstep(.73,.99,sin(inside.y*14.))*(1.-smoothstep(1.6,2.,inside.y));
     vec3 light=vec3(1.,.65,.32)*(.12+.48*late)*(.07+bulbs*4.+rows*.23);
     outgoingLight=mix(outgoingLight*.52+light,bounced*vec3(.87,.93,.91),reflectWeight*visible*strength);
     #include <opaque_fragment>`)};let k=a5.map((e,t)=>new yf({map:function(e){let t=document.createElement(`canvas`),n=t.width=4096,r=t.height=144,i=t.getContext(`2d`),a=81+e*790;function o(){return(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296}function s(e,t,n,r,a){i.fillStyle=a,i.beginPath(),i.ellipse(e,t,n,r,0,0,6.29),i.fill()}function c(e,t,n,r,a,o){i.strokeStyle=o,i.lineWidth=a,i.beginPath(),i.moveTo(e,t),i.lineTo(n,r),i.stroke()}let l=i.createLinearGradient(0,0,0,78);l.addColorStop(0,`#529ec5`),l.addColorStop(1,`#e7e4c9`),i.fillStyle=l,i.fillRect(0,0,n,r);for(let e=0;e<90;e++){let e=o()*n,t=o()*45;for(let n=0;n<20;n++)s(e+o()*100,t+o()*8,6+o()*33,1+o()*6,`#faf3e532`)}function u(e,t,a,s){i.fillStyle=s,i.beginPath(),i.moveTo(0,r);for(let r=0;r<=n;r+=2)i.lineTo(r,e+t*(.52*Math.sin(r*.024+a)+.32*Math.sin(r*.054-a)+.16*Math.cos(r*.106+a)+.072*o()));i.lineTo(n,r),i.fill()}u(44,17,e*11,`#768a98`),u(53,15,5,`#506a76`),u(62,12,10,`#3c674f`),u(69,12,20,`#60884e`),u(79,11,37,`#94b15d`),u(90,15,32,`#759942`),u(108,11,50,`#526f36`);for(let e=0;e<4100;e++){let e=o()*n,t=76+o()*59;c(e,t,e+o()*12,t-1,.3+o()*2,o()>.5?`#daca6544`:`#12362940`)}function d(e,t,n,r=!1){if(c(e,t,e,t-n,n*.055,`#493f2b`),r)for(let r=0;r<19;r++){let i=t-n+n*r*.044;for(let t of[-1,1])c(e,i,e+t*n*(.018+.01*r+o()*.055),i+n*(.08+o()*.08),.065*n,t===1?`#264937`:`#365d38`)}else for(let r=0;r<50;r++){let r=o()*6.28,i=o()*.29*n;s(e+i*Math.cos(r),t-n*.77+i*Math.sin(r),n*(.038+.13*o()),n*(.042+.09*o()),[`#254934`,`#416534`,`#4d7935`,`#5a8738`,`#769742`][Math.floor(o()*5)])}}function f(e,t,n){let r=i.createLinearGradient(0,t,0,t+34);r.addColorStop(0,`#a2c3cc`),r.addColorStop(.38,`#6197b3`),r.addColorStop(1,`#234f66`),i.fillStyle=r,i.beginPath(),i.ellipse(e,t+16,n,20,0,0,6.29),i.fill();for(let r=0;r<440;r++){let r=o()*2-1,i=t+15+(o()-.5)*35*Math.sqrt(1-r*r);c(e+r*n,i,e+r*n+2+o()*19,i,.15+o()*1.2,o()>.45?`#dfe7da7e`:`#2f695576`)}for(let r=0;r<48;r++){let i=o()*2-1;s(e+i*n,t+16+19*Math.sqrt(1-i*i)+o()*5,o()*15+2,2+o()*5,[`#656d5d`,`#aaa690`,`#6c8048`][r%3])}}function p(e,t,n,r){i.save(),i.translate(e,t),i.scale(n*r,n),i.lineCap=`round`,s(0,0,17,2,`#23382699`);for(let e of[-1,1])for(let t of[-1,1]){let n=e*9+t*1.7;c(n,-18,n-e*2+t*1.4,-9,2.5,`#725039`),c(n-e*2+t*1.4,-9,n+t*2,0,1.4,`#412e25`)}if(s(0,-19,13,6.5,`#825633`),s(0,-17,10,3,`#a47447`),s(-11,-20,2,4,`#e4ca99`),c(9,-17,14,-31,5.5,`#80512f`),c(12,-16,16,-28,1.7,`#dfbf8d`),s(16,-31,5,3.5,`#714326`),c(17,-31,22,-29,3,`#855e3e`),s(22,-29,1.2,1,`#251f18`),s(17,-32,.8,.7,`#141814`),c(15,-33,10,-36,2,`#5c3e23`),n>1)for(let e of[-1,1])c(15,-33,13+e*5,-40,1.2,`#654b35`),c(13+e*5,-40,16+e*8,-46,1.1,`#654b35`),c(13+e*5,-40,14+e*3,-46,.9,`#654b35`);i.restore()}for(let t=0;t<325;t++)d(o()*n,58+o()*15,4+o()*22,e===0||o()>.7);for(let e=0;e<6;e++)f(e*800+120,70+o()*22,150+o()*120);for(let t=0;t<100;t++){let t=o()*n;e===1&&t>1280&&t<2030||d(t,89+o()*34,o()*38+12,e===0||o()>.7)}if(e===1){i.save(),i.translate(635,0),f(966,80,196);for(let e=0;e<38;e++)s(830+o()*250,55+o()*27,10+o()*26,5+o()*15,e%2?`#696e66`:`#84877d`);for(let e=0;e<45;e++){let t=953+o()*56;c(t,58,t+4+o()*14,92+o()*5,1+o()*2,e%3?`#b3c6c8`:`#e2e5db`),s(t+10,94+o()*4,10,2,`#e2f1e955`)}p(1140,114,.82,1),p(1201,114,1.07,-1),i.restore(),f(2410,68,324);for(let e=0;e<16;e++)d(3530+o()*566,116,84+o()*50)}else{for(let e=0;e<5;e++)p(480+e*670+o()*65,111,.75+o()*.4,e%2?-1:1);if(e===2)for(let e=0;e<90;e++)d(o()*n,110,44+o()*55)}for(let e=0;e<n;e+=128)c(e,0,e,r,2,`#3533308e`),c(e+2,0,e+2,r,1,`#f0e8c844`),s(e+68,23,2.5,2.6,`#303330`),c(e+68,26,e+68,28+o()*18,2,`#332e2333`);for(let e=0;e<9200;e++)s(o()*n,r-o()**3*32,o()*11,o()*6,o()<.5?`#9689788e`:`#645f584b`);let m=i.getImageData(0,0,n,r);for(let e=0;e<m.data.length;e+=4){let t=(o()-.5)*28;for(let n=0;n<3;n++)m.data[e+n]+=t}i.putImageData(m,0,0);let h=new bl(t);return h.colorSpace=ut,h.anisotropy=8,h}(t),roughness:.95}));function A(e,t,m,h){let g=f.get(e);if(!g||!g.ring[t]||!g.ring[m])return;let _=g.ring[t],v=g.ring[m],y=v[0]-_[0],b=v[1]-_[1],x=Math.hypot(y,b);if(x<1)return;let S=p.get(e);S||p.set(e,S=new Set);for(let e=m;e!==t;e=(e+1)%g.ring.length)S.add(e);let C=new ci;C.name=e+` · `+h;let O=n(...g.origin),A=g.height;C.position.set(_[0],O,_[1]),C.rotation.y=-Math.atan2(b,y),r.add(C);let j=(e,t)=>[_[0]+(y*e-b*t)/x,_[1]+(b*e+y*t)/x],ee=new Map;function M(e,t,n,r,i,a,o,c=s){r<=0||i<=0||(ee.has(c)||ee.set(c,[]),ee.get(c).push([e,t,n,r,i,a,o]))}function N(e,t,n,r,i=.28,a=.43){let o=new af(n,a),s=o.getAttribute(`uv`);for(let t=0;t<4;t++)s.setY(t,1-(e+.98-.96*s.getY(t))/16);let c=new X(o,u);c.position.set(t,r,i),c.receiveShadow=!0,C.add(c)}function P(e,t=0,r=0){let i=Math.ceil(x/2),a=[],o=[],s=[];for(let c=0;c<=i;c++){let l=c*(x+t+r)/i-t,[u,d]=j(l,0),f=h===`wall`?e:Math.min(e,(.23*(u-407.715)-1747.578-d-3.73)*x/(y+.23*b));for(let e of[0,Math.max(0,f)]){let t=j(l,e);a.push(l,n(...t)-O+.139,e),o.push((t[0]+t[1]*.214)/3.272,(t[1]-t[0]*.214)/3.272)}let p=c*2;c<i&&s.push(p,p+1,p+2,p+2,p+1,p+3)}let c=new mo;c.setAttribute(`position`,new Y(a,3)),c.setAttribute(`uv`,new Y(o,2)),c.setIndex(s),c.computeVertexNormals();let l=new X(c,d);l.receiveShadow=!0,C.add(l)}if(h===`gatehouse`)C.translateX(x*.5),w.gate(C,M);else if(h===`arcade`){let t=e===`w112957611`?5:3;for(let e=0;e<t;e++){let r=x*(e+.5)/t,i=Math.min(-1,n(...j(r,0))-O-.65);M(r,i/2,-.135,x/t,-i,.24,`#754536`)}w.face(C,x,A,M,t)}else if(h===`wall`){let t=Math.ceil(x/3.1);for(let r=0;r<t;r++){let i=r*x/t,a=(r+1)*x/t,o=n(...j((i+a)*.5,0))-O,s=Math.max(A,o+3.08),c=new af(a-i,s-o+.06),l=c.getAttribute(`uv`);for(let e=0;e<4;e++)l.setX(e,(l.getX(e)?a:i)/x);let u=new X(c,k[a5.indexOf(e)]);u.position.set((i+a)/2,(s+o-.06)*.5,.061),u.receiveShadow=u.castShadow=!0,C.add(u),M(i,s*.5+o*.5,.064,.018,s-o,.022,`#665f56`),M((i+a)/2,s,.015,a-i,.077,.21,`#526069`),M((i+a)/2,o-.34,-.04,a-i,.8,.18,`#88837b`)}P(3.42)}else if(h===`depots`){let e=Math.round(x/5.1),t=x/e;M(x/2,1.31,-.13,x,4.04,.25,`#e1dcd6`),M(x/2,3.32,0,x,.1,.38,`#604949`);for(let n=0;n<e;n++){let e=t*(n+.5);if(n%3==1)M(e,2.18,.025,1.21,.33,.11,`#464947`,c);else{for(let t of[-1,1])M(e+t*.812,1.49,.033,1.601,2.82,.077,`#942f35`);M(e,2.97,.09,3.39,.13,.27,`#aeb3b3`);for(let t of[-.14,.14])M(e+t,1.31,.09,.04,.17,.055,`#343333`)}}}else if(h===`school`||h===`annex`){let e=h===`annex`,t=e?`#f0ede3`:`#54565a`,n=Math.round(x/6.8),r=x/n,i=(A-.9)/4;M(x/2,A/2-.55,-.18,x,A+1.1,.3,t),M(x/2,A,.035,x,.15,.38,`#abafb4`);for(let t=0;t<n;t++){let n=(t+.5)*r,a=e?`#e7e3dc`:t===1||t===4?`#00aabd`:`#e04c26`;e&&t===0&&M(.47,A*.5,.05,.93,A,.17,`#e45424`);for(let t=0;t<4;t++){let o=.35+(t+.5)*i,s=r*.77;M(n,o,-.002,s+.46,2.85,.07,a),M(n,o,.06,s,2.32,.13,`#3f505f`,c);for(let e=0;e<=6;e++)M(n-s/2+s*e/6,o,.145,e%3?.038:.09,2.32,.06,`#dadad7`);for(let e of[-1.16,.55,1.16])M(n,o+e,.15,s,.057,.084,`#dddcd7`);for(let e of[-1,1])M(n+e*(s/2+.116),o,.105,.224,2.78,.255,a);for(let e of[-1,1])M(n,o+e*1.29,.125,s,.25,.3,a);M(n,o-1.18,.17,s,.035,.37,`#8d9395`),M(n,o-i*.5,.002,r,.027,.1,e?`#b5b1a5`:`#343639`),M(n-r*.5,o,.002,.026,i,.1,e?`#b5b1a5`:`#343639`)}}}else if(h===`butcher`||h===`grocer`){let e=h===`butcher`,t=`#ba1522`,n=`#f1f0ec`;M(x/2,1.37,-.145,x,4.45,.25,n),M(x/2,.13,.02,x,.73,.12,`#d67636`),M(x/2,3.17,.22,x,.94,.54,t),M(x/2,3.7,.1,x,.09,.75,`#828485`);let r=e?6:9,i=x/r;for(let a=0;a<r;a++){let r=i*(a+.5),o=e?a===4:a===3||a===4;M(r,1.53,.046,i-.22,2.24,.108,`#38444a`,c),e&&!o&&M(r,1.03,.122,i-.25,1.19,.048,t);for(let e of[-.5,0,.5])M(r+e*(i-.22),1.55,.153,.063,2.32,.112,n);for(let e of[.44,1.61,2.24,2.64])M(r,e,.15,i-.2,.06,.1,n);o&&M(r+.136,1.3,.23,.034,.62,.061,`#bdc3bc`)}if(e){N(12,x/2,9.9,3.19,.5,.84),M(1.6,5.26,0,.044,3.25,.044,`#636568`);for(let e of[6.7,6.4,6.2])M(1.6,e,0,1.15,.028,.03,`#85878a`)}else{N(13,x*.4,9,3.23,.5,.89),N(14,x*.73,3.97,3.21,.5,.45);for(let[e,t]of[[.92,.31],[.31,.92]])M(x-1.03,3.15,.54,e,t,.19,`#38da5e`);for(let e=0;e<4;e++)M(x*.435,.4-e*.122,.82+e*.281,5.6,.14,1.55,`#a8a193`);let e=new X(new wl(6.35,.14,1.63),s);e.position.set(14.15,.18,1.1),e.rotation.z=-.073,e.castShadow=e.receiveShadow=!0,C.add(e);for(let e=0;e<8;e++)M(11+e*.89,.88-e*.066,1.92,.05,1.05,.05,`#979ea2`);for(let e of[.92,1.2]){let t=new X(new wl(6.35,.05,.05),s);t.position.set(14.15,e,1.92),t.rotation.z=-.073,C.add(t)}}}else{let e=h===`main`,t=h===`dark`,r=h===`rear`,i=Math.max(1,Math.round(x/(e?3.33:t?3.03:r?3.05:h===`link`?3.24:3.72))),a=x/i,o=e?4.12:t?4.47:r?3.9:h===`podium`?5.23:Math.min(A,3.66),s=e?24:t||r?21:0,u=t?`#403f45`:r?`#dac6aa`:e?o5:h===`shop`?`#646260`:`#ece9de`;M(x/2,A/2-1,-.16,x,A+2,.25,u),M(x/2,-.33,.021,x,1.84,.15,`#595854`);let d=[0,0,1,1,1,2,2,3,3,4,4,5,5,6,7,8];for(let u=0;u<i;u++){let f=a*(u+.5),p=a*(e?.65:h===`link`?.38:t?.57:.53),m=e||h===`shop`,g=n(...j(f,0))-O+.16,_=m?a*.76:a*.49,v=g+(m&&u%2?.24:0),y=o-(m?.67:.24);M(f,(y+v)/2,.045,_+.23,y-v+.16,.17,s5);let b=m?3:2;for(let t=0;t<b;t++){let n=f-_/2+_*(t+.5)/b;M(n,(y+v)/2,.145,_/b-.048,y-v-.08,.023,[`#797771`,`#4b5353`,`#53605c`][(t+u)%3],e?D:u%3==0?l:c),(t+u)%3==0&&M(n,y-.53,.176,_/b-.04,.032,.04,s5)}if(u%2==0&&(M(f+.18,g+1.16,.23,.036,.54,.057,`#b59b78`),M(f,y-.1,.49,_+.23,.06,1.05,`#686866`)),m?(M(f,o-.38,.06,_+.23,.72,.24,`#28292a`),(e||u===Math.floor(i/2))&&N(e?d[Math.min(15,u)]:11,f,_+.22,o-.36)):(h===`podium`&&u===1||h===`link`&&u===3)&&(M(f,o-.47,.086,_+1.39,.61,.24,`#313133`),N(10,f,_+1.36,o-.47)),!s)continue;let x=(A-o)/s;if(e&&(u%5==3||u===i-1)){let e=f+.37*a;M(e,(A+o)/2,.052,.38*a,A-o,.12,`#646467`);for(let t=0;t<10;t++)M(e+(t-4.5)*.1,(A+o)/2,.121,.037,A-o,.049,`#414147`)}M(f,(A+o)/2,.036,p+.15,A-o,.115,t?`#292a32`:`#383738`),(t||r)&&(u%2==0||u===i-1)&&M(u*a+.095,(A+o)/2,.089,a*.36,A-o,.18,t?`#efefec`:`#e8d8bc`);for(let t=0;t<s;t++){let n=o+x*t,i=p-.09,a=x*(e?.72:r?.67:.61),s=n+x*.57,d=(u*57+t*37+u*t*3)%17<4;if(M(f,s,.108,i,a,.035,[`#505661`,`#858885`,`#46525b`,`#878179`,`#646766`][(t*17+u*37)%5],d?l:c),M(f+.083,s,.139,.066,a,.05,s5),M(f,s-a/2,.173,i+.19,.086,.22,`#4a4947`),e){if(t<10&&(u%4!=1||t%3!=1)){let e=f-i*.27;M(e,n+.22,.32,.94,.63,.48,`#393939`);for(let t=0;t<6;t++)M(e,n-.04+.098*t,.59,1.02,.049,.11,`#737474`)}if(t<8)for(let e=0;e<8;e++)M(f,n+.032+e*.083,.15,i+.1,.036,.074,`#595858`)}}}if(e){T.setFromNormalAndCoplanarPoint(new K(-b/x,0,y/x),C.position),T.constant-=.157;let e=x-2.1,t=1.68,r=n(...j(e,t))-O+.14,i=new X(new El(1.17,.41,12),new yf({color:0xbf2923,side:2}));i.position.set(e,r+2.35,t),i.castShadow=i.receiveShadow=!0,C.add(i),M(e,r+1.23,t,.045,2.46,.045,`#9b9994`),M(e,r+.38,t,1.92,.73,.79,`#7c6a50`);let a=[0xcd783c,5862195,0xbb3c1d,0xccae52].map(e=>new yf({color:e})),o=new sf(.095,7,5);for(let n=0;n<4;n++){M(e-.69+n*.46,r+.819,t,.44,.18,.66,`#41392c`);for(let t=0;t<6;t++){let i=new X(o,a[n]);i.position.set(e-.79+n*.46+t%2*.19,r+.931,1.48+Math.floor(t/2)*.2),i.receiveShadow=i.castShadow=!0,C.add(i)}}N(9,e,1.86,r+.42,2.0949999999999998)}if(s>0)for(let n=e?3:4;n<s;n+=e?4:r?2:5){let e=o+(A-o)*n/s;M(x/2,e,.164,x,.26,.28,t?`#f0efed`:o5)}if(M(x/2,A-.19,.11,x,.37,.32,e||t?`#2f3034`:`#e2dccf`),h===`link`||h===`podium`){M(x/2,A+.24,-.11,x,.73,.17,`#434345`);for(let e=0;e<10;e++)M(x/2,A-.1+.076*e,.011,x,.046,.1,`#29292b`)}e&&P(10,0,.77),h===`link`&&P(16,.74,.06),h===`podium`&&P(16,0,2.34),t&&x>40&&P(12,2.21,0)}for(let[e,t]of ee){let n=new vc(i,e,t.length);t.forEach(([e,t,r,i,s,c,l],u)=>{n.setMatrixAt(u,a.makeScale(i,s,c).setPosition(e,t,r)),n.setColorAt(u,o.set(l))}),e===D&&(n.computeBoundingBox(),C.updateWorldMatrix(!0,!1),E.surfaces.push(n)),n.receiveShadow=!0,n.castShadow=e===s||h===`arcade`||h===`gatehouse`,C.add(n)}}return A(`r17738093`,11,3,`main`),A(`r17738094`,0,5,`link`),A(`r17738091`,1,13,`podium`),A(`r14388344-p1`,0,4,`dark`),A(`r14388344-p1`,4,3,`dark`),A(`r14388344`,7,6,`rear`),A(`r14388344`,8,7,`rear`),A(`r14388344`,9,8,`rear`),A(`w301874546`,5,4,`shop`),A(`w301874546`,3,2,`shop`),A(`r15878920`,3,2,`gatehouse`),A(`w112957611`,1,0,`arcade`),A(`w112957597`,1,0,`arcade`),A(`w1463787916`,3,2,`depots`),A(`w301874547`,0,7,`butcher`),A(`w301874547`,6,5,`grocer`),A(`w109065613`,9,8,`school`),A(`w109065613`,8,7,`school`),A(`w109065613`,0,9,`school`),A(`w109065613`,7,6,`annex`),A(a5[0],0,4,`wall`),A(a5[1],0,3,`wall`),A(a5[2],0,3,`wall`),{reflect:E.update,specific:(e,t,n)=>p.has(e.id)&&p.get(e.id).has(e.ring.findIndex(e=>e[0]===t&&e[1]===n)),update:e=>{w.bulb.emissive.setRGB(e?2.65:.12,e?1.71:.09,e?.67:.045),O.value=+e,l.emissive.setRGB(e?1.65:0,e?.86:0,e?.34:0),u.emissive.setScalar(e?2.15:.32)}}}(e,t.buildings,n),i=function(e,t){let n={value:function(){let e=l5(712),t=new Uint8Array(1048576),n=(t,n)=>{let r=Float32Array.from({length:t*n},e);return(e,i)=>{let a=e*t/512,o=i*n/512,s=a|0,c=o|0,l=(s+1)%t,u=(c+1)%n;return(r[s+c*t]*(1-a+s)+r[l+c*t]*(a-s))*(1-o+c)+(r[s+u*t]*(1-a+s)+r[l+u*t]*(a-s))*(o-c)}},r=[n(4,4),n(11,11),n(44,44),n(177,177)],i=[n(16,2),n(57,4),n(265,13)];for(let n=0;n<512;n++)for(let a=0;a<512;a++){let o=(a+n*512)*4;t[o]=(r[0](a,n)*.27+r[1](a,n)*.24+r[2](a,n)*.19+r[3](a,n)*.15+e()*.15)*255,t[o+1]=(i[0](a,n)*.34+i[1](a,n)*.39+i[2](a,n)*.27)*255,t[o+2]=e()*255,t[o+3]=e()*255}let a=new oc(t,512,512);return a.wrapS=a.wrapT=ns,a.generateMipmaps=!0,a.magFilter=s,a.minFilter=1008,a.anisotropy=4,a.needsUpdate=!0,a}()},r={value:function(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=l5(524311);function r(e,n,r,i,a){t.fillStyle=a,t.fillRect(e,n,r,i)}for(let e=0;e<64;e++){t.save(),t.translate(e%8*128,(e>>3)*128),t.beginPath(),t.rect(0,0,128,128),t.clip();let i=28+n()*72,a=8+n()*27;r(0,0,128,128,[`#afaa9c`,`#99917a`,`#959289`,`#827e6e`,`#aca9a0`,`#948e80`,`#6e7173`][Math.floor(n()*7)]);let o=t.createRadialGradient(i,a,1,i,a,98);if(o.addColorStop(0,`#fff6d7db`),o.addColorStop(.53,`#fff1cd29`),o.addColorStop(1,`#15161288`),t.fillStyle=o,t.fillRect(0,0,128,128),r(0,3,128,1.5,`#eee5ce91`),r(0,120,128,8,`#312f2c`),r(0,117,128,2,`#bfb39faa`),n()<.72){let e=20+n()*52,t=32+n()*16,i=19+n()*28,a=20+n()*23;r(e+1,t+2,i,a,`#1112124f`),r(e,t,i,a,`#4d473c`),r(e+1.8,t+1.5,i-3,a-3,`#d5d2c3`),r(e+4,t+4,i-8,a-8,`#788588`),r(e+4,t+a*.59,i-8,a*.41-4,`#374441`)}if(n()<.77){let e=n()<.5?92+n()*19:-9+n()*10,t=19+n()*28,i=11+n()*26;r(e,i,t,126-i,`#40392e`),r(e+1,i+3,t-2,118-i,`#231f1d`);for(let a=i+12;a<114;a+=15){for(let i=e+2;i<e+t-5;i+=2+n()*4){let e=5+n()*7;r(i,a-e,2+n()*2,e,[`#755450`,`#78786a`,`#474941`,`#6b635d`,`#8f7a69`][Math.floor(n()*5)])}r(e,a,t,1.7,`#877766`)}}let s=n()*74-8,c=80+n()*27;r(s,c,44+n()*26,40,`#27262a`),r(s,c-1,50,2,`#625a50`),e%3!=1&&(r(i-.65,0,1.3,a,`#2f3028`),t.fillStyle=`#fff6e8`,t.beginPath(),t.ellipse(i,a,7+n()*4,3+n()*2,0,0,Math.PI*2),t.fill(),r(i-3,a+2,6,1.9,`#fffffb`)),t.restore()}let i=new bl(e);return i.colorSpace=ut,i.anisotropy=2,i}()},i={value:0},a={value:0},o={mineralMap:n,fabricAtlas:r,afterSunset:i,simplified:a,...function(e,t){let n=document.createElement(`canvas`);n.width=n.height=2048;let r=n.getContext(`2d`),i=t(0,0)-50;r.fillStyle=`#000`,r.fillRect(0,0,2048,2048),r.setTransform(.25,0,0,.25,524,1549);let a=e.map(e=>({b:e,y:t(...e.origin)+e.height-i})).sort((e,t)=>e.y-t.y);for(let{b:e,y:t}of a){r.beginPath();for(let t of[e.ring,...e.holes])if(t.length){r.moveTo(...t[0]);for(let e=1;e<t.length;e++)r.lineTo(...t[e]);r.closePath()}r.fillStyle=`rgb(`+Math.round(t)+`,0,0)`,r.fill(`evenodd`)}let o=new bl(n);return o.flipY=!1,o.generateMipmaps=!1,o.minFilter=s,{roofMask:{value:o},roofDatum:{value:i}}}(e,t)},c=new yf({color:0xffffff,vertexColors:!0,roughness:.91});return c.onBeforeCompile=e=>{e.uniforms.mineralMap=n,e.vertexShader=`varying vec3 plinthPoint; varying vec3 plinthNormal; varying float heightAlongBase;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
   plinthPoint=position;plinthNormal=normal;heightAlongBase=uv.y;`),e.fragmentShader=`uniform sampler2D mineralMap; varying vec3 plinthPoint; varying vec3 plinthNormal; varying float heightAlongBase;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 side=vec2(-plinthNormal.z,plinthNormal.x);
    vec2 meters=vec2(dot(plinthPoint.xz,side),plinthPoint.y);
    vec4 grain=texture2D(mineralMap,meters*.33);
    vec4 run=texture2D(mineralMap,meters*.91);
    vec2 block=fract(meters/vec2(1.42,.59));
    vec2 grad=max(fwidth(meters),vec2(.0001));
    float panelCut=1.-smoothstep(.003,.012+grad.x*1.3,min(block.x,1.-block.x)*1.42);
    panelCut=max(panelCut,1.-smoothstep(.002,.008+grad.y,min(block.y,1.-block.y)*.59));
    float capillary=1.-smoothstep(.0,.64,heightAlongBase+grain.r*.23-.105);
    float dirtLevel=.52*grain.r+.33*run.r+.15*grain.g;
    float grime=smoothstep(.45,.7,dirtLevel);
    diffuseColor.rgb*=1.+(grain.r-.5)*.44+(run.b-.5)*.17-.23*grime-.28*capillary-.29*panelCut*(1.-smoothstep(.01,.085,grad.y));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.87,.905,.78),grime*capillary);`)},{surface:function(e,t,n){let r=new yf({map:n,vertexColors:!0,roughness:.81}),i=[`glass`,`clinic`,`school`,`hospital`,`campus`].includes(t);return r.onBeforeCompile=t=>{Object.assign(t.uniforms,o,{opening:{value:new er(e.w,e.h,0,0)},finish:{value:new er(+!!e.brick,+!!e.panel,0,0)},furniture:{value:new K(0,i?.08:1,0)}}),t.vertexShader=`attribute vec4 moduleData; varying vec3 wallPoint; varying vec3 wallNormal; varying vec4 facade;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    wallPoint=position; wallNormal=normal; facade=moduleData;`),t.fragmentShader=`
uniform sampler2D fabricAtlas;
uniform sampler2D mineralMap;
uniform sampler2D roofMask;
uniform float roofDatum;
uniform vec4 opening;
uniform vec4 finish;
uniform vec3 furniture;

uniform float afterSunset;
uniform float simplified;
varying vec3 wallPoint;
varying vec3 wallNormal;
varying vec4 facade;
vec3 facadeHash(vec3 p){
 p=fract(p*vec3(.0973,.1099,.1123));
 p+=dot(p,p.yxz+33.33);
 return fract((p.xxy+p.yxx)*p.zyx);
}
float reveal(vec2 co){return min(min(co.x,co.y),min(1.-co.x,1.-co.y));}
`+t.fragmentShader.replace(`#include <map_fragment>`,`
 vec2 unitUV=vMapUv*4.;
 vec2 moduleUV=fract(unitUV);
 vec3 noiseKey=vec3(floor(unitUV),floor(facade.z+.5));
 vec3 rnd=facadeHash(noiseKey);
 vec2 clearSize=opening.xy;
 vec2 framePos=(moduleUV-vec2(.5,69./128.))/clearSize+.5;
 vec2 metricSize=max(facade.xy*clearSize,vec2(.35));
 vec3 worldN=normalize(wallNormal);
 vec3 along=vec3(-worldN.z,0.,worldN.x);
 vec3 incident=wallPoint-cameraPosition;
 float rangeM=max(.001,length(incident));
 vec3 lineOfSight=incident/rangeM;
 float facing=max(.025,dot(-lineOfSight,worldN));
 vec2 slope=vec2(dot(lineOfSight,along),lineOfSight.y)/facing;
 vec2 insidePos=framePos+slope*facade.w/metricSize;
 vec2 texOffset=.25*(insidePos-framePos)*clearSize;
 vec2 scaleD=max(fwidth(unitUV),vec2(.0001));
 float detailLevel=1.-smoothstep(.025,.21,max(scaleD.x,scaleD.y));
 float angleHit=step(.0,reveal(framePos))*detailLevel;
 float recessed=step(0.,reveal(insidePos));
 vec2 uvShift=vMapUv+texOffset*angleHit*recessed;
 vec4 sampledDiffuseColor=textureGrad(map,uvShift,dFdx(vMapUv),dFdy(vMapUv));
 float glass=clamp((1.-sampledDiffuseColor.a)*1.74,0.,1.);
 float jamb=angleHit*(1.-recessed)*step(.01,facade.w);

 vec3 albedo=sampledDiffuseColor.rgb;
 vec2 stoneCoord=vec2(dot(wallPoint,along),wallPoint.y);
 vec4 dirt=texture2D(mineralMap,stoneCoord*.224);
 vec4 dust=texture2D(mineralMap,stoneCoord*.713+vec2(.2,.72));
 float runoff=smoothstep(.41,.89,dirt.g)*(.45+.55*dust.r);
 float sillRange=max(0.,(.539-clearSize.y*.5)-moduleUV.y);
 float edgeBand=1.-smoothstep(.01,.12,abs(abs(moduleUV.x-.5)-clearSize.x*.5));
 float sillWater=step(moduleUV.y,.539-clearSize.y*.5)*edgeBand*exp(-sillRange*7.);
 float spall=step(.958,dust.a)*dirt.r;
 float mineralShade=1.+(dirt.r-.5)*.23+(dust.b-.5)*.115+(dust.r-.5)*.19-(.055+finish.y*.063)*runoff-.19*spall;
 mineralShade-=.48*runoff*sillWater;
 float inWall=1.-step(0.,reveal(framePos));
 vec2 brickUV=stoneCoord*vec2(3.85,12.8);
 brickUV.x+=.5*mod(floor(brickUV.y),2.);
 vec2 bond=fract(brickUV);
 float joint=min(min(bond.x,1.-bond.x)*3.3,min(bond.y,1.-bond.y));
 float masonry=finish.x*inWall*(1.-smoothstep(.001,.026,max(scaleD.x,scaleD.y)));
 float grain=facadeHash(vec3(floor(brickUV),floor(facade.z+.5))).x;
 float glaze=1.-smoothstep(.005,.069+min(.085,scaleD.y*6.),joint);
 albedo*=1.+masonry*((grain-.5)*.31-.09*exp(-joint*9.));
 albedo=mix(albedo,vec3(.41,.385,.34),glaze*masonry*.39);
 albedo*=mix(1.,mineralShade,inWall);
 if(jamb>.005){
   glass=0.;
   float sill=step(insidePos.y,0.);
   float lintel=step(1.,insidePos.y);
   float rolloff=clamp(1.-abs(reveal(insidePos))*.32,.54,1.);
   albedo=mix(albedo,mix(vec3(.15,.129,.104),vec3(.45,.424,.39),sill)*rolloff*(1.-.44*lintel),jamb);
 }
 diffuseColor.rgb*=albedo;
`).replace(`#include <color_fragment>`,`
     diffuseColor.rgb *= mix(vec3(1.),vColor.rgb,inWall*(1.-jamb));
    `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      roughnessFactor=mix(.84,.127+.063*rnd.y,glass);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
     vec3 tView=mat3(viewMatrix)*along;
     vec3 upView=mat3(viewMatrix)*vec3(0,1,0);
     vec2 fine=(dust.ba-.5)*.13*inWall;
     vec2 seam=vec2(sin(6.283*bond.x),sin(6.283*bond.y))*.24*masonry*exp(-joint*5.);
     vec2 warp=(rnd.yz-.5)*.024+sin(insidePos*6.283)*.004;
     vec2 slopeN=mix(fine+seam,warp,glass);
     normal=normalize(normal+tView*slopeN.x+upView*slopeN.y);`).replace(`#include <opaque_fragment>`,`
 if(glass>.01){
   vec3 roomNoise=facadeHash(noiseKey+vec3(17.,151.,33.));
   float occupancy=smoothstep(.49,.534,rnd.x)*afterSunset;
   vec3 tungsten=mix(vec3(1.,.38,.117),vec3(1.,.72,.47),rnd.z);
   tungsten=mix(tungsten,vec3(.71,.831,1.),smoothstep(.83,.94,roomNoise.z)*.92);
   float source=(.77+1.41*roomNoise.x)*occupancy;
   float revealAO=mix(1.,.61+.39*smoothstep(.0,.084,reveal(insidePos)),detailLevel);
   vec3 reflected=inverseTransformDirection(reflect(normalize(-vViewPosition),normal),viewMatrix);
   float rise=smoothstep(-.14,.32,reflected.y);
   float sheen=pow(1.-min(1.,facing),3.);
   vec3 sky=mix(vec3(.020,.039,.036),mix(vec3(.59,.78,.94),vec3(.11,.29,.64),clamp(reflected.y,0.,1.)),rise);
   vec3 environment=sky*(.079+.133*sheen)*mix(1.,.18,afterSunset);
   // Three's reflection prefilter samples the project's local HDR environment.
   vec3 spec=totalSpecular;
   vec3 exterior=(environment+spec*1.31)*mix(.43,1.53,rnd.y);
   float dim=mix(.41,1.1,roomNoise.y);
   vec3 depthColor=vec3(.058,.057,.052)*dim*(1.-.92*afterSunset)+source*tungsten*.39;
   if(detailLevel>.025 && rangeM<185. && simplified<.5){
    if(rangeM<87. && reflected.y>-.18){
     float masked=0.;
     for(int i=0;i<11;i++){
      float k=float(i);
      vec3 ray=wallPoint+reflected*(5.+k*(2.5+.64*k));
      float roof=textureLod(roofMask,(ray.xz-vec2(2000.,-2100.))/8192.+.5,0.).r*255.+roofDatum;
      masked=max(masked,smoothstep(-2.2,2.2,roof-ray.y));
     }
     vec2 rim=abs(wallPoint.xz+vec2(0.,750.));
     float occluded=masked*(1.-smoothstep(75.,87.,rangeM))*(1.-smoothstep(1850.,1960.,max(rim.x,rim.y)));
     exterior*=mix(vec3(1.),vec3(.39,.341,.272),occluded);
    }
    vec2 insideXY=(insidePos-.5)*metricSize;
    vec2 boxSize=vec2(max(metricSize.x*.63,facade.x*.55),facade.y*.495);
    vec2 boxXY=insideXY+vec2(0.,facade.y*.04);
    vec2 signRay=sign(slope+vec2(.000001));
    vec2 toWall=(boxSize-signRay*boxXY)/max(abs(slope),vec2(.00001));
    float span=2.6+2.0*rnd.y;
    float z=min(min(toWall.x,toWall.y),span);
    vec2 hit=boxXY+slope*z;
    vec2 wallUV=clamp(hit/boxSize*.5+.5,.0,1.);
    float hitX=1.-step(.001,abs(z-toWall.x));
    float hitY=1.-step(.001,abs(z-toWall.y));
    vec2 coord=wallUV;
    coord.x=mix(coord.x,z/span,hitX);
    coord.y=mix(coord.y,z/span,hitY);
    float border=smoothstep(.0,.21,reveal(coord));
    vec2 tile=vec2(floor(8.*roomNoise.y),floor(8.*rnd.x));
    vec2 atlasUV=(tile+.025+coord*.95)*.125;
    vec3 rear=textureLod(fabricAtlas,atlasUV,clamp(log2(max(.001,rangeM)*.026),0.,3.75)).rgb;
    float top=step(.5,wallUV.y)*hitY;
    float bottom=(1.-step(.5,wallUV.y))*hitY;
    rear=mix(rear,vec3(.31,.278,.247)*(.57+.6*coord.y),hitX);
    rear=mix(rear,vec3(.48,.448,.39)+vec3(.3)*exp(-length(coord-vec2(.5,.62))*3.),top);
    rear=mix(rear,vec3(.084,.057,.032),bottom);
    float star=1.-smoothstep(.015,.049,length((coord-vec2(.5,.61))*vec2(1.,1.34)));
    rear+=top*star*occupancy*1.7;
    float ambient=.085+.29*roomNoise.x;
    vec3 lit=(vec3(.895,.949,1.)*ambient*(1.-.938*afterSunset)+source*tungsten)*rear;
    lit*=.55+.45*border;
    // Curtains and blinds sit in front of the rear plane. Their silhouette
    // changes with eye position and remains continuous across mullions.
    vec2 nearUV=insidePos+slope*vec2(.14,.14)/metricSize;
    float leftEdge=roomNoise.x*.38-.075+.029*sin(nearUV.y*4.+rnd.x*17.);
    float rightEdge=1.05-rnd.y*.32-.028*cos(nearUV.y*4.);
    float drape=(1.-smoothstep(leftEdge-.009,leftEdge+.006,nearUV.x)+smoothstep(rightEdge-.006,rightEdge+.009,nearUV.x))*step(.18,rnd.z)*furniture.y;
    float folds=.84+.125*sin(nearUV.x*metricSize.x*51.+.45*sin(nearUV.y*4.))+.091*sin(nearUV.x*metricSize.x*95.);
    vec3 textile=mix(vec3(.74,.73,.7),vec3(.48,.34,.245),roomNoise.z)*folds;
    lit=mix(lit,textile*(vec3(.31)*dim*(1.-.92*afterSunset)+source*tungsten*.87),clamp(drape*.88,0.,1.));
    float closed=step(.62,roomNoise.y);
    float mask=closed*smoothstep(.07+rnd.y*.84,.09+rnd.y*.84,nearUV.y);
    float slats=.7+.13*sin(nearUV.y*metricSize.y*155.)*(1.-smoothstep(.008,.02,scaleD.y));
    vec3 blind=mix(vec3(.75,.715,.657),vec3(.53,.57,.61),roomNoise.x)*slats;
    lit=mix(lit,blind*(.31*(1.-.89*afterSunset)+source*tungsten*.68),mask*.91);
    depthColor=mix(depthColor,lit,detailLevel*(1.-smoothstep(125.,185.,rangeM)));
   }
   vec3 result=exterior+depthColor*(1.-.61*sheen);
   result*=revealAO*(.96+.1*dirt.r);
   outgoingLight=mix(outgoingLight,result,glass);
 }

#include <opaque_fragment>`)},r},base:c,update(e,t){i.value=+t,a.value=+e}}}(t.buildings,n),a=new Sf({vertexColors:!0}),o=new Map,c=new rs({vertexColors:!0,side:2}),l=new S5,u=new S5,d=new S5,f=new Map,p=new Map;for(let e of t.buildings){if(e.parent===`r15878920`||e.id===`w1181094174`||e.id===`w27811019`)continue;let t=Math.floor(e.origin[0]/512)*1e3+Math.floor(e.origin[1]/512);p.has(t)||p.set(t,[]),p.get(t).push(e)}let m=[];function h(t,n,r,i=!0){let a=t.bake(e,n,r,i);a&&m.push({mesh:a,bound:a.geometry.boundingSphere})}let g=new Map,_=function(){let e=g5(1024,1024),t=new S5,n=new Map;return{add(r,i,a,o){if(!o)return;n.has(o)||n.set(o,n.size);let s=n.get(o);if(s>=256)return;let c=s%8*128,l=Math.floor(s/8)*32;e.fillStyle=`#163d68`,e.fillRect(c,l,128,32),e.strokeStyle=`#cdddea`,e.lineWidth=1,e.strokeRect(c+3,l+2,122,28),e.font=`bold 22px Arial`,e.textAlign=`center`,e.fillStyle=`#fff`,e.fillText(o,c+64,l+24,116),Q(t,r,i,a,.778,.201,1.71,`#343c40`,1.6),t.quad(T5(r,i-.38,a-.095,1.716),T5(r,i-.38,a+.095,1.716),T5(r,i+.38,a+.095,1.716),T5(r,i+.38,a-.095,1.716),`#ffffff`,(c+1)/1024,1-(l+1)/1024,1,(c+127)/1024,1-(l+31)/1024)},bake(n){t.bake(n,new Sf({map:_5(e),vertexColors:!0}),`Номера домов`,!1)}}}();function v(e,t,r,i,a,s,c,u,d=0,f=0){o.has(t)||o.set(t,new S5);let p=o.get(t),m=u5[t],h=r.length,g=h/i,_=(c-s)/a,v=m5[e.parent]||e.color,y=v?v.split(`;`).map(x5):[];if(t===`sails`&&a>10)for(let e=6;e<a;e+=6){let t=s+_*e;E5(l,r,0,h,t+.173,t-.23,`#b36541`,.38),E5(l,r,0,h,t+.222,t+.174,`#ebc38d`,.41)}if(t===`limestone`||e.parent===`r18902758`){let e=t===`limestone`;for(let t=e?2:4;t<=a;t+=e?2:4){let n=s+_*t;E5(l,r,0,h,n,n-.17,e?`#f4daba`:`#efefef`,.2),E5(l,r,0,h,n-.17,n-.23,e?`#8d7256`:`#5d5c5a`,.12)}}let b=x5(m.wall),x=(Math.round(r.x*200)+Math.round(r.z*136)+Math.round(s*876))%3307,S=[`garage`,`recess`,`spa`].includes(t)?0:t===`bay`||m.w>.8?.046:.121,C=e.base===0&&e.zone===`core`&&S>.1&&g>1.4&&_>1.5&&s<n(...e.origin)+3?Math.min(2,a):0;p.info=[g,_,x,0];function w(e,n,i,a,o=0){p.quad(T5(r,e,i,o),T5(r,e,a,o),T5(r,n,a,o),T5(r,n,i,o),`#ffffff`,d+n/g/4,f+(a-s)/_/4,1,d+e/g/4,f+(i-s)/_/4);let l=p.colors.length-12,m=u+(1-u)*(i-s)/(c-s),h=u+(1-u)*(a-s)/(c-s),v=Math.floor((e+n)*.5/g),x=t===`apricot`?[0,1,1,2,0,1,2,1][v%8]:y.length>1&&v%5==1?1+Math.floor(v/5)%(y.length-1):0,S=y[x];for(let e=0;e<12;e++){let t=e%3==0?`r`:e%3==1?`g`:`b`,n=S?S[t]/Math.max(.012,b[t]):1;p.colors[l+e]*=(e<3||e>=9?m:h)*n}}for(let e=0;e<C;e++){let t=s+e*_,n=t+_,a=t+_*(69/128-m.h*.5),o=a+_*m.h,c=-S,u=g*(1-m.w)*.5;w(0,h,t,a),w(0,h,o,n);let d=0;for(let e=0;e<i;e++){let t=g*e+u,n=g*(e+1)-u;w(d,t,a,o),w(t,n,a,o,c);let i=T5(r,t,a),s=T5(r,t,o),f=T5(r,n,o),p=T5(r,n,a),h=T5(r,t,a,c),_=T5(r,t,o,c),v=T5(r,n,o,c),y=T5(r,n,a,c),b=m.brick?`#ae9885`:`#b9b4a8`;l.quad(i,s,_,h,b,1,1,.71),l.quad(y,v,f,p,b,1,1,.71),l.quad(i,h,y,p,`#ccc8be`),l.quad(_,s,f,v,`#786b5d`),d=n}w(d,h,a,o)}if(a>C){if(p.info=[g,_,x,S],y.length>1)for(let e=0;e<i;e++)w(e*g,(e+1)*g,s+_*C,c);else w(0,h,s+_*C,c)}}for(let e of p.values()){for(let t of e){let e=[t.ring,...t.holes],i=n(...t.origin),a=i+t.height,s=[`gabled`,`hipped`,`skillion`].includes(t.roof)&&!t.cut,c=s?Math.min(t.roofH||1.54,.45*(t.height-t.base)):0,f=a-c,p=i+t.base,m=Math.max(...t.ring.map(([e,t])=>n(e,t))),h=t.base>0?p:Math.max(p,Math.min(f-1.7,Math.max(p+.56,m+.02))),y=e.flatMap(e=>e.map((t,n)=>w5(t,e[(n+1)%e.length]))).filter(e=>e.length>.01).flatMap(e=>C5(t,e)),b=new Map;for(let e of t.doors){let t=null,n=1/0,r=0,[i,a]=e.p;for(let e of y){let o=Math.max(0,Math.min(e.length,(i-e.x)*e.dx+(a-e.z)*e.dz)),s=Math.hypot(e.x+e.dx*o-i,e.z+e.dz*o-a)+Math.max(0,1.2-e.length)*.16;s<n&&(t=e,n=s,r=o)}t&&(b.has(t)||b.set(t,[]),b.get(t).push({door:e,d:r}))}let x=t.roofColor||(t.kind===`church`?`#55685d`:s?`#766e64`:`#777b79`),S=n7(l,t,e,f,c,x);if(t.base>0){let t=e.flat().map(([e,t])=>[e,p,t]);for(let[e,n,r]of S)l.tri(t[e],t[n],t[r],`#a9a799`)}let C=Math.max(1,Math.round((t.levels||1)-(t.minLevel||0)-+(t.cut===`upper`)));for(let e of y){if(r.specific(t,e.x,e.z))continue;t.kind===`church`&&i7(l,e,i);let a=e.length,s=b.get(e)||[],c=e.feature||h5(t,a,s.length>0),p=T5(e,0,h),m=T5(e,a,h),y=T5(e,0,f),x=T5(e,a,f);if(t.base===0){let t=n(p[0],p[2]),r=n(m[0],m[2]),o=Math.min(t,r,i)-1.2;u.quad(T5(e,0,o),p,m,T5(e,a,o),`#92887a`,1,h-t,.37,0,o-t);let s=u.uv;s[s.length-3]=h-r,s[s.length-1]=o-r}if(c){o.has(c)||o.set(c,new S5);let n=c===`recess`?1:Math.max(1,Math.round(a/u5[c].pitch));if((c===`river`||c===`riverBack`)&&t.base===0&&C>3){let r=h+2*(f-h)/C;o.has(`riverBase`)||o.set(`riverBase`,new S5),v(t,`riverBase`,e,n,2,h,r,.81),v(t,c,e,n,C-2,r,f,.93),E5(l,e,0,a,r+.04,r-.05,`#eee8dc`,.086)}else v(t,c,e,n,C,h,f,.82,Math.abs(Math.round(e.x*2+e.z*3))%4/4,Math.abs(Math.round(e.x+e.z))%4/4);if(t.zone!==`context`&&t.base<15){let t=T5(e,a/2,0),r=Math.floor(t[0]/112),i=Math.floor(t[2]/112),o=r+`_`+i;g.has(o)||g.set(o,{x:(r+.5)*112,z:(i+.5)*112,items:[]}),g.get(o).items.push({f:e,lo:h,n,floors:C,rise:(f-h)/C,style:c,doors:s.map(e=>e.d)})}if(t.id===`r15878925`&&a>7){let t=i+13.4,n=Math.max(2,Math.round(a/4.67)),r=a/n;E5(l,e,0,a,t,h,`#ad5239`,.16),E5(l,e,0,a,h+2.75,h,`#5d4443`,.195),E5(l,e,0,a,t,t-.3,`#9c4a36`,.57);for(let i=0;i<n;i++){let n=(i+.5)*r,a=r*.225;E5(l,e,n-a,n+a,t-1.66,h+.5,`#275063`,.21);for(let r of[-1,0,1])E5(l,e,n+r*a-.051,n+r*a+.051,t-1.66,h+.5,`#198391`,.23);for(let t of[2.8,5.6,8.7])E5(l,e,n-a,n+a,h+t+.08,h+t-.14,`#147682`,.25);E5(l,e,n-r*.5,n-r*.5+.51,t,h+2.75,`#b75e43`,.48)}}if(c===`campus`&&a>7){for(let t=1;t<n;t++)Q(l,e,t*a/n,(h+f)*.5,.33,f-h,.42,`#d4c29b`);Q(l,e,a*.5,f-.3,a,.58,.93,`#ece8d9`)}}else{let n=t.kind===`church`?e.x<-552?`#e8b5ae`:`#efe9d9`:t.color||(d5.has(t.parent)?`#d5906f`:t.cut===`lower`?`#aea798`:`#c4bdb1`);if(l.quad(p,y,x,m,m5[t.parent]?.split(`;`)[0]||n,1,1,.76),[`w27528620`,`w27528621`].includes(t.parent)&&a>4){for(let t=1;t<C;t++){let n=h+(f-h)*t/C;E5(l,e,0,a,n+.025,n-.025,`#f9f6f0`)}for(let t=a/4;t<a-.1;t+=a/4)E5(l,e,t,t+.044,f,h,`#f9f6f0`);if(t.parent===`w27528621`)for(let t of[0,a-.7])E5(l,e,t,t+.7,f,h,`#91372e`,.04)}}t.cut!==`lower`&&t.kind!==`roof`&&(E5(l,e,0,a,f,f-.18,`#625f59`,.05),E5(l,e,0,a,f-.18,f-.31,`#e5decd`,.047));for(let{door:r,d:i}of s){let a=n(...r.p);t7(l,d,e,i,a,r.kind===`garage`),t.house&&_.add(e,i,a+2.552,t.house)}}t.kind===`church`&&a7(l,t,i)}h(l,a,`Крыши, цоколи и входы`),h(u,i.base,`Цоколи`),h(d,c,`Входы · стекло и подсветка`,!1);for(let[e,t]of o)f.has(e)||f.set(e,i.surface(u5[e],e,v5(e))),h(t,f.get(e),`Фасады · `+e);l=new S5,u=new S5,d=new S5,o.clear()}return _.bake(e),Object.assign((t,n,o=!1,s=!1)=>{i.update(o,s),r.update(s);let l=e.fog instanceof gi?Math.max(1,.00135/e.fog.density):1;for(let{mesh:e,bound:r}of m)e.visible=(t-r.center.x)**2+(n-r.center.z)**2<((o?1330:1840)*l+r.radius)**2;s?c.color.setRGB(1.56,.892,.456):c.color.setRGB(.27,.35,.41);let u=o?115:187;for(let r of g.values()){let i=Math.hypot(t-r.x,n-r.z);if(i<u&&!r.mesh){let t=new S5;for(let e of r.items)e7(t,e);r.mesh=t.bake(e,a,`Ближние откосы и лоджии`,!1)||void 0}r.mesh&&(r.mesh.visible=i<u,i>u+180&&(e.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh=void 0))}},{reflect:r.reflect})}function i7(e,t,n){let r=t.length,i=Math.max(1,Math.round(r/2.9)),a=`#eee6d1`;if(Q(e,t,r/2,n+5.89,r+.06,.16,.18,a),Q(e,t,r/2,n+1.04,r+.02,.14,.12,a),r<1.65)r>.94&&r<1.18&&Q(e,t,r/2,n+3.55,r*.71,5,.18,a);else for(let o=0;o<i;o++){let s=(o+.5)*r/i,c=Math.min(.53,.24*r/i),l=n+4.04;Q(e,t,s,n+3.05,c*2+.42,2.4,.12,a),Q(e,t,s,n+3.16,c*2,1.8,.16,`#4f554e`);for(let n=0;n<14;n++){let r=n*Math.PI/14,i=(n+1)*Math.PI/14,o=(e,n,r)=>T5(t,s+Math.cos(e)*n,l+Math.sin(e)*n,r);e.tri(T5(t,s,l,.16),o(i,c,.16),o(r,c,.16),`#4f554e`),e.quad(o(i,c,.17),o(i,c+.2,.17),o(r,c+.2,.17),o(r,c,.17),a)}Q(e,t,s,n+3.15,.046,1.79,.18,`#d5cba9`),Q(e,t,s,n+3.46,2*c,.046,.18,`#d5cba9`),Q(e,t,s,n+2.01,2*c+.6,.145,.25,a)}}function a7(e,t,n){let[r,i]=t.origin,a=`#f4efdd`,o=`#d6938a`,s=`#38534f`,c=`#dca74c`,l={x:r+4.35,z:i+1.95,dx:.908,dz:.419,length:9};function u(t,r,i,a,o,s,c,u=20){let d=(e,i,a)=>T5(l,t+i*Math.sin(2*Math.PI*e/u),n+a,r+i*Math.cos(2*Math.PI*e/u));for(let t=0;t<u;t++){let n=d(t,a,i),r=d(t,o,i+s),l=d(t+1,o,i+s),u=d(t+1,a,i);e.quad(n,r,l,u,c),o>0&&e.tri(d(t,o,i+s),d(t,0,i+s),d(t+1,o,i+s),c)}}function d(t,r,i,o){u(t,r,i,o*.77,o*.77,1.85*o,a);for(let e=0;e<12;e++){let n=e*Math.PI/6,a=Math.sin(n)*o*.78,s=Math.cos(n)*o*.78;u(t+a,r+s,i+o*.22,o*.075,o*.075,o*1.48,`#626456`,6)}u(t,r,i+1.65*o,o*.85,o*.85,.22*o,a);let d=[.71,.93,1,.93,.71,.34,.09,0];for(let e=0;e<d.length-1;e++)u(t,r,i+(1.85+e*.26)*o,d[e]*o,d[e+1]*o,o*.26,s);u(t,r,i+3.52*o,.06,.06,1.2*o,c,8),Q(e,l,t,n+i+4.32*o,.67*o,.09,r+.047,c,r-.047)}for(let t of[-6.4,0,6.4]){let r=t===0?1:.55,i=t===0?11.9:9.4;Q(e,l,0,n+(i+6.15)/2,8.4*r,i-6.15,t+4.13*r,a,t-4.13*r);for(let o=0;o<3;o++){let c=(4.58-o*.74)*r;Q(e,l,0,n+i+o*.91*r,2*c,.98*r,t+c,a,t-c),Q(e,l,0,n+i+(o*.91+.52)*r,2*c+.14,.135*r,t+c+.07,s,t-c-.07);let u=5-o;for(let d=0;d<4;d++){let f=d*Math.PI*.5,p=l.dx*Math.cos(f)-l.dz*Math.sin(f),m=l.dx*Math.sin(f)+l.dz*Math.cos(f),h=T5(l,0,0,t),g={x:h[0],z:h[2],dx:p,dz:m,length:2*c};for(let t=0;t<u;t++){let l=-c+(2*t+1)*c/u,d=c+.12,f=(e,t)=>T5(g,l+Math.cos(e)*c/u*t,n+i+o*.91*r+Math.sin(e)*r*.95*t,d);for(let t=0;t<10;t++){let c=t*Math.PI/10,u=(t+1)*Math.PI/10;e.tri(T5(g,l,n+i+o*.91*r,d),f(u,.81),f(c,.81),`#dfd7c6`),e.quad(f(u,.81),f(u,1),f(c,1),f(c,.81),a),e.quad(f(u,1),f(u,1.055),f(c,1.055),f(c,1),s)}}}}d(0,t,i+2.25*r,2.44*r)}let f=-15.6;Q(e,l,f,n+8.04,4.4,4.25,2.2,o,-2.2),u(f,0,9.9,3.32,3.1,.47,a,8);for(let e=0;e<8;e++){let t=e*Math.PI/4;u(f+2.44*Math.sin(t),2.44*Math.cos(t),10.3,.43,.4,4.55,o,8)}u(f,0,12.6,1.05,.44,1.5,`#686551`),u(f,0,14.75,3.11,3.11,.5,a,8),u(f,0,15.25,3.28,.5,6.94,s,8),d(f,0,21.84,.67)}var o7=e=>document.getElementById(e),s7=e=>e.toLowerCase().replace(/ё/g,`е`).replace(/корпус|корп\.?/g,`к`).replace(/набережная/g,`наб`).replace(/проспект/g,`пр`).replace(/улица|ул\.|[\s.,·№«»"-]/g,``),c7=e=>e.p||e.origin||e.ring?.[0]||e.pts?.[0],$=e=>document.getElementById(e),l7=0;function u7(e,t=2600){$(`toast`).textContent=e,$(`toast`).hidden=!1,clearTimeout(l7),l7=window.setTimeout(()=>$(`toast`).hidden=!0,t)}(async function(){let e=async e=>fetch(`./data/`+e+`.json`).then(e=>e.json()),[t,n,r,i,a,o,c,u,d,f,p,m,g,v,y]=await Promise.all([e(`terrain`),fetch(`./data/terrain.bin`).then(e=>e.arrayBuffer()),e(`roads`),e(`buildings`),e(`yards`),e(`trials`),e(`green`),e(`parked`),e(`facades`),e(`check`),x8(),u4(),h6(),e(`survey`),e(`retail`)]),b={t,...r,...i,...a,...c,...u,survey:v,retail:y,planCheck:f,carGeometry:p,facades:d.facades,trials:o,edits:m};for(let e of b.buildings)m[e.id]?.ring&&Object.assign(e,m[e.id]);for(let e of b.yards)m[e.id]?.p&&(e.p=m[e.id].p);for(let e of[...b.trees,...b.woods])m[e.id]&&Object.assign(e,m[e.id]);let x=function(e,t){let n=new Int16Array(t,0,e.w*e.h);return(t,r)=>{let i=_4((t-e.x0)/e.step,0,e.w-1.001),a=_4((r-e.z0)/e.step,0,e.h-1.001),o=Math.floor(i)+e.w*Math.floor(a),s=i%1,c=a%1;return .01*v4(v4(n[o],n[o+1],s),v4(n[o+e.w],n[o+e.w+1],s),c)}}(t,n),S=new _i,C=new ym(65,1,.055,4650),w=new gy({antialias:!0,powerPreference:`high-performance`,alpha:!1}),T=function(e,t,n){if(!e.extensions.has(`EXT_color_buffer_float`))return()=>e.render(t,n);let r=new nr(1,1,{type:_,samples:4,depthTexture:new xl(1,1,h)}),i=()=>new nr(1,1,{type:_,depthBuffer:!1}),a=[i(),i(),i(),i()],o=i(),s=(e,t)=>new _f({uniforms:t,vertexShader:`
 varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1}),c={value:r.texture},l={value:new G},u={value:new G},d={value:r.depthTexture},f=s(`
 varying vec2 coord;
 uniform sampler2D frame,zTex,ambient,b1,b2,b3,b4;
 uniform vec2 pixel,clipRange;
 uniform float dusk;
 uniform bool lite;
 float ambientAt(vec2 p){
   float z=clipRange.x/(1.-texture2D(zTex,p).r*(1.-clipRange.x/clipRange.y));
   vec2 val=vec2(.003);
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 sampleAO=textureLod(ambient,p+vec2(float(i),float(j))*pixel*1.95,0.).rg;
     float w=max(.0,1.-abs(sampleAO.g-z)/(.038*z+.008));
     val+=vec2(sampleAO.r,1.)*w*w;
   }
   return val.x/val.y;
 }
 vec3 blur(sampler2D tex,float px){
    vec2 off=pixel*vec2(px,-px);
    return .25*(texture2D(tex,coord+off.xx).rgb+texture2D(tex,coord+off.xy).rgb+
       texture2D(tex,coord+off.yx).rgb+texture2D(tex,coord+off.yy).rgb);
 }
 vec3 film(vec3 rgb){
    vec3 x=max(vec3(0.),rgb);
    vec3 y=x*(1.86*x+.43)/(x*(1.79*x+.76)+.41);
    return clamp(y,vec3(0.),vec3(1.));
 }
 void main(){
   vec3 base=texture2D(frame,coord).rgb;
   vec3 c=base;
   if(!lite){
    float occl=ambientAt(coord);
    c*=occl;
    vec3 halo=blur(b1,1.75)*.19+blur(b2,3.5)*.22+blur(b3,7.)*.25+blur(b4,15.)*.34;
    c+=halo*mix(.062,.32,dusk);
   }
   vec2 lens=coord*2.-1.;
   c*=1.05-.112*dot(lens,lens);
   c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,mix(.87,.95,dusk));
   c*=mix(vec3(.981,.99,1.012),vec3(1.035,1.03,1.04),dusk);
   c=film(c);
   c+=vec3(.0025,.0032,.0044);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
   gl_FragColor.rgb+=grain*.0085;
 }`,{frame:c,pixel:l,clipRange:u,zTex:d,dusk:{value:0},lite:{value:!1},ambient:{value:o.texture},...Object.fromEntries(a.map((e,t)=>[`b`+(t+1),{value:e.texture}]))}),p=s(`
 uniform sampler2D frame;
 uniform vec2 pixel;
 uniform float threshold;
 varying vec2 coord;
 vec3 tap(vec2 p){
   vec3 a=texture2D(frame,coord+pixel*p).rgb;
   float m=max(max(a.r,a.g),a.b);
   return threshold==0.?a:min(a,vec3(14.))*smoothstep(threshold*.71,threshold*1.65,m);
 }
 void main(){
   vec3 c=tap(vec2(0.))*4.;
   c+=tap(vec2(1.,1.))+tap(vec2(-1.,1.))+tap(vec2(-1.,-1.))+tap(vec2(1.,-1.));
   c+=2.*(tap(vec2(1.34,0.))+tap(vec2(-1.34,0.))+tap(vec2(0.,1.34))+tap(vec2(0.,-1.34)));
   gl_FragColor=vec4(c*.0625,1.);
 }`,{frame:{value:r.texture},pixel:{value:new G},threshold:{value:0}}),m=s(`
 varying vec2 coord;
 uniform sampler2D zTex;
 uniform vec2 uvScale;
 uniform vec2 clipRange;
 uniform float h;
 float distAt(vec2 p){float d=textureLod(zTex,p,0.).x;return clipRange.x/(1.-d*(1.-clipRange.x/clipRange.y));}
 vec3 atPix(vec2 uv){return vec3((uv-.5)*uvScale,-1.)*distAt(uv);}
 void main(){
   vec3 pos=atPix(coord);
   float z=-pos.z;
   if(z>165.){gl_FragColor=vec4(1.,z,0.,1.);return;}
   vec2 texel=1./(h*uvScale);
   vec3 l=pos-atPix(coord-vec2(texel.x,0.));
   vec3 r=atPix(coord+vec2(texel.x,0.))-pos;
   vec3 d=pos-atPix(coord-vec2(0.,texel.y));
   vec3 u=atPix(coord+vec2(0.,texel.y))-pos;
   vec3 N=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u));
   float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float theta=rnd*6.283;
   vec2 v=vec2(cos(theta),sin(theta));
   float radius=clamp(z*.065,.07,2.65);
   float sum=0.;
   for(int i=0;i<16;i++){
     float k=(float(i)+rnd+.6)*.061;
     vec3 delta=atPix(coord+v*((k*k+.026)*radius/z)/uvScale)-pos;
     float dd=dot(delta,delta)+.000001;
     float nd=max(0.,(dot(delta,N)-radius*.012)*inversesqrt(dd)-.072);
     sum+=nd*max(0.,1.-dd/(radius*radius));
     v=mat2(-.73736887,.67549029,-.67549029,-.73736887)*v;
   }
   float factor=max(.4,1.-sum*.125*(1.-smoothstep(82.,165.,z)));
   gl_FragColor=vec4(factor,z,0.,1.);
 }`,{clipRange:u,zTex:d,h:{value:0},uvScale:{value:new G}}),g=new p6(f),v=new G,y=(t,n)=>{e.setRenderTarget(n),g.material=t,g.render(e)};return e.info.autoReset=!1,addEventListener(`pagehide`,e=>{if(!e.persisted)for(let e of[g,r,o,f,p,m,...a])e.dispose()},{once:!0}),(i=!1,s=!1)=>{e.info.reset();let{x:c,y:d}=e.getDrawingBufferSize(v);if((c!==r.width||d!==r.height)&&(r.setSize(c,d),o.setSize(Math.ceil(c/2),Math.ceil(d/2)),a.forEach((e,t)=>e.setSize(Math.ceil(c/2**(t+1)),Math.ceil(d/2**(t+1)))),l.value.set(1/c,1/d)),e.setRenderTarget(r),e.render(t,n),u.value.set(n.near,n.far),!s){let e=r;for(let t of a)p.uniforms.pixel.value.set(1/e.width,1/e.height),p.uniforms.threshold.value=e===r?i?.72:1.46:0,p.uniforms.frame.value=e.texture,y(p,t),e=t;let t=2*Math.tan(n.fov*Math.PI/360);m.uniforms.uvScale.value.set(t*n.aspect,t),m.uniforms.h.value=d/t,y(m,o)}f.uniforms.lite.value=s,f.uniforms.dusk.value=Number(i),y(f,null)}}(w,S,C),E=w.domElement;$(`stage`).append(E),w.shadowMap.enabled=!0,w.shadowMap.type=1;let D={...b,buildings:b.buildings.filter(e=>e.id!==h4),barriers:b.barriers.map(e=>e.id===`w1376132572`?{...e,height:5.4}:[`w1081401328`,`w1081401329`,`w114449204`].includes(e.id)?{...e,kind:`fence`,height:1.45}:e),trees:[...b.trees,...g4]},k=function(e,t,n,r){let{x0:i,z0:a,w:o,h:s,step:c}=t.t,l=o*s,u=new Int16Array(n,0,l),d=new Uint8Array(n,l*2),f=[9079652,8295245,5927482,0xe4c48f,0xa19b91,0xaf8963,6384463].map(e=>new J(e)),p=new Float32Array(l*3),m=new Float32Array(l*3),h=new Float32Array(l*2),g=new Uint32Array((o-1)*(s-1)*6),_=0,v=new Set;for(let e of t.roads)if(!e.tunnel&&e.offset?.some(e=>e<-.14))for(let t=1;t<e.pts.length;t++){if(Math.min(e.offset[t-1],e.offset[t])>-.14)continue;let n=e.pts[t-1],r=e.pts[t],s=e.width/2+1.3;for(let e=Math.floor((Math.min(n[0],r[0])-s-i)/c);e<=Math.ceil((Math.max(n[0],r[0])+s-i)/c);e++)for(let t=Math.floor((Math.min(n[1],r[1])-s-a)/c);t<=Math.ceil((Math.max(n[1],r[1])+s-a)/c);t++)w4(i+(e+.5)*c,a+(t+.5)*c,n,r)<s&&v.add(e+t*o)}for(let e=0;e<l;e++){let t=i+e%o*c,n=a+Math.floor(e/o)*c;p[3*e]=t,p[3*e+1]=u[e]*.01-.055,p[3*e+2]=n,h[2*e]=t/10,h[2*e+1]=n/10;let r=f[d[e]],s=.97+.065*Math.sin(t*.19+Math.sin(n*.44))*Math.cos(n*.23)+.045*Math.sin(t*.53+n*.31);m[e*3]=r.r*s,m[e*3+1]=r.g*s,m[e*3+2]=r.b*s}let y=[];for(let e=0;e<s-1;e+=96)for(let t=0;t<o-1;t+=96){let n=_,r=Math.min(t+96,o-1),l=Math.min(e+96,s-1);for(let n=e;n<l;n++)for(let e=t;e<r;e++){let t=n*o+e;v.has(t)||(g[_++]=t,g[_++]=t+o,g[_++]=t+1,g[_++]=t+1,g[_++]=t+o,g[_++]=t+o+1)}let u=new aa(new K(i+t*c,-345,a+e*c),new K(i+r*c,345,a+l*c));y.push({start:n,end:_,bounds:u})}let b=new mo;b.setAttribute(`position`,new wa(p,3)),b.setAttribute(`color`,new wa(m,3)),b.setAttribute(`uv`,new wa(h,2)),b.setIndex(new wa(g.subarray(0,_),1)),b.computeVertexNormals();let x=new Sf({vertexColors:!0,map:v6(`aerial_grass_rock`,.9),color:new J().setRGB(1.14,1.23,1.42)}),S=y.map(({start:t,end:n,bounds:r})=>{let i=new mo;for(let[e,t]of Object.entries(b.attributes))i.setAttribute(e,t);i.setIndex(b.index),i.setDrawRange(t,n-t),i.boundingBox=r,i.boundingSphere=r.getBoundingSphere(new ro);let a=new X(i,x);return a.receiveShadow=!0,a.name=`Рельеф`,e.add(a),{soil:a,bounds:r}}),C={value:0},w={value:r[0].sky},T={value:r[0].gain},E={value:r[0].rot},D=_6(e),O=new _f({uniforms:{...D.uniforms,clock:{value:0},twilight:C,horizon:w,tint:T,rotationUV:E},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;
   uniform float clock,reflectWeight;
   uniform mat4 fromRiver;
   uniform sampler2D reflection;
   ${g6}
   float rnd(vec2 v){vec3 r=fract(vec3(v.xyx)*.1031);r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);}
   float noiseR(vec2 v){
     vec2 k=floor(v),q=fract(v);q=q*q*(3.-2.*q);
     return mix(mix(rnd(k),rnd(k+vec2(1,0)),q.x),mix(rnd(k+vec2(0,1)),rnd(k+1.),q.x),q.y)-.5;
   }
   void main(){
    vec3 v=normalize(cameraPosition-p);
    vec2 q=p.xz+clock*vec2(.025,.09);
    float wave=noiseR(q*vec2(1.,4.))+noiseR(q*vec2(3.,13.)+clock*.5)*.62+noiseR(q*.45);
    float other=noiseR(q*vec2(4.3,1.7)-clock*.35)+.32*noiseR(q*11.);
    float reach=distance(cameraPosition,p);
    float footprint=1.-.93*smoothstep(45.,290.,reach);
    vec3 normal=normalize(vec3(other*.059*footprint,1.,wave*.074*footprint));
    vec3 ray=reflect(-v,normal);
    vec3 sky=atmosphere(ray);
    if(reflectWeight>.01){
     vec4 hit=fromRiver*vec4(p,1.);
     vec2 uv=hit.xy/hit.w*.5+.5;
     uv+=vec2(other*.012,wave*.039)*clamp(48./distance(cameraPosition,p),.17,1.);
     float border=smoothstep(.0,.06,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
     sky=mix(sky,texture2D(reflection,uv).rgb,reflectWeight*border*.91);
    }
    float F=.06+.85*pow(1.-max(0.,dot(v,normal)),4.);
    vec3 deep=mix(vec3(.018,.062,.061),vec3(.006,.013,.019),twilight);
    vec3 c=mix(deep,sky*mix(.64,.47,smoothstep(0.,.15,-ray.y)),F);
    c=mix(c,mix(vec3(.53,.635,.75),vec3(.138,.149,.201),twilight),smoothstep(210.,940.,reach)*.81);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`});for(let n of t.t.water){let t=e=>e.map(([e,t])=>new G(e,-t)),r=new wu(t(n.ring));for(let e of n.holes)r.holes.push(new Cu(t(e)));let i=new X(new of(r).rotateX(-Math.PI/2),O);D.surfaces.push(i),e.add(i)}let k=new X(new sf(2100,48,28),new _f({side:1,depthWrite:!1,uniforms:{twilight:C,horizon:w,tint:T,rotationUV:E},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 d;
    ${g6}
    void main(){
     gl_FragColor=vec4(atmosphere(normalize(d)),1.);
     #include <colorspace_fragment>
    }`}));k.renderOrder=1e4,k.frustumCulled=!1,e.add(k),e.fog=new gi(0xc1d2e4,.00135);let A=new sm(0xd5e6ff,0xe2cfb4,1.53),j=new Em(0xffedd1,2.66);return j.castShadow=!0,j.shadow.mapSize.set(4096,4096),Object.assign(j.shadow.camera,{left:-105,right:105,top:105,bottom:-105,near:1,far:440}),j.shadow.normalBias=.053,j.shadow.bias=-95e-6,j.shadow.radius=2.15,j.shadow.camera.updateProjectionMatrix(),e.add(j,j.target,A),{reflect:D.update,update:(t,n,i,a=!1)=>{let o=r[+a];C.value=Number(a),w.value=o.sky,T.value=o.gain,E.value=o.rot,e.environment=o.envMap,e.environmentIntensity=a?.21:.43,A.intensity=a?.42:1.16,A.color.setHex(a?0xa3b7e5:0xc4dcff),A.groundColor.setHex(a?9470330:0xe2c3a0),j.intensity=a?.112:3.09,j.color.setHex(a?0xf9b382:0xffebcf),e.fog.color.setHex(a?6581635:0xc1d2e4);let s=t.position,c=e.fog instanceof gi?Math.max(1,.00135/e.fog.density):1;for(let{soil:e,bounds:t}of S)e.visible=t.distanceToPoint(s)<(n?1400:2020)*c;k.position.copy(s),O.uniforms.clock.value=i*.001;let l=Math.round(s.x/3)*3,u=Math.round(s.z/3)*3,d=_4(Math.round(s.y/4)*4,0,50);j.position.set(l-105,d+167,u+111),j.target.position.set(l,d,u),j.castShadow=!n}}}(S,b,n,g),A=function(e,t,n){p4(t.roads);let r=new ci;r.name=`Улицы и проезды`,e.add(r);let i=function(){let e={value:0},t={value:0},n={value:function(){let e=new Uint8Array(262144),t=230118,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[t,r]of[8,32,94,256].entries()){let i=Float32Array.from({length:r*r},n);for(let n=0;n<256;n++)for(let a=0;a<256;a++){let o=a*r/256,s=n*r/256,c=o|0,l=s|0,u=o-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(e,t)=>i[t%r*r+e%r];e[(n*256+a)*4+t]=255*((m(c,l)*(1-f)+m(c+1,l)*f)*(1-p)+(m(c,l+1)*(1-f)+m(c+1,l+1)*f)*p)}}let r=new oc(e,256,256);return r.wrapS=r.wrapT=ns,r.magFilter=s,r.minFilter=1008,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}()},r={value:function(){let e=document.createElement(`canvas`);e.width=e.height=1536;let t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,1536,1536);let n=4512,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function i(e,n,a,o,s){let c=[[e,n]];for(let t=0;t<o;t++){let t=1+r()*5;a+=(r()-.5)*.49,e+=Math.cos(a)*t+(r()-.5)*3,n+=Math.sin(a)*t+(r()-.5)*3,c.push([e,n]),s>0&&r()<.041&&i(e,n,a+(r()>.5?1:-1)*(.42+r()),Math.round(o*(.14+.19*r())),s-1)}t.beginPath();for(let e of[-1536,0,1536])for(let n of[-1536,0,1536]){t.moveTo(c[0][0]+e,c[0][1]+n);for(let[r,i]of c)t.lineTo(r+e,i+n)}t.lineWidth=2.2+s*1.4,t.strokeStyle=`rgba(255,255,255,.18)`,t.stroke(),t.lineWidth=.42+s*.53,t.strokeStyle=`rgba(255,255,255,.92)`,t.stroke()}for(let e=0;e<21;e++)i(r()*1536,r()*1536,r()*Math.PI*2,Math.round(44+65*r()),r()>.38?2:1);let a=new bl(e);return a.wrapS=a.wrapT=ns,a.anisotropy=8,a}()},i=new yf({map:ax(!1),normalMap:ax(!0),vertexColors:!0,side:2,roughness:.82});return i.name=`Покрытия • асфальт и мощение`,i.onBeforeCompile=i=>{i.uniforms.roadNoiseMap=n,i.uniforms.roadSplitMap=r,i.uniforms.roadNight=e,i.uniforms.roadEconomy=t,i.vertexShader=`attribute vec4 roadLayer; varying vec4 vRoadLayer; varying vec3 vRoadWorld;
`+i.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
   vRoadLayer=roadLayer; vRoadWorld=position;`),i.fragmentShader=`
uniform sampler2D roadNoiseMap;
uniform sampler2D roadSplitMap;
uniform float roadNight;
uniform float roadEconomy;
varying vec4 vRoadLayer;
varying vec3 vRoadWorld;
float roadRandom(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float roadLine(float distanceToCenter,float halfWidth,float footprint){
 float w=max(.0005,footprint*.58);
 return (1.-smoothstep(halfWidth-w,halfWidth+w,distanceToCenter))*min(1.,halfWidth/w);
}
`+i.fragmentShader.replace(`#include <map_fragment>`,`
 // Surface ID: 0 civil hardware, 1 carriageway, 2 paint, 3 pavers,
 // 4 bituminous walk, 5 unsealed path, 6 kerbstone, 7 parking, 8 slabs.
 int roadKind=int(vRoadLayer.w+.5);
 vec2 rp=vRoadLayer.xy;
 vec2 worldUV=vRoadWorld.xz;
 float roadEdge=vRoadLayer.z-abs(rp.x);
 float metrePixel=max(.0004,max(length(dFdx(worldUV)),length(dFdy(worldUV))));
 vec2 lanePixel=max(vec2(.0004),fwidth(rp));
 vec4 broad=texture2D(roadNoiseMap,worldUV*.022);
 vec4 grain=texture2D(roadNoiseMap,worldUV*.291);
 vec4 dust=texture2D(roadNoiseMap,worldUV*1.27);
 float cloud=.37*broad.x+.28*broad.y+.20*broad.z+.15*grain.x;
 float fineNoise=grain.b*.45+dust.g*.32+grain.a*.23-.5;
 float speckle=(dust.a-.5)*.72+fineNoise;
 float closeRoad=1.-smoothstep(.045,.245,metrePixel);
 float asphaltSplit=texture2D(roadSplitMap,worldUV*.042+vec2(.136,.721)).r;
 vec3 roadGrain=texture2D(map,vMapUv).rgb;
 float roadBump=0.,roadN=.28,roadRough=.88;
 float damp=roadNight*smoothstep(.28,.75,cloud+fineNoise*.08);
 vec3 roadColor=vec3(1.);
 if(roadKind==1||roadKind==4||roadKind==7){
   // Composite the original aggregate at incongruent scales, keeping the
   // tangent-space normal map aligned to the primary texture.
   vec3 gravel=texture2D(map,mat2(.396,-.379,.379,.396)*vMapUv+vec2(.7,.3)).rgb;
   vec3 aggregate=mix(roadGrain,gravel,.19+.29*broad.r);
   float micro=clamp(.78+dot(aggregate,vec3(.2,.6,.2))*.53,.76,1.16);
   roadColor=aggregate*1.62*(.82+.36*cloud+.24*fineNoise);
   roadColor*=mix(vec3(1.03,.99,.934),vec3(.965,1.004,1.067),broad.g);
   float tramline=0.;
   if(roadKind==1){
    float w=2.*vRoadLayer.z;
    float lanes=max(1.,floor(w/3.35+.48));
    float lateral=abs(fract((rp.x+vRoadLayer.z+.09*(broad.g-.5))*lanes/w)-.5)*w/lanes;
    tramline=1.-smoothstep(.055,.49,abs(lateral-.758));
    tramline*=.28+.72*broad.z;
    roadColor*=1.-.205*tramline;
    // Bitumen infill, feathered cut edges and an intermittent sealed joint.
    vec2 patchScale=vec2(3.25,9.1);
    vec2 patchCell=floor((rp+vec2(2.18,4.7))/patchScale);
    vec2 localPoint=(fract((rp+vec2(2.18,4.7))/patchScale)-.5)*patchScale;
    float patchSeed=roadRandom(patchCell);
    vec2 offset=vec2(.77*roadRandom(patchCell+19.)-.39,1.82*roadRandom(patchCell+17.)-.91);
    vec2 bounds=vec2(.31+.67*roadRandom(patchCell+9.),.4+2.46*roadRandom(patchCell+4.));
    vec2 edge=abs(localPoint-offset)-bounds;
    float pad=max(edge.x,edge.y)+.044*fineNoise+.009*speckle;
    float edgePx=min(.23,metrePixel*1.4);
    float activePatch=smoothstep(.694,.734,patchSeed)*closeRoad;
    float inPatch=(1.-smoothstep(-edgePx,edgePx,pad))*activePatch;
    float saw=roadLine(abs(pad),.014,metrePixel)*activePatch;
    roadColor=mix(roadColor,mix(vec3(.43,.445,.468),vec3(.81,.79,.74),step(.953,patchSeed))*micro*(.9+fineNoise*.32),inPatch*.8);
    roadColor*=1.-saw*.57;
    roadBump-=.0017*saw;
    asphaltSplit*=1.-inPatch;
    damp=clamp(damp+roadNight*(inPatch*.2+tramline*.085),0.,1.);
   }
   float shoulder=(1.-smoothstep(.015,.68,roadEdge+.072*fineNoise));
   float gutter=(1.-smoothstep(.022,.14,roadEdge+.028*speckle));
   if(roadKind==7){shoulder=0.;gutter=0.;}
   roadColor=mix(roadColor,vec3(.94,.778,.585)*(.73+.71*fineNoise+.42*speckle),shoulder*(.15+.30*grain.g));
   roadColor*=1.-.49*gutter;
   damp=min(1.,damp+roadNight*shoulder*(.26+.16*grain.g));
   float fineSand=shoulder*closeRoad*smoothstep(.26,.57,speckle);
   roadColor+=vec3(.48,.368,.213)*fineSand;
   roadColor*=1.-.74*asphaltSplit;
   roadColor*=1.-damp*.38;
   roadRough=clamp(.782+.14*fineNoise-.10*tramline-.59*damp,.164,.936);
   roadN=mix(.67,.26,damp);
   roadBump+=.00042*speckle-.003*asphaltSplit;
 }else if(roadKind==2){
   // Missing paint exposes asphalt. Grain and long scuffs wear at separate scales.
   float wear=smoothstep(.57,.82,grain.g*.32+grain.r*.18+.5*dust.g+speckle*.28);
   float chipped=1.-smoothstep(.001,.022,roadEdge+.013*fineNoise);
   float coverage=clamp(.89+.19*fineNoise-.89*wear-.51*chipped,.08,1.);
   roadColor=mix(vec3(.119,.121,.123),vec3(.88,.89,.86),coverage);
   roadColor*=(1.-asphaltSplit*.47)*(1.-.18*damp);
   roadRough=.704-.39*damp;
   roadN=.37;roadBump=.0007*coverage;
 }else if(roadKind==3||roadKind==8||roadKind==6){
   bool lip=roadKind==6;
   vec2 tile=lip?vec2(1.,1.):roadKind==3?vec2(.218,.326):vec2(.621,.621);
   vec2 paved=rp;
   if(roadKind==3)paved.y+=mod(floor(paved.x/tile.x),2.)*tile.y*.5;
   vec2 tileID=floor(paved/tile);
   float block=roadRandom(tileID+11.)-.5;
   float tint=roadRandom(tileID+34.)-.5;
   vec2 seam=(.5-abs(fract(paved/tile)-.5))*tile;
   if(lip){seam.x=1.;seam.y=max(0.,seam.y+.0049*speckle);}
   float joinWidth=lip?.0055:.0032;
   float horizontal=roadLine(max(0.,seam.x+.0011*speckle),joinWidth,lanePixel.x);
   float vertical=roadLine(max(0.,seam.y+.0011*speckle),joinWidth,lanePixel.y);
   float joint=max(horizontal,vertical);
   float bevel=max(roadLine(seam.x,joinWidth*2.0,lanePixel.x),roadLine(seam.y,joinWidth*2.0,lanePixel.y));
   float surf=1.+closeRoad*(.19*block+.18*fineNoise+.12*speckle)+.15*(broad.r-.5);
   roadColor=vec3(surf)*mix(vec3(1.048,.995,.937),vec3(.921,.953,1.047),.5+tint*closeRoad);
   roadColor*=(1.-joint*.73+.116*(bevel-joint))*(1.-damp*.36);
   if(lip){
    float splash=smoothstep(.086,.214,abs(rp.x)+.035*fineNoise)*(.56+.41*grain.g);
    roadColor*=mix(vec3(1.),vec3(.63,.54,.45),splash);
   }else roadColor*=.83+.17*smoothstep(.008,.094,roadEdge);
   roadBump-=.0023*bevel+.0022*joint-.00011*speckle;
   roadRough=.83-.48*damp+.075*block;roadN=.23;
 }else if(roadKind==5){
   roadColor=vec3(.95+fineNoise*.38+speckle*.33);
   roadBump=.00065*speckle;roadN=.69;
 }else{
   roadColor=vec3(.91+.15*(cloud-.5)+.14*fineNoise);
   roadN=.15;
 }
 diffuseColor.rgb*=roadColor;
`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roadRough;`).replace(`#include <normal_fragment_maps>`,`
 vec3 roadMicro=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
 roadMicro.xy*=roadN;
 normal=normalize(tbn*roadMicro);
 vec3 eyeX=dFdx(-vViewPosition),eyeY=dFdy(-vViewPosition);
 vec3 gx=cross(eyeY,normal),gy=cross(normal,eyeX);
 float detRoad=dot(eyeX,gx);
 vec3 deltaN=(dFdx(roadBump)*gx+dFdy(roadBump)*gy)*sign(detRoad)/max(abs(detRoad),.0000001);
 normal=normalize(normal-clamp(deltaN,vec3(-.45),vec3(.45))*closeRoad*(1.-.61*roadEconomy));
`)},i.addEventListener(`dispose`,()=>{n.value.dispose(),r.value.dispose(),i.map?.dispose(),i.normalMap?.dispose()}),{material:i,update:(n,r)=>{e.value=+!!n,t.value=+!!r}}}(),{batches:a,mobile:o}=function(e,t,n,r,i,a){let o=[new mx,new mx],s=new Map,c=new Map;for(let e of t.roads)s.set(e.id,e),e.drive&&e.nodes.forEach((t,n)=>c.set(t,(c.get(t)||0)+(n===0||n===e.nodes.length-1?1:2)));let l=new mx(!0),u=new mx(!0),d=new mx,f=new mx;return{batches:Array.from(function(e,t){let n=new Map;function r(e){let t=Math.floor(e[0]/300),r=Math.floor(e[1]/300),i=t+100*r;return n.has(i)||n.set(i,{x:(t+.5)*300,z:(r+.5)*300,ways:[],kerbs:[],fills:[],parking:[],sites:[],aprons:[],crossings:[],barriers:[]}),n.get(i)}for(let e of t.values())r(e.pts[e.pts.length>>1]).ways.push(e);for(let t of e.curbs||[])r(t[t.length>>1]).kerbs.push(t);for(let t of e.fills||[])r(t[0]).fills.push(t);for(let t of e.parking||[])r(t.pts[0]).parking.push(t);for(let t of e.sites||[])r(t.pts[0]).sites.push(t);for(let e of t.values())if(e.tunnel||!e.offset.every(e=>e>-.14))for(let t of[0,e.pts.length-1])(e.tunnel||e.nodes[t].startsWith(`-`))&&r(e.pts[t]).aprons.push([e,t]);for(let t of e.crossings||[])r(t.pts[0]).crossings.push(t);for(let t of e.barriers||[]){if(t.id===`w1376132572`&&t.kind===`wall`||t.id===`w128979007`)continue;let e=t.id===`w94711901`?{...t,pts:t.pts.slice(1)}:t;r(e.pts[0]).barriers.push(e)}return n.values()}(t,s),t=>{for(let e of t.ways)yx(e,l,n,c);for(let e of t.kerbs)xx(e,u,n);for(let e of t.fills)bx(l,{pts:e},n,.046,gx);for(let e of t.parking)bx(l,e,n,.037,9013896);for(let e of t.sites){let t=e.kind===`pitch`,r=e.kind===`playground`,i=e.kind===`footway`||e.kind===`pedestrian`;bx(l,e,n,.033,t?7903356:r?0xb87b61:i?0xaca8a1:gx)}for(let[e,r]of t.aprons)wx(e,r,l,n);for(let e of t.crossings)Cx(e,l,n,s);for(let e of t.barriers)Sx(e,e.kind===`bridge_pier`?l:d,f,o,n,s);return{x:t.x,z:t.z,street:l.finish(e,r),k:u.finish(e,r,!0),p:d.finish(e,i,!0),f:f.finish(e,a)}}),mobile:o.map(t=>t.finish(e,i,!0))}}(r,t,n,i.material,new Sf({vertexColors:!0,side:2}),new Sf({map:function(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#d8deda`,t.fillRect(0,0,5,128);for(let e=0;e<16;e++)t.fillRect(e*16+1,0,2,128);t.fillRect(0,12,256,3),t.fillRect(0,111,256,3);let n=new bl(e);return n.wrapS=ns,n.anisotropy=4,n}(),vertexColors:!0,side:2,alphaTest:.35}));function c(t,n,r,s=!1,c=!1){i.update(c,r),o[0]&&(o[0].visible=!s),o[1]&&(o[1].visible=s);let l=e.fog instanceof gi?Math.max(1,.00135/e.fog.density):1;for(let e of a){if(e.street){let i=e.street.geometry.boundingSphere;e.street.visible=(i.center.x-t)**2+(i.center.z-n)**2<((r?1330:1860)*l+i.radius)**2}let i=Math.hypot(t-e.x,n-e.z)<(r?450:730);e.k&&(e.k.visible=i),e.p&&(e.p.visible=i),e.f&&(e.f.visible=i)}}return c(0,0,!1),c}(S,D,x),j=r7(S,D,x),ee=function(e,t,n){let r=function(){let e=new am;function t(t){let n=e.load(`./textures/tree-bark-`+t+`.jpg`);return n.wrapS=n.wrapT=ns,n.anisotropy=4,n}let n=t(`Diffuse`);return n.colorSpace=ut,new yf({map:n,normalMap:t(`nor_gl`),normalScale:new G(.65,.65),roughness:.92,vertexColors:!0})}(),i=function(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=S8(83917);for(let e=0;e<4;e++){t.save(),t.translate((e%2+.5)*512,(1+Math.floor(e/2))*512),t.scale(512,-512),t.beginPath(),t.rect(-.486,.001,.972,.984),t.clip();let r=e>=2,i=e%2==1;function a(e,n,r,i,a){t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.strokeStyle=`#625138`,t.stroke()}function o(e,a,o,s){let c=(.048+.043*n())*(r?.76:.91),l=c*(i?.38:.24)*(.72+.42*n());if(Math.abs(e)>.45||Math.abs(e+Math.sin(o)*c)>.46||a>.965||a+Math.cos(o)*c>.956||a<.035)return;let u=s*(.72+.49*n()),d=(108+n()*28)*u,f=(131+n()*22)*u,p=(59+29*n())*u;t.save(),t.translate(e,a),t.rotate(-o);let m=(n()-.5)*l*.75;for(let e of[-1,1]){let n=e>0?.85:1.06;t.fillStyle=`rgb(`+Math.floor(d*n)+`,`+Math.floor(f*n)+`,`+Math.floor(p*n)+`)`,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(e*l*.96,c*.11,e*l+m,c*.52,m,c),t.lineTo(-e*.0015,.004),t.fill()}t.restore()}let s=0,c=0,l=r?19:13;for(let e=0;e<l;e++){let t=(e+1)/l,i=s+(n()-.48)*.048,u=.84*t;a(s,c,i,u,.007*(1.1-t)),s=i,c=u;let d=e%2?-1:1,f=Math.min(.47,.12+.37*Math.sin((.17+.8*t)*Math.PI))*(.71+.29*n()),p=(.13+.27*n())*(1-t*.81),m=r?7:5,h=s,g=c;for(let e=0;e<m;e++){let r=(e+1)/m,i=s+(d*f*.79-s*.35)*r,l=c+p*r+.023*Math.sin(r*3.14);a(h,g,i,l,.0035*(1.25-r));let u=Math.atan2(i-h,l-g)+(e%2?1:-1)*(.5+.8*n()),_=Math.sin(u)*(.077+.079*n()),v=Math.cos(u)*(.083+.054*n());a(i,l,i+_,l+v,.0019);let y=(.61+.26*t+.26*r)*(.71+.46*n());for(let e=0;e<8;e++){let t=(e+1)/8;o(i+_*t,l+v*t,u+(e%2?1:-1)*(.36+n()*1.4),y)}h=i,g=l}}t.restore()}let r=new bl(e);r.colorSpace=ut,r.anisotropy=4;let i=new Sf({map:r,side:2,alphaTest:.29,vertexColors:!0,alphaToCoverage:!0});return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`)},i}(),a=new Cf({depthPacking:3201});ix(r),ix(a);let o=new si,s=(t.trees||[]).map(e=>{let[t,r]=e.p,i=1317;for(let t of e.id)i=Math.imul(i^t.charCodeAt(0),16777619);let a=S8(i),s=e.crown/4.3;o.position.set(t,n(t,r),r),o.rotation.y=a()*Math.PI*2,o.scale.set(s,e.height/14,s),o.updateMatrix();let c=.77+.31*a(),l=new J().setRGB(.62+.5*a(),1,.65+.48*a()).multiplyScalar(c),u=new J().setRGB(1,.97,.91).multiplyScalar(.86+.57*a());return{x:t,z:r,form:Math.floor(a()*8),matrix:o.matrix.clone(),tint:l,trunk:u,scale:e.radius/(.21*s)}}),c=Array.from({length:8},(t,n)=>{let o=s.filter(e=>e.form===n).length;return function(e){let t=S8(56877+e*25149),n=[0,1,2].map(t=>({wood:new tx,green:new tx,roll:S8(51513+1451*e+t*911)})),[r,i,a]=n,o=2.05+t()*1.68,s=t()*w8,c=.38+t()*.8,l=t()*w8,u=.74+t()*.25,d=11+Math.floor(t()*4),f=[new C8(0,-.38,0),new C8,new C8(.015,.38,-.006)],p=[.364,.318,.247];for(let e=0;e<=10;e++){let n=e/10,r=T8(new C8,s,c*n**1.3,1.25+11.11*n);f.push(T8(r,l+e*1.38,.045+.15*t()*n,0)),p.push(.21*(1-.32*n-.62*n*n))}nx(r.wood,f,p,16,!0);for(let e=0;e<5;e++){let t=e*w8/5+l,n=T8(f[1],t,.163,.57+.18*Math.cos(t)),i=T8(f[1],t,.295,.084),a=T8(f[1],t+.13,.52+.09*Math.sin(t*4),-.18);nx(r.wood,[n,i,a],[.073,.128,.042],6)}nx(i.wood,f,p,7,!0),nx(a.wood,[f[0],f[6],f[11]],[.245,.18,.065],4,!0);function m(e,t,r,i,a,o){let{green:s,roll:c}=n[e];for(let n=0;n<a;n++)rx(s,c,t,r+(n===0?0:(n%2?-1:1)*(.46+c()*1.46)),i+(c()-.54)*1.63,o*(.83+c()*.34),e)}for(let e=0;e<d;e++){let n=(e+.77*t())/d,a=l+e*2.4+.85*t(),s=(o+(10.36-o)*n-1.25)/1.111,c=Math.floor(s)+3,p=E8(f[c],f[c+1],s%1),h=T8(p,a,(2.03+.95*t())*(1-.53*n*n),1.18+(1-n)*t()*2.7+.61*n),g=T8(E8(p,h,.37),a+1.6,(t()-.5)*.69,.46*t()),_=T8(E8(g,h,.52),a-1.6,(t()-.5)*.57,(t()-.62)*.67),v=(.099+.04*t())*(1-.61*n);if(nx(r.wood,[p,g,_,h],[v,v*.76,v*.48,.016],7),nx(i.wood,[p,g,h],[v,v*.78,.017],4),m(2,g,a,.69,3,3.68),t()<.62){let e=a-1.08,n=T8(g,e,.42+.68*t(),t()-.4);nx(r.wood,[g,n,T8(n,e+.35,.39,.28)],[.027,.014,.004],4)}for(let e=0;e<5;e++){let n=e<2?g:e<4?_:h,o=a+(e===4?0:(e%2?1:-1)*(.55+t()*.91)),s=T8(n,o,(.44+.69*t())*u,t()*1.39-.12),c=T8(E8(n,s,.49),o+1.57,.32*(t()-.5),-.21*t());nx(r.wood,[n,c,s],[v*.37,.023,.009],5),nx(i.wood,[n,s],[v*.34,.009],3),m(1,c,o,.48,2,2.27);for(let e=0;e<3;e++){let n=e<2?c:s,i=o+(e===2?0:(e?1:-1)*(.6+t())),a=T8(n,i,.32+.34*t(),t()*.94-.29);nx(r.wood,[n,a],[.013,.004],4),m(0,a,i,.43,2,1.42)}}}let h=f[f.length-1];for(let e=0;e<6;e++){let n=e*2.4,i=T8(h,n,.3+.48*t(),t()*.44-.14);nx(r.wood,[h,i],[.018,.005],4),m(0,i,n,.85,3,1.55),m(1,h,n,.81,2,1.92)}return n.map(e=>({wood:e.wood.geometry(),green:e.green.geometry()}))}(n).map(({wood:t,green:s},c)=>{let l=new uc(new Float32Array(o),1).setUsage(ht);t.setAttribute(`trunkScale`,l);let u=new vc(t,r,o),d=new vc(s,i,o);u.customDepthMaterial=a,u.name=`Tree branches `+n+`/`+c,d.name=`Tree leaves `+n+`/`+c;for(let t of[u,d])t.instanceMatrix.setUsage(ht),t.castShadow=c!==2,t.receiveShadow=!0,t.frustumCulled=!1,t.count=0,e.add(t);return{trunk:u,crown:d,scale:l,tier:c}})}),l=c.flat(),u=1/0,d=1/0,f=!1,p=0;return(t,n,r)=>{let i=(r?1320:1810)*(e.fog instanceof gi?Math.max(1,.00135/e.fog.density):1);if(Math.abs(i-p)<15&&f===r&&(t-u)**2+(n-d)**2<9)return;p=i,u=t,d=n,f=r;for(let e of l)e.trunk.count=e.crown.count=0;let a=r?32:72,o=r?109:208;for(let e of s){let r=(e.x-t)**2+(e.z-n)**2;if(r>i**2)continue;let{trunk:s,crown:l,scale:u}=c[e.form][r<a*a?0:r<o*o?1:2],d=s.count++;l.count++,s.setMatrixAt(d,e.matrix),s.setColorAt(d,e.trunk),l.setMatrixAt(d,e.matrix),l.setColorAt(d,e.tint),u.setX(d,e.scale)}for(let e of l){e.scale.needsUpdate=!0;for(let t of[e.trunk,e.crown])t.visible=t.count>0,t.castShadow=e.tier===0||!r&&e.tier===1,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}}(S,D,x),M=function(e,t,n){let r=t.parked||[],[i,a]=t.carGeometry||function(){let{body:e,bonnet:t,style:n}=E3(null,!0),r=new ci;r.add(e,t),r.updateMatrixWorld();let i=[0,1].map(()=>({p:[],n:[],color:[],ix:[]})),a=new K,o=new q,s=n(1521743),c=n(659995);return r.traverse(e=>{if(!(e instanceof X))return;let t=e.material===s,{p:n,n:r,color:l,ix:u}=i[+!t],d=e.geometry,f=n.length/3;o.getNormalMatrix(e.matrixWorld);for(let i=0;i<d.attributes.position.count;i++){a.fromBufferAttribute(d.attributes.position,i).applyMatrix4(e.matrixWorld),n.push(a.x,a.y,a.z),a.fromBufferAttribute(d.attributes.normal,i).applyMatrix3(o).normalize(),r.push(a.x,a.y,a.z);let s=t?new J(0xffffff):e.material===c?new J(2372932).multiplyScalar(.7+Math.abs(a.y)*.9):e.material.color;l.push(s.r,s.g,s.b)}if(d.index)for(let e=0;e<d.index.count;e++)u.push(f+d.index.getX(e));else for(let e=0;e<d.attributes.position.count;e++)u.push(f+e);d.dispose()}),i.map(({p:e,n:t,color:n,ix:r})=>{let i=new mo;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`normal`,new Y(t,3)),i.setAttribute(`color`,new Y(n,3)),i.setIndex(r),i})}(),o=[new xf({vertexColors:!0,side:2,shininess:46,specular:7369332}),new xf({vertexColors:!0,side:2,shininess:57,specular:4671561}),new rs({map:t6(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})],s=[i,a,new af(2.43,5.44).rotateX(-Math.PI/2).translate(0,.018,0)],c=r.map(e=>{let[t,r]=e.p,i=Math.sin(e.a),a=Math.cos(e.a),o=n(t,r)+.057,s=Math.atan((n(t+1.32*i,r-1.32*a)-n(t-1.32*i,r+1.32*a))/2.64),c=Math.atan((n(t+.75*a,r+.75*i)-n(t-.75*a,r-.75*i))/1.5);return{matrix:new ar().makeRotationFromEuler(new hr(s,-e.a,c,`YXZ`)).setPosition(t,o,r),x:t,z:r,paint:new J(b8[e.paint])}}),l=s.map((t,n)=>{let r=new vc(t,o[n],c.length);return r.castShadow=n<2,r.receiveShadow=n<2,r.frustumCulled=!1,r.name=`Машины на парковках`,e.add(r),r}),u=NaN,d=NaN,f=!1;return(e,t,n,r)=>{for(let e of l)e.visible=r;if(!r||Math.hypot(u-e,d-t)<12&&f===n)return;u=e,d=t,f=n;let i=0;for(let r of c)if(Math.hypot(e-r.x,t-r.z)<(n?120:205)){for(let e of l)e.setMatrixAt(i,r.matrix);l[0].setColorAt(i,r.paint),i++}for(let e of l)e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}(S,b,x),N=function(e,t){let n=new Ch(240,{minFilter:s,generateMipmaps:!1}),r=new ah(.18,2500,n),{body:i,bonnet:a,wheels:o,style:c}=E3(t?n.texture:null),l=function(e){let t=new ci,{mesh:n,box:r,tube:i,style:a}=C3(null),o=a(7901336);e&&(o.envMap=e,o.reflectivity=.84);let s=2369322,c=1119257,l=document.createElement(`canvas`);l.width=l.height=256;let u=l.getContext(`2d`),d=11,f=()=>((d=Math.imul(d,1664525)+0x3c6ef35f|0)>>>0)/4294967296,p=u.createImageData(256,256);for(let e=0;e<p.data.length;e+=4){let t=120+f()*130;p.data.set([t,t,t,255],e)}u.putImageData(p,0,0);let m=new bl(l);m.wrapS=m.wrapT=ns,m.repeat.set(7,3),m.anisotropy=8;for(let e of[s,c]){let t=a(e);t.map=m,t.bumpMap=m,t.bumpScale=12e-5,t.specular.set(1513504)}for(let e of[-1,1])i(t,c,[[e*.85,.781,-1.113],[e*.781,1.164,-.75],[e*.694,1.45,-.384],[e*.68,1.43,.92]],.047),i(t,4671817,[[e*.818,.776,-1.019],[e*.756,1.164,-.724],[e*.67,1.44,-.391],[e*.65,1.44,.8]],.036),i(t,3158581,[[e*.794,.77,-.994],[e*.741,1.164,-.697],[e*.657,1.439,-.368]],.005),r(t,s,e*.825,.641,.075,.091,.458,2.13),r(t,g3,e*.829,.89,.075,.055,.037,2.13),r(t,5791848,e*.79,.752,.075,.016,.017,2.13),r(t,g3,e*.831,1.12,.184,.098,.714,.126),r(t,g3,e*.837,.916,-.739,.152,.044,.083).rotation.z=e*.29,r(t,c,e*.936,.944,-.78,.249,.134,.121,.047),r(t,7901336,e*.939,.944,-.69,.209,.102,.035,.016).rotation.y=-e*.288;r(t,s,0,.672,-.733,1.675,.344,.518,.095),r(t,c,0,.826,-.883,1.664,.119,.435,.048);let h=[[-.775,.821,-.514],[-.45,.819,-.48],[0,.812,-.471],[.388,.813,-.475],[.756,.825,-.536]];i(t,4607828,h,.006),i(t,0xaaa699,h.map(([e,t,n])=>[e,t-.013,n]),.001);for(let e=0;e<2;e++){let n=-.717+e*.659;i(t,922134,[[n,.903,-1.033],[n+.25,.906,-1.062],[n+.57,.901,-1.02]],.006),i(t,2699059,[[n+.008,.915,-1.01],[n+.203,.917,-1.06],[n+.379,.91,-1.04]],.005);for(let e=0;e<18;e++)r(t,g3,n+.047+.03*e,.886,-.967,.021,.004,.05,.001)}r(t,c,-.366,.816,-.641,.516,.156,.224,.072),r(t,593169,-.366,.812,-.534,.48,.166,.086,.041),i(t,3423040,[[-.611,.818,-.529],[-.562,.895,-.534],[-.366,.898,-.55],[-.175,.895,-.534],[-.124,.818,-.529]],.006),r(t,1316375,.058,.774,-.572,.331,.206,.056,.018),r(t,_3,.058,.774,-.545,.312,.186,.015,.011),r(t,921878,.058,.774,-.538,.306,.182,.017,.01),r(t,2503480,.058,.774,-.526,.286,.161,.009,.004);for(let e of[-.717,.699]){r(t,8224896,e,.76,-.48,.142,.098,.045,.017),r(t,725013,e,.76,-.457,.132,.089,.017,.009);for(let n=0;n<5;n++)r(t,3226174,e,.728+n*.016,-.446,.119,.005,.009)}let g=new ci;t.add(g),g.position.set(-.366,.782,-.456),g.rotation.x=-.425,n(g,c,new cf(.183,.019,18,80)),n(g,0x9d8270,new cf(.1647,.0013,6,76),0,0,.005);for(let e of[-1,1]){r(g,c,e*.12,.009,0,.112,.062,.027,.011),r(g,7633272,e*.112,-.021,.012,.114,.009,.011);for(let t=0;t<3;t++)r(g,3750973,e*(.094+.022*t),.008,.016,.019,.026,.005,.001);i(g,c,[[e*.156,.055,0],[e*.167,.029,0],[e*.181,.004,0]],.017)}r(g,c,0,0,.008,.164,.146,.053,.037),r(g,4540491,0,-.117,.001,.051,.128,.036);let _=document.createElement(`canvas`);_.width=768,_.height=210;let v=_.getContext(`2d`),y=new bl(_);y.colorSpace=ut,y.anisotropy=4;let b=n(t,new rs({map:y}),new af(.429,.117),-.366,.844,-.466);b.rotation.x=-.339;let x=-1;return e6(t),e6(g),t.traverse(e=>{e.castShadow=!1,e.receiveShadow=!1}),{group:t,update:function(e){g.rotation.z=-e.steer*3.9;let t=Math.round(Math.abs(e.v)*3.6);if(x!==t*e.gear){x=t*e.gear,v.fillStyle=`#0c1015`,v.fillRect(0,0,768,210),v.textAlign=`center`;for(let e of[135,633]){v.beginPath(),v.lineWidth=1,v.strokeStyle=`#78858f`,v.arc(e,105,99,0,2*b3),v.stroke();for(let t=0;t<=40;t++){let n=(t/40*1.48+.76)*b3;v.strokeStyle=t>=35?`#da4b40`:`#adc6d5`,v.lineWidth=t%5?2:3.4,v.beginPath(),v.moveTo(e+90*Math.cos(n),105+90*Math.sin(n)),v.lineTo(e+(t%5?84:76)*Math.cos(n),105+(t%5?84:76)*Math.sin(n)),v.stroke(),t%5==0&&(v.fillStyle=`#e1e8f1`,v.font=`500 18px Segoe UI`,v.fillText(String(t*(e===135?.2:4)),e+63*Math.cos(n),111+63*Math.sin(n)))}let n=((e===135?(.8+t*.046)/8:t/160)*1.48+.76)*b3;v.strokeStyle=`#ff7d43`,v.lineWidth=4,v.beginPath(),v.moveTo(e,105),v.lineTo(e+86*Math.cos(n),105+86*Math.sin(n)),v.stroke(),v.fillStyle=`#b1b9c1`,v.font=`15px Segoe UI`,v.fillText(e===135?`× 1000`:`км/ч`,e,164)}v.fillStyle=`#dfeff7`,v.font=`600 80px Segoe UI`,v.fillText(String(t),384,105),v.font=`19px Segoe UI`,v.fillText(`КМ/Ч`,384,136),v.fillStyle=`#ffcb58`,v.font=`600 29px Segoe UI`,v.fillText(e.gear===1?`D`:`R`,298,103),y.needsUpdate=!0}}}}(t?n.texture:null),u=new ci,d=new X(new af(2.43,5.44).rotateX(-b3/2),new rs({map:t6(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));d.position.y=.026,u.add(i,a,l.group,d),e.add(u);let f=document.getElementById(`dusk`),p=!1,m=-9999,h=-9999,g=0,_=0,v=performance.now();return(n,a,s,y,b=!1)=>{let x=s===`drive`&&y===0;l.group.visible=x,i.visible=s!==`drive`||y===2,d.visible=i.visible;let{pitch:S,roll:C,y:w}=n6(n,a);u.position.set(a.x,w+.008,a.z),u.rotation.set(S,-a.a,C,`YXZ`);let T=performance.now();_-=n.v*Math.min(.08,(T-v)*.001)/.319,v=T;for(let e of o)e.rotation.set(_,e.position.z<0?-n.steer:0,0,`YXZ`);c(y3).emissive.set(Math.abs(g)>Math.abs(n.v)+.01?0xff0800:9963780),g=n.v,x&&l.update(n);let E=!!f?.checked;if(c(y3).emissiveIntensity=E?2.85:1,c(0xebfcff).emissiveIntensity=E?4.8:.72,t&&!b&&s!==`fly`&&(p!==E||Math.hypot(a.x-m,a.z-h)>(i.visible?7:14))){p=E,m=a.x,h=a.z,r.position.set(a.x,a.y+1.2,a.z);let n=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,u.visible=!1;try{r.update(t,e)}finally{u.visible=!0,t.shadowMap.autoUpdate=n}}}}(S,w),P=function(e,t,n){let r=r4(e,t.buildings,n,!1,t),i=r4(e,t.buildings,n,!0,t),a=t.buildings.find(e=>e.id===`w42747325`);if(a){let t=new ci;t.position.set(1578.22,n(a.origin[0],a.origin[1])+8.22,-2372.18);let r=new yf({color:4675176,metalness:.53,roughness:.38}),i=new X(new sf(5.21,36,14,0,Math.PI*2,0,Math.PI*.5),r);i.scale.y=.73,t.add(i);for(let e=0;e<18;e++){let n=new X(new cf(5.21,.046,5,16,Math.PI/2),r);n.rotation.y=e*Math.PI/9,n.scale.y=.73,t.add(n)}let o=new X(new Tl(1.16,1.34,.64,20),r);o.position.y=3.91,t.add(o),t.traverse(e=>{e.receiveShadow=e.castShadow=!0}),e.add(t)}let o=function(e,t,n){let r=new ci;r.name=`Пятая Авеню · 32`,e.add(r);let i=n(1104,-2881);r.position.set(1093.349,i,-2884.781);let a=16.95,o=a*Math.PI/2;function s(e,t=0){let n=Math.min(Math.max(e,0),o),r=.7485-n/a,i=e-n;return[a*Math.sin(.7485)-(a+t)*Math.sin(r)+i*Math.cos(r),-16.95*Math.cos(.7485)+(a+t)*Math.cos(r)+i*Math.sin(r),-r]}let c=`#1261af`,u=`#cbd6db`,d=`#e0e5e6`,f=`#a0acb6`,p=`#303943`,m=new wl,h=[],g=[],_=new si;function v(e,t,n,r,i,a,o,s,c=0){_.position.set(e,t,n),_.rotation.set(0,o,c,`YXZ`),_.scale.set(r,i,a),_.updateMatrix(),h.push(_.matrix.clone()),g.push(new J(s))}function y(e,t,n,r,i,a,o,c=0){let[l,u,d]=s(e,n);v(l,t,u,r,i,a,d,o,c)}function b(e,t,n,r,i,s,c){let l=Math.max(1,Math.ceil((t-e)/1));for(let u=0;u<l;u++){let d=e+(u+.5)*(t-e)/l;y(d,n,r,(t-e)/l*(d>0&&d<o?1+(r+s*.5)/a:1)+.012,i,s,c)}}let x=new yf({metalness:.62,roughness:.077,envMapIntensity:1.8,vertexColors:!0,side:2}),S=[];function C(e,t,n,r,i,c){let l=Math.ceil((t-e)/c),u=(t-e)/l;for(let t=0;t<l;t++){let c=e+(t+.5)*u,[l,d,f]=s(c,i),m=new af(u*(c>0&&c<o?1+i/a:1)+.016,r);m.rotateY(f),m.translate(l,n,d);let h=new J(n<6?`#34404c`:`#758fab`).multiplyScalar(.78+.32*Math.sin(t*7.34+n)),g=h.clone().multiplyScalar(.58);m.setAttribute(`color`,new Y([h,h,g,g].flatMap(e=>e.toArray()),3)),S.push(m),y(c-u/2,n,i+.044,.069,r,.096,n<6?p:`#768ca2`)}y(t,n,i+.044,.069,r,.096,p)}let w=o+67,T=[[-72,0],[0,o],[o,w]];for(let[e,t]of T){let n=(n,r,i,a,o)=>{e===0?b(e,t,n,r,i,a,o):y((e+t)/2,n,r,t-e,i,a,o)};n(10.2,-1.55,23.95,1.4,`#242f3e`),n(.1,-.3,3.5,1.06,`#737883`),C(e,t,3.25,3.18,.02,1.62),n(4.92,.15,.14,.43,p),n(5.53,.06,1.23,.64,`#244b81`),C(e,t,6.94,1.69,.05,2.17),n(7.83,.79,.39,3.05,`#143660`),n(8.53,1.99,1.44,.64,c),n(9.3,1.56,.23,1.5,d),n(11.88,.83,5.16,2.43,u),n(21.95,1.24,.42,2.18,u),n(22.21,1.74,.13,1.23,`#5b626c`);for(let n=e+.6;n<t;n+=6.9)y(n,6.95,.19,.31,1.79,.38,u),y(n,8.56,2.331,.28,1.42,.05,u),y(n,7.6,1.47,.23,.036,.23,`#fff4d0`)}function E(e,t){y((e+t)/2,18.08,.23,t-e,7.42,1.2,u),y((e+t)/2,11.85,2.09,t-e,4.92,.12,c);for(let n of[11.1,14.67,18.24])y((e+t)/2,n+1.79,1.54,t-e,1.82,1.23,c),C(e,t,n,1.79,2.02,1.63);y((e+t)/2,21.27,1.53,t-e,1.57,1.25,c);for(let n=e;n<t;n+=1.6)y(n,21.25,2.16,.026,1.47,.02,`#134986`)}function D(e,t,n){y((e+t)/2,15.67,2.21,t-e,12.64,.18,n);for(let r=e+.96;r<t;r+=.96)y(r,15.67,2.307,.016,12.57,.028,n===c?`#114889`:`#afb7c0`);for(let r=10;r<22;r+=1.25)y((e+t)/2,r,2.309,t-e,.014,.02,n===c?`#12549a`:`#bbc3cd`)}E(-72,0),E(o,w),D(-72,-65,`#d4d8d9`),D(-65,-59,c),D(-51,-21,d),D(-14,-7,c),D(-7,0,d),D(o,o+5.5,d),D(o+5.5,w-4,u);for(let e of[14.6,18])C(o+5.5,w-4,e,1.37,2.39,1.65);for(let e of[-65,-59,-51,-21,-14,-7,o+5.5])y(e,15.64,2.33,.64,12.66,.1,d);for(let e=-51;e<-21;e+=10)for(let t of[11,12.3,14.1,15.1,16.7,17.7])y(e+5,t,2.417,9.3,.062,.1,`#7c838e`);for(let e of[-68.4,o+2.7]){for(let t=10;t<21.6;t+=1.15)y(e,t,2.45,4.3,.083,.16,`#8c98a2`);for(let t of[-1,1])y(e+t*2,15.65,2.42,.11,11.1,.09,`#afb2b1`)}b(0,o,16.65,1,4.76,1.45,`#283649`),C(0,o,17.18,3.83,2.05,1.92),b(0,o,20.56,1.58,3.04,1.45,c);for(let e=.72;e<o;e+=.72)y(e,20.56,2.314,.016,3.05,.055,`#184b85`);let O=t.ring.map(([e,t])=>[e-1093.349,t+2884.781]),k=new of(new wu(O.map(([e,t])=>new G(e,-t))));k.rotateX(-Math.PI/2),k.translate(0,21.64,0);let A=new X(k,new yf({color:8423313,side:2}));A.receiveShadow=!0,r.add(A);for(let e=0;e<6;e++){let[t,n]=O[e],[r,i]=O[e+1],a=-Math.atan2(i-n,r-t),o=Math.hypot(r-t,i-n);for(let[e,s,l]of[[10,24,`#b1bdc9`],[9,1.6,c],[17,2.4,`#455f79`],[21.5,1.25,c]])v((t+r)/2,e,(n+i)/2,o+1.3,s,s>20?1.24:1.4,a,l)}for(let e=0;e<6;e++)y(4+3.5*e,22.86,-3,.12,2.94,.14,f);for(let e of[6,7,18,19])y(e,23.18,-3.1,.34,1.37,.26,d);for(let e=0;e<5;e++)v(-9+e*7,22.29,-41,5,1.21,3.5,0,`#9ca7ae`);let j=new X(E2(S),x);j.receiveShadow=!0,r.add(j),S.forEach(e=>e.dispose());let ee=[[0,o,20.57,2.88,`п я т а я    а в е н ю`,`#1362af`,`white`,``,2.39],[0,o,14.86,1.09,`П И В Н О Й     Колбасофф     Р Е С Т О Р А Н     Колбасофф     П И В Н О Й`,`#183e67`,`#ffe8ad`,``,2.37],[.28,13.1,12.03,4.41,`✤ Перекрёсток`,`#408637`,`white`,`СУПЕРМАРКЕТ     ㉔`,2.39],[13.48,o-.24,12.03,4.41,`ZАМАНИЯ`,`#64519b`,`white`,`СЕТЬ СЕМЕЙНЫХ ПАРКОВ РАЗВЛЕЧЕНИЙ`,2.39],[-6.67,-.26,19.84,3.69,`ВкусВилл`,`#59af87`,`white`,`1 этаж`,2.59],[-6.67,-.26,15.72,3.78,`36,6`,`#20529a`,`white`,`✚  АПТЕКА`,2.59],[-6.67,-.26,11.66,3.71,`⚓︎`,`#302f5c`,`white`,`МОРЕМАНИЯ`,2.59],[-1.55,o-.48,5.54,1.15,`АндерСон      А      АндерСон      А      АндерСон`,`#c61632`,`white`,``,.51],[o,o+7,5.53,1.19,`F R A N C O   V E L L O`,`#182336`,`#f1f3fa`,``,.53],[o+7.22,o+14,5.53,1.15,`▏▎▍▏ D-style`,`#342e26`,`#f0ad54`,``,.53],[-71.6,-62,5.53,1.16,`ИЛЬ ДЕ БОТЭ`,`#2c313f`],[-55,-47.2,5.53,1.16,`ТЕРРИТОРИЯ ЦВЕТОВ`,`#384461`],[-46.9,-38.1,5.53,1.16,`Алёнка`,`#efa635`,`#653019`],[-37.84,-28.5,5.53,1.16,`STARS  COFFEE`,`#747676`],[-28.23,-19.06,5.53,1.16,`◈ Четыре лапы`,`#9b652d`,`#f4d993`],[-18.8,-10,5.53,1.16,`familia`,`#81518e`],[-50.5,-41.5,11.68,2.28,`DNS`,`transparent`,`#ed801c`,``,2.74],[-40.8,-31.2,11.71,2.21,`DANCE`,`transparent`,`#20c5dc`,`ШКОЛА ТАНЦЕВ`,2.74],[-30.95,-21.4,11.75,2.28,`FITNATION`,`transparent`,`#cc1742`,`ФИТНЕС 24/7`,2.74],[-30.9,-21.9,14.72,2.1,`CUT`,`transparent`,`#f8f7ef`,``,2.74],[-40.6,-31.6,17.37,1.55,`◉ БУРГЕР КИНГ`,`transparent`,`#fffaf4`,``,2.74],[o+6.4,o+12.4,11.85,3.68,`М`,`#182e37`,`white`,``,2.62],[o+13.24,o+19.26,11.85,3.68,`BURGER KING`,`#c32419`,`#ffda86`,``,2.62],[o+.4,o+5,20.96,1.06,`ТЕРЕМОК`,`transparent`,`#be202f`,``,2.74]],M=[],N=`#fff`;for(let[e,t,n,i,a,o,c=N,l=``,u=.52]of ee){let d=document.createElement(`canvas`);d.width=Math.min(2048,Math.max(384,Math.ceil((t-e)*86))),d.height=Math.max(108,Math.ceil(i*93));let f=d.width,m=d.height,h=d.getContext(`2d`);if(o!==`transparent`){h.fillStyle=o,h.fillRect(0,0,f,m);let r=h.createLinearGradient(0,0,0,m);r.addColorStop(0,`rgba(255,255,255,.1)`),r.addColorStop(.57,`rgba(255,255,255,0)`),r.addColorStop(1,`rgba(0,0,0,.17)`),h.fillStyle=r,h.fillRect(0,0,f,m),b(e,t,n,u-.124,i+.05,.203,p)}let g=a.startsWith(`п я`),_=(e,t,n,r,i,a)=>{h.save(),h.font=r+` `+Math.ceil(m*t)+`px "Arial", sans-serif`,h.textAlign=`center`,h.textBaseline=`middle`,h.translate(f/2,m*n),h.scale(a*f/Math.max(1,h.measureText(e).width),1),h.shadowColor=`rgba(0,0,0,.7)`,h.shadowBlur=m*.044,h.shadowOffsetY=m*.052,h.fillStyle=i,(g||o===`transparent`)&&(h.fillStyle=g?`#12366c`:`#26252a`,h.fillText(e,0,.064*m),h.fillStyle=i),h.fillText(e,0,0),h.restore()};if(g){h.fillStyle=`#1256a3`,h.fillRect(0,0,f,m);for(let e=0;e<f;e+=f/40)h.fillStyle=`#124d94`,h.fillRect(e,0,1.4,m)}if(n===14.86)for(let e=0;e<5;e++)h.save(),h.translate((e-2)*f/5,0),_([`П И В Н О Й`,`Колбасофф`,`Р Е С Т О Р А Н`,`Колбасофф`,`П И В Н О Й`][e],e%2?.88:.46,.52,`bold`,e%2?`#e22a3f`:`#ffdc98`,.18),h.restore();else _(a,g?.97:l?.49:.7,l?.41:.54,a===`FITNATION`?`italic bold`:`bold`,c,g?.702:a.startsWith(`⚓`)?.36:a===`36,6`?.56:.9),l&&_(l,l.length>20?.147:.205,.803,`bold`,c,l.length<10?.57:l.startsWith(`СУПЕР`)?.49:.81);let v=new bl(d);v.colorSpace=ut,v.anisotropy=12;let y=new yf({map:v,roughness:.58,emissiveMap:v,emissive:0xffffff,alphaTest:.24,side:2});M.push(y);let x=new af(t-e,i,Math.ceil((t-e)*2.3)),S=x.attributes.position;for(let r=0;r<S.count;r++){let[i,a]=s((e+t)/2+S.getX(r),u+.03);S.setXYZ(r,i,S.getY(r)+n,a)}x.computeVertexNormals();let C=new X(x,y);C.name=a,C.castShadow=C.receiveShadow=!0,r.add(C)}for(let e of[-59.1,-9.2]){y(e,14.97,2.095,5.72,12.15,.33,c),y(e,6.89,.34,5.72,1.52,.63,c),y(e,7.37,1.57,5.72,.64,2.46,c);for(let t of[-1,1])y(e+t*2.64,4.59,.38,.43,6.3,1.01,p),y(e+t*1.22,7.01,1.77,.39,.07,.35,`#fff8d1`)}for(let e of[-66,-59,-52,-43,-33,-25,-13,-9,19,31,42]){for(let t of[-1.09,0,1.09])y(e+t,2.96,.23,.087,2.68,.093,f);for(let t of[-.17,.17])y(e+t,2.85,.29,.041,.69,.073,d);y(e,4.31,.23,2.24,.1,.116,f)}b(0,o,.57,2.42,2.24,4.38,`#696a67`),y(-36,.57,1.91,72,2.24,3.73,`#737574`),y(o+33,.57,2,66,2.24,3.8,`#747676`);for(let[e,t]of[[-70,-62],[-54,-31],[-24,-13],[-5,0],[0,18],[29,41]])for(let n=e;n<t;n+=.46){let e=.51+Math.sin(n*4.3)*.064;y(n,1.55,4.1,.54,.52,1.04,`#77746d`),y(n,1.98,4.1,.61,e,1.13,n%2>1?`#45622a`:`#3d5a24`)}for(let e of[-59,-28,-10,22]){let t=e===22?3.9:5.6,a=e===22?4.39:3.68,[o,c]=s(e,a+3.15),l=1.69-(n(o+r.position.x,c+r.position.z)-i);for(let n=0;n<9;n++)y(e,1.52-l*n/9,a+(n+.5)*.36,t,.34,.421,`#929597`),y(e,1.687-l*n/9,a+(n+.95)*.36,t,.027,.055,u);for(let n of[-1,1]){let[r,i,o]=s(e,a),c=(e,a,s,c,l,u=0)=>{let d=n*t*.475;_.position.set(r+Math.cos(o)*d+Math.sin(o)*e,a,i-Math.sin(o)*d+Math.cos(o)*e),_.rotation.set(u,o,0,`YXZ`),_.scale.set(.064,s,c),_.updateMatrix(),h.push(_.matrix.clone()),g.push(new J(l))};for(let e of[.33,.67,1.01])c(1.62,1.69+e-l/2,.069,Math.hypot(l,3.24),d,Math.atan2(l,3.24));for(let e=0;e<=9;e+=3)c(e*.36,2.17-e*l/9,1.06,.068,f)}}let P=(e,t,a,o,s,c,l)=>{let u=.737,d=1093.349+Math.cos(u)*e-Math.sin(u)*t,f=-2884.781+Math.sin(u)*e+Math.cos(u)*t;v(d-r.position.x,n(d,f)-i+a,f-r.position.z,o,s,c,-.737,l)};for(let e of[1.2,4.5,7.8])P(e,11.9,1.4,.113,2.8,.13,f),P(e,11.9,.19,.22,.38,.22,p);P(4.5,12.6,2.8,7.32,.15,2.02,`#a4b2bc`),P(4.5,12.6,2.69,7.29,.08,2,`#505963`),P(4.5,12.3,.6,5.67,.1,.47,`#846049`),P(2.24,11.99,1.53,1.49,2.27,.14,p),P(2.24,12.08,1.53,1.31,2.1,.09,`#5b879e`);let te=new yf({color:`#455363`,roughness:.37,metalness:.42}),F=new Tl(.406,.375,1.06,24);for(let e of[10.4,13.95,17.5]){let t=1093.349+Math.cos(.737)*e-Math.sin(.737)*13.75,a=-2884.781+Math.sin(.737)*e+Math.cos(.737)*13.75,o=new X(F,te);o.position.set(t-r.position.x,n(t,a)+.655-i,a-r.position.z),o.castShadow=o.receiveShadow=!0,r.add(o);for(let e=0;e<6;e++)for(let t=0;t<12;t++){let n=(t+e*.5)*Math.PI/6,r=.384+.004*e;v(o.position.x+r*Math.sin(n),o.position.y+e*.145-.36,o.position.z+r*Math.cos(n),.065,.061,.027,n,`#172127`)}}P(18.3,14.11,2.12,.071,4.19,.071,f),P(18.3,14.11,4.12,.6,1.04,.105,`#2770bb`),P(18.3,14.18,4.25,.45,.48,.025,N);let I=new Ch(384,{generateMipmaps:!0,minFilter:l}),ne=new ah(.6,1800,I);ne.position.set(1101,i+8.8,-2877);let re={value:I.texture},ie={value:0},L={value:0},ae=-1;x.transparent=!0,x.depthWrite=!1,x.side=0,x.onBeforeCompile=e=>{Object.assign(e.uniforms,{shopProbe:re,shopWeight:ie,afterHours:L}),e.vertexShader=`varying vec3 shopWorld;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`
    #include <worldpos_vertex>
    shopWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),e.fragmentShader=`varying vec3 shopWorld; uniform samplerCube shopProbe; uniform float shopWeight,afterHours;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
    vec3 ray=normalize(shopWorld-cameraPosition);
    vec3 r=reflect(ray,n);
    float upper=smoothstep(44.,46.,shopWorld.y);
    vec3 bounced=textureCube(shopProbe,r).rgb*vec3(.67,.79,.94);
    float fresnel=pow(1.-abs(dot(n,ray)),3.);
    outgoingLight=mix(outgoingLight,bounced*mix(.64,1.13,upper),shopWeight*(.64+fresnel*.28));
    diffuseColor.a=mix(.6-afterHours*.24,.96,upper);
    #include <opaque_fragment>`)},addEventListener(`pagehide`,e=>{e.persisted||I.dispose()},{once:!0});let oe=(t,n,i,a,o)=>{let s=(a-1094)**2+(o+2886)**2<155**2;if(ie.value=n||!s?0:1,n||!s||ae===+i)return;let c=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,r.visible=!1;try{ne.update(t,e),ae=+i}finally{r.visible=!0,t.shadowMap.autoUpdate=c}},se=new yf({vertexColors:!0,roughness:.67,emissive:0xffad62}),ce=new rs({color:0xffe8c5}),le=[],ue=[],R=(e,t,n,r,i,a,o,c=!1)=>{let[l,u,d]=s(e,n),f=new wl(r,i,a);f.rotateY(d),f.translate(l,t,u);let p=new Y(new Float32Array(3*f.attributes.position.count),3),m=new J(o);for(let e=0;e<p.count;e++)p.setXYZ(e,m.r,m.g,m.b);f.setAttribute(`color`,p),(c?ue:le).push(f)},de=4192,fe=()=>((de=Math.imul(de,1664525)+0x3c6ef35f)>>>0)/4294967296;for(let e=-71;e<o+42;e+=3.12)if(R(e,3.28,-.726,2.92,2.96,.056,fe()>.42?`#865d48`:`#c79868`),R(e,4.6,-.39,.42,.048,.49,N,!0),R(e,4.44,-.42,.04,.3,.04,p),R(e,4.26,-.42,.19,.13,.17,N,!0),R(e-1.47,3.33,-.47,.15,3.11,.64,`#433432`),e>0&&e<o||e<-30&&e>-38){R(e,2.34,-.41,1.47,.09,.55,`#bc8b60`);for(let t of[-.6,.6])R(e+t,1.99,-.42,.066,.71,.08,`#563625`),R(e+t*1.59,2.18,-.425,.49,.95,.12,`#895d3f`);R(e+.26,2.47,-.39,.16,.22,.16,`#e0d7c4`)}else for(let t=0;t<3;t++){R(e,2.03+t*.55,-.46,2.21,.06,.43,`#564138`);for(let n=0;n<7;n++){let r=fe()*.21+.19;R(e-1.04+n*.29,2.07+t*.55+r*.5,-.39,.19,r,.17,[`#b96634`,`#9b3a30`,`#223343`,`#f1cf88`,`#577174`,`#fffbea`][Math.floor(fe()*6)])}}for(let e=-69;e<66;e+=2.65)R(e,7.58,1.58,.15,.035,.15,N,!0);for(let[e,t]of[[le,se],[ue,ce]]){let n=new X(E2(e),t);n.receiveShadow=!0,r.add(n),e.forEach(e=>e.dispose())}let pe=new vc(new rf(1,0),new Sf,2700),me=0;for(let[e,t]of[[-70,-62],[-54,-31],[-24,-13],[-5,0],[0,18],[29,41]])for(let n=e;n<t;n+=.037){let[e,t]=s(n,4.1+(fe()-.5)*1.15),r=fe()*.172+.104;_.position.set(e,1.98+fe()*.27,t),_.rotation.set(fe(),fe(),fe()),_.scale.set(r,r*.89,r),_.updateMatrix(),pe.setMatrixAt(me,_.matrix),pe.setColorAt(me++,new J(`#496631`).multiplyScalar(.6+fe()*.72))}pe.castShadow=pe.receiveShadow=!0,pe.count=me,r.add(pe);for(let e=-65;e<32;e+=1.25)for(let t of[9.77,11.06,12.35,13.64])P(e,t,.055,1.25,.167,1.29,fe()>.5?`#a59e93`:`#a9a297`);let he=30.54;P(he,13.93,2.78,.108,5.56,.108,f),P(he,13.93,.43,.215,.86,.215,f),P(he,14.12,2.43,.465,.944,.255,`#1d242c`),P(he,14.19,4.96,.94,.94,.108,`#deee4c`),P(he,14.26,4.96,.766,.766,.036,`#14529f`);let ge=e=>{let t=document.createElement(`canvas`);t.width=t.height=180;let a=t.getContext(`2d`);if(a.fillStyle=`white`,e){a.beginPath(),a.moveTo(90,7),a.lineTo(172,167),a.lineTo(8,167),a.fill(),a.fillStyle=`#222731`;for(let e=0;e<5;e++)a.fillRect(32+e*25,149,14,11);a.translate(26,36),a.scale(.69,.69)}else a.fillStyle=`#ff3428`;a.strokeStyle=a.fillStyle,a.lineCap=`round`,a.lineWidth=13,a.beginPath(),a.arc(92,35,13,0,2*Math.PI),a.fill(),a.beginPath(),a.moveTo(92,61),a.lineTo(86,102),a.lineTo(58,152),a.moveTo(86,102),a.lineTo(124,151),a.moveTo(55,94),a.lineTo(91,61),a.lineTo(125,92),a.stroke();let o=new bl(t);o.colorSpace=ut;let s=new X(new af(e?.76:.41,e?.76:.41),new rs({map:o,transparent:!0,alphaTest:.32})),c=e?14.288:14.255,l=he*Math.cos(.737)-c*Math.sin(.737),u=he*Math.sin(.737)+c*Math.cos(.737);s.position.set(l,n(1093.349+l,-2884.781+u)-i+(e?4.96:2.64),u),s.rotation.y=-.737,r.add(s)};ge(!0),ge(!1);let _e=new vc(m,new yf({roughness:.7}),h.length);return h.forEach((e,t)=>{_e.setMatrixAt(t,e),_e.setColorAt(t,g[t])}),_e.receiveShadow=_e.castShadow=!0,r.add(_e),e.userData.avenue={signs:ee.length,panes:S.length,parts:h.length},Object.assign((e,n,i)=>{r.visible=(e-t.origin[0])**2+(n-t.origin[1])**2<1750**2;for(let e of M)e.emissiveIntensity=i?1.31:.23;x.emissive.setHex(i?2235417:0),L.value=+i,se.emissiveIntensity=i?.36:.015,ce.color.setHex(0xffde9f).multiplyScalar(i?3.4:1.28)},{reflect:oe})}(e,t.buildings.find(e=>e.id===S2),n);return Object.assign((e,t,n,a)=>{r(e,t,n),i(e,t,n,a),o(e,t,n)},{reflect:o.reflect})}(S,D,x);b.retail=D.retail;let te=$(`retail`);te.checked=c4(`retail`)!==`false`,te.onchange=()=>l4(`retail`,String(te.checked));let F=function(e,t,n){let r=new Worker(new URL(new URL(`cells.worker-BA7Dh3CD.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),i=new Uint8Array(y6*y6),a=new oc(i,y6,y6,O);a.magFilter=a.minFilter=s,a.wrapS=a.wrapT=ns,a.needsUpdate=!0;let o={value:new G},c={value:105},l={ready:0,loaded:0,released:0,errors:0,active:0,atlasBytes:i.byteLength,materials:0};e.userData.surfaceCells=l;let u=Object.keys(t.edits||{}),d=[];for(let e of t.trees||[])u.includes(e.id)&&d.push([e.id,...e.p,...e.p,Math.max(.85,e.radius*6),.53],[e.id,...e.p,...e.p,Math.max(1,e.crown*1.12),.17]);for(let e of t.buildings||[])if(u.includes(e.id)&&!e.base){for(let t of[e.ring,...e.holes])for(let n=0;n<t.length;n++)d.push([e.id,...t[n],...t[(n+1)%t.length],2.3,.39]);for(let t of e.doors)d.push([e.id,...t.p,...t.p,1.9,.47])}r.postMessage({kind:`edits`,ids:u,extra:d});let f=new Set;e.traverse(t=>{let r=t.material;if(!r?.map||!r.vertexColors)return;let i=t.parent?.name===`Улицы и проезды`&&r.isMeshStandardMaterial,s=t.parent===e&&r.isMeshLambertMaterial&&r.map.repeat?.x===.9;if(!i&&!s)return;if(i){let e=t.geometry.getAttribute(`position`),r=new Uint8Array(e.count);for(let t=0;t<e.count;t++){let i=Math.abs(e.getY(t)-n(e.getX(t),e.getZ(t)));r[t]=Math.round(255*ln.clamp(1.15-i*2,0,1))}t.geometry.setAttribute(`contact`,new wa(r,1,!0))}if(f.has(r))return;f.add(r),l.materials++;let u=r.onBeforeCompile;r.onBeforeCompile=(e,t)=>{u.call(r,e,t),e.uniforms.localShade={value:a},e.uniforms.shadeOrigin=o,e.uniforms.shadeRange=c,e.vertexShader=(i?`attribute float contact;`:``)+`varying float aoFactor; varying vec2 localXZ;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
localXZ=(modelMatrix*vec4(position,1.)).xz; aoFactor=`+(i?`contact;`:`1.;`)),e.fragmentShader=`varying float aoFactor; varying vec2 localXZ; uniform sampler2D localShade; uniform vec2 shadeOrigin; uniform float shadeRange;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
     float localD = distance(localXZ,shadeOrigin);
     if(localD<shadeRange)diffuseColor.rgb*=1.-aoFactor*texture2D(localShade,localXZ/384.).r*(1.-smoothstep(shadeRange*.68,shadeRange,localD));`)},r.needsUpdate=!0});let p=new Map,m=new Set,h=new Uint8Array(262144);function g(e,t){let n=(e.i%3+3)%3*512,r=(e.j%3+3)%3*512;for(let e=0;e<512;e++)i.set(t.subarray(e*512,(e+1)*512),(r+e)*y6+n);a.needsUpdate=!0}function _(){for(let e of[...p.values()].sort((e,t)=>e.priority-t.priority)){if(m.size>=2)break;e.ready||m.has(e.key)||(m.add(e.key),r.postMessage(e))}l.ready=[...p.values()].filter(e=>e.ready).length,l.active=m.size}r.onmessage=e=>{let{key:t,bytes:n,error:r}=e.data;m.delete(t);let i=p.get(t);i&&(r?(l.errors++,console.warn(r)):(g(i,n),l.loaded++),i.ready=!0),_()};let v=1/0,y=1/0;return addEventListener(`pagehide`,e=>{e.persisted||(r.terminate(),a.dispose(),p.clear(),m.clear())},{once:!0}),function(e,t,n,r){o.value.set(e,t),c.value=n?66:105;let i=e+17*Math.sin(r),a=t-17*Math.cos(r),s=Math.floor(i/128),u=Math.floor(a/128);if(s!==v||u!==y){v=s,y=u;for(let[e,t]of p)(Math.abs(s-t.i)>1||Math.abs(u-t.j)>1)&&(g(t,h),p.delete(e),l.released++);for(let e=s-1;e<=s+1;e++)for(let t=u-1;t<=u+1;t++){let n=e+`_`+t,r=Math.hypot(i-(e+.5)*128,a-(t+.5)*128),o=p.get(n);o?o.priority=r:p.set(n,{i:e,j:t,key:n,priority:r,ready:!1})}_()}}}(S,b,x),I=new URLSearchParams(location.search),ne=$(`dusk`),re=c4(`drive-dusk`),ie=ne.checked=I.has(`dusk`)||!I.has(`day`)&&(re===null?!a4:re===`true`);$(`dusk`).onchange=()=>{ie=ne.checked,l4(`drive-dusk`,String(ie))};let L=new a3(b,x),ae=L.spawn([-165,65],`w75783290`,-.72)??L.spawn([-189,38],``,-.72),oe=function(e,t,n,r){let i=[],a=[],o=new ci,s=new ci;e.add(o,s),s.name=`Уличное освещение · оценка`;let c=(e,t=!1,n=!1)=>i.push({pos:e,door:t,approx:n});for(let e of t.barriers)if(e.kind===`street_lamp`){let[t,r]=e.pts[0];c(new K(t-1.28*e.dz,n(t,r)+7.41,r+1.28*e.dx))}let l=[];for(let e of t.roads){if(!e.drive||![`primary`,`secondary`,`tertiary`,`residential`].includes(e.kind)||e.tunnel||e.bridge||e.passage||e.layer||e.width<5)continue;let t=10;for(let i=1;i<e.pts.length;i++){let o=e.pts[i-1],s=e.pts[i],u=y4(o,s),d=x4(o,s);if(!(u<.2)){for(;t<u;t+=e.width>=10?32:29){let i=b4({x:o[0],z:o[1],y:0,a:d},t),s=e.width>12?[1,-1]:[e.name===`Карамышевская набережная`?-1:1];for(let t of s){let o=b4({x:i[0],z:i[1],y:0,a:d},0,t*(e.width*.5+.88)),[s,u]=o,f=n(s,u);if(l.some(e=>y4(e,o)<12)||Math.abs(f-n(...i))>.78||r.hit(s,u,f,.22,!0,6)||r.lines.get(s,u).some(e=>e.r.drive&&w4(s,u,e.a,e.b)<e.r.width*.5+.32))continue;let p=x4(o,i);l.push(o),a.push({x:s,y:f,z:u,dir:p});let m=b4({x:s,y:f,z:u,a:p},1.65);c(new K(m[0],f+7.91,m[1]),!1,!0)}}t-=u}}}let u=new yf({color:6777194,metalness:.45,roughness:.51}),d=new yf({color:0xa2a4a6,metalness:.28,roughness:.66}),f=new si;function p(e,t){let n=new vc(e,t,a.length);a.forEach((e,t)=>{f.rotation.set(0,-e.dir,0),f.position.set(e.x,e.y,e.z),f.updateMatrix(),n.setMatrixAt(t,f.matrix)}),n.receiveShadow=!0,n.castShadow=!0,s.add(n)}p(new Tl(.054,.112,7.72,10).translate(0,3.77,0),u),p(new Tl(.135,.194,1.04,10).translate(0,.48,0),u),p(new Tl(.038,.052,1.67,8).rotateX(-1.22).translate(0,7.74,-.75),d),p(new Tl(.021,.024,1.28,7).rotateX(-.85).translate(0,7.4,-.46),u),p(new wl(.31,.118,.82).translate(0,8.012,-1.65),d),p(new wl(.25,.046,.69).translate(0,7.933,-1.65),new rs({color:0xc6c2b8}));let m=new Set;for(let e of t.buildings)if(e.base<.1)for(let t of e.doors){if(m.has(t.id)||t.kind===`garage`)continue;let r=t.p,i=3,a;for(let t of[e.ring,...e.holes])for(let n=1;n<t.length;n++){let o=t[n-1],s=t[n],c=w4(...r,o,s);if(c>=i)continue;let l=x4(o,s),u={x:r[0],y:0,z:r[1],a:l},d=b4(u,0,.8);a=T4(...d,e.ring)?b4(u,0,-.8):d,i=c}i>.42||!a||(m.add(t.id),c(new K(a[0],n(...r)+2.39,a[1]),!0))}let h=new vc(new sf(1,10,6),new rs({color:new J(16,10,5.7)}),i.length);o.add(h);let g=new Float32Array(i.length*3),_=new Float32Array(i.length),v=new mo;v.setAttribute(`position`,new wa(g,3)),v.setAttribute(`scale`,new wa(_,1));let y={value:1},b=new _l(v,new _f({transparent:!0,depthWrite:!1,blending:2,uniforms:{height:y},vertexShader:`attribute float scale; uniform float height; varying float opacity;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;float w=max(-p.z,.5);
    gl_Position.z-=.015/w;
    gl_PointSize=clamp(height*scale/w,7.,260.);opacity=1.-smoothstep(65.,245.,w);}`,fragmentShader:`varying float opacity;
    void main(){
     vec2 v=gl_PointCoord*2.-1.;float d=length(v);
     float f=(.83*exp(-d*21.)+.16*exp(-d*4.8)+.065*exp(-length(v*vec2(3.,22.))))*(1.-smoothstep(.6,1.,d));
     gl_FragColor=vec4(1.,.64,.31,f*opacity);
    }`}));b.frustumCulled=h.frustumCulled=!1,o.add(b);let x;e.userData.lights={interpolated:a.length,canopies:m.size,osm:i.length-a.length-m.size};let S=Array.from({length:6},()=>{let t=new Cm(0xffcf8d,0,22,2);return e.add(t),t}),C=[-.57,.57].map(()=>{let t=new xm(0xfff3d8,0,47,.46,.73,1.31);return e.add(t,t.target),t}),w=[],T=1e4,E=1e4;return(e,t,n,r=!0)=>{if(o.visible=e,x!==r&&(function(e){let t=0;s.visible=e,x=e;for(let n of i)(!n.approx||e)&&(f.position.copy(n.pos),f.rotation.set(0,0,0),f.scale.set(...n.door?[.14,.052,.102]:[.129,.053,.32]),f.updateMatrix(),h.setMatrixAt(t,f.matrix),n.pos.toArray(g,t*3),_[t]=n.door?2.3:4.6,t++);h.count=t,h.instanceMatrix.needsUpdate=!0,v.attributes.position.needsUpdate=!0,v.attributes.scale.needsUpdate=!0,v.setDrawRange(0,t)}(r),T=1e4),!e){for(let e of[...S,...C])e.intensity=0;return}y.value=innerHeight*devicePixelRatio;let a=n.position;if(Math.hypot(a.x-T,a.z-E)>2.5){T=a.x,E=a.z,w=i.filter(e=>(!e.approx||r)&&e.pos.distanceToSquared(a)<13225);for(let e of w)e.rank=e.pos.distanceTo(a)*(e.door?1.75:1);w.sort((e,t)=>e.rank-t.rank)}S.forEach((e,t)=>{let n=w[t];if(!n){e.intensity=0;return}let r=ln.smoothstep((w[6]?.rank||130)-n.rank,0,10);e.position.copy(n.pos),e.distance=n.door?8.8:22,e.intensity=(n.door?16:174)*r,e.color.setHex(n.door?0xffbf74:0xffd698)}),C.forEach((e,n)=>{let r=n?.58:-.58,i=b4(t,2.32,r),a=b4(t,18,r*2.4);e.position.set(i[0],t.y+.695,i[1]),e.target.position.set(a[0],t.y-.42,a[1]),e.intensity=108})}}(S,b,x,L),se=function(e,t,n){let r=function(e){let t=[],n=65109,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let n of e){let e=n.speed<9?116:n.speed>12?80:77;for(let i=15+r()*55;i<n.length-12;i+=e*(.59+.86*r())){for(let{s:e}of n.cross)Math.abs(e-i)<18&&(i=e+18);if(i>n.length-11)break;let e=n.speed*(.91+r()*.17),a={...n.path[0],lane:n,s:i,cruise:e,body:new J(c6[Math.floor(r()*c6.length)]),brake:0,v:e,target:e,present:1};l6(a),t.push(a),n.traffic.push(a)}}return t}(function(e,t){let n=[],r=[];for(let t of e)if(!(!t.name||!i3(t,!0)||t.tunnel||t.pts.length<2||t.width<5.8||![`tertiary`,`secondary`,`residential`,`primary`].includes(t.kind)))for(let e of t.oneway?[Math.sign(t.oneway)]:[1,-1]){let r=e===1?0:t.pts.length-1,i=t.pts.length-1-r;n.push({r:t,step:e,first:r,last:i,a:x4(t.pts[r],t.pts[r+e]),endA:x4(t.pts[i-e],t.pts[i])})}let i=new Set,a=new Map,o=new Set;for(let e of n){let t=.66;for(let r of n){if(r.r===e.r||r.r.name!==e.r.name||!!r.r.oneway!=!!e.r.oneway||r.r.nodes[r.first]!==e.r.nodes[e.last])continue;let n=Math.abs(S4(r.a-e.endA));n<t&&(t=n,a.set(e,r))}a.has(e)&&o.add(a.get(e))}for(let e of n){if(i.has(e)||o.has(e))continue;let n=[];for(let t=e;t&&!i.has(t);t=a.get(t)){i.add(t);for(let e=t.first;e!==t.last+t.step;e+=t.step){let r=t.r.pts[e];(!n.length||y4(r,n.at(-1).pt)>.06)&&n.push({r:t.r,i:e,pt:r})}}let s=e.r.oneway?670:355;if(n.reduce((e,t,r)=>r?e+y4(t.pt,n[r-1].pt):0,0)<s)continue;let c=e.r.kind===`residential`?8:e.r.oneway?14.2:11.25,l=[];for(let e=0;e<n.length;e++){let{r,i,pt:a}=n[e],o=x4(n[Math.max(0,e-1)].pt,n[Math.min(n.length-1,e+1)].pt),s=r.width/Math.max(2,r.lanes||2),c=r.oneway&&r.lanes%2?0:s*.5,u=Math.cos(o),d=Math.sin(o),f=a[0]+u*c,p=a[1]+d*c,m=e=>m4(r,i||1,+!!i,f+u*e,p+d*e,t.ground,.063),h=m(0),g=Math.atan((m(.76)-m(-.76))/1.52),_=l.at(-1),v=_?_.s+Math.hypot(f-_.x,p-_.z):0;l.push({x:f,y:h,z:p,a:o,pitch:0,roll:g,s:v})}let u=[];function d(){if(u.length>2&&u.at(-1).s-u[0].s>s){let t=u[0].s;for(let e=0;e<u.length;e++){let n=u[e],r=u[Math.max(0,e-1)],i=u[Math.min(e+1,u.length-1)];n.s-=t,n.a=Math.atan2(i.x-r.x,r.z-i.z),n.pitch=Math.atan2(i.y-r.y,Math.hypot(i.x-r.x,i.z-r.z))}r.push({name:e.r.name,path:u,length:u.at(-1).s,speed:c,cross:[],traffic:[]})}u=[]}for(let e of l)t.hit(e.x,e.z,e.y,1.02)?d():u.push(e);d()}let s=new Map,c=[];for(let e of r)for(let t of e.path){let n=Math.floor(t.x/7)*1e4+Math.floor(t.z/7);for(let r of[-1e4,0,1e4])for(let i of[-1,0,1]){let a=s.get(n+r+i);if(a)for(let n of a){if(n.lane.name===e.name||Math.abs(t.y-n.p.y)>2.7||u6(t,n.p)>3.6)continue;let r=c.find(e=>u6(e.p,t)<15);r||(r={p:t,lanes:new Map,j:{release:0}},c.push(r)),r.lanes.set(e,t.s),r.lanes.set(n.lane,n.p.s)}}s.has(n)||s.set(n,[]),s.get(n).push({lane:e,p:t})}for(let e of c)for(let[t,n]of e.lanes)t.cross.push({s:n,j:e.j});return r}(t.roads,n)),i=function(e,t,n){let r=new rs({map:t6(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=new rs({vertexColors:!0,transparent:!0,side:2,blending:2,depthWrite:!1,fog:!1});i.forceSinglePass=!0;let a=new yf({vertexColors:!0,metalness:.36,roughness:.28,side:2}),o=new yf({vertexColors:!0,metalness:.15,roughness:.43,side:2}),s=new uc(new Float32Array(n),1).setUsage(ht),c=new af(2.43,5.44).rotateX(-Math.PI/2).translate(0,.023,0),l=[...t,c,function(){let e=[],t=[],n=[];function r(r,i,a,o,s){let c=e.length/3;for(let[n,c,l,u]of[r,i,a,o])e.push(n,c,l),s?t.push(u,u*.916,u*.791):t.push(u,u*.028,u*.008);n.push(c,c+1,c+2,c,c+2,c+3)}for(let e of[-1,1])for(let t of[!0,!1]){let n=t?-1:1;function i(r,i,a){let o=t?.424+.389*r:.292+.53*r,s=(t?.489+.124*r:.678+.055*r)+i*(t?.133:.146)*(1-.45*r),c=2.241-.004*r-.117*Math.max(0,(o-.49)/.338)**4;return[e*o,s,n*c,a]}for(let e=0;e<6;e++){let n=e/6,a=(e+1)/6;for(let[e,o,s]of[[.11,.95,t?1.77:.6],[.69,.92,t?2.55:1.32]])r(i(n,e,s),i(n,o,s),i(a,o,s),i(a,e,s),t)}for(let i of[!1,!0]){let a=i?t?1.79:1.04:t?.41:.279,o=i?t?5.4:3.04:2.257,s=i?t?.11:.064:t?.77:.298;function c(r,c){let l=Math.cos(r)*c,u=Math.sin(r)*c;return[e*(t?.62:.58)+l*a,i?.026:(t?.611:.762)+a*u,n*(o+(i?u*(t?4.15:1.18):0)),s*(1-c)**(i?1.7:3.25)]}for(let e=0;e<12;e++)for(let n=0;n<3;n++){let i=e*Math.PI/6,a=(e+1)*Math.PI/6,o=n/3,s=o+1/3;r(c(i,o),c(i,s),c(a,s),c(a,o),t)}}}let i=new mo;return i.setIndex(n),i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`color`,new Y(t,3)),i}()];return[a,o,r,i].map((t,r)=>{let i=new mo;i.setIndex(l[r].index);for(let[e,t]of Object.entries(l[r].attributes))i.setAttribute(e,t);i.setAttribute(`presence`,s),t.onBeforeCompile=e=>{e.vertexShader=`attribute float presence; varying float visibility;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
visibility=presence;`),e.fragmentShader=`varying float visibility;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
     if(visibility<.999&&visibility<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;`),r===3&&(e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
     if(position.z<0.)vColor.rgb=color.rgb*instanceColor.g;
     else vColor.rgb=color.rgb*instanceColor.r;`))};let a=new vc(i,t,n);return a.instanceMatrix.setUsage(ht),a.frustumCulled=!1,a.name=`Трафик · `+[`кузов`,`детали`,`тени`,`свет`][r],a.castShadow=!1,a.receiveShadow=r<2,a.count=0,e.add(a),a})}(e,t.carGeometry,Math.max(1,r.length)),a=i[0].geometry.getAttribute(`presence`),o=new hr,s=new ar,c=new J,l=new G,u=!1,d=0,f=0;return function(e,t,n,p,m){for(let e of i)e.visible=m;if(!m){u=!1;return}if(n=_4(n,0,.15),!u||Math.hypot(e.x-l.x,e.z-l.y)>8){d=f=0;for(let t of r)u6(t,e)<3.15&&(t.present=0)}else if(n>1e-5){let t=1-Math.exp(-n*12);d=v4(d,_4((e.x-l.x)/n,-40,40),t),f=v4(f,_4((e.z-l.y)/n,-40,40),t)}l.set(e.x,e.z),u=!0,function(e,t,n,r,i,a){for(let t of e)for(let{s:e,j:n}of t.lane.cross)n.owner&&(n.owner.s>n.release||n.owner.s<n.release-65)&&(n.owner=void 0),!n.owner&&e-t.s<36&&t.s<e+9&&e>10&&e<t.lane.length-10&&(n.owner=t,n.release=e+9);for(let o of e){let e=o.lane.path.at(-1),s=o.lane.path[0],c=t.x-o.x,l=t.z-o.z,u=Math.sin(o.a),d=-Math.cos(o.a),f=c*u+l*d,p=Math.abs(l*u-c*d),m=i*u+a*d,h=Math.abs(o.y-t.y)<2.1&&Math.abs(f)<75,g=h&&p<2.25,_=o.cruise;g&&f<0&&f>-45&&m>0&&(_=Math.max(_,Math.min(32,m+_4((25+f)*.21,0,5)))),g&&f>=0&&(_=Math.min(_,Math.sqrt(Math.max(0,(f-8)*10.5))),o.v=Math.min(o.v,Math.sqrt(14.6*Math.max(0,f-6.2))));let v=u6(n,e)<251||u6(t,e)<118,y=u6(n,s)>251&&u6(t,s)>118;(v||!y)&&(_=Math.min(_,Math.sqrt(8*Math.max(0,o.lane.length-o.s-13))));let b=1/0;for(let e of o.lane.traffic){if(e===o)continue;let t=e.s-o.s;if(b=Math.min(b,e.s),t>0&&t<70){let n=e.v+.62*(t-7.4-o.v*.93);_=Math.min(_,Math.max(0,n),Math.sqrt(9*Math.max(0,t-7)+e.v*e.v))}}for(let{j:e,s:t}of o.lane.cross)e.owner&&e.owner!==o&&t-o.s>0&&t-o.s<45&&(_=Math.min(_,Math.sqrt(9*Math.max(0,t-o.s-12))));b<28&&(_=Math.min(_,Math.sqrt(9*Math.max(0,o.lane.length-o.s-7)))),!v&&y&&b>=28&&o.s>=o.lane.length-10&&(o.s=10,o.v=o.cruise,l6(o)),o.target=_;let x=h&&p<2.04&&Math.abs(f)<5.15||o.present===0&&u6(o,n)<39?0:1;o.present+=_4(x-o.present,-12*r,3*r)}for(let t of e)t.brake=t.v>t.target+.38||t.v<.32?.48:Math.max(0,t.brake-r),t.v+=_4(t.target-t.v,-7.3*r,r*(t.target>t.cruise?5.9:2.35)),t.s=Math.min(t.lane.length,t.s+t.v*r),l6(t)}(r,e,t.position,n,d,f);let h=0;for(let e of r){let n=u6(e,t.position);if(!(n>=244||e.present<=0)){a.setX(h,Math.min(e.present,_4((244-n)/47,0,1))),s.makeRotationFromEuler(o.set(e.pitch,-e.a,e.roll,`YXZ`)).setPosition(e.x,e.y,e.z);for(let e of i)e.setMatrixAt(h,s);i[0].setColorAt(h,e.body),c.setRGB(e.brake>0?2.18:p?.91:.088,p?1.45:.139,0),i[3].setColorAt(h,c),h++}}a.needsUpdate=!0;for(let e of i)e.count=h,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}(S,b,L),ce=$(`traffic`),le=!1,ue=null;$(`parked`).onchange=()=>{L.parked=$(`parked`).checked};let R=new u3(L,ae),de={...ae},fe={...ae},pe=`drive`,me=`drive`,he=0,ge=0,_e=0,ve=c4(`quality`)===`fast`,ye=0,be=performance.now(),xe=0,Se=0,Ce=0,we=0,Te=new Set,Ee=()=>pe===`drive`?R.p:pe===`walk`?de:fe,et=JSON.parse(c4(`vsem-position`)||`null`);et&&!L.check(et)&&!L.sample(et.x,et.z,et.y).off&&(R=new u3(L,et));function tt(){l4(`vsem-position`,JSON.stringify(R.p))}let nt=0;function rt(e=0){nt=e,C.fov=e?_4(360/Math.PI*Math.atan(Math.tan(e*Math.PI/360)/C.aspect),46,99):65,C.updateProjectionMatrix()}function it(e){rt(),ue=null,R=new u3(L,e),pe=`drive`,he=0,ge=_e=0,Te.clear(),tt(),pt()}let at={data:b,w:L,scene:S,cam:C,renderer:w,pos:Ee,reset:it,home:ae,keys:Te,toast:u7,get car(){return R},get mode(){return pe},get view(){return he},get yaw(){return ge},get fast(){return ve},get first(){return we},get pitch(){return _e},map:!1,route:[],times:[],manual:!1,look(e,t=0){pe=`fly`,fe={...e},_e=t,ge=0,pt()},quality:ot,strict:ft,observe:lt,get demo(){return!!ue},startDemo:st,step:(e,t,n=!1)=>R.tick(e,t,n)},z=function(e){let{data:t,w:n}=e,r=o7(`mini`),i=o7(`plan`),a=o7(`query`),o=o7(`audit`),s=o7(`filter`),c=[-190,35],l=.6,u=null,d=``,f=-1,p=null,m=0,h=0,g=0,_=[],v=[],y=[],b=[],x=new Set(t.buildings.filter(e=>!e.base).map(e=>e.parent));for(let e of t.buildings)if(!e.base||!x.has(e.parent)){let t=e.address||e.name||`Строение `+e.id,n=e.parent===`w27811019`?`ТЦ «Пятая Авеню» · `+t:t;v.push({id:e.id,label:n,kind:`house`,b:e,p:c7(e)})}for(let e of t.yards)b.push({id:e.id,label:e.name,kind:`yard`,b:e,p:e.p});for(let e of[...t.trees||[],...t.shrubs||[],...t.hedges||[],...t.woods||[]])y.push({id:e.id,kind:`tree`,b:e,p:c7(e),label:(e.ring?`Контур зелени`:e.pts?`Ряд или изгородь`:`Растение`)+` `+e.id});let S=t.planCheck.missing.map(e=>({id:e.id,label:`Проверить контур `+e.id,kind:`missing`,b:e,p:e.p})),C=new Set;for(let e of v)C.has(e.b.parent)||(C.add(e.b.parent),_.push(e));_.sort((e,t)=>Number(t.b.zone===`core`)-Number(e.b.zone===`core`)||e.label.localeCompare(t.label,`ru`,{numeric:!0})),_.push(...b,...y,...S);function w(e){return e.entries.map(e=>t.trials?.find(t=>t.id===e.id&&t.strict===n.strict&&t.ok&&t.allowed)).filter(Boolean)}function T(e){return e.kind===`yard`?e.b:t.yards.find(t=>t.buildings.includes(e.b.parent))}function E(e){let t=T(e),r=t&&w(t);if(r?.length)return r.map(e=>e.stop).sort((t,n)=>y4(b4(t),e.p)-y4(b4(n),e.p)).find(e=>!n.check(e)&&!n.sample(e.x,e.z,e.y).off)||null;if(t){let r=t.entries.slice().sort((t,n)=>y4(t.p,e.p)-y4(n.p,e.p));for(let e of r){if(e.path.length<2)continue;let t=n.spawn(e.path[0],e.street,x4(e.path[0],e.path[1]));if(t)return t}return n.spawn(t.walk?.path?.[0]||e.p,``,void 0,240,!0)}return n.spawn(e.p,``,void 0,240,!0)}function D(e){o7(`status`).textContent=e}let O=()=>o.checked&&s.value===`survey`,k=t.survey.records,A=new Map(t.survey.views.map(e=>[e.id,e])),j=(t.survey.stats.years?.length?t.survey.stats.years:[t.survey.year]).join(`–`),ee=e=>e.year??t.survey.year,M=new Map;for(let e of A.values())for(let[t,n]of Object.entries(e.houses))M.set(t,(M.get(t)||``)+` `+n);let N=new Map(t.buildings.map(e=>[e.id,e])),P=new Map;for(let e of t.retail||[]){let t=N.get(e.building);t&&e.name&&(P.has(t.parent)||P.set(t.parent,new Set),P.get(t.parent).add(e.name))}function te(n,r=!1){if(u=n,d=``,f=-1,o7(`actions`).hidden=!n||n.kind===`missing`,o7(`edit`).hidden=!n||!o.checked||O()||n.kind===`missing`,o7(`info`).textContent=``,o7(`sight`).replaceChildren(),D(``),!n&&O()){D(`Частично сверено `+t.survey.stats.partial+` из `+t.survey.stats.buildings+` объектов. Ракурсов за `+j+` — `+t.survey.stats.views+`. Зелёный — есть наблюдение, охра — расчётный ракурс, серый — ракурс не найден. Выберите дом на карте или в списке.`),L();return}if(!n){o.checked&&D(`Сетка 100 м. В фильтре «Панорамы» доступны уличные ракурсы.`+(s.value===`tree`?` Зелёные точки — вершины крон в мае и июне 2019 года. Светлые — точки OSM. Данных по кустам нет.`:` Розовый пунктир — объекты Microsoft, которые стоит проверить. Оранжевые точки — дворы без успешного проезда.`)),L();return}r&&(c=[...n.p],l=Math.max(l,3.5));let i=n.b,a=T(n),p=n.label;if(a&&!O()){a.id.startsWith(`D`)||(p+=`
Группа входов определена приблизительно.`);let e=w(a);p+=`
`+(a.pedestrian?a.notes.join(` `):`Пройдено в модели `+e.length+` из `+a.entries.length+` вариантов подъезда`),e.length?p+=`
Въезд с `+(a.entries.find(t=>t.id===e[0].id)?.streetName||`улицы`):p+=`
Подъезд не проверен. Цель на ближайшей улице.`,p+=`
Право проезда на месте не проверено.`}if(n.kind===`house`){let e=k[i.parent];e?.seen.length?p+=`
Частично сверено · панорамы `+(e=>[...new Set(e.seen.map(e=>ee(A.get(e))))].sort().join(`, `))(e):i.color?p+=`
Палитра стен по данным OpenStreetMap.`:p+=`
Цвет отделки оценочный.`;let t=P.get(i.parent);t?.size&&(p+=`
Заведения по OSM · расположение приблизительное
`+[...t].join(` · `))}if(n.kind===`house`&&k[i.parent]){let t=k[i.parent];o.checked&&(p+=`
Расчётный обзор с дорожек · `+t.open+` из `+t.total+` участков стен.`+(t.seen.length?``:` Подтверждённых наблюдений нет.`)),(t.seen.length||o.checked)&&function(t,n){let r=o7(`sight`),i=[...n.seen.map(e=>A.get(e)),...n.points];if(!i.length)return;let a=document.createElement(`select`),o=document.createElement(`p`),s=document.createElement(`div`);a.ariaLabel=`Ракурс`,i.forEach((e,t)=>a.add(new Option((e.id?`Съёмка `+ee(e):`Расчётная точка`)+` · `+Math.round(e.yaw)+`°`,String(t))));let c=document.createElement(`button`),l=document.createElement(`a`);c.textContent=`Вид в 3D`,c.onclick=()=>{oe(!1),e.observe(i[a.selectedIndex])},l.target=`_blank`,l.rel=`noopener noreferrer`,l.textContent=`Яндекс Карты ↗`;let u=()=>{let e=i[a.selectedIndex];o.textContent=e.id?e.houses[t]+(e.approximate?` Ракурс приблизительный.`:``):`Покрытие этой точки панорамами пока не подтверждено.`,l.href=`https://yandex.ru/maps/213/moscow/?`+new URLSearchParams({l:`stv,sta`,z:`17`,"panorama[point]":[e.lon,e.lat].join(`,`),"panorama[direction]":[e.yaw,e.pitch].join(`,`),"panorama[span]":e.fov+`,60`,"panorama[full]":`true`})};a.onchange=u,u(),s.append(c,l),r.append(a,o,s,`В Яндекс Картах проверьте год и точку съёмки.`)}(i.parent,t)}if(i.parent===`w48673226`){let e=t.survey.disputed?.find(e=>e.id===h4);e&&(p+=`
Съёмка `+ee(e)+` · `+e.reason)}if(o.checked&&!O()){if(p+=`

`+n.id+`  ·  `+(i.date?.slice(0,10)||i.sourceTime?.slice(0,10)||(i.estimated?`16.05.2019`:`26.12.2026`)),n.kind===`house`&&(p+=`
OSM · `+(i.levels?i.levels+` эт.`:`этажность неизвестна`)+` · `+(i.parent===`w27811019`?`≈22.2`:i.height.toFixed(1))+` м
Фасад и высоты требуют проверки. Контур на местности не измерен.`),n.kind===`missing`&&(p+=`
Microsoft Global ML · слабое пересечение с моделью. Возможны снос, смещение и ложное распознавание. Дата съёмки неизвестна.`),n.kind===`house`&&i.parent in t.planCheck.overlap&&(p+=`
Перекрытие плана с лучшим контуром Microsoft (IoU) `+Math.round(t.planCheck.overlap[i.parent]*100)+`%.`),n.kind===`house`&&t.facades[i.parent]){let e=t.facades[i.parent];p+=`
`+[e.method,e.date].filter(Boolean).join(` · `)+`
Этажи в источнике и OSM — `+e.levels+` и `+(e.osmParent||`нет`)+` (`+e.levelStatus+`).`,e.visual&&(p+=`
`+e.visual),e.note&&(p+=`
`+e.note)}n.kind===`yard`&&(p+=`
`+i.entries.map(e=>e.id+` · `+e.access).join(`
`)),n.kind===`tree`&&(p+=`
`+(i.estimated?`Оценка по высоте крон. Основание не измерено.`:`Геометрия OSM. Проверить положение и сохранность.`)),t.edits[i.id]&&(p+=`
Есть локальная правка.`),o7(`shape`).hidden=!i.ring?.length}o7(`info`).textContent=p,L()}let F=_.map(e=>s7([e.label,e.b.parent,e.id,e.b.name,...e.b.addresses||[]].join(` `))),I=new Map;for(let e of new Set([...M.keys(),...P.keys()]))I.set(e,s7([M.get(e),...P.get(e)||[]].join(` `)));function ne(){let e=s7(a.value),t=t=>t.kind===`house`&&!!I.get(t.b.parent)?.includes(e),n=e?_.filter((n,r)=>(O()?n.kind===`house`&&k[n.b.parent]:o.checked||n.kind!==`missing`)&&(F[r].includes(e)||t(n))):O()?_.filter(e=>e.kind===`house`&&k[e.b.parent]?.seen.length):b;e.length>=3&&/[^0-9\s]/.test(a.value)&&n.sort((e,n)=>Number(t(n))-Number(t(e)));let r=o7(`results`);r.replaceChildren(),n.length||(r.textContent=`Совпадений нет`);for(let t of n.slice(0,e?85:O()?n.length:b.length)){let n=document.createElement(`button`),i=e&&t.kind===`house`&&[...P.get(t.b.parent)||[]].find(t=>s7(t).includes(e));n.textContent=(O()&&k[t.b.parent]?.seen.length?`✓ `:``)+t.label+(i?` · `+i:``),n.onclick=()=>{te(t,!0),r.replaceChildren()},r.append(n)}}function re(){m=innerWidth,h=innerHeight,g=(m+Math.min(m*.42,400))/2}function ie(){re();let e=t.t.aoi.map(e=>e[0]),n=t.t.aoi.map(e=>e[1]),r=Math.min(...e),i=Math.min(...n),a=Math.max(...e)-r,o=Math.max(...n)-i;c=[r+a/2,i+o/2],l=Math.max(.018,Math.min((2*(m-g)-74)/a,(h-112)/o)),L()}function L(a=!1){if(!a&&!e.map)return;re();let f=e.pos(),p=b4(f),x=f.a+e.yaw,C=a?r.clientWidth:m,T=a?r.clientHeight:h;if(!C||!T)return;let E=function(e,t,n){let r=Math.min(2,devicePixelRatio);(e.width!==Math.round(t*r)||e.height!==Math.round(n*r))&&(e.width=Math.round(t*r),e.height=Math.round(n*r));let i=e.getContext(`2d`);return i.setTransform(r,0,0,r,0,0),i.fillStyle=`#22333b`,i.fillRect(0,0,t,n),i.lineJoin=`round`,i.lineCap=`round`,i}(a?r:i,C,T),D=a?p:c,A=a?C/202:l,j=a?C*.5:g,ee=a?T*.57:h*.5,M=Math.hypot(C,T)/A,N=(e,t=0)=>Math.abs(e[0]-D[0])<M+t&&Math.abs(e[1]-D[1])<M+t,P=e=>{for(let t=0;t<e.length;t++)t?E.lineTo(...e[t]):E.moveTo(...e[t])};function te(e,t,n=``,r=1){E.beginPath(),P(e.ring||e.pts),E.closePath();for(let t of e.holes||[])P(t),E.closePath();t&&(E.fillStyle=t,E.fill(`evenodd`)),n&&(E.strokeStyle=n,E.lineWidth=r/A,E.stroke())}let F=(e,t,n)=>{E.beginPath(),E.arc(...e,n/A,0,Math.PI*2),E.fillStyle=t,E.fill()};E.save(),E.translate(j,ee),a&&E.rotate(-x),E.scale(A,A),E.translate(-D[0],-D[1]);for(let e of t.t.grass)N(e.ring[0],150)&&te(e,`#324a42`);for(let e of t.woods||[])N(e.ring[0],400)&&te(e,`#355846`);for(let e of t.t.water)te(e,`#2c6c86`);a||te({ring:t.t.aoi},`#ffffff06`,`#97cfc29c`,1.45);for(let e of v){if(!N(e.p,180)||e.b.id===`w48673226`&&(a||!o.checked))continue;let t=!a&&o.checked&&[`all`,`house`].includes(s.value),n=!a&&O()&&k[e.b.parent];te(e.b,n?n.seen.length?`#4be8b3`:n.open?`#ad8749`:`#636576`:t?e.b.address?`#867258`:`#8a524b`:`#495964`,`#637681`,.6)}for(let e of t.parking)N(e.pts[0],90)&&te(e,`#46555d`);for(let e of t.roads)N(e.pts[0],e.extent??=Math.max(...e.pts.map(t=>y4(t,e.pts[0]))))&&(E.beginPath(),P(e.pts),E.strokeStyle=e.restrictedZone?`#895952`:e.drive?e.kind===`service`?`#7a8a92`:`#cdd6d5`:`#4e6066`,E.lineWidth=Math.max(.85/A,e.width*(e.drive?.91:.46)),E.stroke());for(let e of t.barriers)if(n3(e)&&e.drive&&N(e.pts[0])){let[t,r]=e.pts[0],i=3.3/A;te({ring:[[t-i,r],[t,r-i],[t+i,r],[t,r+i]]},e.virtual&&!n.strict?`#80e5b8`:`#f68771`)}if(!a&&o.checked){E.strokeStyle=`#f3ffed28`,E.lineWidth=.8/A;for(let e of t.cells)E.strokeRect(e.x,e.z,100,100);if(O())for(let e of t.survey.views)N(e.p)&&F(e.p,`#75ffda`,3.5);for(let e of t.markers||[])F(e.p,`#d891ff`,5),E.fillStyle=`white`,E.font=`12px Segoe UI`,E.save(),E.translate(e.p[0],e.p[1]),E.scale(1/A,1/A),E.fillText(e.id.slice(0,6),9,4),E.restore();if([`all`,`house`].includes(s.value)){E.setLineDash([4/A,3/A]);for(let e of S)N(e.p,80)&&te(e.b,`#ef83bb16`,`#ff99c8`,1.5);E.setLineDash([])}if([`all`,`tree`].includes(s.value))for(let e of y)N(e.p,60)&&(e.b.ring?te(e.b,``,`#89b58a`):e.b.pts?(E.beginPath(),P(e.b.pts),E.lineWidth=2.8/A,E.strokeStyle=`#a5e985`,E.stroke()):F(e.p,e.b.estimated?`#789e71`:`#bafa96`,e.b.estimated?_4(A,1,3):4));if([`all`,`yard`].includes(s.value)){for(let e of b)if(N(e.p)){F(e.p,w(e.b).length?`#64d5af`:`#fa9268`,5),E.font=`bold `+12/A+`px Segoe UI`,E.fillStyle=`white`,E.fillText(e.id,e.p[0]+7/A,e.p[1]-3/A);for(let t of e.b.entries)F(t.p,`#f2ce6c`,2)}}}if(!a){let e=new Set,n=[];for(let r of[...t.roads].sort((e,t)=>t.pts.length-e.pts.length)){if(!r.name||!r.drive||e.has(r.name)||r.kind===`service`)continue;let t=Math.floor(r.pts.length*.5),i=r.pts[t];if(!N(i)||A<.52&&n.some(e=>Math.abs(e[0]-i[0])*A<153&&Math.abs(e[1]-i[1])*A<55))continue;n.push(i),e.add(r.name);let a=x4(r.pts[t-1],i)-Math.PI/2;Math.cos(a)<0&&(a+=Math.PI),E.save(),E.translate(i[0],i[1]),E.rotate(a),E.font=`600 `+13/A+`px Segoe UI`,E.textAlign=`center`,E.strokeStyle=`#182932`,E.lineWidth=3/A,E.strokeText(r.name,0,-6/A),E.fillStyle=`#f4f8f9`,E.fillText(r.name,0,-6/A),E.restore()}if(A>.8)for(let e of _)e.b.house&&N(e.p)&&(E.font=`600 `+12/A+`px Segoe UI`,E.fillStyle=`#f4f4ee`,E.textAlign=`center`,E.fillText(e.b.house,...e.p))}if(e.route.length>1&&(E.beginPath(),P(e.route),E.lineWidth=5/A,E.strokeStyle=`#ffcc4e`,E.stroke(),F(e.route.at(-1),`#ffcc4e`,6)),u&&!a&&(u.b.ring&&te(u.b,`#ffd15a44`,`#ffcf4e`,2),F(u.p,`#fec949`,6),d===`shape`))for(let e of u.b.ring)F(e,`white`,4);if(e.mode!==`drive`&&F(b4(e.car.p),`#ffb381`,5),E.translate(...p),E.rotate(x),E.scale(1/A,1/A),E.beginPath(),P([[0,-14],[10,10],[0,6],[-10,10]]),E.closePath(),E.lineWidth=3.4,E.strokeStyle=`#182934`,E.stroke(),E.fillStyle=`#ffd15a`,E.fill(),E.restore(),a)E.translate(C-19,19),E.rotate(-x),E.fillStyle=`#fafafa`,E.font=`bold 11px Segoe UI`,E.textAlign=`center`,E.fillText(`С`,0,3);else{let e=l<1?100:l<4?50:10;E.fillStyle=`#fff`,E.textAlign=`left`,E.font=`12px Segoe UI`,E.fillText(e+` м`,m-40-e*l,186),E.fillRect(m-40-e*l,192,e*l,2)}}function ae(){let{x:t,z:r,y:i}=e.pos(),a=1/0,o=``,s=``,c=n.sample(t,r,i).seg?.r.name;for(let e of v)if(e.b.address){let n=Math.hypot(e.p[0]-t,e.p[1]-r)+(c&&!e.b.address.includes(c)?55:0);n<a&&(a=n,o=e.b.address.split(`,`)[0],s=e.b.house)}o7(`street`).textContent=(c||o||`Хорошёво-Мнёвники`).replace(`набережная`,`наб.`).replace(`улица `,`ул. `).replace(`проспект `,`пр-т `),o7(`number`).textContent=c&&o!==c?``:s,L(!0)}function oe(t=!e.map){e.map=t,o7(`atlas`).hidden=!t,e.keys.clear(),e.car.v=0,document.exitPointerLock?.(),t?(a.value=``,te(null),ie(),ne(),a.focus()):(a.blur(),s.blur(),ae())}function se(e){return[c[0]+(e.clientX-g)/l,c[1]+(e.clientY-h/2)/l]}function ce(e){l=_4(l*e,.018,26),L()}async function le(e){if(!u)return;let n={...t.edits};e?n[u.id]={...n[u.id],...e}:delete n[u.id];try{await d4(n),location.reload()}catch{D(a4?`Не удалось сохранить. Запустите версию через START.cmd.`:`Браузер не разрешает локальное сохранение или не хватает места.`)}}return i.onwheel=e=>{let t=se(e);ce(Math.exp(-e.deltaY*.0015));let n=se(e);c=[c[0]+t[0]-n[0],c[1]+t[1]-n[1]],L()},i.onpointerdown=e=>{if(i.setPointerCapture(e.pointerId),p={x:e.clientX,y:e.clientY,center:c},d===`shape`&&u){let t=se(e);f=u.b.ring.findIndex(e=>y4(e,t)<10/l)}},i.onpointermove=e=>{!p||f>=0||(c=[p.center[0]-(e.clientX-p.x)/l,p.center[1]-(e.clientY-p.y)/l],L())},i.onpointerup=e=>{if(!p)return;let t=se(e),n=Math.hypot(e.clientX-p.x,e.clientY-p.y)>4;if(p=null,u&&d===`shape`&&f>=0){let e=u.b.ring.slice();e[f]=t,f=-1,le({ring:e});return}if(n)return;if(u&&d===`move`){let e=u.b;if(!e.ring){le({p:t});return}let n=([e,n])=>[e+t[0]-u.p[0],n+t[1]-u.p[1]];le({ring:e.ring.map(n),holes:e.holes?.map(e=>e.map(n)),origin:t,doors:e.doors?.map(e=>({...e,p:n(e.p)}))});return}let r=e=>!o.checked||e===`house`&&O()||[e,`all`].includes(s.value),i=r(`house`)?v.find(e=>E4(e.b,...t))||(o.checked?S.find(e=>E4(e.b,...t)):null):null;i||=[...r(`yard`)?b:[],...o.checked&&r(`tree`)?y:[]].filter(e=>y4(e.p,t)<15/l||e.b.ring&&E4(e.b,...t)).sort((e,n)=>y4(e.p,t)-y4(n.p,t))[0],te(i||null),o7(`results`).replaceChildren()},o7(`move`).onclick=()=>{d=`move`,D(`Укажите новое положение на карте. Правка сохранится локально.`)},o7(`shape`).onclick=()=>{d=`shape`,D(`Перетащите вершину. Правка сохранится локально.`),L()},o7(`undo`).onclick=()=>le(null),o7(`close`).onclick=()=>oe(!1),o7(`plus`).onclick=()=>ce(1.5),o7(`minus`).onclick=()=>ce(1/1.5),o7(`fit`).onclick=ie,a.oninput=ne,a.onfocus=ne,a.onkeydown=e=>{e.key===`Enter`&&o7(`results`).firstElementChild?.click()},o.onchange=()=>{te(u),u||ne()},s.onchange=()=>{o.checked=!0,te(null),ne()},o7(`jump`).onclick=()=>{if(!u)return;let t=E(u);if(!t)return D(`Не найдена свободная точка. Выберите соседний адрес.`);e.reset(t),e.route=[],oe(!1),e.toast(w(T(u)||{entries:[]}).length?`Машина во дворе`:`Остановка на улице · дальше пешком`)},o7(`route`).onclick=()=>{if(!u)return;let t=E(u);if(!t)return D(`Нет свободной точки остановки`);let r=function(e,t,n){let r=new Map,i=new Set(e.data.barriers.filter(t=>t.node&&(n3(t)&&(e.strict||!t.virtual)||[`bollard`,`block`,`jersey_barrier`].includes(t.kind))).map(e=>e.node)),a=e.sample(t.x,t.z,t.y).seg,o=e.sample(n.x,n.z,n.y).seg;if(!a||!o)return[];let s=b4(t),c=b4(n);function l(e,t,n,a,o,s){i.has(e)||i.has(t)||(r.has(e)||r.set(e,[]),r.get(e).push({id:t,p:a,r:o,i:s,cost:y4(n,a)*(o.kind===`service`?1.2:1)}))}for(let t of e.data.roads)if(i3(t,e.strict))for(let n=1;n<t.pts.length;n++){let r=t.pts[n-1],i=t.pts[n],u=t.nodes[n-1],d=t.nodes[n],f=!e.strict||t.oneway!==-1,p=!e.strict||t.oneway!==1;f&&l(u,d,r,i,t,n),p&&l(d,u,i,r,t,n);let m=t===a.r&&n===a.i,h=t===o.r&&n===o.i;m&&(f&&l(`@`,d,s,i,t,n),p&&l(`@`,u,s,r,t,n)),h&&(f&&l(u,`!`,r,c,t,n),p&&l(d,`!`,i,c,t,n)),m&&h&&(y4(s,r)<y4(c,r)?f:p)&&l(`@`,`!`,s,c,t,n)}let u=[{id:`@`,k:`@`,path:[s],cost:0,last:``}],d=new Map;for(;u.length;){u.sort((e,t)=>t.cost-e.cost);let t=u.pop();if(t.id===`!`)return t.path;if(!((d.get(t.k)??1/0)<t.cost))for(let n of r.get(t.id)||[]){let r=n.r.baseId;if(e.strict&&e.data.restrictions.some(e=>e.via===t.id&&t.last===e.from&&(e.rule.startsWith(`only_`)?e.to!==r:e.to===r)))continue;let i=t.cost+n.cost,a=n.id+`_`+r;(d.get(a)??1/0)<=i||(d.set(a,i),u.push({id:n.id,k:a,path:[...t.path,n.p],cost:i,last:r}))}}return[]}(n,e.car.p,t);if(!r.length)return D(`Нет связного пути в выбранном режиме. Доступ на месте неизвестен.`);e.route=r,L(),D(`Маршрут выделен жёлтым. Закройте карту для поездки.`)},addEventListener(`resize`,()=>L()),{toggle:oe,render:ae}}(at);b.markers=m.localObservationMarkers||[];function ot(){ve=c4(`quality`)===`fast`;let e=$(`quality`);e.value=ve?`fast`:`full`,w.setPixelRatio(ve?Math.min(devicePixelRatio,.72):devicePixelRatio),w.setSize(innerWidth,innerHeight),C.aspect=innerWidth/innerHeight,rt(nt)}function st(){L.strict&&ft(!1),it(ae),le=!1,ue=function(e){let t=e.w.data.yards.find(e=>e.id===`D11`).entries[0],n=[],r=[b4(e.p),...t.path],i=i6(e,r,!1,3.9,3.1),a=!1,o=0;return{route:r,next(){return!a&&o++%5==0&&n.push(r6(e.p)),i.next(),i.reason?i.reason:i.done?a?`Поездка завершена`:(i=i6(e,[r6(e.p),...n.reverse()],!0,2.35,2.7),a=!0,``):``},get reverse(){return a}}}(R),$(`settings`).hidden=!0,at.route=ue.route,u7(`Показ поездки · нажмите W или пробел для ручного управления`,3800)}function ct(){let e=L.spawn([-340,-1240],`w525003041`,1.12)??L.spawn([-340,-1240],``,1.12,100,!0);if(!e)return u7(`Не удалось найти свободную полосу`);it(e),at.route=[],$(`settings`).hidden=!0,u7(`Север · улица Маршала Тухачевского`,2200)}function B(){it(function(e){let t=o6(e),[n,r]=t[0];return{x:n,z:r,a:x4(t[0],t[1]),y:e.sample(n,r).y}}(L)),le=!0,ue=s6(R),at.route=ue.route,$(`settings`).hidden=!0,u7(`Маршрут до Живописной · WASD вернёт управление`,3e3)}function lt(e){let[t,n]=e.p,r=L.spawn(e.p,``,e.yaw*Math.PI/180,160,!0);r&&it(r),ue=null,me=`drive`,at.route=[],R.v=0,at.look({x:t,z:n,y:L.sample(t,n,x(t,n)).y+2.54,a:e.yaw*Math.PI/180},e.pitch*Math.PI/180),rt(e.fov),u7((e.id?`Уличный вид · `+(e.year||2026):`Расчётный обзор`)+` · F за руль`,2100)}let V={khodynka:{p:[4665,-1703],way:`w132517311`,name:`Ходынский бульвар`,camera:null},begovaya:{p:[4803,-101],way:`w24746919`,name:`Хорошёвское шоссе · Беговая`,camera:null},aviation:{p:[-1082,-4029],way:`w27680440`,name:`Авиационная улица`,camera:null},grizodubova:{p:[3725,-1097],way:`w24403586`,name:`Улица Гризодубовой`,camera:null},berzarina:{p:[409.0765,-1748.5801],way:`w114448326`,name:`Берзарина, 30Б`,camera:[70.003614,19.249771,109.322273]},mural:{p:[148.1067,-3706.1107],way:`w23202399`,name:`Маршала Василевского · роспись`,camera:[222,-3,111.41]},sokol:{p:[2596,-3696],way:`w24403647`,name:`Сокол · Волоколамское шоссе`,camera:null},shchukino:{p:[83,-3771],way:`w23202399`,name:`Щукино · к Октябрьскому Полю`,camera:null}};function dt(e){let{p:t,name:n,way:r,camera:i}=V[e],a={berzarina:1.79,sokol:1.84,mural:2.31,shchukino:2.31,grizodubova:2.08697,begovaya:-1.20661,aviation:1.7705,khodynka:.627}[e],o=L.spawn(t,r,a,110,!0)??L.spawn(t,``,a,150,!0);if(!o)return u7(`Нет свободного места для машины`);if(it(o),at.route=[],$(`settings`).hidden=!0,i){let[e,n]=t;me=`drive`,at.look({x:e,z:n,y:L.sample(e,n,x(e,n)).y+2.54,a:i[0]*Math.PI/180},i[1]*Math.PI/180),rt(i[2])}u7(n+(i?` · F за руль`:``),2300)}for(let e of Object.keys(V))$(`view-`+e).onclick=()=>dt(e);for(let e of[`arcade`,`avenue`,`field16-metro`,`field19-biryuzova`,`avi-67`,`bir-30-28`])$(`view-`+e).onclick=()=>{$(`settings`).hidden=!0,lt(v.views.find(t=>t.id===e))};function ft(e){ue=null,L.strict=e,$(`access`).classList.toggle(`strict`,e),$(`rule`).textContent=e?`Как в городе`:`Свободный осмотр`,at.route=[],u7(e?`Учитываются известные запреты и одностороннее движение`:`Жилые ворота открываются виртуально`)}function pt(){let e=pe===`drive`;$(`meter`).hidden=!e,$(`hints`).innerHTML=e?`<div><kbd>W A S D</kbd> Движение</div><div><kbd>V</kbd> Камера</div><div><kbd>E</kbd> Выйти</div><div><kbd>F</kbd> Полёт</div>`:pe===`walk`?`<div><kbd>Shift</kbd> Быстрее</div><div><kbd>E</kbd> В машину</div><div><kbd>F</kbd> Полёт</div>`:`<div><kbd>Пробел</kbd> Вверх</div><div><kbd>Ctrl</kbd> Вниз</div><div><kbd>F</kbd> Назад</div>`}function mt(){if(pe!==`fly`){if(pe===`walk`){if(Math.hypot(de.x-R.p.x,de.z-R.p.z)>4.8)return u7(`Подойдите ближе к машине`);pe=`drive`}else{if(Math.abs(R.v)>.8)return u7(`Остановите машину, чтобы выйти`);let e;for(let t of[-1.45,1.45,-1.9,1.9]){let[n,r]=b4(R.p,0,t),i=L.sample(n,r,R.p.y,!0);if(!i.off&&Math.abs(i.y-R.p.y)<.46&&!L.hit(n,r,i.y,.3,!0)){e={x:n,z:r,y:i.y,a:R.p.a};break}}if(!e)return u7(`У двери нет свободного места`);R.v=0,pe=`walk`,de=e}ge=_e=0,pt()}}function gt(){pe===`fly`?(pe=me,_e=0,rt()):(me=pe,fe={...Ee(),y:Ee().y+22,a:Ee().a+ge},pe=`fly`,_e=-.65,R.v=0),ge=0,pt()}function _t(){let e=(...e)=>Number(e.some(e=>Te.has(e))),n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`),r=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),i=e(`ShiftLeft`,`ShiftRight`);if(ue){let e=ue.next();e&&(u7(e),ue=null,at.route=[])}else{if(pe===`drive`&&R.tick(n,r,!!e(`Space`)),pe===`walk`){let e={...de};(function(e,t,n,r,i){let[a,o]=b4(t,n*i,r*i);for(let[n,r]of[[a,o],[a,t.z],[t.x,o]]){let i=e.sample(n,r,t.y,!0);if(!(i.off||Math.abs(t.y-i.y)>.34||e.hit(n,r,i.y,.26,!0)||n<-1300||n>870||r<-920||r>995)){t.x=n,t.z=r,t.y=i.y;return}}})(L,de,n,r,s3*(i?4.7:1.68));let t=de.x-R.p.x,a=de.z-R.p.z,o=Math.sin(R.p.a),s=Math.cos(R.p.a);Math.abs(t*s+a*o)<1.1&&Math.abs(t*o-a*s)<2.39&&(de=e)}if(pe===`fly`){let a=s3*(i?80:19),[o,s]=b4(fe,n*a*Math.cos(_e),r*a);fe.x=_4(o,t.x0+40,t.x0+t.step*(t.w-1)-40),fe.z=_4(s,t.z0+40,t.z0+t.step*(t.h-1)-40),fe.y=_4(fe.y+a*(e(`Space`,`KeyQ`)-e(`ControlLeft`,`ControlRight`,`KeyZ`)+n*Math.sin(_e)),x(fe.x,fe.z)+.4,3200)}}}function vt(e){let n=Math.max(0,e-be);if(be=e,!at.map&&!at.manual)for(xe+=Math.min(.15,n*.001);xe>=s3;)_t(),xe-=s3;ye=at.manual?1:xe/s3;let r=Ee(),i=R.pose(ye);if(!at.map){let a=pe===`fly`?r.y-x(r.x,r.z):0,o=_4((a-110)*.025,.055,15);if(C.near!==o&&(C.near=o,C.updateProjectionMatrix()),S.fog instanceof gi&&(S.fog.density=(ie?.00198:.00138)*(1-.84*_4((a-130)/320,0,1))),function(e,t,n,r,i,a,o){let s=r===`drive`?n:{...n,a:n.a+a},c=r===`drive`?s.a+a:s.a,[l,u]=b4(s),d=s.y,f=o,p=0;if(r===`drive`){if(i===2){let e={...n,a:c},r=1;for(let i=1;i<7.22;i+=.2){let[a,o]=b4(e,-i);if(t.w.hit(a,o,n.y+1.2+.32*i,.18,!1,.3))break;r=i}[l,u]=b4(e,-r),d+=1.28+.32*r+o*-.7,f-=.231}else{let e=i===1?1.05:.064,r=i===1?0:-.366,a=n6(t,n);[l,u]=b4(n,e,r),d=a.y+(i===1?1.17:1.18)+a.pitch*e+a.roll*r,p=a.roll*.5,f+=a.pitch-(i===1?.029:.008)}}else r===`walk`&&(d+=1.69);e.position.set(l,d,u),e.rotation.set(_4(f,-1.57,1.57),-c,p,`YXZ`)}(C,R,pe===`drive`?i:r,pe,he,ge,_e),F(r.x,r.z,ve,r.a),k.update(C,ve,e,ie),oe(ie,i,C,$(`lamps`).checked),A(r.x,r.z,ve,L.strict,ie),j(r.x,r.z,ve,ie),P(r.x,r.z,ie,te.checked),ee(r.x,r.z,ve),M(r.x,r.z,ve,L.parked),se(i,C,at.manual?0:Math.min(.15,n*.001),ie,ce.checked),N(R,i,pe,he,ve),k.reflect(w,C,ve,ie,e),j.reflect(w,C,ve,ie,e),P.reflect(w,ve,ie,r.x,r.z),T(ie,ve),we||(we=performance.now(),$(`loading`).hidden=!0,window.drive=at),at.times.length>=4e3&&at.times.splice(0,2e3),at.times.push(n),e-Se>=80){Se=e,z.render();let n=r.x>3200&&r.z>-430?`Хорошёвский · Беговая`:r.x>2820&&r.z>-2390?`Ходынское поле`:r.x>3150?`Ленинградский проспект`:r.z<-3200&&r.x>1320?`Сокол`:r.z<-1760&&r.x<2150?`Щукино`:r.x>1740?`Москва · северо-запад`:`Хорошёво-Мнёвники`;$(`district`).textContent!==n&&($(`district`).textContent=n),$(`speed`).textContent=String(Math.round(Math.abs(R.v)*3.6)),$(`drive`).textContent=Te.has(`Space`)?`P`:R.gear<0?`R`:`D`;let i=ue?le?`Через проспект · Живописная`:ue.reverse?`Возврат на набережную`:`Во двор · 48 к2`:pe===`drive`?R.block:``;if(!i&&pe===`drive`&&!T4(r.x,r.z,t.aoi)&&(i=`За границей района · развернитесь`),!i&&at.route.length){let e=0,t=0;for(let t=1;t<at.route.length;t++)y4(at.route[t],[r.x,r.z])<y4(at.route[e],[r.x,r.z])&&(e=t);for(let n=e+1;n<at.route.length;n++)t+=y4(at.route[n-1],at.route[n]);i=t>6?`До цели · `+Math.round(t)+` м`:`Вы на месте`}$(`guide`).hidden=!i,$(`guide`).textContent=i}}e-Ce>2500&&(Ce=e,tt()),requestAnimationFrame(vt)}$(`cross`).onclick=B,$(`north`).onclick=ct,$(`demo`).onclick=st,addEventListener(`keydown`,e=>{e.code===`Escape`?(at.map&&z.toggle(!1),$(`settings`).hidden=!0,document.exitPointerLock?.(),ge=0,pe===`drive`&&(_e=0)):e.target===$(`query`)||at.map&&e.target instanceof HTMLSelectElement||at.map&&e.code!==`KeyM`||e.ctrlKey&&pe!==`fly`||e.metaKey||e.altKey||((e.code===`KeyM`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),ue&&[`KeyW`,`KeyS`,`KeyA`,`KeyD`,`KeyE`,`KeyF`,`KeyR`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&(ue=null,at.route=[]),e.repeat||function(e){switch(e){case`KeyV`:pe===`drive`&&(he=(he+1)%3,ge=_e=0,u7([`За рулём`,`С капота`,`Сзади`][he],1150));break;case`KeyF`:gt();break;case`KeyE`:mt();break;case`KeyM`:z.toggle();break;case`KeyL`:ne.click(),u7(ie?`Сумерки`:`День`,950);break;case`KeyN`:ct();break;case`KeyB`:dt(`berzarina`);break;case`KeyG`:dt(`mural`);break;case`KeyK`:dt(`sokol`);break;case`KeyH`:$(`hud`).hidden=!$(`hud`).hidden;break;case`KeyR`:it(R.safe),u7(`Возврат на дорогу`)}}(e.code),Te.add(e.code))}),addEventListener(`keyup`,e=>Te.delete(e.code)),addEventListener(`blur`,()=>Te.clear()),addEventListener(`pagehide`,tt),E.onpointerdown=e=>{E.setPointerCapture(e.pointerId),$(`settings`).hidden=!0},E.ondblclick=()=>E.requestPointerLock()?.catch(()=>{}),addEventListener(`mousemove`,e=>{!at.map&&(document.pointerLockElement===E||e.buttons&&e.target===E)&&(pe===`drive`?ge=_4(ge+e.movementX*.0029,-2.15,2.15):Ee().a+=e.movementX*.0029,_e=_4(_e-e.movementY*.0027,pe===`drive`?-.75:-1.57,1.3))}),$(`quality`).onchange=e=>{l4(`quality`,e.target.value),ot(),E.focus()},$(`gear`).onclick=()=>{$(`settings`).hidden=!$(`settings`).hidden},$(`restart`).onclick=()=>{it(ae),$(`settings`).hidden=!0,at.route=[]},$(`access`).onclick=()=>ft(!L.strict),$(`open`).onclick=$(`radar`).onclick=()=>z.toggle(!0),$(`fold`).onclick=()=>{$(`radar`).hidden=!$(`radar`).hidden,$(`fold`).textContent=$(`radar`).hidden?`⌃`:`⌄`},addEventListener(`resize`,ot),ot(),pt();for(let e of Object.keys(V))I.has(e)&&dt(e);let yt=v.views.find(e=>e.id===I.get(`survey`));yt&&lt(yt),I.has(`north`)&&ct(),I.has(`demo`)&&st(),I.has(`cross`)&&B(),I.has(`hood`)&&(he=1),requestAnimationFrame(vt)})().catch(e=>{$(`loading`).textContent=`Не удалось открыть район. `+e.message,console.error(e)});